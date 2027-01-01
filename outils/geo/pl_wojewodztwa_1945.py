"""Pologne : voïvodies de 1945 à 1949 (01/01/2027). Le pays est découpé une seule fois en morceaux ; chaque date de loi les assemble autrement.
Usage : python3 outils/geo/pl_wojewodztwa_1945.py <cache OHM> <gminy.json (PRG, GUGiK)> [--essai]"""
import sys, geopandas as gpd, pathlib
from shapely import union_all
from ohm import relations
from regions import *
CACHE = pathlib.Path(sys.argv[1]); CRS = 2180
OHM = {'bia19': 2741468, 'bia45': 2695694, 'kie19': 2741470, 'kra34': 2927190, 'lub19': 2741463, 'lwo34': 2927191, 'pom20': 2741477, 'pom38': 2741460, 'poz19': 2741476, 'sla38': 2857456, 'war19': 2741469, 'lod19': 2741475, 'I': 2808187, 'II': 2808188, 'III': 2808189, 'IV': 2808190, 'IIb': 2808192,
       'kalisz': 2858690, 'turek': 2693635, 'tarnow': 2924039, 'dabrowa': 2924031, 'mielec': 2927188, 'elblag': 2693147, 'elblagV': 2694238, 'sztum': 2692549, 'lebork': 2694234, 'elk': 2888932, 'goldap': 2692648, 'olecko': 2692636,
       'pila': 2694877, 'strzelce': 2858663, 'gorzow': 2694124, 'gorzowV': 2694123, 'skwierzyna': 2693491, 'miedzyrzecz': 2746315, 'sulecin': 2694122, 'rzepin': 2694824, 'swiebodzin': 2694715, 'krosno': 2694146, 'gubin': 2694825, 'zielona': 2694710}
A = {}
for nom, ids in (('pl_a', [v for v in list(OHM.values())[:17]]), ('pl_b', list(OHM.values())[17:])):
    o, src = relations(ids, CACHE / f'{nom}.json'); A.update({k: surf(proj(o[v][1], 4326, CRS).buffer(0)) for k, v in OHM.items() if v in o and o[v][1] is not None}); print(nom, [s for s in src if s[0][0] or 'openstreetmap' in s[0][1].lower()] if False else '', {s: n for s, n in src.items() if s[0]})
