"""Vue satellite simulée : couleurs de champs, forêts, prés et villes posées sur le relief.
Données : HILDA+ v1.0, état 1960, 1 km (Winkler et al. 2020, PANGAEA 921846, CC BY 4.0) + relief Natural Earth II (domaine public).
La place des champs, forêts et villes vient des données ; le dessin des parcelles et le grain sont INVENTÉS (décor).
Usage : python3 satellite_simule.py hilda_plus_1960_states.tif NE2_HR_LC_SR.tif sortie [ouest sud est nord]"""
import sys, os, math, numpy as np, cv2, rasterio
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
h = rasterio.open(sys.argv[1]); HL = h.read(1); HH, HW = HL.shape
ne = cv2.cvtColor(np.asarray(Image.open(sys.argv[2]).convert('RGB')), cv2.COLOR_RGB2LAB); NH, NW = ne.shape[:2]
out = sys.argv[3]; O, S, E, N = map(float, sys.argv[4:8]) if len(sys.argv) > 4 else (-32, 14, 180, 84)
T, ZM, M = 512, 6, 24
cat = np.zeros(256, np.uint8)  # 1 ville 2 champ 3 pré 4 forêt 5 herbe/buisson 6 nu 7 eau
for v in range(1, 78): cat[v] = v // 10 if 11 <= v < 78 else 0
rng = np.random.default_rng(1945)
B = 1024  # carreaux de bruit qui se répètent sans raccord visible
def bruit(s):
    a = cv2.GaussianBlur(np.tile(rng.random((B, B), np.float32), (3, 3)), (0, 0), s)[B:2*B, B:2*B]; return (a - a.mean()) / a.std()
