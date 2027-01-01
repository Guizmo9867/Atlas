"""Danemark : Copenhague et 22 amter au 01/01/1945 (01/01/2027).
Amter datés d'OpenHistoricalMap (CC0) ; Aarhus et Skanderborg : découpage d'avant 1867, rétabli le 01/04/1942 ; Jutland du Sud :
arrondissements prussiens de 1867-1920, sauf le Hviding Herred passé à Tønder (limite est en partie estimée).
Usage : python3 outils/geo/dk_amter_1945.py [dossier de cache]"""
import sys
from shapely.geometry import Point, LineString, box
from shapely.ops import split
from ohm import relations
from regions import *
cache = (sys.argv[1] + '/dk_tout.json') if len(sys.argv) > 1 else None
I = {2855389: 'amt-maribo', 2855390: 'amt-praesto', 2855394: 'amt-soro', 2855395: 'amt-holbaek', 2855401: 'amt-odense', 2855402: 'amt-svendborg', 2855412: 'amt-vejle', 2855413: 'amt-ribe', 2855415: 'amt-ringkobing', 2855424: 'amt-thisted', 2855425: 'amt-viborg', 2855426: 'amt-randers', 2855427: 'amt-aalborg', 2855428: 'amt-hjorring', 2856264: 'amt-frederiksborg', 2870096: 'kommune-kobenhavn', 2870219: 'amt-kobenhavn', 2855344: 'bornholm', 2858178: 'amt-aarhus', 2858179: 'amt-skanderborg', 2695060: 'tondern', 2695061: 'hadersleben', 2695071: 'apenrade', 2849796: 'ribe1970'}
o, src = relations(list(I), cache); g = {I[i]: proj(v[1], 4326, 25832).buffer(0) for i, v in o.items()}; print(src.most_common(5))
# Hviding Herred : ses trois paroisses du nord-ouest (passées à Ribe en 1970) donnent le début de la limite ; le reste est estimé
had = g.pop('hadersleben'); nord = g.pop('ribe1970').intersection(had.buffer(-200)); g.pop('apenrade')
P = lambda x, y: proj(Point(x, y), 4326, 25832)
ligne = LineString([P(9.000, 56.20), P(9.000, 55.40), P(8.973, 55.27), P(8.972, 55.17), P(8.980, 55.00), P(8.980, 54.00)])   # entre Spandet, Arrild à l'ouest et Gram, Toftlund à l'est
x0, y0, x1, y1 = had.buffer(20000).bounds
ouest = max(split(box(*had.buffer(20000).bounds), ligne).geoms, key=lambda q: q.contains(P(8.7, 55.2)))
hviding = had.intersection(ouest); print('Hviding', round(hviding.area / 1e6), 'dont 3 paroisses', round(nord.area / 1e6), round(nord.difference(hviding).area / 1e6))
g['amt-haderslev'] = had.difference(hviding); g['amt-tonder'] = g.pop('tondern').union(hviding)
DK = lire(G / 'geom-territoire-dk-danemark-1945-01-01.geojson'); z = proj(DK, 4326, 25832)
pris = shapely.union_all([x for x in g.values()]); sud = box(470000, 6070000, 575000, 6137000)
g['amt-aabenraa-sonderborg'] = z.buffer(3000).intersection(sud).difference(pris)
trous = [Polygon(r) for x in polys(g['kommune-kobenhavn']) for r in x.interiors]; print('trous', [round(t.area / 1e6, 1) for t in trous]); g['amt-kobenhavn'] = shapely.union_all([g['amt-kobenhavn'], *trous])
fr = P(12.5136, 55.6786)   # Frederiksberg, enclave du Københavns Amt dans Copenhague
print('Frederiksberg dans', [k for k, v in g.items() if v.contains(fr)])
OFF = {'kommune-kobenhavn': 73.8, 'amt-kobenhavn': 1176.2, 'amt-frederiksborg': 1343.8, 'amt-holbaek': 1752.1, 'amt-soro': 1479.1, 'amt-praesto': 1692.7, 'bornholm': 587.5, 'amt-maribo': 1794.9, 'amt-svendborg': 1666.7, 'amt-odense': 1810.7, 'amt-vejle': 2348.5, 'amt-skanderborg': 1711.1, 'amt-aarhus': 803.4, 'amt-randers': 2466.7, 'amt-aalborg': 2924.2, 'amt-hjorring': 2854.8, 'amt-thisted': 1775.6, 'amt-viborg': 3057.7, 'amt-ringkobing': 4662.3, 'amt-ribe': 3067.0, 'amt-haderslev': 1342.2, 'amt-tonder': 1308.5, 'amt-aabenraa-sonderborg': 1231.5}
f = partition(g, DK, 25832, simplifier=200, prioritaires=['kommune-kobenhavn']); controle(f, DK, OFF)
SRC = [{'source_id': 'src-openhistoricalmap', 'locator': 'relations ' + ', '.join(map(str, I)), 'usage': 'tracé des amter'}, {'source_id': 'src-dst-statistisk-aarbog1945', 'locator': 'tableau 1, p. 1', 'usage': 'contrôle des surfaces'}]
Pr = {'licence': 'CC0', 'attribution': 'OpenHistoricalMap (CC0), assemblage Atlas Eurasie ; côtes Natural Earth', 'precision': 'amter datés d’OpenHistoricalMap, simplification 200 m', 'reserves': ['R2DK-01', 'R2DK-03'], 'sources': SRC, 'script': 'outils/geo/dk_amter_1945.py', 'operations': ['Aarhus et Skanderborg : découpage d’avant 1867 (redevenu valable le 01/04/1942)', 'Haderslev et Tønder : arrondissements de 1867-1920, Hviding Herred rattaché à Tønder', 'Partition, simplification, découpe par le Danemark de l’Atlas'], 'points_a_verifier': ['Limite entre Haderslev et Tønder : estimée sur environ 20 km, à l’est d’Arrild.', 'Petits changements de communes non vérifiés un par un.']}
if '--essai' not in sys.argv:
    L = Lot('DK')
    for k in f: L.poser(f'subdivision-dk-{k}', ecrire(f'subdivision-dk-{k}', f[k], '1945-01-01', {**Pr, 'surface_officielle_km2': OFF[k]}), SRC[:1], 'Contour reconstitué par l’Atlas.')
    FO = lire(G / 'geom-territoire-dk-feroe-1945-01-01.geojson')   # Færø Amt = tout l'archipel
    L.poser('subdivision-fo-feroe', ecrire('subdivision-fo-feroe', MultiPolygon(polys(FO)), '1945-01-01', {**Pr, 'operations': ['Contour des Féroé de l’Atlas : l’amt couvre tout l’archipel'], 'points_a_verifier': []}), SRC[:1], 'Contour : tout l’archipel.')
    L.enregistrer()