g = gpd.read_file(sys.argv[2]).to_crs(CRS); g['geometry'] = g.geometry.buffer(0); g['n'] = g.JPT_NAZWA_; g['p'] = g.JPT_KOD_JE.str[:4]
def com(noms, *pow): r = g[g.n.isin(noms.split(',')) & (g.p.isin(pow) if pow else True)]; m = set(noms.split(',')) - set(r.n); assert not m, m; return surf(union_all([*r.geometry]).buffer(1))
def powiat(*codes): return surf(union_all([*g[g.p.isin(codes)].geometry]).buffer(1))
def moins(a, *b): return surf(shapely.difference(a, union_all(list(b), grid_size=.1), grid_size=.1))
def inter(a, b): return surf(shapely.intersection(a, b, grid_size=.1))
def plus(*b): return surf(union_all(list(b), grid_size=.1))
C = {}
# --- centre et est, d'après les limites de 1919-1939
C['pom6'] = inter(A['pom38'], powiat('2215', '2211', '2262', '2205', '2206', '2213', '2214')); C['pom'] = moins(A['pom38'], C['pom6'])
C['sla'] = A['sla38']
ouest = plus(A['kalisz'], inter(A['turek'], A['lod19']), inter(A['lod19'], plus(powiat('3009', '3010', '3062'), com('Władysławów,Brudzew,Tuliszków', '3027'), powiat('3023'), com('Pyzdry', '3030'), com('Gizałki', '3020'))))
C['poz'] = plus(moins(A['poz19'], A['pom38']), moins(inter(ouest, A['lod19']), A['pom38']))
C['lomza'] = inter(A['bia19'], plus(powiat('2007', '2062', '2014'), com('Kolno,Mały Płock,Stawiski,Turośl', '2006'))); bw = moins(A['bia19'], A['bia45'], C['lomza']); bw = MultiPolygon([x for x in polys(bw) if x.centroid.x < 745000 and x.centroid.y < 620000]); C['bia'] = moins(A['bia19'], C['lomza'], bw)
lw = inter(A['lub19'], plus(powiat('1403', '1433', '1429'), com('Osieck,Sobienie-Jeziory', '1417'), com('Paprotnia,Korczew', '1426'), com('Stężyca,Ryki,Nowodwór,Kłoczew,Dęblin', '0616')))
wl = inter(A['war19'], plus(powiat('1002', '1005', '1015', '1063', '1013'), com('Inowłódz,Czerniewice,Rzeczyca,Żelechlinek,Budziszewice,Lubochnia', '1016'), com('Chodów', '3009'), com('Głowno', '1020'), com('Puszcza Mariańska', '1438'), com('Nowe Miasto nad Pilicą', '1406')))
C['war'] = moins(plus(moins(A['war19'], wl), lw, bw, moins(A['pom20'], A['pom38'])), A['pom38'])
konop = inter(A['kie19'], plus(powiat('2605', '1007'), com('Przysucha,Gielniów,Klwów,Odrzywół,Rusinów,Borkowice', '1423'), com('Szydłowiec,Chlewiska', '1430'), com('Przedbórz', '1012'), com('Bliżyn', '2610')))
rad = inter(A['kie19'], plus(powiat('1012', '1010', '1062', '1016')))   # la ligne d'OHM met à tort cette bande du district de Radomsko et Piotrków à Kielce
C['miech'] = inter(A['kie19'], plus(powiat('1208'), com('Proszowice,Pałecznica,Radziemice,Koniusza,Nowe Brzesko', '1214'), com('Słomniki,Iwanowice,Michałowice,Igołomia-Wawrzeńczyce,Kocmyrzów-Luborzyca', '1206')))
C['olkusz'] = inter(A['kie19'], plus(powiat('1212'), com('Pilica,Żarnowiec,Kroczyce,Ogrodzieniec', '2416'), com('Sławków', '2401'), com('Skała,Sułoszowa,Jerzmanowice-Przeginia,Zielonki,Wielka Wieś', '1206')))
C['zagl'] = inter(moins(A['kie19'], C['olkusz']), plus(powiat('2401', '2465', '2475', '2409'), com('Zawiercie,Łazy,Poręba,Włodowice', '2416'), com('Ożarowice', '2413')))
C['lod'] = plus(moins(A['lod19'], ouest), moins(wl, A['pom38']), konop, rad)
C['kie'] = moins(A['kie19'], konop, rad, C['miech'], C['olkusz'], C['zagl'])
lub = moins(A['lub19'], lw); C['siedlce'] = inter(lub, plus(powiat('1426', '1464'), com('Olszanka,Łosice,Platerów,Sarnaki', '1410'))); C['lub'] = moins(lub, C['siedlce'])
est4 = inter(A['kra34'], plus(A['mielec'], powiat('1803', '1805', '1205'), com('Ropczyce,Ostrów,Wielopole Skrzyńskie,Sędziszów Małopolski,Iwierzyce', '1815'), com('Szerzyny,Rzepiennik Strzyżewski', '1216'))); C['kra4'] = moins(est4, A['tarnow'], A['dabrowa']); C['kra'] = moins(A['kra34'], C['kra4'])
C['rawa'] = inter(A['lwo34'], plus(com('Ulhówek,Lubycza Królewska,Bełżec', '0618'), surf(proj(shapely.box(23.68, 50.2, 24.6, 51), 4326, CRS)))); C['lwo'] = moins(A['lwo34'], C['rawa'])
# --- terres de l'Ouest et du Nord
DZ = surf(proj(lire(G / 'geom-territoire-de-dantzig-1945-01-01.geojson'), 4326, CRS)); W = moins(plus(A['II'], A['III'], A['IV'], A['I']), *[C[k] for k in C], DZ)
C['gda_n'] = inter(plus(A['elblag'], A['elblagV'], A['sztum'], inter(powiat('2207', '2209'), A['IV']), A['IV'].intersection(com('Kwidzyn,Gardeja,Sadlinki,Ryjewo,Kwidzyn', '2207'))), inter(A['IV'], W))
pr = com('Prabuty', '2207'); C['gda_n'] = moins(C['gda_n'], pr); C['gda_l'] = inter(A['lebork'], inter(A['III'], W))
C['bia_n'] = inter(plus(A['elk'], A['goldap'], A['olecko']), inter(A['IV'], W)); C['IV'] = moins(inter(A['IV'], W), C['gda_n'], C['bia_n'])
lubu = plus(*[A[k] for k in ('pila', 'strzelce', 'gorzow', 'gorzowV', 'skwierzyna', 'miedzyrzecz', 'sulecin', 'rzepin', 'swiebodzin', 'krosno', 'gubin')])
C['poz_III'] = inter(lubu, inter(A['III'], W)); C['III'] = moins(inter(A['III'], W), C['poz_III'], C['gda_l'])
C['poz_II'] = inter(plus(lubu, A['zielona'], com('Wschowa,Szlichtyngowa', '0812')), moins(inter(A['II'], W), A['III'])); C['II'] = moins(inter(A['II'], W), C['poz_II'], A['III'])
C['I'] = moins(inter(A['I'], W), A['II'], A['III']); C['dan'] = DZ
from pays_neuf import publier, nettoyer
nettoyer(C)
SURF46 = {'bia,lomza,bia_n': 22552, 'pom6,dan,gda_n,gda_l': 10725, 'kie': 18053, 'kra,miech,olkusz': 15918, 'lub,siedlce,rawa': 27742, 'lod': 20234 + 212, 'IV': 19319, 'pom': 20029, 'poz,poz_II,poz_III': 39244, 'lwo,kra4': 18201, 'III': 30252, 'sla,zagl,I': 15369, 'war': 28999 + 141, 'II': 24740,
  'pom6': 5588, 'miech': 1353, 'olkusz': 1361, 'zagl': 1404, 'siedlce': 1988, 'lomza': 2657, 'kra4': 4176, 'bia_n': 2584, 'gda_l': 1289}
