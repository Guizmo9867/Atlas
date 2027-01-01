// Faits datés des petites villes, 1945. Un texte par date ; il doit rester vrai jusqu'au suivant. Codes de source : ceux des livraisons d'Ether.
export function faits(T) {
  // Union soviétique
  const S = (v, s, l) => T(v, 'URSS', s, l)
  S('am-vagharshapat', 's1945-vaga', [['03-12', 'La ville change de nom : elle s’appelle maintenant Etchmiadzine.']])
  S('am-erevan', 'ERE', [['01-01', 'On y roule en tramway : 77 voitures.']])
  S('am-kapan', 'CAU', [['01-01', 'Une petite ligne de train emporte le minerai de la mine.']])
  S('am-gyumri', 'CAU', [['01-01', 'Un nœud de trains. Une ligne descend vers l’Iran, par Djoulfa.']])
  S('az-nakhitchevan', 'AMB', [['01-01', 'Elle dirige une petite république à part, dans l’Azerbaïdjan.']])
  S('az-stepanakert', 'AMB', [['01-01', 'Elle dirige la région à part du Haut-Karabagh.']])
  S('ge-soukhoumi', 'AMB', [['01-01', 'Un port de la mer Noire. Elle dirige l’Abkhazie, une région à part.']])
  S('ge-tskhinvali', 'AMB', [['01-01', 'Elle dirige l’Ossétie du Sud, une région à part.']])
  S('ee-narva', 'ET', [['01-18', 'Les communes de l’autre côté de la rivière sont détachées de la région.']])
  S('kg-och', 'PAM', [['01-01', 'De là part une route de haute montagne vers Khorog, dans le Pamir.']])
  S('tj-khorog', 'PAM', [['01-01', 'Une ville du Pamir. Deux routes s’y rejoignent : celle d’Och et celle de la capitale.']])
  S('kg-tokmak', 'KG', [['01-01', 'On y prépare le tracé d’une nouvelle voie ferrée vers Rybatchié.']])
  S('kz-kostanai', 'KZ', [['01-15', 'La ville doit envoyer 25 conducteurs de locomotive aux trains de Karaganda.']])
  S('md-chisinau', 'AMB', [['01-01', 'On y transforme les récoltes.']]); S('md-tiraspol', 'AMB', [['01-01', 'On y transforme les récoltes.']]); S('md-bender', 'AMB', [['01-01', 'On y transforme les récoltes.']])
  S('ru-doudinka', 'DUD', [['01-01', 'Un port du grand nord. Il passe cette année sous la direction des usines de Norilsk.']])
  S('ru-norilsk', 'DUD', [['01-01', 'Une ville du nickel, dans le grand nord. Ses usines prennent cette année la direction du port de Doudinka.']])
  S('ru-petropavlovsk-kamtchatski', 'KAM', [['08-17', 'Une flotte part d’ici pour attaquer les îles Kouriles, tenues par le Japon.'], ['09-05', 'Les combats dans les îles Kouriles sont finis.']])
  S('ru-vanino', 'PRM', [['01-01', 'Un port en construction, avec sa voie ferrée.']])
  S('ru-sovietskaia-gavan', 'KOM', [['07-20', 'Le train arrive : un premier convoi part du fleuve Amour vers ce port.']])
  S('ru-markovo', 'AV', [['01-01', 'Une escale des avions américains donnés à l’Union soviétique.'], ['08-31', 'Les avions américains n’arrivent plus par ici.']])
  S('ru-novorossiisk', 'NOV', [['01-01', 'Le port se relève. Dans l’année, il traite cinq fois plus de marchandises qu’en 1944.']])
  S('ru-touapse', 'BAT', [['01-01', 'Un port qui envoie du pétrole sur la mer Noire.']])
  S('ru-petrozavodsk', 'KA', [['01-01', 'Le train de Leningrad à Mourmansk y repasse depuis l’été 1944.']])
  S('ru-baltiisk', 'PIL', [['01-01', 'Le port s’appelle Pillau. Il relie encore Königsberg à la mer.'], ['04-25', 'L’armée soviétique prend la ville.']])
  S('tj-kouliab', 'TJ', [['02-28', 'Le gouvernement demande de déneiger la route de la capitale, avant les semailles.']])
  S('tj-vahdat', 'TJ', [['02-28', 'Le gouvernement demande de déneiger la route de Kouliab, avant les semailles.']])
  S('tm-achgabat', 'TDO', [['01-01', 'La douane de la frontière iranienne est dirigée d’ici.']])
  S('ua-izmail', 'DAN', [['01-01', 'Un port du Danube, déjà soviétique.'], ['08-15', 'La compagnie des bateaux du Danube a maintenant sa ligne de téléphone directe.']])
  S('ua-kertch', 'KER', [['02-18', 'La glace du détroit abîme le pont du chemin de fer.']])
  S('ua-simferopol', 'YAL2', [['02-03', 'Les délégations alliées passent par ici pour aller à Yalta.'], ['02-12', 'La conférence de Yalta est finie.']])
  S('uz-bekabad', 'BEK', [['01-01', 'Une ville de l’acier. Son usine allume cette année un second four.']])
  // Allemagne
  const A = (v, s, l) => T(v, 'ALLEMAGNE', s, l)
  A('de-mannheim', 'S111', [['06-15', 'L’usine Daimler-Benz reprend la fabrication d’un camion de 3 tonnes, d’après l’Opel Blitz.']])
  A('de-kassel', 'S055', [['04-01', 'L’armée allemande fait sauter le pont de la Fulda. Le pont du port tient encore.']])
  A('de-karlsruhe', 'S056', [['01-15', 'Le courant revient : un tramway roule de nouveau.']])
  A('de-koblenz', 'S093', [['03-15', 'L’armée allemande a fait sauter les ponts de la Moselle et du Rhin.']])
  A('de-passau', 'S058', [['11-30', 'Un pont est réparé, mais on ne peut pas encore s’en servir.']])
  A('de-hamm', 'S061', [['01-01', 'Le tramway est arrêté depuis novembre.']])
  A('de-augsburg', 'S064', [['04-28', 'Les combats finissent dans la ville.']])
  A('de-osnabrueck', 'S066', [['07-15', 'Le tramway reprend, mais pas jusqu’à la gare.']])
  A('de-magdeburg', 'S038', [['07-15', 'Les Britanniques et les Américains passent par l’autoroute, près d’ici, pour aller à Berlin.']])
  A('de-saarbruecken', 'S021', [['04-15', 'Les camions militaires américains font la queue au-delà de la ville.']])
  // Pologne
  const O = (v, s, l) => T(v, 'POLOGNE', s, l)
  O('pl-bydgoszcz', 'Byd', [['04-03', 'Trois tramways et deux autobus repartent. Ils s’arrêtent avant les ponts.'], ['06-29', 'Un pont est réparé : un tramway va de nouveau plus loin.']])
  O('pl-torun', 'Tor', [['01-25', 'L’armée soviétique encercle la ville.'], ['01-31', 'Les Allemands sont partis dans la nuit.']])
  O('pl-tczew', 'Tcz', [['03-15', 'L’ancienne gare a brûlé, quelques jours après la prise de la ville.']])
  O('pl-gliwice', 'River', [['07-06', 'Le port marche avec des wagons aux rails larges, comme chez les Soviétiques. Il faut un laissez-passer pour y travailler.']])
  O('pl-zabrze', 'Cel', [['06-15', 'Un bureau de douane polonais ouvre.']])
  O('pl-chorzow', 'Us', [['03-15', 'On démonte 46 machines d’une grande fonderie.']])
  O('pl-sosnowiec', 'Sos', [['01-27', 'Les Soviétiques entrent dans la ville.']])
  O('pl-tarnowskie-gory', 'Tar', [['01-27', 'Un récit local raconte l’arrivée des premiers soldats polonais.']])
  O('pl-czestochowa', 'Cze', [['01-16', 'L’occupation allemande finit.']])
  O('pl-radom', 'Rad', [['01-17', 'Les soldats soviétiques sont là, dès le matin.']])
  O('pl-walbrzych', 'Wal', [['05-15', 'Des ingénieurs polonais prennent la direction des mines de charbon.']])
  O('pl-chelm', 'Che', [['08-13', 'Le bureau qui aide les déplacés devient un service de la région.']])
  O('pl-stalowa-wola', 'Hut', [['01-05', 'L’usine d’acier rouvre.'], ['04-01', 'La cité ouvrière devient une ville.']])
  O('pl-mielec', 'Pzl', [['01-01', 'Une usine d’avions, sous direction soviétique.'], ['07-22', 'Les Polonais reprennent l’usine d’avions.']])
  O('pl-rzeszow', 'R', [['08-18', 'Elle devient la ville principale d’une nouvelle région.']])
  O('pl-elblag', 'Warm', [['07-03', 'Les Polonais reprennent la ligne de train de Varsovie.']])
  O('pl-kozle', 'River', [['07-06', 'Les bateaux attendent : il manque des marchandises, et un accord sur les écluses.']])
  // Roumanie
  const R = (v, s, l) => T(v, 'ROUMANIE', s, l)
  R('ro-predeal', 'CFR', [['01-01', 'Un passage de montagne, sur une des rares lignes à deux voies : Bucarest – Brașov.']])
  // Italie
  const I = (v, s, l) => T(v, 'ITALIE', s, l)
  I('it-ancone', 'P215', [['04-10', 'Le chemin de fer a maintenant deux voies vers le nord, jusqu’à Forlì.']])
  I('it-arezzo', 'P215', [['02-01', 'Les trains de l’armée alliée s’arrêtent ici. La suite se fait par la route.']])
  I('it-forli', 'P215', [['02-15', 'Les trains de l’armée alliée vont jusqu’ici. La suite se fait par la route.']])
  I('it-cuneo', 'P127', [['04-28', 'Le grand viaduc du chemin de fer est détruit.']])
  I('it-pavie', 'P047', [['11-01', 'Le train passe de nouveau le Pô, près d’ici.']])
  I('it-plaisance', 'P047', [['10-15', 'Le train passe de nouveau le Pô.']])
  I('it-la-spezia', 'P095', [['04-23', 'Les routes sont minées et le train n’arrive plus.']])
  I('it-bolzano', 'P170', [['06-15', 'Des camps accueillent ceux qui rentrent d’Allemagne par le col du Brenner.']])
  I('it-padoue', 'P132', [['06-30', 'Les trains roulent de nouveau.']])
  I('it-palerme', 'P138', [['06-30', 'Le train marche.']])
  // Bulgarie, Grèce
  T('bg-levski', 'BULGARIE', 'N147', [['08-13', 'Le village devient officiellement une ville.']])
  const G = (v, s, l) => T(v, 'GRECE', s, l)
  G('gr-kalamata', 'S019', [['09-15', 'Des ingénieurs demandent de réparer d’abord la route de Corinthe.']])
  G('gr-lavrio', 'S019', [['03-15', 'Le train d’Athènes roule de nouveau, à 15 km/h au maximum.']])
  G('gr-thebes', 'S019', [['09-21', 'Des ingénieurs demandent de réparer d’abord la route d’Athènes à Lamia, qui passe ici.']])
  G('gr-livadia', 'S019', [['09-21', 'Des ingénieurs demandent de réparer d’abord la route d’Athènes à Lamia, qui passe ici.']])
  G('gr-lamia', 'S019', [['09-15', 'Des ingénieurs demandent de réparer d’abord la grande route vers Thessalonique.']])
  G('gr-stylida', 'S019', [['09-15', 'Des ingénieurs demandent de réparer la route de Lamia à Volos, qui passe ici.']])
  G('gr-kalambaka', 'S019', [['02-15', 'Le train de Volos revient, par morceaux.'], ['04-15', 'Le train vient de Volos sans changement.']])
  G('gr-edessa', 'S019', [['09-15', 'Des ingénieurs demandent de réparer la route des récoltes, de Thessalonique à Florina.']])
  G('gr-serres', 'S019', [['09-15', 'Des ingénieurs demandent de réparer la route de Thessalonique.']])
  G('gr-alexandroupoli', 'S020', [['10-18', 'Quelques trains arrivent de nouveau de Thessalonique.']])
  G('gr-chios', 'S004', [['01-19', 'Le courrier repart vers l’île.']]); G('gr-mytilene', 'S004', [['01-19', 'Le courrier repart vers l’île.']])
  G('gr-rethymnon', 'S049', [['01-20', 'La Crète est dirigée d’ici, tant que La Canée n’est pas libérée.']])
  // Turquie
  const U = (v, s, l) => T(v, 'TURQUIE', s, l)
  U('tr-kayseri', 'I5a', [['06-01', 'Le train rapide Toros passe ici, entre Adana et Ankara.']]); U('tr-adana', 'I5a', [['06-01', 'Le train rapide Toros part d’ici vers Ankara et Istanbul.']])
  U('tr-sivas', 'G2a', [['01-01', 'L’hiver, la neige bloque les cols vers Erzurum et vers Tokat.']])
  U('tr-malatya', 'BW6b', [['01-01', 'Pas loin, un grand pont passe l’Euphrate depuis 1932.']])
  U('tr-diyarbakir', 'G3b', [['01-01', 'Le train va plus loin depuis octobre 1944 : jusqu’à Kurtalan.']])
  U('tr-ulukisla', 'H1a', [['01-08', 'Une route ouvre vers la mer, jusqu’à Mersin.']])
  U('tr-balikesir', 'G2a', [['12-25', 'La route de Çanakkale est refaite.']])
  U('tr-askale', 'BR1a', [['01-01', 'Le train des marchandises y arrive depuis 1939.']])
  U('tr-divrigi', 'S3a', [['01-01', 'Une mine de fer. Le minerai part pour les aciéries de Karabük.']])
  U('tr-samsun', 'M5a', [['01-31', 'Le train du courrier a dix heures de retard, à cause de la neige.']])
  U('tr-mudanya', 'BG6a', [['12-24', 'Un bateau régulier relie la ville à Istanbul.']]); U('tr-bandirma', 'BG6a', [['12-24', 'Un bateau régulier relie la ville à Istanbul.']])
  U('tr-izmit', 'G2a', [['12-25', 'L’usine à papier manque de bois. Au Parlement, on parle de l’apporter par train ou par camion.']])
  U('tr-tekirdag', 'BG5a', [['01-27', 'Un bateau régulier, le Kemal, s’échoue devant le quai.']])
  U('tr-karkamis', 'BI6a', [['01-01', 'Un poste de douane, à la frontière de la Syrie, depuis 1932.']])
  U('tr-giresun', 'G2a', [['01-01', 'L’hiver, la neige bloque le col de la route de l’intérieur.']]); U('tr-van', 'G2a', [['01-01', 'L’hiver, la neige bloque les cols de la route de l’ouest.']])
  U('tr-kirklareli', 'D6b', [['01-01', 'La région vit sous l’état de siège toute l’année.']]); U('tr-canakkale', 'D6b', [['01-01', 'La ville du détroit des Dardanelles. Elle vit sous l’état de siège toute l’année.']])
  // Hongrie, Tchécoslovaquie
  const H = (v, s, l) => T(v, 'HONGRIE', s, l)
  H('hu-diosgyor', 'X0', [['01-01', 'Une ville de l’acier. Elle entre ce jour-là dans la grande ville de Miskolc.']])
  H('hu-nagykanizsa', 'ff1', [['04-01', 'Les combats arrivent dans la ville.'], ['04-15', 'L’armée allemande est partie.']])
  H('hu-bekescsaba', 'gb0', [['05-05', 'Un train par jour va à Szolnok et revient.']])
  H('hu-kaposvar', 'oa1', [['01-01', 'Un train de voyageurs par jour, dans chaque sens, vers Dombóvár.'], ['04-28', 'Les petites lignes de train reprennent aussi.']])
  H('hu-vac', 'fq2', [['02-05', 'Le premier train de voyageurs arrive de Budapest.']])
  H('hu-ozd', 'fs1', [['01-28', 'Aux forges, des ouvriers forment un comité pour relancer le travail.']])
  H('hu-szombathely', 'ff1', [['03-29', 'L’armée soviétique prend la ville.']])
  const C = (v, s, l) => T(v, 'TCHECOSLOVAQUIE', s, l)
  C('cz-prerov', 'AAE1', [['05-01', 'Les habitants se soulèvent contre les Allemands, dans ce carrefour de trains.'], ['05-09', 'La guerre est finie.']])
  C('cz-breclav', 'MD0', [['04-30', 'Un pont provisoire ramène le train de Bratislava, sur une seule voie.']])
  C('cz-kladno', 'SE1', [['05-05', 'Les usines d’acier s’arrêtent. On protège les hauts fourneaux.'], ['05-31', 'La guerre est finie.']])
  C('cz-zlin', 'DBH0', [['05-02', 'L’armée allemande s’en va. Un pont saute derrière elle.'], ['05-09', 'La guerre est finie.']])
  C('cz-ceska-trebova', 'DFB0', [['05-16', 'Le train du président s’arrête ici, en route pour Prague.'], ['05-17', 'Un grand nœud de trains.']])
  C('sk-vrutky', 'KA0', [['08-19', 'Un pont est réparé : les trains arrivent de nouveau.']])
  C('sk-zvolen', 'CDF1', [['11-15', 'La grande ligne de l’est rouvre, à l’automne.']])
  C('sk-banska-bystrica', 'CDF1', [['06-30', 'Le train repart vers Podbrezová. Il faut changer en route.']])
  C('sk-cadca', 'CDF1', [['06-30', 'Le train de Žilina roule en partie. Les ponts détruits l’arrêtent.']])
  C('sk-dubnica-nad-vahom', 'SB0', [['05-01', 'L’usine d’armes est détruite, et ses tracteurs aussi.']])
  // Nord
  T('fi-hamina', 'FINLANDE', 'M', [['01-01', 'Un port qui envoie des poteaux de bois pour les mines.']]); T('fi-pori', 'FINLANDE', 'M', [['01-01', 'Un des cinq ports ouverts tout l’hiver.']])
  T('se-gavle', 'SUEDE', 'F', [['06-15', 'D’anciens prisonniers soviétiques, venus de Norvège en train, embarquent ici.']]); T('se-sundsvall', 'SUEDE', 'F', [['06-15', 'D’anciens prisonniers soviétiques, venus de Norvège en train, embarquent ici.']])
  T('se-vasteras', 'SUEDE', 'G', [['07-01', 'L’État reprend les trains privés de la région.']]); T('se-gallivare', 'SUEDE', 'G', [['01-01', 'Une ville du minerai de fer. On n’en vend presque plus : les mineurs craignent pour leur travail.']])
  T('no-stavanger', 'NORVEGE', 'X141', [['06-30', 'Trois trains par semaine arrivent d’Oslo.']]); T('no-kristiansand', 'NORVEGE', 'X141', [['06-30', 'Trois trains de nuit par semaine arrivent d’Oslo.']])
  T('no-alesund', 'NORVEGE', 'be2', [['01-01', 'Un marin raconte : les bateaux chargent du charbon pour la pêche d’hiver.']]); T('no-mo-i-rana', 'NORVEGE', 'X141', [['06-30', 'Le train de jour d’Oslo vient jusqu’ici, trois fois par semaine.']])
  T('no-drammen', 'NORVEGE', 'X177', [['01-01', 'Les trains rapides d’Oslo à Bergen font un détour par ici.'], ['11-18', 'Les trains rapides de Bergen ne font plus le détour.']])
  T('fo-torshavn', 'DANEMARK', 'D', [['01-01', 'Elle compte 4 390 habitants.']])
  // Royaume-Uni, Chypre, Malte
  const B = (v, s, l) => T(v, 'ROYAUME_UNI', s, l)
  B('gb-birmingham', 'ahf1', [['02-06', 'Un quartier se plaint de manquer de charbon. Le ministre répond que les livraisons sont normales.']])
  B('gb-swindon', 'aaj1', [['06-06', 'Au Parlement, on se plaint du train de Gloucester : il s’arrête sans cesse.']])
  B('gb-plymouth', 'ajd1', [['12-20', 'Les équipes des locomotives se plaignent. On leur donne des repas emballés.']])
  B('gb-leeds', 'aic0', [['12-03', 'Aller à Wetherby en train coûte 2 shillings et 4 pence, en troisième classe.']])
  B('gb-york', 'ame0', [['01-01', 'Une grande gare, construite dans les années 1870.']]); B('gb-crewe', 'ahd1', [['01-01', 'Une ville du chemin de fer : voyageurs et marchandises s’y croisent.']])
  B('gb-edimbourg', 'oa0', [['01-01', 'La capitale de l’Écosse, sur la grande route qui monte de Londres.']])
  B('cy-nicosie', 'acg2', [['01-01', 'Un petit train la relie au port de Famagouste.']]); B('cy-famagouste', 'acg2', [['01-01', 'Le port de l’est. Un petit train va à Nicosie.']]); B('cy-morphou', 'acg2', [['01-01', 'Un petit train va à Nicosie.']])
  for (const v of ['larnaca', 'limassol', 'paphos']) B('cy-' + v, 'ge1', [['01-01', 'Un port. Les règles pour accoster changent cette année.']])
  B('mt-la-valette', 'aea0', [['02-02', 'Le bateau du président Roosevelt entre dans le port, sur la route de Yalta.'], ['02-04', 'Un grand port, sous autorité britannique.']])
  B('mt-luqa', 'aea0', [['02-02', 'Dans la nuit, des avions emmènent les délégations à Yalta. Un départ toutes les dix minutes.'], ['02-04', 'Un aérodrome, sous autorité britannique.']])
  B('gi-gibraltar', 'nf0', [['01-01', 'On y entre à pied depuis l’Espagne.']])
  T('at-wels', 'AUTRICHE', 'OO', [['04-16', 'Un bombardement touche la ville.']]); T('at-steyr', 'AUTRICHE', 'ST', [['05-05', 'Les Américains libèrent la ville.']])
  T('nl-denhelder', 'PAYS_BAS', 'N089', [['05-06', 'Le bateau de l’île de Texel recommence à passer.']])
}
// Zones, secteurs et fronts qui n'avaient pas de fiche. Dates : celles des états de l'Atlas (leurs sources sont reprises automatiquement).
const f = (nom, phrase, infos, voir, type = 'Territoire') => ({ type, nom, phrase, infos, voir })
const secteur = (ville, qui, quartiers) => f(`${ville} : secteur ${qui}`, `Un des quatre morceaux de la ville, tenu par l’armée ${qui}.`, { Quartiers: quartiers }, ville === 'Vienne' ? ['at-wien', 'at'] : ['de'])
export const ZONES = {
  'territoire-be-zone-allemande-ardennes': f('Ardennes belges, reprises par les Allemands', [['01-01', 'L’armée allemande a percé ici en décembre. Les Alliés la repoussent, village par village.'], ['01-28', 'Les Allemands sont repoussés.']], { Bataille: 'Les Ardennes' }, ['be']),
  'territoire-lu-zone-allemande-ardennes': f('Nord du Luxembourg, repris par les Allemands', [['01-01', 'L’armée allemande est revenue en décembre. On se bat dans la neige.'], ['02-15', 'Les Alliés ont presque tout repris.']], { Bataille: 'Les Ardennes' }, ['lu']),
  'territoire-nl-zone-liberee-sud': f('Le sud libéré des Pays-Bas', [['01-01', 'Le sud est libéré depuis l’automne 1944. Le nord et l’ouest sont encore occupés, et on y a faim.'], ['05-05', 'Tout le pays est libéré.']], { Limite: 'Les grands fleuves' }, ['nl']),
  'territoire-dk-bornholm': f('Bornholm', [['01-01', 'Une île danoise de la Baltique, occupée par les Allemands.'], ['05-09', 'Les Soviétiques y débarquent. Ils y restent toute l’année.']], { Pays: 'Danemark' }, ['dk']),
  'territoire-fr-poches-atlantiques': f('Les poches de l’Atlantique', [['01-01', 'Des soldats allemands tiennent encore des ports : Dunkerque, Lorient, Saint-Nazaire, La Rochelle, Royan.'], ['04-18', 'Royan est repris. Les autres ports sont toujours encerclés.'], ['05-08', 'Les derniers ports se rendent, avec toute l’armée allemande.']], { Ports: 'Fermés aux Alliés' }, ['fr']),
  'territoire-fr-poche-colmar': f('La poche de Colmar', [['01-01', 'Les Allemands tiennent encore un morceau d’Alsace, autour de Colmar.'], ['02-02', 'Colmar est libérée.'], ['02-09', 'Les Allemands ont repassé le Rhin.']], { Région: 'Alsace' }, ['fr']),
  'territoire-fr-zone-allemande-nord-est': f('Le nord-est encore occupé', [['01-01', 'Une bande d’Alsace et de Moselle est encore tenue par les Allemands.'], ['03-20', 'Les Alliés ont repris presque toute cette bande.']], { Région: 'Alsace et Moselle' }, ['fr']),
  'territoire-de-memel': f('Memel', [['01-01', 'Un port allemand de la Baltique, encerclé par les Soviétiques. L’Allemagne l’avait pris à la Lituanie en 1939.'], ['01-28', 'Les Soviétiques prennent la ville. Elle revient à la Lituanie, dans l’URSS.']], { 'Nom d’aujourd’hui': 'Klaipėda' }, ['su-v-lt-klaipeda', 'su-r-lituanie']),
  'territoire-de-dantzig': f('Dantzig', [['01-01', 'Un grand port. L’Allemagne l’a pris en 1939.'], ['03-30', 'Les Soviétiques et les Polonais prennent la ville, en ruines. La Pologne s’y installe.']], { 'Nom d’aujourd’hui': 'Gdańsk' }, ['pl-gdansk', 'pl']),
  'territoire-de-zone-alliee-ouest': f('L’Allemagne déjà prise par les Alliés', [['01-01', 'Un petit bout d’Allemagne, autour d’Aix-la-Chapelle. Les Américains le dirigent.'], ['03-07', 'Les Alliés avancent jusqu’au Rhin.'], ['05-08', 'Toute l’Allemagne est occupée.']], { 'Qui commande': 'L’armée américaine' }, ['de']),
  'territoire-de-koenigsberg': f('Königsberg', [['04-09', 'La grande ville de Prusse-Orientale se rend aux Soviétiques.'], ['08-01', 'Les Alliés acceptent l’idée de la donner à l’URSS.']], { 'Nom d’aujourd’hui': 'Kaliningrad' }, ['su', 'de']),
  'territoire-de-berlin': f('Berlin', [['05-02', 'La ville se rend aux Soviétiques. Ils la dirigent seuls.'], ['07-01', 'Les Américains et les Britanniques arrivent. La ville sera partagée.'], ['08-12', 'Quatre armées se partagent la ville.']], { 'Qui commande': [['05-02', 'Les Soviétiques'], ['07-11', 'Les Alliés, ensemble']] }, ['de']),
  'territoire-de-est-admin-pologne': f('L’est de l’Allemagne, confié à la Pologne', [['08-01', 'Les Alliés confient ces terres à la Pologne, en attendant un traité. Les Allemands doivent partir.'], ['11-27', 'La Pologne y met sa propre administration.']], { Limite: 'Les fleuves Oder et Neisse' }, ['pl', 'de']),
  'territoire-de-berlin-us': secteur('Berlin', 'américaine', 'Au sud-ouest'), 'territoire-de-berlin-gb': secteur('Berlin', 'britannique', 'À l’ouest'), 'territoire-de-berlin-fr': secteur('Berlin', 'française', 'Au nord-ouest'), 'territoire-de-berlin-su': secteur('Berlin', 'soviétique', 'À l’est'),
  'territoire-at-vienne': f('Vienne', [['09-01', 'Quatre armées se partagent la ville. Le centre est gardé par les quatre ensemble.']], { 'Qui commande': 'Les quatre Alliés' }, ['at-wien', 'at']),
  'territoire-at-vienne-us': secteur('Vienne', 'américaine', 'Neubau, Josefstadt, Hernals, Alsergrund, Währing, Döbling'), 'territoire-at-vienne-gb': secteur('Vienne', 'britannique', 'Hietzing, Margareten, Meidling, Landstraße, Simmering'), 'territoire-at-vienne-fr': secteur('Vienne', 'française', 'Mariahilf, Penzing, Fünfhaus, Ottakring'), 'territoire-at-vienne-su': secteur('Vienne', 'soviétique', 'Leopoldstadt, Brigittenau, Floridsdorf, Wieden, Favoriten'),
  'territoire-at-vienne-centre': f('Vienne : le centre', 'Le cœur de la ville. Les quatre armées le gardent ensemble.', { Quartier: 'Innere Stadt' }, ['at-wien', 'at']),
  'territoire-it-zone-allemande-nord': f('Le nord de l’Italie, tenu par les Allemands', [['01-01', 'L’armée allemande tient le nord. Un gouvernement fasciste, celui de Mussolini, y travaille avec elle.'], ['04-25', 'Les villes se soulèvent.'], ['05-02', 'Les Allemands se rendent.']], { Limite: 'Le front, au sud de Bologne' }, ['it']),
  'territoire-it-zone-alliee-sud': f('Le sud de l’Italie, avec les Alliés', [['01-01', 'Le gouvernement italien dirige ici, sous l’œil des Alliés. Près du front, l’armée alliée commande.'], ['05-02', 'La guerre est finie dans tout le pays.']], { Capitale: 'Rome' }, ['it', 'it-rome']),
  'territoire-it-dodecanese': f('Le Dodécanèse', [['01-01', 'Des îles italiennes, près de la Turquie. Les Allemands les tiennent.'], ['05-08', 'Les Allemands se rendent. Les Britanniques dirigent les îles.']], { Îles: 'Rhodes, Leros, Kos…' }, ['it', 'gr']),
  'territoire-it-ozak': f('Trieste et l’Istrie, sous ordre allemand', [['01-01', 'Ici, ce sont des Allemands qui dirigent directement, pas le gouvernement de Mussolini.'], ['05-02', 'Les Yougoslaves et les Alliés arrivent à Trieste.']], { Villes: 'Trieste, Gorizia, Udine' }, ['it', 'yu']),
  'territoire-it-ozav': f('Les Alpes de Bolzano, sous ordre allemand', [['01-01', 'Ici, ce sont des Allemands qui dirigent directement, pas le gouvernement de Mussolini.'], ['05-02', 'Les Allemands se rendent.']], { Villes: 'Bolzano, Trente, Belluno' }, ['it', 'at']),
  'territoire-it-trieste': f('Trieste', [['05-01', 'Les Yougoslaves entrent dans la ville.'], ['05-02', 'Les Britanniques arrivent et prennent le port. Les Yougoslaves dirigent la ville.'], ['06-12', 'Les Yougoslaves quittent la ville. Les Alliés la dirigent.']], { Dispute: 'L’Italie et la Yougoslavie la veulent toutes les deux' }, ['it', 'yu']),
  'territoire-it-udine-amg': f('Udine, encore sous les Alliés', 'L’Italie reprend la direction du nord. Ici, près de la Yougoslavie, les Alliés restent.', { Région: 'Udine' }, ['it']),
  'territoire-su-courlande': f('La poche de Courlande', [['01-01', 'Une armée allemande est coincée au bord de la mer, en Lettonie.'], ['05-08', 'Elle se rend.']], { Région: 'L’ouest de la Lettonie' }, ['su-r-lettonie']),
  'territoire-su-touva': f('Touva', 'Un petit pays d’éleveurs, près de la Mongolie. L’URSS l’a absorbé en octobre 1944.', { 'Fait partie de': 'La Russie, dans l’URSS' }, ['su-r-rsfsr', 'mn']),
  'territoire-su-petsamo': f('Petsamo', 'Un bout de côte au nord, avec un port et du nickel. La Finlande l’a donné à l’URSS en 1944, pour avoir la paix.', { 'Nom russe': 'Petchenga' }, ['su-r-rsfsr', 'fi']),
  'territoire-su-sakhaline-sud': f('Le sud de Sakhaline', [['08-25', 'Le sud de l’île était japonais. L’armée soviétique vient de le prendre.']], { 'Qui commande': 'L’armée soviétique' }, ['su-e-sakhaline', 'su']),
  'territoire-su-kouriles-meridionales': f('Les îles Kouriles du sud', [['09-05', 'Des îles japonaises, prises par l’armée soviétique. Le Japon les réclame encore aujourd’hui.']], { 'Qui commande': 'L’armée soviétique' }, ['su']),
  'ligne_front-de-su-est-europe': f('Le front de l’Est', [['01-01', 'L’armée soviétique est sur la Vistule, en Pologne, et autour de Budapest.'], ['01-12', 'Elle attaque. En trois semaines, elle arrive près de Berlin.'], ['04-16', 'Elle attaque Berlin.']], { 'Face à face': 'L’Allemagne et l’Union soviétique' }, ['su', 'de', 'pl'], 'Ligne de front'),
  'ligne_front-de-ouest-europe': f('Le front de l’Ouest', [['01-01', 'On se bat dans les Ardennes, sous la neige.'], ['03-07', 'Les Américains passent le Rhin, à Remagen.'], ['04-25', 'Les Américains et les Soviétiques se rejoignent sur l’Elbe.']], { 'Face à face': 'L’Allemagne et les Alliés' }, ['de', 'be', 'fr'], 'Ligne de front'),
  'ligne_front-de-fi-laponie': f('Le front de Laponie', 'Les derniers soldats allemands de Finlande tiennent derrière une rivière, tout au nord.', { 'Face à face': 'L’Allemagne et la Finlande' }, ['fi'], 'Ligne de front'),
  'ligne_front-it-italie': f('Le front d’Italie', [['01-01', 'Le front est bloqué par l’hiver, dans les montagnes au sud de Bologne.'], ['04-09', 'Les Alliés attaquent.'], ['04-21', 'Bologne est libérée.']], { 'Face à face': 'L’Allemagne et les Alliés' }, ['it'], 'Ligne de front'),
}
