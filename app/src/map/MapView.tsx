import { useEffect, useMemo, useRef } from 'react'
import * as maplibregl from 'maplibre-gl'
import './worker'
import '../fond/detail'
import { CalqueVivant, type EtatVivant } from '../lecture/calqueVivant'
import type { Moment } from '../lecture/donnees'
import type { FeatureCollection, Polygon } from 'geojson'
import type { CouchesDuJour } from '../engine/features'
import { pointRepresentatif } from '../engine/features'
import type { Selection } from '../types'
import { LIBELLES } from '../theme/palettes'
import { allure, drapeauDuJour, svgDrapeau } from '../engine/drapeaux'
import { lettresPlaque, pointsDuJour, type Etape } from '../engine/fiches'
import urlRail from '../../../data/reseaux/rail_fr.geojson?url'
import urlGares from '../../../data/reseaux/gares_fr.geojson?url'
import { espaceLibre, largeurNom, largeurSousTitre, largeurVille, placerEtiquettes, type Obstacle, type Place } from './etiquettes'

export interface Calques {
  territoires: boolean
  frontieres: boolean
  fronts: boolean
  ponts: boolean
  evenements: boolean
  parcours: boolean
  villes: boolean
  decoupage: boolean
  /** Noms des mers, grands lacs et grands fleuves (Natural Earth) */
  eaux: boolean
  /** Faits du mois (points rouges) et lieux qui n'existent que dans les fiches */
  faits: boolean
  /** Voies ferrées et gares (France, 1945-1949) */
  rail: boolean
  /** Grands flux de l'année (gens, vivres) : petits véhicules, trajets estimés */
  flux: boolean
  /** Avancée des fronts jour par jour, janvier-mai 1945 (estimée) */
  frontEstime: boolean
  reperesModernes: boolean
}
/** Où emmener la carte : un cadre [longitude, latitude, largeur en degrés], ou ce qui est sélectionné */
export interface Vue { cadre?: number[]; selection?: Selection; point?: number[]
  /** Plusieurs lieux à montrer ensemble, avec une marge en degrés */
  points?: number[][]; marge?: number
  /** Vue imposée [longitude, latitude, zoom] */
  centre?: number[]
  /** Aucune fiche à droite : on centre sur tout l'écran */
  large?: boolean
  /** Déplacement plus doux (moments de la lecture) */
  lent?: boolean }
const ZOOM_RAIL = 6, ZOOM_GARES = 9

// Point de départ du nom pour les pays immenses (sinon le nom tombe en Sibérie ou dans une république fédérée).
// Un peu à l'est de Moscou, pour ne pas couvrir le nom de la ville.
const POINT_NOM: Record<string, [number, number]> = { 'territoire-su-urss': [44, 57.5] }

// Seuils de zoom des pastilles selon profondeur_affichage (gabarit événement)
export const ZOOM_MIN = { atlas: 0, regional: 5, archive: 6.5 } as const
const PROFONDEURS = ['atlas', 'regional', 'archive'] as const

// Villes : priorité d'affichage automatique selon le zoom (Ether, 30/09/2026) — A capitales, B grandes villes, C nœuds régionaux, D micro-histoire
export const ZOOM_VILLES = { A: 3.8, B: 5, C: 6.5, D: 7.5 } as const
const IMPORTANCES = ['A', 'B', 'C', 'D'] as const

// Découpage administratif (Guizmo, 15/10/2026) : même principe que les villes, des seuils de zoom FIXES, identiques pour tous les pays.
// Échelon 1 = premier niveau sous l'État (régions…), échelon 2 = le niveau en dessous (départements…). Le terme local reste dans la fiche.
export const ZOOM_SUBDIVISIONS = { 1: 5, 2: 6.5 } as const
const TAILLE_MAX_SUBDIVISIONS = { 1: 15, 2: 13 } as const
const ECHELONS = [1, 2] as const

const ETAGES = [0, 1, 2]
const couche = (base: string, d: number) => (d === 0 ? base : `${base}-${d}`)
const VIDE: FeatureCollection = { type: 'FeatureCollection', features: [] }
const GROUPES: Record<keyof Calques, string[]> = {
  territoires: [...ETAGES.flatMap((d) => [...(d > 0 ? [`territoires-masque-${d}`] : []), couche('territoires-fond', d), couche('territoires-hachures', d)]), 'territoires-lisere', 'territoires-contour', 'etats-halo', 'etats-contour', 'cote-gomme', 'cote-trait'],
  frontieres: ['frontieres'],
  fronts: ['fronts-bande', 'fronts-trait', 'fronts-clic'],
  ponts: ['ponts'],
  evenements: PROFONDEURS.map((p) => `pastilles-${p}`),
  parcours: PROFONDEURS.map((p) => `parcours-${p}`),
  villes: IMPORTANCES.map((i) => `villes-${i}`),
  decoupage: ECHELONS.flatMap((n) => [`subdivisions-zone-${n}`, `subdivisions-${n}`, `subdivisions-clic-${n}`]),
  faits: [], // éléments HTML (voir placerFaits)
  rail: ['rail-trait', 'rail-traverses', 'rail-clic', 'gares'],
  reperesModernes: ['osm'],
  eaux: [], // noms en HTML (voir nomsEaux)
  flux: [], frontEstime: [], // feuilles transparentes (voir lecture/calqueVivant.ts)
}
// Ordre = priorité au clic. Les traits (fronts, frontières, bords de zones) passent avant les aplats (demande de Guizmo, 25/12/2026).
const CLIQUABLES = [...IMPORTANCES.map((i) => `villes-${i}`), ...PROFONDEURS.map((p) => `pastilles-${p}`), ...PROFONDEURS.map((p) => `parcours-${p}`), 'ponts', 'gares', 'fronts-clic', 'frontieres', 'etats-clic', 'zones-clic', 'rail-clic', 'subdivisions-clic-1', 'subdivisions-clic-2', 'subdivisions-zone-2', 'subdivisions-zone-1', ...[...ETAGES].reverse().map((d) => couche('territoires-fond', d))]

interface Props {
  emprise: [number, number, number, number]
  couches: CouchesDuJour
  calques: Calques
  selection: Selection
  onSelect: (s: Selection) => void
  /** Clic sur un flux (trait ou véhicule) */
  onFlux?: (id: string, trajet: string) => void
  onZoom: (z: number) => void
  /** Date affichée (pour l'eau d'époque : mer d'Aral d'avant l'assèchement…) */
  date?: string
  /** Fond de carte choisi */
  fond?: string
  vue?: Vue | null
  /** Étape du récit en cours : route éclairée et lieux entourés */
  etape?: (Pick<Etape, 'ligne' | 'lieux'> & Pick<Moment, 'mots' | 'grave'>) | null
  /** Ce qui bouge par-dessus la carte (front estimé, flux) */
  vivant: EtatVivant
  /** Guizmo déplace ou zoome la carte lui-même */
  onBouge: () => void
}

