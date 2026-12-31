"""Contours ESTIMÉS de l'Ukraine et de la Biélorussie en 1945 — Claude, 31/12/2026 (accord de Guizmo : « on fait estimé »).

Méthode : le contour de 1946 redessiné par l'Atlas (lot R1945-1949), moins la Ruthénie subcarpatique pour l'Ukraine
(cédée le 30/01/1946), ajusté sur la frontière de l'URSS au 1er janvier 1945 déjà dessinée. Les petits vides entre
cette frontière et la république voisine sont donnés à la république qui les touche le plus.
Usage (racine du dépôt) : python3 outils/chronologie/contours_1945_ukraine_bielorussie.py ; puis chevauchements.py
"""
import glob, json, pathlib
from shapely import make_valid, box, set_precision, union_all
from shapely.geometry import shape, mapping, Polygon, MultiPolygon
R = pathlib.Path(__file__).resolve().parents[2]
P = {pathlib.Path(p).stem: p for p in glob.glob(str(R / 'data/geometries/**/*.geojson'), recursive=True)}
lire = lambda k: json.load(open(P['geom-territoire-' + k], encoding='utf-8'))
G = lambda k: make_valid(shape(lire(k)['geometry']))
surf = lambda g: MultiPolygon([p for x in getattr(g, 'geoms', [g]) for p in getattr(x, 'geoms', [x]) if isinstance(p, Polygon)])
U46, B46, S = G('su-ukraine-1946-04-02-r'), G('su-bielorussie-1946-02-05-r'), G('su-urss-1945-01-01')
ruth = G('cs-ruthenie-subcarpatique-1945-01-01')
voisins = {k: G(k) for k in ('su-rsfsr-1945-01-01-r', 'su-moldavie-1945-01-01', 'su-lituanie-1945-01-01-r', 'su-lettonie-1945-01-01-r')}
# les côtes (mer Noire, Azov) restent celles du contour de 1946 : on n'ajuste que l'ouest, du côté des frontières d'État
ouest = box(21, 45.6, 27.2, 54.35)
def ajuster(g): return surf((g - ouest) | (g & S & ouest))
u, b = ajuster(U46 - ruth), ajuster(B46)
reste = surf((S & ouest) - union_all([u, b, *voisins.values()]))
for t in reste.geoms:
    if t.area < 1e-7: continue
    z = t.buffer(1e-5); long = {k: z.boundary.intersection(g).length for k, g in (('u', u), ('b', b), *voisins.items())}
    k = max(long, key=long.get)
    if long[k] == 0: continue
    if k == 'u': u = surf(u | t.buffer(1e-6))
    elif k == 'b': b = surf(b | t.buffer(1e-6))
def propre(g):
    g = surf(make_valid(set_precision(g.buffer(2e-5).buffer(-2e-5), 1e-5)))
    return MultiPolygon([Polygon(p.exterior, [i for i in p.interiors if Polygon(i).area > 1e-4]) for p in g.geoms if p.area > 5e-5]) # sans miettes
def ecrire(g, code, modele, note, plus):
    f = lire(modele); p = f['properties']; gid = f'geom-territoire-su-{code}-1945-01-01-e'
    sources = {x['source_id']: x for x in p['sources'] + plus}
    q = dict(geometry_id=gid, entite_id=p['entite_id'], statut='provisoire_estime', licence='CC BY 4.0 + CC0', licence_url=p['licence_url'],
             attribution='Atlas · contour estimé d’après celui de 1946 et la frontière de l’URSS en 1945 (OpenHistoricalMap, CC0) · CC BY 4.0',
             note=note, operations=['Contour ESTIMÉ. Script outils/chronologie/contours_1945_ukraine_bielorussie.py'], date_validite='1945-01-01', precision_date='estimee', sources=list(sources.values()))
    json.dump(dict(type='Feature', properties=q, geometry=mapping(g)), open(R / f'data/geometries/chronologie/{gid}.geojson', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    return gid
if __name__ == '__main__':
    u, b = propre(u), propre(b)
    src_s = lire('su-urss-1945-01-01')['properties'].get('sources', []); src_r = lire('cs-ruthenie-subcarpatique-1945-01-01')['properties'].get('sources', [])
    gu = ecrire(u, 'ukraine', 'su-ukraine-1946-04-02-r', 'Contour estimé : celui de 1946, sans la Ruthénie subcarpatique, ajusté à l’ouest sur la frontière de l’URSS au 1er janvier 1945. Crimée en Russie.', src_s + src_r)
    gb = ecrire(b, 'bielorussie', 'su-bielorussie-1946-02-05-r', 'Contour estimé : celui de 1946, ajusté à l’ouest sur la frontière de l’URSS au 1er janvier 1945. Białystok en Pologne.', src_s)
    F = R / 'data/chronologie/U1945-1949_nouvelles_entites.json'; txt = F.read_text(encoding='utf-8'); d = json.loads(txt)
    for e in d['entites']:
        i = e['entite_id']
        if i == 'territoire-su-ukraine':
            for s in e['etats'][:3]: s['geometrie_ref'] = gu
            for s in e['etats'][3:5]: s['geometrie_ref'] = 'geom-territoire-su-ukraine-1946-04-02-r' # Ruthénie réunie le 30/01/1946 ; seul Lekárovce change le 2 avril
        if i == 'territoire-su-bielorussie':
            for s in e['etats'][:2]: s['geometrie_ref'] = gb
    for e in d['entites']:
        for s in e['etats']:
            if e['entite_id'] in ('territoire-su-ukraine', 'territoire-su-bielorussie') and s.get('geometrie_ref') and 'motif_trace' in s: s['motif_trace'] = s['motif_trace'].replace(' Aucun polygone complet réutilisable établi pour cet état.', '')
    F.write_text(json.dumps(d, ensure_ascii=False, indent=1) + ('\n' if txt.endswith('\n') else ''), encoding='utf-8')
    print(gu, len(u.geoms), gb, len(b.geoms))
