// Tous les lieux de l'Atlas qui n'avaient pas de fiche en 1945 (villes, régions) : plus aucun clic sur un lieu vide (Guizmo, 01/01/2027).
// À relancer APRÈS les fiches des pays : il ne remplit que ce qui manque. Usage : node outils/fiches/lieux_1945.mjs <dossier des lots d'Ether>
// La base vient de l'Atlas (rôle, nom, pays) ; les faits datés viennent des livraisons d'Ether, sans les points « bloque ».
import fs from 'node:fs'
import { RACINE, lire, dater, infos as enInfos, ecrire, sourcesAuto } from './commun.mjs'
const LOTS = process.argv[2], D = '1945-01-01', FIN = '1945-12-31'
const json = (d) => fs.readdirSync(RACINE + d).filter((f) => f.endsWith('.json')).map((f) => [f, lire(`${d}/${f}`)])
// --- ce qui existe ---
const ENT = new Map()
for (const [, j] of [...json('data/snapshot0'), ...json('data/chronologie')]) for (const e of j.entites ?? []) if (e?.entite_id && !ENT.has(e.entite_id)) ENT.set(e.entite_id, e)
const ficheDe = new Map(), lots = {}
for (const [f, j] of json('data/fiches')) if (/_1945\.json$/.test(f) && !/^(lieux|reprise)_/.test(f)) { lots[j.pays] = j; for (const [id, x] of Object.entries(j.fiches)) if (x.entite_id) ficheDe.set(x.entite_id, { id, pays: j.pays }) }
const registre = Object.fromEntries(lire('data/sources/atlas_registre_sources.json').sources.map((s) => [s.source_id, s]))
const actifs = (e) => e.etats.filter((s) => (s.valid_from?.date || '0') <= FIN && (s.valid_to?.date || '9') > D)
const SRC = {}, F = {}
const sourceAtlas = (e) => {
  const l = actifs(e).flatMap((s) => s.sources ?? []).filter((s) => registre[s.source_id]?.url)
  const s = l.find((x) => /preuve/.test(x.usage ?? '')) ?? l.find((x) => x.source_id !== 'src-wikidata') ?? l[0]
  if (!s) return []
  const r = registre[s.source_id]; SRC[s.source_id] = { titre: r.institution && !r.titre.includes(r.institution) ? `${r.institution} : ${r.titre}` : r.titre, url: r.url }
  return [s.source_id]
}
// --- pays : [de quoi, fiche, nom court] ---
const P = { ad: ['d’Andorre', 'ad', 'Andorre'], al: ['d’Albanie', 'al', 'Albanie'], at: ['d’Autriche', 'at', 'Autriche'], be: ['de Belgique', 'be', 'Belgique'], bg: ['de Bulgarie', 'bg', 'Bulgarie'], ch: ['de Suisse', 'ch', 'Suisse'], cz: ['de Tchéquie', 'cs', 'Tchécoslovaquie'], sk: ['de Slovaquie', 'cs', 'Tchécoslovaquie'], de: ['d’Allemagne', 'de', 'Allemagne'], dk: ['du Danemark', 'dk', 'Danemark'], es: ['d’Espagne', 'es', 'Espagne'], fi: ['de Finlande', 'fi', 'Finlande'], fr: ['de France', 'fr', 'France'], gb: ['du Royaume-Uni', 'gb', 'Royaume-Uni'], gr: ['de Grèce', 'gr', 'Grèce'], hu: ['de Hongrie', 'hu', 'Hongrie'], ie: ['d’Irlande', 'ie', 'Irlande'], is: ['d’Islande', 'is', 'Islande'], it: ['d’Italie', 'it', 'Italie'], lu: ['du Luxembourg', 'lu', 'Luxembourg'], mn: ['de Mongolie', 'mn', 'Mongolie'], nl: ['des Pays-Bas', 'nl', 'Pays-Bas'], no: ['de Norvège', 'no', 'Norvège'], pl: ['de Pologne', 'pl', 'Pologne'], pt: ['du Portugal', 'pt', 'Portugal'], ro: ['de Roumanie', 'ro', 'Roumanie'], se: ['de Suède', 'se', 'Suède'], sm: ['de Saint-Marin', 'sm', 'Saint-Marin'], tr: ['de Turquie', 'tr', 'Turquie'] }
for (const [k, d] of Object.entries({ ba: 'de Bosnie', hr: 'de Croatie', me: 'du Monténégro', mk: 'de Macédoine', rs: 'de Serbie', si: 'de Slovénie' })) P[k] = [d + ', en Yougoslavie', 'yu', 'Yougoslavie']
const REP = { am: ['d’Arménie', 'armenie', 'Arménie'], az: ['d’Azerbaïdjan', 'azerbaidjan', 'Azerbaïdjan'], by: ['de Biélorussie', 'bielorussie', 'Biélorussie'], ee: ['d’Estonie', 'estonie', 'Estonie'], ge: ['de Géorgie', 'georgie', 'Géorgie'], kg: ['de Kirghizie', 'kirghizie', 'Kirghizie'], kz: ['du Kazakhstan', 'kazakhstan', 'Kazakhstan'], lt: ['de Lituanie', 'lituanie', 'Lituanie'], lv: ['de Lettonie', 'lettonie', 'Lettonie'], md: ['de Moldavie', 'moldavie', 'Moldavie'], ru: ['de Russie', 'rsfsr', 'Russie (RSFSR)'], tj: ['du Tadjikistan', 'tadjikistan', 'Tadjikistan'], tm: ['du Turkménistan', 'turkmenistan', 'Turkménistan'], ua: ['d’Ukraine', 'ukraine', 'Ukraine'], uz: ['d’Ouzbékistan', 'ouzbekistan', 'Ouzbékistan'] }
const ILES = { cy: ['de Chypre, une île sous autorité britannique', 'territoire-cy-chypre', 'Chypre'], mt: ['de Malte, une île sous autorité britannique', 'territoire-mt-malte', 'Malte'], gi: ['', 'territoire-gi-gibraltar', 'Gibraltar'], je: ['de Jersey, une île de la Manche', 'territoire-je-jersey', 'Jersey'], gg: ['de Guernesey, une île de la Manche', 'territoire-gg-guernesey', 'Guernesey'], fo: ['des îles Féroé', 'territoire-dk-feroe', 'Îles Féroé'] }
// Villes qui changent de pays en 1945 : au début allemandes ou tchécoslovaques
const ALL_PL = 'gliwice zabrze walbrzych elblag kedzierzyn kozle'.split(' '), ALL_RU = 'sovetsk tcherniakhovsk goussev neman baltiisk'.split(' '), CS_UA = 'mukachevo uzhhorod chop'.split(' ')
const appartenance = (c, n) => {
  if (c === 'pl' && ALL_PL.includes(n)) return ['allemande au début de l’année. Ensuite, les Polonais l’administrent', dater([['01-01', 'Allemagne'], ['08-02', 'Pologne, selon les Alliés']]), ['de', 'pl']]
  if (c === 'ru' && ALL_RU.includes(n)) return ['allemande de Prusse-Orientale. Les Soviétiques la prennent dans l’année', dater([['01-01', 'Allemagne'], ['08-02', 'Tenue par l’Union soviétique']]), ['de', 'su']]
  if (c === 'ua' && CS_UA.includes(n)) return ['de Ruthénie, tchécoslovaque sur le papier. Les Soviétiques y sont déjà', dater([['01-01', 'Tchécoslovaquie, tenue par les Soviétiques'], ['06-29', 'Union soviétique, par un traité']]), ['cs', 'su-r-ukraine']]
  if (c === 'gr' && n === 'lakki') return ['de l’île de Leros, alors italienne', dater([['01-01', 'Italie, tenue par les Allemands'], ['05-09', 'Italie, tenue par les Britanniques']]), ['it', 'gr']]
  if (c === 'hr' && n === 'pula') return ['d’Istrie, alors italienne', dater('Italie'), ['it', 'yu']]
  if (REP[c]) return [`${REP[c][0]}, en Union soviétique`, dater(REP[c][2]), ['su-r-' + REP[c][1]]]
  if (ILES[c]) return [ILES[c][0], dater(ILES[c][2]), [ficheDe.get(ILES[c][1])?.id].filter(Boolean)]
  return [P[c][0], dater(P[c][2]), [P[c][1]]]
}
const ROLES = { rail: 'une gare', industrie: 'des usines', administration: 'des bureaux de l’État', port_maritime: 'un port de mer', port_fluvial: 'un port sur le fleuve', capitale: null, frontalier: 'une frontière toute proche', militaire: 'l’armée', aviation: 'un terrain d’aviation', charbon: 'du charbon', base_navale: 'une base navale', ferry: 'des ferries', siderurgie: 'de l’acier', construction_navale: 'un chantier naval', minerai: 'du minerai', navigation_cotiere: 'des bateaux côtiers', detroit: 'un détroit', peche: 'la pêche', transatlantique: 'des bateaux pour l’Amérique', base_sous_marine: 'une base de sous-marins', quartier_general: 'un quartier général' }
const liste = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l.at(-1))
const maj = (t) => t.charAt(0).toUpperCase() + t.slice(1)
function caractere(r, n) {
  const a = (x) => r.includes(x)
  const nom = a('port_maritime') ? 'Un port de mer' : a('base_navale') ? 'Une base navale' : a('charbon') ? 'Une ville du charbon' : a('siderurgie') ? 'Une ville de l’acier' : a('port_fluvial') ? 'Un port sur le fleuve' : a('industrie') ? 'Une ville d’usines' : a('administration') ? 'Une ville d’où l’on dirige la région' : a('aviation') ? 'Un terrain d’aviation' : ''
  if (a('rail')) return nom ? `${nom}, sur une ligne de chemin de fer.` : ['Une étape sur une ligne de chemin de fer.', 'Une ville du chemin de fer.'][n % 2]
  return nom ? nom + '.' : ''
}
const ou = (de) => de.replace(/, en (Union soviétique|Yougoslavie)$/, ' ($1)').replace(/^des /, 'aux ').replace(/^du /, 'au ').replace(/^de (?=Chypre|Malte|Jersey|Guernesey|Saint-Marin)/, 'à ').replace(/^de l’île/, 'sur l’île').replace(/^(de |d’)/, 'en ').replace('en Gibraltar', 'à Gibraltar')
// Une phrase d'Ether sur le rôle de la ville, seulement si elle est simple et ne parle pas de preuve
const phraseEther = (note) => { const m = note?.match(/^Rôle dans l'Atlas \([^)]*\) : ([^.;]{15,120})\./); return m && !/^[^ ]+( [^ ]+)?,| et Atlantique|articulation|corridor|confluence|structur|pôle|point ferr|desserte|snapshot|renforc|sourc|audit|capture|certif|atlas|anticip|prouv|propos|retenu|ajout|rôle|documen|déduit|inventer|attest/i.test(m[1]) ? maj(m[1].trim()).replace(/'/g, '’') + '.' : '' }
// --- faits datés (Ether) : ville, lot, source, [[jour, texte]…] ---
const FAITS = {}
const T = (v, lot, src, l) => { for (const [d, t] of l) (FAITS[v] ??= []).push([d, t, lot, src]) }
import('./lieux_1945_faits.mjs').then(({ faits, ZONES }) => { faits(T); construire(ZONES) })

