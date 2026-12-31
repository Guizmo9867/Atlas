import drapeaux from '../../../data/drapeaux/drapeaux.json'
import { DATES_PLAQUES } from './fiches'
import { FIN_WW2 } from './features'
import type { Entite, Evenement } from '../types'

/**
 * Jours où la carte peut changer : toutes les dates écrites dans les données (états, tracés, drapeaux, plaques), et leur lendemain
 * (une fin peut être incluse ou exclue). Entre deux de ces jours, la carte est identique : inutile de la recalculer.
 */
export function bornesDe(entites: Entite[], evenements: Evenement[]): string[] {
  const s = new Set<string>()
  const lendemain = (d: string) => { const t = Date.parse(`${d}T00:00:00Z`); return Number.isNaN(t) ? d : new Date(t + 864e5).toISOString().slice(0, 10) }
  const texte = JSON.stringify(entites.map((e) => e.etats.map((x) => [x.valid_from, x.valid_to, x.affichage_trace, x.geometrie_valid_to, x.variantes_trace]))) + JSON.stringify(evenements.map((e) => [e.date_precise, e.date_fin])) + JSON.stringify(drapeaux) + DATES_PLAQUES.join(' ') + FIN_WW2
  for (const [m] of texte.matchAll(/\d{4}(-\d{2}){0,2}/g)) { const d = m.length === 4 ? `${m}-01-01` : m.length === 7 ? `${m}-01` : m; s.add(d); s.add(lendemain(d)) }
  // dates connues au mois ou à l'année près : le début de chaque mois compte aussi
  for (let a = 1945; a <= 2030; a++) for (let k = 1; k <= 12; k++) s.add(`${a}-${String(k).padStart(2, '0')}-01`)
  return [...s].sort()
}
/** Le dernier de ces jours, avant la date ou ce jour-là */
export function jourPivot(bornes: string[], date: string): string {
  let a = 0, b = bornes.length
  while (a < b) { const m = (a + b) >> 1; if (bornes[m] <= date) a = m + 1; else b = m }
  return a ? bornes[a - 1] : date
}
