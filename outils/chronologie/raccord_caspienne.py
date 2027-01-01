"""Caspienne et Aral : recale les républiques sur le rivage dessiné par la carte — Claude, 01/01/2027, demande de Guizmo.

Le rivage relevé sur les cartes de 1946 (1:5 000 000) ne suivait pas l'eau affichée : bandes de terre sans république, côte prise pour une frontière.
On garde un seul trait de côte, celui de l'URSS de l'Atlas (Natural Earth 1:10m, domaine public) : c'est un rivage récent, pas celui de 1945.
Les frontières terrestres entre républiques ne bougent pas. À relancer après raccord_R1945-1949.py. Rejouable.
Usage (racine du dépôt) : python3 outils/chronologie/raccord_caspienne.py   (nécessite shapely)
"""
import json, pathlib
from shapely import make_valid, set_precision
from shapely.geometry import MultiPolygon, box, mapping, shape
from shapely.ops import unary_union
R = pathlib.Path(__file__).resolve().parents[2]; G = R / 'data/geometries'; P = 'geom-territoire-su-'
def polys(g):
    if g.geom_type == 'Polygon': return [g] if not g.is_empty else []
    return [q for x in getattr(g, 'geoms', []) for q in polys(x)]
net = lambda g: MultiPolygon(polys(make_valid(MultiPolygon(polys(make_valid(g))).buffer(0))))
lire = lambda p: net(shape(json.load(open(p, encoding='utf-8'))['geometry']))
ZONE = unary_union([box(46.3, 38.3, 50.9, 47.5), box(50.5, 37.2, 55.5, 47.5), box(57.5, 43, 62.3, 47.2)])
terre = net(unary_union([net(shape(f['geometry']).intersection(box(46, 36, 63, 48))) for f in json.load(open(R / 'app/public/fond/terres_10m.geojson', encoding='utf-8'))['features'] if shape(f['geometry']).intersects(box(46, 36, 63, 48))]))
# Golfe mort du Kultuk : la carte le montre en terre, l'URSS de l'Atlas l'avait laissé en creux
f_urss = G / f'snapshot0/{P}urss-1945-01-01.geojson'; j = json.load(open(f_urss, encoding='utf-8')); u0 = net(shape(j['geometry']))
creux = [p for p in polys(net(terre.intersection(box(52, 44.5, 55.5, 47)).difference(u0))) if p.area > 1e-4]
if creux:
    # seul le grand morceau qui touche le creux est refait, le reste du dessin ne bouge pas
    c = unary_union(creux).buffer(3e-5); morceaux = polys(shape(j['geometry'])); touche = [p for p in morceaux if p.intersects(c)]
    neuf = polys(net(unary_union([*touche, c.intersection(terre.buffer(3e-5))]))); u1 = MultiPolygon([p for p in morceaux if p not in touche] + neuf)
    print('URSS', len(touche), 'morceau refait', round(u0.area, 2), '→', round(u1.area, 2))
    rond = lambda x: [rond(y) for y in x] if isinstance(x[0], (list, tuple)) else [round(v, 5) for v in x]
    j['geometry'] = {'type': 'MultiPolygon', 'coordinates': rond(mapping(u1)['coordinates'])}
    f_urss.write_text(json.dumps(j, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
urss = lire(G / f'snapshot0/{P}urss-1945-01-01.geojson').intersection(ZONE)
commun = ['kazakhstan-1945-01-01-r', 'azerbaidjan-1945-01-01-r', 'ouzbekistan-1945-01-01-r', 'turkmenistan-1945-01-01-r']
fixes = unary_union([lire(next(G.rglob(f'{P}{n}-1945-01-01.geojson'))) for n in ('georgie', 'armenie')])
for russie in ('rsfsr-1945-01-01-r', 'rsfsr-1946-02-02-r', 'rsfsr-1946-04-07-r', 'rsfsr-1947-04-18-r'):
    ids = [russie, *commun]; d = {i: json.load(open(G / f'chronologie/{P}{i}.geojson', encoding='utf-8')) for i in ids}
    base = {i: net(shape(d[i]['geometry'])) for i in ids}
    dedans = {i: net(g.intersection(ZONE).intersection(urss)) for i, g in base.items()}
    reste = net(urss.difference(unary_union([*dedans.values(), fixes])))
    parts = {i: [dedans[i]] for i in ids}
    for m in polys(reste):
        # un vide qui touche plusieurs républiques est découpé en petits carreaux, chacun va à la plus proche
        x0, y0, x1, y1 = m.bounds; pas = 0.05; proches = [i for i in ids if dedans[i].distance(m) < 1e-4]
        if len(proches) < 2: parts[min(ids, key=lambda i: dedans[i].distance(m))].append(m); continue
        x = x0
        while x < x1:
            y = y0
            while y < y1:
                c = m.intersection(box(x, y, x + pas, y + pas))
                if not c.is_empty: parts[min(proches, key=lambda i: dedans[i].distance(c.centroid))].append(net(c))
                y += pas
            x += pas
    for i in ids:
        if i in commun and russie != 'rsfsr-1945-01-01-r': continue
        g = net(unary_union([base[i].difference(ZONE), *parts[i]]).buffer(2e-5).buffer(-2e-5))
        g = net(set_precision(MultiPolygon([p for p in polys(g) if p.area > 5e-6]), 1e-5))
        print(i, g.is_valid, round(base[i].area, 2), '→', round(g.area, 2), sum(len(p.exterior.coords) for p in polys(g)), 'points')
        d[i]['geometry'] = {'type': 'MultiPolygon', 'coordinates': mapping(g)['coordinates']}
        pr = d[i]['properties']; marque = 'Rivage Claude 01/01/2027 : '
        pr['operations'] = [o.replace('Caspienne et Aral inchangées.', '') for o in pr['operations'] if not o.startswith(marque)] + [marque + 'Caspienne et Aral recalées sur le rivage affiché (Natural Earth 1:10m, rivage récent, pas celui de 1945). Frontières terrestres inchangées. Script outils/chronologie/raccord_caspienne.py.']
        (G / f'chronologie/{P}{i}.geojson').write_text(json.dumps(d[i], ensure_ascii=False) + '\n', encoding='utf-8')
