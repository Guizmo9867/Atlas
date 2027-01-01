"""Roumanie : départements (județe) de 1945 à 1950 (01/01/2027).
Ancien royaume et Dobroudja : communes actuelles réunies d'après le département de leurs villages avant 1950 (ro_communes_1930.json, numéros de ligne du fichier ROU-ADM2).
Moldavie intérieure, Transylvanie et Banat : contours d'OpenHistoricalMap. Seuls les départements dont la surface colle aux chiffres officiels de 1930 sont dessinés.
Usage : python3 outils/geo/ro_judete_1945.py <cache OHM> <ROU-ADM2.geojson> [--sec]"""
import sys, pathlib, geopandas as gpd
from regions import *
from ohm import relations
from pays_neuf import nettoyer, publier
CRS = 3844; C0 = pathlib.Path(sys.argv[1]); SEC = '--sec' in sys.argv
g = gpd.read_file(sys.argv[2]).to_crs(CRS); g['geometry'] = g.geometry.buffer(0); T = json.load(open(pathlib.Path(__file__).with_name('ro_communes_1930.json'), encoding='utf-8'))
RO = lire(GC / 'geom-territoire-ro-roumanie-1945-03-09.geojson')
I = {'alba': 2928927, 'arad': 2829529, 'bihor': 2829450, 'brasov': 2928931, 'ciuc': 2928934, 'cluj': 2928936, 'fagaras': 2928928, 'hunedoara': 2928925, 'maramures': 2829519, 'mures': 2928937, 'nasaud': 2928938, 'odorhei': 2928933, 'salaj': 2829407, 'satu': 2928940, 'sibiu': 2928926, 'somes': 2928939, 'tmare': 2928930, 'tmica': 2928929, 'timis': 2829528, 'trei': 2928932, 'turda': 2928935, 'kraso': 2747633, 'temes': 2747634, 'bacau': 2943619, 'botosani': 2940712, 'covurlui': 2945088, 'falciu': 2943671, 'iasi': 2943493, 'putna': 2943652, 'roman': 2943496, 'tecuci': 2945087, 'tutova': 2945089, 'vaslui': 2943670}
O = {k: surf(proj(relations([i], C0 / f'ro_{k}.json')[0][i][1].buffer(0), 4326, CRS)) for k, i in {**I, 'bucovine': 2746401}.items()}
O['banat'] = surf(shapely.union(O.pop('kraso'), O.pop('temes'), grid_size=.1).difference(shapely.union_all([O['timis'], O['hunedoara'], O['arad']], grid_size=.1), grid_size=.1))
sid = lambda n: ''.join(c for c in __import__('unicodedata').normalize('NFD', n.lower()) if c.isalpha() or c in ' -').replace(' ', '-')
C = {**{sid(k): surf(shapely.union_all(list(g.geometry.iloc[v]), grid_size=1)) for k, v in T.items()}, **O}
M = partition(C, RO, CRS, simplifier=250, prioritaires=tuple(O)); M = {k: proj(v, CRS, 4326) for k, v in nettoyer({k: surf(proj(v, 4326, CRS)) for k, v in M.items()}, seuil=60).items()}; controle(M, RO)
OFF = {'Arad': 6248, 'Argeș': 4216, 'Bacău': 4410, 'Baia': 3353, 'Botoșani': 3077, 'Brăila': 4286, 'Buzău': 4936, 'Ciuc': 4993, 'Cluj': 4813, 'Constanța': 6910, 'Covurlui': 2662, 'Dâmbovița': 3440, 'Dolj': 6538, 'Dorohoi': 2846, 'Făgăraș': 2432, 'Fălciu': 2120, 'Gorj': 4579, 'Hunedoara': 7695, 'Ialomița': 7095, 'Iași': 3227, 'Ilfov': 5197, 'Maramureș': 3381, 'Mehedinți': 5320, 'Muscel': 3058, 'Năsăud': 4326, 'Neamț': 3977, 'Odorhei': 2977, 'Olt': 2863, 'Prahova': 5040, 'Putna': 3340, 'Râmnicu Sărat': 3324, 'Roman': 1880, 'Romanați': 3560, 'Tecuci': 2408, 'Teleorman': 4577, 'Timiș-Torontal': 7600, 'Tulcea': 8626, 'Tutova': 2498, 'Vâlcea': 4081, 'Vaslui': 2260, 'Vlașca': 4494}
CLE = {'Timiș-Torontal': 'timis'}; NORD = {'Ciuc', 'Odorhei', 'Maramureș', 'Năsăud'}; VIEUX = {'Ciuc', 'Cluj', 'Făgăraș', 'Hunedoara', 'Năsăud', 'Odorhei'}
X = {'Dorohoi': ' Plus petit qu’en 1930 : la région de Herța est soviétique.', 'Ilfov': ' La ville de Bucarest, à part en droit, est comprise dans le dessin.', 'Baia': ' Le pays de Broșteni, dans la montagne, en fait partie ; rattachement confirmé par la surface officielle.', 'Cluj': ' Jusqu’au 1er mai 1945, Cluj et Turda forment un seul département ; celui-ci n’est pas dessiné.'}
L30 = [{'source_id': 'src-wikipedia-ro-judete-interbelice', 'locator': 'tableau des 71 départements de 1930', 'usage': 'liste et surfaces'}]; W = [{'source_id': 'src-wikipedia-ro-judete-interbelice', 'usage': 'fin des départements le 06/09/1950'}]
REG = []
for n, o in OFF.items():
    k = CLE.get(n, sid(n)); s = km2(M[k]); e = 100 * (s / o - 1); d = '1945-05-01' if n == 'Cluj' else '1945-03-09' if n in NORD else '1945-01-01'; print(f'{n:16}{s:7.0f}{o:6}{e:+6.1f} %')
    t = 'Département du découpage d’avant-guerre, toujours en place en 1945.' + (' Revenu sous administration roumaine le 9 mars 1945.' if n in NORD else '') + X.get(n, '')
    if abs(e) > 7 and n != 'Dorohoi': t += f' Contour à vérifier : {s:.0f} km² dessinés pour {o} km² dans la liste de 1930.'
    if n in VIEUX: t += ' Tracé d’avant 1921 : les petits changements de 1925 ne sont pas repris.'
    REG.append((sid(n), 'Județ de ' + n, 'département (județ)', [(d, [k], t, L30), ('1950-09-06', [k], 'Supprimé le 6 septembre 1950, remplacé par de grandes régions. Leur contour n’est pas encore dessiné : l’ancien reste affiché.', W)]))
