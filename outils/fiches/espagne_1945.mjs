// Fiches Espagne 1945, d'après la livraison d'Ether 01_lots/ESPAGNE_1945 (30/12/2026). Les points « bloque » ne sont pas affichés.
import { lire, fiche, etape, ecrire, RACINE } from './commun.mjs'
import fs from 'node:fs'
const INE = 'https://www.ine.es/inebaseweb/pdfDispacher.do?td=', BOE = 'https://www.boe.es/gazeta/dias/'
const S = {
  A2: ['La Moncloa : liste des présidents du gouvernement', 'https://www.lamoncloa.gob.es/presidente/presidentes-desde-1823/Paginas/index.aspx'],
  A8: ['Journal officiel espagnol, 1er octobre 1938', 'https://www.boe.es/diario_gazeta/comun/pdf.php?do=1&p=1938%2F10%2F01%2Fpdfs%2FBOE-1938-93.pdf#page=11'],
  A11: ['La Moncloa : le palais de Villamejor, siège du gouvernement', 'https://www.lamoncloa.gob.es/consejodeministros/referencias/paginas/2023/refc20231122.aspx?mode=Dark'],
  A13: ['Mairie de Puerto del Rosario : l’ancien nom de la ville', 'https://www.puertodelrosario.org/wp-content/uploads/CONCURSO-MURALES.pdf#page=10'],
  C1: ['Annuaire statistique espagnol 1946-1947 : les routes', INE + '163220'],
  C4: ['Annuaire statistique espagnol 1946-1947 : les chemins de fer', INE + '163222'],
  C5: ['RENFE, rapport de l’année 1945', 'https://docutren.com/pdf/memoriasRENFE/1945.pdf'],
  C6: ['Annuaire statistique espagnol 1946-1947 : les ports', INE + '163210', 1],
  C7: ['Francisco Font Betanzos : l’histoire du Plus Ultra', 'https://web.trasmeships.es/Plus_Ultra_El_buque_viajero_Francisco_Font_Betanzos', 1],
  C8: ['Trasmeships : le Ciudad de Palma', 'https://www.trasmeships.es/los-buques/ciudad-de-palma-ii/'],
  C9: ['Ferrocarriles y Tranvías, octobre 1945', 'https://docutren.com/pdf/ferrocarriles-y-tranvias/FERROCARILES-Y-TRANVIAS-1945-VOL12-N134.pdf#page=55'],
  C10: ['CROC Aspe, revue de presse 1943 à 1969', 'https://croc-aspe.com/?page_id=5365'],
  C12: ['La Vanguardia, 29 avril 1945', 'https://hemeroteca-paginas.lavanguardia.com/LVE07/HEM/1945/04/29/LVG19450429-011.pdf'],
  C18: ['Guide des trains en Espagne, septembre 1945', 'https://documentos.docutren.com/Biblioteca/GuiasHorarios/1945_SEPTIMBRE.pdf'],
  C20: ['Journal officiel espagnol, 18 décembre 1945 : travaux sur les routes', 'https://www.boe.es/diario_gazeta/comun/pdf.php?do=1&p=1945%2F12%2F18%2Fpdfs%2FBOE-1945-352.pdf#page=12'],
  C27: ['Ferrocarriles y Tranvías, décembre 1945', 'https://docutren.com/pdf/ferrocarriles-y-tranvias/FERROCARILES-Y-TRANVIAS-1945-VOL12-N136.pdf#page=61'],
  D1: ['Vía Libre : histoire du train Lusitânia', 'https://vialibre-ffe.com/pdf/Lusitania_cronologia_abreviada.pdf', 1],
  D2: ['Étude sur les travailleurs de la frontière de Gibraltar', 'https://www.degruyterbrill.com/document/doi/10.1515/9783111337937-004/pdf?licenseType=open-access#page=5'],
  D3: null, AD1: ['Étude : l’économie de l’Andorre', 'https://repositori.urv.cat/repositori/getDocument/RP%3A2975?ds=DocumentPrincipal&mime=application%2Fpdf#page=16'], AD2: ['Étude : les laissez-passer de la police espagnole', 'https://gredos.usal.es/bitstream/handle/10366/153206/PDEDGG_%C3%81lvarezSaavedraFJ_Polic%C3%ADa.pdf?isAllowed=y&sequence=1#page=362'],
  F1: ['Annuaire statistique espagnol 1946-1947 : commerce avec l’étranger', INE + '162741'],
  F2: ['Annuaire statistique espagnol 1946-1947 : autocars et camions publics', INE + '163190'],
  F4: ['Annuaire statistique espagnol 1946-1947 : véhicules inscrits', INE + '163192'],
  F8: ['Université de Salamanque : étude sur le marché noir à Almería', 'https://revistas.usal.es/uno/index.php/0213-2087/es/article/download/6029/6049#page=17'],
  F12: ['Annuaire statistique espagnol 1946-1947 : ce que le pays achète', INE + '162749'],
  S1: ['Annuaire statistique espagnol 1946-1947 : accidents de la route', INE + '163194'],
  S3: ['Memoria.cat : la grève de juin 1945 à Manresa', 'https://www.memoria.cat/vagues-fabrica-nova-manresa/explicacio-vaga/', 1],
  R1: ['Code de la route espagnol, 26 septembre 1934', BOE + '1934/09/26/pdfs/GMD-1934-269.pdf'],
  R3: ['Journal officiel espagnol, 24 mai 1945 : essence de juin', BOE + '1945/05/24/pdfs/BOE-1945-144.pdf#page=4'],
  R9: ['Direction espagnole du trafic (DGT) : les plaques de 1900 à nos jours', ''],
  R11: ['Journal officiel espagnol, 1er juin 1945 : permis de circuler', 'https://www.boe.es/diario_gazeta/comun/pdf.php?do=1&p=1945%2F06%2F01%2Fpdfs%2FBOE-1945-152.pdf#page=12'],
  R13: ['Code de la route espagnol, changements du 13 décembre 1935', BOE + '1935/12/13/pdfs/GMD-1935-347.pdf#page=9'],
  R15: ['', ''],
  R16: ['Journal officiel espagnol, 21 décembre 1944 : essence de janvier', BOE + '1944/12/21/pdfs/BOE-1944-356.pdf#page=8'],
}
const delta = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).sources : []
for (const k of ['R9', 'R15']) { const d = delta.find((x) => x.repere === k); if (d) S[k] = [k === 'R9' ? S.R9[0] : 'Journal officiel espagnol, 1941 : plaques de l’armée et des services de l’État', d.url] }
const SRC = Object.fromEntries(Object.entries(S).filter(([, v]) => v?.[1]).map(([k, v]) => [k, { titre: v[0], url: v[1], ...(v[2] ? { relu: true } : {}) }]))
const P = {
  Madrid: [-3.703, 40.417], Barcelone: [2.177, 41.383], Cadix: [-6.298, 36.535], Irun: [-1.789, 43.338], Manresa: [1.829, 41.726], Avila: [-4.696, 40.654], Canfranc: [-0.515, 42.752],
  Grado: [-6.073, 43.388], Cangas: [-6.55, 43.177], Esteban: [-6.081, 43.555], Genes: [8.93, 44.41], Siles: [-2.58, 38.39],
}
const L = (nom, p) => ({ nom, point: p })
const F = {}
const T = 'territoire-es-espagne'

