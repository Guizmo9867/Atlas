"""Norvège : 20 fylker au 01/01/1945, et Oslo agrandie le 01/01/1948 (01/01/2027).
Départ : limites officielles de janvier 1998 (Kartverket, CC BY 4.0), réunies par fylke ; on annule ensuite chaque changement entre
fylker listé par SSB (Juvkam 1999, p. 88-89), à l'aide des grunnkretser (Kartverket, CC BY 4.0).
Usage : python3 outils/geo/no_fylker_1945.py <AdmEnheter-Norge_jan1998.SOS> <Grunnkretser_GML.gml> (les deux : nedlasting.geonorge.no)"""
import re, sys
import numpy as np, geopandas as gpd
from shapely.geometry import LineString, Polygon, MultiPolygon
from shapely.ops import polygonize, unary_union
from regions import *
def kommuner98(f):
    L, F, c = {}, [], None
    for l in open(f, encoding='cp865'):
        l = l.rstrip(); m = re.match(r'^\.([A-ZÆØÅ]+)\s*(\d+)?', l)
        if m:
            c = {'t': m[1], 'id': int(m[2] or 0), 'pts': [], 'ref': '', 'k': None, 'm': ''}
            if m[1] == 'FLATE': F.append(c)
            elif m[1] in ('LINJE', 'KURVE', 'BUE'): L[c['id']] = c['pts']
        elif l.startswith('..'):
            a = l[2:].split(); c['m'] = {'N': 'N', 'NØ': 'N', 'NØH': 'N', 'REF': 'R'}.get(a[0], '') if a else 'N'
            if a and a[0] == 'KOMM': c['k'] = a[1]
            if a and a[0] == 'REF': c['ref'] += ' ' + ' '.join(a[1:])
        elif c and c['m'] == 'R': c['ref'] += ' ' + l
        elif c and c['m'] == 'N':
            n = re.findall(r'-?\d+', l.split('...')[0])
            if len(n) >= 2: c['pts'].append((int(n[1]) / 100, int(n[0]) / 100))
    faces = lambda t: unary_union(list(polygonize(unary_union([LineString(L[abs(int(x))]) for x in re.findall(r'-?\d+', t) if len(L.get(abs(int(x)), [])) > 1]))))
    out = {}
    for c in F:
        g = faces(re.sub(r'\([^)]*\)', '', c['ref']))
        for t in re.findall(r'\(([^)]*)\)', c['ref']): g = g.difference(faces(t))
        out.setdefault(c['k'], []).append(g)
    return {k: unary_union(v) for k, v in out.items()}
def grunnkretser(f, kommuner):
    out = {}
    for b in re.split(r'<gml:featureMember>', open(f, encoding='utf-8').read())[1:]:
        if '<app:Grunnkrets ' not in b: continue
        k = re.search(r'<app:kommunenummer>(\d+)', b)[1]
        if k not in kommuner: continue
        P = []
        for s in re.findall(r'<gml:PolygonPatch>(.*?)</gml:PolygonPatch>', b, re.S):
            r = [np.array(x.split(), float).reshape(-1, 2) for x in re.findall(r'<gml:posList[^>]*>([^<]+)<', s)]; P.append(Polygon(r[0], r[1:]))
        out[k + re.search(r'nummer>\d{4}(\d{4})', b)[1]] = MultiPolygon(P).buffer(0)
    return out
C = {'01': 'ostfold', '02': 'akershus', '04': 'hedmark', '05': 'oppland', '06': 'buskerud', '07': 'vestfold', '08': 'telemark', '09': 'aust-agder', '10': 'vest-agder', '11': 'rogaland', '12': 'hordaland', '14': 'sogn-og-fjordane', '15': 'more-og-romsdal', '16': 'sor-trondelag', '17': 'nord-trondelag', '18': 'nordland', '19': 'troms', '20': 'finnmark'}
# superficie totale (km2), eaux douces comprises, annuaire 1943-45, tableau 7
OFF = dict(zip(['ostfold', 'akershus', 'fylke-oslo', 'hedmark', 'oppland', 'buskerud', 'vestfold', 'telemark', 'aust-agder', 'vest-agder', 'rogaland', 'hordaland', 'fylke-bergen', 'sogn-og-fjordane', 'more-og-romsdal', 'sor-trondelag', 'nord-trondelag', 'nordland', 'troms', 'finnmark'],
  [4178.8, 5345.4, 16.3, 27509, 24884.8, 14862.7, 2339.4, 15117.6, 9341.5, 7236, 9183.2, 15651.8, 36, 18479.7, 15052.2, 18755, 22426.9, 38144.9, 25914.1, 48123.4]))
