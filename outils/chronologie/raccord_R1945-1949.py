"""Raccords des contours redessinés (lot R1945-1949) — Claude, 29/12/2026.

Ether a relevé les lignes sur des cartes de 1946 au 1:5 000 000 et au 1:10 000 000. Deux finitions, sans déplacer ses frontières terrestres :
  1. côtes océaniques : même trait de côte que tous les autres territoires de l'Atlas (Natural Earth 1:10m, domaine public,
     allégé à environ 400 m) ; la mer est retirée, les bouts de terre et les îles oubliés sont rendus à la république voisine.
     La Caspienne et l'Aral gardent le rivage de 1946 relevé par Ether (leur niveau a changé depuis) ;
  2. voisins déjà dessinés plus finement (Estonie, Moldavie, Géorgie, Arménie) : leur ligne est gardée ; le contour redessiné
     est coupé dessus et les petits vides entre les deux (moins de 3 000 km² chacun) sont comblés.
Part toujours de la livraison d'Ether : rejouable sans dérive.
Usage (racine du dépôt) : python3 outils/chronologie/raccord_R1945-1949.py <dossier du lot>   (nécessite shapely)
"""
import json, math, pathlib, sys
from shapely import make_valid, set_precision
from shapely.geometry import MultiPolygon, Point, box, mapping, shape
from shapely.ops import unary_union
R = pathlib.Path(__file__).resolve().parents[2]; LOT = pathlib.Path(sys.argv[1]); G = R / 'data/geometries'
P = 'geom-territoire-su-'
def polys(g):
    if g.geom_type == 'Polygon': return [g] if not g.is_empty else []
    return [q for x in getattr(g, 'geoms', []) for q in polys(x)]
surf = lambda g: MultiPolygon(polys(make_valid(g)))
net = lambda g: surf(surf(g).buffer(0))
km2 = lambda g: g.area * 111.32 * 110.57 * math.cos(math.radians(g.centroid.y)) if not g.is_empty else 0
lire = lambda p: net(shape(json.load(open(p, encoding='utf-8'))['geometry']))
ether = {f['properties']['geometry_id'][len(P):]: net(shape(f['geometry'])) for f in json.load(open(LOT / f'geometries/atlas_{LOT.name}_geometries_proposees.geojson', encoding='utf-8'))['features']}
terres = json.load(open(R / 'app/public/fond/terres_10m.geojson', encoding='utf-8'))
fs = terres['features'] if 'features' in terres else [terres]
terre = net(unary_union([net(shape(f.get('geometry', f))).simplify(0.004) for f in fs]))
INTERIEUR = unary_union([box(46.3, 36, 63, 48)])   # Caspienne et Aral : rivages de 1946, on n'y touche pas
urss = lire(G / f'snapshot0/{P}urss-1945-01-01.geojson').simplify(0.004).buffer(0)
sud = unary_union([lire(next(G.rglob(f'{P}{n}.geojson'))) for n in ('sakhaline-sud-1945-08-25', 'kouriles-meridionales-1945-09-05')])
fins = {n: lire(next(G.rglob(f'{P}{n}-1945-01-01.geojson'))) for n in ('estonie', 'moldavie', 'georgie', 'armenie')}
FINS = unary_union(list(fins.values())); PRES = FINS.buffer(0.4)
mer = box(-181, 35, 181, 84).difference(terre)
mer = unary_union([p for p in polys(mer) if p.area > 1]).difference(INTERIEUR)
commun = ['lettonie-1945-01-01-r', 'kazakhstan-1945-01-01-r', 'azerbaidjan-1945-01-01-r', 'carelo-finnoise-1945-01-01-r', 'kirghizie-1945-01-01-r', 'ouzbekistan-1945-01-01-r',
          'tadjikistan-1945-01-01-r', 'turkmenistan-1945-01-01-r', 'ukraine-1946-04-02-r', 'bielorussie-1946-02-05-r']
JEUX = [('rsfsr-1945-01-01-r', 'lituanie-1945-01-01-r', False), ('rsfsr-1946-02-02-r', 'lituanie-1945-06-r', False),
        ('rsfsr-1946-04-07-r', 'lituanie-1945-06-r', True), ('rsfsr-1947-04-18-r', 'lituanie-1945-06-r', True)]