F.es = fiche('Pays', 'Espagne', [['01-01', 'L’Espagne n’est pas en guerre, mais elle manque d’essence, de charbon et de pneus.'], ['12-14', 'L’année finit comme elle a commencé : trop peu d’essence, de charbon et de pneus.']],
  { Capitale: 'Madrid', 'Qui commande': 'Franco, toute l’année', 'Camions neufs inscrits': '1 174 dans l’année, pour tout le pays' },
  { entite_id: T, liens: { Capitale: ['es-madrid'] }, themes: ['es-t-route', 'es-t-camion', 'es-t-metier', 'es-t-plaques', 'es-t-essence', 'es-t-train', 'es-t-commerce', 'es-t-danger', 'es-t-noir', 'es-t-provinces'], voir: ['f-es', 'es-f-pt', 'es-e-bois'],
    inconnu: ['Combien de tonnes ont voyagé par la route : les chiffres trouvés ne comptent pas tout.', 'Combien coûtait un transport en camion pour un client.', 'Le dessin exact du drapeau en janvier : à vérifier.'], sources: ['A2', 'A11', 'F4', 'C5'],
    recit: [
      etape('01-01', 'Début janvier', 'Presque plus de charbon', 'Entre Madrid et Ávila, on utilise plus vite que prévu les trains électriques. Des trains de marchandises roulent la nuit.', [-4.2, 40.55, 2], [L('Madrid', P.Madrid), L('Ávila', P.Avila)], ['C5']),
      etape('03-13', '13 mars', 'Un nouveau car', 'Un car relie maintenant Blanes à Barcelone. Il transporte 17 436 voyageurs avant la fin de l’année.', [2.5, 41.5, 1.6], [L('Barcelone', P.Barcelone), L('Blanes', [2.79, 41.674])], ['C5']),
      etape('04-09', 'Nuit du 9 au 10 avril', 'Le port de Cadix brûle', 'Le feu gagne le quai. Un pilote éloigne à temps le navire Plus Ultra.', [-6.28, 36.54, 0.8], [L('Cadix', P.Cadix)], ['C7']),
      etape('06-01', 'Juin', 'Des camions dans les Asturies', 'Les chemins de fer envoient des camions chercher du bois dans la montagne.', [-6.3, 43.35, 1.6], [L('Cangas', P.Cangas), L('Grado', P.Grado)], ['C5']),
      etape('06-28', '28 juin', 'Des ouvrières font grève', 'À Manresa, elles demandent la même prime que des employés hommes.', [1.83, 41.73, 1], [L('Manresa', P.Manresa)], ['S3']),
      etape('10-01', 'Octobre', 'Le train de Paris', 'Une revue espagnole annonce le retour du train de jour entre Paris et Irún.', [-1.79, 43.34, 1.2], [L('Irún', P.Irun)], ['C9']),
      etape('12-14', '14 décembre', 'Canfranc sur le papier', 'L’Espagne accepte de rouvrir la ligne aux marchandises. Aucun train ne passe cette année.', [-0.5, 42.75, 1.2], [L('Canfranc', P.Canfranc)], ['C10']),
      etape('12-31', 'Fin décembre', 'Plus de pneus', 'Dans les Asturies, un ou deux camions seulement roulent encore.', [-6.3, 43.35, 1.6], [L('Grado', P.Grado)], ['C5']),
    ] })

// --- Thèmes ---
const th = (id, nom, phrase, i, r) => { F[id] = fiche('Thème', nom, phrase, i, r) }
th('es-t-route', 'Les routes', 'Les grandes routes partent de Madrid, dans six directions.',
  { 'Où elles vont': 'Irún, Barcelone et la France, Valence, Cadix, Badajoz et le Portugal, La Corogne', 'Qui les entretient': 'L’État pour les grandes, les provinces pour les petites', Autocars: '45,8 millions de voyageurs dans l’année' },
  { voir: ['es-madrid', 'es-t-camion', 'es-t-metier'], inconnu: ['L’état de chaque route.', 'Le tracé exact des routes : la carte ne les montre pas encore.'], sources: ['C1', 'C20', 'F2'] })