const sources = {}
const sourceLot = (lot, code) => {
  if (!sources[lot]) {
    const d = `${LOTS}/${lot}_1945`, delta = fs.readdirSync(d).find((f) => /registre.*delta\.json$/.test(f)), s = sourcesAuto(`${d}/${delta}`), lireMd = (f) => (fs.existsSync(`${d}/${f}`) ? fs.readFileSync(`${d}/${f}`, 'utf8').replace(/\r/g, '') : '')
    const blocs = (t) => [...t.matchAll(/^#+ ([A-Z]\d{3}) · (.+)\n([\s\S]*?)(?=^#+ |$(?![\s\S]))/gm)]
    for (const [, k, titre, c] of blocs(lireMd('SOURCES.md'))) { const u = c.match(/https?:\/\/[^\s)>\]]+/)?.[0]; if (u) s[k] = { titre: titre.trim(), url: u } }
    for (const [, k, , c] of blocs(lireMd('PREUVES.md'))) { const x = c.match(/\[(S\d{3})\]/)?.[1]; if (x && s[x]) s[k] = s[x] }
    sources[lot] = s
  }
  const s = sources[lot][code]; if (!s) throw Error(`source ${code} absente de ${lot}`)
  const k = `${lot.slice(0, 4)}-${code}`; SRC[k] = s; return k
}
// Provinces d'Istrie, de Zara, de Gorizia : aujourd'hui en Croatie ou en Slovénie, italiennes en 1945
const pays45 = (c, p) => (/^(hr|si)$/.test(c) && p?.parent_id?.startsWith('territoire-it') ? 'it' : c)
// --- régions ---
const GENRE = { provincia: 'Province', Bezirk: 'District', 'county borough': 'Ville-comté', 'administrative county': 'Comté', kihlakunta: 'District', District: 'District', 'arrondissement administratif': 'Arrondissement', county: 'Comté', 'county (administrative county)': 'Comté', 'län': 'Région (län)', Amtsbezirk: 'District', amt: 'Région (amt)', 'sýsla (sýslufélag)': 'Région (sýsla)', fylke: 'Région (fylke)', distrito: 'District', canton: 'Canton', 'província': 'Province', provincie: 'Province', 'kaupstaður': 'Ville à part', Distretto: 'District', province: 'Province', 'lääni': 'Province (lääni)', castello: 'Commune (castello)', 'isla (Cabildo insular)': 'Île', 'parròquia': 'Paroisse', district: 'District', syssel: 'Région (syssel)', Amt: 'District', 'distrito autónomo': 'District autonome', 'city — county of a city': 'Ville-comté' }
// Finlande : lettres d'un musée, modèle probable (Ether, PLAQUES.md)
const FI = { 'laani-uusimaa': ['U', 'Uusimaa, autour de Helsinki'], 'laani-turku-pori': ['T', 'Turku et Pori'], 'laani-hame': ['H', 'Le Häme'], 'laani-viipuri': ['Vi', 'Viipuri'], 'laani-mikkeli': ['M', 'Mikkeli'], 'laani-kuopio': ['K', 'Kuopio'], 'laani-vaasa': ['V', 'Vaasa'], 'laani-oulu': ['O', 'Oulu'], 'laani-laponie': ['L', 'La Laponie'], aland: ['ÅL', 'Les îles d’Åland'] }
const PLAQUES = json('data/plaques').map(([, j]) => j)
function construire(ZONES) {
  let n = 0
  for (const e of ENT.values()) {
    if (ficheDe.has(e.entite_id)) continue
    const act = actifs(e); if (!act.length) continue
    const [genre, c0, ...r] = e.entite_id.split('-'), slug = r.join('-'), p = act[0].proprietes ?? {}, c = genre === 'subdivision' ? pays45(c0, p) : c0
    if (genre === 'ville') {
      if (!P[c] && !REP[c] && !ILES[c]) throw Error('pays ? ' + e.entite_id)
      const roles = p.roles ?? [], [de, pays, liens] = appartenance(c, slug), faits = FAITS[`${c}-${slug}`] ?? []
      const noms = act.map((s, i) => [i ? s.valid_from.date : D, s.proprietes?.nom ?? e.nom]).filter(([, x], i, l) => !i || x !== l[i - 1][1])
      const capitale = roles.includes('capitale') || p.capitale, tete = capitale ? (REP[c] && c !== 'ru' ? `La capitale de la république ${REP[c][0].replace(/^du /, 'du ')}, en Union soviétique.` : c === 'cy' ? 'La ville principale de Chypre, une île sous autorité britannique.' : c === 'mt' ? 'La ville principale de Malte, une île sous autorité britannique.' : c === 'fo' ? 'La ville principale des îles Féroé.' : `Une ville ${de}.`) : c === 'gi' ? 'Un rocher britannique, à l’entrée de la Méditerranée.' : `Une ville ${de}.`
      const ether = phraseEther(p.note), car = caractere(roles, n++).slice(0, -1)
      const base = capitale || c === 'gi' || ether || !car || /\. /.test(de) ? `${tete} ${ether || (car && car + '.')}`.trim() : `${car}, ${ou(de)}.`
      const phrase = [[D, base]]
      for (const [d, t] of faits) if (d === '01-01') phrase[0][1] = `${tete} ${t}`; else phrase.push([`1945-${d}`, t])
      phrase.sort((a, b) => (a[0] < b[0] ? -1 : 1))
      const infos = [[REP[c] && liens.length === 1 ? 'République' : 'Pays', pays]], ici = roles.map((x) => ROLES[x]).filter(Boolean)
      if (ici.length) infos.push(['On y trouve', dater(maj(liste(ici)))])
      const change = noms.length > 1
      if (change) infos.push(['Nom', noms]); else if (noms[0][1] !== e.nom) infos.push(['Nom d’aujourd’hui', dater(e.nom)])
      F[`l-${c}-${slug}`] = { type: 'Ville', nom: change ? e.nom : noms[0][1], entite_id: e.entite_id, phrase, infos, voir: liens, inconnu: [], sources: [...new Set([...faits.map((f) => sourceLot(f[2], f[3])), ...sourceAtlas(e)])] }
    } else if (genre === 'subdivision') {
      const parent = ENT.get(p.parent_id), pa = actifs(parent ?? { etats: [] })[0]?.proprietes?.nom ?? parent?.nom, fp = ficheDe.get(p.parent_id)?.id ?? (p.parent_id?.startsWith('subdivision') ? 'l-' + p.parent_id.slice(12) : null)
      const type = GENRE[p.statut_administratif] ?? 'Région', code = PLAQUES.map((x) => x.du <= FIN && x.au > D && x.codes?.[e.entite_id]).find(Boolean)?.[0], f = { type, nom: p.nom ?? e.nom, entite_id: e.entite_id }
      const dansPays = p.parent_id?.startsWith('territoire'), cp = ILES[c]?.[0] || P[c]?.[0] || ''
      f.phrase = dater(dansPays || !pa ? `${/^Î/.test(type) ? 'Une île' : 'Une région'} ${cp}.` : `Une petite région ${cp}, à l’intérieur de : ${pa}.`)
      if (/Ville/.test(type)) f.phrase = dater(`Une ville ${cp} qui se gère seule, à part de la région autour.`)
      const modele = lots[P[c]?.[1]]?.fiches[`${P[c]?.[1]}-t-plaques`]?.plaque
      if (code && modele) f.plaque = { ...modele, lettres: code, note: `Exemple inventé. ${code} : ${f.nom}.` }
      const fin = FI[slug]; if (c === 'fi' && fin) { f.plaque = { ...modele, lettres: fin[0], apres: fin[0] === 'ÅL' ? '384' : '-731', ...(fin[0] === 'ÅL' ? { fond: 'blanc' } : {}), note: `Exemple inventé, modèle probable. ${fin[0]} : ${fin[1]}.` }; f.phrase = dater(`${fin[1]}, une région de Finlande.`) }
      const chef = p.chef_lieu_nom ?? p.chef_lieu_propose?.nom
      f.infos = [['Statut', dater(type)]]; if (chef) f.infos.push(['Ville principale', dater(chef)]); if (pa) f.infos.push(['Fait partie de', dater(pa)])
      const pt = P[c] && lots[P[c][1]]?.fiches[`${P[c][1]}-t-plaques`] ? [`${P[c][1]}-t-plaques`] : []
      f.voir = [...new Set([...(fp ? [fp] : []), ...(P[c] ? [P[c][1]] : []), ...pt])]; f.inconnu = []; f.sources = sourceAtlas(e)
      F['l-' + e.entite_id.slice(12)] = f
    }
  }
  for (const [id, z] of Object.entries(ZONES)) {
    const e = ENT.get(id); if (!e) throw Error('zone ? ' + id)
    if (ficheDe.has(id)) { console.log('zone déjà écrite :', id); continue }
    F['l-' + id.replace(/^territoire-|^ligne_/, '')] = { type: z.type, nom: z.nom, entite_id: id, phrase: dater(z.phrase), infos: enInfos(z.infos), voir: z.voir, inconnu: [], sources: sourceAtlas(e) }
  }
  // Une fiche « Les régions » par pays : on peut les ouvrir même quand leur contour manque sur la carte (Guizmo, 01/01/2027)
  const regions = {}
  for (const e of ENT.values()) {
    const [genre, c0] = e.entite_id.split('-'), p = actifs(e)[0]?.proprietes, c = pays45(c0, p)
    if (genre !== 'subdivision' || !p || Number(p.niveau) !== 1 || !p.parent_id?.startsWith('territoire') || !P[c] || GENRE[p.statut_administratif] === 'Ville-comté') continue
    const id = ficheDe.get(e.entite_id)?.id ?? 'l-' + e.entite_id.slice(12); if (c !== 'fr' && c !== 'ch') (regions[c] ??= []).push(id)
  }
  for (const [c, l] of Object.entries(regions)) {
    const nom = (k) => F[k]?.nom ?? lots[P[c][1]].fiches[k]?.nom ?? k
    F[`l-${c}-regions`] = { type: 'Régions', nom: 'Les régions', phrase: dater(`Les grandes régions ${P[c][0]}, en 1945.`), infos: [['Nombre', dater(String(l.length))]], liens: { Nombre: l.sort((a, b) => nom(a).localeCompare(nom(b), 'fr')) }, voir: [P[c][1]], inconnu: [], sources: [...new Set(l.flatMap((k) => F[k]?.sources ?? []))].slice(0, 4) }
  }
  // … et son bouton dans la fiche du pays (une seule ligne changée dans le fichier du pays)
  for (const [f, j] of json('data/fiches')) for (const c of Object.keys(regions)) if (P[c][1] === j.pays && /_1945\.json$/.test(f)) {
    const k = `l-${c}-regions`, x = j.fiches[j.pays]; if (x.themes?.includes(k)) continue
    const avant = JSON.stringify(x); x.themes = [...(x.themes ?? []), k]
    const t = fs.readFileSync(RACINE + 'data/fiches/' + f, 'utf8'), ligne = t.split('\n').find((m) => m.startsWith(`  "${j.pays}": `) && JSON.stringify(JSON.parse(m.slice(m.indexOf('{')).replace(/,$/, ''))) === avant); if (!ligne) throw Error('ligne du pays ' + f)
    fs.writeFileSync(RACINE + 'data/fiches/' + f, t.replace(ligne, () => `  "${j.pays}": ${JSON.stringify(x)}${ligne.endsWith(',') ? ',' : ''}`)); console.log('régions ajoutées :', f)
  }
  for (const v of Object.keys(FAITS)) if (!F[`l-${v}`]) console.log('fait sans ville à remplir :', v)
  for (const f of Object.values(F)) { f.voir = f.voir.filter((k) => F[k] || Object.values(lots).some((l) => l.fiches[k])); if (!f.sources.length && !f.inconnu.length) f.inconnu = ['Ce qui a changé ici pendant l’année.'] }
  ecrire('data/fiches/lieux_1945.json', 'lieux', SRC, F)
}
