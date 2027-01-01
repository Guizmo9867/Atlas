"""Lecture de relations OpenHistoricalMap (CC0 sauf mention) : géométrie et contrôle des licences et sources de chaque ligne."""
import json, subprocess, pathlib
from collections import Counter
from shapely.geometry import LineString
from shapely.ops import polygonize, unary_union
def requete(q, cache=None):
    if cache and pathlib.Path(cache).exists(): return json.loads(pathlib.Path(cache).read_text(encoding='utf-8'))
    t = subprocess.run(['curl', '-s', '-m', '170', 'https://overpass-api.openhistoricalmap.org/api/interpreter', '--data-urlencode', 'data=' + q], capture_output=True, text=True).stdout
    e = json.loads(t)['elements']
    if cache: pathlib.Path(cache).write_text(json.dumps(e), encoding='utf-8')
    return e
def relations(ids, cache=None):
    """Rend {id: (tags, géométrie en degrés, trous de fermeture en degrés)} et le décompte des sources des lignes."""
    E = requete(f"[out:json][timeout:160];relation(id:{','.join(map(str, ids))});(._;>>;);out geom;", cache)
    W = {e['id']: e for e in E if e['type'] == 'way'}; out = {}; src = Counter()
    for r in E:
        if r['type'] != 'relation' or r['id'] not in ids: continue
        L = {'outer': [], 'inner': []}
        def lignes(rel, sens, prof=0):
            for m in rel.get('members', []):
                if m['type'] == 'way' and m.get('role') in ('outer', 'inner', ''):
                    g = m.get('geometry') or W.get(m['ref'], {}).get('geometry')
                    if g and len([p for p in g if p]) > 1: L['inner' if m.get('role') == 'inner' else sens].append(LineString([(p['lon'], p['lat']) for p in g if p]))
                    t = W.get(m['ref'], {}).get('tags', {}); src[(t.get('license') or '', (t.get('source') or t.get('source:name') or '')[:90])] += 1
        lignes(r, 'outer'); ext = unary_union(list(polygonize(unary_union(L['outer'])))) if L['outer'] else None
        if L['inner'] and ext is not None: ext = ext.difference(unary_union(list(polygonize(unary_union(L['inner'])))))
        out[r['id']] = (r.get('tags', {}), ext, len(L['outer']))
    return out, src
