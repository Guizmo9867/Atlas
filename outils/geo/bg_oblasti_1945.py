"""Bulgarie : les 9 régions (oblasti) de 1945 (01/01/2027), communes actuelles réunies d'après la liste des arrondissements de fin 1945.
Usage : python3 outils/geo/bg_oblasti_1945.py <bgr_admin2.geojson> [--sec]"""
import sys, geopandas as gpd
from regions import *
from pays_neuf import publier
CRS = 32635; g = gpd.read_file(sys.argv[1]).to_crs(CRS); g['geometry'] = g.geometry.buffer(0)
PROV = {'Blagoevgrad': 'gd', 'Burgas': 'bu', 'Dobrich': 'va', 'Gabrovo': 'pl', 'Haskovo': 'sz', 'Kardzhali': 'sz', 'Kyustendil': 'so', 'Lovech': 'pl', 'Montana': 'vr', 'Pazardzhik': 'pv', 'Pernik': 'so', 'Pleven': 'pl', 'Plovdiv': 'pv', 'Razgrad': 'ru', 'Ruse': 'ru', 'Shumen': 'va', 'Silistra': 'ru', 'Sliven': 'bu', 'Smolyan': 'pv', 'Sofia': 'so', 'Sofia-City': 'so', 'Stara Zagora': 'sz', 'Targovishte': 'va', 'Varna': 'va', 'Veliko Tarnovo': 'pl', 'Vidin': 'vr', 'Vratsa': 'vr', 'Yambol': 'bu'}
SAUF = {'Topolovgrad': 'bu', 'Knezha': 'vr', 'Nova Zagora': 'sz'}; assert set(SAUF) <= set(g.adm2_name)
g['o'] = [SAUF.get(r.adm2_name) or PROV[r.adm1_name] for r in g.itertuples()]; C = {k: surf(shapely.union_all(list(v.geometry), grid_size=1)) for k, v in g.groupby('o')}
BG = lire(G / 'geom-territoire-bg-bulgarie-1945-01-01.geojson'); M = partition(C, BG, CRS, simplifier=250); controle(M, BG)
Y = [{'source_id': 'src-bg-annuaire-1946', 'locator': 'p. 20-21, tableau 4 : 9 régions, 100 lignes d’arrondissements', 'usage': 'composition au 31/12/1945'}]; W = [{'source_id': 'src-wikipedia-bg-divisions', 'usage': 'fin des régions, 14 okrugs de 1949'}]
N = {'so': ('sofia', 'Sofia'), 'pv': ('plovdiv', 'Plovdiv'), 'sz': ('stara-zagora', 'Stara Zagora'), 'bu': ('bourgas', 'Bourgas'), 'va': ('varna', 'Varna'), 'ru': ('roussé', 'Roussé'), 'pl': ('pleven', 'Pleven'), 'vr': ('vratsa', 'Vratsa'), 'gd': ('gorna-djoumaya', 'Gorna Djoumaya')}
X = {'va': ' Choumen, siège en 1944, est réunie à Varna par un texte d’avril 1945 qui vaut depuis septembre 1944.', 'so': ' La ville de Sofia, à part en droit, est comprise dans le dessin.', 'gd': ' La ville s’appelle Blagoevgrad depuis 1950.'}
REG = [(i.replace('é', 'e'), 'Région de ' + n, 'région (oblast)', [('1945-01-01', [k], 'Une des neuf régions de Bulgarie, d’après la liste de fin 1945.' + X.get(k, ''), Y), ('1949-09-28', [k], 'Remplacée par 14 départements (okrugs) en septembre 1949. Leur contour n’est pas encore dessiné : l’ancien reste affiché. Selon les sources, les régions perdent leur rôle dès la constitution de décembre 1947.', W)]) for k, (i, n) in N.items()]
S = [{'source_id': 'src-hdx-cod-ab-bgr', 'locator': 'bgr_admin2', 'usage': 'tracé des communes'}]
P = {'licence': 'CC BY 3.0 IGO', 'attribution': 'UNICEF, HDX/OCHA (COD-AB Bulgarie), CC BY 3.0 IGO ; assemblage Atlas Eurasie ; côtes Natural Earth', 'precision': 'communes actuelles réunies d’après les arrondissements de fin 1945 ; simplification 250 m', 'sources': S, 'script': 'outils/geo/bg_oblasti_1945.py', 'operations': ['Union des communes par région', 'Partition, simplification, découpe par la Bulgarie de l’Atlas'], 'points_a_verifier': ['Les communes actuelles ne suivent pas toujours les anciens arrondissements : écart possible de quelques kilomètres.', 'Pas de surface officielle de 1945 trouvée pour le contrôle.']}
publier('bg', 'territoire-bg-bulgarie', 'bulgarie', M, [('1945-01-01', BG)], REG, P, S, 'Les neuf régions de Bulgarie en 1945.', essai='--sec' in sys.argv)