PL46 = surf(proj(lire(GC / 'geom-territoire-pl-pologne-1946-02-05.geojson'), 4326, CRS)); tot = 0
for k, o in SURF46.items(): a = sum(km2(proj(inter(C[x], PL46), CRS, 4326)) for x in k.split(',')); print(f'{k:24}{a:8.0f} officiel {o:6} {100 * (a / o - 1):+6.1f} %')
print('vide', round(km2(proj(moins(PL46, *C.values()), CRS, 4326))))
if '--essai' in sys.argv:
    print('konop', round(km2(proj(konop, CRS, 4326))), 'attendu 3392 |', 'wl', round(km2(proj(wl, CRS, 4326))), 'attendu 4338 | lw', round(km2(proj(lw, CRS, 4326))), 'attendu 4621')
    for x in sorted(polys(moins(PL46, *C.values())), key=lambda x: -x.area)[:10]: q = proj(x.representative_point(), CRS, 4326); print('  vide', round(x.area / 1e6), round(q.x, 2), round(q.y, 2), [round(v, 2) for v in proj(x, CRS, 4326).bounds])
    K = list(C); [print('  double', a, b, round(C[a].intersection(C[b]).area / 1e6)) for n, a in enumerate(K) for b in K[:n] if C[a].intersects(C[b]) and C[a].intersection(C[b]).area > 1e7]
    sys.exit()

