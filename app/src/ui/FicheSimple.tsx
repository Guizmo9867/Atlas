import { useState, type ReactNode } from 'react'
import type { Selection } from '../types'
import { anneeDe, completee, pileDe } from '../engine/pile'
import { Bords } from './Pile'
import { ancienne, ficheParId, selectionDe, texteDuJour, type FicheTrouvee, type LignePlaque } from '../engine/fiches'

/** Forme commune à toutes les fiches : nom et date, une phrase, trois infos, des boutons, des liens, puis le détail replié. */
export function Cadre({ type, titre, date, phrase, infos, drapeau, onClose, children, pile, passee }: {
  pile?: ReactNode; passee?: boolean; type: string; titre: string; date: string; phrase?: string; infos: [string, ReactNode][]; drapeau?: ReactNode; onClose: () => void; children?: ReactNode
}) {
  const feuille = (
    <aside className={`fiche fiche-simple ${passee ? 'passee' : ''}`}>
      <button className="fermer" onClick={onClose} aria-label="Fermer">✕</button>
      <p className="fs-type">{type}</p>
      <h2>{drapeau}{titre}</h2>
      <p className="fs-date">{date}</p>
      {phrase && <p className="fs-phrase">{phrase}</p>}
      {infos.length > 0 && <dl className="fs-infos">{infos.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
      {children}
    </aside>
  )
  return pile ? <div className="fiche-pile">{pile}{feuille}</div> : feuille
}

export function Plaque({ avant, lettres, apres, note, fond = 'noir' }: { avant: string; lettres: string; apres: string; note?: string; fond?: string }) {
  const colle = /^(\d$|-)/.test(apres)
  return <><span className={`plaque plaque-${fond}`}>{avant && `${avant} `}<b>{lettres}</b>{colle ? apres : apres && ` ${apres}`}</span>{note && <small>{note}</small>}</>
}

function Comparer({ c }: { c: NonNullable<FicheTrouvee['fiche']['comparer']> }) {
  if (c.type === 'plaques') return <div className="fs-boite"><p className="fs-petit">{c.titre}</p>
    <ul className="fs-plaques">{(c.lignes as LignePlaque[]).map((l) => <li key={l.titre}><b>{l.titre}</b><Plaque {...l} /></li>)}</ul></div>
  const L = c.lignes as [string, number | null][], max = Math.max(...L.map((l) => l[1] ?? 0))
  return <div className="fs-boite"><p className="fs-petit">{c.titre}</p><div className="fs-barres">{L.map(([nom, v]) => (
    <div key={nom}><span>{nom}</span><span>{v === null ? <em>pas de chiffre</em> : <><i style={{ width: `${Math.max(3, (v / max) * 100)}px` }} />{v.toLocaleString('fr-FR')} {c.unite}</>}</span></div>))}</div></div>
}

const mois = (d: string) => { const m = new Date(`${d}T00:00:00Z`).toLocaleDateString('fr-FR', { month: 'long', timeZone: 'UTC' }); return m[0].toUpperCase() + m.slice(1) }
const lien = (s: { titre: string; url: string }) => <a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a>

export function FicheSimple({ trouvee, date: dateJour, dateTexte, drapeau, technique, onClose, onSelect, onRecit }: {
  trouvee: FicheTrouvee; date: string; dateTexte: string; drapeau?: ReactNode; technique?: ReactNode; onClose: () => void; onSelect: (s: Selection, fiche: string) => void; onRecit: (id: string, date?: string) => void
}) {
  // La feuille du jour est posée sur celles des années passées ; on peut en ressortir une (Guizmo, 01/01/2027)
  const pile = pileDe(trouvee, dateJour), dessus = anneeDe(trouvee), [choisie, setChoisie] = useState<{ a: number; d: number } | null>(null)
  const sortie = choisie && choisie.d === dessus ? pile.find((x) => anneeDe(x) === choisie.a && choisie.a !== dessus) : undefined
  const { id, lot } = sortie ?? trouvee, f = sortie ? sortie.fiche : completee(pile.length ? pile : [trouvee]), date = sortie ? lot.au : dateJour
  const [compare, setCompare] = useState(false)
  const bouton = (k: string) => { const x = ficheParId(k, date, lot); return x && <button key={k} onClick={() => onSelect(selectionDe({ id: k, fiche: x }), k)}>{x.nom}</button> }
  // Une info peut ouvrir d'autres fiches (ville principale, région, départements) ; le texte n'est pas répété s'il est déjà le nom du lien
  const infos = f.infos.map(([a, v]) => {
    const t = texteDuJour(v, date), ids = f.liens?.[a] ?? []
    if (!t || !ids.length) return [a, t] as [string, ReactNode]
    return [a, <>{ficheParId(ids[0], date, lot)?.nom !== t && <span>{t}</span>}<span className="fs-liens">{ids.map(bouton)}</span></>] as [string, ReactNode]
  }).filter(([, t]) => t)
  if (f.plaque) infos.unshift(['Plaque', <Plaque {...f.plaque} />])
  return (
    <Cadre type={f.type} titre={f.nom} date={sortie ? `Feuille de ${lot.du.slice(0, 4)}` : f.date_texte ?? (ancienne(lot, date) || dateTexte)} phrase={sortie ? undefined : texteDuJour(f.phrase, date)} infos={sortie ? [] : infos} drapeau={drapeau} onClose={onClose}
      passee={!!sortie} pile={pile.length > 1 ? <Bords annees={pile.map(anneeDe)} dessus={dessus} vue={sortie ? anneeDe(sortie) : dessus} choisir={(a) => setChoisie({ a, d: dessus })} /> : undefined}>
      {sortie && <><ul className="fs-annee">{f.phrase.map(([d, t]) => <li key={d}>{f.phrase.length > 1 && <b>{mois(d)}</b>}{t}</li>)}</ul>
        {infos.length > 0 && <dl className="fs-infos">{infos.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
        <div className="fs-actions"><button onClick={() => setChoisie(null)}>Revenir à {dessus}</button></div></>}
      {(f.recit || f.comparer) && <div className="fs-actions">
        {f.recit && <button onClick={() => onRecit(id, lot.au)}>Raconte-moi</button>}
        {f.comparer && <button aria-expanded={compare} onClick={() => setCompare(!compare)}>{compare ? 'Fermer' : f.comparer.bouton}</button>}
      </div>}
      {compare && f.comparer && <Comparer c={f.comparer} />}
      {f.themes && <><p className="fs-petit">En savoir plus</p><div className="fs-themes">{f.themes.map(bouton)}</div></>}
      {f.voir.length > 0 && <div className="fs-voir">Voir aussi {f.voir.map(bouton)}</div>}
      {f.inconnu.length > 0 && <details><summary>Ce qu’on ne sait pas encore</summary><ul>{f.inconnu.map((t) => <li key={t}>{t}</li>)}</ul></details>}
      <details><summary>D’où ça vient</summary>
        {f.sources.length > 0 && <><ul>{f.sources.map((k) => <li key={k}>{lien(lot.sources[k])}{lot.sources[k].relu && <span className="fs-relu"> ✓ relu</span>}</li>)}</ul>
          <p className="fs-petit">✓ relu : contrôlé une deuxième fois. Les autres sources ont été lues une fois.</p></>}
        {technique}
      </details>
    </Cadre>
  )
}

/** Un récit, étape par étape : la carte se déplace, la route s'éclaire, une source à chaque pas. */
export function Recit({ trouvee, pas, setPas, onFin }: { trouvee: FicheTrouvee; pas: number; setPas: (n: number) => void; onFin: () => void }) {
  const R = trouvee.fiche.recit!, e = R[pas]
  return (
    <aside className="fiche fiche-recit" aria-live="polite">
      <button className="fermer" onClick={onFin} aria-label="Arrêter le récit">✕</button>
      <p className="fr-quand">{e.quand}</p>
      <h2>{e.titre}</h2>
      <p className="fs-phrase">{e.texte}</p>
      <p className="fr-sources">Source{e.sources.length > 1 ? 's' : ''} : {e.sources.map((k, i) => <span key={k}>{i > 0 && ' · '}{lien(trouvee.lot.sources[k])}</span>)}</p>
      <nav><button disabled={!pas} onClick={() => setPas(pas - 1)}>Retour</button>
        <button className="suite" onClick={() => (pas < R.length - 1 ? setPas(pas + 1) : onFin())}>{pas < R.length - 1 ? 'Suite' : 'Terminer'}</button>
        <span>{pas + 1} sur {R.length}</span></nav>
    </aside>
  )
}
