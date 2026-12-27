import shapefile, json, math
from shapely.geometry import shape, box, LineString, MultiLineString
from shapely.ops import linemerge, unary_union
B = box(-30, 15, 180, 85)
def km(ls):
    t = 0
    c = list(ls.coords)
    for (x1, y1), (x2, y2) in zip(c, c[1:]):
        t += math.hypot((x2 - x1) * 111.32 * math.cos(math.radians((y1 + y2) / 2)), (y2 - y1) * 110.57)
    return t
def angle(ls, f):
    L = ls.length; a = ls.interpolate(max(0, f * L - L * 0.03)); b = ls.interpolate(min(L, f * L + L * 0.03))
    dx = (b.x - a.x) * math.cos(math.radians(a.y)); dy = b.y - a.y
    ang = -math.degrees(math.atan2(dy, dx))
    if ang > 90: ang -= 180
    if ang < -90: ang += 180
    return round(ang, 1)
cap = lambda s: s[:1].upper() + s[1:] if s else s
feats = []
# fleuves
r = shapefile.Reader('ne_10m_rivers_lake_centerlines/ne_10m_rivers_lake_centerlines'); f = [x[0] for x in r.fields[1:]]
groupes = {}
for sr in r.iterShapeRecords():
    rec = dict(zip(f, sr.record))
    nom = (rec.get('name_fr') or rec.get('name') or '').strip()
    if not nom or rec['scalerank'] > 6 or rec['featurecla'] != 'River' or any(m in nom for m in ('Branch', 'Protoka', 'Damiette')): continue
    g = shape(sr.shape.__geo_interface__).intersection(B)
    if g.is_empty: continue
    k = (nom, rec['rivernum'])
    groupes.setdefault(k, {'geoms': [], 'sr': rec['scalerank'], 'ml': rec['min_label']})
    groupes[k]['geoms'].append(g); groupes[k]['sr'] = min(groupes[k]['sr'], rec['scalerank']); groupes[k]['ml'] = min(groupes[k]['ml'], rec['min_label'])
for (nom, _), v in groupes.items():
    u = unary_union(v['geoms'])
    m = linemerge(u) if isinstance(u, MultiLineString) else u
    parts = list(m.geoms) if isinstance(m, MultiLineString) else [m]
    ls = max(parts, key=lambda p: p.length); L = km(ls)
    if L < 150: continue
    pos = [0.5] if L < 1500 else [0.3, 0.7]
    for p in pos:
        pt = ls.interpolate(p, normalized=True)
        feats.append({'type': 'Feature', 'geometry': {'type': 'Point', 'coordinates': [round(pt.x, 3), round(pt.y, 3)]},
                      'properties': {'nom': cap(nom), 'genre': 'fleuve', 'angle': angle(ls, p), 'zoom': {0: 3.2, 1: 3.2, 2: 3.5, 3: 4.0, 4: 4.5, 5: 5.0}.get(v['sr'], 5.5), 'rang': v['sr']}})
# lacs
r = shapefile.Reader('ne_10m_lakes/ne_10m_lakes'); f = [x[0] for x in r.fields[1:]]
for sr in r.iterShapeRecords():
    rec = dict(zip(f, sr.record)); nom = (rec.get('name_fr') or rec.get('name') or '').strip()
    if not nom or rec['scalerank'] > 3: continue
    g = shape(sr.shape.__geo_interface__)
    if not g.intersects(B): continue
    pt = g.representative_point()
    feats.append({'type': 'Feature', 'geometry': {'type': 'Point', 'coordinates': [round(pt.x, 3), round(pt.y, 3)]},
                  'properties': {'nom': cap(nom), 'genre': 'lac', 'angle': 0, 'zoom': max(3.5, float(rec['min_label']) - 0.5), 'rang': rec['scalerank']}})
# mers
r = shapefile.Reader('ne_10m_geography_marine_polys/ne_10m_geography_marine_polys'); f = [x[0] for x in r.fields[1:]]
for sr in r.iterShapeRecords():
    rec = dict(zip(f, sr.record)); nom = (rec.get('name_fr') or rec.get('name') or '').strip()
    if not nom: continue
    g = shape(sr.shape.__geo_interface__)
    gi = g.intersection(B)
    if gi.is_empty or gi.area < 0.3 * g.area and g.area > 50: continue
    pt = gi.representative_point()
    feats.append({'type': 'Feature', 'geometry': {'type': 'Point', 'coordinates': [round(pt.x, 3), round(pt.y, 3)]},
                  'properties': {'nom': cap(nom), 'genre': 'mer' if 'océan' not in nom.lower() else 'ocean', 'angle': 0, 'zoom': max(2, float(rec['min_label']) - 1), 'rang': rec['scalerank']}})
vus = set(); uniques = []
for x in feats:  # un seul nom par lac ou mer (Natural Earth découpe parfois en plusieurs morceaux)
    k = (x['properties']['genre'], x['properties']['nom'])
    if x['properties']['genre'] != 'fleuve' and k in vus: continue
    vus.add(k); uniques.append(x)
feats = uniques
# Mer d'Aral : en 1945 c'est encore une seule grande mer (contour historique, fond/eaux_historiques.geojson) ; pas les noms des restes actuels
feats = [x for x in feats if 'Aral' not in x['properties']['nom']]
feats.append({'type': 'Feature', 'geometry': {'type': 'Point', 'coordinates': [59.8, 45.2]}, 'properties': {'nom': "Mer d'Aral", 'genre': 'mer', 'angle': 0, 'zoom': 3.5, 'rang': 3}})
import collections
print(collections.Counter(x['properties']['genre'] for x in feats))
json.dump({'type': 'FeatureCollection', 'note': 'Noms des mers, grands lacs et grands fleuves — Natural Earth 1:10m (domaine public), noms français de Natural Earth. Généré par outils/geo/noms_eaux.py (à lancer depuis un dossier contenant les trois jeux Natural Earth décompressés).', 'features': feats},
          open('/home/claude/w/Atlas/app/public/fond/noms_eaux.geojson', 'w'), ensure_ascii=False)
