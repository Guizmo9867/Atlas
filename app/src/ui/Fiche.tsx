import type { Entite, RefSource, Selection } from '../types'
import type { Corpus } from '../data/corpus'
import { dateCourte, etatEstActif, libelleTrace, traceDuJour } from '../engine/temporal'
import { LIBELLES } from '../theme/palettes'
import { drapeauDuJour, svgDrapeau } from '../engine/drapeaux'
import { ficheDe, lettresPlaque } from '../engine/fiches'
import { Cadre, FicheSimple, Plaque } from './FicheSimple'
import type { ReactNode } from 'react'

const NOMS_PROPRIETES: Record<string, string> = {
  souverainete_id: 'Souveraineté', souverainete_revendiquee_par: 'Souveraineté revendiquée par', controle_id: 'Contrôle effectif', administration_id: 'Administration civile', alignement_id: 'Alignement',
  regime_id: 'Régime', statut_administratif: 'Statut administratif', parent_id: 'Fait partie de', note: 'Note',
  nom: 'Nom à cette date', nom_local: 'Nom sur place', importance_atlas: 'Importance dans l’Atlas', capitale: 'Capitale', roles: 'Rôles', situation: 'Situation',
  // subdivisions (lot 2.FR) : l'échelon est générique (1 = sous l'État, 2 = en dessous), le terme local est dans « Statut administratif »
  echelon: 'Échelon', niveau: 'Niveau', code: 'Code', code_systeme: 'Système de codes', chef_lieu_propose: 'Chef-lieu (référence)', chef_lieu_nom: 'Chef-lieu',
  chef_lieu_id: 'Chef-lieu (fiche ville)', departements_codes_etablis: 'Départements', reserves: 'Réserves',
}
/** Une propriété « objet » (ex. chef-lieu proposé) : on montre l'essentiel, jamais l'objet brut. */
function texteObjet(v: Record<string, unknown>): string {
  if (typeof v.nom === 'string') return v.annee_preuve ? `${v.nom} (référence ${v.annee_preuve}, à reconfirmer pour 1945)` : v.nom
  return Object.entries(v).map(([k, x]) => `${k} : ${typeof x === 'object' ? JSON.stringify(x) : String(x)}`).join(' · ')
}
const VALEURS_VILLE: Record<string, string> = {
  A: 'A · capitale (visible dès le zoom continental)', B: 'B · grande ville structurante (zoom national)', C: 'C · nœud régional (zoom régional)', D: 'D · micro-histoire (zoom local)',
  nationale: 'capitale d’État', regionale: 'capitale régionale', territoire: 'capitale du territoire',
  detruite: 'détruite (flux coupés)', evacuee: 'évacuée', 'evacuee et detruite': 'évacuée et détruite (flux coupés)',
}
const NIVEAUX: Record<string, string> = { A: 'A · primaire', B: 'B · secondaire solide', C: 'C · exploratoire' }

function Sources({ refs, corpus }: { refs: RefSource[]; corpus: Corpus }) {
  if (!refs?.length) return <p className="muet">Aucune source.</p>
  return (
    <ul className="sources">
      {refs.map((r, i) => {
        const s = corpus.sources.find((x) => x.source_id === r.source_id)
        return (
          <li key={i}>
            {s ? <span className={`niveau niveau-${s.niveau}`}>{NIVEAUX[s.niveau]}</span> : <span className="niveau niveau-X">source absente du registre</span>}
            <div className="titre-source">{s?.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a> : (s?.titre ?? r.source_id)}</div>
            {s?.institution && <div className="muet">{s.institution}</div>}
            {(r.locator || s?.locator) && <div className="muet">📍 {r.locator || s?.locator}</div>}
            {r.usage && <div>{r.usage}</div>}
          </li>
        )
      })}
    </ul>
  )
}

