// Fiches simples (Guizmo, 30/12/2026) : une chose cliquée = sa propre fiche, qui ne parle que d'elle.
// Données : data/fiches/*.json (un pays, une année) et data/plaques/*.json.
import type { Selection } from '../types'
import france1945 from '../../../data/fiches/france_1945.json'
import plaquesFr from '../../../data/plaques/france_1928-1950.json'

type Date1 = [string, string][] // [à partir de cette date, texte]
export interface Etape { date: string; quand: string; titre: string; texte: string; cadre?: number[]; ligne?: number[][]; lieux: { nom: string; point: number[] }[]; sources: string[] }
export interface LignePlaque { titre: string; avant: string; lettres: string; apres: string; note: string; fond: string }
export interface FicheAnnee {
  type: string; nom: string; entite_id?: string; paire?: string[]; point?: number[]
  date?: string; date_texte?: string; decalage?: number[]
  phrase: Date1; infos: [string, Date1][]
  liens?: Record<string, string[]> // fiches à ouvrir depuis une info : { Départements: ['dep-ain', …] }
  plaque?: { avant: string; lettres: string; apres: string; note: string }
  comparer?: { bouton: string; type: 'barres' | 'plaques'; titre: string; unite?: string; lignes: unknown[] }
  themes?: string[]; voir: string[]; inconnu: string[]; sources: string[]; recit?: Etape[]
}
export interface SourceFiche { titre: string; url: string; relu?: boolean }
interface Lot { du: string; au: string; fiches: Record<string, FicheAnnee>; sources: Record<string, SourceFiche> }
const LOTS = [france1945 as unknown as Lot]

const lotDu = (date: string) => LOTS.filter((l) => l.du <= date && date <= l.au)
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
      if (s.kind === 'limite' && fiche.paire && s.ids.length === 2 && fiche.paire.every((p) => s.ids.includes(p))) return { id, fiche, lot }
    }
  }
  return null
}
/** Ce qu'il faut sélectionner sur la carte quand on suit un lien « Voir aussi » */
export const selectionDe = ({ id, fiche }: { id: string; fiche: FicheAnnee }): Selection =>
  fiche.entite_id ? { kind: 'entite', id: fiche.entite_id } : fiche.paire ? { kind: 'limite', ids: fiche.paire } : { kind: 'fiche', id }

export interface PointFiche { id: string; nom: string; type: string; point: [number, number]; decalage?: number[] }
/** Les faits du mois affiché, et les lieux qui n'ont pas encore de fiche dans les villes de l'Atlas */
export const pointsDuJour = (date: string): PointFiche[] => lotDu(date).flatMap((l) => Object.entries(l.fiches)
  .filter(([, f]) => f.point && (!f.date || f.date.slice(0, 7) === date.slice(0, 7)))
  .map(([id, f]) => ({ id, nom: f.nom, type: f.type, point: f.point as [number, number], decalage: f.decalage })))

const CODES = plaquesFr.codes as Record<string, string[]>
/** Lettres de plaque d'un département à cette date (rien si la plaque ne le dit pas, ou si on ne sait pas) */
export const lettresPlaque = (entiteId: string, date: string): string[] =>
  plaquesFr.du <= date && date < plaquesFr.au ? CODES[entiteId] ?? [] : []
