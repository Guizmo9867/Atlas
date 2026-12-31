"""Avancée des fronts en 1945, jour par jour (ESTIMÉ) : interpolation entre les dates de prise des villes,
à l'intérieur de la zone tenue par l'Allemagne le 1er janvier (nos tracés). Sortie : app/public/lecture/front_1945.json
À lancer depuis la racine du dépôt. Entrées de travail (conteneur cloud) : /tmp/anim/terr.json (territoires du 1er janvier) et fronts.json (lignes de front), tirés de construireCouches."""
import json,math,re,sys
import numpy as np
from PIL import Image,ImageDraw
import shapely
from shapely.geometry import shape,Polygon,MultiPolygon,LineString,box
from shapely.ops import unary_union
from scipy.interpolate import LinearNDInterpolator,NearestNDInterpolator
from scipy import ndimage as nd
from skimage import measure
W=16384;OX,OY=7680,4096;N=2560;S=2;G=N//S
def P(a):
    x,y=a[:,0],np.clip(a[:,1],-85,85); return np.stack([(x+180)/360*W-OX,(1-np.arcsinh(np.tan(np.radians(y)))/np.pi)/2*W-OY],1)
def px(lo,la): return tuple(P(np.array([[lo,la]],float))[0])
def D(j,m): return sum([31,28,31,30,31][:m-1])+j-1
villes=[(v['nom'],v['lon'],v['lat'],D(int(v['date'][8:]),int(v['date'][5:7])),1) for v in json.load(open('data/lecture/villes_prises_1945.json'))['villes']]
# villes assiégées : le front les dépasse avant leur chute (jour de passage, à vérifier)
passe={'Poznań':D(25,1),'Breslau':D(15,2),'Königsberg':D(30,1),'Schneidemühl':D(31,1),'Graudenz':D(18,2),'Elbing':D(25,1),'Budapest':3,'Küstrin':D(10,2)}
plus=[('Kienitz',14.43,52.67,D(31,1)),('Seelow',14.36,52.53,D(17,4)),('Ohlau',17.3,50.94,D(23,1)),('Steinau',16.43,51.42,D(26,1)),('Koslin',16.18,54.19,D(4,3)),('Stargard',15.05,53.34,D(5,3)),('Neisse',14.75,51.55,D(17,4)),('Francfort Oder',14.5,52.33,D(18,4)),('Schwedt',14.25,53.05,D(22,4)),('Muskau',14.7,51.35,D(17,4)),
('Wesel',6.7,51.66,D(24,3)),('Krefeld',6.56,51.33,D(3,3)),('Düsseldorf',6.85,51.22,D(17,4)),('Düren',6.48,50.8,D(25,2)),('Mayence',8.25,50.0,D(22,3)),('Worms',8.3,49.63,D(20,3)),('Kaiserslautern',7.77,49.44,D(20,3)),('Sarrebruck',7.0,49.23,D(20,3)),('Wurtzbourg',9.93,49.79,D(5,4)),('Paderborn',8.75,51.72,D(1,4)),('Brunswick',10.52,52.27,D(12,4)),('Halle',11.97,51.48,D(19,4)),('Bayreuth',11.58,49.95,D(14,4)),('Augsbourg',10.9,48.37,D(28,4)),('Deggendorf',12.96,48.83,D(27,4))]
terr=json.load(open('/tmp/anim/terr.json'))['1945-01-01']
def geo(t): return shapely.make_valid(shapely.transform(shape(t['g']),P).simplify(.12))
E=box(0,0,N,N); zone=Polygon(); M={}
EST={'pl-pologne','de-allemagne','su-lituanie','de-memel','de-dantzig'}
CST={'no-norvege':D(8,5),'dk-danemark':D(5,5),'je-jersey':D(9,5),'gg-guernesey':D(9,5),'gr-milos':D(9,5),'it-dodecanese':D(8,5),'fr-poches-atlantiques':D(9,5)}
neutre=[]
for t in sorted(terr,key=lambda t:t['p']):
    i=t['id'].replace('territoire-','')
    g=geo(t).intersection(E)
    if g.is_empty: continue
    M[i]=g; v=(t['v'] or '').replace('acteur-','')
    if i in CST: zone=zone.difference(g); continue
    ger=v in('allemagne','hongrie') or i in EST
    zone=zone.union(g) if ger else zone.difference(g)