n1, n4, n12, wx, wy = bruit(.7), bruit(3), bruit(11), bruit(5), bruit(5)
# parcelles : cellules irrégulières (plus proche graine), une teinte par cellule
def parcelles(k, j):
    g = B // k; p = rng.random((g, g, 2)) * j + (1 - j) / 2; yy, xx = np.mgrid[0:B, 0:B].astype(np.float32); best = np.full((B, B), 1e9, np.float32); idt = np.zeros((B, B), np.int32)
    cy, cx = (yy // k).astype(int), (xx // k).astype(int)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            gy, gx = (cy + dy), (cx + dx); q = p[gy % g, gx % g]; d = np.abs(xx - (gx + q[..., 0]) * k) + np.abs(yy - (gy + q[..., 1]) * k); m = d < best
            best[m] = d[m]; idt[m] = ((gy % g) * g + gx % g)[m]
    return idt
champs = np.array([[196, 180, 124], [178, 170, 108], [150, 160, 88], [122, 146, 78], [206, 192, 146], [160, 138, 98], [136, 152, 84], [188, 172, 104]], np.float32)
tc = champs[rng.integers(0, len(champs), B * B)[parcelles(5, .8)]]
def dans(a, X, Y): return a[Y % B, X % B]
def rendu(tx, ty):
    n = T * 2 ** ZM; X = np.arange(tx * T - M, (tx + 1) * T + M); Y = np.arange(ty * T - M, (ty + 1) * T + M); XX, YY = np.meshgrid(X, Y)
    dx, dy = dans(wx, XX, YY) * .9, dans(wy, XX, YY) * .9
    lon = (XX + .5 + dx) / n * 360 - 180; lat = np.degrees(np.arctan(np.sinh(math.pi * (1 - 2 * (YY + .5 + dy) / n))))
    c = cat[HL[np.clip(((90 - lat) / 180 * HH).astype(int), 0, HH - 1), np.clip(((lon + 180) / 360 * HW).astype(int), 0, HW - 1)]]
    # terre sans donnée (côtes) ou eau : on prend la classe voisine
    mx, my = ((XX + .5) / n * NW - .5).astype(np.float32), ((90 - np.degrees(np.arctan(np.sinh(math.pi * (1 - 2 * (YY + .5) / n))))) / 180 * NH - .5).astype(np.float32)
    nat = cv2.remap(ne, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    rgbn = cv2.cvtColor(nat.clip(0, 255).astype(np.uint8), cv2.COLOR_LAB2RGB).astype(np.float32)
    froid = np.clip((np.abs(lat) - 56) / 14, 0, 1)[..., None]; sec = np.clip((rgbn[..., 0] - rgbn[..., 1] + 14) / 40, 0, 1)[..., None]
    b1, b4, b12 = (dans(a, XX, YY)[..., None] for a in (n1, n4, n12))
    f = lambda *v: np.array(v, np.float32)
    col = {1: f(160, 150, 138) + b1 * 15, 2: f(168, 164, 110) + (dans(tc, XX, YY) - f(168, 164, 110)) * .62 + b12 * 4 + b1 * 4 + sec * f(14, 2, -6), 3: f(128, 146, 86) + b4 * 7 + b1 * 4 + sec * f(40, 14, 14),
           4: f(62, 84, 50) + b1 * 7 + b12 * 4 + froid * f(-4, 0, 6) + sec * f(20, 10, 4), 5: f(148, 146, 98) + b4 * 7 + sec * f(36, 14, 14) + froid * f(-14, -4, 6), 6: rgbn * f(.96, .93, .85) - 8 + b1 * 3}
    img = np.zeros((*c.shape, 3), np.float32); poids = np.zeros((*c.shape, 1), np.float32)
    for k, v in col.items():
        m = cv2.GaussianBlur((c == k).astype(np.float32), (0, 0), .55)[..., None]; img += m * v; poids += m
    if poids.max() == 0: return None
    # remplit au bord des côtes en étalant la couleur
    flou, pf = img, poids
    for s in (2, 6, 16): flou = np.where(pf > .02, flou, cv2.GaussianBlur(img, (0, 0), s)); pf = np.where(pf > .02, pf, cv2.GaussianBlur(poids, (0, 0), s)[..., None])
    a = np.where(poids > .3, img / np.maximum(poids, .01), flou / np.maximum(pf, .01))
    L = nat[..., 0]; ombre = L - cv2.GaussianBlur(L, (0, 0), 9)
    a = a + np.clip(ombre, -34, 20)[..., None] * 1.05; neige = np.clip((L - 226) / 20, 0, 1)[..., None] * (sec < .3); a = a * (1 - neige * .8) + neige * .8 * 240
    return a[M:-M, M:-M].clip(0, 255).astype(np.uint8)
def tuile(lon, lat, z): k = 2 ** z; return (lon + 180) / 360 * k, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * k
x0, y0 = map(int, tuile(O, N, ZM)); x1, y1 = (math.ceil(v) for v in tuile(E, S, ZM))
nb = oct = 0
def ecrire(im, z, x, y):
    global nb, oct
    p = f'{out}/{z}/{x}'; os.makedirs(p, exist_ok=True); Image.fromarray(im).save(f'{p}/{y}.webp', quality=58, method=5); nb += 1; oct += os.path.getsize(f'{p}/{y}.webp')
def faire(z, x, y):
    k = 2 ** (ZM - z)
    if (x + 1) * k <= x0 or x * k >= x1 or (y + 1) * k <= y0 or y * k >= y1: return None
    if z == ZM: im = rendu(x, y)
    else:
        q = [faire(z + 1, 2 * x + i, 2 * y + j) for j in (0, 1) for i in (0, 1)]
        if all(v is None for v in q): return None
        v = [np.full((T, T, 3), 150, np.uint8) if a is None else a for a in q]; im = cv2.resize(np.vstack([np.hstack(v[:2]), np.hstack(v[2:])]), (T, T), interpolation=cv2.INTER_AREA)
    if im is not None: ecrire(im, z, x, y)
    return im
faire(0, 0, 0); print(nb, 'tuiles', round(oct / 1e6, 1), 'Mo')