th('es-t-camion', 'Le camion et ses règles', 'Plus un camion est lourd, moins il a le droit d’aller vite. Avec des roues sans air, c’est deux fois moins.',
  { 'Poids maximum': '10 tonnes en tout, jusqu’à 18 avec une autorisation spéciale', Longueur: '10 mètres, jusqu’à 12 avec une autorisation spéciale', 'À peindre dessus': 'Le poids à vide et la charge maximum, des deux côtés' },
  { comparer: { bouton: 'Voir les vitesses', type: 'barres', titre: 'Vitesse maximum, selon le poids chargé', unite: 'km/h', lignes: [['3,5 à 4,5 t', 80], ['4,5 à 8 t', 60], ['Plus de 8 t', 40]] }, voir: ['es-t-metier', 'es-t-route'],
    inconnu: ['Aucun appareil qui note les heures du chauffeur n’a été trouvé dans les règles de 1945.', 'Combien d’essieux avait un camion courant.'], sources: ['R1', 'R13'] })
th('es-t-metier', 'La vie du chauffeur', 'Le chauffeur conduit, et il aide aussi à réparer.',
  { Permis: 'De 23 à 65 ans pour conduire un camion avec une petite remorque', 'Pour dormir': [['01-01', 'Pas de prix pour ce mois'], ['06-13', 'Chambre à 12,50 pesetas dans les auberges de la route']], 'Pour manger': [['01-01', 'Pas de prix pour ce mois'], ['06-13', 'Repas à 15 pesetas dans ces mêmes auberges']] },
  { voir: ['es-e-bois', 'es-e-vivres', 'es-t-camion'], inconnu: ['Combien d’heures un chauffeur de camion avait le droit de conduire.', 'Si les chauffeurs de camion dormaient dans ces auberges.', 'Combien ils gagnaient.'], sources: ['C5', 'R13', 'C18'] })
th('es-t-essence', 'L’essence et les pneus', [['01-01', 'L’essence est comptée. En janvier, un gros camion a droit à 80 litres.'], ['02-01', 'L’essence est comptée. Pas de chiffre pour ce mois.'], ['06-01', 'En juin, un gros camion n’a plus droit qu’à 60 litres.'], ['07-01', 'L’essence reste comptée. Pas de chiffre pour ce mois.']],
  { 'Avec un gazogène': [['01-01', 'Le camion peut aussi rouler au bois ou au charbon. Un gros camion a alors droit à 160 litres'], ['02-01', 'Pas de chiffre pour ce mois'], ['06-01', 'Le camion peut aussi rouler au bois ou au charbon. Un gros camion a alors droit à 120 litres'], ['07-01', 'Pas de chiffre pour ce mois']], Pneus: 'Il en manque : les cars en plus de l’été ne reviennent pas' },
  { comparer: { bouton: 'Comparer', type: 'barres', titre: 'Essence par camion, sans gazogène', unite: 'litres', lignes: [['Petit, janvier', 20], ['Petit, juin', 15], ['Moyen, janvier', 40], ['Moyen, juin', 35], ['Gros, janvier', 80], ['Gros, juin', 60]] }, voir: ['es-e-bois', 'es-t-train'],
    inconnu: ['Les litres accordés après juin.', 'Où étaient les stations-service.'], sources: ['R16', 'R3', 'C5'] })
th('es-t-train', 'Les trains', [['01-01', 'Le charbon manque. On fait rouler plus de trains électriques là où c’est possible.'], ['12-01', 'À Madrid, des trains électriques sont à l’arrêt et les réserves de charbon sont vides.']],
  { 'Voies larges': '12 775 km à la fin de l’année', 'Voies étroites': '4 782 km', 'Avec l’électricité': '638 km de voies larges à la fin de l’année' },
  { voir: ['es-canfranc', 'es-irun', 'es-t-essence'], inconnu: ['Quels trains de voyageurs ont été supprimés.', 'Le tracé exact des lignes : la carte ne les montre pas encore.'], sources: ['C5', 'C4', 'C27'] })
th('es-t-commerce', 'Les marchandises', 'Barcelone est le port où il arrive le plus de marchandises de l’étranger.',
  { 'Le pays achète': '2,1 millions de tonnes dans l’année', 'Le pays vend': '2,4 millions de tonnes dans l’année', Charbon: '54 000 tonnes achetées à l’étranger, surtout aux Britanniques' },
  { comparer: { bouton: 'Comparer les ports', type: 'barres', titre: 'Marchandises arrivées de l’étranger en 1945', unite: 't', lignes: [['Barcelone', 725463], ['Bilbao', 346930], ['Ténérife', 300537], ['Las Palmas', 249101], ['Valence', 194841], ['Málaga', 194518], ['Séville', 152826]] }, voir: ['es-barcelone', 'es-huelva', 'es-bilbao'],
    inconnu: ['Ce qui repartait des ports en camion.', 'Les tonnes transportées par la route dans tout le pays.'], sources: ['F1', 'F12', 'C6'] })
th('es-t-danger', 'Les accidents', '7 676 accidents sont comptés sur les routes et les chemins en 1945.',
  { 'Avec seulement des véhicules à moteur': '5 135 accidents' }, { voir: ['es-t-camion', 'es-t-route'], inconnu: ['Le nombre de morts : un chiffre existe, mais on ne sait pas comment il était compté.', 'Combien de camions étaient touchés.'], sources: ['S1'] })
