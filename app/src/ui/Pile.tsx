import { useState } from 'react'
import { bords } from '../engine/pile'

/** Les bords des anciennes feuilles, au-dessus de la fiche. Une dizaine s'ouvre pour montrer ses années. */
export function Bords({ annees, dessus, vue, choisir }: { annees: number[]; dessus: number; vue: number; choisir: (a: number) => void }) {
  const [ouverte, setOuverte] = useState<string | null>(null)
  const B = bords(annees, dessus).reverse() // la plus ancienne en haut, tout au fond
  return (
    <nav className="pile-bords" aria-label="Feuilles des années précédentes">
      {B.map((b, i) => {
        const fond = B.length - i, seule = b.annees.length === 1, ici = b.annees.includes(vue), depliee = !seule && ouverte === b.nom
        return (
          <div key={b.nom} className={`pile-bord ${ici ? 'ici' : ''}`} style={{ marginInline: `${Math.min(fond * 5, 30)}px` }}>
            <button onClick={() => (seule ? (setOuverte(null), choisir(ici ? dessus : b.annees[0])) : setOuverte(depliee ? null : b.nom))}
              {...(seule ? { 'aria-pressed': ici } : { 'aria-expanded': depliee })} aria-label={seule ? `Feuille de ${b.nom}` : `Années ${b.annees[0]} à ${b.annees[b.annees.length - 1]}`}>
              {seule ? b.annees[0] : b.nom}{!seule && <span aria-hidden="true">{depliee ? '▾' : '▸'}</span>}</button>
            {depliee && <div className="pile-annees">{b.annees.map((a) => <button key={a} aria-pressed={a === vue} onClick={() => choisir(a === vue ? dessus : a)}>{a}</button>)}</div>}
          </div>)
      })}
    </nav>
  )
}