FINAL = {}
for russie, lituanie, kgd in JEUX:
    ids = [russie, lituanie, *commun]
    base = {i: ether[i].difference(FINS) for i in ids}
    base = {i: net(unary_union([g.intersection(terre), g.intersection(INTERIEUR)])) for i, g in base.items()}
    ajouts = {i: [] for i in ids}
    tout = unary_union([*base.values(), FINS]).buffer(0)
    # petits vides entre un contour redessiné et un voisin plus fin, du côté soviétique
    trous = [p for p in polys(terre.intersection(urss).intersection(PRES).difference(tout)) if km2(p) < 3000 and p.distance(FINS) < 1e-5]
    # bouts de terre côtiers et îles, du côté soviétique
    cote = urss if russie.startswith('rsfsr-1945') else urss.union(sud)
    if lituanie.endswith('06-r'): cote = cote.union(box(20.9, 55.2, 21.5, 56.1))
    if kgd: cote = cote.union(ether[russie].intersection(box(19, 54, 23, 55.4)).buffer(0.12).intersection(box(19.3, 54.45, 22, 55.35)))
    reste = terre.intersection(cote).difference(unary_union([tout, *trous]).buffer(0)).difference(INTERIEUR)
    cotiers = [p for p in polys(reste) if p.distance(mer) < 0.02]
    for m in [*trous, *cotiers]:
        m = net(m.intersection(terre).difference(INTERIEUR) if m not in trous else m)
        if km2(m) < 0.02: continue
        proches = {i: m.distance(g) for i, g in base.items()}; dmin = min(proches.values())
        if m.distance(FINS) < dmin - 1e-6: continue   # île estonienne, etc.
        cand = [i for i, d in proches.items() if d <= dmin + 1e-6]
        b = m.buffer(1e-5)
        ajouts[max(cand, key=lambda i: b.intersection(base[i].boundary).length)].append(m)
    for i in ids:
        if i in commun and russie != 'rsfsr-1946-04-07-r': continue
        if i == 'lituanie-1945-06-r' and russie != 'rsfsr-1946-04-07-r': continue
        g = net(unary_union([base[i], *ajouts[i]]).buffer(2e-5).buffer(-2e-5))
        g = MultiPolygon([type(p)(p.exterior, [r for r in p.interiors if km2(type(p)(r)) > 0.5]) for p in polys(g) if km2(p) > 0.05])
        FINAL[i] = net(set_precision(g, 1e-5))
for i, g in FINAL.items():
    f = G / 'chronologie' / f'{P}{i}.geojson'; d = json.load(open(f, encoding='utf-8'))
    gm = mapping(g); d['geometry'] = {'type': 'MultiPolygon', 'coordinates': gm['coordinates']}
    pr = d['properties']; marque = 'Raccord Claude 29/12/2026 : '
    pr['operations'] = [o for o in pr['operations'] if not o.startswith(marque)] + [marque + 'côtes océaniques recalées sur Natural Earth 1:10m (domaine public), allégé à environ 400 m ; contour coupé sur les voisins déjà dessinés (Estonie, Moldavie, Géorgie, Arménie) et petits vides comblés. Caspienne et Aral inchangées. Script outils/chronologie/raccord_R1945-1949.py ; dessin d’origine dans la livraison d’Ether.']
    if not any(s.get('source_id') == 'src-natural-earth-10m' for s in pr['sources']): pr['sources'].append({'source_id': 'src-natural-earth-10m', 'locator': 'ne_10m_land + ne_10m_minor_islands', 'usage': 'trait de côte'})
    f.write_text(json.dumps(d, ensure_ascii=False) + '\n', encoding='utf-8')
    n = sum(len(p.exterior.coords) + sum(len(r.coords) for r in p.interiors) for p in polys(g))
    print(i, 'valide' if g.is_valid else 'INVALIDE', n, 'points', round(km2(ether[i])), '→', round(km2(g)), 'km²')
ks = [k for k in FINAL if not k.startswith('rsfsr') or '1946-04' in k]; ks.remove('lituanie-1945-01-01-r')
print('recouvrement max', max((round(km2(FINAL[a].intersection(FINAL[b])), 2), a, b) for n, a in enumerate(ks) for b in ks[n + 1:]))
print({n: {k: round(km2(FINAL[k].intersection(v)), 2) for k in ks if km2(FINAL[k].intersection(v)) > .5} for n, v in fins.items()})