cour=M['su-courlande']; zone=zone.difference(cour); CST['su-courlande']=D(9,5)
neu=unary_union([M[i] for i in('ch-suisse','fr-france','it-zone-alliee-sud','hu-zone-sovietique','cs-zone-sovietique-est','nl-zone-liberee-sud','de-zone-alliee-ouest','yu-zone-partisane','be-belgique') if i in M]).difference(unary_union([M[i] for i in M if i in('fr-poche-colmar','fr-zone-allemande-nord-est','be-zone-allemande-ardennes','lu-zone-allemande-ardennes','hu-budapest-encerclee')]))
zone=zone.buffer(3).buffer(-3).difference(neu).buffer(-.9).buffer(.9)
def masque(g):
    m=Image.new('L',(G,G)); d=ImageDraw.Draw(m)
    for p in shapely.get_parts(g):
        if p.geom_type!='Polygon': continue
        d.polygon([(a/S,b/S) for a,b in p.exterior.coords],fill=1)
        for h in p.interiors: d.polygon([(a/S,b/S) for a,b in h.coords],fill=0)
    return np.array(m).astype(bool)
zm=masque(zone); L=Image.new('L',(G,G)); d=ImageDraw.Draw(L)
for f in json.load(open('/tmp/anim/fronts.json')):
    if 'est-europe' not in f['properties']['entite_id']: continue
    g=f['geometry']
    for l in (g['coordinates'] if g['type'][0]=='M' else [g['coordinates']]):
        d.line([(a/S,b/S) for a,b in P(np.array(l))],fill=1,width=1)
L=np.array(L); est=np.zeros((G,G),bool); ymin=int(px(20,55.9)[1]/S)
em=masque(unary_union([M[i] for i in EST if i in M]))
for y in range(ymin,G):
    c=np.nonzero(L[y,:920])[0]; c=c[c>500]
    est[y,(c.max() if len(c) else int(px(21.1,50)[0]/S)):]=True
libre0=(em&est); libre0[:ymin]|=em[:ymin]&(np.arange(G)*S>px(20.8,50)[0])
yy,xx=np.mgrid[:G,:G]; mx,my=px(21.13,55.7); memel=((xx-mx/S)**2+(yy-my/S)**2<36)
ger=zm&~libre0
pts=[];val=[]
for n,lo,la,j,s in villes: pts.append(px(lo,la)); val.append(passe.get(n,j))
for n,lo,la,j in plus: pts.append(px(lo,la)); val.append(j)
C=np.array(pts); land=masque(unary_union(list(M.values())))
bord=ger&nd.binary_dilation(land&~ger&~masque(M['ch-suisse']),iterations=1)
lon=lambda x:(x*S+OX)/W*360-180
lat=lambda y:math.degrees(math.atan(math.sinh(math.pi*(1-2*(y*S+OY)/W))))
ard=masque(unary_union([M['be-zone-allemande-ardennes'],M['lu-zone-allemande-ardennes']])); col=masque(M['fr-poche-colmar'])
for y,x in zip(*np.nonzero(bord)):
    if (x*7+y*3)%8: continue
    a,b=lon(x),lat(y)
    if a>20.5 and b>56.2: continue
    if a<8.6 and 47.4<b<53: j=12 if ard[y,x] else 25 if col[y,x] else 88 if b>51.6 and a<5.9 else 40
    elif b>49.6 and a>18.8: j=12
    elif a>18.7 and b>47.9: j=22
    elif b>45.95 and a>15: j=74
    elif 13.5<a<20.5: j=100 if a>18.3 else 60
    elif a<13.5: j=98
    else: continue
    p=(x*S,y*S)
    if (np.hypot(*(C-p).T)<26).any(): continue
    pts.append(p); val.append(j)