interface MetaGeometrie {
  statut: string; operations: string[]; precision: string; surface_km2: number
  sources: RefSource[]; points_a_verifier?: string[] | string; script?: string; zone_incertitude_km?: number
  reference_temporelle?: { snapshot: string; observation_source: string; ecart: string; etat_suivant?: string; note?: string }
}

/** D'où vient le tracé affiché : sources, opérations, points à vérifier. */
function Trace({ meta, corpus }: { meta?: MetaGeometrie; corpus: Corpus }) {
  if (!meta) return <div className="trace"><h4>Tracé</h4><p className="muet">Pas encore de géométrie.</p></div>
  return (
    <div className="trace">
      <h4>Tracé {String(meta.statut ?? '').startsWith('provisoire') && <span className="provisoire">provisoire</span>}</h4>
      <p className="muet">{meta.surface_km2 ? `${meta.surface_km2.toLocaleString('fr-FR')} km² · ` : ''}{(meta.operations ?? []).join(' → ')}
        {meta.zone_incertitude_km ? ` · incertitude ≈ ${meta.zone_incertitude_km} km` : ''}</p>
      {meta.reference_temporelle && <p className="temps">
        <strong>Dernière situation connue avant le 01/01/1945 à 00:00</strong> — source : {meta.reference_temporelle.observation_source} ({meta.reference_temporelle.ecart}).
        {meta.reference_temporelle.etat_suivant ? ` ${meta.reference_temporelle.etat_suivant}` : ''}{meta.reference_temporelle.note ? ` ${meta.reference_temporelle.note}` : ''}
      </p>}
      <Sources refs={meta.sources} corpus={corpus} />
      {meta.points_a_verifier?.length ? <>
        <h4>À vérifier</h4>
        <ul className="a-verifier">{[meta.points_a_verifier].flat().map((p, i) => <li key={i}>{p}</li>)}</ul>
      </> : null}
    </div>
  )
}

