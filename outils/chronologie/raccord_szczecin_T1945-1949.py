"""Raccord de Szczecin (lot T1945-1949, point prioritaire n° 1 d'Ether) — Claude, 27/12/2026.

La zone soviétique garde son contour du 26/07/1945 jusqu'en octobre 1949, alors que Szczecin, Police et les îles passent
sous administration polonaise : affichés ensemble, les deux contours se chevauchent (≈ 860 puis 950 km²).
Sans créer d'état, on donne à l'état 03 de la zone deux variantes de tracé, aux dates des états polonais :
la zone moins le ressort polonais du même jour (géométries calculées avec shapely, fichiers ...-sans-pologne-*.geojson).
Idempotent. Usage : python3 outils/chronologie/raccord_szczecin_T1945-1949.py
"""
import json, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
P = R / 'data' / 'chronologie' / 'S1945_nouvelles_entites.json'
d = json.loads(P.read_text(encoding='utf-8'))
e = next(x for x in d['entites'] if x['entite_id'] == 'territoire-de-zone-su')
s = next(x for x in e['etats'] if x['etat_id'] == 'etat-03')
base = 'geom-territoire-de-zone-su-1945-07-26'
assert s.get('geometrie_ref') == base, s.get('geometrie_ref')
s['variantes_trace'] = [
    {'du': '1946-02-05', 'au': '1948-05-26', 'geometrie_ref': f'{base}-sans-pologne-1946-02-05', 'motif': 'moins le ressort polonais du 05/02/1946 (Szczecin, Police, îles)'},
    {'du': '1948-05-26', 'au': '1949-10-10', 'geometrie_ref': f'{base}-sans-pologne-1948-05-26', 'motif': 'moins le ressort polonais du 26/05/1948'},
]
P.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print('variantes posées sur territoire-de-zone-su/etat-03')
