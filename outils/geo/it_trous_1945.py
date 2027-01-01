"""Italie : les 13 provinces restées sans contour au 01/01/1945 (01/01/2027).
Istat 1936 (CC BY 4.0) à l'intérieur ; vers la France et la Yougoslavie, on va jusqu'à la frontière italienne de 1945 de l'Atlas.
Trieste et Carnaro (Fiume) : OpenHistoricalMap (CC0) ; Gorizia et Istrie : ce qui reste au nord et au sud ; Zara : la ville et Lagosta.
Usage : python3 outils/geo/it_trous_1945.py <atlas_2IT_geometries_proposees.geojson> [cache]"""
import json, sys
from shapely.geometry import box
from ohm import relations
from regions import *
I = ['subdivision-it-turin', 'subdivision-it-cuneo', 'subdivision-it-aoste', 'subdivision-it-imperia', 'subdivision-it-udine', 'subdivision-it-modene', 'subdivision-it-pistoia', 'subdivision-it-latina', 'subdivision-it-naples', 'subdivision-si-gorizia']
src = {f['properties']['entite_id']: shape(f['geometry']).buffer(0) for f in json.load(open(sys.argv[1], encoding='utf-8'))['features']}
C = 25832; B = lambda *b: proj(box(*b), 4326, C)
L = Lot('IT'); IT = lire(G / 'geom-territoire-it-italie-1945-01-01.geojson')
vois = [lire(G / f"{e['etats'][0]['geometrie_ref']}.geojson") for i, e in L.E.items() if e['etats'][0].get('geometrie_ref') and i not in I + ['subdivision-si-trieste', 'subdivision-hr-istrie', 'subdivision-hr-zadar']]
p = {i: proj(src[i], 4326, C).buffer(0) for i in I}
o, s = relations([2803199, 2803196], (sys.argv[2] + '/it.json') if len(sys.argv) > 2 else None); print(s.most_common(6))
p['subdivision-si-trieste'] = proj(o[2803199][1], 4326, C).buffer(0); fiume = proj(o[2803196][1], 4326, C).buffer(0)
for k in list(p):
    if k != 'subdivision-si-trieste': p[k] = p[k].difference(p['subdivision-si-trieste'])
pris = shapely.union_all([*p.values(), fiume]); est = proj(IT, 4326, C).intersection(B(13.3, 44.3, 15.1, 46.6)).difference(pris).difference(proj(shapely.union_all(vois).buffer(0), 4326, C))
nord = B(13.3, 45.72, 15.1, 46.6); gor, ist = [], []
for x in polys(est):
    if x.area > 1e6: (gor if x.representative_point().within(nord) else ist).append(x); print('reste est', round(x.area / 1e6), proj(x.representative_point(), C, 4326))
p['subdivision-si-gorizia'] = shapely.union_all([p['subdivision-si-gorizia'], *gor]); p['subdivision-hr-istrie'] = shapely.union_all(ist)
p['subdivision-hr-zadar'] = proj(IT, 4326, C).intersection(B(15.1, 42.5, 17.2, 44.4)); p['fiume'] = fiume
f = completer(p, vois, IT, C)
OFF = {'subdivision-si-gorizia': 2702, 'subdivision-si-trieste': 1230, 'subdivision-hr-istrie': 3718, 'subdivision-hr-zadar': 110, 'fiume': 1121}
controle(f, shapely.union_all(list(f.values())), OFF)
SRC = [{'source_id': 'src-istat-it-confins-provinces-1936', 'usage': 'tracé intérieur'}, {'source_id': 'src-openhistoricalmap', 'locator': 'relations 2803199, 2803196 ; frontière italienne de 1945', 'usage': 'Trieste, Fiume et frontière'}]
P = {'licence': 'CC BY 4.0', 'attribution': 'Istat, Confini delle unità amministrative a fini statistici (1936), CC BY 4.0 ; OpenHistoricalMap (CC0) ; assemblage Atlas Eurasie', 'precision': 'limites Istat de 1936, prolongées jusqu’à la frontière italienne de 1945 ; simplification 200 m', 'reserves': ['R2IT-02', 'R2IT-04'], 'sources': SRC, 'script': 'outils/geo/it_trous_1945.py',
     'operations': ['Le vide entre les provinces déjà dessinées et la frontière de 1945 est partagé entre les provinces manquantes'], 'points_a_verifier': ['Gorizia et Istrie : ce qui reste autour de Trieste et Fiume, surfaces proches des chiffres officiels.', 'Abetone compté dans Pistoia (1936), Ponza et Ventotene dans Littoria (1937).']}
if '--essai' not in sys.argv:
    # Carnaro (Fiume) n'avait pas de fiche (94e province, R2IT-08) : créée ici sur le modèle de l'Istrie
    if 'subdivision-hr-carnaro' not in L.E:
        e = json.loads(json.dumps(L.E['subdivision-hr-istrie']).replace('subdivision-hr-istrie', 'subdivision-hr-carnaro'))
        e['nom'] = 'Carnaro (Fiume)'; e['nom_court'] = 'Carnaro'; s0 = e['etats'][0]; s0.pop('geometrie_ref', None); s0['proprietes']['nom'] = 'Carnaro'; s0['proprietes'].pop('chef_lieu_propose', None)
        for x in s0['sources']: x['locator'] = x.get('locator', '').replace('Istria', 'Carnaro').replace('Pola', 'Fiume')
        L.d['entites'].append(e); L.E['subdivision-hr-carnaro'] = e
    f['subdivision-hr-carnaro'] = f.pop('fiume')
    for k in f:
        L.poser(k, ecrire(k, f[k], '1945-01-01', P), SRC[:1], 'Contour reconstitué par l’Atlas.')
    # Traité de paix, 15/09/1947 : pertes vers la France et la Yougoslavie, Territoire libre de Trieste
    IT47 = lire(GC / 'geom-territoire-it-italie-1947-09-15.geojson'); d = '1947-09-15'
    net = lambda g: MultiPolygon([x for x in polys(shapely.set_precision(g, 1e-5).intersection(shapely.set_precision(IT47, 1e-5), grid_size=1e-5)) if km2(x) > 0.5])
    f['subdivision-si-gorizia-47'] = shapely.union_all([f['subdivision-si-gorizia'], f['subdivision-si-trieste']], grid_size=1e-5)
    TR = [{'source_id': 'src-onu-traite-italie-1947-art2', 'usage': 'changement et date'}, {'source_id': 'src-openhistoricalmap', 'locator': 'Italie au 15/09/1947', 'usage': 'frontière du traité de paix'}]
    for k in ('subdivision-it-turin', 'subdivision-it-cuneo', 'subdivision-it-imperia', 'subdivision-it-aoste', 'subdivision-it-udine', 'subdivision-si-gorizia'):
        g = net(f.get(k + '-47', f[k])); perte = km2(f.get(k + '-47', f[k])) - km2(g); print(k, '1947 : perd', round(perte), 'km2')
        if perte > 3: L.changer(k, d, ecrire(k, MultiPolygon(polys(g)), d, P), 'Province réduite par le traité de paix du 15 septembre 1947.' + (' Elle reçoit Monfalcone, seul reste italien de la province de Trieste.' if 'gorizia' in k else ''), TR)
    for k in ('subdivision-si-trieste', 'subdivision-hr-istrie', 'subdivision-hr-zadar', 'subdivision-hr-carnaro'): L.E[k]['etats'][0]['valid_to'] = {'date': d, 'precision': 'exacte'}
    L.enregistrer()
