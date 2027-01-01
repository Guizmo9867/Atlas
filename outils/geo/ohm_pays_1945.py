"""Belgique (9 provinces) et Irlande (27 comtés, Cork et Waterford) au 01/01/1945, d'après OpenHistoricalMap (01/01/2027).
Usage : python3 outils/geo/ohm_pays_1945.py BE|IE [dossier de cache] [--essai]"""
import sys
from ohm import relations
from regions import *
PAYS = {
 'BE': dict(t='territoire-be-belgique', crs=31370, pref='subdivision-be-', ids={2945093: 'anvers', 2945082: 'brabant', 2945067: 'flandre-occidentale', 2945063: 'flandre-orientale', 2945073: 'hainaut', 2945108: 'liege', 2945097: 'limbourg', 2951909: 'luxembourg', 2951913: 'namur'}, prio=[],
   lic='CC BY 4.0', att='OpenHistoricalMap, d’après Statbel (Statistical sectors 2022, CC BY 4.0) ; assemblage Atlas Eurasie', res=['R2BE-01'],
   prec='provinces d’avant la frontière linguistique de 1963, reconstituées par OpenHistoricalMap à partir des secteurs statistiques', pts=['Petites corrections communales de 1945 à 1963 non vérifiées une par une.', 'Cantons de l’Est dans la province de Liège (droit belge).']),
 'IE': dict(t='territoire-ie-irlande', crs=2157, pref='subdivision-ie-', ids={2893637: 'comte-kilkenny', 2900858: 'comte-wexford', 2918529: 'comte-tipperary-du-nord', 2941186: 'comte-sligo', 2941188: 'comte-roscommon', 2941190: 'comte-mayo', 2941192: 'comte-leitrim', 2941267: 'comte-galway', 2941268: 'comte-clare', 2941279: 'comte-waterford', 2941286: 'comte-tipperary-du-sud', 2941293: 'comte-kerry', 2941301: 'comte-limerick', 2942067: 'comte-monaghan', 2942071: 'comte-donegal', 2942077: 'comte-cavan', 2942906: 'county-borough-cork', 2942920: 'comte-cork', 2942932: 'comte-laois', 2942934: 'comte-kildare', 2943391: 'comte-louth', 2943394: 'comte-meath', 2943398: 'comte-offaly', 2943421: 'comte-wicklow', 2943425: 'comte-westmeath', 2943426: 'comte-longford', 2943461: 'comte-dublin', 2943462: 'comte-carlow', 2943003: 'county-borough-waterford'}, prio=['county-borough-cork', 'county-borough-waterford'],
   lic='CC0', att='OpenHistoricalMap (CC0), d’après les cartes Ordnance Survey au six pouces ; assemblage Atlas Eurasie', res=['R2IE-01'],
   prec='comtés datés d’OpenHistoricalMap', pts=['Villes de Dublin et de Limerick sans contour : elles sont comprises dans le dessin de leur comté.', 'Waterford : limite d’avant la petite extension de 1944.'])}
c = sys.argv[1]; p = PAYS[c]; ids = {i: n for i, n in p['ids'].items() if n}; cache = next((a for a in sys.argv[2:] if not a.startswith('-')), None)
o, s = relations(list(ids), f'{cache}/{c}.json' if cache else None); print(s.most_common(6))
T = lire(G / f"geom-{p['t']}-1945-01-01.geojson"); g = {p['pref'] + ids[i]: proj(v[1], 4326, p['crs']).buffer(0) for i, v in o.items()}; assert len(g) == len(ids)
f = partition(g, T, p['crs'], simplifier=200, prioritaires=[p['pref'] + x for x in p['prio']]); controle(f, T)
if '--essai' not in sys.argv:
    S = [{'source_id': 'src-openhistoricalmap', 'locator': 'relations ' + ', '.join(map(str, ids)), 'usage': 'tracé'}]; L = Lot(c)
    P = {'licence': p['lic'], 'attribution': p['att'] + ' ; côtes Natural Earth', 'precision': p['prec'] + ' ; simplification 200 m', 'reserves': p['res'], 'sources': S, 'script': 'outils/geo/ohm_pays_1945.py', 'operations': ['Partition, simplification 200 m, découpe par le pays de l’Atlas'], 'points_a_verifier': p['pts']}
    for k in f: L.poser(k, ecrire(k, f[k], '1945-01-01', P), S, 'Contour reconstitué par l’Atlas.')
    L.enregistrer()
