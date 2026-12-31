// Détail inventé du satellite simulé, fabriqué dans le navigateur quand on zoome (rien n'est téléchargé en plus).
// Ce qui est vrai : où sont les champs, forêts, prés et villes (image du zoom 6, données HILDA+ 1960, 1 km).
// Ce qui est imaginé : la forme des parcelles, les bosquets, les pâtés de maisons, les petits villages.
const T = 512, ZS = 6, ZR = 11 // zoom de l'image source, zoom de référence du dessin (environ 25 m par point en Europe)
let base = ''
const images = new Map<string, Promise<ImageData | null>>()
const source = (x: number, y: number) => {
  const cle = `${x}/${y}`; let p = images.get(cle)
  if (!p) {
    p = fetch(`${base}6/${x}/${y}.webp`).then(async (r) => {
      if (!r.ok || !(r.headers.get('content-type') ?? '').includes('image')) return null
      const b = await createImageBitmap(await r.blob()), g = new OffscreenCanvas(T, T).getContext('2d', { willReadFrequently: true })!
      g.drawImage(b, 0, 0); return g.getImageData(0, 0, T, T)
    }).catch(() => null)
    images.set(cle, p); if (images.size > 24) images.delete(images.keys().next().value!)
  }
  return p
}
const h = (x: number, y: number, s: number) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177); n = Math.imul(n ^ (n >>> 13), 1103515245); return ((n ^ (n >>> 16)) >>> 0) / 4294967296 }
const bruit = (x: number, y: number, s: number) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b)
  const p = h(i, j, s), q = h(i + 1, j, s), r = h(i, j + 1, s), t = h(i + 1, j + 1, s); return p + (q - p) * u + (r - p) * v + (p - q - r + t) * u * v }
const CHAMPS = [[196, 180, 124], [178, 170, 108], [150, 160, 88], [122, 146, 78], [206, 192, 146], [160, 138, 98], [136, 152, 84], [188, 172, 104]]
const PRES = [[118, 146, 78], [132, 156, 86], [108, 138, 74], [142, 160, 94]]
const TOITS = [[150, 104, 84], [168, 122, 98], [136, 128, 122], [176, 164, 148], [122, 92, 78]]