S = [{'source_id': 'src-geoboundaries-rou-adm2', 'locator': 'ROU-ADM2', 'usage': 'tracé des communes'}, {'source_id': 'src-openhistoricalmap', 'locator': 'relations des départements et comitats (voir le script)', 'usage': 'tracé'}, {'source_id': 'src-wikipedia-ro-communes', 'usage': 'département d’époque de chaque commune'}]
P = {'licence': 'CC BY 4.0', 'attribution': 'ANCPI, geoBoundaries (ROU-ADM2), CC BY 4.0 ; OpenHistoricalMap, CC0 ; assemblage Atlas Eurasie ; côtes Natural Earth', 'precision': 'communes actuelles réunies par département d’époque, ou contour OpenHistoricalMap ; simplification 250 m', 'sources': S, 'script': 'outils/geo/ro_judete_1945.py', 'operations': ['Union des communes par département', 'Une commune sans réponse suit ses voisines', 'Partition, simplification, découpe par la Roumanie de l’Atlas'], 'points_a_verifier': ['Limite possible à quelques kilomètres près : les communes actuelles ne sont pas celles de 1930.']}
publier('ro', 'territoire-ro-roumanie', 'roumanie', M, [('1945-01-01', lire(G / 'geom-territoire-ro-roumanie-1945-01-01.geojson')), ('1945-03-09', RO), ('1948-05-23', lire(GC / 'geom-territoire-ro-roumanie-1948-05-23.geojson'))], REG, P, S, 'Départements de Roumanie en 1945. Dix-sept ne sont pas dessinés (Transylvanie, Banat, Bucovine).', essai=SEC)
if not SEC:   # départements sans contour : fiche seule
    f = S0 / 'subdivisions_2-RO.json'; d = json.loads(f.read_text(encoding='utf-8')); ex = lambda x: {'date': x, 'precision': 'exacte'}
    for n in ['Alba', 'Bihor', 'Brașov', 'Câmpulung', 'Caraș', 'Mureș', 'Rădăuți', 'Sălaj', 'Satu Mare', 'Severin', 'Sibiu', 'Someș', 'Suceava', 'Târnava Mare', 'Târnava Mică', 'Trei Scaune', 'Turda']:
        d0 = '1945-05-01' if n == 'Turda' else '1945-03-09' if n in {'Mureș', 'Sălaj', 'Satu Mare', 'Someș', 'Trei Scaune'} else '1945-01-01'
        d['entites'].append({'entite_id': 'subdivision-ro-' + sid(n), 'type_entite': 'subdivision', 'nom': 'Județ de ' + n, 'nom_court': 'Județ de ' + n, 'etats': [{'etat_id': 'etat-01', 'valid_from': ex(d0), 'valid_to': {'date': '', 'precision': 'inconnue'}, 'statut': 'decoupage_de_droit_propose_sous_reserves', 'proprietes': {'nom': 'Județ de ' + n, 'niveau': 1, 'echelon': 1, 'parent_id': 'territoire-ro-roumanie', 'souverainete_id': 'roumanie', 'statut_administratif': 'département (județ)', 'note': 'Département de 1945, supprimé le 6 septembre 1950. Contour pas encore dessiné : aucune source libre assez sûre.'}, 'sources': L30}], 'relations': []})
    f.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
