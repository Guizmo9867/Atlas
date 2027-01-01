import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import MapView, { type Calques, type Vue } from './map/MapView'
import RegleTemps from './timeline/RegleTemps'
import type { Marque } from './timeline/Timeline'
import Fiche from './ui/Fiche'
import { Barre, Entete, FondCarte, Legende, MentionFond, type IdFond } from './ui/Commandes'
import { chargerCorpus, geometriesSeules, type Corpus, type IdCorpus } from './data/corpus'
import { construireCouches } from './engine/features'
import { couleurPour } from './theme/palettes'
import { ficheDe, pendant } from './engine/fiches'
import { Recit } from './ui/FicheSimple'
import { CarteFlux, CarteMoment, CommandesLecture, PanneauFlux } from './lecture/Lecture'
import { ANNEE, force, jourDe, MOMENTS, type Moment } from './lecture/donnees'
import { ajouterJours, ecartJours } from './engine/temporal'
import { bornesDe, jourPivot } from './engine/pivots'
import type { ModeLecture, Selection } from './types'

/** Vitesse de base de la lecture (×1) : jours par seconde */
const JOURS_PAR_SECONDE = 4.2
const EUROPE = [14, 50, 46]

export default function App() {
  const [idCorpus, setIdCorpus] = useState<IdCorpus>('snapshot0')
  const [corpus, setCorpus] = useState<Corpus | null>(null)
  const [date, setDate] = useState('1945-01-01')
  const [mode, setMode] = useState<ModeLecture>('alignement')
  const [selection, setSelection] = useState<Selection>(null)
  const [zoom, setZoom] = useState(3)
  const [fond, setFond] = useState<IdFond>('reconstitue')
  const [calques, setCalques] = useState<Calques>({
    territoires: true, frontieres: true, fronts: true, ponts: true, evenements: true, parcours: true, villes: true, decoupage: true, eaux: true, faits: true, rail: true, flux: true, frontEstime: true, reperesModernes: false,
  })

  useEffect(() => {
    let annule = false
    setSelection(null)
    chargerCorpus(idCorpus).then((c) => {
      if (annule) return
      // Lien direct vers une date : …/Atlas/?date=1945-06-01 (sinon le début du corpus)
      const voulu = new URLSearchParams(window.location.search).get('date') ?? ''
      setCorpus(c); setDate(/^\d{4}-\d{2}-\d{2}$/.test(voulu) && voulu >= c.debut && voulu <= c.fin ? voulu : c.debut)
    })
    return () => { annule = true }
  }, [idCorpus])

  // La carte n'est recalculée que les jours où quelque chose change vraiment (indispensable pour la lecture)
  const bornes = useMemo(() => (corpus ? bornesDe(corpus.entites, corpus.evenements) : []), [corpus])
  const pivot = corpus?.fictif ? date : jourPivot(bornes, date)
  const couches = useMemo(() => corpus
    ? construireCouches(corpus.entites, corpus.evenements, pivot, mode, geometriesSeules(corpus), corpus.recouvrements)
    : null, [corpus, pivot, mode])
  const valeursPresentes = useMemo(() => [...new Set((couches?.territoires.features ?? [])
    .map((f) => String(f.properties?.valeur_mode ?? '')))].sort((a, b) => (a === '' ? 1 : b === '' ? -1 : a.localeCompare(b))), [couches])
  const marques: Marque[] = useMemo(() => corpus && !corpus.fictif
    ? MOMENTS.map((m) => ({ date: m.date, titre: m.titre, couleur: m.grave ? '#6d7482' : '#e2382c' }))
    : (corpus?.evenements ?? []).map((e) => ({ date: e.date_precise, titre: e.titre, couleur: couleurPour('categorie', e.categories[0] ?? 'autre') })), [corpus])
  const changerDate = useCallback((d: string) => { setRecit(null); setMoment(null); setJoue(false); setDate(d) }, [])

  // --- Lecture (Guizmo, 31/12/2026) : le temps défile, pause aux moments forts ---
  const [joue, setJoue] = useState(false)
  const [vitesse, setVitesse] = useState(1)
  const [neuf, setNeuf] = useState(true)
  const [moment, setMoment] = useState<Moment | null>(null)
  const [dernier, setDernier] = useState<Moment | null>(null) // pour rouvrir la fiche d'un moment fermée par erreur
  const [seul, setSeul] = useState<string | null>(null) // flux dont la fiche est ouverte
  const [trajet, setTrajet] = useState<string | null>(null)
  const libre = useRef(false) // l'utilisateur a bougé la carte lui-même : on ne la lui reprend pas entre deux moments
  const dateRef = useRef(date); dateRef.current = date
  useEffect(() => { (window as unknown as { __atlasMoment?: (d: string) => void }).__atlasMoment = (d) => { const m = MOMENTS.find((x) => x.date === d); if (m) ouvrir(m) } }) // accès pour les tests automatiques
  const ouvrir = useCallback((m: Moment) => {
    setRecit(null); setSelection(null); setSeul(null); setMoment(m); setDate(m.date); libre.current = false
    setDernier(m)
    setVue(m.centre ? { centre: m.centre } : m.cadre ? { cadre: m.cadre, lent: true } : { points: m.lieux.map((l) => l.point), marge: m.marge })
  }, [])
  // Deuxième vue, plus large, une fois la scène de près jouée (sauf si l'utilisateur a bougé la carte)
  useEffect(() => {
    if (!moment?.puis) return
    const { apres, cadre } = moment.puis, t = setTimeout(() => { if (!libre.current) setVue({ cadre, lent: true }) }, apres * 1000)
    return () => clearTimeout(t)
  }, [moment])
  const lancer = () => {
    setNeuf(false); setRecit(null); setSelection(null); setSeul(null); setJoue(true)
    const m = MOMENTS.find((x) => x.date === dateRef.current)
    if (m && m !== moment && m !== dernier && vitesse < 5) ouvrir(m) // un moment déjà vu ne se rouvre pas : « Revoir » est là pour ça
    else { setMoment(null); if (!libre.current || moment) { libre.current = false; setVue({ cadre: EUROPE, large: true }) } }
  }
  // Fiche d'un flux (Guizmo, 01/01/2027) : la lecture s'arrête, la carte va voir le flux, ou un seul de ses trajets
  const ouvrirFlux = (id: string | null, t: string | null = null) => {
    setMoment(null); setRecit(null); setSelection(null); setJoue(false); setSeul(id); setTrajet(t)
    const points = (ANNEE.flux.find((f) => f.id === id)?.trajets ?? []).filter((x) => (t ? x.nom === t : force(x, jourDe(date)) > 0.03)).flatMap((x) => x.w)
    if (points.length) setVue({ points, marge: 0.8 })
  }
  const fluxOuvert = !moment && calques.flux ? ANNEE.flux.find((f) => f.id === seul && f.trajets.some((x) => force(x, jourDe(date)) > 0.03)) : undefined
  const basculer = () => { if (joue) setJoue(false); else lancer() }
  const basculerRef = useRef(basculer); basculerRef.current = basculer
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.code !== 'Space' || (e.target as HTMLElement)?.closest?.('button, input, a, summary')) return; e.preventDefault(); basculerRef.current() }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])
  useEffect(() => {
    if (!joue || moment || !corpus) return
    const fin = ecartJours(corpus.debut, corpus.fin)
    let t = ecartJours(corpus.debut, dateRef.current), avant = performance.now(), raf = 0
    const pas = (ms: number) => { // ms peut être un peu plus petit que « avant » : sans le max(0), on reculait d'un jour et le même moment revenait en boucle
      const n = Math.min(fin, t + (Math.max(0, Math.min(250, ms - avant)) / 1000) * JOURS_PAR_SECONDE * vitesse); avant = ms
      const m = vitesse < 5 ? MOMENTS.find((x) => { const j = ecartJours(corpus.debut, x.date); return j > Math.floor(t) && j <= n }) : undefined
      if (m) { ouvrir(m); return }
      if (Math.floor(n) !== Math.floor(t)) setDate(ajouterJours(corpus.debut, Math.floor(n)))
      t = n
      if (t >= fin) { setJoue(false); return }
      raf = requestAnimationFrame(pas)
    }
    raf = requestAnimationFrame(pas)
    return () => cancelAnimationFrame(raf)
  }, [joue, moment, corpus, vitesse, ouvrir])
  const vivant = useMemo(() => ({ date, front: calques.frontEstime && !corpus?.fictif, flux: calques.flux && !corpus?.fictif, vehicules: true, seul: moment ? moment.flux ?? null : fluxOuvert ? [fluxOuvert.id] : null, trajet: fluxOuvert ? trajet : null, grave: !!moment?.grave, moment }), [date, calques, corpus, moment, fluxOuvert, trajet])

  // Récit en cours (« Raconte-moi ») : la date et la vue de la carte suivent l'étape
  const [recit, setRecit] = useState<{ id: string; pas: number } | null>(null)
  const [vue, setVue] = useState<Vue | null>(null)
  const conte = recit ? ficheDe({ kind: 'fiche', id: recit.id }, date) : null
  const etape = recit && conte?.fiche.recit ? conte.fiche.recit[recit.pas] : null
  const allerA = (id: string, pas: number, annee = date) => {
    const f = ficheDe({ kind: 'fiche', id }, annee)?.fiche.recit?.[pas]
    if (!f) return
    setJoue(false); setMoment(null); setSeul(null); setRecit({ id, pas }); if (f.date !== date) setDate(f.date)
    setVue({ cadre: f.cadre ?? [2.3, 46.6, 14] })
  }
  const choisir = (s: Selection, idFiche?: string) => {
    if (!s && (moment || fluxOuvert)) return // clic dans le vide : la fiche du moment ou du flux reste ouverte
    setRecit(null); setSeul(null); setMoment(null); if (s) setJoue(false); setSelection(s)
    const f = ficheDe(s, date)?.fiche
    if (f?.date && !pendant(f, date)) setDate(f.date)
    if (idFiche) setVue({ selection: s, point: f?.point })
  }

  return (
    <div className="app">
      <main className="zone-carte">
        {couches && corpus && <>
          <MapView couches={couches} calques={calques} selection={selection} emprise={corpus.emprise} date={date} fond={fond} vue={vue} etape={etape ?? moment} vivant={vivant} onBouge={() => { libre.current = true }}
            onSelect={choisir} onFlux={ouvrirFlux} onZoom={setZoom} />
          <RegleTemps date={date} debut={corpus.debut} fin={corpus.fin} marques={marques} onChange={changerDate} pilote={!!recit || joue || !!moment} onSaisie={() => { setJoue(false); setMoment(null) }}
            onMarque={(k) => { const m = MOMENTS.find((x) => x.date === k.date && x.titre === k.titre); if (m) { setJoue(false); ouvrir(m) } else changerDate(k.date) }}
            titre={!corpus.fictif ? 'Snapshot 0 · 0 h 00' : undefined} />
          {!corpus.fictif && <CommandesLecture joue={joue} vitesse={vitesse} neuf={neuf} basculer={basculer} setVitesse={setVitesse} />}
          {calques.flux && !corpus.fictif && <PanneauFlux date={date} moment={moment} seul={moment?.flux?.length === 1 ? moment.flux[0] : seul} ouvrir={ouvrirFlux} />}
          {!moment && !fluxOuvert && !joue && !recit && dernier?.date === date && !corpus.fictif && <button className="moment-rouvrir" onClick={() => ouvrir(dernier)}>↩ Revoir : {dernier.titre}</button>}
          {moment ? <CarteMoment moment={moment} joue={joue} suite={lancer} rester={() => { setJoue(false); setMoment(null) }} />
            : fluxOuvert && !joue ? <CarteFlux flux={fluxOuvert} trajet={trajet} date={date} choisir={(t) => ouvrirFlux(fluxOuvert.id, t)} suite={lancer} fermer={() => setSeul(null)} />
            : conte && recit
            ? <Recit trouvee={conte} pas={recit.pas} setPas={(n) => allerA(recit.id, n)} onFin={() => setRecit(null)} />
            : <Fiche selection={selection} date={date} corpus={corpus} masques={couches?.masques ?? []} onClose={() => setSelection(null)} onSelect={choisir} onRecit={(id, d) => allerA(id, 0, d)} />}
        </>}
        <MentionFond fond={fond} zoom={zoom} />
        <Entete fictif={corpus?.fictif ?? false} corpus={idCorpus} setCorpus={setIdCorpus} zoom={zoom} sansGeometrie={couches?.sansGeometrie ?? []} />
        <Barre mode={mode} setMode={setMode} calques={calques} setCalques={setCalques} valeursPresentes={valeursPresentes} />
        <FondCarte fond={fond} setFond={setFond} />
        <Legende />
        {!corpus && <div className="chargement">Chargement des tracés…</div>}
      </main>
    </div>
  )
}
