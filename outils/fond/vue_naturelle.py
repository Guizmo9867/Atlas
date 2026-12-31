"""Vue naturelle : découpe l'image Natural Earth II (végétation et relief, domaine public) en tuiles pour la carte.
Source : https://naciscdn.org/naturalearth/10m/raster/NE2_HR_LC_SR.zip — usage : python3 vue_naturelle.py NE2_HR_LC_SR.tif dossier_sortie"""
import sys, os, math, numpy as np, cv2
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
src = np.asarray(Image.open(sys.argv[1]).convert('RGB')); H, W = src.shape[:2]
out, T, ZMAX = sys.argv[2], 512, 5
O, S, E, N = -32, 14, 180, 84
# couleurs plus sourdes que l'original (vert très vif, bleuté) : vert olive, pour que les noms et les traits restent lisibles
def couleurs(a):
    a = a.astype(np.float32); g = a.mean(axis=2, keepdims=True)
    a = (g + (a - g) * 1.02 - 14) * np.array([1.02, .985, .86], np.float32)
    return a.clip(0, 255).astype(np.uint8)
n_total = octets = 0
for z in range(ZMAX + 1):
    n = 2 ** z; k = max(1, round(W / (n * T)))  # moyenne avant réduction, pour éviter le bruit
    base = cv2.resize(src, (W // k, H // k), interpolation=cv2.INTER_AREA) if k > 1 else src; h, w = base.shape[:2]
    for x in range(n):
        if (x + 1) / n * 360 - 180 <= O or x / n * 360 - 180 >= E: continue
        lon = ((np.arange(T) + .5) / T + x) / n * 360 - 180
        for y in range(n):
            lat = np.degrees(np.arctan(np.sinh(math.pi * (1 - 2 * ((np.arange(T) + .5) / T + y) / n))))
            if lat[0] <= S or lat[-1] >= N: continue
            mx, my = np.meshgrid((lon + 180) / 360 * w - .5, (90 - lat) / 180 * h - .5)
            t = cv2.remap(base, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
            if t.min() > 249: continue  # que de la mer
            p = f'{out}/{z}/{x}'; os.makedirs(p, exist_ok=True)
            Image.fromarray(couleurs(t)).save(f'{p}/{y}.webp', quality=72, method=6); n_total += 1; octets += os.path.getsize(f'{p}/{y}.webp')
print(n_total, 'tuiles', round(octets / 1e6, 1), 'Mo')
