"""Mer de la vue naturelle : tout ce qui n'est pas « terres_10m », coupé en carreaux de 10° (sinon la carte rame)."""
import json, os
from shapely.geometry import shape, box, mapping
from shapely.ops import unary_union
from shapely import STRtree, make_valid, get_parts
R = os.path.join(os.path.dirname(__file__), '../../app/public/fond/')
t = [make_valid(p) for f in json.load(open(R + 'terres_10m.geojson'))['features'] for p in get_parts(shape(f['geometry']))]
arbre, F = STRtree(t), []
arr = lambda c: [arr(x) for x in c] if isinstance(c[0], (list, tuple)) else [round(c[0], 4), round(c[1], 4)]
for x in range(-180, 180, 10):
    for y in range(-80, 85, 10):
        c = box(x, y, x + 10, min(y + 10, 85.05))
        if x < -30 or y < 10: F.append(c); continue
        m = c.difference(unary_union([t[i] for i in arbre.query(c)])) if len(arbre.query(c)) else c
        F += [p for p in get_parts(m) if p.geom_type == 'Polygon' and p.area > 1e-7]
json.dump({'type': 'FeatureCollection', 'features': [{'type': 'Feature', 'properties': {}, 'geometry': {'type': 'Polygon', 'coordinates': arr(mapping(p)['coordinates'])}} for p in F]}, open(R + 'mer_10m.geojson', 'w'), separators=(',', ':'))
print(len(F))
