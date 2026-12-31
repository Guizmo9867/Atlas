import { useEffect, useRef, useState } from 'react'
import { ANNEE, force, jourDe, NIVEAUX, type Acteur, type Moment, type Moyen } from './donnees'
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
      if (!boite.current?.matches(':hover, :focus-within')) passe += Math.min(100, ms - avant)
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
      <LegendeScene moment={moment} />
      <p className={`niveau-vrai ${moment.niveau}`}>{NIVEAUX[moment.niveau]}</p>
      <p className="fr-sources">Source{moment.sources.length > 1 ? 's' : ''} : {moment.sources.map((k, i) => { const s = ANNEE.sources[k]
        return <span key={k}>{i > 0 && ' · '}{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a> : s.titre}</span> })}</p>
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

/** Ce qui bouge à cette date : un flux par ligne, avec son moyen de transport. Cliquer = ne garder que lui. */
export function PanneauFlux({ date, seul, moment, setSeul }: { date: string; seul: string | null; moment: Moment | null; setSeul: (id: string | null) => void }) {
  const [replie, setReplie] = useState(false)
  const j = jourDe(date)
  const actifs = ANNEE.flux.map((f) => ({ f, t: f.trajets.filter((x) => force(x, j) > 0.03).sort((a, b) => force(b, j) - force(a, j)) })).filter((x) => x.t.length && (!moment?.flux || moment.flux.includes(x.f.id)))
  if (!actifs.length || moment?.grave) return null
  const court = actifs.length > 3 ? 1 : 2 // beaucoup de flux à la fois : une ligne chacun
  return (
    <section className="flux-panneau" aria-label="Ce qui bouge">
      <button className="flux-titre" onClick={() => setReplie(!replie)} aria-expanded={!replie}>Ce qui bouge<span>{replie ? '▸' : '▾'}</span></button>
      {!replie && actifs.map(({ f, t }) => { const choisi = seul === f.id
        return <button key={f.id} className={`flux-ligne ${seul && !choisi ? 'pale' : ''}`} aria-pressed={choisi} onClick={() => setSeul(choisi ? null : f.id)}>
          <b style={{ borderColor: f.c }}>{f.nom}</b>
          {f.pourquoi && <span className="flux-pourquoi">{f.pourquoi}</span>}
          {(choisi ? t : t.slice(0, court)).map((x) => <span key={x.nom} className="flux-trajet"><Vehicule m={x.m} c={f.c} />{x.nom}</span>)}
          {!choisi && t.length > court && <small>et {t.length - court} autre{t.length > court + 1 ? 's' : ''}</small>}
          {choisi && <span className="flux-detail">{f.texte} {nb(f.chiffre)}</span>}
        </button> })}
      {!replie && <p>{moment?.flux ? '' : seul ? 'Clique encore pour tout revoir.' : 'Clique sur un flux pour ne voir que lui.'} Trajets estimés, véhicules imaginés.</p>}
    </section>
  )
}
