"""Voies ferrées et gares de France, 1945-1949, d'après « French Historical GIS, 1700-2020 »
(A. Litvine, I. Séguy, T. Thévenin et al., 2026, CC BY 4.0, https://doi.org/10.5281/zenodo.19572031).
Usage : python3 outils/reseaux/rail_fr.py <TRANSPORT.gpkg>
On garde ce qui existait au moins un jour entre 1945 et 1949. Les dates de la source sont des ANNÉES :
une ligne est montrée dès le 1er janvier de son année de début et jusqu'au 31 décembre de son année de fin.
La source ne dit pas quelles voies étaient détruites ou coupées en 1945."""
import sys, sqlite3, json, collections
from shapely import wkb
from shapely.ops import linemerge
from pyproj import Transformer
DEB, FIN = 1945, 1949
c = sqlite3.connect(sys.argv[1])
def lire(b):  # en-tête GeoPackage : 8 octets + enveloppe
    n = {0: 0, 1: 32, 2: 48, 3: 48, 4: 64}[(b[3] >> 1) & 7]
    return wkb.loads(bytes(b[8 + n:]))
def xy2(p, t): x, y = t.transform(p[0], p[1]); return [round(x, 4), round(y, 4)]
cond = f'START_DT<={FIN} and END_DT>={DEB}'
SRC = "French Historical GIS, 1700-2020 — A. Litvine, I. Séguy, T. Thévenin et al. (2026), CC BY 4.0, https://doi.org/10.5281/zenodo.19572031 — sélection 1945-1949, fusion et simplification par l'Atlas"
# rail : Lambert II étendu (NTF)
t = Transformer.from_crs(27572, 4326, always_xy=True); g = collections.defaultdict(list)
for b, d, f in c.execute(f'select Shape,START_DT,END_DT from RAILWAY where {cond}'):
    s = lire(b); g[(d, f)] += list(getattr(s, 'geoms', [s]))
feats, km = [], 0
for (d, f), ls in sorted(g.items()):
    m = linemerge(ls)
    for l in getattr(m, 'geoms', [m]):
        km += l.length / 1000
        co = [xy2(p, t) for p in l.simplify(60).coords]; co = [p for i, p in enumerate(co) if i == 0 or p != co[i - 1]]
        if len(co) > 1: feats.append({'type': 'Feature', 'properties': {'du': d, 'au': f if f < 2100 else 9999}, 'geometry': {'type': 'LineString', 'coordinates': co}})
json.dump({'type': 'FeatureCollection', 'source': SRC, 'features': feats}, open('data/reseaux/rail_fr.geojson', 'w'), separators=(',', ':'))
t = Transformer.from_crs(2154, 4326, always_xy=True); ga = []
for b, d, f in c.execute(f'select Shape,START_DT,END_DT from STATIONS where {cond}'):
    s = lire(b); s = getattr(s, 'geoms', [s])[0]; ga.append({'type': 'Feature', 'properties': {'du': int(d), 'au': int(f) if f < 2100 else 9999}, 'geometry': {'type': 'Point', 'coordinates': xy2(s.coords[0], t)}})
json.dump({'type': 'FeatureCollection', 'source': SRC, 'features': ga}, open('data/reseaux/gares_fr.geojson', 'w'), separators=(',', ':'))
print(len(feats), 'lignes,', round(km), 'km ;', len(ga), 'gares')
