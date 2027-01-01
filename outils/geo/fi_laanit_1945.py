"""Contours des 10 grandes régions de Finlande au 01/01/1945 (9 lääni et Åland), reconstitués par l'Atlas (01/01/2027).
Communes historiques SAPO (FinnONTO/SeCo Aalto, via Sorvi, CC BY 4.0) réunies par province selon fi_laanit_1945_communes.json,
trous et recouvrements partagés à mi-distance entre provinces, puis découpe par le contour de la Finlande déjà dans l'Atlas.
Usage : python3 outils/geo/fi_laanit_1945.py <dossier des preuves 2.FI (sorvi_kunnat.rda, sorvi_polygons.rda)>
Besoin : rdata, geopandas, shapely >= 2.1."""
import json, sys, pathlib, warnings
import numpy as np, geopandas as gpd, rdata, shapely
from shapely import set_precision, coverage_simplify
from shapely.geometry import shape, Polygon, MultiPolygon, MultiPoint
from shapely.ops import unary_union
warnings.filterwarnings('ignore')
R = pathlib.Path(__file__).resolve().parents[2]; G = R / 'data/geometries/snapshot0'; GC = R / 'data/geometries/chronologie'
PREUVES = pathlib.Path(sys.argv[1]); AUJ = '2027-01-01'
T = json.loads((R / 'outils/geo/fi_laanit_1945_communes.json').read_text(encoding='utf-8'))['provinces']
# superficie officielle au début de 1945, lacs compris, mer exclue (annuaire 1944-45, tableau 2, p. 1)
OFFICIEL = {'laani-uusimaa': 12232, 'laani-turku-pori': 23014, 'aland': 1505, 'laani-hame': 21645, 'laani-viipuri': 10756, 'laani-mikkeli': 23016, 'laani-kuopio': 42980, 'laani-vaasa': 41468, 'laani-oulu': 61192, 'laani-laponie': 99305}
def rda(n): return list(rdata.conversion.convert(rdata.parser.parse_file(PREUVES / n)).values())[0]
def poly(x):
    if isinstance(x[0], list): return MultiPolygon([Polygon(p[0], [h for h in p[1:] if len(h) > 3]) for p in x if len(p) and len(p[0]) > 3])
    return Polygon(x[0], x[1:])
p = rda('sorvi_polygons.rda')
geo = dict(zip(p.x.str.rsplit('/', n=1).str[1], gpd.GeoSeries([poly(x) for x in p.geometry], crs=4326).to_crs(3067).buffer(0)))
lire = lambda f: shape(json.loads(f.read_text(encoding='utf-8'))['geometry']).buffer(0)
FIN = lire(G / 'geom-territoire-fi-finlande-1945-01-01.geojson'); FIN47 = lire(GC / 'geom-territoire-fi-finlande-1947-04-18.geojson')
zone = gpd.GeoSeries([FIN], crs=4326).to_crs(3067).iloc[0].buffer(3000)
surf = lambda g, pas=0.1: MultiPolygon([x for x in shapely.get_parts(set_precision(MultiPolygon([y for y in shapely.get_parts(shapely.get_parts(g)) if y.geom_type == 'Polygon']), pas)) if x.geom_type == 'Polygon'])
# 1. communes de 1945, puis contours de remplacement dans les vides seulement
prov = {k: unary_union([geo[i] for i in t['direct']]).intersection(zone) for k, t in T.items()}
vide = zone.difference(unary_union(list(prov.values())))
for i, c, k in ((i, c, k) for k, t in T.items() for i, c in t['remplacement']):
    g = geo[c].intersection(vide); prov[k] = prov[k].union(g); vide = vide.difference(g)
# 2. parties disputées (vides et recouvrements) : à la province la plus proche
K = list(prov); double = unary_union([prov[a].intersection(prov[b]) for n, a in enumerate(K) for b in K[:n]])
sur = {k: surf(prov[k].difference(double)) for k in K}
reste = unary_union([vide, double])
pts, qui = [], []
for k in K:
    c = shapely.get_coordinates(shapely.segmentize(sur[k].boundary, 300)); pts.append(c); qui += [k] * len(c)