th('es-t-noir', 'Le marché noir', 'Le marché noir a un nom : l’estraperlo. On vend en cachette de quoi manger.',
  { 'Sur la route': [['01-01', 'Pas d’exemple daté pour ce mois'], ['06-29', 'Le 29 juin, près de Baza, un transport sans papier : 43 kg de grains et 9 kg de pain'], ['07-01', 'Pas d’exemple daté pour ce mois']], 'À Almería': 'Dans l’année, 87 détenus sur 362 sont transférés pour marché noir' },
  { voir: ['es-almeria', 'es-t-essence'], inconnu: ['La taille du marché noir dans tout le pays.'], sources: ['F8'] })

// --- Provinces, plaques et chefs-lieux ---
const subs = lire('data/snapshot0/subdivisions_2-ES.json').entites
const CODES = { alava: 'VI', albacete: 'AB', alicante: 'A', almeria: 'AL', avila: 'AV', badajoz: 'BA', baleares: 'PM', barcelone: 'B', burgos: 'BU', caceres: 'CC', cadix: 'CA', 'castellon-de-la-plana': 'CS', 'ciudad-real': 'CR', cordoue: 'CO', 'la-corogne': 'C', cuenca: 'CU', gerone: 'GE', grenade: 'GR', guadalajara: 'GU', guipuscoa: 'SS', huelva: 'H', huesca: 'HU', jaen: 'J', leon: 'LE', lerida: 'L', 'la-rioja': 'LO', lugo: 'LU', madrid: 'M', malaga: 'MA', murcie: 'MU', navarre: 'NA', ourense: 'OR', asturies: 'O', palencia: 'P', 'las-palmas': 'GC', pontevedra: 'PO', salamanque: 'SA', 'santa-cruz-de-tenerife': 'TF', cantabrie: 'S', segovie: 'SG', seville: 'SE', soria: 'SO', tarragone: 'T', teruel: 'TE', tolede: 'TO', valence: 'V', valladolid: 'VA', biscaye: 'BI', zamora: 'ZA', saragosse: 'Z' }
const CHEF = { alava: 'vitoria-gasteiz', guipuscoa: 'saint-sebastien', navarre: 'pampelune', baleares: 'palma', biscaye: 'bilbao', asturies: 'oviedo', cantabrie: 'santander', 'la-rioja': 'logrono', 'las-palmas': 'las-palmas-de-gran-canaria' }
const NOMS = Object.fromEntries(fs.readdirSync(RACINE + 'data/snapshot0').filter((f) => f.endsWith('.json')).flatMap((f) => (lire('data/snapshot0/' + f).entites ?? []).map((e) => [e.entite_id, e.nom_court ?? e.nom])))
const codesCarte = {}, provinces = []
let n = 1792
for (const [slug, code] of Object.entries(CODES)) {
  const e = subs.find((x) => x.entite_id === `subdivision-es-province-${slug}` || x.entite_id === `subdivision-es-${slug}`); if (!e) throw Error(slug)
  const v = CHEF[slug] ?? slug, ville = `ville-es-${v}`, idV = `es-${v}`, idP = `es-prov-${slug}`; if (!NOMS[ville]) throw Error(ville)
  n += 29
  const nom = e.nom_court ?? e.nom, plaque = { avant: '', lettres: code, apres: `-${n}`, fond: 'blanc', note: `${code} : province ${/^[AEIOUÁÉ]/.test(nom) ? 'd’' : 'de '}${nom.replace(/^La /, 'La ')}. ${n} est un numéro inventé.` }
  codesCarte[e.entite_id] = [code]; codesCarte[ville] = [code]; provinces.push(idP)
  F[idP] = fiche('Province', nom, `Ici, une voiture ou un camion porte ${code.length > 1 ? 'les lettres' : 'la lettre'} ${code}.`, { 'Ville principale': NOMS[ville] }, { entite_id: e.entite_id, plaque, liens: { 'Ville principale': [idV] }, voir: ['es', 'es-t-plaques'], inconnu: ['Le tracé de la province en 1945 : elle n’a pas encore de contour sur la carte.'], sources: ['R1'] })
  F[idV] = fiche('Ville', NOMS[ville], `Ici, une voiture ou un camion porte ${code.length > 1 ? 'les lettres' : 'la lettre'} ${code}.`, { Province: nom }, { entite_id: ville, plaque, liens: { Province: [idP] }, voir: ['es'], sources: ['R1'] })
}
th('es-t-provinces', 'Les 50 provinces', 'Le pays est découpé en 50 provinces. Chacune a ses lettres sur les plaques.', { Provinces: 'Clique pour ouvrir' }, { liens: { Provinces: provinces }, voir: ['es-t-plaques', 'es'], inconnu: ['Leur contour en 1945 : il n’est pas encore sur la carte.'], sources: ['R1'] })
const l = (titre, lettres, apres, note, fond, avant = '') => ({ titre, avant, lettres, apres, note, fond })
th('es-t-plaques', 'Les plaques', 'Les lettres disent la province : M, c’est Madrid. Un camion a la même plaque qu’une voiture.',
  { Système: 'Des lettres pour la province, puis un numéro', Couleurs: 'Noir sur blanc pour la plupart' },
  { comparer: { bouton: 'Voir les plaques', type: 'plaques', titre: 'Tous ces numéros sont inventés.', lignes: [
    l('Voiture ou camion', 'M', '-3184', 'M : Madrid. 3184 : le numéro.', 'blanc'),
    l('Remorque', 'B', '-7592', 'Le même numéro que le camion qui la tire.', 'blanc'),
    l('Essai par un vendeur', 'M', '-100436', '1er semestre 1945 : valable six mois.', 'rouge'),
    l('Camion pas encore inscrit, conduit par un professionnel', 'MA', ' 200182', 'Avec le mot TRANSPORTE. MA : Málaga.', 'bleu'),
    l('Plaque provisoire d’un particulier', 'GU', '-17', 'GU : Guadalajara. Valable cinq jours.', 'vert'),
    l('Armée de terre', 'ET', '-213', 'ET : Ejército de Tierra, l’armée de terre.', 'blanc'),
    l('Marine', 'FN', '-307', 'FN : la marine.', 'blanc')] },
    voir: ['es-t-provinces', 'es-madrid', 't-plaques', 'pt-t-plaques'], inconnu: ['Les plaques de la police et de la Guardia Civil.', 'Les plaques des touristes et des diplomates.', 'Les couleurs des plaques de l’armée de l’air.'], sources: ['R1', 'R13', 'R9', 'R15'] })