export default function MapView({ emprise, couches, calques, selection, onSelect, onZoom, date, fond, vue, etape, vivant, onBouge, onFlux }: Props) {
  const conteneur = useRef<HTMLDivElement>(null)
  const dateRef = useRef(date)
  dateRef.current = date
  const fondRef = useRef(fond)
  fondRef.current = fond
  const carte = useRef<maplibregl.Map | null>(null)
  const calqueVivant = useRef<CalqueVivant | null>(null)
  const vivantRef = useRef(vivant); vivantRef.current = vivant
  const bougeRef = useRef(onBouge); bougeRef.current = onBouge
  const prete = useRef(false)
  const etiquettes = useRef<Etiquette[]>([])
  const faits = useRef<maplibregl.Marker[]>([])
  const reperes = useRef<maplibregl.Marker[]>([])
  const places = useRef<Place[]>([])
  const obstacles = useRef<Obstacle[]>([])
  const derniers = useRef({ couches, calques, selection, onSelect, onZoom })
  derniers.current = { couches, calques, selection, onSelect, onZoom }
  const fluxRef = useRef(onFlux); fluxRef.current = onFlux

  // --- création de la carte (une seule fois) ---
  useEffect(() => {
    const map = new maplibregl.Map({
      container: conteneur.current!,
      bounds: emprise,
      fitBoundsOptions: { padding: { top: 90, bottom: 90, left: 30, right: 30 } },
      minZoom: 2,
      maxZoom: 15.5,
      attributionControl: {
        compact: true,
        customAttribution: '<a href="https://www.openhistoricalmap.org/copyright" target="_blank">OpenHistoricalMap</a> (CC0) · Kartverket (CC BY 4.0) · GURS Slovénie (CC BY 4.0) · OCHA (CC BY-IGO) · Allemagne 1945-1949 : © <a href="https://www.bkg.bund.de" target="_blank">BKG</a> (2026) <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a>, <a href="https://sgx.geodatenzentrum.de/web_public/gdz/datenquellen/datenquellen_vg-hist.pdf" target="_blank">Datenquellen</a> · départements 1940 : V. Gay, TRF-GIS (CC BY 4.0) · fronts : <a href="https://dhc.westpoint.edu/atlases/" target="_blank">West Point</a> · <a href="https://github.com/Guizmo9867/Atlas" target="_blank">Atlas Eurasie</a> (CC BY 4.0) · <a href="https://github.com/Guizmo9867/Atlas/blob/main/docs/LICENCES_ET_ATTRIBUTIONS.md" target="_blank">tous les crédits</a>',
      },
      style: {
        version: 8,
        sources: {
          // Fond Natural Earth 1:10m : le MÊME trait de côte que celui qui découpe les territoires (sinon décalages au zoom)
          terres: { type: 'geojson', data: import.meta.env.BASE_URL + 'fond/terres_10m.geojson', attribution: 'Natural Earth' },
          lacs: { type: 'geojson', data: import.meta.env.BASE_URL + 'fond/lacs_10m.geojson' },
          fleuves: { type: 'geojson', data: import.meta.env.BASE_URL + 'fond/fleuves_10m.geojson' },
          // Eau d'époque (lacs disparus depuis) : affichée seulement entre ses dates du et au
          eauxHistoriques: { type: 'geojson', data: import.meta.env.BASE_URL + 'fond/eaux_historiques.geojson' },
          // Vue naturelle : végétation et relief, Natural Earth II (domaine public), sans rien d'humain ; tuiles faites par outils/fond/vue_naturelle.py
          naturel: { type: 'raster', tiles: [new URL(import.meta.env.BASE_URL + 'fond/naturel/', location.href).href + '{z}/{x}/{y}.webp'], tileSize: 512, maxzoom: 5, bounds: [-32, 14, 180, 84] },
          // Satellite simulé : champs, forêts, prés et villes de 1960 (HILDA+, CC BY 4.0) sur le relief ; tuiles faites par outils/fond/satellite_simule.py
          simule: { type: 'raster', tiles: [new URL(import.meta.env.BASE_URL + 'fond/satellite/', location.href).href + '{z}/{x}/{y}.webp'], tileSize: 512, maxzoom: 6, bounds: [-32, 14, 180, 84], attribution: '<a href="https://doi.org/10.1594/PANGAEA.921846" target="_blank">Champs et forêts : HILDA+</a> (CC BY 4.0)' },
          // En zoomant : parcelles, bosquets et villages imaginés, fabriqués dans le navigateur à partir de l'image ci-dessus
          detail: { type: 'raster', tiles: ['detail://{z}/{x}/{y}'], tileSize: 512, minzoom: 7, maxzoom: 11, bounds: [-32, 14, 180, 84] },
          // De près : vraies photos aériennes, chargées chez les instituts de cartographie (rien n'est copié dans le dépôt)
          photoCh: { type: 'raster', tiles: ['https://wms.geo.admin.ch/?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=ch.swisstopo.swissimage-product_1946&STYLES=&CRS=EPSG:3857&BBOX={bbox-epsg-3857}&WIDTH=512&HEIGHT=512&FORMAT=image/png&TRANSPARENT=true&TIME=1946'], tileSize: 512, minzoom: 9, maxzoom: 15, bounds: [5.9, 45.8, 10.55, 47.85], attribution: '© <a href="https://www.swisstopo.admin.ch" target="_blank">swisstopo</a> (photos 1946)' },
          photoEs: { type: 'raster', tiles: ['https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=AMS_1956-1957&STYLES=&CRS=EPSG:3857&BBOX={bbox-epsg-3857}&WIDTH=512&HEIGHT=512&FORMAT=image/png&TRANSPARENT=true'], tileSize: 512, minzoom: 9, maxzoom: 15, bounds: [-9.4, 35.9, 4.4, 43.85], attribution: 'AMS 1956-1957 CC BY 4.0 <a href="https://www.scne.es" target="_blank">scne.es</a>' },
          photoFr: { type: 'raster', tiles: ['https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS.1950-1965&STYLE=BDORTHOHISTORIQUE&TILEMATRIXSET=PM&TILEMATRIX={z}&TILECOL={x}&TILEROW={y}&FORMAT=image/png'], tileSize: 256, minzoom: 10, maxzoom: 17, bounds: [-5.2, 41.3, 9.6, 51.15], attribution: '<a href="https://www.ign.fr" target="_blank">IGN</a> (photos 1950-1965, Licence Ouverte 2.0)' },
          merDessus: { type: 'geojson', data: VIDE },
          osm: { type: 'raster', tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'], tileSize: 256, maxzoom: 19, attribution: '© OpenStreetMap contributors' },
          // tolerance 0 : pas de simplification des territoires par la carte. Sinon, de loin, de petits trous tout près d'une frontière
          // (enclaves allemandes du Vennbahn, Baarle) passent de l'autre côté du bord et le dessin « bave » : triangles foncés,
          // trait droit à travers la Belgique (signalé par Guizmo le 26/10/2026)
          territoires: { type: 'geojson', data: VIDE, promoteId: 'cle', tolerance: 0 },
          // Copie simplifiée des territoires, seulement pour les TRAITS (les aplats gardent le tracé complet)
          territoiresLignes: { type: 'geojson', data: VIDE },
          frontieres: { type: 'geojson', data: VIDE, promoteId: 'cle' },
          ponts: { type: 'geojson', data: VIDE },
          pastilles: { type: 'geojson', data: VIDE },
          parcours: { type: 'geojson', data: VIDE },
          villes: { type: 'geojson', data: VIDE, promoteId: 'cle' },
          subdivisions: { type: 'geojson', data: VIDE, promoteId: 'cle' },
          rail: { type: 'geojson', data: VIDE, attribution: '<a href="https://doi.org/10.5281/zenodo.19572031" target="_blank">Rail : Litvine, Séguy, Thévenin et al.</a> (CC BY 4.0)' },
          gares: { type: 'geojson', data: VIDE },
          recit: { type: 'geojson', data: VIDE },
        },
        layers: [
          { id: 'mer', type: 'background', paint: { 'background-color': '#c6d6dd' } },
          // Terres « sans données » : gris clair neutre, pour ne pas les confondre avec les pays neutres (ivoire)
          { id: 'terres', type: 'fill', source: 'terres', paint: { 'fill-color': '#e2e0d9' } },
          { id: 'naturel', type: 'raster', source: 'naturel', layout: { visibility: 'none' }, paint: { 'raster-fade-duration': 0 } },
          { id: 'simule', type: 'raster', source: 'simule', layout: { visibility: 'none' }, paint: { 'raster-fade-duration': 0 } },
          { id: 'detail', type: 'raster', source: 'detail', minzoom: 7, layout: { visibility: 'none' }, paint: { 'raster-fade-duration': 250, 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 7, 0, 7.4, 1] as unknown as number } },
          { id: 'mer-dessus', type: 'fill', source: 'merDessus', layout: { visibility: 'none' }, paint: { 'fill-color': '#c6d6dd', 'fill-antialias': false } },
          // la photo grise laisse passer un peu des couleurs simulées
          ...PHOTOS.map((id) => ({ id, type: 'raster' as const, source: id, minzoom: 10, layout: { visibility: 'none' as const }, paint: { 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 10, 0, 11, 0.82] as unknown as number, 'raster-contrast': 0.12, 'raster-brightness-min': 0.06 } })),
          { id: 'osm', type: 'raster', source: 'osm', layout: { visibility: 'none' }, paint: { 'raster-opacity': 0.55 } },
          // Un étage par profondeur (pays, puis zones « enfants », puis sous-zones) : un enfant masque d'abord
          // le fond ET les hachures de son parent (sinon les hachures du parent débordent sur une zone libérée).
          ...ETAGES.flatMap((d) => [
            ...(d > 0 ? [{ id: `territoires-masque-${d}`, type: 'fill' as const, source: 'territoires',
              filter: ['==', ['get', 'profondeur'], d] as maplibregl.FilterSpecification, paint: { 'fill-color': '#e2e0d9' } }] : []),
            { id: couche('territoires-fond', d), type: 'fill' as const, source: 'territoires',
              filter: (d < ETAGES.length - 1 ? ['==', ['get', 'profondeur'], d] : ['>=', ['get', 'profondeur'], d]) as maplibregl.FilterSpecification,
              paint: { 'fill-color': ['get', 'couleur'] as unknown as string, 'fill-opacity': ['case', ['==', ['get', 'trace'], 'a_redessiner'], 0.3, 0.62] as unknown as number } },
            { id: couche('territoires-hachures', d), type: 'fill' as const, source: 'territoires',
              filter: ['all', ['!=', ['get', 'hachure'], ''], d < ETAGES.length - 1 ? ['==', ['get', 'profondeur'], d] : ['>=', ['get', 'profondeur'], d]] as maplibregl.FilterSpecification,
              paint: { 'fill-pattern': ['get', 'hachure'] as unknown as string } },
          ]),
          { id: 'territoires-lisere', type: 'line', source: 'territoires', filter: ['!=', ['get', 'lisere'], ''],
            paint: { 'line-color': ['get', 'lisere'] as unknown as string, 'line-width': 3, 'line-opacity': 0.85 } },
          // Hiérarchie des traits (maquette du 26/10/2026, mise en place le 25/12/2026) : zone dans un pays (poche, occupation) = tirets moyens
          { id: 'territoires-contour', type: 'line', source: 'territoiresLignes', filter: ['>', ['get', 'profondeur'], 0],
            paint: { 'line-color': '#3d372f', 'line-width': ['interpolate', ['linear'], ['zoom'], 4, 0.8, 8, 1.4] as unknown as number, 'line-dasharray': [5, 3] } },
          // Découpage administratif : style discret (les frontières d'État et les fronts restent très marqués, par-dessus).
          // Zones transparentes : seulement pour cliquer et ouvrir la fiche (département de près, région un peu plus loin).
          ...ECHELONS.map((n) => ({ id: `subdivisions-zone-${n}`, type: 'fill' as const, source: 'subdivisions', minzoom: ZOOM_SUBDIVISIONS[n],
            filter: ['==', ['get', 'echelon'], n] as maplibregl.FilterSpecification, paint: { 'fill-color': '#000000', 'fill-opacity': 0 } })),
          // échelon 2 : trait fin en pointillé ; échelon 1 : trait gris moyen continu
          { id: 'subdivisions-2', type: 'line', source: 'subdivisions', minzoom: ZOOM_SUBDIVISIONS[2], filter: ['==', ['get', 'echelon'], 2],
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': '#7f786b', 'line-width': ['interpolate', ['linear'], ['zoom'], 6.5, 1.2, 9, 1.9] as unknown as number, 'line-dasharray': [0.1, 2.6] } },
          { id: 'subdivisions-1', type: 'line', source: 'subdivisions', minzoom: ZOOM_SUBDIVISIONS[1], filter: ['==', ['get', 'echelon'], 1],
            layout: { 'line-join': 'round' },
            paint: { 'line-color': '#6b5f4e', 'line-width': ['interpolate', ['linear'], ['zoom'], 5, 1.3, 9, 2.6] as unknown as number } },
          // Voies ferrées (France) : trait fin et traverses, sous les frontières
          { id: 'rail-trait', type: 'line', source: 'rail', minzoom: ZOOM_RAIL, layout: { 'line-join': 'round' },
            paint: { 'line-color': '#4b4f5a', 'line-opacity': ['interpolate', ['linear'], ['zoom'], 6, 0.45, 8, 0.85] as unknown as number, 'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.6, 9, 1.4, 12, 2] as unknown as number } },
          { id: 'rail-traverses', type: 'line', source: 'rail', minzoom: 8, paint: { 'line-color': '#4b4f5a', 'line-opacity': 0.8, 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 3.5, 12, 7] as unknown as number, 'line-dasharray': [0.25, 1.6] } },
          { id: 'rail-clic', type: 'line', source: 'rail', minzoom: 8, paint: { 'line-color': '#000000', 'line-opacity': 0, 'line-width': 9 } },
          // Limites des régions et des départements : zones invisibles et larges, seulement pour cliquer sur le trait (Guizmo, 30/12/2026)
          ...ECHELONS.map((n) => ({ id: `subdivisions-clic-${n}`, type: 'line' as const, source: 'subdivisions', minzoom: ZOOM_SUBDIVISIONS[n],
            filter: ['==', ['get', 'echelon'], n] as maplibregl.FilterSpecification, paint: { 'line-color': '#000000', 'line-opacity': 0, 'line-width': 10 } })),
          { id: 'gares', type: 'circle', source: 'gares', minzoom: ZOOM_GARES, paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 9, 2, 12, 4.5] as unknown as number, 'circle-color': '#fffdf8', 'circle-stroke-color': '#4b4f5a', 'circle-stroke-width': 1.4 } },
          // Frontière d'État = gros trait foncé + liseré blanc, au-dessus du découpage ; puis on « gomme » les côtes
          // (le même trait sur tout le littoral serait trop lourd) et on redessine un trait de côte fin
          { id: 'etats-halo', type: 'line', source: 'territoiresLignes', filter: ['==', ['get', 'profondeur'], 0], layout: { 'line-join': 'round' },
            paint: { 'line-color': '#ffffff', 'line-opacity': 0.75, 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 3, 6, 5, 9, 7] as unknown as number } },
          { id: 'etats-contour', type: 'line', source: 'territoiresLignes', filter: ['==', ['get', 'profondeur'], 0], layout: { 'line-join': 'round' },
            paint: { 'line-color': '#1f1b17', 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 1.2, 6, 2.2, 9, 3.2] as unknown as number } },
          { id: 'cote-gomme', type: 'line', source: 'terres', paint: { 'line-color': '#c6d6dd', 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 3.4, 6, 5.4, 9, 7.4] as unknown as number } },
          { id: 'cote-trait', type: 'line', source: 'terres', paint: { 'line-color': '#5b5448', 'line-width': 0.7 } },
          // Zones invisibles et larges, seulement pour pouvoir CLIQUER sur un trait (frontière d'État, bord d'une zone)
          { id: 'etats-clic', type: 'line', source: 'territoiresLignes', filter: ['==', ['get', 'profondeur'], 0],
            paint: { 'line-color': '#000000', 'line-opacity': 0, 'line-width': 12 } },
          { id: 'zones-clic', type: 'line', source: 'territoiresLignes', filter: ['>', ['get', 'profondeur'], 0],
            paint: { 'line-color': '#000000', 'line-opacity': 0, 'line-width': 10 } },
          // L'eau PAR-DESSUS les territoires : lacs et fleuves restent visibles quel que soit le calque
          { id: 'lacs', type: 'fill', source: 'lacs', paint: { 'fill-color': '#c6d6dd' } },
          { id: 'eaux-historiques', type: 'fill', source: 'eauxHistoriques', filter: ['==', ['get', 'du'], 'jamais'], paint: { 'fill-color': '#c6d6dd' } },
          { id: 'eaux-historiques-bord', type: 'line', source: 'eauxHistoriques', filter: ['==', ['get', 'du'], 'jamais'], paint: { 'line-color': '#9db8c4', 'line-width': 0.6 } },
          { id: 'fleuves-majeurs', type: 'line', source: 'fleuves', filter: ['<=', ['get', 'scalerank'], 6],
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': '#8fb3c4', 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 0.6, 8, 2.2, 10, 5, 12, 14] } },
          { id: 'fleuves-mineurs', type: 'line', source: 'fleuves', minzoom: 5, filter: ['>', ['get', 'scalerank'], 6],
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': '#8fb3c4', 'line-width': ['interpolate', ['linear'], ['zoom'], 5, 0.4, 9, 1.4] } },
          // Lignes de front : une bande semi-transparente + un trait fin (jamais une couleur politique)
          { id: 'fronts-bande', type: 'line', source: 'frontieres', filter: ['==', ['get', 'type'], 'ligne_front'],
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': '#8b2f2f', 'line-width': 12, 'line-opacity': ['case', ['==', ['get', 'trace'], 'position_ancienne'], 0.1, 0.28] as unknown as number, 'line-blur': 2 } },
          { id: 'fronts-trait', type: 'line', source: 'frontieres', filter: ['==', ['get', 'type'], 'ligne_front'],
            paint: { 'line-color': '#8b2f2f', 'line-width': 1.6, 'line-opacity': ['case', ['==', ['get', 'trace'], 'position_ancienne'], 0.45, 1] as unknown as number } },
          { id: 'fronts-clic', type: 'line', source: 'frontieres', filter: ['==', ['get', 'type'], 'ligne_front'],
            paint: { 'line-color': '#000000', 'line-opacity': 0, 'line-width': 16 } },
          { id: 'frontieres', type: 'line', source: 'frontieres', filter: ['!=', ['get', 'type'], 'ligne_front'],
            paint: { 'line-color': '#2a2622', 'line-width': 2.4 } },
          ...PROFONDEURS.map((p) => ({
            id: `parcours-${p}`, type: 'line' as const, source: 'parcours', minzoom: ZOOM_MIN[p],
            filter: ['==', ['get', 'profondeur'], p] as maplibregl.FilterSpecification,
            layout: { 'line-cap': 'round' as const, 'line-join': 'round' as const },
            paint: { 'line-color': ['get', 'couleur'] as unknown as string, 'line-width': 3.5, 'line-dasharray': [1.5, 1.2],
              'line-opacity': ['case', ['==', ['get', 'phase'], 'en_cours'], 0.95, 0.45] as unknown as number },
          })),
          ...IMPORTANCES.map((i) => ({
            id: `villes-${i}`, type: 'circle' as const, source: 'villes', minzoom: ZOOM_VILLES[i],
            filter: ['==', ['get', 'importance'], i] as maplibregl.FilterSpecification,
            paint: {
              'circle-radius': (i === 'A' ? 4.5 : i === 'B' ? 3.6 : 2.8) as number,
              // ville détruite ou évacuée au jour affiché : point gris (flux coupés)
              'circle-color': ['case', ['!=', ['get', 'situation'], ''], '#a59d90', ['!=', ['get', 'capitale'], ''], '#2a2622', '#fffdf8'] as unknown as string,
              'circle-stroke-color': ['case', ['!=', ['get', 'capitale'], ''], '#fffdf8', '#2a2622'] as unknown as string,
              'circle-stroke-width': (i === 'A' ? 2 : 1.4) as number,
            },
          })),
          // Récit : route éclairée
          { id: 'recit-bord', type: 'line', source: 'recit', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#1a202b', 'line-width': 8 } },
          { id: 'recit-trait', type: 'line', source: 'recit', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffc65c', 'line-width': 4.5 } },
          { id: 'selection-subdivision', type: 'line', source: 'subdivisions', filter: ['==', ['get', 'entite_id'], ''], layout: { 'line-join': 'round' },
            paint: { 'line-color': '#111', 'line-width': 2.4 } },
          { id: 'selection-ligne', type: 'line', source: 'territoiresLignes', filter: ['==', ['get', 'entite_id'], ''],
            paint: { 'line-color': '#111', 'line-width': 3 } },
          { id: 'ponts', type: 'circle', source: 'ponts',
            paint: { 'circle-radius': 6, 'circle-color': ['match', ['get', 'statut'], 'detruit', '#c0392b', '#ffffff'],
              'circle-stroke-color': '#222', 'circle-stroke-width': 2 } },
          ...PROFONDEURS.map((p) => ({
            id: `pastilles-${p}`, type: 'circle' as const, source: 'pastilles', minzoom: ZOOM_MIN[p],
            filter: ['==', ['get', 'profondeur'], p] as maplibregl.FilterSpecification,
            paint: {
              'circle-radius': ['case', ['==', ['get', 'phase'], 'en_cours'], 9, 6] as unknown as number,
              'circle-color': ['get', 'couleur'] as unknown as string,
              'circle-opacity': ['case', ['==', ['get', 'phase'], 'en_cours'], 1, 0.5] as unknown as number,
              'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2.5,
            },
          })),
          { id: 'selection-pastille', type: 'circle', source: 'pastilles', filter: ['==', ['get', 'id'], ''],
            paint: { 'circle-radius': 14, 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#111', 'circle-stroke-width': 2.5 } },
        ],
      },
    })
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
    // Motifs de hachures fabriqués à la demande : « hachure-rrggbb » → rayures diagonales de cette couleur
    map.setMissingStyleImageResolver((id) => {
      if (map.hasImage(id)) return
      if (id.startsWith('hachure-')) map.addImage(id, dessinerHachure(`#${id.slice(8)}`), { pixelRatio: 2 })
      else if (id.startsWith('croise-')) map.addImage(id, dessinerHachure(`#${id.slice(7)}`, true), { pixelRatio: 2 })
    })
    map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-right')

    const survol = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 12, className: 'survol' })
    // Ce qu'il y a sous la souris : un objet (ville, front…), une frontière entre deux territoires, ou un aplat.
    // Un bord d'État qui ne touche qu'un seul territoire est une côte : on l'ignore et on passe à la suite.
    const choisir = (point: maplibregl.PointLike) => {
      const trouves = map.queryRenderedFeatures(point, { layers: CLIQUABLES })
      trouves.sort((a, b) => CLIQUABLES.indexOf(a.layer.id) - CLIQUABLES.indexOf(b.layer.id))
      const voisins = [...new Set(trouves.filter((f) => f.layer.id === 'etats-clic').map((f) => String(f.properties.entite_id)))]
      const noms = new Map(trouves.map((f) => [String(f.properties.entite_id), String(f.properties.nom_court ?? f.properties.nom ?? '')]))
      for (const f of trouves) {
        if (f.layer.id === 'etats-clic') {
          if (voisins.length >= 2) return { selection: { kind: 'limite', ids: voisins } as Selection, titre: `Frontière : ${voisins.map((v) => noms.get(v)).join(' / ')}` }
          // un seul territoire : c'est une côte (on passe), sinon une limite dont le voisin n'est pas encore dessiné
          const p = map.project(map.unproject(point))
          const cote = map.queryRenderedFeatures([[p.x - 5, p.y - 5], [p.x + 5, p.y + 5]], { layers: ['cote-trait'] }).length > 0
          if (!cote) return { selection: { kind: 'limite', ids: voisins } as Selection, titre: `Frontière : ${noms.get(voisins[0])} / pays hors de l’Atlas` }
          continue
        }
        // limite entre deux régions, ou entre deux départements ; un seul côté dessiné (côte, voisin sans contour) : on passe à la suite
        if (f.layer.id.startsWith('subdivisions-clic')) {
          const cotes = [...new Set(trouves.filter((x) => x.layer.id === f.layer.id).map((x) => String(x.properties.entite_id)))]
          if (cotes.length < 2) continue
          return { selection: { kind: 'limite', ids: cotes } as Selection, titre: `Limite : ${cotes.map((v) => noms.get(v)).join(' / ')}` }
        }
        if (f.layer.id === 'gares' || f.layer.id === 'rail-clic') { const quoi = f.layer.id === 'gares' ? 'gare' : 'voie'; return { selection: { kind: 'rail', quoi, du: Number(f.properties.du), au: Number(f.properties.au) } as Selection, titre: quoi === 'gare' ? 'Gare' : 'Voie ferrée' } }
        if (f.properties.id) return { selection: { kind: 'evenement', id: String(f.properties.id) } as Selection, titre: String(f.properties.titre ?? '') }
        const aplat = f.layer.id.startsWith('territoires-fond') || f.layer.id.startsWith('subdivisions-zone')
        const titre = f.layer.id === 'fronts-clic' ? `Ligne de front : ${f.properties.nom}` : f.layer.id === 'zones-clic' ? `Limite de zone : ${f.properties.nom_court ?? f.properties.nom}` : aplat ? '' : String(f.properties.nom ?? '')
        return { selection: { kind: 'entite', id: String(f.properties.entite_id) } as Selection, titre }
      }
      return null
    }
    map.on('mousemove', (e) => {
      const x = calqueVivant.current?.trouver(e.point.x, e.point.y), c = x ? { selection: null, titre: '' } : choisir(e.point) // pas d'étiquette sur un flux : on clique pour le lire (Guizmo, 01/01/2027)
      map.getCanvas().style.cursor = c ? 'pointer' : ''
      if (c?.titre) survol.setLngLat(e.lngLat).setText(c.titre).addTo(map)
      else survol.remove()
    })
    map.on('click', (e) => {
      const x = calqueVivant.current?.trouver(e.point.x, e.point.y, matchMedia('(pointer: coarse)').matches ? 20 : 11)
      if (x && fluxRef.current) { survol.remove(); fluxRef.current(x.flux.id, x.trajet.nom); return }
      const c = choisir(e.point)
      derniers.current.onSelect(c ? c.selection : null)
    })
    const majZoom = () => {
      derniers.current.onZoom(map.getZoom())
      map.getContainer().classList.toggle('zoom-continent', map.getZoom() < ZOOM_VILLES.A)
      // à petite échelle, on n'étiquette que les territoires « parents » (sinon tout se chevauche)
      map.getContainer().classList.toggle('zoom-faible', map.getZoom() < 3.8)
      map.getContainer().classList.toggle('zoom-moyen', map.getZoom() < 5)
      map.getContainer().classList.toggle('zoom-regional', map.getZoom() < 6.5)
      map.getContainer().classList.toggle('zoom-local', map.getZoom() < 7.5)
      map.getContainer().classList.toggle('zoom-pres', map.getZoom() >= 9)
    }
    map.on('zoom', majZoom)
    // noms des territoires : taille et visibilité recalculées au zoom (une fois par image au plus)
    let attente = 0
    map.on('zoom', () => { if (!attente) attente = requestAnimationFrame(() => { attente = 0; placerEtiquettes(map, places.current, derniers.current.calques.villes ? obstacles.current : []); accrocher(map, etiquettes.current) }) })
    let quand = 0
    map.on('move', () => { const t = performance.now(); if (t - quand > 160) { quand = t; accrocher(map, etiquettes.current) } })
    map.on('moveend', () => accrocher(map, etiquettes.current))
    map.on('load', majZoom)
    map.on('dragstart', () => bougeRef.current())
    map.on('wheel', () => bougeRef.current())
    // Crédits repliés derrière le bouton ⓘ : ouverts, ils couvraient les fiches
    map.on('load', () => map.getContainer().querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'))
    // Le nom au survol ne reste pas affiché après la souris
    map.on('mouseout', () => survol.remove())
    map.on('load', () => eauDuJour(map, dateRef.current))
    map.on('load', () => poserFond(map, fondRef.current))
    // Noms des mers, lacs et fleuves : posés une fois (ils ne dépendent pas de la date), visibles selon le zoom
    const nomsEaux: { el: HTMLElement; zoom: number }[] = []
    const montrerEaux = () => { const z = map.getZoom(); for (const n of nomsEaux) n.el.dataset.zoomOk = z >= n.zoom ? '1' : '0' }
    map.on('load', async () => {
      const d = await (await fetch(import.meta.env.BASE_URL + 'fond/noms_eaux.geojson')).json() as { features: { geometry: { coordinates: [number, number] }; properties: { nom: string; genre: string; angle: number; zoom: number } }[] }
      for (const f of d.features) {
        const el = document.createElement('div')
        el.className = `nom-eau nom-${f.properties.genre}`
        const t = document.createElement('span'); t.textContent = f.properties.nom
        if (f.properties.angle) t.style.transform = `rotate(${f.properties.angle}deg)`
        el.append(t)
        nomsEaux.push({ el, zoom: f.properties.zoom })
        new maplibregl.Marker({ element: el }).setLngLat(f.geometry.coordinates).addTo(map)
      }
      montrerEaux()
    })
    map.on('zoomend', montrerEaux)
    // Le rail n'est chargé que quand on s'approche assez pour le voir
    let railCharge = false
    const chargerRail = () => {
      if (railCharge || map.getZoom() < ZOOM_RAIL - 0.3 || !derniers.current.calques.rail) return
      railCharge = true
      ;(map.getSource('rail') as maplibregl.GeoJSONSource).setData(urlRail)
      ;(map.getSource('gares') as maplibregl.GeoJSONSource).setData(urlGares)
    }
    map.on('zoomend', chargerRail)
    map.on('load', chargerRail)
    map.on('load', () => {
      prete.current = true
      appliquer(map, derniers.current.couches, etiquettes, places, obstacles, derniers.current.calques.villes, dateRef.current ?? '', (s) => derniers.current.onSelect(s))
      visibilite(map, derniers.current.calques, etiquettes.current)
      placerEtiquettes(map, places.current, derniers.current.calques.villes ? obstacles.current : [])
      placerFaits(map, faits, dateRef.current ?? '', derniers.current.calques.faits, (s) => derniers.current.onSelect(s))
      railDuJour(map, dateRef.current)
      surligner(map, derniers.current.selection)
      derniers.current.onZoom(map.getZoom())
    })
    carte.current = map
    calqueVivant.current = new CalqueVivant(map)
    calqueVivant.current.regler(vivantRef.current)
    ;(window as unknown as { __atlasCarte?: maplibregl.Map }).__atlasCarte = map // accès pour les tests automatiques
    return () => { prete.current = false; calqueVivant.current?.detruire(); map.remove(); carte.current = null }
  }, [])

  useEffect(() => {
    if (carte.current && prete.current) { appliquer(carte.current, couches, etiquettes, places, obstacles, derniers.current.calques.villes, dateRef.current ?? '', (s) => derniers.current.onSelect(s)); visibilite(carte.current, derniers.current.calques, etiquettes.current)
      placerEtiquettes(carte.current, places.current, derniers.current.calques.villes ? obstacles.current : []) }
  }, [couches])
  useEffect(() => {
    if (carte.current && prete.current) { visibilite(carte.current, calques, etiquettes.current); placerEtiquettes(carte.current, places.current, calques.villes ? obstacles.current : []) }
  }, [calques])
  // Changement de corpus : on recadre la carte
  useEffect(() => {
    carte.current?.fitBounds(emprise, { padding: { top: 30, bottom: 140, left: 30, right: 30 }, duration: 800 })
  }, [emprise[0], emprise[1], emprise[2], emprise[3]])
  useEffect(() => { if (carte.current && prete.current) surligner(carte.current, selection) }, [selection])
  useEffect(() => { if (carte.current && prete.current) { eauDuJour(carte.current, date); railDuJour(carte.current, date) } }, [date])
  useEffect(() => { calqueVivant.current?.regler(vivant) }, [vivant])
  // Les vraies lignes de front du 1er janvier s'effacent dès que l'avancée estimée prend le relais
  const relais = calques.frontEstime && !!date && date > '1945-01-01' && date < '1945-05-10'
  useEffect(() => {
    if (carte.current && prete.current) for (const id of GROUPES.fronts) carte.current.setLayoutProperty(id, 'visibility', calques.fronts && !relais ? 'visible' : 'none')
  }, [relais, calques, couches])
  // Points des fiches : redessinés seulement quand la liste du jour change
  const mois = useMemo(() => pointsDuJour(date ?? '').map((p) => p.id).join(), [date])
  useEffect(() => {
    if (carte.current && prete.current) placerFaits(carte.current, faits, dateRef.current ?? '', calques.faits, (s) => derniers.current.onSelect(s))
  }, [mois, calques.faits])
  useEffect(() => { for (const m of faits.current) m.getElement().classList.toggle('choisi', selection?.kind === 'fiche' && m.getElement().dataset.id === selection.id) }, [selection, mois])
  // Vue demandée (récit, ou lien « Voir aussi »)
  useEffect(() => {
    const map = carte.current
    if (!map || !vue) return
    const tel = map.getContainer().clientWidth < 761
    const padding = vue.large ? { top: 110, bottom: 100, left: 40, right: 40 } : tel ? { top: 110, bottom: map.getContainer().clientHeight * 0.5, left: 20, right: 20 } : { top: 120, bottom: 110, left: Math.min(300, map.getContainer().clientWidth * 0.18), right: 470 }
    const bords = (b: number[]) => map.fitBounds(b as [number, number, number, number], { padding, duration: vue.points || vue.large || vue.lent ? 2000 : 900, maxZoom: vue.points ? 11 : 12.5 })
    if (vue.centre) { map.easeTo({ center: [vue.centre[0], vue.centre[1]], zoom: vue.centre[2] + (tel ? -1 : 0), padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 1800 }); return }
    if (vue.cadre) { const [x, y, l] = vue.cadre; bords([x - l / 2, y - l * 0.24, x + l / 2, y + l * 0.24]); return }
    const s = vue.selection
    let points: number[][] = vue.points ?? (vue.point ? [vue.point] : [])
    if (s?.kind === 'entite') {
      const d = derniers.current.couches
      const f = [...d.villes.features, ...d.subdivisions.features, ...d.territoires.features].find((x) => x.properties?.entite_id === s.id)
      if (f) points = pointsDe(f.geometry)
    } else if (s?.kind === 'limite') {
      // bord commun : les sommets du premier territoire qui touchent la zone du second
      const g = s.ids.map((id) => [...derniers.current.couches.territoires.features, ...derniers.current.couches.subdivisions.features].find((x) => x.properties?.entite_id === id)).map((f) => (f ? pointsDe(f.geometry) : []))
      const cle = (p: number[]) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`, autres = new Set((g[1] ?? []).map(cle))
      points = (g[0] ?? []).filter((p) => autres.has(cle(p)))
    }
    if (!points.length) return
    const xs = points.map((p) => p[0]), ys = points.map((p) => p[1])
    const min = (a: number[]) => a.reduce((m, v) => Math.min(m, v)), max = (a: number[]) => a.reduce((m, v) => Math.max(m, v))
    const marge = vue.marge ?? (points.length === 1 ? 0.9 : vue.points ? 0.8 : 0.05)
    bords([min(xs) - marge, min(ys) - marge * 0.6, max(xs) + marge, max(ys) + marge * 0.6])
  }, [vue])
  useEffect(() => { if (carte.current && prete.current) poserFond(carte.current, fond) }, [fond])
  // Étape du récit : route éclairée, lieux entourés
  useEffect(() => {
    const map = carte.current
    if (!map || !prete.current) return
    ;(map.getSource('recit') as maplibregl.GeoJSONSource).setData(etape?.ligne ? { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: etape.ligne } } : VIDE)
    reperes.current.forEach((m) => m.remove())
    reperes.current = (etape?.lieux ?? []).map((l) => {
      const el = document.createElement('div'); el.className = 'repere-recit'
      const t = document.createElement('span'); t.textContent = l.nom; el.append(t)
      return new maplibregl.Marker({ element: el }).setLngLat(l.point as [number, number]).addTo(map)
    })
    for (const m of etape?.mots ?? []) {
      const el = document.createElement('div'); el.className = `mot-carte ${m.c}`; el.textContent = m.t
      reperes.current.push(new maplibregl.Marker({ element: el }).setLngLat(m.point as [number, number]).addTo(map))
    }
    // Moment grave : pas de maisons ni de villages imaginés sous un lieu de mémoire
    map.setPaintProperty('detail', 'raster-opacity', etape?.grave ? 0 : ['interpolate', ['linear'], ['zoom'], 7, 0, 7.4, 1])
  }, [etape])

  return <div ref={conteneur} className="carte" />
}

/** Un nom posé sur la carte. Seuls les noms utiles à ce zoom, dans la vue, sont vraiment accrochés à la carte : MapLibre replace tous les autres à chaque image. */
interface Etiquette { cle: string; sig: string; genre: 'territoire' | 'subdivision' | 'ville'; geometrie: GeoJSON.Geometry; marker: maplibregl.Marker; el: HTMLElement; seuil: number; point: number[]; posee: boolean; place?: Place; obstacle?: Obstacle }
function accrocher(map: maplibregl.Map, etiquettes: Etiquette[]) {
  const z = map.getZoom() + 0.05, b = map.getBounds(), dx = (b.getEast() - b.getWest()) * 0.4, dy = (b.getNorth() - b.getSouth()) * 0.4
  const o = b.getWest() - dx, e = b.getEast() + dx, s = b.getSouth() - dy, n = b.getNorth() + dy
  for (const t of etiquettes) {
    const voir = z >= t.seuil && t.point[0] > o && t.point[0] < e && t.point[1] > s && t.point[1] < n
    if (voir !== t.posee) { t.posee = voir; if (voir) t.marker.addTo(map); else t.marker.remove() }
  }
}

/** Données d'une source : la première fois, tout ; ensuite, seulement ce qui a changé (les tracés pèsent 27 Mo). */
const dejaEnvoye = new WeakMap<maplibregl.GeoJSONSource, Map<string, { g: GeoJSON.Geometry; sig: string }>>()
function majSource(source: maplibregl.GeoJSONSource, fc: FeatureCollection, entier = false) {
  const avant = dejaEnvoye.get(source), apres = new Map<string, { g: GeoJSON.Geometry; sig: string }>(), add: GeoJSON.Feature[] = []
  const update: maplibregl.GeoJSONFeatureDiff[] = []
  for (const f of fc.features) {
    const { cle: _, ...props } = f.properties ?? {}
    let cle = String(props.entite_id); while (apres.has(cle)) cle += '+'
    f.properties = { ...props, cle }
    const sig = JSON.stringify(props), a = avant?.get(cle)
    apres.set(cle, { g: f.geometry, sig })
    if (!a || a.g !== f.geometry) add.push(f)
    // même tracé, seule la couleur ou le nom change : on n'envoie que les propriétés
    else if (a.sig !== sig) update.push({ id: cle, removeProperties: Object.keys(JSON.parse(a.sig)).filter((k) => !(k in props)), addOrUpdateProperties: Object.entries(f.properties).map(([key, value]) => ({ key, value })) })
  }
  dejaEnvoye.set(source, apres)
  if (!avant || add.length > fc.features.length * 0.6) { source.setData(fc); return }
  const remove = [...avant.keys()].filter((k) => !apres.has(k))
  // (une mise à jour partielle perd la simplification des traits : ces petites sources repartent en entier, mais seulement si besoin)
  if (entier) { if (add.length || remove.length || update.length) source.setData(fc); return }
  if (add.length || remove.length || update.length) source.updateData({ remove: [...remove, ...add.map((f) => String(f.properties!.cle)).filter((k) => avant.has(k))], add, update })
}

/** Traits des territoires : tracé allégé (écart de 40 m environ), renvoyé seulement quand un tracé change. Ces traits ne dépendent pas des couleurs. */
const allege = new WeakMap<GeoJSON.Geometry, GeoJSON.Geometry>()
const traitsEnvoyes = new WeakMap<maplibregl.GeoJSONSource, string>()
const numeros = new WeakMap<GeoJSON.Geometry, number>(); let numero = 0
function alleger(g: GeoJSON.Geometry): GeoJSON.Geometry {
  let a = allege.get(g); if (a) return a
  const anneau = (r: number[][]) => {
    if (r.length < 60) return r
    const garde = new Uint8Array(r.length), m = r.length >> 1, pile = [0, m, m, r.length - 1]; garde[0] = garde[m] = garde[r.length - 1] = 1
    while (pile.length) {
      const j = pile.pop()!, i = pile.pop()!, [x, y] = r[i], dx = r[j][0] - x, dy = r[j][1] - y, l = dx * dx + dy * dy; let pire = 1.6e-7, ou = -1
      for (let k = i + 1; k < j; k++) { const px = r[k][0] - x, py = r[k][1] - y, t = l ? Math.max(0, Math.min(1, (px * dx + py * dy) / l)) : 0, ex = px - t * dx, ey = py - t * dy, d = ex * ex + ey * ey; if (d > pire) { pire = d; ou = k } }
      if (ou > 0) { garde[ou] = 1; pile.push(i, ou, ou, j) }
    }
    return r.filter((_, k) => garde[k])
  }
  a = g.type === 'Polygon' ? { ...g, coordinates: g.coordinates.map(anneau) } : g.type === 'MultiPolygon' ? { ...g, coordinates: g.coordinates.map((p) => p.map(anneau)) } : g
  allege.set(g, a); return a
}
function majTraits(source: maplibregl.GeoJSONSource, fc: FeatureCollection) {
  const sig = fc.features.map((f) => { let n = numeros.get(f.geometry); if (!n) { n = ++numero; numeros.set(f.geometry, n) } return `${f.properties?.entite_id}:${n}:${f.properties?.profondeur}` }).join()
  if (traitsEnvoyes.get(source) === sig) return
  traitsEnvoyes.set(source, sig)
  source.setData({ type: 'FeatureCollection', features: fc.features.map((f) => ({ type: 'Feature', geometry: alleger(f.geometry), properties: { entite_id: f.properties?.entite_id, profondeur: f.properties?.profondeur, nom: f.properties?.nom, nom_court: f.properties?.nom_court } })) })
}

function appliquer(map: maplibregl.Map, c: CouchesDuJour, etiquettes: React.MutableRefObject<Etiquette[]>, places: React.MutableRefObject<Place[]>,
  obstacles: React.MutableRefObject<Obstacle[]>, villesVisibles: boolean, date: string, choisir: (s: Selection) => void) {
  const src = (id: string) => map.getSource(id) as maplibregl.GeoJSONSource
  majSource(src('territoires'), c.territoires)
  majTraits(src('territoiresLignes'), c.territoires)
  majSource(src('frontieres'), c.frontieres, true)
  src('ponts').setData(c.ponts)
  src('pastilles').setData(c.pastilles)
  src('parcours').setData(c.parcours)
  majSource(src('villes'), c.villes)
  majSource(src('subdivisions'), c.subdivisions, true)
  // Étiquettes des territoires (éléments HTML : pas besoin de serveur de polices)
  // Une étiquette qui n'a pas changé est gardée telle quelle : tout refaire à chaque date faisait saccader la lecture (Guizmo, 31/12/2026)
  const anciennes = new Map(etiquettes.current.map((e) => [e.cle, e]))
  const garder = (genre: Etiquette['genre'], f: GeoJSON.Feature, plus: string, fabriquer: () => Pick<Etiquette, 'marker' | 'el' | 'seuil' | 'point' | 'place' | 'obstacle'>): Etiquette => {
    let cle = `${genre}/${f.properties?.entite_id}`; while (vues.has(cle)) cle += '+'
    vues.add(cle)
    const sig = JSON.stringify(f.properties) + plus, a = anciennes.get(cle)
    if (a && a.geometrie === f.geometry && a.sig === sig) { anciennes.delete(cle); return a }
    return { cle, sig, genre, geometrie: f.geometry, posee: false, ...fabriquer() }
  }
  const vues = new Set<string>()
  const nouvelles = c.territoires.features.map((f) => garder('territoire', f, Number(f.properties?.profondeur ?? 0) === 0 ? drapeauDuJour(String(f.properties?.entite_id), date)?.du ?? '' : '', () => {
    const el = document.createElement('div')
    el.className = 'etiquette'
    el.dataset.tient = '0' // visible seulement une fois placée (voir etiquettes.ts)
    const nom = String(f.properties?.nom_court ?? f.properties?.nom ?? '')
    const v = String(f.properties?.valeur_mode ?? '')
    const libelle = LIBELLES[v] ?? v
    // Sous-titre seulement s'il apporte une info (ex. « Cordanie (occupant) » en mode contrôle)
    const sousTitre = v && libelle !== nom ? libelle : ''
    // Pays (premier niveau) : le nom dans un cadre cliquable, avec un petit drapeau devant (Guizmo, 29/12/2026)
    const pays = Number(f.properties?.profondeur ?? 0) === 0
    const drapeau = pays ? drapeauDuJour(String(f.properties?.entite_id), date) : null
    el.innerHTML = `<strong>${drapeau ? `<i class="drapeau" style="--allure:${allure(drapeau).toFixed(3)}">${svgDrapeau(drapeau)}</i>` : ''}${nom}</strong>${sousTitre ? `<span>${sousTitre}</span>` : ''}`
    if (pays) {
      el.classList.add('etiquette-pays')
      rendreCliquable(el, () => choisir({ kind: 'entite', id: String(f.properties?.entite_id) }))
    }
    // Très grands pays : le nom près du cœur politique plutôt qu'au milieu de nulle part (Guizmo : « URSS » près de Moscou)
    const repere = POINT_NOM[String(f.properties?.entite_id)]
    const place = espaceLibre(f.geometry, repere ?? pointRepresentatif(f.geometry as Polygon))
    const point = place.point
    const p: Place = {
      el, ...place,
      largeur16: largeurNom(nom), largeurSous11: largeurSousTitre(sousTitre),
      largeurDrapeau16: drapeau ? 16 * (0.71 * allure(drapeau) + 0.4) : 0, cadre: pays,
      profondeur: Number(f.properties?.profondeur ?? 0),
      parent: Boolean(f.properties?.a_enfants), // de près, on lit les zones plutôt que l'enveloppe
    }
    return { el, place: p, point, seuil: pays ? 0 : 3.8, marker: new maplibregl.Marker({ element: el }).setLngLat(point as [number, number]) }
  }))
  // Noms du découpage administratif : gris, petites capitales, à partir du seuil de zoom de leur échelon ; les noms de pays passent avant
  nouvelles.push(...c.subdivisions.features.map((f) => garder('subdivision', f, lettresPlaque(String(f.properties?.entite_id), date)[0] ?? '', () => {
    const n = (Number(f.properties?.echelon) === 2 ? 2 : 1) as 1 | 2
    const nom = String(f.properties?.nom ?? '')
    const el = document.createElement('div')
    el.className = 'etiquette etiquette-subdiv'
    el.dataset.tient = '0'
    el.dataset.echelon = String(n)
    const fort = document.createElement('strong')
    fort.textContent = nom
    el.append(fort)
    // Région (échelon 1) : un petit cadre, et un clic sur le nom ouvre sa fiche, même de près quand le clic à côté donne le département (Guizmo, 30/12/2026)
    if (n === 1) { el.classList.add('etiquette-region'); rendreCliquable(el, () => choisir({ kind: 'entite', id: String(f.properties?.entite_id) })) }
    // Lettres de la plaque à cette date, sous le nom du département (Guizmo, 29/12/2026)
    const lettres = lettresPlaque(String(f.properties?.entite_id), date)[0] ?? ''
    if (lettres) { const c = document.createElement('span'); c.className = 'code-plaque'; c.textContent = lettres; el.append(c) }
    const place = espaceLibre(f.geometry, pointRepresentatif(f.geometry as Polygon))
    const p: Place = { el, ...place, largeur16: largeurNom(nom), largeurSous11: lettres ? largeurSousTitre(lettres) + 8 : 0, profondeur: 0, parent: false, cadre: n === 1,
      seuil: ZOOM_SUBDIVISIONS[n], tailleMaxi: TAILLE_MAX_SUBDIVISIONS[n] }
    return { el, place: p, point: place.point, seuil: ZOOM_SUBDIVISIONS[n], marker: new maplibregl.Marker({ element: el }).setLngLat(place.point as [number, number]) }
  })))
  // Noms des villes : à droite du point (à gauche si la place est prise, cachés si aucune place : voir etiquettes.ts)
  nouvelles.push(...c.villes.features.map((f) => garder('ville', f, lettresPlaque(String(f.properties?.entite_id), date)[0] ?? '', () => {
    const imp = String(f.properties?.importance ?? 'C') as keyof typeof ZOOM_VILLES
    const nom = String(f.properties?.nom ?? '')
    const el = document.createElement('div')
    el.className = 'ville-nom'
    el.dataset.importance = imp
    el.dataset.capitale = f.properties?.capitale ? '1' : '0'
    const span = document.createElement('span')
    span.textContent = nom
    el.append(span)
    // Lettres de la plaque à côté de la ville principale, quand sa province n'a pas de contour (règle de Guizmo, 29/12/2026)
    const lettres = lettresPlaque(String(f.properties?.entite_id), date)[0] ?? ''
    if (lettres) { const c = document.createElement('small'); c.className = 'code-plaque'; c.textContent = lettres; span.append(c) }
    // Clic sur le nom de la ville = la ville (Guizmo, 30/12/2026) ; à côté, c'est le pays ou le département
    rendreCliquable(span, () => choisir({ kind: 'entite', id: String(f.properties?.entite_id) }))
    const point = (f.geometry as GeoJSON.Point).coordinates
    const o: Obstacle = { point, largeur: largeurVille(nom, imp) + (lettres ? 16 + lettres.length * 7 : 0), seuil: ZOOM_VILLES[imp] ?? 6.5, el,
      rang: f.properties?.capitale ? 0 : 1 + 'ABCD'.indexOf(imp) }
    return { el, obstacle: o, point, seuil: ZOOM_VILLES[imp] ?? 6.5, marker: new maplibregl.Marker({ element: el, anchor: 'left', offset: [7, 0] }).setLngLat(point as [number, number]) }
  })))
  for (const e of anciennes.values()) e.marker.remove()
  etiquettes.current = nouvelles
  places.current = nouvelles.flatMap((e) => e.place ?? [])
  obstacles.current = nouvelles.flatMap((e) => e.obstacle ?? [])
  ;(window as unknown as { __atlasPlaces?: Place[] }).__atlasPlaces = places.current // pour les tests automatiques
  placerEtiquettes(map, places.current, villesVisibles ? obstacles.current : [])
  accrocher(map, etiquettes.current)
}

/** Clic sur le cadre d'un nom de pays : ouvre sa fiche. Un glissé de la carte commencé sur le nom ne compte pas comme un clic. */
function rendreCliquable(el: HTMLElement, action: () => void) {
  let x = 0, y = 0
  el.addEventListener('pointerdown', (e) => { x = e.clientX; y = e.clientY })
  el.addEventListener('click', (e) => {
    e.stopPropagation() // sinon la carte ouvrirait aussi ce qu'il y a dessous
    if (Math.hypot(e.clientX - x, e.clientY - y) < 6) action()
  })
}

const pointsDe = (g: GeoJSON.Geometry): number[][] =>
  g.type === 'Point' ? [g.coordinates] : g.type === 'Polygon' ? g.coordinates.flat() : g.type === 'MultiPolygon' ? g.coordinates.flat(2) : g.type === 'LineString' ? g.coordinates : g.type === 'MultiLineString' ? g.coordinates.flat() : []

/** Faits du mois (point rouge, un peu décalé pour ne pas cacher la ville) et lieux des fiches (postes de passage, villes sans fiche Atlas). */
function placerFaits(map: maplibregl.Map, faits: React.MutableRefObject<maplibregl.Marker[]>, date: string, visibles: boolean, choisir: (s: Selection) => void) {
  faits.current.forEach((m) => m.remove())
  faits.current = !visibles ? [] : pointsDuJour(date).map((p) => {
    const el = document.createElement('div')
    el.className = `point-fiche point-${p.type === 'Fait' ? 'fait' : p.type === 'Passage' ? 'passage' : 'lieu'}`
    el.dataset.id = p.id
    el.append(document.createElement('i'))
    const t = document.createElement('span'); t.textContent = p.nom; el.append(t)
    el.title = p.nom
    rendreCliquable(el, () => choisir({ kind: 'fiche', id: p.id }))
    return new maplibregl.Marker({ element: el, offset: (p.decalage ?? [0, 0]) as [number, number] }).setLngLat(p.point).addTo(map)
  })
}

/** Rail : seulement ce qui est en service cette année-là (la source donne des années) */
function railDuJour(map: maplibregl.Map, date = '1945-01-01') {
  const a = Number(date.slice(0, 4)), f = ['all', ['<=', ['get', 'du'], a], ['>=', ['get', 'au'], a]] as maplibregl.FilterSpecification
  for (const id of ['rail-trait', 'rail-traverses', 'rail-clic', 'gares']) map.setFilter(id, f)
}

/** Vraies photos aériennes : Suisse 1946, Espagne 1956-1957, France 1950-1965 */
const PHOTOS = ['photoCh', 'photoEs', 'photoFr']

/** Fonds « Vue naturelle » et « Satellite simulé » : l'image dessous, la mer redessinée par-dessus (même trait de côte), et des couleurs de camp légères.
 *  Un pays sans camp (après la guerre) n'est plus colorié : on voit le paysage. */
function poserFond(map: maplibregl.Map, fond = 'plan') {
  const sim = fond === 'reconstitue', n = sim || fond === 'naturel'
  const voir = (id: string, oui: boolean) => map.setLayoutProperty(id, 'visibility', oui ? 'visible' : 'none')
  voir('naturel', fond === 'naturel'); voir('mer-dessus', n); voir('simule', sim); voir('detail', sim); PHOTOS.forEach((id) => voir(id, sim))
  const teinte = (fort: number, pale: number) => ['case', ['any', ['==', ['get', 'valeur_mode'], ''], ['==', ['get', 'deja_peint'], true]], 0, ['==', ['get', 'trace'], 'a_redessiner'], pale, fort]
  for (const d of ETAGES) {
    map.setPaintProperty(couche('territoires-fond', d), 'fill-opacity', (n
      ? ['interpolate', ['linear'], ['zoom'], sim ? 6 : 9, teinte(sim ? 0.28 : 0.36, 0.16), sim ? 8.5 : 11, sim ? teinte(0.13, 0.07) : teinte(0.42, 0.2)]
      : ['case', ['==', ['get', 'trace'], 'a_redessiner'], 0.3, 0.62]) as unknown as number)
    if (d > 0) {
      map.setPaintProperty(`territoires-masque-${d}`, 'fill-color', n ? '#c3d3ac' : '#e2e0d9')
      map.setPaintProperty(`territoires-masque-${d}`, 'fill-opacity', (sim ? ['interpolate', ['linear'], ['zoom'], 6.5, ['case', ['==', ['get', 'masque_parent'], true], 0.9, 0], 8.5, 0] : n ? ['case', ['==', ['get', 'masque_parent'], true], 0.9, 0] : 1) as unknown as number)
    }
  }
  const mer = map.getSource('merDessus') as maplibregl.GeoJSONSource & { faite?: boolean }
  if (n && !mer.faite) { mer.faite = true; mer.setData(import.meta.env.BASE_URL + 'fond/mer_10m.geojson') }
}

/** Eau d'époque : un lac disparu depuis (ex. la grande mer d'Aral) n'est montré qu'entre ses dates « du » et « au » (fin exclusive). */
function eauDuJour(map: maplibregl.Map, date = '1945-01-01') {
  const f = ['all', ['<=', ['get', 'du'], date], ['>', ['get', 'au'], date]] as maplibregl.FilterSpecification
  map.setFilter('eaux-historiques', f); map.setFilter('eaux-historiques-bord', f)
}

function visibilite(map: maplibregl.Map, calques: Calques, etiquettes: Etiquette[]) {
  for (const [cle, ids] of Object.entries(GROUPES)) {
    for (const id of ids) map.setLayoutProperty(id, 'visibility', calques[cle as keyof Calques] ? 'visible' : 'none')
  }
  const vu = { territoire: calques.territoires, subdivision: calques.decoupage, ville: calques.villes }
  for (const e of etiquettes) e.el.style.display = vu[e.genre] ? '' : 'none'
  map.getContainer().classList.toggle('sans-eaux', !calques.eaux)
}

function surligner(map: maplibregl.Map, s: Selection) {
  map.setFilter('selection-ligne', s?.kind === 'limite' ? ['in', ['get', 'entite_id'], ['literal', s.ids]] : ['==', ['get', 'entite_id'], s?.kind === 'entite' ? s.id : ''])
  map.setFilter('selection-subdivision', s?.kind === 'limite' ? ['in', ['get', 'entite_id'], ['literal', s.ids]] : ['==', ['get', 'entite_id'], s?.kind === 'entite' ? s.id : ''])
  map.setFilter('selection-pastille', ['==', ['get', 'id'], s?.kind === 'evenement' ? s.id : ''])
}

/** Un carreau 16×16 px de rayures diagonales (se répète sans couture). */
/** Rayures diagonales ; croisées = « contrôle non tranché » (souverain connu, contrôle réel disputé). */
function dessinerHachure(couleur: string, croise = false): ImageData {
  const t = 16
  const ctx = Object.assign(document.createElement('canvas'), { width: t, height: t }).getContext('2d')!
  ctx.strokeStyle = couleur
  ctx.globalAlpha = 0.75
  ctx.lineWidth = 2.5
  if (croise) { ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]) }
  for (const d of [-t, 0, t]) { ctx.beginPath(); ctx.moveTo(d, t); ctx.lineTo(d + t, 0); ctx.stroke() }
  if (croise) for (const d of [-t, 0, t]) { ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + t, t); ctx.stroke() }
  return ctx.getImageData(0, 0, t, t)
}

