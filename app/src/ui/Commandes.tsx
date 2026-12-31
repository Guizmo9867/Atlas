import { useEffect, useState, type ReactNode } from 'react'
import type { Calques } from '../map/MapView'
import type { ModeLecture } from '../types'
import { LIBELLES, LISERES, couleurPour, SANS_VALEUR } from '../theme/palettes'
import { LISTE_CORPUS, type IdCorpus } from '../data/corpus'

// Commandes posées autour de la carte (remplacent l'ancien volet de gauche).
// Vocabulaire verrouillé : couche = sujet · calque = ce qui est dessiné · filtre = lesquels on garde
// · mode de lecture = comment on colorie (palette = sa légende) · fond de carte = l'image du dessous.

const MODES: { id: ModeLecture | string; nom: string; aide: string; pret: boolean }[] = [
  { id: 'souverainete', nom: 'Souveraineté', aide: 'À qui le territoire appartient légalement.', pret: true },
  { id: 'controle', nom: 'Contrôle effectif', aide: 'Qui tient réellement le terrain.', pret: true },
  { id: 'alignement', nom: 'Alignements', aide: 'Dans quel camp se trouve le territoire.', pret: true },
  { id: 'infrastructures', nom: 'Infrastructures', aide: 'plus tard', pret: false },
  { id: 'flux', nom: 'Flux', aide: 'plus tard', pret: false },
]
const COUCHES = [
  { nom: 'Territoires', aide: 'frontières, contrôle, fronts', pret: true },
  { nom: 'Infrastructures', aide: 'ponts, ports, rail, routes — plus tard', pret: false },
  { nom: 'Transport', aide: 'plus tard', pret: false },
  { nom: 'Migrations', aide: 'plus tard', pret: false },
  { nom: 'Criminalité', aide: 'plus tard', pret: false },
]
const CALQUES: { cle: keyof Calques | null; nom: string; aide?: string }[] = [
  { cle: 'territoires', nom: 'Territoires', aide: 'les aplats de couleur' },
  { cle: 'frontieres', nom: 'Frontières' },
  { cle: 'fronts', nom: 'Lignes de front' },
  { cle: 'frontEstime', nom: 'Avancée des fronts', aide: 'janvier à mai 1945, estimée entre les dates connues' },
  { cle: 'flux', nom: 'Flux', aide: 'gens et vivres en 1945 ; véhicules imaginés' },
  { cle: 'villes', nom: 'Villes', aide: 'capitales, puis grandes villes en zoomant' },
  { cle: 'decoupage', nom: 'Découpage administratif', aide: 'régions, puis départements en zoomant' },
  { cle: 'eaux', nom: 'Mers, lacs et fleuves', aide: 'leurs noms (Natural Earth)' },
  { cle: 'faits', nom: 'Faits et lieux des fiches', aide: 'points rouges : un fait du mois' },
  { cle: 'rail', nom: 'Voies ferrées et gares', aide: 'France, en zoomant' },
  { cle: 'ponts', nom: 'Ponts' },
  { cle: 'evenements', nom: 'Pastilles d’événements' },
  { cle: 'parcours', nom: 'Parcours', aide: 'routes suivies' },
]
const FILTRES = [
  { nom: 'Événements militaires' }, { nom: 'Événements politiques' },
  { nom: 'Événements humains', aide: 'réfugiés, déportations…' },
  { nom: 'Micro-histoire', aide: 'petits événements locaux' },
]
// Fond de carte : le support visuel, séparé des données historiques.
// Règle (Ether, 30/09) : pas de mensonge visuel. Aérien et satellite historiques ne s'affichent que là où
// une image existe pour la date et la zone ; ailleurs, l'Atlas garde automatiquement Plan ou Relief.
export type IdFond = 'plan' | 'relief' | 'naturel' | 'aerien' | 'satellite' | 'carte_epoque' | 'reconstitue'
const FONDS: { id: IdFond; nom: string; aide: string; pret: boolean; apercu: string }[] = [
  { id: 'plan', nom: 'Plan', aide: 'terres et mers, sans frontières modernes', pret: true, apercu: 'linear-gradient(135deg,#dfe7ec 0 45%,#ebe5d4 45%)' },
  { id: 'relief', nom: 'Relief', aide: 'montagnes ombrées — bientôt', pret: false, apercu: 'radial-gradient(circle at 35% 40%,#f3efe6 0 18%,#c9c0ad 40%,#e8e2d2 70%)' },
  { id: 'reconstitue', nom: 'Satellite simulé', aide: 'champs, forêts, villes ; de près, vraies photos en France, Suisse et Espagne', pret: true, apercu: 'linear-gradient(135deg,#3f5733 0 30%,#b3a873 30% 62%,#a09a90 62% 74%,#7f9456 74%)' },
  { id: 'naturel', nom: 'Vue naturelle', aide: 'montagnes, plaines vertes, déserts (sans villes ni champs)', pret: true, apercu: 'linear-gradient(135deg,#6f8f5a 0 35%,#c8b27e 35% 60%,#8aa8c4 60%)' },
  { id: 'aerien', nom: 'Aérien historique', aide: 'photos d’époque, par endroits — plus tard', pret: false, apercu: 'linear-gradient(135deg,#5d5a52,#9a958a 50%,#6b6860)' },
  { id: 'satellite', nom: 'Satellite historique', aide: 'dès 1960 environ, par endroits — plus tard', pret: false, apercu: 'linear-gradient(135deg,#2c3a2a,#5b6a4a 50%,#1f3448)' },
  { id: 'carte_epoque', nom: 'Carte d’époque', aide: 'carte scannée superposée — plus tard', pret: false, apercu: 'linear-gradient(135deg,#e9dcb8,#cdb88a 50%,#e3d3a8)' },
]

