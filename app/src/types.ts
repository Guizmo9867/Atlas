// Types calqués sur les gabarits (gabarits/*.json à la racine du dépôt).
import type { Geometry } from 'geojson'

export type Precision = 'exacte' | 'mois' | 'annee' | 'inconnue' | 'en_cours'
export interface DateFloue { date: string; precision: Precision }
export interface RefSource { source_id: string; locator?: string; usage?: string }

export interface Etat {
  etat_id: string
  valid_from: DateFloue
  valid_to: DateFloue
  statut: string
  // Valeurs simples, sauf souverainete_revendiquee_par (liste d'acteurs)
  proprietes: Record<string, string> & { souverainete_revendiquee_par?: string[]; roles?: string[] }
  geometrie?: Geometry
  geometrie_ref?: string
  zone_incertitude?: Geometry
  sources: RefSource[]
  /** Série S : le tracé de cet état n'est affiché qu'à l'intérieur de ces fenêtres (fin exclusive). Absent = toute la durée de l'état. */
  affichage_trace?: { lot: string; fenetres: { du: string; au?: string }[]; nature?: string }
  /** Série S : le tracé repris (frontière prouvée inchangée) cesse d'être affiché à cette date (exclusive). */
  geometrie_valid_to?: DateFloue
  /** Série S : true = frontière prouvée inchangée à ce changement d'état, false = elle a changé, null = pas su */
  trace_inchange?: boolean | null
  /** Série T : tracés de remplacement à l'intérieur de l'état (fin exclusive), sans créer d'état. Ex. zone soviétique moins Szczecin. */
  variantes_trace?: { du: string; au: string; geometrie_ref: string; motif?: string }[]
}

export interface Relation { type: string; cible_type: 'entite' | 'evenement'; cible_id: string; note?: string }

export interface Entite {
  entite_id: string
  type_entite: string
  nom: string
  nom_court?: string
  aliases?: string[] // autres noms pour la recherche (Dover → Douvres)
  etats: Etat[]
  relations: Relation[]
}

export interface Evenement {
  id: string
  titre: string
  annee: number
  date_precise: string
  date_fin: string
  pays: string[]
  lieu: string
  geographie: { type: string; geometrie?: Geometry; geometrie_ref?: string }
  categories: string[]
  niveau_importance: string
  profondeur_affichage: 'atlas' | 'regional' | 'archive'
  resume: string
  contexte: string
  deroulement: string
  consequences: Record<string, string>
  relations: Relation[]
  certitude_evenement: string
  etat_sources: string
  notes_incertitude: string
  sources: RefSource[]
  temoignage_personnel: string
}

export interface SourceRegistre {
  source_id: string
  niveau: 'A' | 'B' | 'C'
  type_source: string
  titre: string
  institution: string
  url: string
  locator: string
  notes: string
}

export type ModeLecture = 'souverainete' | 'controle' | 'alignement'

export type Selection =
  | { kind: 'entite'; id: string }
  | { kind: 'evenement'; id: string }
  /** Une frontière entre deux territoires (ou plus) : le bord commun de leurs tracés */
  | { kind: 'limite'; ids: string[] }
  /** Une chose qui n'existe que dans les fiches : un fait, un thème, un poste de passage… (data/fiches/) */
  | { kind: 'fiche'; id: string }
  /** Une voie ferrée ou une gare : années de début et de fin */
  | { kind: 'rail'; quoi: 'voie' | 'gare'; du: number; au: number }
  | null