# --- assemblage
F = [('1945-01-01', lire(G / 'geom-territoire-pl-pologne-1945-01-01.geojson'))] + [(d, lire(GC / f'geom-territoire-pl-pologne-{d}.geojson')) for d in ('1945-08-01', '1946-02-05', '1948-05-26')]
F.insert(1, ('1945-04-07', shapely.union_all([F[0][1], lire(G / 'geom-territoire-de-dantzig-1945-01-01.geojson')], grid_size=1e-5)))
M = partition(C, shapely.union_all([f for _, f in F], grid_size=1e-5).buffer(0), CRS, simplifier=250)
loi = lambda *i: [{'source_id': {'GDA': 'src-s1945-eli57', 'MIE': 'src-pl-du-1945-38', 'RZE': 'src-pl-du-1945-168', 'TAR': 'src-pl-du-1945-160', 'DIS': 'src-pl-rymar-gorzow', 'W': 'src-wikipedia-pl-podzial-1944-1950'}[x], 'usage': 'date et contenu du changement'} for x in i]
D0 = 'Découpage d’avant-guerre, remis en place par la Pologne en août 1944. Au 1er janvier 1945, l’ouest du pays est encore occupé par l’Allemagne.'; W = loi('W')
OUEST = 'District administratif créé le 14 mars 1945 dans les anciennes terres allemandes ; montré à partir du 1er août 1945, quand la frontière de l’Oder et de la Neisse est sur la carte. À partir du 25 septembre 1945, des voïvodes voisins y gèrent plusieurs cantons, sans changer la limite de droit.'
v, o = 'voïvodie', 'district administratif (okręg)'
R46 = 'Nouvelle voïvodie créée dans les anciennes terres allemandes.'; A46 = 'La voïvodie reçoit une partie des anciennes terres allemandes.'
REG = [('varsovie', 'Voïvodie de Varsovie', v, [('1945-01-01', ['war', 'lomza'], D0 + ' La ville de Varsovie, à part en droit, est comprise dans le dessin.', W), ('1945-08-18', ['war'], 'Le canton de Łomża passe à Białystok.', loi('RZE')), ('1949-01-01', ['war', 'siedlce'], 'Le canton de Siedlce arrive de Lublin.', W)]),
 ('lodz', 'Voïvodie de Łódź', v, [('1945-01-01', ['lod'], D0 + ' La ville de Łódź, à part depuis septembre 1944, est comprise dans le dessin.', W)]),
 ('poznan', 'Voïvodie de Poznań', v, [('1945-01-01', ['poz'], D0, W), ('1946-06-28', ['poz', 'poz_II', 'poz_III'], A46, W)]),
 ('pomeranie', 'Voïvodie de Poméranie', v, [('1945-01-01', ['pom', 'pom6'], D0, W), ('1945-04-07', ['pom'], 'Six cantons du nord forment, avec Dantzig, la voïvodie de Gdańsk.', loi('GDA'))]),
 ('gdansk', 'Voïvodie de Gdańsk', v, [('1945-04-07', ['pom6', 'dan'], 'Voïvodie créée avec l’ancienne ville libre de Dantzig et six cantons de Poméranie.', loi('GDA')), ('1946-06-28', ['pom6', 'dan', 'gda_n', 'gda_l'], A46, W)]),
 ('bialystok', 'Voïvodie de Białystok', v, [('1945-01-01', ['bia'], D0, W), ('1945-08-18', ['bia', 'lomza'], 'Le canton de Łomża arrive de Varsovie.', loi('RZE')), ('1946-06-28', ['bia', 'lomza', 'bia_n'], A46, W)]),
 ('lublin', 'Voïvodie de Lublin', v, [('1945-01-01', ['lub', 'siedlce'], D0, W), ('1945-08-09', ['lub', 'siedlce', 'rawa'], 'La commune de Tarnoszyn et ses voisines, restes de la voïvodie de Lwów, rejoignent Lublin.', loi('TAR')), ('1949-01-01', ['lub', 'rawa'], 'Le canton de Siedlce passe à Varsovie.', W)]),
 ('kielce', 'Voïvodie de Kielce', v, [('1945-01-01', ['kie', 'miech', 'olkusz', 'zagl'], D0, W), ('1945-04-01', ['kie', 'olkusz', 'zagl'], 'Le canton de Miechów passe à Cracovie.', loi('MIE')), ('1945-08-18', ['kie'], 'Będzin et Zawiercie passent à la Silésie, Olkusz à Cracovie.', loi('RZE'))]),
 ('cracovie', 'Voïvodie de Cracovie', v, [('1945-01-01', ['kra', 'kra4'], D0, W), ('1945-04-01', ['kra', 'kra4', 'miech'], 'Le canton de Miechów arrive de Kielce.', loi('MIE')), ('1945-08-18', ['kra', 'miech', 'olkusz'], 'Quatre cantons de l’est passent à Rzeszów ; Olkusz arrive de Kielce.', loi('RZE'))]),
 ('silesie', 'Voïvodie de Silésie', v, [('1945-01-01', ['sla'], D0, W), ('1945-08-18', ['sla', 'zagl'], 'Będzin et Zawiercie arrivent de Kielce.', loi('RZE')), ('1946-06-28', ['sla', 'zagl', 'I'], 'La Silésie d’Opole rejoint la voïvodie.', W)]),
 ('lwow', 'Voïvodie de Lwów, partie ouest', v, [('1945-01-01', ['lwo', 'rawa'], D0 + ' Lwów et l’est de la voïvodie sont côté soviétique ; l’ouest est déjà dirigé depuis Rzeszów.', W), ('1945-08-09', ['lwo'], 'La commune de Tarnoszyn et ses voisines passent à Lublin.', loi('TAR')), ('1945-08-18', None, '', [])]),
 ('rzeszow', 'Voïvodie de Rzeszów', v, [('1945-08-18', ['lwo', 'kra4'], 'Voïvodie créée avec l’ouest de l’ancienne voïvodie de Lwów et quatre cantons de Cracovie.', loi('RZE'))]),
 ('okreg-slask-opolski', 'District I, Silésie d’Opole', o, [('1945-08-01', ['I'], OUEST, loi('DIS', 'W')), ('1946-06-28', None, '', [])]),
 ('okreg-dolny-slask', 'District II, Basse-Silésie', o, [('1945-08-01', ['II', 'poz_II'], OUEST, loi('DIS', 'W')), ('1946-06-28', None, '', [])]),
 ('okreg-pomorze-zachodnie', 'District III, Poméranie occidentale', o, [('1945-08-01', ['III', 'gda_l', 'poz_III'], OUEST, loi('DIS', 'W')), ('1946-06-28', None, '', [])]),
 ('okreg-mazurski', 'District IV, Mazurie', o, [('1945-08-01', ['IV', 'gda_n', 'bia_n'], OUEST, loi('DIS', 'W')), ('1946-06-28', None, '', [])]),
 ('wroclaw', 'Voïvodie de Wrocław', v, [('1946-06-28', ['II'], R46, W)]), ('szczecin', 'Voïvodie de Szczecin', v, [('1946-06-28', ['III'], R46, W)]), ('olsztyn', 'Voïvodie d’Olsztyn', v, [('1946-06-28', ['IV'], R46, W)])]
