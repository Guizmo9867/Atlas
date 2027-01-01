// Aide pour écrire un lot de fiches (un pays, une année) : une ligne par fiche, pour des différences lisibles.
import fs from 'node:fs'
export const RACINE = new URL('../../', import.meta.url).pathname
export const lire = (p) => JSON.parse(fs.readFileSync(RACINE + p, 'utf8'))
export let AN = '1945'
/** À appeler en premier pour une autre année : annee('1946') */
export const annee = (a) => { AN = a }
/** « texte » = valable dès le 1er janvier ; ['01-01', texte], ['06-01', texte]… = change dans l'année */
export const dater = (v) => (typeof v === 'string' ? [[`${AN}-01-01`, v]] : v.map(([d, t]) => [`${AN}-${d}`, t]))
export const infos = (o) => Object.entries(o).map(([k, v]) => [k, dater(v)])
export const fiche = (type, nom, phrase, i, reste) => ({ type, nom, ...(reste.entite_id ? { entite_id: reste.entite_id } : {}), phrase: dater(phrase), infos: infos(i), ...reste, voir: reste.voir ?? [], inconnu: reste.inconnu ?? [], sources: reste.sources ?? [] })
export const etape = (jour, quand, titre, texte, cadre, lieux, sources, ligne) => ({ date: `${AN}-${jour}`, quand, titre, texte, ...(cadre ? { cadre } : {}), ...(ligne ? { ligne } : {}), lieux, sources })
/** Pas de « on ne sait pas » ni de « à confirmer » à l'écran (Guizmo, 31/12/2026 et 01/01/2027) : la ligne disparaît tant que la donnée manque, et le manque va dans « Ce qu'on ne sait pas encore ». */
export const nettoyer = (f) => {
  const vide = (t) => /^On ne sait pas/.test(t), infos = []
  for (const [k, v] of f.infos) {
    const l = v.map(([d, t]) => [d, vide(t) ? '' : t]); while (l.length && !l[0][1]) l.shift()
    if (l.length) infos.push([k, l]); else { const q = `${k} : pas trouvé pour ${AN}.`; if (!f.inconnu.includes(q)) f.inconnu.push(q) }
  }
  f.infos = infos
  const note = (x) => { if (x?.note) x.note = x.note.replace(/, selon une liste à confirmer/, ', modèle probable').replace(/(Couleurs?|Modèle|Forme)( et \S+)? à confirmer/g, 'Modèle probable') }
  note(f.plaque); if (f.comparer?.type === 'plaques') f.comparer.lignes.forEach(note)
  return f
}
export function ecrire(chemin, pays, sources, fiches) {
  Object.values(fiches).forEach(nettoyer)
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
/** Sources du complément 1945 (PREUVES.md : « **CODE** · [titre](adresse) ») */
export const sourcesComplement = (dossier) => Object.fromEntries(!fs.existsSync(dossier + '/PREUVES.md') ? [] : [...fs.readFileSync(dossier + '/PREUVES.md', 'utf8').matchAll(/^\*\*([^*]+)\*\* · \[(.+?)\]\((https?:.+?)\)\s*$/gm)].map((m) => [m[1], { titre: m[2].trim(), url: m[3] }]))
/** Ajoute un bouton dans la fiche du pays (une seule ligne changée dans son fichier) : { no: 'no-reprise', … } */
export const ajouterBouton = (boutons) => {
  for (const f of fs.readdirSync(RACINE + 'data/fiches').filter((x) => /_1945\.json$/.test(x))) {
    const t = fs.readFileSync(RACINE + 'data/fiches/' + f, 'utf8'), j = JSON.parse(t), k = boutons[j.pays], x = j.fiches[j.pays]
    if (!k || !x || x.themes?.includes(k)) continue
    const debut = `  ${JSON.stringify(j.pays)}: `, ligne = t.split('\n').find((m) => m.startsWith(debut + '{')); if (!ligne) throw Error('ligne du pays ' + f)
    x.themes = [...(x.themes ?? []), k]; fs.writeFileSync(RACINE + 'data/fiches/' + f, t.replace(ligne, () => debut + JSON.stringify(x) + (ligne.endsWith(',') ? ',' : '')))
  }
}
export const L = (nom, point) => ({ nom, point })
/** Sources d'un lot sans réécrire les titres : « institution : titre », dans la langue d'origine. Seules celles citées dans les fiches sont gardées. */
export const sourcesAuto = (delta, plus = {}) => {
  const d = JSON.parse(fs.readFileSync(delta, 'utf8')), liste = Array.isArray(d) ? d : d.sources ?? Object.values(d).find(Array.isArray)
  const s = {}
  for (const x of liste) { const i = x.institution ?? '', t = (x.titre ?? '').replace(/^[a-z]{2,3}\d · /, ''); if (x.url) for (const k of (x.repere ?? x.source_id.split('-').pop()).split(' ')) s[k] = { titre: i && !t.includes(i) ? `${i} : ${t}` : t, url: x.url } }
  // sources déjà connues du registre : elles ne sont que dans PREUVES.md (« ## CODE · titre », puis l'adresse)
  const p = delta.replace(/[^/]*$/, 'PREUVES.md')
  if (fs.existsSync(p)) for (const m of fs.readFileSync(p, 'utf8').replace(/\r/g, '').matchAll(/^#+ (\S+) · (.+)\n([\s\S]*?)(?=^#+ |$(?![\s\S]))/gm)) { const u = m[3].match(/https?:\/\/[^\s)>\]]+/); if (u && !s[m[1]]) s[m[1]] = { titre: m[2].trim(), url: u[0] } }
  return { ...s, ...sourcesComplement(delta.replace(/[^/]*$/, '../COMPLEMENT_1945')), ...plus }
}
/** Lots où chaque fait a son propre code (Allemagne F001, Italie P001) : ramène ces codes à la vraie source (S001 de SOURCES.md) dans les fiches, et rend ces sources. */
export const sourcesParFait = (dossier, F, plus = {}) => {
  const lireMd = (f) => fs.readFileSync(`${dossier}/${f}`, 'utf8').replace(/\r/g, '')
  const blocs = (t) => [...t.matchAll(/^#+ ([A-Z]\d{3}) · (.+)\n([\s\S]*?)(?=^#+ |$(?![\s\S]))/gm)], url = (t) => t.match(/https?:\/\/[^\s)>\]]+/)?.[0]
  const src = { ...plus }, vers = {}
  for (const [, k, titre, corps] of blocs(lireMd('SOURCES.md'))) if (url(corps)) src[k] ??= { titre: titre.trim(), url: url(corps) }
  for (const [, k, , corps] of blocs(lireMd('PREUVES.md'))) { const s = corps.match(/\[(S\d{3})\]/)?.[1]; if (s) vers[k] = s; if (s && !src[s] && url(corps)) src[s] = { titre: corps.match(/\[S\d{3}\]\([^)]*\) · ([^\n]+)/)?.[1].trim() ?? s, url: url(corps) } }
  const relier = (l) => [...new Set(l.map((c) => { const s = vers[c] ?? c; if (!src[s]) throw Error('source absente ' + c); return s }))]
  for (const f of Object.values(F)) { f.sources = relier(f.sources); for (const r of f.recit ?? []) r.sources = relier(r.sources) }
  return src
}
/** Villes d'un pays disparu, avec le code du pays d'aujourd'hui : v('cz-prague', …) donne la fiche « cs-v-cz-prague » */
export const villesDe = (code, F) => (id, nom, phrase, i, r) => { V(id); F[`${code}-v-${id}`] = fiche('Ville', nom, phrase, i, { entite_id: `ville-${id}`, ...r }) }
/** Un territoire à part (zone, province…) avec sa propre fiche */
export const territoireDe = (code, F) => (id, entite, nom, phrase, i, r) => { F[`${code}-z-${id}`] = fiche('Territoire', nom, phrase, i, { entite_id: entite, ...r }) }
/** Source donnée par un extrait du fait (« ~premiers mots ») : on retrouve ses repères dans la fiche d'Ether */
export const parExtrait = (fichier, F) => {
  const blocs = fs.readFileSync(fichier, 'utf8').replace(/\r/g, '').split(/<a id="[^"]+"><\/a>/), codes = (x) => {
    if (x[0] !== '~') return [x]
    const b = blocs.filter((t) => t.includes(x.slice(1))); if (b.length !== 1) throw Error(`extrait trouvé ${b.length} fois : ${x}`)
    if (/\*\*bloque|\[bloque/.test(b[0])) throw Error('fait bloqué : ' + x)
    const c = [...b[0].matchAll(/\[([^\]]+)\]\(PREUVES/g)]  .map((m) => m[1]).filter((r) => r !== 'AT').slice(0, 2); if (!c.length) throw Error('sans repère : ' + x); return c }
  const tout = (l) => [...new Set(l.flatMap(codes))]
  for (const f of Object.values(F)) { f.sources = tout(f.sources); for (const r of f.recit ?? []) r.sources = tout(r.sources) }
}
let villes
/** Position d'une ville de l'Atlas : V('nl-rotterdam') */
export const V = (id) => {
  villes ??= Object.fromEntries(fs.readdirSync(RACINE + 'data/snapshot0').filter((f) => /^villes.*json$/.test(f)).flatMap((f) => lire('data/snapshot0/' + f).entites).map((e) => [e.entite_id, e.etats[0].geometrie?.coordinates]))
  const p = villes['ville-' + id]; if (!p) throw Error('ville inconnue ' + id); return p
}
/** Raccourcis d'écriture pour un pays : th = thème, ville, front = frontière, fait, pays */
export const pays = (code, territoire, nom) => {
  const F = {}
  return { F,
    pays: (phrase, i, r) => { F[code] = fiche('Pays', nom, phrase, i, { entite_id: territoire, ...r }) },
    th: (id, n, phrase, i, r) => { F[`${code}-t-${id}`] = fiche('Thème', n, phrase, i, r) },
    ville: (id, n, phrase, i, r) => { V(`${code}-${id}`); F[`${code}-${id}`] = fiche('Ville', n, phrase, i, { entite_id: `ville-${code}-${id}`, ...r }) },
    front: (id, n, autre, phrase, i, r) => { F[`${code}-f-${id}`] = fiche('Frontière', n, phrase, i, { paire: [territoire, autre], ...r }) },
    fait: (id, n, date, texte, phrase, i, r) => { F[`${code}-e-${id}`] = fiche('Fait', n, phrase, i, { date: `${AN}-${date}`, date_texte: texte, ...r }) } }
}
