"""Outil commun aux contours de régions (conversation « contours », 01/01/2027) : à partir de morceaux réunis par région,
fait une partition propre du pays (ni trou, ni chevauchement), simplifiée, calée sur le contour du pays de l'Atlas.
Besoin : geopandas, shapely >= 2.1. Modèle d'emploi : no_fylker_1945.py."""
import json, pathlib
import numpy as np, geopandas as gpd, shapely
from shapely import set_precision, coverage_simplify
from shapely.geometry import shape, Polygon, MultiPolygon, MultiPoint
R = pathlib.Path(__file__).resolve().parents[2]
G, GC, S0 = R / 'data/geometries/snapshot0', R / 'data/geometries/chronologie', R / 'data/snapshot0'
def polys(g):
    if g is None or g.is_empty: return []
    if g.geom_type == 'Polygon': return [g]
    return [y for x in shapely.get_parts(g) for y in polys(x)] if hasattr(g, 'geoms') else []
surf = lambda g, pas=0.1: MultiPolygon(polys(set_precision(MultiPolygon(polys(g)), pas)))
lire = lambda f: shape(json.loads(pathlib.Path(f).read_text(encoding='utf-8'))['geometry']).buffer(0)
def proj(g, de, vers): return gpd.GeoSeries([g], crs=de).to_crs(vers).iloc[0]
def km2(g, crs=6933): return proj(g, 4326, crs).area / 1e6
def partition(parts, pays, crs, simplifier=300, marge=3000, prioritaires=()):
    """parts : {clé: géométrie dans crs}, pays : contour en degrés. Rend {clé: MultiPolygon en degrés}.
    prioritaires : clés servies d'abord en cas de recouvrement (petites villes découpées dans une région)."""
    zone = surf(proj(pays, 4326, crs).buffer(marge)); K = list(parts)
    p = {k: surf(shapely.intersection(surf(parts[k]), zone, grid_size=0.1)) for k in K}
    for q in prioritaires:
        for k in K:
            if k != q and k not in prioritaires: p[k] = surf(p[k].difference(p[q], grid_size=0.1))
    double = []
    for n, a in enumerate(K):
        for b in K[:n]:
            if p[a].intersects(p[b]): double += polys(p[a].intersection(p[b], grid_size=0.1))
    double = shapely.union_all(double, grid_size=0.1) if double else MultiPolygon()
    sur = {k: surf(p[k].difference(double, grid_size=0.1)) for k in K}
    reste = surf(zone.difference(shapely.union_all(list(sur.values()), grid_size=0.1), grid_size=0.1))
    if not reste.is_empty:
        pres = reste.buffer(1); shapely.prepare(pres); pts, qui = [], []
        for n, k in enumerate(K):
            c = shapely.get_coordinates(shapely.segmentize(sur[k].simplify(30).boundary, 300)) if not sur[k].is_empty else np.empty((0, 2))
            c = c[shapely.dwithin(shapely.points(c), reste, 60)] if len(c) else c
            pts.append(c); qui += [n] * len(c)
        pts, idx = np.unique(np.round(np.vstack(pts), 1), axis=0, return_index=True); qui = np.array(qui)[idx]
        mp = shapely.points(pts); cel = shapely.get_parts(shapely.voronoi_polygons(MultiPoint(mp), extend_to=zone))
        a, b = shapely.STRtree(cel).query(mp, predicate='within'); cen = [[] for _ in K]
        for i, j in zip(a, b): cen[qui[i]].append(cel[j])
        for n, k in enumerate(K):
            if cen[n]: sur[k] = surf(shapely.union(sur[k], surf(surf(shapely.union_all(cen[n], grid_size=0.1)).intersection(reste, grid_size=0.1)), grid_size=0.1))
    occ, seuil = None, 2e5
    for k in K:
        g = sur[k] if occ is None else sur[k].difference(occ, grid_size=0.1)
        sur[k] = MultiPolygon([Polygon(x.exterior, [h for h in x.interiors if Polygon(h).area > seuil]) for x in polys(g) if x.area > seuil])
        occ = sur[k] if occ is None else shapely.union(occ, sur[k], grid_size=0.1)
    dons = {k: [] for k in K}
    for x in polys(surf(zone.difference(occ, grid_size=0.1))):
        au = x.buffer(1); dons[max(K, key=lambda k: shapely.clip_by_rect(sur[k], *au.bounds).intersection(au).area)].append(x)
    sur = {k: surf(shapely.union_all([sur[k], *dons[k]], grid_size=0.1)) for k in K}
    simp = coverage_simplify([sur[k] for k in K], simplifier) if simplifier else [sur[k] for k in K]
    return decouper({k: proj(g, crs, 4326) for k, g in zip(K, simp)}, pays)