// --- Villes : ce qu'on sait en plus ---
const plus = (id, o) => { const f = F[id]; if (!f) throw Error(id); const { phrase, infos: i, type, ...r } = o; if (type) f.type = type; if (phrase) f.phrase = fiche('', '', phrase, {}, {}).phrase; if (i) f.infos = [...fiche('', '', 'x', i, {}).infos, ...f.infos].slice(0, 3); if (r.sources) f.sources = [...new Set([...r.sources, ...f.sources])]; if (r.voir) f.voir = r.voir; if (r.inconnu) f.inconnu = r.inconnu; if (r.recit) f.recit = r.recit }
const nb = (x) => x.toLocaleString('fr-FR').replace(/ /g, ' ')
const ville = (slug, phrase, i, r) => { F['es-' + slug] = fiche(r.type ?? 'Ville', NOMS['ville-es-' + slug], phrase, i, { entite_id: 'ville-es-' + slug, ...r, type: undefined }); delete F['es-' + slug].type; F['es-' + slug] = { type: r.type ?? 'Ville', ...F['es-' + slug] } }
const PORTS = { alicante: [139025, 27736], almeria: [2208, 100656], barcelone: [725463, 241616], bilbao: [346930, 162603], cadix: [73253, 53709], 'castellon-de-la-plana': [333, 168], 'la-corogne': [32257, 8382], huelva: [111359, 513227], malaga: [194518, 123395], palma: [19900, 4717], 'las-palmas-de-gran-canaria': [249101, 174383], 'santa-cruz-de-tenerife': [300537, 135263], santander: [89454, 5409], seville: [152826, 129700], tarragone: [27980, 30552], valence: [194841, 210269], algesiras: [5627, 23055], carthagene: [48809, 64535], ferrol: [2049, 2], gijon: [113419, 266074], vigo: [57791, 10819] }
const mots = ([a, b]) => a > b * 1.3 ? 'Il arrive ici plus de marchandises qu’il n’en repart.' : b > a * 1.3 ? 'Il part d’ici plus de marchandises qu’il n’en arrive.' : 'Il arrive et il repart presque autant de marchandises.'
for (const [s, t] of Object.entries(PORTS)) {
  const i = { 'Par bateau, de l’étranger': `${nb(t[0])} tonnes arrivées, ${nb(t[1])} reparties dans l’année` }, inconnu = ['Les tonnes mois par mois.', 'Ce qui repartait en camion et ce qui repartait en train.']
  if (F['es-' + s]) plus('es-' + s, { type: 'Ville et port', phrase: mots(t), infos: i, sources: ['C6'], voir: ['es-t-commerce', 'es'], inconnu })
  else ville(s, mots(t), i, { type: 'Ville et port', voir: ['es-t-commerce', 'es'], inconnu, sources: ['C6'] })
}
plus('es-madrid', { phrase: 'Madrid est la capitale. Les grandes routes du pays commencent ici.', infos: { Rôle: 'Capitale du pays', Gouvernement: 'Il se réunit au palais de Villamejor' }, sources: ['A11', 'C20'], voir: ['es-t-route', 'es-e-chevrolet', 'es-t-train'] })
plus('es-barcelone', { phrase: 'Barcelone est le port où il arrive le plus de marchandises de l’étranger.', voir: ['es-t-commerce', 'es-e-genes', 'es-portbou'] })
plus('es-cadix', { voir: ['es-e-cadix', 'es-t-commerce'] })
plus('es-huelva', { phrase: 'Plus de 500 000 tonnes partent d’ici vers l’étranger. C’est bien plus que ce qui arrive.' })
plus('es-almeria', { voir: ['es-t-noir', 'es-t-commerce'] })
const car = (id, avec, v) => plus(id, { infos: { Autocar: `${v} voyageurs dans l’année sur la ligne ${avec}` }, sources: ['C5'] })
car('es-avila', 'vers Madrid', '7 633'); car('es-soria', 'vers Madrid', '11 306'); car('es-leon', 'vers Madrid', '2 611'); car('es-saint-sebastien', 'vers Madrid', '14 599'); car('es-huesca', 'vers Saragosse', '17 684'); car('es-saragosse', 'vers Huesca', '17 684'); car('es-gerone', 'vers Figueras', '11 517'); car('es-oviedo', 'vers Gijón', '17 151')
plus('es-avila', { phrase: 'Les trains électriques vont jusqu’ici depuis Madrid. Ils servent encore plus quand le charbon manque.', voir: ['es-t-train', 'es-madrid'] })
plus('es-oviedo', { voir: ['es-e-bois', 'es-gijon'] })
plus('es-murcie', { phrase: 'Le car vers Lorca roule moins que prévu : il manque des pneus.', infos: { 'Car de Lorca': '63 567 km faits sur 84 000 prévus' }, sources: ['C5'], voir: ['es-t-essence'] })
plus('es-castellon-de-la-plana', { phrase: 'Le car vers Vinaroz reste arrêté toute l’année.', sources: ['C5'] })
plus('es-vitoria-gasteiz', { infos: { 'Nom en 1945': 'Vitoria' } })
F['es-ferrol'].phrase = [['1945-01-01', 'En 1945, la ville s’appelle El Ferrol del Caudillo, en l’honneur de Franco.']]; F['es-ferrol'].sources.unshift('A8')
plus('es-vigo', { phrase: [['01-01', mots(PORTS.vigo)], ['08-01', 'En août, un navire sert d’hôtel flottant pendant des courses de bateaux.'], ['09-01', mots(PORTS.vigo)]], sources: ['C8'] })
ville('puerto-del-rosario', 'En 1945, la ville s’appelle Puerto Cabras. Elle change de nom en 1956.', { 'Nom en 1945': 'Puerto Cabras', Plaque: 'GC, comme toute la province de Las Palmas' }, { type: 'Ville et port', voir: ['es-prov-las-palmas'], sources: ['A13', 'R1'], inconnu: ['Quels bateaux passaient, et à quel rythme.'] })
ville('manresa', [['01-01', 'Manresa est une ville d’usines de tissu.'], ['06-28', 'Des ouvrières du tissu arrêtent le travail le 28 juin.'], ['07-01', 'Manresa est une ville d’usines de tissu.']], { Plaque: 'B, comme toute la province de Barcelone' }, { voir: ['es-e-greve', 'es-barcelone'], sources: ['S3', 'R1'], inconnu: ['Ce que les usines envoyaient par la route.'] })
ville('ibiza', [['01-01', 'Pas d’information sûre sur le port pour ce mois.'], ['04-01', 'En avril, le bateau Pedro apporte des marchandises d’Ibiza à Barcelone.'], ['05-01', 'Pas d’information sûre sur le port pour ce mois.']], { Plaque: 'PM, comme toutes les Baléares' }, { type: 'Ville et port', voir: ['es-prov-baleares', 'es-barcelone'], sources: ['C12', 'R1'], inconnu: ['Les tonnes passées par le port.'] })

