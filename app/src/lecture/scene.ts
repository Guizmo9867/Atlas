import { dessinerVehicule } from './calqueVivant'
import type { Acteur, Camp, Moyen } from './donnees'

/** Dessins des scènes (chars, soldats, sous-marin…), à la couleur de leur camp, avec un bord clair pour rester lisibles partout. Dessin de l'Atlas. */
export const CAMPS: Record<Camp, { nom: string; c: string; etoile: string }> = {
  su: { nom: 'Armée rouge', c: '#e3222b', etoile: '#ffd83d' }, us: { nom: 'Américains', c: '#2f74d0', etoile: '#ffffff' },
  yu: { nom: 'Partisans yougoslaves', c: '#1f9a93', etoile: '#ff4a4a' }, '': { nom: '', c: '#e8dcc0', etoile: '#e8dcc0' },
}
const E = 4, ENCRE = '#1a202b', faits = new Map<string, HTMLCanvasElement>()
const toile = (l: number, h: number) => { const k = Object.assign(document.createElement('canvas'), { width: l * E, height: h * E }), g = k.getContext('2d')!; g.scale(E, E); g.lineJoin = g.lineCap = 'round'; return { k, g } }
const etoile = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.42 : r; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)) } g.closePath(); g.fillStyle = c; g.fill() }
/** Bord clair tout autour du dessin */
function cerner(s: HTMLCanvasElement, e = 1.3): HTMLCanvasElement {
  const { k, g } = toile(s.width / E, s.height / E), o = toile(s.width / E, s.height / E)
  g.setTransform(1, 0, 0, 1, 0, 0); o.g.setTransform(1, 0, 0, 1, 0, 0)
  o.g.drawImage(s, 0, 0); o.g.globalCompositeOperation = 'source-in'; o.g.fillStyle = '#fff8e8'; o.g.fillRect(0, 0, s.width, s.height)
  for (let i = 0; i < 16; i++) g.drawImage(o.k, Math.cos((i * Math.PI) / 8) * e * E, Math.sin((i * Math.PI) / 8) * e * E)
  g.drawImage(s, 0, 0); return k
}

export function dessinerActeur(m: Acteur['m'], camp: Camp): HTMLCanvasElement {
  const cle = m + camp; let s = faits.get(cle)
  if (!s) { s = cerner(dessin(m, camp)); faits.set(cle, s) }
  return s
}
export function drapeau(camp: Camp): HTMLCanvasElement {
  const cle = 'drapeau' + camp; let s = faits.get(cle)
  if (!s) {
    const { k, g } = toile(30, 34), { c, etoile: e } = CAMPS[camp]
    g.strokeStyle = ENCRE; g.lineWidth = 2.4; g.beginPath(); g.moveTo(4, 32); g.lineTo(4, 3); g.stroke()
    g.beginPath(); g.moveTo(5, 4); g.quadraticCurveTo(13, 1.5, 17, 4); g.quadraticCurveTo(21, 6, 26, 4); g.lineTo(26, 17); g.quadraticCurveTo(21, 19, 17, 17); g.quadraticCurveTo(13, 14.5, 5, 17); g.closePath(); g.lineWidth = 1.6; g.stroke(); g.fillStyle = c; g.fill()
    etoile(g, 14.5, 9.7, 4.2, e); s = cerner(k, 1); faits.set(cle, s)
  }
  return s
}

