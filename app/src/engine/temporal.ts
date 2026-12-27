// Moteur temporel — la règle verrouillée dans le récap technique (§8) :
//   un état est actif à la date D si  valid_from <= D  ET  (valid_to vide OU D < valid_to)
// valid_to est EXCLUSIF : le jour de bascule appartient déjà au nouvel état.
// Un valid_to vide veut dire « toujours ouvert » : aucun document n'a encore fermé cet état.
import type { DateFloue, Entite, Etat, Evenement } from '../types'

/** "1918" → "1918-01-01", "1945-01" → "1945-01-01", "1945-01-15" inchangé. Vide → null. */
export function normaliser(d: DateFloue | string | undefined): string | null {
  const s = typeof d === 'string' ? d : d?.date
  if (!s) return null
  if (/^\d{4}$/.test(s)) return `${s}-01-01`
  if (/^\d{4}-\d{2}$/.test(s)) return `${s}-01`
  return s
}

// Le point initial du Snapshot 0 (1er janvier 1945, 0 h) reste toujours consultable : un changement daté seulement
// au mois ou à l'année (« 1945-01 », « 1945 ») est affiché à partir du 2 janvier, jamais à sa place (QS1945-05).
const POINT_INITIAL = '1945-01-01'
function borne(d: DateFloue | string | undefined): string | null {
  const n = normaliser(d)
  if (n !== POINT_INITIAL) return n
  const brut = typeof d === 'string' ? d : d?.date ?? ''
  const imprecis = brut.length < 10 || (typeof d !== 'string' && !!d?.precision && d.precision !== 'exacte')
  return imprecis ? ajouterJours(POINT_INITIAL, 1) : n
}

export function etatEstActif(etat: Etat, date: string): boolean {
  const debut = borne(etat.valid_from)
  const fin = borne(etat.valid_to)
  return (debut === null || debut <= date) && (fin === null || date < fin)
}

/** L'état valable à cette date (ou null si l'entité n'existe pas encore / plus). */
export function etatActif(entite: Entite, date: string): Etat | null {
  const actifs = entite.etats.filter((e) => etatEstActif(e, date))
  if (actifs.length > 1) console.warn(`[Atlas] ${entite.entite_id} : ${actifs.length} états actifs le ${date} (chevauchement)`)
  return actifs[0] ?? null
}

/** Le tracé de l'état est-il documenté à cette date ? (règle C du 25/12/2026, série S)
 *  Hors de ses fenêtres d'affichage, ou après geometrie_valid_to, le contour est masqué mais la fiche reste. */
export function traceVisible(etat: Etat, date: string): boolean {
  const fin = normaliser(etat.geometrie_valid_to)
  if (fin && date >= fin) return false
  const f = etat.affichage_trace?.fenetres
  if (f && !f.some((w) => { const du = normaliser(w.du), au = normaliser(w.au); return (!du || du <= date) && (!au || date < au) })) return false
  return true
}

export type StatutTrace = 'documente' | 'presume' | 'a_redessiner' | 'position_ancienne'
const LIBELLES_TRACE: Record<StatutTrace, string> = {
  documente: 'tracé documenté à cette date',
  presume: 'aucun changement de frontière connu depuis : tracé repris',
  a_redessiner: 'la frontière a changé, nouveau tracé pas encore dessiné : tracé ancien montré',
  position_ancienne: 'dernière position connue de la ligne de front',
}
export const libelleTrace = (s: StatutTrace) => LIBELLES_TRACE[s]

/** Le tracé à montrer à cette date — règle de Guizmo du 26/12/2026 : le squelette ne perd jamais une frontière.
 *  Sans preuve de changement, la frontière n'a pas changé : on reprend le dernier tracé connu de l'entité.
 *  Une frontière qui a changé (trace_inchange: false) sans nouveau tracé garde l'ancien, marqué « à redessiner ».
 *  Une ligne de front garde sa dernière position connue jusqu'à la fin du front (fin de l'état). */
export function traceDuJour(entite: Entite, date: string): { etat: Etat; statut: StatutTrace; depuis: string | null } | null {
  const actif = etatActif(entite, date)
  if (!actif) return null
  const aTrace = (s: Etat) => !!(s.geometrie || s.geometrie_ref)
  if (aTrace(actif) && traceVisible(actif, date)) {
    const v = actif.variantes_trace?.find((x) => x.du <= date && date < x.au)
    return { etat: v ? { ...actif, geometrie: undefined, geometrie_ref: v.geometrie_ref } : actif, statut: 'documente', depuis: null }
  }
  const debut = (s: Etat) => borne(s.valid_from) ?? ''
  const avant = entite.etats.filter((s) => debut(s) <= debut(actif)).sort((a, b) => debut(a).localeCompare(debut(b)))
  const source = aTrace(actif) ? actif : [...avant].reverse().find((s) => s !== actif && aTrace(s))
  if (!source) return null
  const change = avant.some((s) => debut(s) > debut(source) && s.trace_inchange === false)
  const statut: StatutTrace = entite.type_entite === 'ligne_front' ? 'position_ancienne' : change ? 'a_redessiner' : 'presume'
  const fen = source.affichage_trace?.fenetres
  // dernier jour couvert par la source du tracé (les fins sont exclusives)
  const fin = fen?.length ? normaliser(fen[fen.length - 1].au) : normaliser(source.geometrie_valid_to)
  return { etat: source, statut, depuis: fin && fin <= date ? ajouterJours(fin, -1) : null }
}

export type PhaseEvenement = 'futur' | 'en_cours' | 'passe'

/** Un événement est « en cours » entre date_precise et date_fin (ou le jour même), « passé » ensuite. */
export function phaseEvenement(ev: Evenement, date: string): PhaseEvenement {
  const debut = normaliser(ev.date_precise)!
  const fin = normaliser(ev.date_fin) ?? debut
  if (date < debut) return 'futur'
  if (date <= fin) return 'en_cours'
  return 'passe'
}

// --- utilitaires de dates (tout en UTC, format AAAA-MM-JJ) ---
export function ajouterJours(date: string, n: number): string {
  const d = new Date(`${date}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}
export function ecartJours(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000)
}
export function dateLongue(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })
}
export function dateCourte(d: DateFloue | string): string {
  const s = typeof d === 'string' ? d : d.date
  if (!s) return typeof d !== 'string' && d.precision === 'inconnue' ? 'fin non encore documentée' : 'en cours'
  if (/^\d{4}$/.test(s)) return s
  if (/^\d{4}-\d{2}$/.test(s)) return new Date(`${s}-01T00:00:00Z`).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' })
  return new Date(`${s}T00:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}
