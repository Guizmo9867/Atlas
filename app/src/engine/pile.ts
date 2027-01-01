// La pile de feuilles (idée de Guizmo, 01/01/2027) : une feuille par année, posée sur les anciennes. On ne modifie jamais une ancienne feuille.
import { toutesFeuilles, type FicheAnnee, type FicheTrouvee } from './fiches'

export const anneeDe = (f: FicheTrouvee) => Number(f.lot.du.slice(0, 4))
/** Toutes les feuilles de la même chose, de la plus récente à la plus ancienne, une par année */
export function pileDe(haut: FicheTrouvee, date: string): FicheTrouvee[] {
  const vues = new Set<number>()
  return toutesFeuilles(haut, date).sort((a, b) => anneeDe(b) - anneeDe(a)).filter((f) => !vues.has(anneeDe(f)) && vues.add(anneeDe(f)))
}

export interface Bord { nom: string; annees: number[] }
/** Les bords qui dépassent derrière la feuille du dessus. Jusqu'à 5 anciennes feuilles : une par une. Au-delà : par dizaine (1960, 1950, 1945). */
export function bords(annees: number[], dessus: number): Bord[] {
  const avant = [...new Set(annees)].filter((a) => a < dessus).sort((a, b) => b - a)
  if (avant.length <= 5) return avant.map((a) => ({ nom: String(a), annees: [a] }))
  const dix = new Map<number, number[]>()
  for (const a of avant) { const d = Math.floor(a / 10) * 10; dix.set(d, [...(dix.get(d) ?? []), a]) }
  return [...dix].map(([d, l]) => ({ nom: String(Math.max(1945, d)), annees: l.reverse() }))
}

/** Ce qui reste vrai tant qu'une feuille plus récente ne dit pas le contraire. Jamais un chiffre : il appartient à son année. */
const DURABLE = ['Capitale', 'Pays', 'République', 'Fait partie de', 'Statut', 'Ville principale', 'Rouler à', 'Nom d’aujourd’hui', 'Alphabet']
export function completee(pile: FicheTrouvee[]): FicheAnnee {
  const f = pile[0].fiche, reste = pile.slice(1).map((x) => x.fiche)
  if (!reste.length) return f
  const infos = [...f.infos], liens = { ...f.liens }
  for (const k of [...DURABLE].reverse()) {
    if (infos.some(([a]) => a === k)) continue
    const x = reste.find((r) => r.infos.some(([a]) => a === k)), v = x?.infos.find(([a]) => a === k)?.[1]
    if (x && v) { infos.unshift([k, [[pile[0].lot.du, v[v.length - 1][1]]]]); if (x.liens?.[k]) liens[k] ??= x.liens[k] }
  }
  return { ...f, infos, liens, plaque: f.plaque ?? reste.find((r) => r.plaque)?.plaque, themes: f.themes ?? reste.find((r) => r.themes)?.themes }
}
