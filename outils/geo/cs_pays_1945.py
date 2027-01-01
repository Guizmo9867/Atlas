"""Tchécoslovaquie : les pays (země, krajina) de 1945 (01/01/2027) : Bohême, Moravie-Silésie, Slovaquie. La Ruthénie subcarpatique a déjà sa fiche de territoire.
Usage : python3 outils/geo/cs_pays_1945.py <cache OHM>"""
import sys, pathlib
from ohm import relations
from regions import *
from pays_neuf import publier
o, src = relations([2856852, 2857449], pathlib.Path(sys.argv[1]) / 'cs_2pays.json'); CRS = 5514
CS = lire(G / 'geom-territoire-cs-tchecoslovaquie-1945-01-01.geojson'); RU = lire(G / 'geom-territoire-cs-ruthenie-subcarpatique-1945-01-01.geojson'); pays = CS.difference(RU).buffer(0)
pays = MultiPolygon([x for x in polys(pays) if x.area > 1e-5])
b, m = (surf(proj(o[i][1], 4326, CRS)) for i in (2856852, 2857449)); tout = surf(proj(pays, 4326, CRS)); s = surf(shapely.difference(tout, shapely.union_all([b, m]).buffer(50), grid_size=.1))
C = {'b': b, 'm': m, 's': MultiPolygon([x for x in polys(s) if x.area > 1e9])}
M = partition(C, pays, CRS, simplifier=200); controle(M, pays, {'b': 52064, 'm': 26808, 's': 49006})
S = [{'source_id': 'src-openhistoricalmap', 'locator': 'relations 2856852 (Země Česká) et 2857449 (Země Moravskoslezská)', 'usage': 'tracé'}]
W = [{'source_id': 'src-cs-decret-121-1945', 'locator': 'découpage de 1938 repris, sièges à Prague et à Brno', 'usage': 'nom et existence'}]; K = [{'source_id': 'src-cs-loi-280-1948', 'usage': 'remplacement par 19 régions le 01/01/1949'}]
D = 'Découpage de droit de la Tchécoslovaquie. Au 1er janvier 1945, l’Allemagne occupe le pays et le découpe autrement ({}). Les pays tchèques sont officiellement remis en place en novembre 1945.'
FIN = 'Supprimé le 1er janvier 1949, quand 19 régions (kraje) remplacent les anciens pays. Leur contour n’est pas encore dessiné : l’ancien reste affiché.'
REG = [('boheme', 'Bohême', 'pays (země)', [('1945-01-01', ['b'], D.format('Protectorat de Bohême-Moravie et région des Sudètes'), W), ('1949-01-01', ['b'], FIN, K)]),
       ('moravie-silesie', 'Moravie-Silésie', 'pays (země)', [('1945-01-01', ['m'], D.format('Protectorat de Bohême-Moravie et région des Sudètes'), W), ('1949-01-01', ['m'], FIN, K)]),
       ('slovaquie', 'Slovaquie', 'pays (krajina)', [('1945-01-01', ['s'], 'Slovaquie dans ses limites d’avant 1938. Au 1er janvier 1945, un État slovaque allié de l’Allemagne existe encore, et la Hongrie occupe le sud ; ces zones ont leur propre fiche.', W), ('1949-01-01', ['s'], FIN, K)])]
P = {'licence': 'CC BY 4.0', 'attribution': 'OpenHistoricalMap (CC0) ; assemblage Atlas Eurasie', 'precision': 'limite entre les pays : OpenHistoricalMap ; simplification 200 m', 'sources': S, 'script': 'outils/geo/cs_pays_1945.py', 'operations': ['Slovaquie = reste du pays, sans la Ruthénie subcarpatique'], 'points_a_verifier': ['Petits changements de frontière de 1946-1947 (Petržalka) non repris : la frontière du pays n’est pas encore redessinée.']}
publier('cs', 'territoire-cs-tchecoslovaquie', 'tchecoslovaquie', M, [('1945-01-01', pays)], REG, P, S, 'Bohême, Moravie-Silésie et Slovaquie. La Ruthénie subcarpatique est un territoire à part dans l’Atlas.')
