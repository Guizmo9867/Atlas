"""Portugal : 11 provinces du continent et 4 districts des îles au 01/01/1945 (01/01/2027).
Communes de la CAOP (DGT, CC BY 4.0) réunies par province du Code administratif de 1936 ; îles : contour de l'Atlas.
Usage : python3 outils/geo/pt_provincias_1945.py <ContinenteConcelhos.geojson> [--essai]"""
import sys, unicodedata
from shapely.geometry import box
from regions import *
n = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalpha())
DIST = {'braga': 'minho', 'vianadocastelo': 'minho', 'vilareal': 'tras-os-montes-e-alto-douro', 'braganca': 'tras-os-montes-e-alto-douro', 'porto': 'douro-litoral', 'aveiro': 'beira-litoral', 'coimbra': 'beira-litoral', 'viseu': 'beira-alta', 'guarda': 'beira-alta', 'castelobranco': 'beira-baixa', 'santarem': 'ribatejo', 'lisboa': 'estremadure', 'leiria': 'estremadure', 'setubal': 'estremadure', 'evora': 'haut-alentejo', 'portalegre': 'haut-alentejo', 'beja': 'bas-alentejo', 'faro': 'algarve'}
SAUF = {'tras-os-montes-e-alto-douro': 'Armamar,Lamego,São João da Pesqueira,Tabuaço,Vila Nova de Foz Côa', 'douro-litoral': 'Arouca,Castelo de Paiva,Espinho,Santa Maria da Feira,Cinfães,Resende', 'beira-alta': 'Oliveira do Hospital,Tábua', 'beira-baixa': 'Pampilhosa da Serra,Mação',
  'beira-litoral': 'Alvaiázere,Ansião,Batalha,Castanheira de Pera,Figueiró dos Vinhos,Leiria,Pedrógão Grande,Pombal,Ourém', 'ribatejo': 'Azambuja,Vila Franca de Xira,Ponte de Sor', 'bas-alentejo': 'Alcácer do Sal,Grândola,Santiago do Cacém,Sines'}
S2 = {n(c): p for p, l in SAUF.items() for c in l.split(',')}; vu = set()
t = gpd.read_file(sys.argv[1]); cols = {c.lower(): c for c in t.columns}; print(t.crs, list(t.columns)); cc = next(cols[c] for c in ('concelho', 'municipio') if c in cols); cd = next(cols[c] for c in ('distrito', 'dis_name') if c in cols)
t = t.set_crs(3763, allow_override=True) if t.total_bounds[0] < -1000 else t.to_crs(3763)
def prov(r):
    c = n(r[cc]); vu.add(c); return S2.get(c) or DIST[n(r[cd])]
t['p'] = [prov(r) for _, r in t.iterrows()]; print('non trouvés', set(S2) - vu, '| communes par province', t.p.value_counts().to_dict())
g = {k: shapely.union_all([x.buffer(0) for x in v.geometry], grid_size=0.1) for k, v in t.groupby('p')}
PT = lire(G / 'geom-territoire-pt-portugal-1945-01-01.geojson'); cont = PT.intersection(box(-9.9, 36.8, -6, 42.3)); f = partition(g, cont, 3763, simplifier=250); controle(f, cont)
iles = {'district-funchal': box(-17.6, 29.8, -15.5, 33.3), 'district-ponta-delgada': box(-26, 36.7, -24.5, 38.1), 'district-angra-do-heroismo': box(-28.35, 38.45, -26.9, 39.3), 'district-horta': box(-32, 38.2, -27.9, 39.9)}
pris = MultiPolygon()
for k, b in iles.items():
    m = MultiPolygon([x for x in polys(PT) if x.representative_point().within(b) and not x.representative_point().within(pris)])
    if k.endswith('angra-do-heroismo'): m = MultiPolygon([x for x in m.geoms if not (x.representative_point().y < 38.56 and x.representative_point().x < -28.0)])
    pris = shapely.union_all([pris, m]); print(k, round(km2(m)), len(m.geoms)); f[k] = m
if '--essai' not in sys.argv:
    S = [{'source_id': 'src-dgt-caop-concelhos', 'usage': 'tracé des communes'}, {'source_id': 'src-iseg-wp63-divisions-pt', 'locator': 'partie sur les provinces, décret-loi 27424 du 31/12/1936', 'usage': 'liste des communes de chaque province'}]; L = Lot('PT')
    P = {'licence': 'CC BY 4.0', 'attribution': 'Direção-Geral do Território (CAOP), CC BY 4.0 ; assemblage Atlas Eurasie ; côtes Natural Earth', 'precision': 'communes actuelles réunies selon les provinces de 1936 ; simplification 250 m', 'reserves': ['R2PT-01'], 'sources': S, 'script': 'outils/geo/pt_provincias_1945.py', 'operations': ['Union des communes par province', 'Partition, simplification, découpe par le Portugal de l’Atlas'], 'points_a_verifier': ['Petits échanges de paroisses entre communes depuis 1945 non vérifiés.', 'Vizela (commune créée en 1998) est laissée entière au Minho ; une petite partie pouvait relever du Douro Litoral en 1945.']}
    for k in f: L.poser('subdivision-pt-' + k, ecrire('subdivision-pt-' + k, f[k], '1945-01-01', P), S[:1], 'Contour reconstitué par l’Atlas.')
    L.enregistrer()