pts, idx = np.unique(np.round(np.vstack(pts), 1), axis=0, return_index=True); qui = np.array(qui)[idx]
mp = shapely.points(pts); tree = shapely.STRtree(mp)
cellules = shapely.get_parts(shapely.voronoi_polygons(MultiPoint(mp), extend_to=zone))
cen = {k: [] for k in K}; a, b = shapely.STRtree(cellules).query(mp, predicate='within')
for i, j in zip(a, b): cen[qui[i]].append(cellules[j])
reste = surf(reste)
assert all(cen[k] for k in K)
part = {k: surf(shapely.union(surf(sur[k]), surf(surf(shapely.union_all(cen[k], grid_size=0.1)).intersection(reste, grid_size=0.1)), grid_size=0.1)) for k in K}
# 3. partition propre : on retire les miettes, puis on simplifie les limites communes (300 m)
occ = None
for k in K:
    g = part[k] if occ is None else part[k].difference(occ, grid_size=0.1); gros = [x for x in shapely.get_parts(g) if x.area > 3e5]
    part[k] = MultiPolygon([Polygon(x.exterior, [h for h in x.interiors if Polygon(h).area > 3e5]) for x in gros])
    occ = part[k] if occ is None else occ.union(part[k], grid_size=0.1)
dons = {k: [] for k in K}   # les miettes vont au voisin qui les touche le plus
for x in shapely.get_parts(surf(zone.difference(occ, grid_size=0.1))):
    autour = x.buffer(1); boite = autour.bounds
    dons[max(K, key=lambda k: shapely.clip_by_rect(part[k], *boite).intersection(autour).area)].append(x)
part = {k: surf(shapely.union_all([part[k], *dons[k]], grid_size=0.1)) for k in K}
simp = dict(zip(K, coverage_simplify([part[k] for k in K], 300)))
# 4. retour en degrés, découpe par la Finlande de l'Atlas
def final(pays):
    out, pris = {}, None
    for k in K:
        g = gpd.GeoSeries([simp[k]], crs=3067).to_crs(4326).iloc[0].buffer(0)
        g = set_precision(g, 1e-5).intersection(set_precision(pays, 1e-5), grid_size=1e-5)
        if pris is not None: g = g.difference(pris, grid_size=1e-5)
        out[k] = MultiPolygon([x for x in shapely.get_parts(g) if x.geom_type == 'Polygon'])
        pris = out[k] if pris is None else pris.union(out[k], grid_size=1e-5)
    for x in shapely.get_parts(set_precision(pays, 1e-5).difference(pris, grid_size=1e-5)):   # bords oubliés
        if x.geom_type == 'Polygon':
            k = min(K, key=lambda k: (out[k].distance(x), -out[k].buffer(1e-4).intersection(x.buffer(1e-4)).area)); out[k] = out[k].union(x, grid_size=1e-5)
    return {k: MultiPolygon([x for x in shapely.get_parts(g) if x.geom_type == 'Polygon' and x.area > 1e-8]) for k, g in out.items()}
