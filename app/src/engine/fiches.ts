// Fiches simples (Guizmo, 30/12/2026) : une chose cliquée = sa propre fiche, qui ne parle que d'elle.
// Données : data/fiches/*.json (un pays, une année) et data/plaques/*.json.
import type { Selection } from '../types'
import france1945 from '../../../data/fiches/france_1945.json'
import espagne1945 from '../../../data/fiches/espagne_1945.json'
import portugal1945 from '../../../data/fiches/portugal_1945.json'
import belgique1945 from '../../../data/fiches/belgique_1945.json'
import luxembourg1945 from '../../../data/fiches/luxembourg_1945.json'
import suisse1945 from '../../../data/fiches/suisse_1945.json'
import monaco1945 from '../../../data/fiches/monaco_1945.json'
import andorre1945 from '../../../data/fiches/andorre_1945.json'
import paysBas1945 from '../../../data/fiches/pays_bas_1945.json'
import irlande1945 from '../../../data/fiches/irlande_1945.json'
import islande1945 from '../../../data/fiches/islande_1945.json'
import danemark1945 from '../../../data/fiches/danemark_1945.json'
import royaumeUni1945 from '../../../data/fiches/royaume_uni_1945.json'
import italie1945 from '../../../data/fiches/italie_1945.json'
import pologne1945 from '../../../data/fiches/pologne_1945.json'
import allemagne1945 from '../../../data/fiches/allemagne_1945.json'
import autriche1945 from '../../../data/fiches/autriche_1945.json'
import liechtenstein1945 from '../../../data/fiches/liechtenstein_1945.json'
import urss1945 from '../../../data/fiches/urss_1945.json'
import plaquesFr from '../../../data/plaques/france_1928-1950.json'
import plaquesEs from '../../../data/plaques/espagne_1934-1971.json'
import plaquesPt from '../../../data/plaques/portugal_1937-1962.json'
import plaquesCh from '../../../data/plaques/suisse_depuis_1933.json'
import plaquesMc from '../../../data/plaques/monaco_1928-1951.json'
import plaquesNl from '../../../data/plaques/pays-bas_1906-1951.json'
import plaquesIe from '../../../data/plaques/irlande_1945.json'
import plaquesDk from '../../../data/plaques/danemark_1930-1950.json'
import plaquesIs from '../../../data/plaques/islande_1937.json'
import plaquesGb from '../../../data/plaques/royaume-uni_1904.json'
import plaquesIt from '../../../data/plaques/italie_1933.json'
import plaquesDe from '../../../data/plaques/allemagne_1945_reich.json'
import plaquesAt from '../../../data/plaques/autriche_1945_reich.json'
import plaquesLi from '../../../data/plaques/liechtenstein_1945.json'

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
const LOTS = [france1945, espagne1945, portugal1945, belgique1945, luxembourg1945, suisse1945, monaco1945, andorre1945, paysBas1945, irlande1945, islande1945, danemark1945, royaumeUni1945, italie1945, pologne1945, allemagne1945, autriche1945, liechtenstein1945, urss1945] as unknown as Lot[]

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
/** Une fiche par son nom court : dans le même pays d'abord, sinon chez un voisin (« Voir aussi ») */
const PAYS: Record<string, string> = { fr: 'France', es: 'Espagne', pt: 'Portugal', be: 'Belgique', lu: 'Luxembourg', ch: 'Suisse', mc: 'Monaco', ad: 'Andorre', nl: 'Pays-Bas', ie: 'Irlande', is: 'Islande', dk: 'Danemark', gb: 'Royaume-Uni', it: 'Italie', pl: 'Pologne', de: 'Allemagne', at: 'Autriche', li: 'Liechtenstein', su: 'URSS' }
export const ficheParId = (id: string, date: string, lot: Lot): FicheAnnee | undefined => {
  if (lot.fiches[id]) return lot.fiches[id]
  const autre = lotDu(date).find((l) => l.fiches[id]), f = autre?.fiches[id]
  return f && f.type === 'Thème' ? { ...f, nom: `${f.nom} (${PAYS[autre!.pays] ?? autre!.pays})` } : f
}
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
  .filter(([, f]) => f.point && pendant(f, date))
  .map(([id, f]) => ({ id, nom: f.nom, type: f.type, point: f.point as [number, number], decalage: f.decalage })))

const PLAQUES = [plaquesFr, plaquesEs, plaquesPt, plaquesCh, plaquesMc, plaquesNl, plaquesIe, plaquesDk, plaquesIs, plaquesGb, plaquesIt, plaquesDe, plaquesAt, plaquesLi] as unknown as { du: string; au: string; codes: Record<string, string[]> }[]
/** Dates où une plaque change (pour savoir quand redessiner la carte) */
export const DATES_PLAQUES = PLAQUES.flatMap((p) => [p.du, p.au])
/** Lettres de plaque d'un département, d'une province, ou de sa ville principale, à cette date (rien si la plaque ne le dit pas, ou si on ne sait pas) */
export const lettresPlaque = (entiteId: string, date: string): string[] =>
  PLAQUES.find((p) => p.du <= date && date < p.au && p.codes[entiteId])?.codes[entiteId] ?? []