type Pop = 'mode' | 'couches' | 'calques' | 'filtres' | null

function Interrupteur({ on, actif = true, onClick }: { on: boolean; actif?: boolean; onClick?: () => void }) {
  return <button className={`interrupteur ${on ? 'on' : ''}`} disabled={!actif} onClick={onClick} role="switch" aria-checked={on} />
}
function Ligne({ nom, aide, children, actif = true }: { nom: string; aide?: string; children: ReactNode; actif?: boolean }) {
  return <div className={`cmd-ligne ${actif ? '' : 'bientot'}`}><span>{nom}{aide && <small>{aide}</small>}</span>{children}</div>
}
const Icone = ({ d, plein }: { d: string; plein?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} />{plein && <path d={plein} fill="currentColor" />}</svg>
)

export function Barre({ mode, setMode, calques, setCalques, valeursPresentes }: {
  mode: ModeLecture; setMode: (m: ModeLecture) => void; calques: Calques; setCalques: (c: Calques) => void; valeursPresentes: string[]
}) {
  const [pop, setPop] = useState<Pop>(null)
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setPop(null) }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  const basculer = (p: Pop) => setPop(pop === p ? null : p)
  const nbCalques = CALQUES.filter((c) => c.cle && calques[c.cle]).length
  const totalCalques = CALQUES.filter((c) => c.cle).length
  const nomMode = MODES.find((m) => m.id === mode)?.nom ?? mode
  const auj = calques.reperesModernes

  return <>
    {pop && <div className="cmd-pop">
      {pop === 'mode' && <>
        <h4>Mode de lecture</h4>
        <p className="cmd-question">Comment veux-tu lire la carte ?</p>
        {MODES.map((m) => (
          <button key={m.id} className={`cmd-option ${mode === m.id ? 'choisi' : ''}`} disabled={!m.pret} onClick={() => setMode(m.id as ModeLecture)}>
            <span className="puce" /><span><b>{m.nom}</b><small>{m.aide}</small></span>
          </button>
        ))}
        <h4 className="espace">Légende de ce mode</h4>
        <ul className="cmd-legende">
          {valeursPresentes.map((id) => (
            <li key={id || 'vide'}><i style={{ background: id ? couleurPour(mode, id) : SANS_VALEUR }} />{id ? (LIBELLES[id] ?? id) : (mode === 'souverainete' ? 'souveraineté non tranchée (contestée)' : 'non renseigné')}</li>
          ))}
          {mode === 'alignement' && valeursPresentes.filter((v) => LISERES[v]).map((v) => (
            <li key={`lisere-${v}`}><i style={{ background: 'transparent', border: `3px solid ${LISERES[v]}` }} />liseré : {LIBELLES[v] ?? v}</li>
          ))}
          {mode !== 'controle' && <li><i className="hachure" />hachures : tenu par un autre acteur{mode === 'alignement' ? ' (couleur de son camp)' : ''}</li>}
          {mode !== 'controle' && <li><i className="croise" />rayures croisées : contrôle réel non tranché</li>}
          <li><i className="front" />bande rouge : ligne de front</li>
        </ul>
      </>}
      {pop === 'couches' && <>
        <h4>Couches</h4>
        <p className="cmd-question">Quels types d’histoire veux-tu explorer ?</p>
        {COUCHES.map((c) => <Ligne key={c.nom} nom={c.nom} aide={c.aide} actif={c.pret}><Interrupteur on={c.pret} actif={false} /></Ligne>)}
      </>}
      {pop === 'calques' && <>
        <h4>Calques</h4>
        <p className="cmd-question">Quels éléments veux-tu voir sur la carte ?</p>
        {CALQUES.map((c) => (
          <Ligne key={c.nom} nom={c.nom} aide={c.aide} actif={!!c.cle}>
            <Interrupteur on={c.cle ? calques[c.cle] : false} actif={!!c.cle}
              onClick={() => c.cle && setCalques({ ...calques, [c.cle]: !calques[c.cle] })} />
          </Ligne>
        ))}
      </>}
      {pop === 'filtres' && <>
        <h4>Filtres</h4>
        <p className="cmd-question">Que veux-tu garder parmi ce qui est affiché ?</p>
        <p className="cmd-note">Bientôt. Exemples à définir ensemble :</p>
        {FILTRES.map((f) => <Ligne key={f.nom} nom={f.nom} aide={f.aide} actif={false}><Interrupteur on={false} actif={false} /></Ligne>)}
      </>}
    </div>}

    <div className="cmd-barre">
      <button className={`cmd-btn ${pop === 'mode' ? 'ouvert' : ''}`} onClick={() => basculer('mode')}>
        <Icone d="M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16" plein="M12 4a8 8 0 0 1 0 16z" />Mode<span className="etat">{nomMode}</span></button>
      <button className={`cmd-btn ${pop === 'couches' ? 'ouvert' : ''}`} onClick={() => basculer('couches')}>
        <Icone d="M4 6h16M4 12h16M4 18h16" />Couches<span className="etat">Territoires</span></button>
      <button className={`cmd-btn ${pop === 'calques' ? 'ouvert' : ''}`} onClick={() => basculer('calques')}>
        <Icone d="M12 4 3 9l9 5 9-5zM3 14l9 5 9-5" />Calques<span className="etat">{nbCalques} / {totalCalques}</span></button>
      <button className={`cmd-btn ${pop === 'filtres' ? 'ouvert' : ''}`} onClick={() => basculer('filtres')}>
        <Icone d="M4 5h16l-6 8v5l-4 2v-7z" />Filtres<span className="etat">aucun</span></button>
      <button className={`cmd-btn ${auj ? 'allume' : ''}`} onClick={() => { setPop(null); setCalques({ ...calques, reperesModernes: !auj }) }}
        title="Repères modernes (OpenStreetMap) par-dessus la carte historique">
        <Icone d="M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16M12 8v4l3 2" />Aujourd’hui<span className="etat">{auj ? 'allumé' : 'éteint'}</span></button>
    </div>
  </>
}

