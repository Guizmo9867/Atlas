// Drapeaux datés (Guizmo, 29/12/2026) : un drapeau a des dates, comme une frontière. Données : data/drapeaux/drapeaux.json.
import donnees from '../../../data/drapeaux/drapeaux.json'

export interface PeriodeDrapeau {
  du: string
  au: string // exclu ; vide = toujours valable
  montre: 'drapeau' | 'case_grise'
  motif?: 'choix_atlas' | 'a_dessiner'
  dessin?: string
  format?: number[]
  description: string
  note?: string
  sources: { url: string; titre: string; niveau: string }[]
}
const PAR_ENTITE = new Map((donnees.drapeaux as unknown as { entite_id: string; periodes: PeriodeDrapeau[] }[]).map((d) => [d.entite_id, d.periodes]))

/** Le drapeau d'un territoire à une date. null = aucun drapeau à montrer (zone d'occupation, pas de drapeau national…). */
export const drapeauDuJour = (id: string, date: string): PeriodeDrapeau | null =>
  PAR_ENTITE.get(id)?.find((p) => p.du <= date && (!p.au || date < p.au)) ?? null

export const periodesDrapeau = (id: string): PeriodeDrapeau[] => PAR_ENTITE.get(id) ?? []

/** Largeur du drapeau quand sa hauteur vaut 1 */
export const allure = (p: PeriodeDrapeau) => { const [l, h] = p.format ?? [30, 20]; return l / h }

/** Image SVG du drapeau, ou la même case grise pour tous quand il n'est pas affiché */
export function svgDrapeau(p: PeriodeDrapeau): string {
  const [l, h] = p.format ?? [30, 20]
  const corps = p.montre === 'drapeau' && p.dessin ? p.dessin : `<rect width="${l}" height="${h}" fill="#cfc9bb"/>`
  return `<svg viewBox="0 0 ${l} ${h}" aria-hidden="true">${corps}</svg>`
}
