"""Yougoslavie : les six unités fédérales (républiques en 1946) à l'intérieur d'un seul pays, et les deux unités autonomes de Serbie (01/01/2027).
Usage : python3 outils/geo/yu_republiques_1945.py <cache OHM> <srb_admin2.geojson> [--sec]"""
import sys, pathlib, geopandas as gpd
from ohm import relations
from regions import *
from pays_neuf import publier, nettoyer
CRS = 3035; o, src = relations([2855625, 2879796, 2694631], pathlib.Path(sys.argv[1]) / 'yu_rep.json'); print({k: n for k, n in src.items() if k[0] or 'penstreet' in k[1].lower()})
Y45, Y47 = lire(G / 'geom-territoire-yu-yougoslavie-1945-01-01.geojson'), lire(GC / 'geom-territoire-yu-yougoslavie-1947-09-15.geojson'); U = shapely.union_all([Y45, Y47], grid_size=1e-5).buffer(0)
m = lambda g: surf(proj(g, 4326, CRS)); moins = lambda a, *b: surf(shapely.difference(a, shapely.union_all(list(b), grid_size=1), grid_size=1)); inter = lambda a, b: surf(shapely.intersection(a, b, grid_size=1))
u = m(U).buffer(0); ser, cro, mon = (inter(m(o[i][1].buffer(0)), u) for i in (2855625, 2879796, 2694631))
for n, x in (('serbie', ser), ('croatie', cro), ('montenegro', mon)): print(n, round(x.area / 1e6))
reste = moins(u, ser, cro, mon); bouts = {k: [] for k in ('slovenie', 'bosnie', 'macedoine', 'x')}
for x in polys(reste):
    c = proj(x.representative_point(), CRS, 4326); k = 'x' if x.area < 3e8 else 'slovenie' if c.y > 45.4 and c.x < 16.7 else 'macedoine' if c.y < 42.4 and c.x > 20.4 else 'bosnie'; bouts[k].append(x)
    if x.area > 5e6: print('  reste', round(x.area / 1e6), round(c.x, 2), round(c.y, 2), k)
g = gpd.read_file(sys.argv[2]).to_crs(CRS); g['geometry'] = g.geometry.buffer(0)
alb = lambda r: r.adm1_name == r.adm2_name and 'okrug' not in r.adm1_name
ks = surf(shapely.union_all([r.geometry for r in g.itertuples() if alb(r) and r.adm2_name != 'Leposaviq']).buffer(30)); vo = surf(shapely.union_all([r.geometry for r in g.itertuples() if any(k in r.adm1_name for k in ('banatski', 'bački', 'Sremski')) or (r.adm1_name == 'Grad Beograd' and r.adm2_name == 'Surčin')]).buffer(30))
C = {'kosovo': inter(ser, ks), 'voivodine': inter(ser, vo), 'croatie': cro, 'montenegro': mon}; C['serbie'] = moins(ser, ks, vo); C.update({k: surf(MultiPolygon(v)) for k, v in bouts.items() if k != 'x'})
nettoyer(C, 250); M = partition(C, U, CRS, simplifier=300)
controle(M, U, {'kosovo': 10887 - 539, 'voivodine': 21506, 'croatie': 56594, 'montenegro': 13812, 'bosnie': 51197, 'slovenie': 20273, 'macedoine': 25713})
A = [{'source_id': 'src-yu-avnoj-1943', 'usage': 'existence des six unités fédérales'}]; K = [{'source_id': 'src-yu-constitution-1946', 'usage': 'république populaire'}]; L = [{'source_id': 'src-yu-loi-serbie-1945', 'locator': 'loi 233, article 1, et lois spéciales', 'usage': 'date et composition'}]
D = 'Une des six unités de la Yougoslavie fédérale, décidée par les partisans en novembre 1943. Ce n’est pas un pays : c’est une région de la Yougoslavie. En janvier 1945, {}'
R = 'Devient une république populaire à l’intérieur de la Yougoslavie (constitution du 31 janvier 1946).'
REG = []
for rid, nom, k, t in (('slovenie', 'Slovénie', ['slovenie'], 'l’armée allemande l’occupe encore.'), ('croatie', 'Croatie', ['croatie'], 'les partisans tiennent la Dalmatie ; un État croate allié de l’Allemagne tient encore Zagreb.'), ('bosnie-herzegovine', 'Bosnie-Herzégovine', ['bosnie'], 'elle est partagée par les combats.'), ('serbie', 'Serbie', ['serbie', 'voivodine', 'kosovo'], 'elle est presque entièrement libérée. La Voïvodine et le Kosovo ont alors leur propre administration, parfois militaire.'), ('montenegro', 'Monténégro', ['montenegro'], 'il est libéré.'), ('macedoine', 'Macédoine', ['macedoine'], 'elle est libérée.')):
    REG.append((rid, nom, 'unité fédérale, république en 1946', [('1945-01-01', k, D.format(t), A), ('1946-01-31', k, R, K)]))
se = (2, 'subdivision-yu-serbie')
REG += [('voivodine', 'Voïvodine', 'province autonome', [('1945-09-09', ['voivodine'], 'Province autonome de Serbie, organisée par la loi de septembre 1945. Siège à Novi Sad.', L)], se), ('kosovo-metochie', 'Kosovo-Métochie', 'région autonome', [('1945-09-09', ['kosovo'], 'Région autonome de Serbie, organisée par la loi de septembre 1945. Siège provisoire à Prizren.', L)], se)]
S = [{'source_id': 'src-openhistoricalmap', 'locator': 'relations 2855625 (Serbie 1946), 2879796 (Croatie 1947), 2694631 (Monténégro 1946)', 'usage': 'tracé'}, {'source_id': 'src-hdx-cod-ab-srb', 'locator': 'srb_admin2', 'usage': 'tracé de la Voïvodine et du Kosovo'}]
P = {'licence': 'CC BY 4.0 et CC BY 3.0 IGO', 'attribution': 'OpenHistoricalMap (CC0) ; Institut géodésique de Serbie et Agence cadastrale du Kosovo, HDX/OCHA, CC BY 3.0 IGO ; assemblage Atlas Eurasie', 'precision': 'limites de 1946-1947 ; simplification 300 m', 'sources': S, 'script': 'outils/geo/yu_republiques_1945.py', 'operations': ['Serbie, Croatie et Monténégro : contours datés ; Slovénie, Bosnie-Herzégovine et Macédoine : le reste du pays', 'Kosovo sans Leposavić, ajouté en 1959'], 'points_a_verifier': ['Petits échanges de villages entre républiques en 1945-1947 (Srem, Sutorina, Štrigova) non repris.', 'Entre janvier et l’été 1945, les limites internes ne sont pas encore fixées partout.']}
publier('yu', 'territoire-yu-yougoslavie', 'yougoslavie', M, [('1945-01-01', Y45), ('1947-09-15', Y47)], REG, P, S, 'Yougoslavie : un seul pays. Ses républiques sont des régions à l’intérieur, pas des pays.', essai='--sec' in sys.argv)