/** Ce que montre le contour à cette date (documenté, repris faute de changement connu, ou ancien à redessiner). */
function TraceDuJour({ ent, date, masque }: { ent: Entite; date: string; masque?: boolean }) {
  if (masque) return <p className="trace-statut trace-a_redessiner">Contour : pas affiché à cette date. Son ancien tracé est recouvert par des territoires mieux documentés (la frontière n'existe plus telle quelle).</p>
  const t = traceDuJour(ent, date)
  if (!t || t.statut === 'documente') return null
  return <p className={`trace-statut trace-${t.statut}`}>Contour : {libelleTrace(t.statut)}{t.depuis ? ` (dernière source au ${dateCourte(t.depuis)})` : ''}.</p>
}

/** Le drapeau à cette date, ses dates et ses sources (ou la case grise et sa raison). */
function Drapeau({ id, date }: { id: string; date: string }) {
  const d = drapeauDuJour(id, date)
  if (!d) return null
  return (
    <div className="drapeau-fiche">
      <i dangerouslySetInnerHTML={{ __html: svgDrapeau(d) }} />
      <div>
        <p>{d.montre === 'case_grise' && d.motif === 'a_dessiner' ? <strong>Drapeau pas encore dessiné. </strong> : null}{d.description}</p>
        {d.note && <p className="muet">{d.note}</p>}
        {d.sources.length > 0 && <details><summary>Sources du drapeau</summary>
          <ul className="sources">{d.sources.map((s) => <li key={s.url}><span className={`niveau niveau-${s.niveau}`}>{NIVEAUX[s.niveau]}</span> <a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a></li>)}</ul>
        </details>}
      </div>
    </div>
  )
}

const ROLES: Record<string, string> = {
  rail: 'trains', industrie: 'industrie', administration: 'administration', port_maritime: 'port de mer', port_fluvial: 'port sur le fleuve', capitale: 'capitale', frontalier: 'ville frontière',
  militaire: 'armée', aviation: 'aviation', charbon: 'charbon', base_navale: 'base navale', ferry: 'ferry', siderurgie: 'acier', construction_navale: 'chantiers navals', minerai: 'minerai',
  navigation_cotiere: 'navigation côtière', detroit: 'détroit', peche: 'pêche', transatlantique: 'lignes vers l’Amérique', base_sous_marine: 'base sous-marine', quartier_general: 'quartier général',
}
const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
const nomme = (v?: string) => (v ? LIBELLES[v] ?? majuscule(v.replace(/_/g, ' ')) : '')

export default function Fiche({ selection, date, corpus, masques = [], onClose, onSelect, onRecit }: {
  selection: Selection; date: string; corpus: Corpus; masques?: string[]; onClose: () => void; onSelect: (s: Selection, fiche?: string) => void; onRecit: (id: string, date?: string) => void
}) {
  if (!selection) return null
  const jour = new Date(`${date}T00:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/^1 /, '1er ')
  const trouvee = ficheDe(selection, date)
  const petitDrapeau = (id: string) => { const d = drapeauDuJour(id, date); return d ? <i className="fs-drapeau" dangerouslySetInnerHTML={{ __html: svgDrapeau(d) }} /> : null }
  const simple = (technique?: ReactNode, drapeau?: ReactNode) => trouvee && <FicheSimple key={trouvee.id} trouvee={trouvee} date={date} dateTexte={jour} drapeau={drapeau} technique={technique && <details className="fs-technique"><summary>Détails techniques</summary>{technique}</details>} onClose={onClose} onSelect={onSelect} onRecit={onRecit} />

  if (selection.kind === 'fiche') return simple() ?? null
  if (selection.kind === 'rail') return (
    <Cadre type={selection.quoi === 'gare' ? 'Gare' : 'Voie ferrée'} titre={selection.quoi === 'gare' ? 'Une gare en service' : 'Une voie ferrée en service'} date={jour} onClose={onClose}
      infos={[['Ouverte', `Vers ${selection.du}`], ['Fermée', selection.au > 2100 ? 'Pas de fermeture connue' : `Vers ${selection.au}`]]}>
      <details><summary>Ce qu’on ne sait pas encore</summary><ul><li>{selection.quoi === 'gare' ? 'Le nom de cette gare.' : 'Le nom de la ligne.'}</li><li>Si elle était coupée ou abîmée par la guerre à cette date.</li></ul></details>
      <details><summary>D’où ça vient</summary><p><a href="https://doi.org/10.5281/zenodo.19572031" target="_blank" rel="noreferrer">French Historical GIS, 1700-2020</a> : A. Litvine, I. Séguy, T. Thévenin et leur équipe (2026), CC BY 4.0. Les dates sont données à l’année près.</p></details>
    </Cadre>
  )
  const entiteParId = (id: string) => corpus.entites.find((e) => e.entite_id === id)
  // De quoi ça fait partie à la date affichée : si l'échelon du dessus a disparu (régions de France après mars 1946), on remonte d'un cran
  const parentEnVigueur = (id?: string | null): Entite | undefined => {
    for (let n = 0; id && n < 6; n++) {
      const e = entiteParId(id)
      if (!e || e.etats.some((x) => etatEstActif(x, date))) return e
      id = e.etats[e.etats.length - 1]?.proprietes?.parent_id
    }
    return undefined
  }
  const evenementParId = (id: string) => corpus.evenements.find((e) => e.id === id)

  if (selection.kind === 'evenement') {
    const ev = evenementParId(selection.id)
    if (!ev) return null
    return (
      <aside className="fiche">
        <button className="fermer" onClick={onClose} aria-label="Fermer">✕</button>
        <div className="surtitre">Événement · {ev.categories.join(', ')}</div>
        <h2>{ev.titre}</h2>
        <div className="meta">{dateCourte(ev.date_precise)}{ev.date_fin ? ` → ${dateCourte(ev.date_fin)}` : ''} · {ev.lieu}</div>
        <div className="pastilles-info">
          <span>{ev.niveau_importance.replace('_', ' ')}</span><span>affichage : {ev.profondeur_affichage}</span>
          <span>certitude : {ev.certitude_evenement}</span><span>sources : {ev.etat_sources}</span>
        </div>
        <p className="resume">{ev.resume}</p>
        {ev.contexte && <><h3>Contexte</h3><p>{ev.contexte}</p></>}
        {ev.deroulement && <><h3>Déroulement</h3><p>{ev.deroulement}</p></>}
        {Object.keys(ev.consequences ?? {}).length > 0 && <>
          <h3>Conséquences</h3>
          <dl>{Object.entries(ev.consequences).filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </>}
        {ev.notes_incertitude && <><h3>Incertitudes</h3><p>{ev.notes_incertitude}</p></>}
        {ev.relations.length > 0 && <>
          <h3>Liens</h3>
          <ul className="liens">{ev.relations.map((r, i) => {
            const nom = r.cible_type === 'entite' ? entiteParId(r.cible_id)?.nom : evenementParId(r.cible_id)?.titre
            return <li key={i}><em>{r.type}</em> → <button className="lien" onClick={() => onSelect({ kind: r.cible_type, id: r.cible_id } as Selection)}>{nom ?? r.cible_id}</button></li>
          })}</ul>
        </>}
        <h3>Sources</h3>
        <Sources refs={ev.sources} corpus={corpus} />
      </aside>
    )
  }

  // Une frontière : le bord commun de deux territoires. Elle n'a pas de fiche à elle ; on montre d'où vient chaque tracé.
  if (selection.kind === 'limite') {
    const cotes = selection.ids.map((id) => {
      const e = entiteParId(id)
      const etat = e?.etats.find((x) => etatEstActif(x, date))
      return { id, e, etat, nom: etat?.proprietes?.nom ?? e?.nom_court ?? e?.nom ?? id }
    })
    const technique = <>
        <p className="muet">{cotes.length > 1
          ? 'Ce trait est le bord commun des territoires ci-dessous, à la date affichée. Il vient de leurs tracés : voici d’où vient chacun.'
          : 'Ce trait est le bord de ce territoire. De l’autre côté, le territoire voisin n’est pas encore dessiné dans l’Atlas à cette date (pas encore de tracé sourcé).'}</p>
        {cotes.map((c) => (
          <div key={c.id}>
            <h3><button className="lien" onClick={() => onSelect({ kind: 'entite', id: c.id })}>{c.nom}</button></h3>
            {c.etat?.proprietes?.souverainete_id && <div className="meta">Souveraineté : {LIBELLES[c.etat.proprietes.souverainete_id] ?? c.etat.proprietes.souverainete_id}
              {c.etat.proprietes.controle_id && c.etat.proprietes.controle_id !== c.etat.proprietes.souverainete_id ? ` · contrôle : ${LIBELLES[c.etat.proprietes.controle_id] ?? c.etat.proprietes.controle_id}` : ''}</div>}
            {c.e && <TraceDuJour ent={c.e} date={date} masque={masques.includes(c.id)} />}
            {c.etat?.geometrie_ref
              ? <Trace meta={corpus.geometries[c.etat.geometrie_ref]?.properties as MetaGeometrie | undefined} corpus={corpus} />
              : <p className="muet">Pas de tracé enregistré.</p>}
          </div>
        ))}
    </>
    if (trouvee) return simple(technique)
    // Limite entre deux régions ou deux départements : pas une frontière de pays ; on dit ce qui change de chaque côté
    if (cotes.every((c) => c.e?.type_entite === 'subdivision')) {
      const cote = (id: string, nom: string) => <button key={id} className="lien" onClick={() => onSelect({ kind: 'entite', id })}>{nom}</button>
      const plaques = cotes.map((c) => lettresPlaque(c.id, date)[0])
      const departements = plaques.every(Boolean)
      const regions = [...new Set(cotes.map((c) => parentEnVigueur(c.etat?.proprietes?.parent_id)))].filter((e) => e?.type_entite === 'subdivision')
      const echelon1 = cotes.every((c) => Number((c.etat?.proprietes as Record<string, unknown> | undefined)?.niveau) === 1)
      const infos = cotes.map((c, i): [string, ReactNode] => [i ? 'Et' : 'Entre', <>{cote(c.id, c.e?.nom_court ?? c.nom)}{departements && <> · plaque <b>{plaques[i]}</b></>}</>])
      if (departements && regions.length) infos.push([regions.length > 1 ? 'Régions' : 'Région', <span className="fs-liens">{regions.map((e) => cote(e!.entite_id, e!.nom_court ?? e!.nom))}</span>])
      return (
        <Cadre type={departements ? 'Limite de départements' : echelon1 ? 'Limite de régions' : 'Limite locale'} titre={cotes.map((c) => c.e?.nom_court ?? c.nom).join(' – ')} date={jour} onClose={onClose} infos={infos}
          phrase={departements ? (regions.length > 1 ? 'Ici, on change de département et de région. Les lettres des plaques changent aussi.' : 'Ici, on change de département. Les lettres des plaques changent aussi.') : undefined}>
          <details><summary>D’où ça vient</summary>{technique}</details>
        </Cadre>
      )
    }
    return (
      <Cadre type={cotes.length > 1 ? 'Frontière' : 'Limite'} titre={cotes.map((c) => c.nom).join(' – ')} date={jour} onClose={onClose}
        infos={cotes.map((c, i): [string, ReactNode] => [i ? 'Et' : 'Entre', <button className="lien" onClick={() => onSelect({ kind: 'entite', id: c.id })}>{c.nom}</button>])}>
        <details><summary>D’où ça vient</summary>{technique}</details>
      </Cadre>
    )
  }

  const ent = entiteParId(selection.id)
  if (!ent) return null
  const actif = ent.etats.find((e) => etatEstActif(e, date))
  const technique = <>
      {actif?.proprietes?.nom && actif.proprietes.nom !== ent.nom ? <div className="meta">aujourd’hui : {ent.nom}</div> : null}
      {ent.aliases?.length ? <div className="meta">aussi : {ent.aliases.join(' · ')}</div> : null}
      <div className="meta"><code>{ent.entite_id}</code></div>
      <Drapeau id={ent.entite_id} date={date} />
      <TraceDuJour ent={ent} date={date} masque={masques.includes(ent.entite_id)} />
      <h3>Historique des états</h3>
      <ol className="etats">
        {ent.etats.map((e) => (
          <li key={e.etat_id} className={e === actif ? 'actif' : ''}>
            <div className="etat-tete">
              <strong>{e.statut.replace(/_/g, ' ')}</strong>
              {e === actif && <span className="badge">affiché</span>}
            </div>
            <div className="muet">{e.valid_from.date ? dateCourte(e.valid_from) : 'déjà en place avant l’Atlas'} → {dateCourte(e.valid_to)}</div>
            {e === actif && <>
              <dl>{Object.entries(e.proprietes ?? {}).map(([k, v]) => (
                <div key={k}><dt>{NOMS_PROPRIETES[k] ?? k}</dt><dd>{Array.isArray(v) ? v.map((x) => LIBELLES[x] ?? x).join(', ') : typeof (v as unknown) === 'object' && v ? texteObjet(v as unknown as Record<string, unknown>) : k === 'parent_id' ? (entiteParId(v)?.nom ?? v) : (k === 'importance_atlas' || k === 'capitale' || k === 'situation' ? (VALEURS_VILLE[v] ?? v) : LIBELLES[v] ?? v)}</dd></div>
              ))}</dl>
              <Sources refs={e.sources} corpus={corpus} />
              {e.geometrie_ref && <Trace meta={corpus.geometries[e.geometrie_ref]?.properties as MetaGeometrie | undefined} corpus={corpus} />}
            </>}
          </li>
        ))}
      </ol>
  </>
  const drapeau = petitDrapeau(ent.entite_id)
  if (trouvee) return simple(technique, drapeau)
  // Pas encore de fiche écrite : la même forme, remplie avec ce que l'Atlas sait déjà
  const p = (actif?.proprietes ?? {}) as Record<string, unknown>
  const texte = (k: string) => (typeof p[k] === 'string' ? (p[k] as string) : '')
  const parent = parentEnVigueur(texte('parent_id'))
  const infos: [string, ReactNode][] = []
  let type = 'Lieu'
  if (ent.type_entite === 'ville') {
    type = 'Ville'
    const pays = corpus.entites.find((e) => e.type_entite === 'territoire' && !e.etats.some((x) => x.proprietes?.parent_id) && e.etats.some((x) => etatEstActif(x, date) && x.proprietes?.souverainete_id === texte('souverainete_id')))
    if (texte('souverainete_id')) infos.push(['Pays', pays ? <button className="lien" onClick={() => onSelect({ kind: 'entite', id: pays.entite_id })}>{pays.nom_court ?? pays.nom}</button> : nomme(texte('souverainete_id'))])
    if (texte('controle_id') && texte('controle_id') !== texte('souverainete_id')) infos.push(['Tenue par', nomme(texte('controle_id'))])
    const roles = Array.isArray(p.roles) ? (p.roles as string[]) : []
    if (roles.length) infos.push(['Rôle', majuscule(roles.map((r) => ROLES[r] ?? r.replace(/_/g, ' ')).join(', '))])
  } else if (ent.type_entite === 'subdivision') {
    type = Number(p.niveau) === 2 ? 'Découpage local' : 'Région'
    const l = lettresPlaque(ent.entite_id, date)
    if (l.length) { type = 'Département'; infos.push(['Plaque', <Plaque avant="2748" lettres={l[0]} apres="2" note={`${l[0]} veut dire ${ent.nom}. 2748 est un numéro inventé.`} />]) }
    if (parent) infos.push(['Fait partie de', <button className="lien" onClick={() => onSelect({ kind: 'entite', id: parent.entite_id })}>{parent.nom_court ?? parent.nom}</button>])
    const chef = p.chef_lieu_propose as { nom?: string } | undefined
    if (chef?.nom || texte('chef_lieu_nom')) infos.push(['Ville principale', texte('chef_lieu_nom') || chef?.nom])
  } else if (ent.type_entite === 'territoire') {
    type = parent ? 'Zone' : 'Pays'
    if (parent) infos.push(['Fait partie de', <button className="lien" onClick={() => onSelect({ kind: 'entite', id: parent.entite_id })}>{parent.nom_court ?? parent.nom}</button>])
    const capitale = !parent && corpus.entites.find((e) => e.entite_id.startsWith(`ville-${ent.entite_id.split('-')[1]}-`) && e.etats.some((x) => etatEstActif(x, date) && x.proprietes?.capitale === 'nationale'))
    if (capitale) infos.push(['Capitale', <button className="lien" onClick={() => onSelect({ kind: 'entite', id: capitale.entite_id })}>{capitale.nom}</button>])
    if (texte('controle_id') && texte('controle_id') !== texte('souverainete_id')) infos.push(['Qui commande', nomme(texte('controle_id'))])
    if (texte('alignement_id') && date < '1945-09-02') infos.push(['Dans la guerre', nomme(texte('alignement_id'))])
  } else if (ent.type_entite === 'ligne_front') type = 'Ligne de front'
  return (
    <Cadre type={type} titre={actif?.proprietes?.nom ?? ent.nom} date={jour} infos={infos.slice(0, 3)} drapeau={drapeau} onClose={onClose}>
      <p className="fs-petit">L’histoire de ce lieu n’est pas encore écrite dans l’Atlas.</p>
      <details><summary>D’où ça vient</summary>{technique}</details>
    </Cadre>
  )
}
