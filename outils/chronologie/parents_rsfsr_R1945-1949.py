"""Rattache Touva et Petsamo à la RSFS de Russie (lot R1945-1949) — Claude, 29/12/2026.

Leur parent_id pointait « provisoirement » vers l'URSS tant que la fiche de la Russie n'existait pas (note de Touva).
La fiche existe depuis U1945-1949 et son contour depuis R1945-1949. Sans ce rattachement, la carte croit que la Russie
« remplace » Touva et Petsamo et masque leur contour en 1946. Idempotent. Usage : python3 outils/chronologie/parents_rsfsr_R1945-1949.py
"""
import json, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
P = R / 'data' / 'snapshot0' / 'lot01_nord_est.json'
brut = P.read_text(encoding='utf-8'); d = json.loads(brut)
ligne = next(x for x in brut.split('\n')[1:] if x.strip()); retrait = len(ligne) - len(ligne.lstrip(' ')) or None
n = 0
for e in d['entites']:
    if e['entite_id'] in ('territoire-su-touva', 'territoire-su-petsamo'):
        for s in e['etats']:
            if s['proprietes'].get('parent_id') == 'territoire-su-urss':
                s['proprietes']['parent_id'] = 'territoire-su-rsfsr'; n += 1
P.write_text(json.dumps(d, ensure_ascii=False, indent=retrait) + '\n', encoding='utf-8')
print(n, 'états rattachés à la RSFS de Russie')