def decouper(parts, pays):
    pays = set_precision(pays, 1e-5); out, pris, K = {}, None, list(parts)
    for k in K:
        g = set_precision(parts[k].buffer(0), 1e-5).intersection(pays, grid_size=1e-5)
        if pris is not None: g = MultiPolygon(polys(g)).difference(pris, grid_size=1e-5)
        out[k] = MultiPolygon(polys(g)); pris = out[k] if pris is None else shapely.union(pris, out[k], grid_size=1e-5)
    for x in polys(pays.difference(pris, grid_size=1e-5)):
        if x.area < 1e-9: continue
        k = min(K, key=lambda k: (out[k].distance(x), -out[k].buffer(1e-4).intersection(x.buffer(1e-4)).area)); out[k] = MultiPolygon(polys(shapely.union(out[k], x, grid_size=1e-5)))
    return {k: MultiPolygon([x for x in polys(g) if x.area > 1e-8]) for k, g in out.items()}
def controle(f, pays, officiel=None):
    u = shapely.union_all(list(f.values())); tot = 0
    for k, g in f.items():
        a = km2(g); tot += a; o = (officiel or {}).get(k)
        print(f'{k:42} {a:9.0f} km2' + (f'  officiel {o:9.0f}  écart {100 * (a / o - 1):+6.1f} %' if o else '') + f'  morceaux {len(g.geoms)}')
    print('trou', round(km2(pays.difference(u)), 2), '| dehors', round(km2(u.difference(pays)), 2), '| recouvrement', round(tot - km2(u), 2), 'km2')
def ecrire(eid, g, date, props, statut='reconstitue', date_creation='2027-01-01'):
    """Un fichier de contour. props : licence, attribution, precision, sources, operations, script, points_a_verifier…"""
    ref = f'geom-{eid}-{date}'; an = lambda c: [[round(x, 5), round(y, 5)] for x, y in c]
    m = [[an(x.exterior.coords)] + [an(h.coords) for h in x.interiors] for x in polys(g)]
    ge = {'type': 'Polygon', 'coordinates': m[0]} if len(m) == 1 else {'type': 'MultiPolygon', 'coordinates': m}
    pr = {'geometry_id': ref, 'entite_id': eid, 'statut': statut, 'date_reference': date, 'surface_km2': round(km2(g), 1), 'auteur': 'Claude', 'date_creation': date_creation, **props}
    ((G if date == '1945-01-01' else GC) / f'{ref}.geojson').write_text(json.dumps({'type': 'Feature', 'geometry': ge, 'properties': pr}, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    return ref
class Lot:
    """Fiches des régions d'un pays : poser un contour de 1945, ajouter un état après un changement."""
    def __init__(self, code): self.f = S0 / f'subdivisions_2-{code}.json'; self.t = self.f.read_text(encoding='utf-8'); self.d = json.loads(self.t); self.E = {e['entite_id']: e for e in self.d['entites']}
    def poser(self, eid, ref, sources=(), note=None):
        s = self.E[eid]['etats'][0]; s['geometrie_ref'] = ref; p = s['proprietes']
        for a in (' Aucun tracé validé livré.', ' Aucun tracé livré.'): p['note'] = p.get('note', '').replace(a, '')
        if note and note not in p['note']: p['note'] = (p['note'] + ' ' + note).strip()
        for x in sources:
            if not any(y['source_id'] == x['source_id'] and y.get('usage') == x.get('usage') for y in s['sources']): s['sources'].append(x)
    def changer(self, eid, date, ref, note, sources):
        e = self.E[eid]; e['etats'] = [s for s in e['etats'] if s['valid_from']['date'] < date]; s1 = e['etats'][-1]; s1['valid_to'] = {'date': date, 'precision': 'exacte'}
        s2 = json.loads(json.dumps(s1)); s2.update(etat_id=f"etat-{len(e['etats']) + 1:02}", valid_from={'date': date, 'precision': 'exacte'}, valid_to={'date': '', 'precision': 'inconnue'}, geometrie_ref=ref)
        s2['proprietes']['note'] = note; s2['sources'] = list(sources); e['etats'].append(s2)
    def enregistrer(self):
        if 'sans_trace' in self.d.get('metadata_lot', {}): self.d['metadata_lot']['sans_trace'] = [e['entite_id'] for e in self.d['entites'] if not any(s.get('geometrie_ref') for s in e['etats'])]
        ind = len(self.t.split('\n')[1]) - len(self.t.split('\n')[1].lstrip()); self.f.write_text(json.dumps(self.d, ensure_ascii=False, indent=ind or None) + '\n', encoding='utf-8')
def completer(parts, voisins, pays, crs, simplifier=200, pres=4000, ouverture=250, limite=None, **k):
    """Ajoute les régions qui manquent, sans toucher aux contours déjà publiés (voisins) : elles remplissent exactement le vide."""
    vide = proj(pays.difference(shapely.union_all(voisins).buffer(0)), 4326, crs).buffer(0)
    vide = vide.buffer(-ouverture).buffer(ouverture * 1.02, join_style='mitre').intersection(vide)      # sans les languettes de bordure
    if limite: vide = vide.intersection(shapely.union_all([p.buffer(limite) for p in parts.values()]))   # ne pas avaler les grandes eaux voisines
    autour = shapely.union_all([p.buffer(pres) for p in parts.values()])
    vide = MultiPolygon([x for x in polys(vide) if x.intersects(autour) and x.area > 2e5])
    return partition(parts, proj(vide, crs, 4326).buffer(0), crs, simplifier=simplifier, **k)
