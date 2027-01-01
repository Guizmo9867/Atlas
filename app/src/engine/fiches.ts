// Fiches simples (Guizmo, 30/12/2026) : une chose cliquée = sa propre fiche, qui ne parle que d'elle.
// Données : data/fiches/*.json (un pays, une année) et data/plaques/*.json.
import type { Selection } from '../types'

type Date1 = [string, string][] // [à partir de cette date, texte]
export interface Etape { date: string; quand: string; titre: string; texte: string; cadre?: number[]; ligne?: number[][]; lieux: { nom: string; point: number[] }[]; sources: string[] }
export interface LignePlaque { titre: string; avant: string; lettres: string; apres: string; note: string; fond: string }
export interface FicheAnnee {
  type: string; nom: string; entite_id?: string; paire?: string[]; point?: number[]
  date?: string; fin?: string; date_texte?: string; decalage?: number[]
  phrase: Date1; infos: [string, Date1][]
  liens?: Record<string, string[]> // fiches à ouvrir depuis une info : { Départements: ['dep-ain', …] }
  plaque?: { avant: string; lettres: string; apres: string; note: string; fond?: string }
  comparer?: { bouton: string; type: 'barres' | 'plaques'; titre: string; unite?: string; lignes: unknown[] }
  themes?: string[]; voir: string[]; inconnu: string[]; sources: string[]; recit?: Etape[]
}
export interface SourceFiche { titre: string; url: string; relu?: boolean }
interface Lot { pays: string; du: string; au: string; fiches: Record<string, FicheAnnee>; sources: Record<string, SourceFiche> }
/** Tous les fichiers de data/fiches et data/plaques sont lus tout seuls : ajouter un pays ou une année ne touche plus au code (31/12/2026).
 *  Ordre : quand deux pays décrivent la même frontière, la fiche du premier de cette liste s'ouvre ; un pays absent de la liste vient après. */
const ORDRE = 'fr es pt be lu ch mc ad nl ie is dk gb it pl de at li su'.split(' ')
const rang = (p: string) => (ORDRE.indexOf(p) + 1 || 99)
const LOTS = Object.values(import.meta.glob('../../../data/fiches/*_[0-9][0-9][0-9][0-9].json', { eager: true, import: 'default' }) as Record<string, Lot>).sort((a, b) => rang(a.pays) - rang(b.pays) || (a.pays === b.pays ? (a.du < b.du ? 1 : -1) : a.pays < b.pays ? -1 : 1))

/** Les fichiers utiles à cette date : ceux de l'année, puis les années d'avant. Une fiche ne disparaît jamais au 1er janvier :
 *  sans nouvelle fiche, on garde la dernière écrite, et l'écran dit de quand elle date (Guizmo, 01/01/2027). */
const lotDu = (date: string) => LOTS.filter((l) => l.du <= date)
/** La fiche vient d'une année passée : on l'écrit à la place de la date */
export const ancienne = (lot: Lot, date: string) => (date > lot.au ? `Dernier état connu : fin ${lot.au.slice(0, 4)}` : '')
/** Le texte valable à cette date */
export const texteDuJour = (v: Date1, date: string) => { let r = ''; for (const [d, t] of v) if (d <= date) r = t; return r }

export interface FicheTrouvee { id: string; fiche: FicheAnnee; lot: Lot }
/** La fiche simple de ce qui est cliqué, si elle est écrite pour cette date */
export function ficheDe(s: Selection, date: string): FicheTrouvee | null {
  if (!s) return null
  for (const lot of lotDu(date)) {
    if (s.kind === 'fiche') { const fiche = lot.fiches[s.id]; if (fiche) return { id: s.id, fiche, lot }; continue }
    for (const [id, fiche] of Object.entries(lot.fiches)) {
      if (s.kind === 'entite' && fiche.entite_id === s.id) return { id, fiche, lot }
      if (s.kind === 'limite' && fiche.paire && s.ids.length === fiche.paire.length && fiche.paire.every((p) => s.ids.includes(p))) return { id, fiche, lot }
    }
  }
  return null
}
/** Une fiche par son nom court : dans le même pays d'abord, sinon chez un voisin (« Voir aussi ») */
const nomPays = (l: Lot) => l.fiches[l.pays]?.nom ?? l.pays
export const ficheParId = (id: string, date: string, lot: Lot): FicheAnnee | undefined => {
  const pareil = lotDu(date).find((l) => l.pays === lot.pays && l.fiches[id]) // la feuille la plus récente du même pays
  if (pareil) return pareil.fiches[id]
  const autre = lotDu(date).find((l) => l.fiches[id]), f = autre?.fiches[id]
  return f && f.type === 'Thème' ? { ...f, nom: `${f.nom} (${nomPays(autre!)})` } : f
}
/** La même chose, dans toutes les années écrites jusqu'à cette date (voir pile.ts) */
export const toutesFeuilles = (t: FicheTrouvee, date: string): FicheTrouvee[] => lotDu(date).flatMap((lot) => {
  if (lot.pays === t.lot.pays && lot.fiches[t.id]) return [{ id: t.id, fiche: lot.fiches[t.id], lot }]
  const x = t.fiche.entite_id ? Object.entries(lot.fiches).find(([, f]) => f.entite_id === t.fiche.entite_id) : undefined
  return x ? [{ id: x[0], fiche: x[1], lot }] : []
})
/** Ce qu'il faut sélectionner sur la carte quand on suit un lien « Voir aussi » */
export const selectionDe = ({ id, fiche }: { id: string; fiche: FicheAnnee }): Selection =>
  fiche.entite_id ? { kind: 'entite', id: fiche.entite_id } : fiche.paire ? { kind: 'limite', ids: fiche.paire } : { kind: 'fiche', id }

export interface PointFiche { id: string; nom: string; type: string; point: [number, number]; decalage?: number[] }
/** Un fait apparaît le jour où il commence, et s'efface à sa fin (au moins 14 jours à l'écran, sinon on le rate). Guizmo, 31/12/2026 */
const plusJours = (d: string, n: number) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10)
export const pendant = (f: FicheAnnee, date: string) => {
  if (!f.date) return f.type !== 'Fait' // un fait sans date connue n'est pas posé sur la carte : on l'ouvre depuis les autres fiches
  const mini = plusJours(f.date, 14)
  return f.date <= date && date <= (f.fin && f.fin > mini ? f.fin : mini)
}
/** Les faits en cours à cette date, et les lieux qui n'ont pas encore de fiche dans les villes de l'Atlas */
export const pointsDuJour = (date: string): PointFiche[] => lotDu(date).flatMap((l) => Object.entries(l.fiches)
  .filter(([id, f]) => f.point && pendant(f, date) && lotDu(date).find((x) => x.fiches[id]) === l)
  .map(([id, f]) => ({ id, nom: f.nom, type: f.type, point: f.point as [number, number], decalage: f.decalage })))

const PLAQUES = Object.values(import.meta.glob('../../../data/plaques/*.json', { eager: true, import: 'default' }) as Record<string, { du: string; au: string; codes: Record<string, string[]> }>)
/** Dates où une plaque change (pour savoir quand redessiner la carte) */
export const DATES_PLAQUES = PLAQUES.flatMap((p) => [p.du, p.au])
/** Lettres de plaque d'un département, d'une province, ou de sa ville principale, à cette date (rien si la plaque ne le dit pas, ou si on ne sait pas) */
export const lettresPlaque = (entiteId: string, date: string): string[] =>
  PLAQUES.find((p) => p.du <= date && date < p.au && p.codes[entiteId])?.codes[entiteId] ?? []