export function FondCarte({ fond, setFond }: { fond: IdFond; setFond: (f: IdFond) => void }) {
  const [ouvert, setOuvert] = useState(false)
  const actuel = FONDS.find((f) => f.id === fond)!
  return (
    <div className="fond-carte">
      {ouvert && <div className="fond-liste">
        <h4>Fond de carte</h4>
        <p className="cmd-question">Sur quel support veux-tu voir l’Atlas ?</p>
        {FONDS.map((f) => (
          <button key={f.id} className={`fond-choix ${f.id === fond ? 'choisi' : ''}`} disabled={!f.pret} onClick={() => { setFond(f.id); setOuvert(false) }}>
            <i style={{ background: f.apercu }} /><span><b>{f.nom}</b><small>{f.aide}</small></span>
          </button>
        ))}
      </div>}
      <button className="fond-carre" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert} title="Fond de carte">
        <i style={{ background: actuel.apercu }} /><span>Fond</span>
      </button>
    </div>
  )
}

export function Entete({ fictif, corpus, setCorpus, zoom, sansGeometrie }: {
  fictif: boolean; corpus: IdCorpus; setCorpus: (c: IdCorpus) => void; zoom: number; sansGeometrie: string[]
}) {
  const [ouvert, setOuvert] = useState(false)
  return (
    <div className="entete">
      <div className="entete-logo">
        <b>Atlas Eurasie</b>
        {fictif && <span className="entete-fictif">fictif</span>}
        <button className="entete-i" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert} aria-label="À propos de l’Atlas">i</button>
      </div>
      {ouvert && <div className="entete-info">
        <p>{fictif ? <span className="badge-fictif">Données 100 % fictives</span> : <span className="badge-provisoire">Tracés provisoires</span>}</p>
        {!fictif && <p>Frontières d’après OpenHistoricalMap et des cartes militaires datées, à confirmer par des sources de niveau A ou B.</p>}
        <h4>Petit lexique</h4>
        <dl className="lexique">
          <div><dt>Mode de lecture</dt><dd>comment la carte est coloriée</dd></div>
          <div><dt>Couche</dt><dd>le sujet (territoires, transport…)</dd></div>
          <div><dt>Calque</dt><dd>ce qui est dessiné (frontières, villes…)</dd></div>
          <div><dt>Filtre</dt><dd>lesquels on garde parmi ce qui est dessiné</dd></div>
          <div><dt>Fond de carte</dt><dd>l’image du dessous (plan, relief…)</dd></div>
        </dl>
        <h4>Pour l’équipe</h4>
        {LISTE_CORPUS.map((c) => (
          <label key={c.id} className="entete-corpus">
            <input type="radio" name="corpus" checked={corpus === c.id} onChange={() => setCorpus(c.id)} />
            <span>{c.nom}</span>
          </label>
        ))}
        <p className="cmd-note">Zoom : {zoom.toFixed(1).replace('.', ',')}{sansGeometrie.length > 0 ? ` · ${sansGeometrie.length} entité(s) sans tracé à cette date` : ''}</p>
      </div>}
    </div>
  )
}

