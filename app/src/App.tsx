import { useCallback, useEffect, useMemo, useState } from 'react'
import MapView, { type Calques } from './map/MapView'
import RegleTemps from './timeline/RegleTemps'
import type { Marque } from './timeline/Timeline'
import Fiche from './ui/Fiche'
import { Barre, Entete, FondCarte, Legende, type IdFond } from './ui/Commandes'
import { chargerCorpus, geometriesSeules, type Corpus, type IdCorpus } from './data/corpus'
import { construireCouches } from './engine/features'
import { couleurPour } from './theme/palettes'
import type { ModeLecture, Selection } from './types'

export default function App() {
  const [idCorpus, setIdCorpus] = useState<IdCorpus>('snapshot0')
  const [corpus, setCorpus] = useState<Corpus | null>(null)
  const [date, setDate] = useState('1945-01-01')
  const [mode, setMode] = useState<ModeLecture>('alignement')
  const [selection, setSelection] = useState<Selection>(null)
  const [zoom, setZoom] = useState(3)
  const [fond, setFond] = useState<IdFond>('plan')
  const [calques, setCalques] = useState<Calques>({
    territoires: true, frontieres: true, fronts: true, ponts: true, evenements: true, parcours: true, villes: true, decoupage: true, eaux: true, reperesModernes: false,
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

  const couches = useMemo(() => corpus
    ? construireCouches(corpus.entites, corpus.evenements, date, mode, geometriesSeules(corpus), corpus.recouvrements)
    : null, [corpus, date, mode])
  const valeursPresentes = useMemo(() => [...new Set((couches?.territoires.features ?? [])
    .map((f) => String(f.properties?.valeur_mode ?? '')))].sort((a, b) => (a === '' ? 1 : b === '' ? -1 : a.localeCompare(b))), [couches])
  const marques: Marque[] = useMemo(() => (corpus?.evenements ?? []).map((e) => ({
    date: e.date_precise, titre: e.titre, couleur: couleurPour('categorie', e.categories[0] ?? 'autre'),
  })), [corpus])
  const changerDate = useCallback((d: string) => setDate(d), [])

  return (
    <div className="app">
      <main className="zone-carte">
        {couches && corpus && <>
          <MapView couches={couches} calques={calques} selection={selection} emprise={corpus.emprise} date={date}
            onSelect={setSelection} onZoom={setZoom} />
          <RegleTemps date={date} debut={corpus.debut} fin={corpus.fin} marques={marques} onChange={changerDate}
            titre={!corpus.fictif ? 'Snapshot 0 · 0 h 00' : undefined} />
          <Fiche selection={selection} date={date} corpus={corpus} masques={couches?.masques ?? []} onClose={() => setSelection(null)} onSelect={setSelection} />
        </>}
        <Entete fictif={corpus?.fictif ?? false} corpus={idCorpus} setCorpus={setIdCorpus} zoom={zoom} sansGeometrie={couches?.sansGeometrie ?? []} />
        <Barre mode={mode} setMode={setMode} calques={calques} setCalques={setCalques} valeursPresentes={valeursPresentes} />
        <FondCarte fond={fond} setFond={setFond} />
        <Legende />
        {!corpus && <div className="chargement">Chargement des tracés…</div>}
      </main>
    </div>
  )
}
