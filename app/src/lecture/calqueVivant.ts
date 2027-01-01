import type * as maplibregl from 'maplibre-gl'
import { ANNEE, force, jourDe, type Acteur, type Flux, type Moment, type Moyen, type Trajet } from './donnees'
import { dessinerActeur, drapeau } from './scene'

/**
 * Ce qui bouge par-dessus la carte : l'avancée estimée des fronts et les petits véhicules des grands flux.
 * Dessiné sur deux feuilles transparentes posées entre la carte et les noms. Les trajets sont estimés ;
 * les véhicules sont imaginés (sens et moment, pas des convois précis).
 */
const W = 16384, OX = 7680, OY = 4096 // repère des fichiers : pixels du monde au zoom 5, coin nord-ouest de l'Europe
const MONDE = 512
interface Bloc { fin: number; r: number[][] }
interface Front { zone: number[][]; jours: number[][][]; blocs: Bloc[]; poches: { nom: string; c: number[]; du: number; au: number }[] }
interface Prepare { t: Trajet; f: Flux; r: number[][]; l: number[]; L: number; chemin: Path2D; phase: number }

export interface EtatVivant { date: string; front: boolean; flux: boolean; vehicules: boolean; seul: string[] | null; /** Trajet choisi dans le flux : les autres pâlissent */ trajet?: string | null; grave: boolean; moment?: Moment | null }

const versPx = (lo: number, la: number) => [((lo + 180) / 360) * W - OX, ((1 - Math.asinh(Math.tan((la * Math.PI) / 180)) / Math.PI) / 2) * W - OY]
const cheminDe = (anneaux: number[][]) => {
  const p = new Path2D()
  for (const r of anneaux) { let x = 0, y = 0; for (let i = 0; i < r.length; i += 2) { x += r[i]; y += r[i + 1]; if (i) p.lineTo(x / 4, y / 4); else p.moveTo(x / 4, y / 4) } p.closePath() }
  return p
}

export class CalqueVivant {
  private bas: HTMLCanvasElement; private haut: HTMLCanvasElement
  private etat: EtatVivant = { date: '1945-01-01', front: false, flux: false, vehicules: true, seul: null, grave: false }
  private trajets: Prepare[]; private front: Front | null = null; private charge = false
  private zone: Path2D | null = null; private blocs: { fin: number; p: Path2D }[] = []; private jourTrace = -1; private trace: Path2D | null = null
  private raf = 0; private avant = 0; private aRefaire = true; private vide = true; private fini = false
  private sprites = new Map<string, HTMLCanvasElement>()
  private calme = matchMedia('(prefers-reduced-motion: reduce)').matches
  private map: maplibregl.Map
  private terre: Path2D | null = null; private petites = [document.createElement('canvas'), document.createElement('canvas')] // bande bleue du côté libéré
  private scene: { a: Acteur; p: Prepare | null; fixe: number[] }[] = []; private momentScene: Moment | null = null; private debutScene = 0; private finScene = 0

  constructor(map: maplibregl.Map) {
    this.map = map
    const boite = map.getCanvasContainer()
    const feuille = () => { const c = document.createElement('canvas'); c.className = 'feuille-vivante'; boite.insertBefore(c, map.getCanvas().nextSibling); return c }
    this.haut = feuille(); this.bas = feuille() // insérées juste après la carte : « bas » se retrouve sous « haut »
    this.trajets = ANNEE.flux.flatMap((f) => f.trajets.map((t) => this.preparer(f, t)))
    map.on('move', this.salir); map.on('resize', this.salir)
    this.raf = requestAnimationFrame(this.boucle)
  }
  detruire() { this.fini = true; cancelAnimationFrame(this.raf); this.map.off('move', this.salir); this.map.off('resize', this.salir); this.bas.remove(); this.haut.remove() }
  private salir = () => { this.aRefaire = true }