pts=np.array(pts);val=np.array(val,float); q=np.stack([xx*S,yy*S],-1).reshape(-1,2)
z=LinearNDInterpolator(pts,val)(q); near=NearestNDInterpolator(pts,val)(q); z=np.where(np.isnan(z),near,z).reshape(G,G)
br=nd.gaussian_filter(np.random.default_rng(3).normal(size=(G,G)),9); z=nd.gaussian_filter(z,3.5)+br/br.std()*1.8
m=xx*S<px(5.35,50)[0]; m&=nd.binary_dilation(masque(M['nl-pays-bas']),iterations=3); z[m]=np.maximum(z[m],D(5,5)-.4)
z[memel]=27; z=np.clip(z,.6,D(9,5)-.4)
# avant le 1er janvier : déjà libre (bord franc sur la vraie ligne de front)
hors=nd.gaussian_filter(libre0.astype(float),1.2); z=np.where(hors>.5,-5,z)
def anneaux(cs):
    r=[]
    for c in cs:
        c=measure.approximate_polygon(c,.45)
        if len(c)<4: continue
        a=c[:,::-1]*S-0
        # lissage de Chaikin
        for _ in range(1): a=np.stack([a[:-1]*.75+a[1:]*.25,a[:-1]*.25+a[1:]*.75],1).reshape(-1,2); a=np.vstack([a,a[:1]])
        k=np.round(a*4).astype(int); r.append(np.vstack([k[:1],np.diff(k,axis=0)]).ravel().tolist())
    return r
zp=np.pad(z,1,constant_values=-9); jours=[]
large=nd.binary_dilation(ger,iterations=6)
for j in range(0,D(9,5)+1):
    f=zp.copy(); f[1:-1,1:-1][~large]=-9 if False else f[1:-1,1:-1][~large]
    cs=[c-1 for c in measure.find_contours(f,j+.01)]
    # on ne garde que ce qui touche la zone
    gard=[]
    for c in cs:
        k=np.clip(c.astype(int),0,G-1)
        if large[k[:,0],k[:,1]].any() or len(c)>400: gard.append(c)
    jours.append(anneaux(gard))
def poly(g,t=.25):
    r=[]
    for p in shapely.get_parts(g.simplify(t)):
        if p.geom_type!='Polygon' or p.area<.6: continue
        for ring in [p.exterior,*p.interiors]:
            k=np.round(np.array(ring.coords)*4).astype(int); r.append(np.vstack([k[:1],np.diff(k,axis=0)]).ravel().tolist())
    return r
cercle=lambda lo,la,km:[round(v,1) for v in px(lo,la)]+[round(km/2.446/math.cos(math.radians(la)),1)]
out=dict(zone=poly(zone,.15),jours=jours,blocs=[dict(fin=v,r=poly(M[k],.15)) for k,v in CST.items() if k in M],
 poches=[dict(nom=n,c=cercle(lo,la,km),du=a,au=b) for n,lo,la,km,a,b in[('Budapest',19.04,47.5,14,0,D(13,2)),('Poznań',16.93,52.41,12,D(25,1),D(23,2)),('Breslau',17.03,51.11,14,D(15,2),D(6,5)),('Königsberg',20.4,54.72,22,D(30,1),D(9,4))]])
o='app/public/lecture/front_1945.json'; json.dump(out,open(o,'w'),separators=(',',':'))
import os; print(os.path.getsize(o),[len(j) for j in jours][::16])
# contrôle visuel
from PIL import Image as I
sh=[]
for j in(0,30,60,90,110,122):
    im=I.new('RGB',(N//2,N//2),(20,40,55)); d=ImageDraw.Draw(im,'RGBA')
    im.paste((90,110,80),mask=I.fromarray((land*255).astype('uint8')).resize((N//2,N//2)))
    t=I.fromarray(((zm&(z>j))*150).astype('uint8')).resize((N//2,N//2)); im.paste((150,20,40),mask=t)
    for r in jours[j]:
        a=np.cumsum(np.array(r).reshape(-1,2),0)/8; d.line([tuple(v) for v in a],fill=(255,220,120),width=1)
    sh.append(im.crop((330,430,900,1000)))
c=I.new('RGB',(1710,1140))
for i,s in enumerate(sh): c.paste(s,((i%3)*570,(i//3)*570))
c.save('/tmp/anim/f2.png')