// --- Passages et frontières ---
const pas = (slug, phrase, i, r) => ville(slug, phrase, i, { type: 'Ville frontière', ...r })
pas('irun', [['01-01', 'Pas d’information sûre sur le passage pour ce mois.'], ['10-01', 'Le train de jour entre Paris et Irún revient, selon une revue espagnole.']], { Entre: 'L’Espagne et la France', 'Par le train': [['01-01', 'On ne sait pas'], ['10-01', 'Rétabli en octobre']], 'En camion': 'On ne sait pas' }, { voir: ['f-es', 'hendaye'], inconnu: ['Comment les voyageurs passaient d’une gare à l’autre, entre Hendaye et Irún.', 'Quand les camions ont pu passer.'], sources: ['C9'] })
pas('portbou', 'La gare touche la France. Cette année, on ajoute un étage au bâtiment de la douane.', { Entre: 'L’Espagne et la France', 'Par le train': [['01-01', 'On ne sait pas'], ['07-10', 'Un horaire existe vers Cerbère, aucun train prouvé']], 'En camion': 'On ne sait pas' }, { voir: ['f-es', 'es-barcelone'], inconnu: ['Si des trains ont vraiment passé la frontière.'], sources: ['C5', 'C18'] })
pas('puigcerda', 'La gare est au bord de la France. On ne sait pas si les trains passent la frontière.', { Entre: 'L’Espagne et la France', 'Par le train': 'On ne sait pas', 'En camion': 'On ne sait pas' }, { voir: ['f-es'], inconnu: ['Quand le passage a rouvert.'], sources: ['C18'] })
F['es-canfranc'] = fiche('Passage', 'Canfranc', [['01-01', 'Le tunnel vers la France est muré. En janvier, la neige arrête même le train du courrier.'], ['02-01', 'Le tunnel vers la France est muré. Les trains s’arrêtent dans la montagne.'], ['12-14', 'Le 14 décembre, l’Espagne accepte de laisser passer les marchandises. Aucun train ne passe cette année.']],
  { Entre: 'L’Espagne et la France', 'Par le train': [['01-01', 'Fermé'], ['12-14', 'Accord sur le papier, toujours pas de train']], 'En camion': 'On ne sait pas si le col est ouvert' }, { point: P.Canfranc, voir: ['f-es', 'es-t-train'], inconnu: ['L’état de la route du col.'], sources: ['C10'] })