async function fabriquer(z: number, tx: number, ty: number): Promise<ImageBitmap> {
  const e = 2 ** (z - ZS), pas = 2 ** (ZR - z), n6 = T * 2 ** ZS
  const X0 = (tx * T) / e, Y0 = (ty * T) / e, L = T / e, m = 3
  const cx0 = Math.floor((X0 - m) / T), cx1 = Math.floor((X0 + L + m) / T), cy0 = Math.floor((Y0 - m) / T), cy1 = Math.floor((Y0 + L + m) / T)
  const cases = new Map<string, ImageData | null>()
  for (let x = cx0; x <= cx1; x++) for (let y = cy0; y <= cy1; y++) cases.set(`${x}/${y}`, x < 0 || y < 0 || x >= 64 || y >= 64 ? null : await source(x, y))
  // petit extrait de l'image source, rangé à part pour aller vite
  const ox = Math.floor(X0) - m, oy = Math.floor(Y0) - m, N = Math.ceil(L) + 2 * m + 2, S = new Float32Array(N * N * 3)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const gx = Math.min(n6 - 1, Math.max(0, ox + x)), gy = Math.min(n6 - 1, Math.max(0, oy + y)), d = cases.get(`${Math.floor(gx / T)}/${Math.floor(gy / T)}`), i = ((gy % T) * T + (gx % T)) * 4, k = (y * N + x) * 3
    if (d) { S[k] = d.data[i]; S[k + 1] = d.data[i + 1]; S[k + 2] = d.data[i + 2] } else { S[k] = 140; S[k + 1] = 146; S[k + 2] = 100 }
  }
  const lire = (x: number, y: number, r: number[]) => { x = Math.min(N - 1.01, Math.max(0, x - ox - 0.5)); y = Math.min(N - 1.01, Math.max(0, y - oy - 0.5)); const i = x | 0, j = y | 0, a = x - i, b = y - j, k = (j * N + i) * 3, l = k + N * 3
    for (let c = 0; c < 3; c++) r[c] = (S[k + c] * (1 - a) + S[k + 3 + c] * a) * (1 - b) + (S[l + c] * (1 - a) + S[l + 3 + c] * a) * b }
  const img = new ImageData(T, T), D = img.data, c = [0, 0, 0], c2 = [0, 0, 0]
  const fort = z >= 9 ? 1 : z === 8 ? 0.8 : 0.55, R = 62, V = 170 // R : taille d'un quartier de parcelles ; V : écart entre villages
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const gx = (tx * T + x + 0.5) * pas, gy = (ty * T + y + 0.5) * pas // point du monde, au zoom de référence
    const sx = gx / 32, sy = gy / 32
    const w1 = bruit(gx / 26, gy / 26, 1) - 0.5, w2 = bruit(gx / 26, gy / 26, 2) - 0.5, w3 = bruit(gx / 9, gy / 9, 3) - 0.5
    lire(sx, sy, c2); lire(sx + w1 * 1.7 + w3 * 0.5, sy + w2 * 1.7 - w3 * 0.5, c)
    const lum = (c[0] + c[1] + c[2]) / 3, sat = Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]), vert = c[1] - c[0]
    let r: number, g: number, b: number
    const foret = vert > 4 && lum < 96, ville = !foret && sat < 26 && lum > 105 && lum < 190, roche = !foret && !ville && (lum > 190 || (sat < 40 && lum > 165))
    if (foret) {
      const arbre = bruit(gx / 2.6, gy / 2.6, 4), t = (0.6 + 0.62 * arbre * arbre + 0.3 * bruit(gx / 13, gy / 13, 5)) * Math.min(1, 78 / lum)
      r = c[0] * t; g = c[1] * t; b = c[2] * t
      if (bruit(gx / 17, gy / 17, 6) > 0.8) { r += 26; g += 24; b += 6 } // petite clairière
    } else if (ville) {
      const a = 9 + 5 * h(Math.floor(gx / 70), Math.floor(gy / 70), 7), rx = gx * 0.93 + gy * 0.37, ry = gy * 0.93 - gx * 0.37, bx = rx / a, by = ry / a, fx = bx - Math.floor(bx), fy = by - Math.floor(by)
      const rue = fx < 0.16 || fy < 0.16, v = h(Math.floor(bx), Math.floor(by), 8), p = v < 0.16 ? PRES[0] : TOITS[(v * 97 | 0) % 5], cour = fx > 0.42 && fx < 0.74 && fy > 0.42 && fy < 0.74
      const s = rue ? [172, 164, 150] : cour ? [120, 128, 92] : p; r = s[0]; g = s[1]; b = s[2]
    } else if (roche) { const t = 0.9 + 0.2 * bruit(gx / 5, gy / 5, 9); r = c[0] * t; g = c[1] * t; b = c[2] * t } else {
      // parcelles : chaque quartier a son orientation et ses bandes
      const i0 = Math.floor(gx / R), j0 = Math.floor(gy / R); let best = 1e9, bi = 0, bj = 0, deux = 1e9
      for (let j = j0 - 1; j <= j0 + 1; j++) for (let i = i0 - 1; i <= i0 + 1; i++) { const dx = (i + 0.15 + 0.7 * h(i, j, 10)) * R - gx, dy = (j + 0.15 + 0.7 * h(i, j, 11)) * R - gy, d = dx * dx + dy * dy; if (d < best) { deux = best; best = d; bi = i; bj = j } else if (d < deux) deux = d }
      const an = h(bi, bj, 12) * 3.1416, co = Math.cos(an), si = Math.sin(an), u = gx * co + gy * si, v = gy * co - gx * si, la = 6 + 9 * h(bi, bj, 13), lo = 18 + 24 * h(bi, bj, 14)
      const pu = u / lo + 0.5 * h(Math.floor(v / la), bi, 15), pv = v / la, q = h(Math.floor(pu) + bi * 131, Math.floor(pv) + bj * 137, 16), pal = vert > 9 ? PRES : CHAMPS, s = pal[(q * 8191 | 0) % pal.length]
      const f1 = pv - Math.floor(pv), haie = pas <= 4 && (f1 * la < 0.9 || (pu - Math.floor(pu)) * lo < 0.9), chemin = Math.sqrt(deux) - Math.sqrt(best) < 2
      const t = 0.94 + 0.1 * bruit(gx / 2.3, gy / 2.3, 17)
      r = s[0] * t; g = s[1] * t; b = s[2] * t
      if (haie) { r = r * 0.62 + 20; g = g * 0.66 + 22; b = b * 0.6 + 14 } else if (chemin && pas <= 4) { r = 198; g = 184; b = 150 }
      if (bruit(gx / 21, gy / 21, 18) > 0.84) { const k = 0.75 + 0.4 * bruit(gx / 3, gy / 3, 19); r = 62 * k; g = 86 * k; b = 50 * k } // bosquet
      // villages imaginés : au plus un par carré de 4 km environ
      const vi = Math.floor(gx / V), vj = Math.floor(gy / V)
      if (h(vi, vj, 20) < 0.62) { const dx = gx - (vi + 0.2 + 0.6 * h(vi, vj, 21)) * V, dy = gy - (vj + 0.2 + 0.6 * h(vi, vj, 22)) * V, ray = 9 + 10 * h(vi, vj, 23), d = Math.sqrt(dx * dx + dy * dy) * (0.75 + 0.6 * bruit(gx / 7, gy / 7, 24))
        if (d < ray) { const bx = Math.floor(gx / 3.4), by = Math.floor(gy / 3.4), q2 = h(bx, by, 25); if (q2 < 0.62) { const p = TOITS[(q2 * 811 | 0) % 5]; r = p[0]; g = p[1]; b = p[2] } else { r = 126; g = 142; b = 84 } } }
    }
    // la lumière du relief vient de l'image source
    const k = foret || roche ? 1 : Math.min(1.12, Math.max(0.78, 0.35 + (0.65 * lum) / 146)), i = (y * T + x) * 4
    D[i] = c2[0] + (r * k - c2[0]) * fort; D[i + 1] = c2[1] + (g * k - c2[1]) * fort; D[i + 2] = c2[2] + (b * k - c2[2]) * fort; D[i + 3] = 255
  }
  return createImageBitmap(img)
}
self.onmessage = async (ev: MessageEvent<{ id: number; base: string; z: number; x: number; y: number }>) => {
  const { id, z, x, y } = ev.data; base = ev.data.base
  try { const b = await fabriquer(z, x, y); (self as unknown as Worker).postMessage({ id, b }, [b]) } catch (e) { (self as unknown as Worker).postMessage({ id, erreur: String(e) }) }
}
