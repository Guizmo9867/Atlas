import { useEffect, useRef, useState } from 'react'
import { ANNEE, force, jourDe, NIVEAUX, type Acteur, type Flux, type Moment, type Moyen } from './donnees'
import { dessinerVehicule } from './calqueVivant'
import { CAMPS, dessinerActeur } from './scene'

export const VITESSES = [1, 2, 3, 5, 10]
const lisible = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/^1 /, '1er ')
/** Espaces insécables dans les grands nombres */
const nb = (t: string) => t.replace(/(\d) (?=\d{3})/g, '$1\u00a0')

/** Le gros bouton Lecture et les vitesses, de chaque côté de la règle du temps. */
export function CommandesLecture({ joue, vitesse, neuf, basculer, setVitesse }: { joue: boolean; vitesse: number; neuf: boolean; basculer: () => void; setVitesse: (v: number) => void }) {
  return <>
    <button className={`lecture-bouton ${neuf ? 'neuf' : ''}`} onClick={basculer} aria-label={joue ? 'Pause' : 'Lecture : faire défiler le temps'}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={joue ? 'M5 3h5v18H5zM14 3h5v18h-5z' : 'M6 2.5 21 12 6 21.5z'} /></svg>{neuf && <span>Lecture</span>}
    </button>
    <div className="lecture-vitesses" role="group" aria-label="Vitesse">
      {VITESSES.map((v) => <button key={v} aria-pressed={v === vitesse} onClick={() => setVitesse(v)}
        title={v >= 5 ? 'Vite : les moments forts défilent sans pause' : 'La lecture fait une pause aux moments forts'}>×{v}</button>)}
    </div>
  </>
}

/** Carte d'un moment fort. Le compte à rebours s'arrête tant que la souris est dessus. */
export function CarteMoment({ moment, joue, suite, rester }: { moment: Moment; joue: boolean; suite: () => void; rester: () => void }) {
  const jauge = useRef<HTMLElement>(null), boite = useRef<HTMLElement>(null), rappel = useRef(suite)
  rappel.current = suite
  useEffect(() => {
    if (!joue) return
    const duree = Math.max(moment.scene ? 13 : 0, moment.puis ? moment.puis.apres + 8 : 0, moment.grave ? 15 : 7 + moment.texte.join('').length / 26) * 1000
    let passe = 0, avant = performance.now(), raf = 0
    const pas = (ms: number) => {
      if (!boite.current?.matches(':hover, :focus-within')) passe += Math.max(0, Math.min(100, ms - avant))
      avant = ms
      if (jauge.current) jauge.current.style.width = `${Math.min(100, (passe / duree) * 100)}%`
      if (passe >= duree) { rappel.current(); return }
      raf = requestAnimationFrame(pas)
    }
    raf = requestAnimationFrame(pas)
    return () => cancelAnimationFrame(raf)
  }, [moment, joue])
  return (
    <aside ref={boite} className={`fiche fiche-recit fiche-moment ${moment.grave ? 'grave' : ''}`} aria-live="polite">
      <button className="fermer" onClick={rester} aria-label="Fermer et rester ici">✕</button>
      <p className="fr-quand">{lisible(moment.date)}</p>
      <h2>{moment.titre}</h2>
      {moment.texte.map((t) => <p key={t} className="fs-phrase">{nb(t)}</p>)}
      {moment.photo && <figure className="moment-photo"><img src={import.meta.env.BASE_URL + moment.photo.src} alt={moment.photo.alt} />
        <figcaption>{moment.photo.legende} <a href={moment.photo.url} target="_blank" rel="noreferrer">{moment.photo.credit}</a></figcaption></figure>}
      <LegendeScene moment={moment} />
      <p className={`niveau-vrai ${moment.niveau}`}>{NIVEAUX[moment.niveau]}</p>
      <Sources cles={moment.sources} />
      <nav><button className="suite" onClick={suite}>Continuer{joue && <i ref={jauge} />}</button><button onClick={rester}>Rester ici</button></nav>
    </aside>
  )
}