k98 = kommuner98(sys.argv[1]); gk = grunnkretser(sys.argv[2], {'0301', '4601', '3301', '5022', '4612', '3303'})
fy = {}
for k, g in k98.items():
    if k: fy.setdefault(k[:2], []).append(g)
fy = {k: unary_union(v) for k, v in fy.items()}
S = lambda k, ok: unary_union([g for n, g in gk.items() if n[:4] == k and ok(n[4:])])
oslo = S('0301', lambda n: ('01' <= n[:2] <= '29' and n not in ('0910', '1001', '1504', '1801', '1803', '1804', '1909', '1910', '2102', '2103')) or n in ('3001', '3002', '3515', '3517', '4212'))
bergen = S('4601', lambda n: '01' <= n[:2] <= '06' and n not in ('0226', '0227', '0228', '0315', '0323', '0417', '0418', '0419', '0420', '0421'))
def bouger(g, de, vers): fy[de] = fy[de].difference(g); fy[vers] = fy[vers].union(g)
bouger(S('3301', lambda n: n[:2] in ('09', '10') or '0501' <= n <= '0514' or '0714' <= n <= '0721'), '06', '07')  # Skoger, 1964
bouger(S('5022', lambda n: n == '0105'), '16', '04')   # Innset, 1966
bouger(S('4612', lambda n: n == '0112'), '12', '11')   # Flatnes – Buvik, 1964
bouger(S('3303', lambda n: n == '0407'), '06', '08')   # Øvre Jondalen, 1964
NO = lire(G / 'geom-territoire-no-norvege-1945-01-01.geojson')
p48 = {C[k]: g for k, g in fy.items() if k in C}; p48['fylke-oslo'] = fy['03']; p48['fylke-bergen'] = bergen
p45 = {**p48, 'fylke-oslo': oslo, 'akershus': fy['02'].union(fy['03'])}
f48 = partition(p48, NO, 25833, prioritaires=['fylke-bergen', 'fylke-oslo']); f45 = partition(p45, NO, 25833, prioritaires=['fylke-bergen', 'fylke-oslo'])
controle(f45, NO, OFF)
SRC = [{'source_id': 'src-kartverket-limites-1998', 'locator': 'AdmEnheter-Norge_jan1998.SOS', 'usage': 'tracé des limites inchangées depuis 1945'}, {'source_id': 'src-ssb-juvkam1999-limites', 'locator': 'p. 86-89, changements entre fylker 1838-1996', 'usage': 'liste des changements annulés'}, {'source_id': 'src-kartverket-grunnkretser', 'locator': 'Oslo, Bergen, Drammen, Rennebu, Sveio, Kongsberg', 'usage': 'morceaux déplacés après 1945'}]
P = {'licence': 'CC BY 4.0', 'attribution': '© Kartverket (CC BY 4.0), assemblage Atlas Eurasie ; côtes Natural Earth', 'precision': 'limites officielles de 1998, changements depuis 1945 annulés ; simplification 300 m ; Oslo et Bergen : à quelques centaines de mètres près', 'reserves': ['R2NO-01', 'R2NO-02'], 'sources': SRC, 'script': 'outils/geo/no_fylker_1945.py',
  'operations': ['Réunion des communes de 1998 par fylke', 'Changements annulés : Skoger, Innset, Øvre Jondalen, Flatnes–Buvik, Aker, Bergen 1955 et 1972', 'Partition, simplification 300 m, découpe par la Norvège de l’Atlas'],
  'points_a_verifier': ['Six très petits changements (fermes, forêts) non annulés : Espestøl, Brunlanes, Hedrum, Folldal, Garlia, Asker.', 'Ville d’Oslo : ancienne limite de 1878 suivie par quartiers entiers.']}
L = Lot('NO')
for k in f45: L.poser(f'subdivision-no-{k}', ecrire(f'subdivision-no-{k}', f45[k], '1945-01-01', {**P, 'surface_officielle_km2': OFF[k]}), SRC[:1], 'Contour reconstitué par l’Atlas.')
J = [{'source_id': 'src-ssb-juvkam1999-limites', 'locator': 'p. 88, 0218 Aker → 0301 Oslo, 1.1.1948', 'usage': 'changement et date'}, SRC[0]]
L.changer('subdivision-no-fylke-oslo', '1948-01-01', ecrire('subdivision-no-fylke-oslo', f48['fylke-oslo'], '1948-01-01', P), 'La ville d’Oslo absorbe la commune d’Aker le 1er janvier 1948 : elle devient environ 27 fois plus grande.', J)
L.changer('subdivision-no-akershus', '1948-01-01', ecrire('subdivision-no-akershus', f48['akershus'], '1948-01-01', P), 'Akershus perd la commune d’Aker, réunie à Oslo le 1er janvier 1948.', J)
L.enregistrer()