  regler(e: EtatVivant) {
    this.etat = e; this.aRefaire = true
    const m = e.moment ?? null
    if (m !== this.momentScene) {
      this.momentScene = m; this.debutScene = performance.now()
      this.scene = (m?.scene ?? []).map((a) => ({ a, fixe: versPx(a.w[0][0], a.w[0][1]), p: a.w.length > 1 ? this.preparer(null as unknown as Flux, { w: a.w } as Trajet) : null }))
      this.finScene = Math.max(0, ...this.scene.map(({ a, p }) => (a.boucle ? 1e9 : p && a.m !== 'fleche' && a.m !== 'trait' ? (a.d ?? 0) + DUREE + (a.n ?? 1) * ECART + 1 : 0)))
    }
    if (e.front && !this.charge && e.date < '1945-05-10') {
      this.charge = true
      fetch(import.meta.env.BASE_URL + 'lecture/front_1945.json').then((r) => r.json()).then((d: Front) => {
        this.front = d; this.zone = cheminDe(d.zone); this.blocs = d.blocs.map((b) => ({ fin: b.fin, p: cheminDe(b.r) })); this.aRefaire = true
      }).catch(() => { this.charge = false })
      fetch(import.meta.env.BASE_URL + 'lecture/terre_fronts.json').then((r) => r.json()).then((d: number[][]) => { this.terre = cheminDe(d); this.aRefaire = true }).catch(() => {})
    }
  }

  /** Le flux dessiné sous ce point de l'écran (trait ou véhicule), pour l'ouvrir d'un clic */
  trouver(x: number, y: number, large = 11): { flux: Flux; trajet: Trajet } | null {
    const e = this.etat, j = jourDe(e.date); if (!e.flux || e.grave || e.seul?.length === 0) return null
    const v = this.vue(), X = (x - v.dx) / v.k, Y = (y - v.dy) / v.k
    let mieux: Prepare | null = null, d = large / v.k
    for (const p of this.trajets) if (force(p.t, j) > 0.03 && (!e.seul || e.seul.includes(p.f.id))) for (let i = 1; i < p.r.length; i++) {
      const [ax, ay] = p.r[i - 1], bx = p.r[i][0] - ax, by = p.r[i][1] - ay, u = Math.max(0, Math.min(1, ((X - ax) * bx + (Y - ay) * by) / (bx * bx + by * by || 1)))
      const q = Math.hypot(X - ax - u * bx, Y - ay - u * by); if (q < d) { d = q; mieux = p }
    }
    return mieux && { flux: mieux.f, trajet: mieux.t }
  }