const NOMS: Partial<Record<Acteur['m'], string>> = { sousmarin: 'Le sous-marin', paquebot: 'Le paquebot', navire: 'Le navire', pont: 'Le pont', bateau: 'Le bateau' }
/** Qui est dessiné sur la carte pendant ce moment */
function LegendeScene({ moment }: { moment: Moment }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const vus = (moment.scene ?? []).filter((a) => a.m !== 'fleche' && a.m !== 'trait').map((a) => ({ a, nom: NOMS[a.m] ?? CAMPS[a.camp].nom })).filter((x, i, t) => t.findIndex((y) => y.nom === x.nom) === i)
  useEffect(() => { ref.current?.querySelectorAll('i').forEach((el, i) => { const s = dessinerActeur(vus[i].a.m, vus[i].a.camp), k = document.createElement('canvas'); k.width = s.width; k.height = s.height; k.style.height = '26px'; k.getContext('2d')!.drawImage(s, 0, 0); el.replaceChildren(k) }) }, [moment])
  if (!vus.length) return null
  return <p className="legende-scene" ref={ref}>{vus.map((x) => <span key={x.nom}><i aria-hidden="true" />{x.nom}</span>)}<small>Dessins imaginés</small></p>
}

function Vehicule({ m, c }: { m: Moyen; c: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => { const k = dessinerVehicule(m, c); k.setAttribute('aria-hidden', 'true'); ref.current!.replaceChildren(k) }, [m, c])
  return <span className="flux-vehicule" ref={ref} />
}

const Sources = ({ cles }: { cles: string[] }) => <p className="fr-sources">Source{cles.length > 1 ? 's' : ''} : {cles.map((k, i) => { const s = ANNEE.sources[k]
  return <span key={k}>{i > 0 && ' · '}{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a> : s.titre}</span> })}</p>
const actifsDe = (f: Flux, j: number) => f.trajets.filter((x) => force(x, j) > 0.03).sort((a, b) => force(b, j) - force(a, j))

/** Fiche d'un flux, comme celle d'un moment fort : pourquoi, combien, sources. Cliquer sur un trajet = aller le voir. */
export function CarteFlux({ flux: f, trajet, date, choisir, suite, fermer }: { flux: Flux; trajet: string | null; date: string; choisir: (t: string | null) => void; suite: () => void; fermer: () => void }) {
  const t = actifsDe(f, jourDe(date))
  return (
    <aside className="fiche fiche-recit fiche-moment fiche-flux" aria-live="polite">
      <button className="fermer" onClick={fermer} aria-label="Fermer">✕</button>
      <p className="fr-quand">{lisible(date)}</p>
      <h2 style={{ borderColor: f.c }}>{f.nom}</h2>
      {f.pourquoi && <p className="flux-pourquoi">{f.pourquoi}</p>}
      <p className="fs-phrase">{f.texte}</p>
      <p className="fs-phrase"><b>{nb(f.chiffre)}</b></p>
      <div className="flux-trajets">{t.map((x) => <button key={x.nom} aria-pressed={trajet === x.nom} onClick={() => choisir(trajet === x.nom ? null : x.nom)}><Vehicule m={x.m} c={f.c} />{x.nom}</button>)}</div>
      <p className="niveau-vrai prouve">{NIVEAUX.prouve} <small>le texte et les chiffres</small></p>
      <p className="niveau-vrai estime">{NIVEAUX.estime} <small>les trajets ; véhicules imaginés</small></p>
      <Sources cles={f.sources} />
      <nav><button className="suite" onClick={suite}>Continuer</button><button onClick={fermer}>Rester ici</button></nav>
    </aside>
  )
}

/** Ce qui bouge à cette date : une ligne par flux. Le détail est dans la fiche du flux (clic ici ou sur la carte). */
export function PanneauFlux({ date, seul, moment, ouvrir }: { date: string; seul: string | null; moment: Moment | null; ouvrir: (id: string | null) => void }) {
  const [replie, setReplie] = useState(false)
  const j = jourDe(date)
  const actifs = ANNEE.flux.map((f) => ({ f, t: actifsDe(f, j) })).filter((x) => x.t.length && (!moment?.flux || moment.flux.includes(x.f.id)))
  if (!actifs.length || moment?.grave) return null
  return (
    <section className="flux-panneau" aria-label="Ce qui bouge">
      <button className="flux-titre" onClick={() => setReplie(!replie)} aria-expanded={!replie}>Ce qui bouge<span>{replie ? '▸' : '▾'}</span></button>
      {!replie && actifs.map(({ f, t }) => <button key={f.id} className={`flux-ligne ${seul && seul !== f.id ? 'pale' : ''}`} aria-pressed={seul === f.id} onClick={() => ouvrir(seul === f.id && !moment ? null : f.id)}>
        <b style={{ borderColor: f.c }}>{f.nom}</b>
        <span className="flux-trajet">{[...new Set(t.map((x) => x.m))].map((m) => <Vehicule key={m} m={m} c={f.c} />)}</span>
      </button>)}
      {!replie && <p>Clique sur un flux, ici ou sur la carte, pour le comprendre.</p>}
    </section>
  )
}