pas('valencia-de-alcantara', [['01-01', 'Le train Lusitânia, entre Madrid et Lisbonne, passe par ici.'], ['11-19', 'Le 19 novembre, le Lusitânia reste bloqué au Portugal par la pluie.'], ['11-20', 'Le train Lusitânia, entre Madrid et Lisbonne, passe par ici.']], { Entre: 'L’Espagne et le Portugal', Douane: [['01-01', 'On ne sait pas'], ['07-16', 'Contrôle dans le train, pendant qu’il roule']], 'En camion': 'On ne sait pas' }, { voir: ['pt-e-lusitania', 'es-f-pt'], inconnu: ['Le temps d’attente à la frontière.'], sources: ['D1'] })
const gareP = (slug, jour, avec, voir) => pas(slug, [['01-01', 'Pas d’information sûre sur le passage pour ce mois.'], [jour, `Le guide des trains donne des horaires vers le Portugal, par ${avec}.`]], { Entre: 'L’Espagne et le Portugal', 'Par le train': [['01-01', 'On ne sait pas'], [jour, 'Un horaire existe']], 'En camion': 'On ne sait pas' }, { voir, inconnu: ['Si chaque train prévu a vraiment roulé.'], sources: ['C18'] })
gareP('fuentes-de-onoro', '07-01', 'Vilar Formoso', ['pt-vilar-formoso', 'es-f-pt']); gareP('la-fregeneda', '06-15', 'Barca d’Alva', ['pt-barca-dalva', 'es-f-pt']); gareP('tui', '08-26', 'Valença', ['pt-valenca', 'es-f-pt'])
plus('es-badajoz', { phrase: [['01-01', 'Badajoz est tout près du Portugal. La route de Madrid à Lisbonne passe par ici.'], ['07-10', 'Le guide des trains donne des horaires de Madrid à Lisbonne, par Badajoz.']], infos: { 'En camion vers le Portugal': 'On ne sait pas' }, sources: ['C20', 'C18'], voir: ['pt-elvas', 'es-f-pt'] })
F['es-f-pt'] = fiche('Frontière', 'Espagne – Portugal', [['01-01', 'Des gares relient les deux pays. Pour les camions, on ne sait pas.'], ['07-16', 'Dans le train Lisbonne–Madrid, la douane contrôle les voyageurs pendant que le train roule.']],
  { 'Côté espagnol': 'Cinq gares', 'Côté portugais': 'Cinq gares', Camions: 'On ne sait pas' }, { paire: [T, 'territoire-pt-portugal'], liens: { 'Côté espagnol': ['es-tui', 'es-la-fregeneda', 'es-fuentes-de-onoro', 'es-valencia-de-alcantara', 'es-badajoz'], 'Côté portugais': ['pt-valenca', 'pt-barca-dalva', 'pt-vilar-formoso', 'pt-marvao', 'pt-elvas'] }, voir: ['pt-e-lusitania', 'es', 'pt'], inconnu: ['Quels postes laissaient passer les camions.', 'Le temps d’attente.'], sources: ['C5', 'C18', 'D1'] })
F['es-f-gi'] = fiche('Frontière', 'Espagne – Gibraltar', 'Beaucoup d’Espagnols vont travailler à Gibraltar et rentrent chez eux.', { Passages: 'Environ 8 000 par jour, en moyenne sur l’année' }, { paire: [T, 'territoire-gi-gibraltar'], voir: ['es-algesiras', 'es'], inconnu: ['Les horaires des contrôles.', 'Le passage des camions.'], sources: ['D2'] })
F['es-f-ad'] = fiche('Frontière', 'Espagne – Andorre', [['01-01', 'Au début de l’année, on dit cette frontière fermée. Mais des marchandises sont quand même comptées.'], ['04-01', 'Pas d’information sûre sur le passage pour ce mois.']], { 'Pour un visiteur espagnol': 'Un permis spécial, demandé au gouverneur de sa province', 'Pour les voisins de La Seu': 'Un permis de la police, avec l’avis du maire', Camions: 'On ne sait pas' }, { paire: [T, 'territoire-ad-andorre'], voir: ['ad', 'ad-sant-julia', 'es'], inconnu: ['Le jour où la frontière a rouvert.', 'Les règles pour les camions.'], sources: ['AD1', 'AD2'] })

// --- Faits ---
F['es-e-bois'] = fiche('Fait', 'Du bois, des camions et plus de pneus', 'Des camions descendent le bois de la montagne pour les voies ferrées. À la fin de l’année, presque aucun ne roule encore.',
  { Transporté: '7 684 tonnes', Kilomètres: '180 263 km, dont 77 809 à vide' }, { point: P.Grado, decalage: [6, 14], date: '1945-06-01', fin: '1945-12-31', date_texte: 'Juin à décembre 1945', voir: ['es-t-essence', 'es-t-metier', 'es-oviedo'], inconnu: ['Les ports du sud où partait le bois.', 'Le nom des chauffeurs.'], sources: ['C5'],
    recit: [
      etape('06-01', 'Juin', 'Un garage à Grado', 'La compagnie des trains, la RENFE, installe un atelier dans un local loué. Neuf gros camions arrivent.', [-6.2, 43.4, 0.9], [L('Grado', P.Grado)], ['C5']),
      etape('06-15', 'Dans la montagne', 'Des routes trop étroites', 'Les gros camions ne passent pas. Cinq petits camions descendent les traverses, les pièces de bois sous les rails, jusqu’à Cangas.', [-6.55, 43.18, 0.7], [L('Cangas de Narcea', P.Cangas)], ['C5']),
      etape('06-15', 'Le relais', 'De Cangas à Grado', 'Les gros camions prennent la suite jusqu’à la gare. Le trait montre la direction, pas la route exacte.', [-6.3, 43.3, 0.9], [L('Cangas', P.Cangas), L('Grado', P.Grado)], ['C5'], [P.Cangas, P.Grado]),
      etape('06-15', 'La fin du voyage', 'Le train, puis le bateau', 'À San Esteban, le bois passe du train aux bateaux.', [-6.1, 43.47, 0.7], [L('Grado', P.Grado), L('San Esteban', P.Esteban)], ['C5'], [P.Grado, P.Esteban]),
      etape('08-01', 'Août', 'Quelques pneus', 'Des pneus arrivent enfin. Ce n’est pas assez.', [-6.2, 43.4, 0.9], [L('Grado', P.Grado)], ['C5']),
      etape('12-31', 'Fin décembre', 'Un ou deux camions', 'On récupère les pneus encore bons. Un ou deux camions seulement continuent de rouler.', [-6.2, 43.4, 0.9], [L('Grado', P.Grado)], ['C5']),
    ] })
