import type * as maplibregl from 'maplibre-gl'
import type { Geometry, Position } from 'geojson'

/**
 * Taille des noms de territoires selon le zoom (demande de Guizmo, 01/10/2026) :
 * un nom ne s'affiche que s'il tient, lisible, À L'INTÉRIEUR de son territoire, à la taille la plus grande possible
 * (plafonnée selon le zoom). S'il ne tient pas, il apparaîtra à un zoom suivant. Ensuite, deux noms qui se
 * chevaucheraient : le plus grand gagne.
 */

const TAILLE_MIN = 9 // px : en dessous, illisible → le nom attend un zoom suivant
const tailleMax = (z: number) => Math.min(20, 12 + 1.5 * z)
const MARGE = 0.9 // le nom occupe au plus 90 % de l'espace disponible
const HAUTEUR_LIGNE = 1.15
const CADRE_L = 14, CADRE_H = 6 // px ajoutés par le cadre autour d'un nom de pays (voir styles.css)

export interface Place {
  el: HTMLElement
  point: Position
  demiLargeur: number // degrés de longitude libres de part et d'autre du point (dans le territoire)
  demiHauteur: number // idem en hauteur, en unités Mercator (0..1 pour le monde entier)
  largeur16: number // largeur du nom écrit en 16 px
  largeurSous11: number // largeur du sous-titre écrit en 11 px (0 s'il n'y en a pas)
  /** Place prise par le petit drapeau devant le nom, pour un nom en 16 px (0 = pas de drapeau) */
  largeurDrapeau16?: number
  /** Nom dans son cadre (pays) : place du cadre autour du texte, en px */
  cadre?: boolean
  profondeur: number
  parent: boolean
  /** Découpage administratif : zoom fixe d'apparition de l'échelon (5 ou 6,5) et taille maximale du nom (plus discret) */
  seuil?: number
  tailleMaxi?: number
}

/** Nom de ville déjà posé sur la carte (prioritaire : les noms de pays l'évitent). */
/** Nom de ville (prioritaire sur les noms de pays). `el` : l'étiquette HTML ; `rang` : 0 = capitale, puis A, B, C, D. */
export interface Obstacle { point: Position; largeur: number; seuil: number; el?: HTMLElement; rang?: number }

let ctx: CanvasRenderingContext2D | null = null
function mesurer(texte: string, police: string, espacementEm = 0, taille = 16): number {
  ctx ??= document.createElement('canvas').getContext('2d')
  if (!ctx) return texte.length * taille * 0.7
  ctx.font = police
  return ctx.measureText(texte).width + texte.length * espacementEm * taille
}
export const largeurNom = (nom: string) => mesurer(nom.toUpperCase(), 'bold 16px Georgia, serif', 0.12)
export const largeurVille = (nom: string, importance: string) =>
  mesurer(nom, importance === 'A' ? 'bold 13px Georgia, serif' : importance === 'B' ? '12px Georgia, serif' : '11px Georgia, serif')
export const largeurSousTitre = (t: string) => (t ? mesurer(t, '11px system-ui, sans-serif', 0, 11) : 0)

const mercY = (lat: number) => (1 - Math.log(Math.tan(Math.PI / 4 + (Math.max(-85, Math.min(85, lat)) * Math.PI) / 360)) / Math.PI) / 2

/**
 * Où poser le nom et quelle place il a : on part du point le plus « intérieur » du territoire, on glisse le nom au milieu
 * du segment horizontal qui traverse le territoire à cette hauteur (toute la largeur est utilisable), puis on mesure la
 * hauteur libre à cet endroit.
 */
