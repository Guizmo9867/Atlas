// Lecture de l'année 1945 (Guizmo, 31/12/2026) : moments forts et grands flux. Données : data/lecture/1945.json
import brut from '../../../data/lecture/1945.json'

export type Niveau = 'prouve' | 'estime' | 'imagine'
export type Moyen = 'pied' | 'train' | 'camion' | 'bateau' | 'avion'
export type Camp = 'su' | 'us' | 'yu' | ''
/** Un dessin de la scène d'un moment (imaginé). Un seul point = immobile ; sinon il avance jusqu'au bout du trajet et y reste. */
export interface Acteur { m: Moyen | 'char' | 'soldat' | 'sousmarin' | 'paquebot' | 'navire' | 'pont' | 'fleche' | 'trait'; camp: Camp; w: number[][]; n?: number; d?: number; boucle?: boolean; dx?: number; dy?: number }
export interface Moment {
  date: string; titre: string; texte: string[]; niveau: Niveau; sources: string[]
  lieux: { nom: string; point: number[] }[]
  /** Vue imposée [longitude, latitude, largeur] ; sinon la carte cadre tous les lieux, avec cette marge en degrés */
  cadre?: number[]; marge?: number
  /** Vue imposée [longitude, latitude, zoom] */
  centre?: number[]
  /** Deuxième vue, plus large, après quelques secondes */
  puis?: { apres: number; cadre: number[] }
  scene?: Acteur[]
  /** Photo libre de droits (domaine public, CC BY). Jamais de victime reconnaissable. */
  photo?: { src: string; alt: string; legende: string; credit: string; url: string }
  /** Mots écrits sur la carte */
  mots?: { t: string; point: number[]; c: string }[]
  /** Flux éclairés pendant ce moment (absent = tous) */
  flux?: string[]
  /** Moment grave : ni véhicules, ni compte à rebours pressé */
  grave?: boolean
}
export interface Trajet { nom: string; m: Moyen; i: number[][]; w: number[][]; bouts: [string, string] }
export interface Flux { id: string; c: string; nom: string; pourquoi?: string; texte: string; chiffre: string; sources: string[]; trajets: Trajet[] }
interface Annee { du: string; au: string; moments: Moment[]; flux: Flux[]; prises: { point: number[]; date: string; camp: Camp }[]; sources: Record<string, { titre: string; url?: string }> }

export const ANNEE = brut as unknown as Annee
export const MOMENTS = ANNEE.moments
export const JOUR0 = Date.parse('1945-01-01T00:00:00Z')
export const jourDe = (date: string) => Math.round((Date.parse(`${date}T00:00:00Z`) - JOUR0) / 864e5)
export const dateDe = (j: number) => new Date(JOUR0 + Math.floor(j) * 864e5).toISOString().slice(0, 10)
/** Force d'un trajet ce jour-là, de 0 à 1 (sert seulement au dessin) ; rien après 1945 */
export const force = (t: Trajet, j: number) => {
  if (j < 0 || j > 364) return 0
  const a = t.i
  if (j <= a[0][0]) return a[0][1]
  for (let k = 1; k < a.length; k++) if (j <= a[k][0]) { const [x, y] = a[k - 1], [z, v] = a[k]; return y + ((v - y) * (j - x)) / (z - x) }
  return a[a.length - 1][1]
}
export const NIVEAUX: Record<Niveau, string> = { prouve: 'Prouvé', estime: 'Estimé', imagine: 'Imaginé' }