F['es-e-cadix'] = fiche('Fait', 'Le feu au port de Cadix', 'Un quai brûle. Le navire Plus Ultra est éloigné juste à temps.', { Navire: 'Le Plus Ultra, arrivé de Guinée', Chargement: 'Du café, du cacao et des fruits' }, { point: P.Cadix, decalage: [-6, 20], date: '1945-04-09', date_texte: 'Nuit du 9 au 10 avril 1945', voir: ['es-cadix', 'es-e-genes'], inconnu: ['La cause du feu.', 'La quantité de marchandises perdue.'], sources: ['C7'],
    recit: [
      etape('04-08', '8 avril', 'Le navire est à quai', 'Le Plus Ultra revient de Guinée avec du café, du cacao et des fruits.', [-6.28, 36.54, 0.7], [L('Cadix', P.Cadix)], ['C7']),
      etape('04-09', 'Nuit du 9 avril', 'Le feu', 'Le feu part d’un hangar et gagne un bâtiment du port. Des étincelles tombent sur le navire.', [-6.29, 36.535, 0.4], [L('Cadix', P.Cadix)], ['C7']),
      etape('04-09', 'Dans la nuit', 'On coupe les amarres', 'Un pilote éloigne le navire et le met à l’abri dans la baie.', [-6.25, 36.55, 0.5], [L('La baie de Cadix', [-6.23, 36.56])], ['C7'], [P.Cadix, [-6.23, 36.56]]),
      etape('04-10', '10 avril, vers 7 heures', 'C’est fini', 'Le feu est éteint au matin.', [-6.29, 36.535, 0.5], [L('Cadix', P.Cadix)], ['C7']),
    ] })
F['es-e-genes'] = fiche('Fait', 'Trois naissances en mer', 'Un navire ramène des Espagnols d’Europe centrale. Trois enfants naissent pendant le voyage.', { Aller: '200 Italiens rentrent chez eux', Retour: '604 Espagnols embarquent à Gênes' }, { point: P.Barcelone, decalage: [24, 18], date: '1945-11-23', fin: '1945-12-01', date_texte: '23 novembre au 1er décembre 1945', voir: ['es-barcelone', 'es-e-cadix'], inconnu: ['Le jour de l’escale à Gênes.'], sources: ['C7'],
    recit: [
      etape('11-23', '23 novembre', 'Le départ', 'Le Plus Ultra quitte Barcelone. À bord, 200 Italiens rentrent chez eux.', [3, 41.6, 3], [L('Barcelone', P.Barcelone)], ['C7']),
      etape('11-25', 'À Gênes', '604 Espagnols', 'Ils viennent d’Europe centrale : des ouvriers, des ingénieurs, des familles.', [8.9, 44.4, 2.5], [L('Gênes', P.Genes)], ['C7'], [P.Barcelone, P.Genes]),
      etape('11-28', 'En mer', 'Trois naissances', 'Trois enfants naissent pendant le retour. Le trait montre la direction, pas la route exacte.', [5.5, 43, 6], [L('Gênes', P.Genes), L('Barcelone', P.Barcelone)], ['C7'], [P.Genes, P.Barcelone]),
      etape('12-01', '1er décembre, 7 heures', 'L’arrivée', 'Ceux qui n’habitent pas la ville reçoivent une carte pour manger et 25 pesetas par jour.', [2.18, 41.38, 1], [L('Barcelone', P.Barcelone)], ['C7']),
    ] })
F['es-e-greve'] = fiche('Fait', 'La grève des ouvrières', 'Dans une usine de tissu, des femmes arrêtent le travail. Elles veulent la même prime que des employés hommes.', { Début: '28 juin, à 20 heures', Fin: '30 juin au matin', Résultat: 'La direction annonce que la demande est acceptée' }, { point: P.Manresa, decalage: [6, 18], date: '1945-06-28', date_texte: '28 au 30 juin 1945', voir: ['es-manresa'], inconnu: ['Si des livraisons ont été arrêtées.'], sources: ['S3'] })
F['es-e-chevrolet'] = fiche('Fait', 'Le Chevrolet disparu', 'Un camion de trois tonnes disparaît pendant la nuit. La police ne le retrouve pas.', { Où: 'Près de la gare de Madrid-Delicias', Assurance: '38 000 pesetas versées' }, { point: [-3.694, 40.4], decalage: [10, 24], date_texte: 'Une nuit de 1945', voir: ['es-madrid', 'es-t-metier'], inconnu: ['La date exacte.', 'Qui l’a pris.'], sources: ['C5'] })
F['es-e-vivres'] = fiche('Fait', 'Des vivres à l’aller, du bois au retour', 'Dans la montagne de Cazorla, les camions montent à manger et redescendent du bois. Ils évitent ainsi de rouler à vide.', { Transporté: '17 355 tonnes dans l’année', Kilomètres: '442 263 km, dont 163 060 à vide' }, { point: P.Siles, date_texte: 'Toute l’année 1945', voir: ['es-t-metier', 'es-t-camion'], inconnu: ['Les trajets jour par jour.'], sources: ['C5'] })

ecrire('data/fiches/espagne_1945.json', 'es', SRC, F)
fs.writeFileSync(RACINE + 'data/plaques/espagne_1934-1971.json', JSON.stringify({ du: '1934-11-01', au: '1971-01-01', note: 'Une ou deux lettres par province. Affichées à côté de la ville principale tant que la province n’a pas de contour. La fin de 1971 est arrondie à l’année.', source: { titre: 'Code de la route espagnol, 26 septembre 1934, article 232', url: SRC.R1.url }, codes: codesCarte }, null, 1) + '\n')