/** Légende des traits (hiérarchie décidée avec Guizmo : du plus fort au plus discret). Cliquer sur un trait ouvre sa fiche et ses sources. */
const TRAITS: { nom: string; aide?: string; svg: string }[] = [
  { nom: 'Frontière d’État', aide: 'cliquer dessus : d’où vient le tracé',
    svg: '<line x1="2" y1="8" x2="42" y2="8" stroke="#fff" stroke-width="7" stroke-opacity=".75"/><line x1="2" y1="8" x2="42" y2="8" stroke="#1f1b17" stroke-width="3"/>' },
  { nom: 'Ligne de front', aide: 'cliquer dessus : fiche et sources',
    svg: '<line x1="2" y1="8" x2="42" y2="8" stroke="#8b2f2f" stroke-width="12" stroke-opacity=".28"/><line x1="2" y1="8" x2="42" y2="8" stroke="#8b2f2f" stroke-width="1.6"/>' },
  { nom: 'Zone dans un pays', aide: 'occupation, poche, zone libérée',
    svg: '<line x1="2" y1="8" x2="42" y2="8" stroke="#3d372f" stroke-width="1.3" stroke-dasharray="7 4"/>' },
  { nom: 'Région', aide: 'échelon 1, dès le zoom régional', svg: '<line x1="2" y1="8" x2="42" y2="8" stroke="#8a8377" stroke-width="1.1"/>' },
  { nom: 'Département', aide: 'échelon 2, de plus près', svg: '<line x1="2" y1="8" x2="42" y2="8" stroke="#9c968a" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="0.1 4"/>' },
  { nom: 'Voie ferrée', aide: 'France, en zoomant ; les gares de plus près', svg: '<line x1="2" y1="8" x2="42" y2="8" stroke="#4b4f5a" stroke-width="1.6"/><path d="M8 4v8M16 4v8M24 4v8M32 4v8M40 4v8" stroke="#4b4f5a" stroke-width="1.2"/>' },
  { nom: 'Côte', svg: '<line x1="2" y1="8" x2="42" y2="8" stroke="#5b5448" stroke-width="0.8"/>' },
]
export function Legende() {
  const [ouvert, setOuvert] = useState(false)
  return (
    <div className="legende">
      {ouvert && <div className="fond-liste legende-liste">
        <h4>Légende des traits</h4>
        {TRAITS.map((t) => (
          <div key={t.nom} className="legende-ligne">
            <svg width="44" height="16" dangerouslySetInnerHTML={{ __html: t.svg }} />
            <span><b>{t.nom}</b>{t.aide && <small>{t.aide}</small>}</span>
          </div>
        ))}
      </div>}
      <button className="fond-carre" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert} title="Légende des traits">
        <i className="legende-apercu" /><span>Légende</span>
      </button>
    </div>
  )
}

/** Ce que montre le satellite simulé, dit clairement à l'écran (pas de mensonge visuel) */
export function MentionFond({ fond, zoom }: { fond: IdFond; zoom: number }) {
  if (fond !== 'reconstitue') return null
  return <div className="mention-fond">{zoom < 7.2
    ? 'Vue simulée : champs, forêts et villes d’après des données de 1960'
    : zoom < 10.3 ? 'Vue simulée : la place des champs, forêts et villes vient de données ; parcelles, maisons et villages sont imaginés'
    : 'Vraies photos : France 1950-1965, Suisse 1946, Espagne 1956-1957. Ailleurs : vue simulée, parcelles et maisons imaginées'}</div>
}
