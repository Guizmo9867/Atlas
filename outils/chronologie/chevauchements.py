"""Pré-calcule les recouvrements entre tracés de territoires — Claude, 27/12/2026 (demande de Guizmo : « quand une
frontière n'existe plus, elle ne doit plus être affichée »).

Pour chaque paire de tracés de territoires qui se recouvrent, on note la part de A couverte par B (0 à 1).
La carte s'en sert ainsi : un territoire dont le tracé n'est PAS documenté à la date (tracé repris ou « à redessiner »)
est masqué si un autre territoire, documenté ce jour-là, couvre au moins 5 % de son tracé (et n'est pas son enfant).
Ex. : l'Allemagne « de référence » de 1937 disparaît quand la Pologne d'après 1945 couvre sa partie est ;
la Ville libre de Dantzig disparaît sous la Pologne. Leur fiche reste.

À relancer après chaque lot qui ajoute des tracés. Écrit data/derives/chevauchements_traces.json.
Usage (racine du dépôt) : python3 outils/chronologie/chevauchements.py   (nécessite shapely)
"""
import glob, json, math, pathlib
from shapely.geometry import shape
from shapely import make_valid
from shapely.strtree import STRtree
R = pathlib.Path(__file__).resolve().parents[2]
D = R / 'data'
types, parents = {}, {}
for f in sorted(glob.glob(str(D / 'snapshot0/*.json'))) + sorted(glob.glob(str(D / 'chronologie/*.json'))):
    for e in json.load(open(f, encoding='utf-8')).get('entites', []):
        if e['type_entite'] != 'territoire': continue
        for s in e['etats']:
            if (s.get('proprietes') or {}).get('parent_id'): parents.setdefault(e['entite_id'], set()).add(s['proprietes']['parent_id'])
            for r in [s.get('geometrie_ref'), *[v['geometrie_ref'] for v in s.get('variantes_trace', [])]]:
                if r: types[r] = e['entite_id']
chemins = {pathlib.Path(p).stem: p for p in glob.glob(str(D / 'geometries/**/*.geojson'), recursive=True)}
ids = sorted(r for r in types if r in chemins)
def ancetre(x, y, n=0):  # y est-il un parent (ou grand-parent) de x ? Un parent ne « remplace » pas sa zone (ex. Russie / Touva)
    return n < 10 and any(p == y or ancetre(p, y, n + 1) for p in parents.get(x, ()))
def aire(g):  # km² approchés (projection locale), suffisant pour une part de recouvrement
    c = math.cos(math.radians(g.centroid.y)); return g.area * 111.32 * 110.57 * c
geoms = []
for i in ids:
    g = make_valid(shape(json.load(open(chemins[i], encoding='utf-8'))['geometry'])).buffer(0)
    geoms.append(g)
arbre = STRtree(geoms)
res = {}
for k, a in enumerate(geoms):
    aa = aire(a)
    if aa <= 0: continue
    for j in arbre.query(a):
        if j == k or types[ids[j]] == types[ids[k]] or ancetre(types[ids[k]], types[ids[j]]): continue
        b = geoms[j]
        if not a.intersects(b): continue
        part = aire(a.intersection(b)) / aa
        if part >= 0.01: res.setdefault(ids[k], {})[ids[j]] = round(part, 3)
out = {'note': "Part de chaque tracé (clé) couverte par un autre tracé (sous-clé). Calculé par outils/chronologie/chevauchements.py. Sert à masquer un tracé non documenté à la date quand un tracé documenté le recouvre (≥ 5 %).",
       'seuil_masquage': 0.05, 'recouvrements': res}
(D / 'derives').mkdir(exist_ok=True)
(D / 'derives' / 'chevauchements_traces.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(len(ids), 'tracés,', sum(len(v) for v in res.values()), 'recouvrements notés')