S = [{'source_id': 'src-openhistoricalmap', 'locator': 'voïvodies de 1919-1939, districts de 1945, cantons allemands', 'usage': 'tracé'}, {'source_id': 'src-t4549-prg', 'locator': 'communes actuelles', 'usage': 'limites de cantons absentes d’OpenHistoricalMap'}]
P = {'licence': 'CC BY 4.0', 'attribution': 'OpenHistoricalMap (CC0 et CC BY 4.0) ; PRG, GUGiK (données publiques) ; assemblage Atlas Eurasie', 'precision': 'assemblage de voïvodies d’avant-guerre, de cantons allemands et de communes actuelles ; simplification 250 m ; surfaces à moins de 4 % des chiffres de 1946', 'sources': S, 'script': 'outils/geo/pl_wojewodztwa_1945.py', 'operations': ['Découpage du pays en morceaux', 'Assemblage selon la date', 'Découpe par la Pologne de l’Atlas'], 'points_a_verifier': ['Limites de quelques cantons faites avec des communes actuelles (Łomża, Garwolin, Kutno, Końskie, Olkusz, Siedlce…).', 'Canton de Łomża : 10 % trop grand par rapport au chiffre de 1946.']}
publier('pl', 'territoire-pl-pologne', 'pologne', M, F, REG, P, S, 'Voïvodies de Pologne, 1945-1949. Les villes de Varsovie et de Łódź, à part en droit, sont comprises dans la voïvodie qui les entoure.', essai='--sec' in sys.argv)