  private preparer(f: Flux, t: Trajet): Prepare {
    const q = t.w.map(([a, b]) => versPx(a, b)), r: number[][] = []
    for (let i = 0; i < q.length - 1; i++) {
      const a = q[i - 1] ?? q[i], c = q[i], d = q[i + 1], e = q[i + 2] ?? d
      for (let s = 0; s < 16; s++) { const u = s / 16, u2 = u * u, u3 = u2 * u
        r.push([0, 1].map((z) => 0.5 * (2 * c[z] + (d[z] - a[z]) * u + (2 * a[z] - 5 * c[z] + 4 * d[z] - e[z]) * u2 + (3 * c[z] - a[z] - 3 * d[z] + e[z]) * u3))) }
    }
    r.push(q[q.length - 1])
    const l = [0]; for (let i = 1; i < r.length; i++) l.push(l[i - 1] + Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]))
    const chemin = new Path2D(); r.forEach((p, i) => (i ? chemin.lineTo(p[0], p[1]) : chemin.moveTo(p[0], p[1])))
    return { t, f, r, l, L: l[l.length - 1], chemin, phase: 0 }
  }
  private point(p: Prepare, u: number) {
    const d = u * p.L; let a = 0, c = p.l.length - 1
    while (c - a > 1) { const m = (a + c) >> 1; if (p.l[m] <= d) a = m; else c = m }
    const k = (d - p.l[a]) / (p.l[c] - p.l[a] || 1)
    return [p.r[a][0] + (p.r[c][0] - p.r[a][0]) * k, p.r[a][1] + (p.r[c][1] - p.r[a][1]) * k, p.r[c][0] - p.r[a][0], p.r[c][1] - p.r[a][1]]
  }

  /** Repère de l'écran : échelle (px par unité du fichier) et décalage */
  private vue() {
    const c = this.map.getCanvas(), l = c.clientWidth, h = c.clientHeight, z = this.map.getZoom(), k = (MONDE * 2 ** z) / W
    const m = this.map.getCenter(), [x, y] = versPx(m.lng, m.lat)
    return { l, h, z, k, dx: l / 2 - x * k, dy: h / 2 - y * k, D: Math.min(2, devicePixelRatio || 1) }
  }
  private taille(c: HTMLCanvasElement, v: { l: number; h: number; D: number }) {
    const a = Math.round(v.l * v.D), b = Math.round(v.h * v.D)
    if (c.width !== a || c.height !== b) { c.width = a; c.height = b; c.style.width = `${v.l}px`; c.style.height = `${v.h}px` }
  }

  private dessinerFront() {
    const v = this.vue(), g = this.bas.getContext('2d')!; this.taille(this.bas, v)
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.bas.width, this.bas.height)
    const j = jourDe(this.etat.date), d = this.front
    if (!this.etat.front || !d || !this.zone || j < 0 || j >= d.jours.length) return
    if (this.jourTrace !== j) { this.jourTrace = j; this.trace = cheminDe(d.jours[j]) }
    g.setTransform(v.k * v.D, 0, 0, v.k * v.D, v.dx * v.D, v.dy * v.D)
    g.lineJoin = 'round'
    // Bande bleue du côté libéré : on voit d'un coup d'œil les trois parties de l'Europe (Guizmo, 31/12/2026). S'efface en zoomant.
    const bleu = Math.max(0, Math.min(1, (7.5 - v.z) / 2))
    if (this.terre && bleu > 0) {
      // zone encore tenue, en petit ; on floute son ombre bleue, puis on retire la zone elle-même
      const R = 4, l = Math.ceil(v.l / R), h = Math.ceil(v.h / R), [a, b] = this.petites; a.width = b.width = l; a.height = b.height = h
      const m = a.getContext('2d')!, n = b.getContext('2d')!
      m.setTransform(v.k / R, 0, 0, v.k / R, v.dx / R, v.dy / R); m.fillStyle = '#2f8dff'
      m.save(); m.clip(this.zone, 'evenodd'); m.fill(this.trace!, 'evenodd'); m.restore()
      for (const x of this.blocs) if (j < x.fin) m.fill(x.p, 'evenodd')
      n.shadowColor = '#2f8dff'; for (const f of [26, 13, 6]) { n.shadowBlur = f; n.drawImage(a, 0, 0) }
      n.shadowBlur = 0; n.shadowColor = 'transparent'; n.globalCompositeOperation = 'destination-out'; n.drawImage(a, 0, 0); n.drawImage(a, 0, 0)
      g.save(); g.clip(this.terre, 'evenodd'); g.setTransform(v.D, 0, 0, v.D, 0, 0); g.globalAlpha = 0.8 * bleu; g.drawImage(b, 0, 0, l * R, h * R); g.restore()
    }
    const traits = (p: Path2D) => { g.strokeStyle = 'rgba(122,20,26,.35)'; g.lineWidth = 11 / v.k; g.stroke(p); g.strokeStyle = '#8f1d22'; g.lineWidth = 2.6 / v.k; g.stroke(p); g.strokeStyle = '#ffd9cf'; g.lineWidth = 0.9 / v.k; g.stroke(p) }
    g.fillStyle = `rgba(165,28,34,${Math.max(0.13, Math.min(0.3, 0.3 - (v.z - 6) * 0.07))})` // plus léger de près : on voit le paysage
    g.save(); g.clip(this.zone, 'evenodd'); g.fill(this.trace!, 'evenodd'); if (j > 0) traits(this.trace!); g.restore()
    for (const b of this.blocs) if (j < b.fin) g.fill(b.p, 'evenodd')
    for (const p of d.poches) if (j >= p.du && j < p.au) { const c = new Path2D(); c.arc(p.c[0], p.c[1], p.c[2], 0, 7); g.fill(c); traits(c) }
  }

  private dessinerFlux(dt: number) {
    const e = this.etat, j = jourDe(e.date), actifs = e.flux && e.seul?.length !== 0 ? this.trajets.map((p) => ({ p, f: force(p.t, j) })).filter((x) => x.f > 0.03) : []
    const drapeaux = e.front && e.date < '1945-05-10' ? ANNEE.prises.filter((p) => p.date <= e.date) : []
    if (!actifs.length && !this.scene.length && !drapeaux.length) { if (!this.vide) { this.haut.getContext('2d')!.clearRect(0, 0, this.haut.width, this.haut.height); this.vide = true } return }
    this.vide = false
    const v = this.vue(), g = this.haut.getContext('2d')!; this.taille(this.haut, v)
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.haut.width, this.haut.height)
    g.lineCap = 'round'; g.lineJoin = 'round'
    // les flux mis de côté d'abord, très pâles ; les flux éclairés par-dessus
    const eclaire = (id: string) => !e.seul || e.seul.includes(id)
    actifs.sort((a, b) => Number(eclaire(a.p.f.id)) - Number(eclaire(b.p.f.id)) || Number(a.p.t.nom === e.trajet) - Number(b.p.t.nom === e.trajet))
    for (const { p, f } of actifs) {
      const oui = eclaire(p.f.id) && (!e.trajet || e.trajet === p.t.nom), fort = e.grave ? 0.25 : oui ? 1 : 0.13
      g.setTransform(v.k * v.D, 0, 0, v.k * v.D, v.dx * v.D, v.dy * v.D)
      g.setLineDash(p.t.m === 'bateau' || p.t.m === 'avion' ? [7 / v.k, 6 / v.k] : [])
      g.globalAlpha = fort * 0.6; g.strokeStyle = '#1a202b'; g.lineWidth = (3.4 + 2.5 * f) / v.k; g.stroke(p.chemin)
      g.globalAlpha = fort * (0.55 + 0.4 * f); g.strokeStyle = p.f.c; g.lineWidth = (1.5 + 2.2 * f) / v.k; g.stroke(p.chemin)
      g.setLineDash([])
      g.setTransform(v.D, 0, 0, v.D, 0, 0); g.globalAlpha = fort
      const ecran = (a: number[]) => [a[0] * v.k + v.dx, a[1] * v.k + v.dy]
      // flèche à l'arrivée : on voit tout de suite dans quel sens ça va
      const fin = this.point(p, 1), av = this.point(p, 0.97), [fx, fy] = ecran(fin), [ax, ay] = ecran(av), an = Math.atan2(fy - ay, fx - ax), T = 8 + 4 * f
      g.fillStyle = p.f.c; g.strokeStyle = '#1a202b'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(fx, fy)
      g.lineTo(fx - T * Math.cos(an - 0.45), fy - T * Math.sin(an - 0.45)); g.lineTo(fx - T * Math.cos(an + 0.45), fy - T * Math.sin(an + 0.45)); g.closePath(); g.stroke(); g.fill()
      if (!e.vehicules || !oui || e.grave) continue
      // un véhicule tous les 75 px environ à pleine force ; l'écart change par paliers de zoom pour ne pas sauter
      const palier = (MONDE * 2 ** Math.round(v.z)) / W, n = Math.max(1, Math.round((p.L * palier * f) / 78))
      p.phase = (p.phase + (dt * VITESSE[p.t.m]) / (p.L * v.k)) % 1
      const gros = v.z < 4 ? 0.8 : v.z < 6 ? 1 : 1.25
      for (let i = 0; i < n; i++) {
        const u = (p.phase + i / n) % 1, a = this.point(p, u), [x, y] = ecran(a)
        if (x < -30 || y < -30 || x > v.l + 30 || y > v.h + 30) continue
        const s = this.sprite(p.t.m, p.f.c)
        g.globalAlpha = Math.min(1, u * 14, (1 - u) * 14); g.save(); g.translate(x, y); g.scale(gros, gros)
        if (p.t.m === 'avion') g.rotate(Math.atan2(a[3], a[2])); else if (a[2] < 0) g.scale(-1, 1)
        g.drawImage(s, -15, -11, 30, 22); g.restore()
      }
    }
    g.globalAlpha = 1
    g.setTransform(v.D, 0, 0, v.D, 0, 0)
    // d'où part et où arrive chaque flux, écrit sur la carte
    if (!e.moment && (e.seul || v.z >= 5)) for (const { p } of actifs) if (eclaire(p.f.id) && (!e.trajet || e.trajet === p.t.nom)) for (const k of [0, 1]) {
      const [x, y] = this.point(p, k), X = x * v.k + v.dx, Y = y * v.k + v.dy, t = (k ? 'Arrivée : ' : 'Départ : ') + p.t.bouts[k]
      if (!k) { g.beginPath(); g.arc(X, Y, 5, 0, 7); g.fillStyle = p.f.c; g.strokeStyle = '#1a202b'; g.lineWidth = 2; g.fill(); g.stroke() }
      g.font = '600 13px system-ui, sans-serif'; const l = g.measureText(t).width + 12
      g.fillStyle = 'rgba(20,24,32,.86)'; g.beginPath(); g.roundRect(X - l / 2, Y + 11, l, 21, 5); g.fill(); g.fillStyle = p.f.c; g.textBaseline = 'middle'; g.fillText(t, X - l / 2 + 6, Y + 22)
    }
    const temps = this.calme || e.grave ? 1e6 : (performance.now() - this.debutScene) / 1000
    if (v.z >= 4 && !e.grave) for (const p of drapeaux) if (!(e.moment && p.date === e.date) || temps > DUREE + 1) {
      const [x, y] = versPx(p.point[0], p.point[1]); g.drawImage(drapeau(p.camp), x * v.k + v.dx - 4, y * v.k + v.dy - 34, 30, 34)
    }
    for (const s of this.scene) this.jouer(g, v, s, temps)
  }

  /** Un dessin de la scène : il avance sur son trajet, puis reste sur place, rangé à côté des autres */
  private jouer(g: CanvasRenderingContext2D, v: { k: number; dx: number; dy: number; z: number }, { a, p, fixe }: { a: Acteur; p: Prepare | null; fixe: number[] }, temps: number) {
    const ecran = (q: number[]) => [q[0] * v.k + v.dx, q[1] * v.k + v.dy]
    if (a.m === 'fleche' && p) {
      const pts = p.r.map(ecran), [fx, fy] = pts[pts.length - 1], [ax, ay] = pts[Math.max(0, pts.length - 4)], an = Math.atan2(fy - ay, fx - ax)
      for (const [c, l, T] of [['#0d2340', 13, 27], ['#5fb0ff', 8, 22]] as const) {
        g.strokeStyle = g.fillStyle = c; g.lineWidth = l; g.lineCap = 'butt'; g.lineJoin = 'round'
        g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke()
        const x = fx + 16 * Math.cos(an), y = fy + 16 * Math.sin(an); g.beginPath(); g.moveTo(x + (T - 22) * 0.6 * Math.cos(an), y + (T - 22) * 0.6 * Math.sin(an))
        g.lineTo(x - T * Math.cos(an - 0.62), y - T * Math.sin(an - 0.62)); g.lineTo(x - T * Math.cos(an + 0.62), y - T * Math.sin(an + 0.62)); g.closePath(); g.fill()
      }
      return
    }
    if (a.m === 'trait' && p) {
      g.beginPath(); p.r.map(ecran).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)))
      g.setLineDash([]); g.strokeStyle = 'rgba(20,24,32,.55)'; g.lineWidth = 5; g.stroke(); g.setLineDash([8, 7]); g.strokeStyle = '#fff8e8'; g.lineWidth = 2.5; g.stroke(); g.setLineDash([])
      return
    }
    const s = dessinerActeur(a.m, a.camp), G = a.m === 'pont' ? 1.5 : 1, L = (s.width / 4) * G, H = (s.height / 4) * G
    if (!p) { const [x, y] = ecran(fixe); g.drawImage(s, x - L / 2 + (a.dx ?? 0), y - H / 2 + (a.dy ?? 0), L, H); return }
    const n = a.n ?? 1, vers = p.r[p.r.length - 1][0] < p.r[0][0] ? -1 : 1
    for (let i = 0; i < n; i++) {
      const t = temps - (a.d ?? 0) - i * ECART
      if (t < 0) continue
      const u = a.boucle ? (this.calme ? 0.5 : (t / 14) % 1) : Math.min(1, t / DUREE), d = u * (2 - u) // ralentit en arrivant
      const q = this.point(p, a.boucle ? u : d), [x, y] = ecran(q), sens = a.boucle || u < 1 ? (Math.abs(q[2]) < 1e-6 ? vers : q[2] < 0 ? -1 : 1) : vers
      // rang d'arrivée : en file derrière la ville, du côté d'où ils viennent
      const r = a.boucle ? 0 : d, X = x - vers * (26 + (i % 2) * 38) * r, Y = y + (30 + (i >> 1) * 27) * r * (a.m === 'soldat' ? -1.25 : 1)
      g.globalAlpha = Math.min(1, t * 3); g.save(); g.translate(X, Y); if (sens < 0) g.scale(-1, 1); g.drawImage(s, -L / 2, -H / 2, L, H); g.restore()
    }
    g.globalAlpha = 1
  }

  private sprite(m: Moyen, c: string) {
    const cle = m + c; let s = this.sprites.get(cle)
    if (!s) { s = dessinerVehicule(m, c); this.sprites.set(cle, s) }
    return s
  }
  private boucle = (ms: number) => {
    if (this.fini) return
    const dt = Math.min(0.06, (ms - this.avant) / 1000 || 0); this.avant = ms
    const bouge = this.etat.flux && this.etat.vehicules && !this.etat.grave && !this.calme
    const enScene = this.scene.length > 0 && !this.calme && !this.etat.grave && (ms - this.debutScene) / 1000 < this.finScene
    if (this.aRefaire || enScene || (bouge && !this.vide)) this.dessinerFlux(this.calme ? 0 : dt)
    if (this.aRefaire) { this.aRefaire = false; this.dessinerFront() }
    this.raf = requestAnimationFrame(this.boucle)
  }
}
const DUREE = 6, ECART = 0.9 // scène : secondes pour arriver, et entre deux dessins
const VITESSE: Record<Moyen, number> = { pied: 9, bateau: 15, camion: 24, train: 32, avion: 60 } // px par seconde