km2 = lambda g: gpd.GeoSeries([g], crs=4326).to_crs(3067).area.iloc[0] / 1e6
def ecrire(k, g, ref, dossier, operations, usage_date):
    n = T[k]
    anneau = lambda c: [[round(x, 5), round(y, 5)] for x, y in c]
    m = [[anneau(x.exterior.coords)] + [anneau(h.coords) for h in x.interiors] for x in shapely.get_parts(g)]
    ge = {'type': 'Polygon', 'coordinates': m[0]} if len(m) == 1 else {'type': 'MultiPolygon', 'coordinates': m}
    pr = {'geometry_id': ref, 'entite_id': f'subdivision-fi-{k}', 'statut': 'reconstitue', 'date_reference': usage_date,
      'licence': 'CC BY 4.0', 'attribution': 'SAPO (FinnONTO Consortium / SeCo, Aalto University), traitement Sorvi (Pyry Kantanen, rOpenGov), CC BY 4.0 ; assemblage Atlas Eurasie ; côtes Natural Earth ; frontières du pays : OpenHistoricalMap (CC0), dont segments Kartverket (CC BY 4.0)',
      'precision': 'reconstitué à partir des communes historiques, elles-mêmes simplifiées : limites intérieures justes à 1 ou 2 km près ; simplification 300 m',
      'surface_km2': round(km2(g)), 'surface_officielle_1945_km2': OFFICIEL[k],
      'communes': {'contour_valable_en_1945': len(n['direct']), 'contour_d_une_autre_date': len(n['remplacement']), 'sans_contour': len(n['sans_contour'])},
      'reserves': ['R2FI-01'], 'sources': [
        {'source_id': 'src-sorvi-sapo-communes-historiques-finlande', 'locator': 'polygons1909_2009, kunnat1865_2021 ; liste : outils/geo/fi_laanit_1945_communes.json', 'usage': 'tracé des communes'},
        {'source_id': 'src-statfi-annuaire-1944-1945-finlande', 'locator': 'tableau 15 p. 14–37 (communes par province) ; tableau 2 p. 1 (superficies)', 'usage': 'rattachement des communes et contrôle des surfaces'},
        {'source_id': 'src-seco-hipla-licence-sapo', 'usage': 'licence'}],
      'operations': operations, 'auteur': 'Claude', 'date_creation': AUJ, 'script': 'outils/geo/fi_laanit_1945.py',
      'points_a_verifier': ['Petites enclaves communales absentes de la source.', 'Îles : trait de côte simplifié de Natural Earth.']}
    (dossier / f'{ref}.geojson').write_text(json.dumps({'type': 'Feature', 'geometry': ge, 'properties': pr}, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
OPS = ['Réunion des communes de 1945 par province', 'Communes sans contour de 1945 : contour de la même commune à la date la plus proche, dans les vides seulement', 'Vides et recouvrements restants partagés à mi-distance', 'Simplification 300 m des limites communes', 'Découpe par la Finlande de l’Atlas']
f45, f47 = final(FIN), final(FIN47)
P = R / 'data/snapshot0/subdivisions_2-FI.json'; d = json.loads(P.read_text(encoding='utf-8')); E = {e['entite_id']: e for e in d['entites']}
for k in K:
    eid = f'subdivision-fi-{k}'; ref = f'geom-{eid}-1945-01-01'; s = E[eid]['etats'][0]
    ecrire(k, f45[k], ref, G, OPS, '1945-01-01'); s['geometrie_ref'] = ref
    s['proprietes']['note'] = s['proprietes']['note'].replace('Aucun tracé validé livré.', 'Contour reconstitué par l’Atlas à partir des communes de l’époque.')
    if not any(x['source_id'] == 'src-sorvi-sapo-communes-historiques-finlande' for x in s['sources']):
        s['sources'].append({'source_id': 'src-sorvi-sapo-communes-historiques-finlande', 'locator': 'communes historiques SAPO réunies par province', 'usage': 'tracé reconstitué'})
    print(f"{k:18} {km2(f45[k]):8.0f} km2  officiel {OFFICIEL[k]:6}  écart {100*(km2(f45[k])/OFFICIEL[k]-1):+5.1f} %  morceaux {len(shapely.get_parts(f45[k])):3}  1947 : {km2(f47[k])-km2(f45[k]):+.1f}")
# 5. le seul changement prouvé jusqu'à fin 1949 : Jäniskoski–Niskakoski cédé à l'URSS le 18/04/1947 (Laponie)
e = E['subdivision-fi-laani-laponie']; s1 = e['etats'][0]; s1['valid_to'] = {'date': '1947-04-18', 'precision': 'exacte'}
ref = 'geom-subdivision-fi-laani-laponie-1947-04-18'
ecrire('laani-laponie', f47['laani-laponie'], ref, GC, OPS + ['Moins Jäniskoski–Niskakoski (Finlande de l’Atlas au 18/04/1947)'], '1947-04-18')
s2 = json.loads(json.dumps(s1)); s2.update(etat_id='etat-02', valid_from={'date': '1947-04-18', 'precision': 'exacte'}, valid_to={'date': '', 'precision': 'inconnue'}, geometrie_ref=ref)
s2['proprietes']['note'] = 'La province perd 176 km² au nord-est : Jäniskoski et Niskakoski passent à l’URSS le 18 avril 1947. ' + s1['proprietes']['note'].replace('Découpage de droit au 1er janvier 1945. Le début de validité est celui du Snapshot, pas la création de la province. ', '')
s2['sources'] = [{'source_id': 'src-s4649-v216', 'locator': 'Traité 2939, PDF p. 254 et 260, art. 1 et note 1', 'usage': '176 km² cédés, effet à l’échange des ratifications'}, {'source_id': 'src-s4649-fi', 'locator': 'Traité 2939, entrée en vigueur', 'usage': 'échange des ratifications le 18 avril 1947'}] + s1['sources']
e['etats'] = [s1, s2]
d['metadata_lot']['sans_trace'] = [e['entite_id'] for e in d['entites'] if not e['etats'][0].get('geometrie_ref')]
P.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
u = unary_union(list(f45.values())); somme = sum(km2(g) for g in f45.values())
print('trou', round(km2(FIN.difference(u)), 2), '| dehors', round(km2(u.difference(FIN)), 2), '| recouvrement', round(somme - km2(u), 2), 'km2')