export function espaceLibre(g: Geometry, p: Position): { point: Position; demiLargeur: number; demiHauteur: number } {
  const rien = { point: p, demiLargeur: 0, demiHauteur: 0 }
  const polygones = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []
  const [px, py] = p
  const contient = (anneaux: Position[][]) => { // règle pair-impair
    let dedans = false
    for (const a of anneaux) for (let i = 0, j = a.length - 1; i < a.length; j = i++) {
      const [xi, yi] = a[i], [xj, yj] = a[j]
      if ((yi > py) !== (yj > py) && px < xj + ((py - yj) * (xi - xj)) / (yi - yj)) dedans = !dedans
    }
    return dedans
  }
  const morceau = polygones.find(contient)
  if (!morceau) return rien
  let gauche = -Infinity, droite = Infinity
  for (const a of morceau) for (let i = 0, j = a.length - 1; i < a.length; j = i++) {
    const [xi, yi] = a[i], [xj, yj] = a[j]
    if ((yi > py) !== (yj > py)) {
      const x = xj + ((py - yj) * (xi - xj)) / (yi - yj)
      if (x < px) gauche = Math.max(gauche, x); else droite = Math.min(droite, x)
    }
  }
  if (!isFinite(gauche) || !isFinite(droite)) return rien
  const cx = (gauche + droite) / 2
  let haut = Infinity, bas = -Infinity
  for (const a of morceau) for (let i = 0, j = a.length - 1; i < a.length; j = i++) {
    const [xi, yi] = a[i], [xj, yj] = a[j]
    if ((xi > cx) !== (xj > cx)) {
      const y = yj + ((cx - xj) * (yi - yj)) / (xi - xj)
      if (y > py) haut = Math.min(haut, y); else bas = Math.max(bas, y)
    }
  }
  if (!isFinite(haut) || !isFinite(bas)) return rien
  return {
    point: [cx, py],
    demiLargeur: (droite - gauche) / 2,
    demiHauteur: Math.min(mercY(py) - mercY(haut), mercY(bas) - mercY(py)),
  }
}

