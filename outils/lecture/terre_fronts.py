"""Terres où dessiner le halo bleu « côté libéré » le long des fronts de 1945 (Guizmo, 31/12/2026) :
les terres d'Europe (Natural Earth, le fond de l'Atlas) sans les pays neutres. Sortie : app/public/lecture/terre_fronts.json
Même repère que front_1945.json. À lancer depuis la racine du dépôt (shapely, numpy)."""
import json,os
import numpy as np, shapely
from shapely.geometry import shape,box
from shapely.ops import unary_union
W=16384;OX,OY=7680,4096
def P(a):
    x,y=a[:,0],np.clip(a[:,1],-85,85); return np.stack([(x+180)/360*W-OX,(1-np.arcsinh(np.tan(np.radians(y)))/np.pi)/2*W-OY],1)
lire=lambda p:[shapely.make_valid(shape(f['geometry'])) for f in (lambda d:d.get('features',[d]))(json.load(open(p)))]
B=box(-6,36,33,72); d='data/geometries/snapshot0/'
terre=unary_union([g.intersection(B) for g in lire('app/public/fond/terres_10m.geojson')])
NEUTRES=[f for f in sorted(os.listdir(d)) if any(f.startswith(p) or p in f for p in ('territoire-ch-suisse','territoire-se-suede','territoire-fi-finlande','territoire-es-espagne','territoire-li-liechtenstein'))]
print(NEUTRES)
neutres=unary_union([g for f in NEUTRES for g in lire(d+f)])
g=shapely.transform(terre.difference(neutres),P).simplify(.5); r=[]
for p in shapely.get_parts(g):
    if p.geom_type!='Polygon' or p.area<4: continue
    for a in [p.exterior,*p.interiors]:
        k=np.round(np.array(a.coords)*4).astype(int); r.append(np.vstack([k[:1],np.diff(k,axis=0)]).ravel().tolist())
o='app/public/lecture/terre_fronts.json'; json.dump(r,open(o,'w'),separators=(',',':')); print(os.path.getsize(o),len(r))
