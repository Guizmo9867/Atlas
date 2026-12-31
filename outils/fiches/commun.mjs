// Aide pour écrire un lot de fiches (un pays, une année) : une ligne par fiche, pour des différences lisibles.
import fs from 'node:fs'
export const RACINE = new URL('../../', import.meta.url).pathname
export const lire = (p) => JSON.parse(fs.readFileSync(RACINE + p, 'utf8'))
export const AN = '1945'
/** « texte » = valable dès le 1er janvier ; ['01-01', texte], ['06-01', texte]… = change dans l'année */
export const dater = (v) => (typeof v === 'string' ? [[`${AN}-01-01`, v]] : v.map(([d, t]) => [`${AN}-${d}`, t]))
export const infos = (o) => Object.entries(o).map(([k, v]) => [k, dater(v)])
export const fiche = (type, nom, phrase, i, reste) => ({ type, nom, ...(reste.entite_id ? { entite_id: reste.entite_id } : {}), phrase: dater(phrase), infos: infos(i), ...reste, voir: reste.voir ?? [], inconnu: reste.inconnu ?? [], sources: reste.sources ?? [] })
export const etape = (jour, quand, titre, texte, cadre, lieux, sources, ligne) => ({ date: `${AN}-${jour}`, quand, titre, texte, ...(cadre ? { cadre } : {}), ...(ligne ? { ligne } : {}), lieux, sources })
export function ecrire(chemin, pays, sources, fiches) {
  const utiles = new Set(Object.values(fiches).flatMap((f) => [...f.sources, ...(f.recit ?? []).flatMap((r) => r.sources)]))
  const s = JSON.stringify, lignes = (o) => Object.entries(o).map(([k, v]) => `  ${s(k)}: ${s(v)}`).join(',\n')
  const src = Object.fromEntries(Object.entries(sources).filter(([k]) => utiles.has(k)))
  for (const k of utiles) if (!src[k]) throw Error('source absente ' + k)
  fs.writeFileSync(RACINE + chemin, `{\n"format": "fiches-annee-1",\n"pays": ${s(pays)}, "du": "${AN}-01-01", "au": "${AN}-12-31",\n"licence": "Textes des fiches : réutilisation sur demande (voir data/fiches/LICENCE.md)",\n"sources": {\n${lignes(src)}\n},\n"fiches": {\n${lignes(fiches)}\n}\n}\n`)
  console.log(chemin, Object.keys(fiches).length, 'fiches', Object.keys(src).length, 'sources')
}
/** Sources d'un lot : adresses de la livraison d'Ether + nos titres en français ; « relu » = page relue par Claude */
export const sourcesDe = (delta, titres, relus = []) => {
  const u = Object.fromEntries(JSON.parse(fs.readFileSync(delta, 'utf8')).sources.map((s) => [s.repere, s.url]))
  return Object.fromEntries(Object.entries(titres).map(([k, titre]) => { if (!u[k]) throw Error('repère inconnu ' + k); return [k, { titre, url: u[k], ...(relus.includes(k) ? { relu: true } : {}) }] }))
}
export const L = (nom, point) => ({ nom, point })