/** Recalcule taille et visibilité de chaque nom pour le zoom courant. */
export function placerEtiquettes(map: maplibregl.Map, places: Place[], villes: Obstacle[] = []) {
  const z = map.getZoom()
  const monde = 512 * 2 ** z // largeur du monde en pixels
  const max = tailleMax(z)
  const candidats: { p: Place; taille: number; dispoH: number; dispoL: number; sous: number; l: number; lSans: number; h: number }[] = []
  for (const p of places) {
    // hiérarchie : de loin, seulement les territoires de premier niveau ; de près, les zones plutôt que l'enveloppe
    // découpage administratif : seulement à partir du seuil de son échelon, et jamais s'il est masqué (calque éteint)
    const admis = p.seuil !== undefined ? z >= p.seuil && p.el.style.display !== 'none' : (z >= 3.8 || p.profondeur === 0) && !(z >= 5 && p.parent)
    const dispoL = (2 * p.demiLargeur * monde) / 360
    const dispoH = 2 * p.demiHauteur * monde
    const tailleSans = Math.min(p.tailleMaxi ?? max, max, (MARGE * dispoL) / (p.largeur16 / 16), (MARGE * dispoH) / HAUTEUR_LIGNE)
    if (!admis || tailleSans < TAILLE_MIN) { p.el.dataset.tient = '0'; continue }
    // petit drapeau devant le nom : seulement s'il tient aussi (le nom passe toujours avant le drapeau)
    const avecDrapeau = p.largeur16 + (p.largeurDrapeau16 ?? 0)
    const tailleAvec = Math.min(tailleSans, (MARGE * dispoL) / (avecDrapeau / 16))
    const drapeau = !!p.largeurDrapeau16 && tailleAvec >= TAILLE_MIN
    const taille = drapeau ? tailleAvec : tailleSans
    const largeur = drapeau ? avecDrapeau : p.largeur16
    p.el.dataset.drapeau = drapeau ? '1' : '0'
    // sous-titre (alignement…) : seulement s'il tient aussi
    const sous = Math.max(9, Math.min(11, taille * 0.7))
    const lSous = (p.largeurSous11 * sous) / 11
    const avecSous = p.largeurSous11 > 0 && lSous <= MARGE * dispoL && taille * HAUTEUR_LIGNE + sous * 1.25 <= MARGE * dispoH
    p.el.style.setProperty('--taille-nom', `${taille.toFixed(1)}px`)
    p.el.style.setProperty('--taille-sous', `${sous.toFixed(1)}px`)
    p.el.dataset.sous = avecSous ? '1' : '0'
    candidats.push({ p, taille, dispoH, dispoL, sous: avecSous ? sous : 0, l: Math.max((largeur * taille) / 16, avecSous ? lSous : 0) + (p.cadre ? CADRE_L : 0),
      lSans: Math.max((p.largeur16 * taille) / 16, avecSous ? lSous : 0) + (p.cadre ? CADRE_L : 0), h: taille * HAUTEUR_LIGNE + (avecSous ? sous * 1.25 : 0) + (p.cadre ? CADRE_H : 0) })
  }
  // chevauchements : les noms de pays et de zones d'abord, puis le découpage administratif ; à rang égal, les plus grands noms d'abord
  candidats.sort((a, b) => Number(a.p.seuil !== undefined) - Number(b.p.seuil !== undefined) || b.taille - a.taille)
  const poses: [number, number, number, number][] = []
  const touche = (r: number[], liste: number[][]) => liste.some((o) => r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1])
  // 1. Villes visibles à ce zoom : tous les points d'abord (un nom ne cache jamais le point d'une autre ville)
  const visibles = villes.filter((v) => z >= v.seuil).map((v) => ({ v, ...map.project(v.point as [number, number]) }))
  const points = visibles.map(({ x, y }) => [x - 5, y - 5, x + 5, y + 5])
  poses.push(...(points as [number, number, number, number][]))
  // 2. Puis leurs noms, les plus importants d'abord : à droite du point, sinon à gauche, sinon caché (le point reste)
  const nomsVilles: number[][] = []
  for (const { v, x, y } of [...visibles].sort((a, b) => (a.v.rang ?? 9) - (b.v.rang ?? 9))) {
    const autres = points.filter((pt) => !(pt[0] === x - 5 && pt[1] === y - 5))
    const droite = [x + 6, y - 8, x + 9 + v.largeur, y + 8]
    const gauche = [x - 9 - v.largeur, y - 8, x - 6, y + 8]
    const cote = !touche(droite, nomsVilles) && !touche(droite, autres) ? 'droite' : !touche(gauche, nomsVilles) && !touche(gauche, autres) ? 'gauche' : null
    if (v.el) { v.el.dataset.cache = cote ? '0' : '1'; v.el.dataset.cote = cote ?? 'droite' }
    if (cote) nomsVilles.push(cote === 'droite' ? droite : gauche)
  }
  poses.push(...(nomsVilles as [number, number, number, number][]))
  for (const c of candidats) {
    const { x, y } = map.project(c.p.point as [number, number])
    // si la place est prise (une ville, un autre nom), on essaie de décaler un peu le nom, sans sortir du territoire ;
    // un pays essaie ensuite en plus petit, puis sans son drapeau : un drapeau ne fait jamais disparaître un nom
    let pose: [number, number, number, number] | null = null
    let dx = 0, dy = 0
    const echelles = c.p.cadre ? [1, 0.8, 0.65].filter((k) => k === 1 || c.taille * k >= TAILLE_MIN) : [1]
    const essais = (c.l > c.lSans ? [true, false] : [false]).flatMap((d) => echelles.map((k) => ({ d, k })))
    chercher: for (const { d: avecDrapeau, k } of essais) {
      const l = (avecDrapeau ? c.l : c.lSans) * k + (c.p.cadre ? CADRE_L * (1 - k) : 0)
      const h = c.h * k + (c.p.cadre ? CADRE_H * (1 - k) : 0) + c.sous * 1.25 * (1 - k)
      const pasY = h * 0.8, jeuY = Math.max(0, (MARGE * c.dispoH - h) / 2)
      const pasX = l * 0.35, jeuX = Math.max(0, (MARGE * c.dispoL - l) / 2)
      const ys = [0, pasY, -pasY, 2 * pasY, -2 * pasY, ...(c.p.cadre ? [3 * pasY, -3 * pasY] : [])].filter((d) => Math.abs(d) <= jeuY)
      const xs = [0, -pasX, pasX, -2 * pasX, 2 * pasX].filter((d) => Math.abs(d) <= jeuX)
      for (const ex of xs) for (const ey of ys) {
        const r: [number, number, number, number] = [x + ex - l / 2 - 3, y + ey - h / 2 - 2, x + ex + l / 2 + 3, y + ey + h / 2 + 2]
        if (!poses.some((o) => r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1])) {
          pose = r; dx = ex; dy = ey
          if (!avecDrapeau) c.p.el.dataset.drapeau = '0'
          if (k < 1) c.p.el.style.setProperty('--taille-nom', `${(c.taille * k).toFixed(1)}px`)
          break chercher
        }
      }
    }
    c.p.el.dataset.tient = pose ? '1' : '0'
    c.p.el.style.marginTop = pose && dy ? `${dy.toFixed(0)}px` : ''
    c.p.el.style.marginLeft = pose && dx ? `${dx.toFixed(0)}px` : ''
    if (pose) poses.push(pose)
  }
}