/** Petits véhicules vus de côté (l'avion vu de dessus), à la couleur de leur flux. Dessin de l'Atlas. */
export function dessinerVehicule(m: Moyen, c: string): HTMLCanvasElement {
  const E = 4, k = Object.assign(document.createElement('canvas'), { width: 30 * E, height: 22 * E }), g = k.getContext('2d')!
  g.scale(E, E); g.lineJoin = 'round'; g.lineCap = 'round'
  const encre = '#1a202b'
  const forme = (pts: number[][], fond: string) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.lineWidth = 2; g.strokeStyle = encre; g.stroke(); g.fillStyle = fond; g.fill() }
  const rond = (x: number, y: number, r: number, fond = encre) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = fond; g.fill() }
  if (m === 'camion') {
    forme([[3, 5], [18, 5], [18, 15], [3, 15]], c); forme([[18, 8], [23, 8], [26, 12], [26, 15], [18, 15]], '#fff8e8')
    g.fillStyle = '#7fb3cf'; g.fillRect(19.5, 9, 3, 2.8)
    g.strokeStyle = 'rgba(26,32,43,.35)'; g.lineWidth = 0.9; for (const x of [7, 11, 15]) { g.beginPath(); g.moveTo(x, 6); g.lineTo(x, 14); g.stroke() }
    for (const x of [7.5, 13, 22.5]) { rond(x, 16, 2.7); rond(x, 16, 1.1, '#cfd4dc') }
  } else if (m === 'train') {
    forme([[1, 7], [11, 7], [11, 15], [1, 15]], c); forme([[13, 5], [18, 5], [18, 9], [28, 9], [28, 15], [13, 15]], '#39424f')
    forme([[23.5, 5.5], [26, 5.5], [26, 9], [23.5, 9]], '#39424f'); g.fillStyle = c; g.fillRect(14.4, 6.3, 2.4, 2.6)
    g.fillStyle = '#fff8e8'; for (const x of [3, 7]) g.fillRect(x, 9, 2.2, 2.4)
    for (const x of [3.5, 8.5, 15.5, 20, 24.5]) { rond(x, 16, 2.1); rond(x, 16, 0.8, '#cfd4dc') }
  } else if (m === 'bateau') {
    forme([[2, 13], [28, 13], [25, 18.5], [5, 18.5]], c); forme([[8, 8.5], [19, 8.5], [19, 13], [8, 13]], '#fff8e8')
    forme([[12, 3.5], [15.5, 3.5], [15.5, 8.5], [12, 8.5]], '#39424f'); g.fillStyle = encre; for (const x of [10, 13, 16]) g.fillRect(x, 10, 1.4, 1.4)
  } else if (m === 'avion') {
    forme([[27, 11], [24, 9.4], [17, 9.4], [13.5, 1.5], [10.5, 1.5], [12, 9.4], [6, 9.4], [4, 6.5], [2, 6.5], [3, 11], [2, 15.5], [4, 15.5], [6, 12.6], [12, 12.6], [10.5, 20.5], [13.5, 20.5], [17, 12.6], [24, 12.6]], c)
  } else {
    for (const [x, y, s] of [[7, 1.5, 0.9], [15, 0, 1], [22.5, 3, 0.75]]) { // un groupe à pied, un ballot sur le dos
      g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 4.2; g.strokeStyle = encre
      const corps = () => { g.beginPath(); g.moveTo(0, 8); g.lineTo(0, 13); g.moveTo(0, 13); g.lineTo(-2.4, 18.5); g.moveTo(0, 13); g.lineTo(2.6, 18.5); g.stroke() }
      corps(); rond(0.4, 4.4, 3.4); g.lineWidth = 2.4; g.strokeStyle = c; corps(); rond(0.4, 4.4, 2.4, '#fff8e8'); rond(-2.6, 9.6, 2.5); rond(-2.6, 9.6, 1.6, c); g.restore()
    }
  }
  return k
}
