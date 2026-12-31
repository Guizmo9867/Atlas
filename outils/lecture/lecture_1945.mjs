// Lecture de l'année 1945 : moments forts et grands flux. Écrit data/lecture/1945.json.
// Règle : Prouvé (dates, chiffres des textes) · Estimé (trajets, force des flux) · Imaginé (les petits véhicules).
import fs from 'node:fs'
const S = {
  num: ['Le rapatriement des Français en 1945, Histoire des sciences médicales', 'https://numerabilis.u-paris.fr/ressources/pdf/sfhm/hsm/HSMx1985x019x004/HSMx1985x019x004x0311.pdf'],
  tow: ['TracesOfWar, chronologie 1945', 'https://www.tracesofwar.com/timeline.asp?year=1945'],
  ww2: ['Worldwar-2.net, front de l’Est en 1945', 'https://worldwar-2.net/timelines/war-in-europe/eastern-europe/eastern-europe-index-1945.htm'],
  sud45: ['Worldwar-2.net, Europe du Sud en 1945', 'https://worldwar-2.net/timelines/war-in-europe/southern-europe/southern-europe-index-1945.htm'],
  ush: ['USHMM, dates clés de 1945', 'https://encyclopedia.ushmm.org/content/it/article/1945-key-dates'],
  yal: ['USHMM, la conférence de Yalta', 'https://encyclopedia.ushmm.org/content/en/timeline-event/yalta-conference'],
  avr: ['Wikipédia (anglais), avril 1945', 'https://en.wikipedia.org/wiki/April_1945'],
  ita: ['National WWII Museum, campagne d’Italie', 'https://www.nationalww2museum.org/war/articles/allied-campaign-italy-1943-45-timeline-part-three'],
  tch: ['Wikipédia (anglais), expulsion des Allemands de Tchécoslovaquie', 'https://en.wikipedia.org/wiki/Expulsion_of_Germans_from_Czechoslovakia'],
  ct: ['Télévision tchèque ČT24', 'https://ct24.ceskatelevize.cz/domaci/1527678-benesovo-likvidovani-nemecke-otazky-odejit-musely-tri-miliony-nemcu'],
  iwm: ['Imperial War Museum, l’invasion prévue du Japon', 'https://www.iwm.org.uk/history/second-world-war/the-proposed-invasion-of-japan'],
  nat: ['Archives nationales britanniques, la fin de la guerre avec le Japon', 'https://blog.nationalarchives.gov.uk/soviet-japan-and-the-termination-of-the-second-world-war/'],
  mich: ['Université du Michigan, chronologie 1945', 'https://sites.lsa.umich.edu/ww2/1945-2/'],
  omn: ['Omniatlas, Europe en mars 1945', 'https://test.omniatlas.com/maps/europe/19450324/'],
  jus: ['JusticeInfo, 1945 en dates', 'https://www.justiceinfo.net/en?p=43516'],
  han: ['Wikipédia (anglais), opération Hannibal'], las: ['National WWII Museum, « The Last Million »'], hans: ['Débats du Parlement britannique (Hansard), 1945'],
  sla: ['Slavic Review, déplacements entre la Pologne et l’URSS'], unr: ['UNRRA, rapport au Congrès américain, 30 septembre 1945'], def: ['Ministère des Armées, le retour des déportés'],
  atl: ['Atlas : nos tracés et nos fiches de 1945'],
}
const V = { Varsovie: [21.01, 52.23], Lodz: [19.46, 51.76], Cracovie: [19.94, 50.06], Elbing: [19.4, 54.16], Konigsberg: [20.51, 54.71], Dantzig: [18.65, 54.35], Pillau: [19.91, 54.64], Auschwitz: [19.2, 50.03], Yalta: [34.17, 44.5], Ankara: [32.86, 39.93], Istanbul: [28.98, 41.01], Budapest: [19.04, 47.5], Remagen: [7.23, 50.58], Cologne: [6.96, 50.94], Anvers: [4.4, 51.22], Tirlemont: [4.94, 50.81], Liege: [5.57, 50.64], Vienne: [16.37, 48.21], Bourget: [2.44, 48.95], Paris: [2.35, 48.86], Torgau: [13, 51.56], Berlin: [13.4, 52.52], Leipzig: [12.37, 51.34], Milan: [9.19, 45.46], Bologne: [11.34, 44.49], Turin: [7.69, 45.07], Venise: [12.33, 45.44], Longuyon: [5.6, 49.45], Prague: [14.42, 50.09], Usti: [14.04, 50.66], Dresde: [13.74, 51.05], Brno: [16.61, 49.2], Brest: [23.7, 52.1], Moscou: [37.62, 55.75], Potsdam: [13.06, 52.4], Breslau: [17.03, 51.11], Lwow: [24.03, 49.84], Wilno: [25.28, 54.69], Stettin: [14.55, 53.43], Hiroshima: [132.46, 34.39], Nagasaki: [129.88, 32.75], Kharbin: [126.63, 45.75], Tchita: [113.5, 52.03], Tokyo: [139.75, 35.68], Constanza: [28.65, 44.17], Galatz: [28.05, 45.43], Gdynia: [18.53, 54.52], Trieste: [13.77, 45.65], Ostende: [2.92, 51.23], Folkestone: [1.18, 51.08], Bruxelles: [4.35, 50.85], Nuremberg: [11.08, 49.45], Riga: [24.1, 56.95], Munich: [11.58, 48.14], Hambourg: [9.99, 53.55], Francfort: [8.68, 50.11] }
const L = (nom, cle) => ({ nom, point: V[cle] })
// i : [jour, force de 0 à 1]. nom : ce qui bouge, dit en clair. m : pied, train, camion, bateau, avion
const t = (nom, m, i, ...w) => ({ nom, m, i, w })
const flux = [
  { id: 'fuite', c: '#ff9142', nom: 'Allemands en fuite, puis chassés', texte: 'En hiver, ils fuient l’Armée rouge par la route et par la mer. Après la guerre, ceux de Pologne et de Tchécoslovaquie sont chassés.', chiffre: 'De 1944 à 1950, environ 12 millions de personnes parties ou chassées (chiffre discuté).', sources: ['han', 'tch'], trajets: [
    t('À pied, de Prusse-Orientale vers l’ouest', 'pied', [[18, 0], [22, 1], [60, .8], [85, .2], [100, 0]], [20.5, 54.7], [19.4, 54.2], [17, 54.4], [14.6, 53.5], [11.4, 53.7], [10, 53.6]),
    t('À pied, de Silésie vers la Saxe', 'pied', [[18, 0], [24, 1], [45, .8], [70, .2], [80, 0]], V.Breslau, [15, 51.2], V.Dresde, V.Leipzig),
    t('En bateau, de Pillau à Kiel', 'bateau', [[22, 0], [32, 1], [80, .8], [125, .6], [128, 0]], [19.9, 54.6], [18.8, 54.8], [16.5, 55], [14.2, 54.3], [11.6, 54.4], [10.3, 54.45]),
    t('En bateau, de Dantzig à Copenhague', 'bateau', [[60, 0], [80, .7], [125, .7], [128, 0]], [18.75, 54.5], [16.5, 55.05], [14.4, 55], [12.7, 55.4], [12.65, 55.65]),
    t('À pied, des Sudètes vers la Saxe', 'pied', [[140, 0], [160, 1], [215, .9], [240, .3], [364, .12]], [14.2, 50.6], [14, 50.85], V.Dresde, V.Leipzig),
    t('En train, de Pologne vers Berlin', 'train', [[160, 0], [180, .8], [270, .8], [364, .5]], V.Breslau, [15, 51.3], [13.4, 52.45])] },
  { id: 'ouest', c: '#4fc3ff', nom: 'Retours vers l’ouest', texte: 'Français, Belges, Néerlandais, Italiens : prisonniers, déportés et travailleurs forcés rentrent d’Allemagne.', chiffre: 'Jusqu’à 190 000 Français rentrés en une semaine, fin mai.', sources: ['num', 'def', 'atl'], trajets: [
    t('En train, d’Allemagne à Paris par Longuyon', 'train', [[64, 0], [66, .05], [90, .1], [120, .55], [143, 1], [151, .95], [171, .2], [250, .1], [270, 0]], [9.7, 52.3], [7, 51.4], [6.1, 50.6], V.Longuyon, [4, 49.25], V.Paris),
    t('En train, de Bavière à Paris par Strasbourg', 'train', [[88, 0], [120, .5], [143, 1], [151, .95], [171, .2], [250, .1], [270, 0]], V.Munich, [9.2, 48.8], [7.75, 48.58], [6.2, 48.7], [4.3, 48.9], V.Paris),
    t('En avion, vers Le Bourget', 'avion', [[102, 0], [107, .4], [130, .8], [160, .3], [180, 0]], [11, 51], [8, 50.6], [5, 49.8], V.Bourget),
    t('En camion, vers les Pays-Bas', 'camion', [[110, 0], [135, .7], [155, .5], [200, .1], [230, 0]], [9, 52.2], [6.9, 52.2], [5.1, 52.1], [4.9, 52.37]),
    t('En train, vers l’Italie par le Brenner', 'train', [[130, 0], [150, .6], [180, 1], [240, .5], [290, 0]], V.Munich, [11.4, 47.27], [11.35, 46.5], [11, 45.4], V.Bologne)] },
  { id: 'est', c: '#ff5f86', nom: 'Retours vers l’Union soviétique', texte: 'Prisonniers et travailleurs emmenés de force en Allemagne. Certains ne voulaient pas repartir.', chiffre: '1,5 million déjà rentrés début juillet.', sources: ['las', 'hans'], trajets: [
    t('En train, d’Allemagne à Moscou par Brest', 'train', [[128, 0], [145, .7], [165, 1], [210, .9], [258, .4], [300, .1], [364, .05]], [8.5, 51.5], [11.6, 52.1], [13.4, 52.5], [17, 52.4], [21, 52.2], V.Brest, [27.5, 53.9], [32, 54.8], V.Moscou),
    t('En train, de Bavière à Kiev', 'train', [[128, 0], [148, .7], [175, 1], [215, .7], [258, .3], [300, 0]], [11.5, 48.4], [13, 51.5], [17, 51.1], [19.9, 50.1], [24, 49.85], [28.5, 50.1], [30.5, 50.45])] },
  { id: 'pol', c: '#c08cff', nom: 'Polonais et Ukrainiens déplacés', texte: 'La Pologne perd ses terres de l’est et reçoit des terres allemandes. Les familles doivent suivre.', chiffre: '742 631 personnes quittent l’Union soviétique pour la Pologne en 1945.', sources: ['sla'], trajets: [
    t('Polonais, de Lwów à Breslau', 'train', [[40, 0], [100, .3], [160, .8], [290, 1], [364, .6]], V.Lwow, [22.8, 49.8], V.Cracovie, [18, 50.6], V.Breslau),
    t('Polonais, de Wilno à Dantzig', 'train', [[60, 0], [130, .4], [200, .9], [300, .9], [364, .5]], V.Wilno, [23.2, 53.1], [21, 52.3], [18.7, 53], [18.6, 54.3]),
    t('Ukrainiens, de Pologne vers l’Union soviétique', 'pied', [[0, .4], [60, .6], [200, .6], [300, .9], [364, .5]], [22.2, 49.6], [23.2, 50.5], [25.3, 50.6], [26.3, 50.3])] },
  { id: 'vivres', c: '#ffd83d', nom: 'Vivres et ravitaillement', texte: 'D’abord les camions des armées, ensuite les bateaux de l’aide internationale (UNRRA).', chiffre: 'Plus de 2 millions de tonnes expédiées par l’UNRRA au 30 septembre.', sources: ['unr', 'atl'], trajets: [
    t('Camions, d’Anvers à Liège', 'camion', [[0, .9], [84.5, 1], [88, 0]], V.Anvers, [4.7, 51.05], V.Tirlemont, V.Liege),
    t('Bateaux de l’aide, vers la mer Noire', 'bateau', [[75, 0], [110, .5], [200, .9], [270, .7], [364, .4]], [-11, 37.5], [-6.5, 35.95], [-2, 36.1], [5, 37.6], [11.2, 37.4], [16, 36], [22, 35.9], [24.5, 37.2], [26.1, 39.9], [28.9, 41], [29.4, 42], [28.9, 44.1]),
    t('Bateaux de l’aide, vers Trieste', 'bateau', [[110, 0], [150, .4], [210, .9], [364, .7]], [-11, 37], [-6.5, 35.9], [-2, 36], [5, 37.7], [11.2, 37.3], [16, 35.8], [19, 38.5], [18.3, 41], [15.5, 43], [13.7, 45.4]),
    t('Bateaux de l’aide, vers Gdynia', 'bateau', [[238, 0], [250, .6], [290, 1], [364, .8]], [-10, 49], [-4, 49.4], [1.4, 51], [4, 53.6], [7.6, 57.3], [10.7, 57.9], [11.6, 56.8], [12.7, 55.9], [13, 55.2], [15.5, 55.1], [18.75, 54.45]),
    t('Trains de l’aide, de Dantzig à Varsovie', 'train', [[245, 0], [260, .6], [364, .7]], V.Dantzig, [18.6, 53], [19.4, 51.8], V.Varsovie),
    t('Trains de l’aide, de Constanza à Varsovie', 'train', [[85, 0], [120, .4], [210, .6], [364, .4]], V.Constanza, [26.1, 45.5], [24.5, 48.2], [22, 49.9], V.Varsovie)] },
]
const m = (date, titre, texte, niveau, sources, lieux, plus = {}) => ({ date: `1945-${date}`, titre, texte, niveau, sources, lieux, ...plus })
const moments = [
  m('01-01', 'L’Europe coupée en trois', ['À l’ouest avancent les Alliés. À l’est avance l’Armée rouge. Au milieu, la zone rouge est encore tenue par l’Allemagne.'], 'prouve', ['atl'], [], { cadre: [14, 50, 46] }),
  m('01-17', 'Varsovie', ['Les Soviétiques entrent dans la capitale polonaise. Deux jours plus tard, ils sont à Łódź et à Cracovie.'], 'prouve', ['tow', 'ww2'], [L('Varsovie', 'Varsovie'), L('Łódź', 'Lodz'), L('Cracovie', 'Cracovie')]),
  m('01-23', 'La route est coupée', ['Des chars soviétiques entrent dans Elbing. La Prusse-Orientale est isolée, et des familles partent en plein hiver.', 'Il reste la mer : 800 000 à 900 000 civils passeront par là jusqu’en mai.'], 'estime', ['ww2', 'han'], [L('Elbing', 'Elbing'), L('Königsberg', 'Konigsberg'), L('Dantzig', 'Dantzig'), L('Pillau', 'Pillau')], { flux: ['fuite'] }),
  m('01-27', 'Auschwitz', ['L’Armée rouge arrive au camp. Elle y trouve environ 7 000 prisonniers encore en vie.', 'Environ 1,1 million de personnes y ont été tuées, dont près d’un million de Juifs.'], 'prouve', ['ush'], [L('Auschwitz', 'Auschwitz')], { grave: true, marge: 1.6 }),
  m('01-30', 'Le Wilhelm Gustloff', ['Dans la nuit, un sous-marin soviétique coule ce paquebot rempli de réfugiés. Des milliers de personnes meurent. Leur nombre exact reste discuté.'], 'prouve', ['han'], [L('Dantzig', 'Dantzig')], { grave: true, cadre: [17.6, 54.7, 4] }),
  m('02-04', 'Yalta', ['Churchill, Roosevelt et Staline se retrouvent au bord de la mer Noire. Jusqu’au 11 février, ils discutent de l’Europe d’après-guerre.'], 'prouve', ['yal'], [L('Yalta', 'Yalta')], { marge: 2.5 }),
  m('02-13', 'Budapest', ['La ville était encerclée depuis fin décembre. Les Soviétiques la prennent en entier.'], 'prouve', ['ww2', 'atl'], [L('Budapest', 'Budapest')], { marge: 1.2 }),
  m('02-23', 'La Turquie déclare la guerre', ['Elle était restée neutre. Elle rejoint le camp des Alliés, à deux mois et demi de la fin.'], 'prouve', ['omn'], [L('Ankara', 'Ankara'), L('Istanbul', 'Istanbul')]),
  m('03-07', 'Un pont sur le Rhin', ['À Remagen, les Américains trouvent un pont encore debout. Ils passent le Rhin.'], 'prouve', ['ush'], [L('Remagen', 'Remagen'), L('Cologne', 'Cologne')], { marge: .5 }),
  m('03-26', 'Les camions d’Anvers s’arrêtent', ['Tout l’hiver, ils ont roulé du port d’Anvers à Liège, par Tirlemont, pour ravitailler les armées : 245 000 tonnes américaines.'], 'prouve', ['atl'], [L('Anvers', 'Anvers'), L('Tirlemont', 'Tirlemont'), L('Liège', 'Liege')], { flux: ['vivres'] }),
  m('04-06', 'Sarajevo', ['Les partisans yougoslaves entrent dans la ville.'], 'prouve', ['sud45'], [{ nom: 'Sarajevo', point: [18.41, 43.86] }], { marge: 1.4 }),
  m('04-13', 'Vienne', ['L’Armée rouge tient toute la ville.'], 'prouve', ['tow', 'ww2'], [L('Vienne', 'Vienne')], { marge: 1.2 }),
  m('04-18', 'Le Bourget', ['Près de Paris, des avions ramènent les premiers déportés des camps que l’on vient de libérer.'], 'prouve', ['def'], [L('Le Bourget', 'Bourget'), L('Paris', 'Paris')], { flux: ['ouest'], marge: .35 }),
  m('04-25', 'Les deux fronts se touchent', ['Soldats américains et soviétiques se rencontrent sur l’Elbe, près de Torgau. L’Allemagne est coupée en deux.', 'Le même jour, en Italie, la résistance appelle le nord du pays à se soulever.'], 'prouve', ['avr', 'ita'], [L('Torgau', 'Torgau'), L('Leipzig', 'Leipzig'), L('Berlin', 'Berlin')]),
  m('05-02', 'Berlin tombe', ['La garnison de la capitale allemande se rend aux Soviétiques.'], 'prouve', ['ww2'], [L('Berlin', 'Berlin')], { marge: .8 }),
  m('05-08', 'La guerre est finie en Europe', ['Mais environ 11 millions de personnes sont loin de chez elles. Le plus grand mouvement de l’année commence.'], 'estime', ['ush', 'las'], [], { cadre: [14, 50, 40] }),
  m('06-01', 'Le millionième Français rentre', ['Fin mai, ils étaient jusqu’à 190 000 à revenir chaque semaine. Début avril, ils n’étaient que 15 000.'], 'prouve', ['num'], [L('Longuyon', 'Longuyon'), L('Strasbourg', 'Paris'), L('Paris', 'Paris')], { flux: ['ouest'], marge: .6 }),
  m('06-10', 'Chassés de Tchécoslovaquie', ['Les Allemands des Sudètes sont chassés, souvent avec violence, avant même l’accord des grandes puissances.'], 'prouve', ['ct', 'tch'], [L('Ústí nad Labem', 'Usti'), L('Dresde', 'Dresde'), L('Prague', 'Prague')], { flux: ['fuite'] }),
  m('07-03', 'Vers l’Union soviétique', ['1,5 million de Soviétiques sont déjà rentrés chez eux. Certains ne voulaient pas repartir.'], 'prouve', ['las'], [L('Berlin', 'Berlin'), L('Brest', 'Brest'), L('Moscou', 'Moscou')], { flux: ['est'] }),
  m('07-26', 'L’Allemagne en quatre zones', ['Américains, Britanniques, Français et Soviétiques se partagent le pays. L’Autriche et Berlin sont partagées aussi.'], 'prouve', ['atl'], [L('Berlin', 'Berlin'), L('Hambourg', 'Hambourg'), L('Munich', 'Munich'), L('Francfort', 'Francfort')], { flux: [] }),
  m('08-02', 'La Pologne se déplace', ['À Potsdam, les vainqueurs confient à la Pologne des terres allemandes. Elle perd ses terres de l’est.', 'Dans l’année, 742 631 personnes quittent l’Union soviétique pour la Pologne.'], 'prouve', ['sla', 'atl'], [L('Potsdam', 'Potsdam'), L('Breslau', 'Breslau'), L('Lwów', 'Lwow'), L('Wilno', 'Wilno')], { flux: ['pol'] }),
  m('08-06', 'Hiroshima', ['Les États-Unis lâchent une bombe atomique sur la ville. Des dizaines de milliers de personnes meurent. Trois jours plus tard, c’est Nagasaki.'], 'prouve', ['iwm'], [L('Hiroshima', 'Hiroshima'), L('Nagasaki', 'Nagasaki')], { grave: true, marge: 1.2 }),
  m('08-09', 'La guerre arrive en Mandchourie', ['L’Union soviétique attaque l’armée japonaise dans le nord-est de la Chine, avec environ 1,6 million de soldats.'], 'prouve', ['iwm'], [L('Kharbin', 'Kharbin'), L('Tchita', 'Tchita')], { marge: 3 }),
  m('09-02', 'Le Japon capitule', ['Le Japon signe sa reddition sur un navire américain, dans la baie de Tokyo. La Seconde Guerre mondiale est terminée.'], 'prouve', ['nat', 'mich'], [L('Tokyo', 'Tokyo')], { marge: 3 }),
  m('09-30', 'Les bateaux de l’aide', ['L’aide des Nations unies (UNRRA) a déjà expédié plus de 2 millions de tonnes. D’abord par la mer Noire, et depuis septembre par Gdynia et Dantzig.'], 'prouve', ['unr'], [L('Constanza', 'Constanza'), L('Trieste', 'Trieste'), L('Gdynia', 'Gdynia')], { flux: ['vivres'], marge: 3 }),
  m('10-22', 'On retraverse la Manche', ['Un bateau est annoncé entre Ostende et Folkestone, trois fois par semaine. Deux semaines plus tôt, c’étaient des trains directs Bruxelles–Paris.'], 'prouve', ['atl'], [L('Ostende', 'Ostende'), L('Folkestone', 'Folkestone'), L('Bruxelles', 'Bruxelles')], { flux: [], marge: .3 }),
  m('11-20', 'Le procès de Nuremberg', ['Les chefs nazis encore en vie sont jugés pour leurs crimes.'], 'prouve', ['jus'], [L('Nuremberg', 'Nuremberg')], { flux: [], marge: 1 }),
  m('12-31', 'Et ça continue', ['Les fronts ont disparu, les frontières ont bougé. Mais des millions de gens sont encore en route ou dans des camps.', 'La suite de la lecture montre les frontières jusqu’en 1949. Les flux de ces années-là ne sont pas encore faits.'], 'prouve', ['sla', 'tch'], [], { cadre: [14, 50, 46] }),
]
const st = moments.find((x) => x.date === '1945-06-01').lieux.find((l) => l.nom === 'Strasbourg'); st.point = [7.75, 48.58]
for (const x of [...moments, ...flux]) for (const s of x.sources) if (!S[s]) throw new Error('source ' + s)
for (const x of moments) for (const l of x.lieux) if (!l.point) throw new Error('lieu ' + l.nom)
const sources = Object.fromEntries(Object.entries(S).map(([k, [titre, url]]) => [k, url ? { titre, url } : { titre }]))
fs.writeFileSync(new URL('../../data/lecture/1945.json', import.meta.url), JSON.stringify({ du: '1945-01-01', au: '1945-12-31', moments, flux, sources }, null, 1) + '\n')
console.log(moments.length, 'moments,', flux.flatMap((f) => f.trajets).length, 'trajets')
