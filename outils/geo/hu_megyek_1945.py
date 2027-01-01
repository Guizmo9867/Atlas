"""Hongrie : les 25 comitats dans les frontières de 1938 (01/01/2027), puis le décret 4330/1945 du 8 juillet 1945.
Usage : python3 outils/geo/hu_megyek_1945.py <cache OHM> <HUN-ADM2.geojson (Lechner, geoBoundaries)> [--sec]"""
import sys, pathlib, geopandas as gpd
from ohm import relations
from regions import *
from pays_neuf import publier, nettoyer
I = {'baranya': [2829524], 'bekes': [2829217], 'csat': [2829215], 'csongrad': [2829219], 'fejer': [2829027], 'gymp': [2829530], 'hajdu': [2829509], 'heves': [2829444], 'jnsz': [2829445], 'kome': [2829521], 'ppsk': [2829222], 'tolna': [2829049], 'veszprem': [2829035], 'abauj': [2929719], 'bacs': [2746362], 'bihar': [2829450],
     'borsod': [2829348, 2829593], 'nograd': [2829350, 2829741], 'somogy': [2829034], 'sopron': [2829042], 'szabolcs': [2829510], 'szatmar': [2928940, 2829533, 2829352], 'vas': [2829047], 'zala': [2829036], 'zemplen': [2929720]}
o, src = relations([i for v in I.values() for i in v], pathlib.Path(sys.argv[1]) / 'hu_megyek.json'); CRS = 23700
H = lire(G / 'geom-territoire-hu-hongrie-1945-01-01.geojson'); z = surf(proj(H, 4326, CRS).buffer(500)); C = {}; pris = None
for k, v in I.items():
    g = surf(shapely.intersection(surf(proj(shapely.union_all([o[i][1].buffer(0) for i in v]), 4326, CRS)), z, grid_size=.1)); C[k] = g if pris is None else surf(shapely.difference(g, pris, grid_size=.1)); pris = g if pris is None else shapely.union(pris, g, grid_size=.1)
g = gpd.read_file(sys.argv[2]); b = surf(proj(shapely.union_all(list(g[g.shapeName.str.contains('Balatonfüred')].geometry.buffer(0))), 4326, CRS)); C['fured'] = surf(shapely.intersection(C['zala'], b, grid_size=.1)); C['zala'] = surf(shapely.difference(C['zala'], b, grid_size=.1))
nettoyer(C, 300); M = partition(C, H, CRS, simplifier=200)
controle(M, H, {'nograd': 2822, 'szatmar': 2147, 'kome': 1982})
OH = [{'source_id': 'src-hu-me-4330-1945', 'usage': 'noms et rattachements de juillet 1945'}]; AV = [{'source_id': 'src-hu-tet-hajdu-terfelosztas', 'locator': '25 comitats en 1945', 'usage': 'nombre et noms des comitats'}]
D0 = 'Comitat dans les frontières de 1938, rétablies par l’armistice du 20 janvier 1945. Au 1er janvier, la Hongrie applique encore le découpage agrandi de 1941 dans ce qu’elle tient.'
N = {'baranya': 'Baranya', 'bekes': 'Békés', 'csat': 'Csanád', 'csongrad': 'Csongrád', 'fejer': 'Fejér', 'gymp': 'Győr-Moson', 'hajdu': 'Hajdú', 'heves': 'Heves', 'jnsz': 'Jász-Nagykun-Szolnok', 'kome': 'Komárom-Esztergom', 'ppsk': 'Pest-Pilis-Solt-Kiskun', 'tolna': 'Tolna', 'veszprem': 'Veszprém', 'abauj': 'Abaúj', 'bacs': 'Bács-Bodrog', 'bihar': 'Bihar', 'borsod': 'Borsod-Gömör', 'nograd': 'Nógrád-Hont', 'somogy': 'Somogy', 'sopron': 'Sopron', 'szabolcs': 'Szabolcs', 'szatmar': 'Szatmár-Bereg', 'vas': 'Vas', 'zala': 'Zala', 'zemplen': 'Zemplén'}
import unicodedata
slug = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum() or c == '-')
NOM = {'kome': 'réunit ce qui reste de Komárom et d’Esztergom', 'nograd': 'réunit ce qui reste de Nógrád et de Hont', 'borsod': 'réunit Borsod et ce qui reste de Gömör et Kishont', 'szatmar': 'réunit ce qui reste de Szatmár, Ugocsa et Bereg'}
REG = []
for k, n in N.items():
    et = [('1945-01-01', ['zala', 'fured'] if k == 'zala' else [k], D0 + (f' Il {NOM[k]} ; ce nom est fixé par le décret du 8 juillet 1945.' if k in NOM else '') + (' Budapest, ville à part en droit, est comprise dans le dessin.' if k == 'ppsk' else ''), AV + (OH if k in NOM else []))]
    if k == 'zala': et.append(('1945-07-08', ['zala'], 'Le décret du 8 juillet 1945 donne à Veszprém le canton de Balatonfüred. Date de prise en charge réelle non connue.', OH))
    if k == 'veszprem': et.append(('1945-07-08', ['veszprem', 'fured'], 'Le décret du 8 juillet 1945 rattache le canton de Balatonfüred, venu de Zala. Date de prise en charge réelle non connue.', OH))
    REG.append((slug(n), 'Comitat de ' + n if n[0] not in 'AH' else 'Comitat d’' + n if n[0] == 'A' else 'Comitat de ' + n, 'comitat (vármegye)', et))
S = [{'source_id': 'src-openhistoricalmap', 'locator': 'comitats de 1867-1946', 'usage': 'tracé'}, {'source_id': 'src-lechner-hu-jarasok', 'locator': 'canton actuel de Balatonfüred', 'usage': 'tracé du canton rattaché en 1945'}]
P = {'licence': 'CC BY 4.0', 'attribution': 'OpenHistoricalMap (CC0 ; quelques lignes CC BY 4.0, GURS Slovénie) ; Lechner Tudásközpont, CC BY 4.0 ; assemblage Atlas Eurasie', 'precision': 'comitats d’OpenHistoricalMap coupés par la frontière de 1938 ; simplification 200 m', 'sources': S, 'script': 'outils/geo/hu_megyek_1945.py', 'operations': ['Comitats d’avant 1920 coupés par la frontière de 1938', 'Partition, simplification'], 'points_a_verifier': ['Seul le transfert de Balatonfüred est repris ; les autres petits changements de commune de 1945 ne le sont pas.', 'Limites du canton de Balatonfüred : celles d’aujourd’hui.']}
publier('hu', 'territoire-hu-hongrie', 'hongrie', M, [('1945-01-01', H), ('1947-09-15', lire(GC / 'geom-territoire-hu-hongrie-1947-09-15.geojson'))], REG, P, S, 'Les 25 comitats de Hongrie, 1945-1949. Budapest et les villes à droit municipal sont comprises dans leur comitat.', essai='--sec' in sys.argv)
