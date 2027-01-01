"""Suède (Stockholm), Pays-Bas (Brabant-Septentrional), Luxembourg (4) : régions restées sans contour au 01/01/1945 (01/01/2027).
Usage : python3 outils/geo/petits_trous_1945.py <dossier 01_lots> <geom_sp de histmaps, .pkl ou .rda>"""
import json, sys, pandas as pd
from regions import *
U = sys.argv[1]; D = '1945-01-01'
def proposes(c): return {f['properties']['entite_id']: shape(f['geometry']).buffer(0) for f in json.load(open(f'{U}/2.{c}/geometries/atlas_2{c}_geometries_proposees.geojson', encoding='utf-8'))['features']}
def publies(L, niveau, sauf): return [lire(G / f"{e['etats'][0]['geometrie_ref']}.geojson") for i, e in L.E.items() if i not in sauf and e['etats'][0].get('geometrie_ref') and e['etats'][0]['proprietes']['niveau'] == niveau]
base = lambda lic, att, src, ops, pts, **k: {'licence': lic, 'attribution': att, 'precision': 'simplification 200 m, calé sur les régions voisines déjà dessinées', 'sources': src, 'script': 'outils/geo/petits_trous_1945.py', 'operations': ops, 'points_a_verifier': pts, **k}
def poser(L, f, P, note='Contour reconstitué par l’Atlas.'):
    for k in f: L.poser(k, ecrire(k, f[k], D, P), P['sources'][:1], note)
# --- Suède : ville de 1916-1948 et son comté ; Spånga rejoint la ville le 01/01/1949
t = pd.read_pickle(sys.argv[2]); conv = lambda x: MultiPolygon([Polygon(p[0], p[1:]) for p in x if len(p) and len(p[0]) > 3]) if isinstance(x[0], list) else Polygon(x[0], x[1:])
com = {r.ref_code: conv(r.geometry).buffer(0) for r in t[(t.type_id == 'municipal') & (t.start <= 1945) & (t.end >= 1945)].itertuples() if r.ref_code[:5] == 'SE/01'}
comte = proposes('SE'); ville, spanga = com['SE/018000008'], com['SE/018000004']; V, C = 'subdivision-se-stad-stockholm', 'subdivision-se-lan-stockholm'
L = Lot('SE'); SE = lire(G / 'geom-territoire-se-suede-1945-01-01.geojson'); v = publies(L, 1, [V, C]); reste = shapely.union_all([proj(comte[C], 4326, 3006), proj(comte[V], 4326, 3006)]).buffer(0)
f = completer({V: ville, C: reste.difference(ville)}, v, SE, 3006, ouverture=100, prioritaires=[V]); controle(f, shapely.union_all(list(f.values())), {V: 142.78})
S = [{'source_id': 'src-junkka-histmaps-historique-suede', 'locator': 'geom_sp, commune SE/018000008 (1916–1948) et comté SE/010000000', 'usage': 'tracé'}, {'source_id': 'src-scb-annuaire1945-suede', 'usage': 'contrôle des surfaces'}]
P = base('CC0', 'Riksarkivet, données préparées par J. Junkka (histmaps), CC0 ; assemblage Atlas Eurasie', S, ['Ville : commune de 1916-1948, sans Spånga', 'Comté : le reste'], ['Surface de la ville : 147 km² dans la source, 143 au tableau officiel (eau comprise ou non).'], reserves=['R2SE-02'])
poser(L, f, P); f9 = completer({V: ville.union(spanga), C: reste.difference(ville).difference(spanga)}, v, SE, 3006, ouverture=100, prioritaires=[V])
L.changer(V, '1949-01-01', ecrire(V, f9[V], '1949-01-01', P), 'Stockholm absorbe la commune de Spånga le 1er janvier 1949.', S[:1]); L.changer(C, '1949-01-01', ecrire(C, f9[C], '1949-01-01', P), 'Le comté perd la commune de Spånga, réunie à Stockholm le 1er janvier 1949.', S[:1]); L.enregistrer()
# --- Pays-Bas
B = 'subdivision-nl-brabant-septentrional'; L = Lot('NL'); NL = lire(G / 'geom-territoire-nl-pays-bas-1945-01-01.geojson')
f = completer({B: proj(proposes('NL')[B], 4326, 28992)}, publies(L, 1, [B]), NL, 28992, limite=600); controle(f, f[B], {})
poser(L, f, base('CC0', 'O. W. A. Boonstra, NLGIS (DANS), CC0 ; assemblage Atlas Eurasie', [{'source_id': 'src-boonstra-nlgis-1945', 'usage': 'tracé'}], ['Union des communes de 1945 ; calé sur la frontière des Pays-Bas de l’Atlas'], ['Les minuscules enclaves de Baarle ne sont pas dessinées.'], reserves=['R2NL-06'])); L.enregistrer()
# --- Luxembourg : deux districts, deux cantons ; le Kammerwald arrive le 23/04/1949
L = Lot('LU'); LU = lire(G / 'geom-territoire-lu-luxembourg-1945-01-01.geojson'); L49 = lire(GC / 'geom-territoire-lu-luxembourg-1949-04-23.geojson'); q = proposes('LU')
SL = [next(s for s in L.E['subdivision-lu-district-luxembourg']['etats'][0]['sources'] if 'act' in s['source_id'].lower())]; PL = base('CC0', 'ACT Luxembourg, Limites communales historiques 1920-1977, CC0 ; assemblage Atlas Eurasie', SL, ['Union des communes ; calé sur la frontière de 1945 de l’Atlas'], ['Anneau de Dalheim : effet de 0,001 km², sans conséquence.'], reserves=['R2LU-03', 'R2LU-07'])
for niv, ids in ((1, ['subdivision-lu-district-diekirch', 'subdivision-lu-district-grevenmacher']), (2, ['subdivision-lu-canton-remich', 'subdivision-lu-canton-vianden'])):
    vo = publies(L, niv, ids); f = completer({i: proj(q[i], 4326, 2169) for i in ids}, vo, LU, 2169, simplifier=100, pres=1000, ouverture=150); controle(f, shapely.union_all(list(f.values())), {}); poser(L, f, PL)
    k = [i for i in ids if 'diekirch' in i or 'vianden' in i][0]; kam = proj(L49, 4326, 2169).difference(proj(LU, 4326, 2169).buffer(150)).buffer(150, join_style='mitre')
    kam = MultiPolygon([x for x in polys(kam) if x.area > 5e5 and x.distance(proj(f[k], 4326, 2169)) < 500]); print('Kammerwald', round(kam.area / 1e6, 1))
    if not kam.is_empty: g = shapely.union(shapely.set_precision(f[k], 1e-5), shapely.set_precision(proj(kam.buffer(160), 2169, 4326).intersection(L49).difference(shapely.union_all(vo)), 1e-5), grid_size=1e-5); L.changer(k, '1949-04-23', ecrire(k, MultiPolygon(polys(g)), '1949-04-23', PL), 'Le Luxembourg occupe la forêt du Kammerwald, prise à l’Allemagne, à partir du 23 avril 1949.', [{'source_id': 'src-openhistoricalmap', 'locator': 'Luxembourg au 23/04/1949', 'usage': 'frontière'}])
L.enregistrer()
