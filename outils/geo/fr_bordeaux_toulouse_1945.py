"""France : régions de Bordeaux et de Toulouse en 1945, contour ESTIMÉ (accord de Guizmo, 01/01/2027).
On ne sait pas à quelle région allait la partie non occupée de la Gironde et des Landes : les deux départements sont mis entiers à Bordeaux."""
import json
from regions import *
L = Lot('FR'); D = '1945-01-01'; PRE = 'subdivision-fr-commissariat-'
REG = {'bordeaux': ['gironde', 'landes', 'lot-et-garonne', 'pyrenees-atlantiques'], 'toulouse': ['ariege', 'haute-garonne', 'gers', 'lot', 'hautes-pyrenees', 'tarn', 'tarn-et-garonne']}
ref = lambda e: L.E[e]['etats'][0].get('geometrie_ref')
vois = [lire(G / f'{ref(e)}.geojson') for e in L.E if e.startswith(PRE) and ref(e) and e[len(PRE):] not in REG]
FR = lire(G / 'geom-territoire-fr-france-1945-01-01.geojson'); parts = {k: proj(shapely.union_all([lire(G / f"{ref('subdivision-fr-' + d)}.geojson") for d in v]).buffer(0), 4326, 2154) for k, v in REG.items()}
f = completer(parts, vois, FR, 2154, simplifier=400, limite=3000); controle(f, shapely.union_all(list(f.values())), {k: km2(proj(g, 2154, 4326)) for k, g in parts.items()})
T = {'bordeaux': 'Contour estimé par l’Atlas : Basses-Pyrénées et Lot-et-Garonne sont prouvés ; la Gironde et les Landes sont mises entières à Bordeaux, sans preuve pour leur ancienne partie non occupée.',
     'toulouse': 'Contour estimé par l’Atlas : les sept départements prouvés ; une partie de la Gironde et des Landes a pu dépendre encore de Toulouse, sans preuve.'}
S = [{'source_id': 'src-trfgis-departements-1940', 'usage': 'tracé des départements'}, {'source_id': 'src-an-reponse-regions-1981-01-12', 'locator': 'Q37966–37967, p.164', 'usage': 'composition, incomplète'}]
for k in f:
    P = {'licence': 'CC BY 4.0', 'attribution': 'Victor Gay, TRF-GIS Départements, v2.4, CC BY 4.0 ; assemblage Atlas Eurasie', 'precision': 'contour estimé : union de départements entiers', 'reserves': ['R2FR-03'], 'sources': S, 'script': 'outils/geo/fr_bordeaux_toulouse_1945.py', 'operations': ['Union des départements', 'Raccord aux régions voisines déjà dessinées'], 'points_a_verifier': [T[k]]}
    L.poser(PRE + k, ecrire(PRE + k, f[k], D, P, statut='provisoire_estime'), S[:1], T[k])
L.enregistrer()
