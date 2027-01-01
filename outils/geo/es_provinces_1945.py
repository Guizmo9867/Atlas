"""Espagne : 50 provinces au 01/01/1945 (01/01/2027). Provinces de l'IGN (CC BY 4.0), stables depuis 1833-1927, moins les changements connus après 1945.
Usage : python3 outils/geo/es_provinces_1945.py <provinces IGN .geojson> <Gátova .geojson> [communes Girona/Barcelone .geojson] [--essai]"""
import json, sys
from regions import *
N = dict(zip(['Araba/Álava', 'Albacete', 'Alacant/Alicante', 'Almería', 'Ávila', 'Badajoz', 'Illes Balears', 'Barcelona', 'Burgos', 'Cáceres', 'Cádiz', 'Castelló/Castellón', 'Ciudad Real', 'Córdoba', 'A Coruña', 'Cuenca', 'Girona', 'Granada', 'Guadalajara', 'Gipuzkoa', 'Huelva', 'Huesca', 'Jaén', 'León', 'Lleida', 'La Rioja', 'Lugo', 'Madrid', 'Málaga', 'Murcia', 'Navarra', 'Ourense', 'Asturias', 'Palencia', 'Las Palmas', 'Pontevedra', 'Salamanca', 'Santa Cruz de Tenerife', 'Cantabria', 'Segovia', 'Sevilla', 'Soria', 'Tarragona', 'Teruel', 'Toledo', 'València/Valencia', 'Valladolid', 'Bizkaia', 'Zamora', 'Zaragoza'],
  'alava province-albacete province-alicante province-almeria province-avila province-badajoz baleares province-barcelone province-burgos province-caceres province-cadix province-castellon-de-la-plana province-ciudad-real province-cordoue province-la-corogne province-cuenca province-gerone province-grenade province-guadalajara guipuscoa province-huelva province-huesca province-jaen province-leon province-lerida la-rioja province-lugo province-madrid province-malaga province-murcie navarre province-ourense asturies province-palencia province-las-palmas province-pontevedra province-salamanque province-santa-cruz-de-tenerife cantabrie province-segovie province-seville province-soria province-tarragone province-teruel province-tolede province-valence province-valladolid biscaye province-zamora province-saragosse'.split()))
F = {f['properties']['nameunit']: shape(f['geometry']) for f in json.load(open(sys.argv[1], encoding='utf-8'))['features']}
C = 3035; g = {N[k]: proj(v, 4326, C).buffer(0).simplify(40) for k, v in F.items() if k in N}; g = {k: v.buffer(0) for k, v in g.items()}; assert len(g) == 50
def rendre(f, de, vers):
    for x in json.load(open(f, encoding='utf-8'))['features']:
        m = proj(shape(x['geometry']), 4326, C).buffer(60); print('rendu', x['properties']['nameunit'], round(m.area / 1e6)); g[de] = g[de].difference(m); g[vers] = g[vers].union(m)
rendre(sys.argv[2], 'province-valence', 'province-castellon-de-la-plana')   # Gátova, 1995
ES = lire(G / 'geom-territoire-es-espagne-1945-01-01.geojson'); f = partition(g, ES, C, simplifier=300); controle(f, ES)
if '--essai' not in sys.argv:
    S = [{'source_id': 'src-ign-es-unites-administratives', 'locator': 'provinces', 'usage': 'tracé'}, {'source_id': 'src-ign-es-licence-donnees-2015', 'usage': 'licence'}]; L = Lot('ES')
    P = {'licence': 'CC BY 4.0', 'attribution': 'BDLJE CC-BY 4.0 ign.es ; assemblage Atlas Eurasie ; côtes Natural Earth', 'precision': 'limites provinciales actuelles de l’IGN, presque inchangées depuis 1833 (Canaries : 1927), Gátova corrigée ; simplification 300 m', 'reserves': ['R2ES-01'], 'sources': S, 'script': 'outils/geo/es_provinces_1945.py', 'operations': ['Gátova rendue à Castellón (elle passe à Valence en 1995)', 'Partition, simplification 300 m, découpe par l’Espagne de l’Atlas'], 'points_a_verifier': ['San Quirce de Riopisuerga, village passé de Burgos à Palencia en 1973, non rendu.']}
    for k in f: L.poser('subdivision-es-' + k, ecrire('subdivision-es-' + k, f[k], '1945-01-01', P), S[:1], 'Contour reconstitué par l’Atlas.')
    L.enregistrer()