function dessin(m: Acteur['m'], camp: Camp): HTMLCanvasElement {
  const { c, etoile: e } = CAMPS[camp]
  const { k, g } = toile(m === 'paquebot' || m === 'navire' ? 74 : m === 'pont' ? 92 : m === 'sousmarin' ? 60 : 46, m === 'pont' ? 40 : 34)
  const forme = (pts: number[][], fond: string, l = 2.4) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.lineWidth = l; g.strokeStyle = ENCRE; g.stroke(); g.fillStyle = fond; g.fill() }
  const rond = (x: number, y: number, r: number, fond = ENCRE) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = fond; g.fill() }
  if (m === 'char') {
    g.strokeStyle = ENCRE; g.lineWidth = 4.4; g.beginPath(); g.moveTo(27, 11); g.lineTo(42, 9.5); g.stroke(); g.strokeStyle = c; g.lineWidth = 2; g.stroke()
    forme([[13, 6.5], [25, 6.5], [29, 10], [28, 14.5], [11, 14.5]], c); forme([[6, 14.5], [35, 14.5], [39, 19], [36, 21], [5, 21]], c)
    g.beginPath(); g.roundRect(4, 19, 35, 10, 5); g.fillStyle = '#39424f'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = ENCRE; g.stroke()
    for (const x of [9.5, 15.5, 21.5, 27.5, 33.5]) { rond(x, 24, 2.9, '#cfd4dc'); rond(x, 24, 1.1) }
    etoile(g, 19.5, 10.6, 3.3, e)
  } else if (m === 'soldat') {
    for (const [x, y] of [[10, 3], [23, 1], [36, 3]]) {
      g.save(); g.translate(x, y)
      const corps = () => { g.beginPath(); g.moveTo(0, 11); g.lineTo(0, 18); g.lineTo(-3.4, 26); g.moveTo(0, 18); g.lineTo(3.6, 26); g.moveTo(0, 13); g.lineTo(5, 15.5); g.stroke() }
      g.strokeStyle = ENCRE; g.lineWidth = 6.4; corps(); rond(0.4, 6.4, 4.6); g.strokeStyle = c; g.lineWidth = 3.8; corps(); rond(0.4, 7, 3, '#f1cfa6')
      g.beginPath(); g.arc(0.4, 6, 4, Math.PI, 0); g.closePath(); g.fillStyle = c; g.fill(); etoile(g, 0.6, 4.1, 1.8, e)
      g.strokeStyle = ENCRE; g.lineWidth = 1.9; g.beginPath(); g.moveTo(-1, 18); g.lineTo(7.4, 9.5); g.stroke(); g.restore()
    }
  } else if (m === 'sousmarin') {
    forme([[3, 21], [8, 17], [48, 17], [57, 20.5], [50, 25], [9, 25]], '#4a5565'); forme([[23, 9], [33, 9], [35, 17], [21, 17]], '#5b687a')
    g.strokeStyle = ENCRE; g.lineWidth = 1.8; g.beginPath(); g.moveTo(28, 9); g.lineTo(28, 4); g.lineTo(31, 4); g.stroke(); etoile(g, 28, 13.2, 3.2, c)
  } else if (m === 'paquebot') {
    forme([[3, 20], [71, 20], [65, 30], [9, 30]], '#6d7482'); forme([[12, 14], [60, 14], [62, 20], [10, 20]], '#fff8e8'); forme([[19, 9.5], [51, 9.5], [51, 14], [19, 14]], '#fff8e8'); forme([[31, 3], [39, 3], [39, 9.5], [31, 9.5]], '#b9ad95')
    g.fillStyle = ENCRE; for (let x = 15; x < 59; x += 4) g.fillRect(x, 16.2, 1.7, 1.7)
    g.strokeStyle = ENCRE; g.lineWidth = 1.4; for (const x of [15, 57]) { g.beginPath(); g.moveTo(x, 14); g.lineTo(x, 4); g.stroke() }
  } else if (m === 'navire') {
    forme([[3, 21], [71, 19], [64, 30], [8, 30]], '#8b95a3'); forme([[28, 12], [45, 12], [47, 20], [26, 20]], '#a7b0bc'); forme([[33, 5], [39, 5], [40, 12], [32, 12]], '#a7b0bc')
    for (const [x, s] of [[52, 1], [20, -1]]) { g.strokeStyle = ENCRE; g.lineWidth = 2; g.beginPath(); g.moveTo(x, 17); g.lineTo(x + 11 * s, 14.5); g.stroke(); forme([[x - 4, 15], [x + 4, 15], [x + 5, 20], [x - 5, 20]], '#a7b0bc', 2) }
    etoile(g, 36.5, 25, 3, '#ffffff')
  } else if (m === 'pont') {
    // deux tours de pierre et une arche de fer
    const arche = () => { g.beginPath(); g.moveTo(17, 26); g.quadraticCurveTo(46, -6, 75, 26); g.moveTo(2, 26); g.lineTo(90, 26); for (const x of [26, 33, 40, 46, 52, 59, 66]) { const t = (x - 17) / 58; g.moveTo(x, 26); g.lineTo(x, 26 - 2 * t * (1 - t) * 32) } g.stroke() }
    g.strokeStyle = ENCRE; g.lineWidth = 4.6; arche(); g.strokeStyle = '#cfd4dc'; g.lineWidth = 2; arche()
    for (const x of [13, 79]) { forme([[x - 5, 12], [x + 5, 12], [x + 5, 37], [x - 5, 37]], '#6f6558'); g.fillStyle = ENCRE; g.fillRect(x - 1.5, 17, 3, 5) }
  } else {
    g.drawImage(dessinerVehicule(m as Moyen, c), 3, 2, 40, 29.3)
  }
  return k
}
