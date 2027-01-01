# Atlas — Journal des décisions

Une ligne par décision, datée. Plus récente en haut. Ce journal remplace les versions éparpillées dans les conversations : si ce n'est pas ici, ce n'est pas décidé.

## 01/01/2027 (soir, fin) — contours, bloc 2 : Roumanie

- **Roumanie** : 41 départements (județe) dessinés sur 58. Ancien royaume et Dobroudja : communes actuelles réunies selon leur département d'avant 1950. Moldavie, Transylvanie et Banat : OpenHistoricalMap, seulement quand la surface colle à celle de 1930.
- **Vâlcea et Teleorman** dépassent de 15 % la surface de 1930 alors que leurs voisins collent : dessinés, avec « contour à vérifier » dans la fiche.
- **17 départements sans contour** (Alba, Bihor, Brașov, Câmpulung, Caraș, Mureș, Rădăuți, Sălaj, Satu Mare, Severin, Sibiu, Someș, Suceava, Târnava Mare, Târnava Mică, Trei Scaune, Turda) : question à Guizmo au STOP.
- Refusé : RoHGIS, geo-spatial.org et ses copies (CC BY-SA), REGIS (NC).

## 01/01/2027 (soir, suite) — contours, bloc 2 : Yougoslavie et Bulgarie

- **Yougoslavie** : un seul pays, six républiques à l'intérieur (unités fédérales jusqu'au 31/01/1946). Voïvodine et Kosovo-Métochie à l'intérieur de la Serbie à partir de septembre 1945. Istrie et littoral slovène arrivent le 15/09/1947. Ces limites internes pourront servir de base pour 1991-1992, après vérification.
- **Bulgarie** : neuf régions, d'après la liste de fin 1945 relevée par Ether.
- **Albanie bloquée** : les seuls districts libres sont trop gros (5 préfectures sur 10 avec 14 à 36 % d'écart). Question à Guizmo au STOP : contour estimé ?

## 01/01/2027 (soir) — contours, bloc 2 : France, Pologne, Tchécoslovaquie, Hongrie, Grèce

- **Réponses de Guizmo au STOP du bloc 1** : Bordeaux et Toulouse en contour **estimé**, signalé comme tel ; Danemark, on garde les 20 km estimés ; Dublin et Limerick sans contour ; Royaume-Uni, chercher d'abord une source libre, **pas de CC BY-SA** ; feu vert pour le bloc 2.
- **Pologne** : voïvodies à chaque date de loi, de janvier 1945 à 1949 (10 au 1er janvier 1945, 14 en juin 1946). Contrôlées avec les surfaces de 1946 : presque toutes à moins de 3 %.
- **Tchécoslovaquie** : Bohême, Moravie-Silésie, Slovaquie. Les 19 régions de 1949 restent à dessiner.
- **Hongrie** : 25 comitats dans les frontières de 1938 ; Balatonfüred passe à Veszprém en juillet 1945.
- **Grèce** : 45 nomes et le mont Athos en 1945 ; Imathie (1946), Piérie, Argolide et Corinthie (1949), Dodécanèse (1947).
- **Sources refusées** : base REGIS (usage non commercial, annexe p. 85-87), geo-spatial.org (CC BY-SA), Albanie de HDX (tirée de GADM), Monténégro de HDX (OpenStreetMap).
- Outil commun nouveau : `outils/geo/pays_neuf.py` (morceaux dessinés une fois, assemblés à chaque date).

## 01/01/2027 (18 h 30) — France 1946, première vraie feuille de la pile

- **En ligne** : 126 fiches (`data/fiches/france_1946.json`, écrites par `outils/fiches/france_1946.mjs`). Mêmes identifiants qu'en 1945 ; nouveaux faits préfixés `e46-`. Modèle à suivre pour les autres pays.
- **Décision de Guizmo** : Ether peut enchaîner les 32 autres pays de 1946. STOP enlevé de sa file d'attente ; le prochain est au bilan de 1946.
- **Gardé hors de l'écran** (6 points « bloque » d'Ether) : cession de Tende dans un projet de traité, loi du 25 mai sur les transports, mouchard, 13 tonnes par essieu, plaques des deux-roues, tarifs de Vienne.
- **Outils** : `annee('1946')` dans `commun.mjs` ; un lien « Voir aussi » peut mener à une feuille plus ancienne (validateur).
- **Fiume (Carnaro)** a sa fiche de région, comme demandé par « contours ».

## 01/01/2027 (nuit, fin du bloc 1) — contours : Espagne, Portugal, Irlande

- **Espagne, 50 provinces** : IGN (CC BY 4.0). Gátova rendue à Castellón (partie en 1995). San Quirce de Riopisuerga (Burgos, 1973) non rendu.
- **Portugal, 11 provinces de 1936 et 4 districts des îles** : communes actuelles réunies d'après l'étude de Tomás et Valério (université de Lisbonne), qui cite le décret de 1936. Alcochete, Moita et Montijo sont en Estremadura, contrairement à ce qu'écrit Wikipédia. Les 18 districts du continent ne sont pas dessinés, pour ne pas croiser deux découpages sur la carte.
- **Irlande, 27 comtés, Cork et Waterford** : OpenHistoricalMap. Dublin et Limerick (les villes) manquent.
- **STOP du bloc 1.** Questions à Guizmo : Bordeaux et Toulouse (contour estimé ?), limite Haderslev – Tønder (garder l'estimation ou ouvrir un compte danois gratuit), licence du Royaume-Uni.

## 01/01/2027 (nuit, suite) — contours : trous d’Italie, de Suède, des Pays-Bas et du Luxembourg ; Belgique

- **Italie, 94 provinces sur 94** : les 11 contours écartés en octobre étaient bons à l'intérieur ; il leur manquait les terres cédées en 1947. Elles vont maintenant jusqu'à la frontière de 1945 (Turin +146 km², Coni +450). Trieste et Carnaro (Fiume) : OpenHistoricalMap. Gorizia et Istrie : ce qui reste, à 1 % des surfaces officielles. Modène n'est plus un trou.
- **Carnaro (Fiume) avait été reportée** (R2IT-08) : fiche créée, `subdivision-hr-carnaro`. À faire par « bac à sable visuel » : relancer `outils/fiches/lieux_1945.mjs`.
- **15/09/1947** : Trieste, Istrie, Zara et Carnaro s'arrêtent ; Turin, Coni, Imperia, Aoste et Gorizia sont réduites.
- **Suède** : Stockholm et son comté, puis Spånga rattachée à la ville le 01/01/1949. **Pays-Bas** : Brabant-Septentrional. **Luxembourg** : Diekirch, Grevenmacher, Remich, Vianden, puis le Kammerwald le 23/04/1949.
- **Belgique, 9 provinces** d'avant la frontière linguistique de 1963 (Comines et Mouscron en Flandre, Fourons à Liège).
- **France** : Bordeaux et Toulouse restent sans contour (Gironde et Landes non prouvées) ; question gardée pour le prochain STOP.

## 01/01/2027 (nuit) — contours : Norvège et Danemark

- **Feu vert de Guizmo** : Finlande validée. On enchaîne les pays de `claude/FILE_CONTOURS.md` (projet claude.ai) et on les publie sans attendre, jusqu'au prochain STOP.
- **Outil commun** : `outils/geo/regions.py` (partition propre, calée sur le pays de l'Atlas), `ohm.py` (OpenHistoricalMap, avec contrôle des licences), `registre.py`.
- **Norvège, 20 fylker** : limites officielles de 1998, moins chaque changement listé par SSB (Skoger, Innset, Øvre Jondalen, Flatnes, Aker, Bergen). Innset et Skoger contrôlés sur la carte officielle de 1941. Oslo absorbe Aker le 01/01/1948 : dessiné. Anciennes villes d'Oslo et de Bergen faites de quartiers entiers : un peu trop grandes (21 km² au lieu de 16 ; 48 au lieu de 36).
- **Danemark, Copenhague et 22 amter, Féroé** : OpenHistoricalMap (CC0). Surfaces à moins de 3 % du tableau officiel de 1940 pour la plupart. Limite Haderslev – Tønder estimée sur 20 km environ.

## 01/01/2027 (17 h) — voile de l'URSS allégé, rivage de la Caspienne recalé (remarques de Guizmo)

- **Voile** : l'URSS était peinte deux fois, le pays puis ses républiques. Une zone du même camp que son pays n'est plus repeinte (`deja_peint` dans `features.ts`), et la couleur des camps est un peu plus légère partout.
- **Caspienne et Aral** : le rivage de 1946 relevé à petite échelle ne suivait pas l'eau affichée. Résultat : des bandes sans république, et une côte prise pour une frontière « URSS – Iran, Afghanistan… ». Les républiques suivent maintenant le même trait de côte que l'URSS (`outils/chronologie/raccord_caspienne.py`, à relancer après `raccord_R1945-1949.py`).
- **Limite à garder en tête** : ce rivage est récent, pas celui de 1945. À remplacer si on trouve un vrai relevé libre des années 1940.

## 01/01/2027 (soir) — complément 1945 d'Ether intégré, et une file d'attente pour Ether

- **Une fiche « Quand ça repart » dans chaque pays (33)** : camions pendant la guerre, accords de commerce, ports, trains, passages à la frontière. Outil : `outils/fiches/reprise_1945.mjs`, puis relancer `lieux_1945.mjs`. Aucune première date de camion ou de train de commerce n'est assez prouvée : on ne l'écrit nulle part comme « le premier ».
- **Plaques** : couleurs pour l'Islande (blanc sur noir), la Hongrie (noir sur blanc, blanc sur noir pour le transport public), la Turquie (couleurs d'Istanbul en 1938, dit sur la plaque). Finlande : deux couleurs possibles, expliquées.
- **Ajouts** : traversée de la Kolyma gelée (5 et 12 décembre), routes de Tirstrup et de Bielsko – Cieszyn, bétail acheté au Xinjiang, commerce Turquie – Syrie.
- **Gardé en réserve** : les deux dates possibles de l'accord commercial franco-belge (13 ou 22 février). Seul l'accord d'argent du 23 est affiché.
- **File d'attente d'Ether** (demande de Guizmo : ne plus copier-coller) : `00_FILE_ATTENTE_ETHER.md` et `00_DEMANDE_ANNEE_SUIVANTE.md`, à la racine du dossier d'échange. Tenue par Claude. Premier essai : France 1946, puis arrêt pour l'avis de Guizmo.

## 01/01/2027 (16 h 30) — la pile de feuilles : une fiche par année, et on peut ressortir les anciennes

- **Décision de Guizmo** : une feuille par année, posée sur les anciennes, jamais mélangées. Les bords des anciennes dépassent et se cliquent. Quand il y en a trop, on regroupe par dizaine (en 1970 : 1960, 1950, 1945) ; une dizaine cliquée montre ses années.
- **Fait** : `app/src/engine/pile.ts`, `app/src/ui/Pile.tsx`, `FicheSimple.tsx`. Jusqu'à 5 anciennes feuilles, une par une ; au-delà, par dizaine. Seules les années qui ont une fiche apparaissent.
- **Pour écrire 1946** : un fichier `data/fiches/<pays>_1946.json`, mêmes identifiants que 1945, avec seulement ce qui change et les chiffres de 1946. Capitale, pays, statut, plaque et boutons sont repris tout seuls de la feuille précédente (liste `DURABLE`). Un chiffre n'est jamais repris.
- Invisible sur le site tant qu'aucune fiche de 1946 n'existe. Essayé avec de fausses fiches jusqu'en 1970, jamais mises en ligne.

## 01/01/2027 (soir) — contours : les 10 grandes régions de Finlande (essai)

- **Méthode** : communes historiques SAPO (CC BY 4.0) réunies par province, d'après l'annuaire statistique finlandais 1944-45 (tableau 15). Liste de chaque commune : `outils/geo/fi_laanit_1945_communes.json` ; outil : `outils/geo/fi_laanit_1945.py`.
- **Les communes sans contour de 1945 ne gênent pas** : 78 ont un contour d'une autre année, posé seulement dans les vides ; 11 très petites ou sans dessin vont à la province voisine.
- **Contrôle** : surfaces comparées au tableau 2 de l'annuaire (début 1945). Écart de 0,1 à 0,6 % pour sept provinces ; Turku et Pori -2,8 %, Uusimaa -4,1 %, Åland -28 % : petites îles absentes de nos côtes (Natural Earth).
- **Statut** : « reconstitué » ; limites intérieures justes à 1 ou 2 km près.
- **Par changement** : un seul changement dessiné, la Laponie perd Jäniskoski-Niskakoski (176 km²) le 18/04/1947. Repéré, pas appliqué : cinq communes d'Uusimaa passent à Kymi vers 1946-1949, date à prouver. Viipuri devient Kymi en 1945, jour inconnu (R2FI-03).
- **En attente** : avis de Guizmo avant de passer à la Norvège.

## 01/01/2027 (soir, suite) — « Continuer » ne boucle plus, idée de la pile de feuilles

- **Lecture** : « Continuer » rouvrait parfois le même moment (procès de Nuremberg). Le compteur pouvait reculer d'un instant et repasser sur la même date. Corrigé dans `app/src/App.tsx` et `app/src/lecture/Lecture.tsx`. Même chose après la fiche d'un flux : le moment déjà vu ne se rouvre plus.
- **Modène (Italie)** : un trou au milieu des provinces, car son contour de 1945 a été écarté par prudence (R2IT-06). À reprendre par la conversation « contours ».
- **Passage d'une année à l'autre, idée de Guizmo** : une fiche par année, posée sur les anciennes comme des feuilles empilées ; on ne modifie jamais les anciennes. Retenue comme base pour 1946. À décider : peut-on cliquer sur une feuille du dessous ?

## 01/01/2027 (fin d'après-midi) — photos CC BY-SA, 3D en bonus, conversation « contours »

- **Photos** : la licence CC BY-SA est acceptée par Guizmo, **pour les photos seulement** (nom du photographe écrit ; une photo retouchée reste partageable). Pour les contours et les données, rien ne change.
- **Scènes 3D** : du bonus. Elles ne s'ouvrent pas pendant la lecture. Un bouton dans la fiche de l'événement ouvre la scène quand il y en a une.
- **Contours des régions et des frontières** : une conversation à part. On dessine par changement, pas par année ; les grandes régions d'abord.

## 01/01/2027 (soir) — les fiches passent d'une année à l'autre, régions de tous les pays, étiquette des flux

- **Passage à 1946** : sans nouvelle fiche, la dernière écrite reste affichée, avec « Dernier état connu : fin 1945 » à la place de la date (`lotDu` et `ancienne` dans `app/src/engine/fiches.ts`). Ether ne livre donc que **ce qui change** en 1946. Reste à faire avec le premier pays de 1946 : mélanger les nouveautés de 1946 et l'état de 1945 dans une même fiche, sans faire passer un chiffre de 1945 pour un chiffre de 1946.
- **Régions** : bouton « Les régions » dans la fiche de 15 pays. Elles existaient déjà dans l'Atlas, mais leur contour manque sur la carte pour plusieurs pays (Finlande, Norvège, Danemark, Espagne, Portugal, Royaume-Uni, Irlande, Belgique…).
- **Flux** : plus d'étiquette au-dessus du curseur ; on clique pour lire (demande de Guizmo).
- **Plus tard** : photos libres des camions et véhicules de l'époque dans les fiches (exemple : le Sisu S-22).

## 01/01/2027 (après-midi) — plus de lieu vide en 1945, plaques des républiques, frontières avec les pays hors de l'Atlas

Décisions de Guizmo : les fiches servent à donner les données, pas à dire « à compléter » ; on ne dessine pas la Chine ni le Moyen-Orient, mais on montre la frontière.

- **Lieux sans fiche** : `outils/fiches/lieux_1945.mjs` écrit une fiche courte pour les 1 965 lieux qui n'en avaient pas (villes, régions, zones, fronts). La base vient de l'Atlas (pays, rôle, nom de 1945) ; les faits datés sont dans `lieux_1945_faits.mjs`. **À relancer après chaque changement des fiches d'un pays** : `node outils/fiches/lieux_1945.mjs <dossier des lots>`. Une fiche écrite à la main passe toujours devant.
- **Plaques des républiques d'URSS** : 15 sur 16, « modèle probable » (liste de collectionneurs). Moldavie : rien trouvé.
- **Frontière avec un pays hors de l'Atlas** : une fiche peut avoir une `paire` d'un seul territoire (`fiches.ts`, une ligne). Faites : Mongolie – Chine, Turquie – Syrie/Irak/Iran, URSS – Iran/Afghanistan/Chine/Corée.
- **« On ne sait pas » et « à confirmer »** : la ligne disparaît tant que la donnée manque ; le manque va dans « Ce qu'on ne sait pas encore » (`nettoyer` dans `commun.mjs`). Le validateur accepte une info qui redevient inconnue (texte vide).
- **Bilan d'Ether (1945)** : dates corrigées (douane de Čop, prix grec, véhicules mongols, Narvik, Suisse – Liechtenstein, Transylvanie du Nord), cardinaux ajoutés aux plaques rouges du Vatican.
- **À faire avant 1946** : le 1er janvier 1946, toutes les fiches disparaissent (le moteur ne lit que l'année demandée). Il faut garder le dernier état connu.

## 01/01/2027 — sept derniers pays de 1945 : toutes les fiches pays de 1945 sont faites

- Intégrés d'après les livraisons d'Ether : Norvège (32 fiches), Suède (28), Finlande (29), Turquie (27), Mongolie (22), Vatican (13), Saint-Marin (15).
- Plaques par région ajoutées : Norvège (20 lettres, 1931-1971) et Suède (25 codes, 1907-1973).
- Plaques par usage dans les fiches. Mongolie : on montre les mots du règlement en cyrillique, le modèle du numéro est inconnu.
- Vatican et Saint-Marin : lettres rouges ou bleues sur blanc, écrites en note (l'affichage ne sait pas encore colorer les lettres).
- Mongolie et Chine : un thème, pas une frontière cliquable, car la Chine n'est pas dans l'Atlas.
- Les points « bloque » d'Ether ne sont pas affichés.

## 01/01/2027 — plaques : civil, État, armée, et alphabets visibles

- **Demande de Guizmo** : montrer les plaques par usage (civil, État, armée, police, taxi, diplomate, essai), par pays et par année, et de vrais alphabets étrangers.
- Bouton « Voir les plaques » ajouté pour l'URSS, la Bulgarie, la Grèce, la Yougoslavie, l'Albanie, la Hongrie, la Roumanie, la Tchécoslovaquie, la Pologne, l'Allemagne et l'Autriche. Numéros toujours inventés ; « couleurs à confirmer » quand la couleur n'est pas prouvée.
- Exemples choisis pour que le cyrillique se voie (ФЮ, Шн). Les lettres par région de l'URSS viennent d'une liste à confirmer. À Berlin, les lettres russes БГ sont retrouvées à partir d'une transcription latine (BG).
- Pour chaque année suivante : reprendre ces types et noter ce qui change.
- **Photos libres** : à décider par Guizmo (licence CC BY-SA, pas encore dans la liste acceptée ; l'affichage d'une photo dans une fiche touche `app/src`).

## 01/01/2027 — flux cliquables, étiquettes transparentes, photo d'Auschwitz

Demandes de Guizmo. Conversation « détails visuels ».

- **Chaque flux a sa fiche**, comme un moment fort : pourquoi, combien, trajets, sources. On l'ouvre en cliquant sur le flux (trait ou véhicule, sur la carte) ou dans le panneau « Ce qui bouge ». La lecture s'arrête, la carte va voir le trajet cliqué. Le panneau ne garde que les noms et les véhicules : plus de résumé dedans.
- **Étiquettes (pays, régions, villes, plaques) presque transparentes de loin**, un peu plus visibles de près, pleines au survol. Variables `--fond-nom` et `--bord-nom` dans `styles.css`.
- **Photo dans un moment** : champ `photo`. Première : le camp principal d'Auschwitz vu d'avion le 21/12/1944 (NARA 306035, domaine public). Écartées : la vue de Birkenau du 25/08/1944, où l'on voit des prisonniers menés aux chambres à gaz, et les vues annotées par la CIA.
- **Décidé, pas encore fait** : les flux suivront les vraies routes et voies ferrées dessinées, pays par pays, quand elles seront prêtes (France d'abord). La vue de près (Liège…) est traitée par les vues aériennes, pas ici.

## 01/01/2027 — plaques « modèle probable », deux drapeaux albanais, fin des « commencé »

- **Plaques (Guizmo)** : on montre à quoi ressemblait une plaque de l'époque, même sans la liste des régions. Exemples ajoutés pour la Bulgarie, la Grèce, la Yougoslavie (Slovénie) et l'Albanie, avec un numéro inventé et la mention « modèle probable ». Cette décision passe devant la règle « un point bloqué n'est pas affiché », pour les plaques seulement.
- **La fiche « plaques » explique le système (Guizmo)** : comment se lit la plaque, couleurs, alphabet, forme. Complété pour la Bulgarie, l'URSS, la Grèce, l'Albanie, la Yougoslavie, la Hongrie et l'Allemagne. À faire pareil pour les pays suivants.
- **Albanie** : sources en désaccord sur l'étoile en 1945, donc les deux drapeaux sont montrés côte à côte.
- **Yougoslavie 1945** : un seul pays, les républiques ne sont pas séparées.
- **Ratissage** : une livraison finie n'a plus de point « commencé ». À la place : « fait, données partielles », en écrivant ce qui manque. Le tableau de suivi compte ces points comme finis.

## 31/12/2026 (soir) — détails visuels de la lecture 1945, première série

Demandes de Guizmo, à la voix, en regardant la lecture. Conversation « détails visuels ».

- **Les trois parties de l'Europe** : bande bleue du côté libéré le long des fronts (janvier-mai, s'efface en zoomant), calculée dans le navigateur à partir de l'avancée estimée ; terres neutres exclues (`outils/lecture/terre_fronts.py`). Au 1er janvier : zoom fixe 3,3, trois mots et trois flèches.
- **Scènes** : de petits dessins montrent ce que dit le texte (chars, soldats, sous-marin, paquebot, navire, pont). Rouge à étoile = Armée rouge, bleu = Américains, vert d'eau = partisans yougoslaves. Ils arrivent puis restent sur place. Toujours dits « Dessins imaginés » ; les directions d'arrivée sont approximatives. `app/src/lecture/scene.ts`, champ `scene` des moments.
- **Moments graves : dessins immobiles.** Wilhelm Gustloff : paquebot et sous-marin posés près du lieu du naufrage, trajet en pointillé, pas de scène de naufrage. Auschwitz : les deux camps situés, aucun dessin, et le décor imaginé est coupé.
- **Zoom beaucoup plus près** sur chaque moment (`cadre`), puis une vue plus large pour certains (`puis`).
- **Petit drapeau** sur les villes dont un moment raconte la prise, jusqu'au 9 mai.
- **Flux** : une ligne « pourquoi », départ et arrivée écrits sur la carte, la carte va sur le flux cliqué. Échange Pologne-Ukraine expliqué (accord du 9 septembre 1944).
- **Fiche d'un moment** : un clic dans le vide ne la ferme plus ; fermée, un bouton « Revoir » la rouvre.
- Textes allongés avec sources : Sarajevo, Yalta (trois palais), Wilhelm Gustloff, Remagen, Vienne.
- Satellite simulé : il n'est plus caché de près dans les zones occupées (Sarajevo, Slovaquie…). Fleuves plus larges de près.
- **Pour « bac à sable visuel »** : le point de la fiche `de-e-remagen` est environ 1 km trop au sud ([7.24, 50.57]) ; le pont était vers [7.244, 50.5795].

## 31/12/2026 — Sept pays de plus pour 1945

- Fiches 1945 ajoutées d'après les livraisons d'Ether : Hongrie, Tchécoslovaquie, Bulgarie, Yougoslavie, Roumanie, Albanie, Grèce (216 fiches). Les points « bloque » ne sont pas affichés.
- Zones à part avec leur propre fiche : État slovaque, sud de la Slovaquie, Ruthénie, Zaolzie, est de la Hongrie, Budapest encerclée, nord de la Transylvanie, zones allemande et partisane en Yougoslavie, Trieste et Istrie, Athènes, ouest de la Crète, Milos.
- Les six républiques yougoslaves ne sont pas séparées : la carte n'a pas encore leur tracé de 1945.
- Aucun code de plaque placé sur la carte pour ces pays : Ether n'a pas pu prouver les listes par région en 1945.
- Point du pont de Remagen corrigé.
- Il reste sept pays pour finir 1945 : Norvège, Suède, Finlande, Turquie, Mongolie, Vatican, Saint-Marin.

## 31/12/2026 (soir) — contours estimés de l'Ukraine et de la Biélorussie en 1945

- Accord de Guizmo : « on fait estimé ». Le contour de 1946 redessiné par l'Atlas colle à 99,6 % (Ukraine, sans la Ruthénie subcarpatique) et 99,8 % (Biélorussie) avec la frontière de l'URSS déjà dessinée pour 1945. Il est donc repris et ajusté à l'ouest sur cette frontière.
- Fichiers `…-1945-01-01-e.geojson` (`e` = estimé), script `outils/chronologie/contours_1945_ukraine_bielorussie.py`. Ruthénie subcarpatique ajoutée à l'Ukraine le 30/01/1946, date du traité. Recouvrements recalculés.
- Les deux républiques sont cliquables dès janvier 1945 ; la fiche dit « Contour sur la carte : estimé, d'après celui de 1946 ».
- Vue aérienne des pays sans photos utilisables (Belgique…) : simulée à partir de données libres, jamais redessinée d'après des photos interdites.

## 31/12/2026 (soir) — deux conversations sans se gêner

- Guizmo veut une conversation à part pour les détails visuels de 1945. Partage : **« intégration »** touche `data/fiches`, `data/plaques`, `outils/fiches` ; **« détails visuels »** touche `app/src`, `app/public`, `outils/lecture` et `data/lecture`. `docs/JOURNAL_DECISIONS.md` et `docs/REPRISE.md` sont communs.
- Les fiches et les plaques sont maintenant lues toutes seules par le site (`app/src/engine/fiches.ts`) : ajouter un pays ou une année ne touche plus au code.
- Envoi : `outils/envoi.sh <archive> "<message>" <commit de départ>`. Il s'arrête si une autre conversation a changé un des fichiers depuis ce commit, et n'envoie que les fichiers de l'archive.
- **Pas d'explication à l'écran quand une donnée manque** (Guizmo) : on ne l'affiche pas, c'est tout. Retiré : « les sources se contredisent » (plaques d'URSS et de Bornholm).
- **Le cœur de l'Atlas commence après la guerre** (Guizmo) : comment on est passé de 1945 à aujourd'hui (traités, routes, ponts, tunnels, indépendances, murs qui tombent, camions lituaniens à Lyon). Pour la fin de 1945 : premiers camions de fret, comment chaque pays a appris la fin de la guerre.
- Départementales secondaires : pas nécessaires. Être au plus près de ce qui existait pour le reste.

## 31/12/2026 (soir, suite) — Autriche, Liechtenstein et URSS en fiches 1945

- Autriche 40 fiches (avec les quatre zones), Liechtenstein 16, URSS 63. Total 119.
- **Les seize républiques d'URSS ont chacune leur fiche et leur territoire**, comme demandé par Guizmo (utile pour les indépendances). Estonie, Lettonie, Lituanie : la fiche dit que l'annexion de 1940 est contestée. L'Ukraine et la Biélorussie n'ont pas de contour propre avant 1946 : un clic y ouvre la fiche URSS, d'où l'on ouvre la république.
- Allemagne : cinq fiches ajoutées pour les quatre zones et la Sarre (à partir de juin 1945, un clic y ouvrait une fiche vide).
- Plaques sur la carte : Autriche (lettres du Reich, jusqu'à la capitulation), Liechtenstein (FL). URSS : pas de lettres par région, les sources d'Ether se contredisent (points « bloque »).
- Lancés par Guizmo chez Ether : Tchécoslovaquie, Hongrie, Yougoslavie, Bulgarie, Roumanie, Albanie, Grèce.
- **Vision (Guizmo)** : une vue aérienne détaillée pour tout le territoire de l'Atlas. Essai en cours sur Strasbourg dans la conversation « routes France 1945 ». Rien à généraliser avant son avis sur l'essai.

## 31/12/2026 (nuit) — huit pays de plus en fiches 1945

Demande de Guizmo : intégrer les ratissages livrés. Fiches écrites par Claude d'après les livraisons d'Ether : Pays-Bas 28, Irlande 20, Islande 15, Danemark 27 (avec les Féroé), Royaume-Uni 33 (avec Irlande du Nord, Jersey, Guernesey, Gibraltar, Malte, Chypre), Italie 34, Pologne 35, Allemagne 47. Total : 239 fiches.

- Les points « bloque » d'Ether ne sont pas affichés. Quand rien n'est établi, la fiche dit « On ne sait pas ».
- Camps, marches forcées, siège de Breslau, enfants de Windermere : faits et sources seulement, aucun nom de victime, rien d'imaginé.
- Lettres de plaque sur la carte : Pays-Bas (provinces), Irlande, Islande, Danemark, Royaume-Uni (villes à une lettre et Irlande du Nord), Italie, Allemagne (système du Reich, jusqu'à la capitulation). Italie : cinq sigles viennent de la livraison, les autres sont les sigles officiels des provinces, **à recouper** avec le tableau de 1933. Pologne : pas de code sur la carte, la date de passage à la nouvelle série n'est pas établie.
- Ponts de Kostrzyn (Küstrin) : les livraisons Pologne et Allemagne ne donnent pas le même jour (25-26 ou 28 mars) ; c'est écrit dans la fiche.
- Outils : `outils/fiches/commun.mjs` sait lire les sources des livraisons (`sourcesAuto`, `sourcesParFait`).
- Scènes 3D : en attente, décision de Guizmo. Lecture ×5 et ×10 sans pause : confirmé par Guizmo.

## 2026-12-31 (soir : lecture plus fluide)

- **Avis de Guizmo** : la lecture lui plaît ; pas de pause à ×5 et ×10 confirmé ; ça saccadait sur son PC. Scènes 3D : gardées pour plus tard.
- **Corrigé** : seuls les tracés et les couleurs qui changent sont renvoyés à la carte (avant : 27 Mo à chaque changement), les noms ne sont plus recréés, et seuls ceux de la vue sont accrochés. Contrôle : mêmes données que par un chargement direct, à trois dates.
- **À garder en tête pour la suite** : une partie payante, un usage pour les profs, et peut-être un logiciel plus tard. D'abord un site vu et apprécié. *(Guizmo)*

## 2026-12-31 (lecture de l'année 1945, dans l'Atlas)

- **Bouton Lecture** à gauche de la règle du temps, vitesses ×1, ×2, ×3, ×5, ×10 à droite. Même disposition de l'Atlas. La lecture fait une pause aux moments forts (28 en 1945, d'Anvers à Tokyo) ; elle attend tant que la souris est sur la fiche. À ×5 et ×10 : pas de pause *(choix de Claude, à confirmer)*. *(Guizmo, après la maquette privée « 1945, l'année où tout bouge »)*
- **Moments forts = pastilles rouges sur la règle** (grises pour les moments graves), cliquables. La carte zoome sur les lieux dont parle le texte, et les entoure.
- **Trois niveaux dits à l'écran : Prouvé, Estimé, Imaginé.** Jamais inventés : un chiffre, une date, une frontière, une victime, les paroles ou les actes d'une personne réelle.
- **Flux** : cinq grands mouvements, avec de petits véhicules (à pied, train, camion, bateau, avion) et une flèche d'arrivée. Pendant un moment fort, seul le flux dont on parle est éclairé ; un clic dans « Ce qui bouge » isole un flux. Trajets estimés, véhicules imaginés.
- **Avancée des fronts, 1er janvier - 9 mai 1945 : estimée**, calculée entre 147 dates de prise de villes (`data/lecture/villes_prises_1945.json`, dont 52 « à vérifier »), dans la zone de nos tracés du 1er janvier.
- **Satellite simulé : détail imaginé en zoomant** (parcelles, bosquets, maisons, villages), fabriqué dans le navigateur (`app/src/fond/detail.worker.ts`). La place des champs, forêts et villes reste celle des données de 1960. Dit à l'écran.
- **Vitesse d'affichage** : la carte n'est recalculée que les jours où une donnée change (`app/src/engine/pivots.ts`) ; contrôlé sur 520 jours de 1945 à 1949, aucune différence.
- **Plus tard, demandé par Guizmo** : scènes en 3D aux moments importants, moments et flux après 1945, autres époques.
- Outils : `outils/lecture/lecture_1945.mjs` (textes, flux) et `outils/lecture/front_1945.py`.

## 2026-12-31 (satellite simulé et vraies photos aériennes)

- **Nouveau fond « Satellite simulé », affiché par défaut** : Guizmo trouve la vue naturelle trop pauvre (aucune différence entre champ, forêt, ville). Place des champs, prés, forêts et villes : **HILDA+ v1.0, état 1960, 1 km** (Winkler et al., PANGAEA 921846, CC BY 4.0), l'année la plus ancienne de ce jeu. Relief : Natural Earth II. Le dessin des parcelles est un décor inventé. C'est écrit à l'écran.
- **De près (France, Suisse, Espagne) : vraies photos aériennes**, chargées en direct chez les instituts, rien n'est copié : IGN 1950-1965 (Licence Ouverte 2.0), swisstopo 1946 (données libres, source citée), AMS 1956-1957 (CC BY 4.0 scne.es).
- **Belgique 1947-1948 : photos trouvées mais pas utilisées**, l'usage commercial est interdit.
- Zoom maximum porté de 12 à 15,5. Outil : `outils/fond/satellite_simule.py`. « Plan » et « Vue naturelle » restent au bouton Fond.

## 2026-12-31 (faits datés et vue naturelle)

- **Un fait (point rouge) apparaît le jour où il commence et s'efface à sa fin**, avec au moins 14 jours à l'écran. Nouveau champ `fin` dans les fiches. Un fait sans date connue n'est plus posé sur la carte : il s'ouvre depuis les autres fiches. *(Guizmo)*
- **Nouveau fond « Vue naturelle », affiché par défaut** : relief et végétation (Natural Earth II, domaine public), sans villes, champs ni routes. Un pays sans camp après la guerre n'est plus colorié en beige, on voit le paysage. Le fond « Plan » reste au bouton Fond. *(demande de Guizmo : fond « satellite simulé » ou drapeaux ; choix fait par Claude, à confirmer)*
- **Drapeaux transparents dans les pays : essayé, pas retenu**. Les bandes ressemblent à des zones (la Bretagne devient bleue).
- Champs et bâtiments : pas ajoutés, car aucune source datée de 1945 pour toute l'Europe.
- Outils : `outils/fond/vue_naturelle.py` (tuiles) et `outils/fond/mer.py`.

## 2026-12-31 (cinq voisins de la France, 1945)

- **Belgique (26 fiches), Luxembourg (17), Suisse (60), Monaco (13) et Andorre (12)** intégrés d'après les livraisons d'Ether du 31/12. Les points « bloque » ne sont pas affichés. *(Guizmo, fait par Claude)*
- **Plaques** : lettres des 25 cantons suisses sous leur nom, MC à Monaco. Rien pour la Belgique et le Luxembourg (la plaque ne dit pas d'où vient le véhicule), ni pour l'Andorre (forme probable seulement). Un style de plaque ajouté : chiffres rouges sur blanc (Belgique).
- **France – Luxembourg** : la fiche vide est remplie. France – Belgique et France – Suisse mènent aux fiches des voisins.
- **Espagne – Andorre corrigé** : l'épisode de novembre 1945 près de Sant Julià est retiré, sa source se contredit sur l'année (1944 ou 1945).
- Relus par Claude : 11 documents, marqués « relu » dans les fiches. Les autres sources viennent du contrôle d'Ether.
- Pas de contour pour les provinces belges et les paroisses d'Andorre. Suite : Pays-Bas, Italie, Royaume-Uni, Irlande, Islande.

## 2026-12-30 (nuit : trois régions de plus)

- **Angers, Orléans et Poitiers ont leur liste complète et leur contour** (lot `REGIONS_FR_1945` d'Ether, preuves recontrôlées par Claude) : Indre-et-Loire à Angers, Cher à Orléans, Charente et Vienne à Poitiers. Outil `outils/subdivisions/completer_regions_fr_1945.py`. *(Guizmo, Ether, Claude)*
- **Restent ouvertes : Bordeaux et Toulouse.** Aucun texte ne dit si toute la Gironde et toutes les Landes dépendent de Bordeaux le 1er janvier 1945 : pas de contour. Réserve R2FR-03 gardée pour elles.
- **Aude** : Montpellier confirmé. **Corse** : aucune région depuis novembre 1944. **Moselle** : pouvoirs régionaux donnés à son préfet. **Paris et ses environs** : aucune région trouvée, règle à préciser.

## 2026-12-30 (nuit : Espagne et Portugal 1945 sur le site)

- **Espagne 1945** (136 fiches) et **Portugal 1945** (67 fiches) intégrés d'après les livraisons d'Ether `ESPAGNE_1945` et `PORTUGAL_1945` : pays avec récit, thèmes, villes, passages, frontières, faits. Les points « bloque » ne sont pas affichés (par exemple les morts sur la route en Espagne, le port de Lisbonne). *(Guizmo, fait par Claude)*
- **Plaques** : lettres des 50 provinces espagnoles et des zones portugaises, écrites à côté de la ville principale, car ces découpages n'ont pas encore de contour. *(règle de Guizmo du 29/12)*
- **Une fiche peut mener chez le voisin** (Irún vers Hendaye, Badajoz vers Elvas). Le contrôle des liens vaut maintenant pour tous les pays de la même année.
- **France – Espagne** : l'accord de Canfranc est remis au 14 décembre 1945 (il apparaissait dès le 1er).
- Les fiches s'écrivent dans `outils/fiches/<pays>_<année>.mjs`. Pas encore sur la carte : routes, voies ferrées et aérodromes des deux pays ; pas de contour pour les provinces et les districts.

## 2026-12-30 (soir : fin des régions de 1945)

- **Les 18 régions quittent la carte le 1er avril 1946** : loi du 26 mars 1946, crédits limités au 31 mars, dissolution de Montpellier attestée ce jour-là. Elles ne sont pas remplacées : les pouvoirs passent aux préfets des départements (décret du 30 avril 1946). Les « igames » de 1948 coordonnent des groupes de départements, ce ne sont pas des régions. Après cette date, un département fait partie de la France directement. *(Guizmo, fait par Claude)*
- **Liste exacte des départements par région** : demandée à Ether, après l'Espagne (`docs/pour_ether/2026-12-30_regions_france_1945.md`). *(Guizmo)*

## 2026-12-30 (après-midi : régions et limites cliquables)

- **Une fiche pour chacune des 18 régions de 1945** (commissariats régionaux de la République) : ville principale, départements à ouvrir d'un clic, durée. Nom de la région dans un cadre pointillé, cliquable même de près. La fiche d'un département ouvre celle de sa région. *(Guizmo, fait par Claude)*
- **Limites des régions et des départements** : traits plus visibles, et cliquables (de part et d'autre, lettres des plaques, région). Cinq régions restent sans contour, liste de départements incomplète (R2FR-03). *(Guizmo, fait par Claude)*
- **Plantage réparé** : un clic sur les régions de Lyon et de Marseille, les Hautes-Alpes, les Alpes-Maritimes ou la Savoie vidait la page. *(Claude)*
- **À trancher** : les commissariats régionaux sont supprimés par la loi du 26 mars 1946, mais la carte les affiche encore après (date de fin inconnue dans le lot 2.FR). Aude : Montpellier selon la réponse ministérielle de 1981, absente de la liste de FranceArchives. *(Claude)*
- **Licence des fiches confirmée** : lecture libre, réutilisation sur demande. *(Guizmo)*
- **Routes de France** : faites par nous-mêmes, sans demander l'accès au jeu des chercheurs. Essai privé dans une conversation à part. *(Guizmo)*

## 2026-12-30 (nouvelles fiches sur le site, France 1945, voies ferrées)

- **Nouvelle forme de fiche sur le site** : une chose cliquée = sa propre fiche, qui ne parle que d'elle (type, nom, date, une phrase, trois infos, boutons, « Voir aussi », « Ce qu'on ne sait pas encore », « D'où ça vient »). L'ancienne fiche technique est repliée dans « D'où ça vient ». Les lieux pas encore écrits gardent la même forme, avec ce que l'Atlas sait déjà. *(Guizmo, fait par Claude)*
- **France 1945 en place** (`data/fiches/france_1945.json`) d'après les deux passages d'Ether : la France, 9 thèmes, 90 départements, villes, ports, passages, 6 frontières, 6 faits. Pas de troisième passage. Rien de ce qu'Ether marque « bloque » n'est affiché comme un fait. *(Guizmo + Claude)*
- **Format retenu pour les fiches** : `data/fiches/<pays>_<année>.json`, textes datés au jour (`[à partir de cette date, texte]`), contrôlés par le validateur. *(Claude)*
- **Clics** : nom de ville dans un cadre léger = la ville ; point rouge = le fait du mois, un peu décalé pour ne pas cacher la ville ; ailleurs, le pays de loin, la région puis le département de près. *(Guizmo)*
- **« Raconte-moi »** : la carte se déplace, la route s'éclaire, une source à chaque étape. Un trajet non connu dans le détail est annoncé comme une direction. *(Guizmo)*
- **Lettres de plaque sous le nom des départements**, jusqu'à la réforme du 1er avril 1950. *(Guizmo)*
- **Voies ferrées et gares de France, 1945-1949** : données de chercheurs (CC BY 4.0), datées à l'année. Les coupures de la guerre n'y figurent pas. *(demande de Guizmo, trouvées et intégrées par Claude)*
- **Licence** : les textes des fiches ne sont pas en CC BY pour l'instant (réutilisation sur demande), en attendant la règle de Guizmo sur la vitrine et la partie payante. *(choix prudent de Claude, à confirmer par Guizmo)*

## 2026-12-29 (soir : drapeaux sur le site, nouveau ratissage)

- **Petit drapeau devant le nom des pays** : 55 % de transparence, hauteur de la première lettre, nom dans un cadre léger qui se clique. Chaque drapeau a ses dates et ses sources (`data/drapeaux/drapeaux.json`), visibles dans la fiche du pays. S'il n'y a pas la place, le nom rétrécit un peu, puis le drapeau s'efface : il ne fait jamais disparaître un nom. *(Guizmo, fait par Claude)*
- **Case grise, la même pour tous** : Allemagne du 1er janvier au 8 mai 1945 (« image non affichée », choix de l'Atlas), et drapeaux dont l'emblème reste à vérifier (Hongrie, Espagne, Andorre, Vatican, Saint-Marin, Mongolie ; Roumanie et Bulgarie après l'ajout de leur emblème ; Albanie avant mars 1946). *(Guizmo ; liste par Claude)*
- **Même règle pour tous** : le drapeau officiel de la date, que le régime plaise ou non. Pas de drapeau quand il n'y en a pas (Allemagne entre mai 1945 et 1949, zones d'occupation). Colonies et républiques soviétiques : à chercher plus tard. *(Guizmo)*
- **Frontières aux couleurs des drapeaux** : idée jetée, même au clic. *(Guizmo)*
- **Nouveau ratissage : une fiche par pays et par année**, avec les 38 points du tableau de suivi, au lieu d'un sujet à la fois pour toute l'Eurasie. Premier essai : France 1945, demandée en entier à Ether. Mode d'emploi : `docs/NOUVEAU_RATISSAGE.md`. *(Guizmo)*
- **Codes de plaques sur la carte** : décidé, à faire après la boucle, France d'abord. Le code change avec la date (Bas-Rhin : NV en 1945, 67 à partir de 1950). Il s'affiche sous le nom du département, et à côté de sa préfecture ; sans contour, à côté de la ville principale ; rien quand la plaque ne dit pas, ou ne dit plus, la région. *(Guizmo + Claude)*
- **Boucle automatique** : mode d'emploi mis à jour, boucle toujours arrêtée. *(Guizmo)*

## 2026-12-29 (après-midi : contours redessinés intégrés, lot R1945-1949)

- **R1945-1949 intégré** (cycle 1) : 16 contours redessinés par l'Atlas (CC BY 4.0) pour 12 républiques soviétiques et 21 états. Les 9 RSS qui n'avaient aucun dessin en ont un. Trois anciens contours remplacés (Kazakhstan, Lettonie, Lituanie) : plus de tracé kazakh venu d'OSM, plus de segment Bing. Anciens fichiers gardés, référence dans `trace_lot.remplace`. *(Ether, intégré par Claude)*
- **Contour kazakh corrigé sur le fond** : l'ancien tracé suivait par endroits une limite plus tardive. Le nouveau suit la carte américaine du 1er juillet 1946 et garde Bostandyk côté kazakh (cédé en 1956). *(Ether, contrôlé par Claude)*
- **Raccords** (`outils/chronologie/raccord_R1945-1949.py`) : côtes océaniques recalées sur le trait de côte commun de l'Atlas (Natural Earth), traits doublés supprimés le long de l'Estonie, de la Moldavie, de la Géorgie et de l'Arménie. Caspienne et Aral : rivages de 1946 gardés. *(Claude)*
- **Touva et Petsamo rattachés à la RSFS de Russie** (`parent_id`), comme prévu dans leur note ; un territoire parent ne masque plus sa propre zone (`chevauchements.py`). *(Claude)*
- **Restent sans contour propre** : Ukraine avant le 02/04/1946 et Biélorussie avant le 05/02/1946 (preuves insuffisantes à la frontière polonaise). Ensuite, « tracé repris » ou « à redessiner » à partir de mai 1948. *(Ether)*

## 2026-12-29 (contours redessinés : le travail démarre)

- **Pas de mention « licence à vérifier »** sur le contour de la RSS kazakhe pour l'instant : la carte reste comme elle est. Le contour sera remplacé quand Ether aura livré le sien. *(Guizmo)*
- **Lot R1945-1949 ouvert par Ether** le 29/12 à 11 h (cycle 1, manuel) : inventaire de douze fiches, recherche de cartes libres et de textes. *(Ether)*

## 2026-12-28 (contours douteux, URSS, eau, lisibilité)

- **« On le fait nous-mêmes »** : les contours douteux (OSM, Bing, provenance inconnue) ou manquants sont redessinés par l'Atlas à partir de sources autorisées, avec un relevé segment par segment et le statut `reconstitue`. Premiers cas : RSS kazakhe, segment Bing Lituanie/Lettonie, 9 RSS sans contour. Note : `docs/pour_ether/2026-12-28_R_reconstitution.md`. *(Guizmo)*
- **U1945-1949 intégré** (commit `dc3154b`) : les 16 RSS ont une fiche (12 nouvelles), contours de la Moldavie, de la Géorgie et de l'Arménie, 9 RSS sans contour. Côte de la Caspienne de 1945 : essai non publiable, laissé hors carte. *(Ether, intégré par Claude)*
- **Eau et nom de l'URSS** (commits `4240aa4`, `385921a`) : noms des mers, lacs et fleuves, sans fiche ; grande mer d'Aral affichée jusqu'en 1960 ; « URSS » écrit près de Moscou. *(Guizmo, fait par Claude)*
- **Frontières plus lisibles** (commit `009830f`) : une frontière qui n'existe plus n'est plus affichée ; toutes les limites sont cliquables ; les camps de la Seconde Guerre mondiale s'arrêtent au 02/09/1945. *(Guizmo, fait par Claude)*

## 2026-12-27 (la carte va jusqu'à fin 1949)

- **T1945-1949 intégré** (commit `a5b7f31`) : avant d'aller au-delà de 1949, les frontières de 1945 à 1949 sont redessinées (demande de Guizmo). 37 contours sur 71 états, 48 réserves ; Szczecin corrigé par `variantes_trace` ; crédit BKG CC BY 4.0. *(Ether, intégré par Claude)*
- **S1946-1949 intégré** (commit `a22f8de`), après feu vert de Guizmo : 8 entités nouvelles (Bizone, Trizone, RFA, RDA, Trieste et zones A/B, Bonn), 4 tracés. *(Ether, intégré par Claude)*

## 2026-12-26 (S1945 et squelette continu)

- **Règle du squelette continu** (commit `39c3a17`) : on ne perd jamais une frontière. Sans preuve de changement, le dernier tracé connu reste affiché ; un changement prouvé sans nouveau tracé garde l'ancien, plus pâle, « à redessiner » ; un front garde sa dernière position jusqu'à sa fin. Remplace la règle C pour l'affichage. Ordre : frontières des pays jusqu'à 2026, puis villes. *(Guizmo)*
- **S1945 intégré** (commit `a14f363`, cycle 2) : la barre du temps couvre l'année 1945. Règle C, remplacée le soir même : un contour n'était montré que si sa source couvrait la date. *(Guizmo ; Ether, intégré par Claude)*

## 2026-12-25 (carte : traits cliquables, hiérarchie des traits, légende)

- **Les traits sont cliquables** (demande de Guizmo) : une ligne de front ouvre sa fiche et ses sources ; une frontière d'État ouvre une fiche « Frontière » (les deux territoires et d'où vient chacun de leurs tracés) ; le bord d'une zone (poche, occupation) ouvre la fiche de la zone. Les côtes ne sont pas cliquables. *(Guizmo, fait par Claude)*
- **Hiérarchie des traits** de la maquette du 26/10 mise en place : frontière d'État = gros trait noir avec liseré blanc ; front = bande rouge ; zone dans un pays = tirets ; région = trait gris fin ; département = pointillés gris ; côte = trait fin. **Bouton « Légende »** à côté de « Fond ». Les couleurs restent pour plus tard (routes, rail, eau). Guizmo veut une carte lisible avant d'ajouter plaques, codes pays et anecdotes. *(Guizmo + Claude)*
## 2026-12-25 (série S : préparation avec Ether)

- **Note d'Ether** (`coordination/POUR_CLAUDE_2026-12-25_SERIE_S.md`) : Ratissage 02 pour la suite ; **groupe 4 des subdivisions en pause** (confirmé par Guizmo) ; réponses aux questions QS-01 à 03, acceptées ; période de S1945 = 01/01 → 31/12/1945 inclus. *(Ether + Guizmo)*
- **Pilote S1945 isolé de la boucle** : boucle en pause pendant le pilote ; règle des lots manuels (§2 du mode d'emploi) et outil `outils/projet/lots_prets.py`, essayé sur une copie (signalé une fois, puis silence). Format des fichiers et des transitions donné à Ether (`docs/pour_ether/2026-12-25_serie_S_reponse.md`). *(Claude)*
## 2026-12-21 (nouvelle priorité proposée : le squelette chronologique)

- **Série S préparée** (fiche `docs/lancements/S_squelette_chronologique_lancement.md`, copie `00_LANCEMENT_S.md`) : frontières et noms de villes de 1945 à aujourd'hui, avec leurs vraies dates, avant de remplir les couches détaillées. Subdivisions en pause après le groupe 4 ; campagnes 3.x reportées. **Pas encore lancée** : Guizmo la lance en la transmettant à Ether. *(idée de Guizmo, fiche de Claude)*
- **3D** : globe et relief possibles plus tard, sans images satellite ; idée des « rideaux » lumineux le long des frontières notée dans `docs/IDEES_POUR_PLUS_TARD.md` §8. *(Guizmo + Claude)*

## 2026-10-25 (midi : 2.FI envoyé, 2.IS intégré, groupe 3 terminé, boucle automatique)

- **2.FI envoyé sur GitHub** (commit `375845e`) après deux réveils interrompus ; verrous de git mis de côté sans rien supprimer dans `.git/_a_supprimer_par_guizmo/`. *(Claude)*
- **Lot 2.IS intégré** (cycle 1, groupe 3) : **33 subdivisions** sous `territoire-is-islande` : 23 sýslufélög et 10 kaupstaðir (Ólafsfjörður kaupstaður au 01/01/1945). 3 tracés CC BY 4.0 NÁTT (Siglufjörður, Ólafsfjörður, Seyðisfjörður) ; 28 candidats `ne_pas_integrer` respectés. Sources : 8 ajoutées (5 ok, 2 limite, 1 non vérifiée), registre v1.55. Réserves R2IS-01 à 06 gardées. *(Ether, intégré par Claude)*
- **Groupe 3 terminé** (DK, NO, SE, FI, IS : 166 subdivisions, 26 tracés). Ouverture du groupe suivant : à Guizmo. *(Claude)*

## 2026-10-25 (matin, fin : 2.FI intégré, groupe 3, boucle automatique)

- **Lot 2.FI intégré** (cycle 1, groupe 3) : **58 subdivisions** sous `territoire-fi-finlande` : 10 provinces (9 lääni + Åland autonome) et 48 kihlakunnat, d'après l'annuaire statistique 1944–45 (« vuoden 1945 alussa ») ; Viipurin lääni limité à la partie restée finlandaise. *(Ether, intégré par Claude)*
- Aucun tracé (SAPO/Sorvi CC BY 4.0, assemblage de 1945 non validé, R2FI-01) ; 48 districts contre 54 au total national, non réconcilié (R2FI-02) ; aucun chef-lieu ni code. Sources : 7 ajoutées (4 ok, 2 limite, 1 non vérifiée), registre v1.54. Réserves R2FI-01 à 06 gardées. *(Claude)*
- Réveil interrompu repris : 2.SE était déjà envoyé sur GitHub (commit `b1b8117`) avec son `PRET_claude.md`. *(Claude)*

## 2026-10-25 (matin, suite : 2.SE intégré, groupe 3, boucle automatique)

- **Lot 2.SE intégré** (cycle 1, groupe 3) : **25 subdivisions** sous `territoire-se-suede`, un seul échelon : Stockholms stad (à part jusqu'en 1968) et 24 län, d'après le tableau 2 de l'annuaire SCB 1945 (« vid början av år 1945 ») ; noms de 1945 (Malmöhus, Göteborgs och Bohus, Kopparbergs). *(Ether, intégré par Claude)*
- **23 tracés** provisoires (histmaps de Johan Junkka, données Riksarkivet, CC0) ; Stockholm ville et län sans tracé (contour « county » trop grand, R2SE-02). Aucun chef-lieu ni code. Sources : 5 ajoutées (2 ok, 3 limite), registre v1.53. Réserves R2SE-01 à 06 gardées. *(Claude)*

## 2026-10-25 (matin : 2.NO intégré, groupe 3, boucle automatique)

- **Lot 2.NO intégré** (cycle 1, groupe 3) : **20 fylker** de droit sous `territoire-no-norvege`, un seul échelon, Oslo et Bergen à part ; état « Opland » (annuaires), fiche « Oppland » ; liste de l'annuaire SSB au 01/07/1945, continuité au 01/01/1945 inférée (R2NO-02). *(Ether, intégré par Claude)*
- Aucun tracé (Herredskart Kartverket 1941, CC BY 4.0, non vectorisés, R2NO-01), aucun chef-lieu ni code ; Svalbard / Jan Mayen sans territoire parent, sans fiche (R2NO-06). Sources : 11 ajoutées (5 ok, 4 limite, 2 non vérifiées), registre v1.52. Réserves R2NO-01 à 06 gardées. *(Claude)*
- 2.DK envoyé sur GitHub (commit `3c2fcee`) après mise de côté, sans suppression, de verrous de git restés depuis le 24/10 au soir. *(Claude)*

## 2026-10-24 (nuit : 2.DK intégré, groupe 3, boucle automatique)

- **Lot 2.DK intégré** (cycle 1, groupe 3) : **30 subdivisions**. Danemark : Copenhague + 22 amter d'État (Overøvrighedskredse ; Aarhus et Skanderborg séparés le 01/04/1942, loi n° 530 du 22/12/1941), un seul échelon ; les districts de conseils ne sont pas des amter. Féroé sous `territoire-dk-feroe` (préfixe `fo`) : Færø Amt et six sysler (échelon 2), Tórshavn dans Strømø. *(Ether, intégré par Claude)*
- Aucun tracé (DigDag CC BY 4.0, accès non résolu, R2DK-01 ; conditions féroïennes propres, R2DK-02), aucun chef-lieu ; Christiansø sans fiche (R2DK-05). Sources : 10 ajoutées (7 ok, 3 limite), registre v1.51. Réserves R2DK-01 à 07 gardées. *(Claude)*

## 2026-10-24 (soir : 2.SM cycle 2 intégré, boucle automatique)

- **Lot 2.SM intégré** (cycle 2, groupe 2) : **8 castelli** de Saint-Marin au 01/01/1945 sous `territoire-sm-saint-marin`, un seul échelon (Borgo Maggiore/Fratta, Acquaviva/Montecerreto, Fiorentino, Chiesanuova, Domagnano, Serravalle, Faetano, Montegiardino) ; secteur central (Guaita, Montale) sans fiche (R2SM-02). *(Ether, intégré par Claude)*
- Aucun tracé, aucun chef-lieu. Sources : 4 complétées (4 ok), registre v1.50. Réserves R2SM-02 à 05 gardées. *(Claude)*

## 2026-10-19 (midi : 2.LI intégré, fin du groupe 2, boucle automatique)

- **Lot 2.LI intégré** (cycle 1, groupe 2) : **0 fiche importée** pour le Liechtenstein. Les deux Landschaften (Vaduz/Oberland, Schellenberg/Unterland) sont des régions constitutionnelles et des circonscriptions électorales (Constitution de 1921, version du 20/01/1939, art. 1 et 46 ; loi du 18/01/1939), pas des provinces ; les onze Gemeinden relèvent du niveau communal, exclu. Le canon n'a **aucun territoire Liechtenstein** (seulement `ville-li-vaduz` et `ville-li-schaan`). Inventaire gardé hors import (`docs/lots/2.LI/`). *(Ether, intégré par Claude)*
- **À trancher par Guizmo** : créer (ou non) un territoire et une souveraineté Liechtenstein dans le canon (même préalable que Saint-Marin). *(Claude)*
- Sources : 3 (2 ok, 1 non vérifiée), registre v1.49. Réserves R2LI-01 à 04. **Groupe 2 terminé** (10 lots) : bilan au tableau de bord ; groupe suivant à ouvrir seulement sur décision de Guizmo. *(Claude)*

## 2026-10-19 (matin : 2.SM et 2.VA intégrés, boucle automatique)

- **Lot 2.SM intégré** (cycle 1, groupe 2) : **0 fiche importée** pour Saint-Marin. Le canon n'a **aucun territoire Saint-Marin** (seulement la ville `ville-sm-saint-marin` ; lot04 l'avait différé) : les 8 castelli documentés par Ether (règlement du 16/03/1925, renommages de 1944) restent **hors import** (`docs/lots/2.SM/atlas_2SM_candidats_documentes_non_importables.json`), sans rattachement à l'Italie ni à la ville. Guaita/Montale différés (fusion constatée en avril 1945, effet non daté). Giunte Ausiliarie (nov. 1945) non anticipées. *(Ether, intégré par Claude)*
- **À trancher par Guizmo** : créer (ou non) un territoire et une souveraineté Saint-Marin dans le canon, préalable pour importer ces castelli (changement de la couche territoires, hors boucle automatique). *(Claude)*
- **Lot 2.VA intégré** (cycle 1, groupe 2) : **note sans subdivision** pour la Cité du Vatican (lois I et IV du 07/06/1929 : bureaux centraux, pas de districts ; Saint-Pierre dans la Cité, immeubles de l'art. 15 en territoire italien). Écart signature (11/02/1929) / entrée en vigueur (07/06/1929) du parent `territoire-va-vatican` gardé en réserve (R2VA-04), sans correction. *(Ether, intégré par Claude)*
- Sources : 4 (2.SM, 4 ok) et 3 (2.VA, 3 ok), registre v1.48. Aucun tracé, aucun chef-lieu. Réserves R2SM-01 à 05 et R2VA-01 à 04 pour la revue du groupe 2. *(Claude)*

## 2026-10-19 (nuit : 2.MC intégré, boucle automatique)

- **Lot 2.MC intégré** (cycle 1, groupe 2) : **note sans subdivision** pour Monaco au 01/01/1945 : une seule commune depuis l'ordonnance du 18/11/1917 (Constitution de 1911, art. 37–38) ; les trois communes de 1911 ne sont pas recréées ; quartiers non promus (Q2MC-01 à 05 acceptées). *(Ether, intégré par Claude)*
- Aucun tracé, aucun chef-lieu. Réserves R2MC-01 à 03 pour la revue du groupe 2 (dont la question d'une fiche communale coextensive, R2MC-02). *(Claude)*
- Sources : 3 nouvelles (3 ok), registre v1.46. *(Claude)*

## 2026-10-18 (nuit : 2.AD intégré, boucle automatique)

- **Lot 2.AD intégré** (cycle 1, groupe 2) : 6 paroisses de l'Andorre au 01/01/1945 (Canillo, Encamp, Ordino, La Massana, Andorre-la-Vieille, Sant Julià de Lòria), un seul échelon sous `territoire-ad-andorre` ; Escaldes-Engordany pas encore paroisse (1978) ; quarts et veïnats non ajoutés (Q2AD-01 à 05 acceptées). *(Ether, intégré par Claude)*
- **Aucun tracé** (portail IDE sans licence ni millésime établis, R2AD-02), aucun chef-lieu. Réserves R2AD-01 à 05 pour la revue du groupe 2. *(Claude)*
- Sources : 4 nouvelles (2 ok, 1 limite, 1 non vérifiée), registre v1.45. *(Claude)*

## 2026-10-18 (soir : 2.IE intégré, boucle automatique)

- **Lot 2.IE intégré** (cycle 1, groupe 2) : 31 subdivisions de l'Irlande au 01/01/1945 = 27 administrative counties (deux Tipperary, Laoighis) et 4 county boroughs (Cork, Dublin, Limerick, Waterford), un seul échelon (Q2IE-05 acceptée). Crumlin, Howth et l'extension de Waterford (1944) notés sans contour. *(Ether, intégré par Claude)*
- **Aucun tracé** (jeu Tailte Éireann 2024 CC BY 4.0 = 26 comtés actuels, R2IE-01), aucun chef-lieu. Réserves R2IE-01 à 06 pour la revue du groupe 2. *(Claude)*
- Sources : 14 nouvelles (8 ok, 5 limite, 1 non vérifiée), registre v1.44. *(Claude)*

## 2026-10-18 (soir : 2.GB intégré, boucle automatique)

- **Lot 2.GB intégré** (cycle 1, groupe 2) : 197 subdivisions à l'échelon 1 = Angleterre/Galles 62 administrative counties + 83 county boroughs + Scilly, Écosse 33 counties + 4 cities, Irlande du Nord 6 counties + 2 county boroughs, Chypre 6 districts (IDs `cy`). Organisations parallèles par `systeme_administratif` (Q2GB-05 acceptée). *(Ether, intégré par Claude)*
- **Aucun tracé** (pas de contour de 1945 à licence acceptée, R2GB-01), aucun chef-lieu. Malte et Gibraltar sans subdivision (R2GB-07). Réserves R2GB-01 à 08 pour la revue du groupe 2. *(Claude)*
- Sources : 16 nouvelles (12 ok, 4 limite), registre v1.43. *(Claude)*

## 2026-10-18 (soir : 2.IT intégré, boucle automatique)

- **Lot 2.IT intégré** (cycle 1, groupe 2) : 93 provinces de l'Italie au 01/01/1945 (annuaire Istat 1943), noms de la date ; Carnaro reporté faute de préfixe de pays actuel établi (R2IT-08) ; Gorizia/Trieste en `si`, Istria/Zara en `hr`, souveraineté italienne (Q2IT-05 acceptée). *(Ether, intégré par Claude)*
- **80 tracés provisoires** (reconstruction Istat 1936, CC BY 4.0, crédit ajouté) ; 11 contours écartés par Ether pour raisons historiques. 90 chefs-lieux proposés, aucun validé. Réserves R2IT-01 à 08 pour la revue du groupe 2. *(Claude)*
- Sources : 10 nouvelles (8 ok, 2 limite), registre v1.42. *(Claude)*

## 2026-10-18 (fin d'après-midi : 2.PT intégré, boucle automatique)

- **Lot 2.PT intégré** (cycle 1, groupe 2) : 33 subdivisions du Portugal au 01/01/1945 = 11 provinces, 18 districts continentaux et 4 districts autonomes insulaires, toutes à l'échelon 1, en deux organisations parallèles (`systeme_administratif`) : un district peut chevaucher plusieurs provinces, donc pas d'arbre province → district (Q2PT-05, R2PT-02). *(Ether, intégré par Claude)*
- **Aucun tracé** (pas de contour de 1945 à licence ouverte, R2PT-01). 26 chefs-lieux proposés, aucun validé (R2PT-04). Réserves R2PT-01 à 05 pour la revue du groupe 2. *(Claude)*
- Sources : 6 nouvelles (6 ok, dont 4 sur captures d'Ether, les PDF du Diário étant sans texte pour l'outil), registre v1.41. *(Claude)*

## 2026-10-18 (après-midi : 2.ES intégré, boucle automatique)

- **Lot 2.ES intégré** (cycle 1, premier lot du groupe 2) : 57 subdivisions de l'Espagne au 01/01/1945 = 50 provinces (échelon 1, d'après l'annuaire INE 1944-1945) et 7 îles canariennes à cabildo (échelon 2, RD 1586/1927 et pièces de 1944). Pas de partidos judiciales ni de communes ; possessions africaines hors lot. *(Ether, intégré par Claude)*
- **Aucun tracé** : pas de contour de 1945 à licence ouverte (IGN en scans, base Goerlich-Pérez depuis 1998, changements de 1973 et 1995), R2ES-01. Chefs-lieux proposés, aucun validé (R2ES-03). Réserves R2ES-01 à 05 pour la revue du groupe 2. *(Claude)*
- Sources : 10 nouvelles (7 ok, 3 limite), registre v1.40. *(Claude)*

## 2026-10-16 (matin : villes 1.10 cycle 2, boucle automatique)

- **Réponses d'Ether au 1.10 intégrées** (cycle 2) : 6 précisions de fiche (Valence, Grenoble, Lons-le-Saunier, Vesoul, Mâcon, Auxerre), 30 compléments de registre, registre v1.38, lot v0.2. *(Ether, intégré par Claude)*
- Pièces locales d'Ether (copies HTML à empreinte contrôlée, captures) **acceptées comme support de relecture** quand le site refuse l'outil de Claude, en le disant dans la note de la source (pas présentées comme lecture du site en ligne). 4 sources « ok » (Tarbes, Besançon, Guéret, Cahors : continuité explicite), 23 « limite ». 48 villes « à renforcer ». *(Claude)*
- **4 chefs-lieux 2.FR de plus raccordés** (Creuse, Doubs, Lot, Hautes-Pyrénées) : 25 en tout. Q110-01 et Q110-02 closes ; réserve R110-C2-01 pour la revue finale. *(Claude, règle du mode d'emploi §0)*

## 2026-10-16 (nuit : villes 1.10 intégré, complément France, boucle automatique)

- **Lot villes 1.10 intégré** (cycle 1) : 66 chefs-lieux départementaux français de 1945 qui n'avaient pas de fiche ville (rôle « administration », importance C) ; 6 candidats reportés par Ether non importés. **L'Atlas compte 1 625 villes.** *(Ether, intégré par Claude)*
- IDs mis au nom actuel pour Bourg-en-Bresse, Digne-les-Bains, Le Puy-en-Velay, Châlons-en-Champagne (nom de 1945 dans l'état) ; Mézières reste distincte, sans point. Points TRF-GIS (CC BY 4.0) recoupés avec Wikidata (≤ 1,1 km). *(Claude)*
- **11 chefs-lieux 2.FR raccordés** (`chef_lieu_id`) : 8 régions (même base que le pilote : réponse AN 1981) et 3 départements à preuve couvrant le 01/01/1945 (Mézières, Rodez, Albi) ; les autres gardent la référence 1940. *(Claude, règle du mode d'emploi §0)*
- Sources : 63 nouvelles (11 ok, 25 limite, 1 faible, 26 illisibles pour l'outil), registre v1.37 ; 52 villes « à renforcer ». Questions Q110-01 et Q110-02 ; Q2CH-05 close. *(Claude)*

## 2026-10-16 (nuit : 2.CH intégré, groupe 1 complet, boucle automatique)

- **Lot 2.CH intégré** (cycle 1) : 200 subdivisions de la Suisse au 01/01/1945 = 25 unités cantonales (19 cantons, 6 demi-cantons, sans parent fictif) à l'échelon 1 et 175 districts à l'échelon 2 (terme local gardé). 7 cantons sans district, 2 Landesteile d'Appenzell Rhodes-Intérieures réservés. *(Ether, intégré par Claude)*
- **Aucun tracé** : les 200 contours OFS G1 sont sous « terms_open » d'opendata.swiss (utilisation libre), pas dans la liste des licences acceptées ; Ether les a marqués `ne_pas_integrer`. Admission de ces conditions **à trancher par Guizmo** (R2CH-01). *(Claude)*
- Sources : 6 nouvelles (4 ok, 2 limite), registre v1.36. *(Claude)*
- **Groupe 1 complet** (2.BE, 2.LU, 2.NL, 2.CH intégrés au cycle 1) : bilan au tableau de bord ; l'ouverture du groupe suivant attend Guizmo. *(Claude)*

## 2026-10-16 (nuit : 2.NL intégré, boucle automatique)

- **Lot 2.NL intégré** (cycle 1) : 12 subdivisions des Pays-Bas au 01/01/1945 = 11 provinces et l'organisme public du Noordoostpolder, à l'échelon 1 comme exception (pas une douzième province, R2NL-02). Un seul échelon (communes trop fines). *(Ether, intégré par Claude)*
- **Tracés** : 11 reconstitués d'après NLGIS (Boonstra, DANS, communes 1945, CC0-1.0) ; Brabant-Septentrional laissé sans tracé comme le demandait Ether (enclaves de Baarle, R2NL-06). Ligne ajoutée à `docs/LICENCES_ET_ATTRIBUTIONS.md`. *(Claude)*
- Sources : 4 nouvelles (3 ok, 1 limite), registre v1.35. *(Claude)*
- Reprise : le réveil de 1 h 12 a trouvé 2.LU commité mais pas envoyé (verrou de git resté après un essai raté) ; verrou et fichiers temporaires de git effacés avec l'autorisation de suppression, 2.LU envoyé, `PRET_claude.md` écrit. *(Claude)*

## 2026-10-15 (nuit : 2.LU intégré, boucle automatique)

- **Lot 2.LU intégré** (cycle 1) : 15 subdivisions du Luxembourg au 01/01/1945 = 3 districts (Luxembourg, Diekirch, Grevenmacher, échelon 1) et 12 cantons (échelon 2). Pas de district de Mersch (supprimé en 1867), pas de quatrième district pour Luxembourg-ville (R2LU-04). *(Ether, intégré par Claude)*
- **Tracés** : 11 reconstitués d'après l'ACT (Limites communales historiques 1920–1977, CC0) ; 4 laissés sans tracé comme le demandait Ether (Vianden et Diekirch : Kammerwald 1949, R2LU-03 ; Remich et Grevenmacher : anneau invalide à Dalheim, R2LU-07). Ligne ajoutée à `docs/LICENCES_ET_ATTRIBUTIONS.md`. *(Claude)*
- Sources : 4 nouvelles + 1 complétée (3 ok, 2 limite), registre v1.34. *(Claude)*

## 2026-10-15 (nuit : 2.BE intégré, boucle automatique)

- **Lot 2.BE intégré** (cycle 1) : 50 subdivisions de la Belgique au 01/01/1945 = 9 provinces (échelon 1) et 41 arrondissements administratifs (échelon 2), par recoupement 1939 / février 1945 / 1947 ; Eupen, Malmedy, Saint-Vith dans l'arrondissement de Verviers (droit belge). **Aucun tracé** (pas de source de 1945 à licence ouverte, R2BE-01). Réserves R2BE-01 à 06 pour la revue du groupe 1. *(Ether, intégré par Claude)*
- Sources : 5 nouvelles (4 ok dont 2 sur captures, 1 limite), registre v1.33. *(Claude)*

## 2026-10-26 (groupe 4 ouvert ; traits de la carte)

- **Groupe 4 de la phase 2.x ouvert** : Reich allemand (`2.DE`, en parties si besoin) et Autriche (`2.AT`), partagés selon la souveraineté déjà dans l'Atlas. Questions de départ pour Ether : découpage de l'État ou du parti (Q2DE-01), Autriche d'avant 1938 ou Reichsgaue (Q2AT-01). *(décision de Guizmo)*
- **Lisibilité des traits** : Guizmo veut une hiérarchie claire (gros trait = frontière d'État, plus fin = région…), une légende, et plus de couleur, en pensant aux futures routes (grandes routes en jaune, petites en gris, comme Google Maps). Claude prépare une maquette avant/après ; rien n'est changé sur la vraie carte avant son avis. *(Guizmo + Claude)*

## 2026-10-26 (correction d'affichage)

- **Deux défauts de dessin sur la Belgique corrigés** (signalés par Guizmo) : triangle bleu plus foncé entre Bruxelles et l'Allemagne vu de loin, et trait droit Bruxelles–Liège vu de près. Cause : la carte simplifiait les contours, et les petites enclaves allemandes du Vennbahn (à 10–30 m de la frontière) passaient de l'autre côté du bord. Les territoires ne sont plus simplifiés par la carte (aucune donnée changée). *(Claude, à la demande de Guizmo)*

## 2026-10-25 (règle sur les tracés)

- **Règle de Guizmo (25/10/2026) : pas de donnée de 1945, pas de tracé.** Un tracé n'est accepté que s'il représente **l'état de 1945** (ou d'une date très proche, sans changement prouvé entre les deux, comme TRF-GIS millésime 1940 pour la France), même s'il a été publié bien plus tard (une reconstitution historique, une base historique datée qui couvre 1945). Une carte qui montre l'état d'une **autre date** (1990, aujourd'hui…) n'est **pas adaptée par nous**, même avec des corrections : la subdivision reste sans tracé, et on se servira de ce qu'on saura plus tard. Conséquence : les « pistes » du suivi des pays sans tracé qui proposaient d'adapter des limites modernes (Belgique, Espagne, Portugal, Royaume-Uni, Irlande, Andorre, Islande 1990) sont retirées ; restent seulement les pistes de données de 1945 ou d'une base historique datée. *(décision de Guizmo)*

## 2026-10-24 (groupe 3 ouvert, Saint-Marin et Liechtenstein, suivi des pays sans tracé)

- **Groupe 3 de la phase 2.x ouvert** : Danemark, Norvège, Suède, Finlande, Islande. *(décision de Guizmo)*
- **Territoires Saint-Marin et Liechtenstein créés** (mis de côté au lot 04) : États neutres souverains au 01/01/1945, tracés OpenHistoricalMap (CC0) ajustés aux voisins (Saint-Marin = le trou déjà laissé par l'Italie ; Liechtenstein sans chevauchement avec la Suisse ni l'Autriche). Saint-Marin : les 8 castelli seront importés au cycle 2 de 2.SM ; Liechtenstein : **pas de découpage interne** (Landschaften surtout électorales). *(décision de Guizmo)*
- **Suivi des pays sans tracé** : `docs/SUBDIVISIONS_SANS_TRACE.md` (copie `00_SUBDIVISIONS_SANS_TRACE.md`), tenu à jour par la boucle à chaque lot (pourquoi, pistes). Au 24/10 : 405 subdivisions tracées sur 802 ; Belgique, Espagne, Portugal, Royaume-Uni, Irlande, Andorre sans tracé. *(demande de Guizmo)*

## 2026-10-17 (licence suisse acceptée, groupe 2 ouvert)

- **Contours suisses (2.CH, R2CH-01)** : Guizmo accepte les conditions opendata.swiss « Utilisation libre » (`terms_open` : usage commercial et non commercial autorisés, mention de la source recommandée ; texte relu par Claude sur opendata.swiss). Les **200 contours** OFS GEOSTAT G1 (25 cantons et demi-cantons, 175 districts) sont sur la carte ; OFS crédité quand même. L'outil accepte désormais `terms_open` et `terms_by` (pas les variantes « ask ») ; décision par lot dans `outils/subdivisions/decisions_guizmo.json`. *(décision de Guizmo)*
- **Groupe 2 de la phase 2.x ouvert** : Espagne, Portugal, Italie, Royaume-Uni, Irlande et micro-États. *(décision de Guizmo : « ça se passe plutôt bien, autant continuer »)*

## 2026-10-15 (soir : phase 2.x lancée en boucle automatique)

- **Feu vert de Guizmo pour toute la phase 2.x** (subdivisions de chaque État au 01/01/1945) **en boucle automatique**, comme les villes : Ether enchaîne les lots sans attendre, Claude intègre au réveil, 3 cycles au plus par lot, réserves pour la revue. *(décision de Guizmo)*
- **Un lot = un État de 1945** (pas un pays de 2026) : le découpage est une règle d'État (ex. Autriche dans le Reich). Grands États coupés en parties (URSS par république, Reich si besoin). Les 61 zones de 2026 servent seulement de contrôle de couverture. Règle du pilote gardée : découpage et souveraineté de droit dans les fiches, contrôle réel par les territoires et les fronts. *(Guizmo + Claude)*
- **On commence petit** : groupe 1 = Belgique, Luxembourg, Pays-Bas, Suisse ; les groupes suivants (Ouest, Nord, Reich, Centre, Balkans et Turquie, URSS) s'ouvrent après le bilan du groupe 1 (temps, coût, qualité). *(décision de Guizmo)*
- Outil générique `outils/subdivisions/integrer_subdivisions.py` (contrôles, licences acceptées seulement, jamais OSM/ODbL, simplification, fusion des sources), testé sur la livraison 2.FR (tracés identiques) et sur un faux lot (refus ODbL et CC BY-SA, erreur bloquante sur source absente). Fiche `docs/lancements/2.x_lancement.md` ; mode d'emploi de la boucle §3 ter ; la carte renvoie à la page des crédits. *(Claude)*

## 2026-10-15 (pilote 2.FR intégré : subdivisions de la France, découpage administratif sur la carte)

- **Lot 2.FR intégré** (cycle 1, mode manuel, en conversation avec Guizmo) : **108 subdivisions** = 90 départements (échelon 2) et 18 circonscriptions des commissaires régionaux de la République (échelon 1), noms de 1945, souveraineté de droit (le contrôle réel reste celui des territoires et des fronts). Fichier `data/snapshot0/subdivisions_2-FR.json`. *(Ether, intégré par Claude)*
- **Tracés** : TRF-GIS 1940 (Victor Gay, CC BY 4.0) affichés comme « tracé reconstitué », 103 tracés dont 98 + les 5 alpins (Hautes-Alpes, Alpes-Maritimes, Savoie, régions de Lyon et de Marseille) **avec la réserve R2FR-02** ; 5 régions sans tracé (composition incomplète, R2FR-03). Chefs-lieux : référence 1940 seulement (R2FR-05). *(décision de Guizmo)*
- **Affichage du découpage administratif** : échelons génériques (1 = sous l'État, 2 = en dessous ; le terme local reste dans la fiche), **seuils de zoom fixes et identiques pour tous les pays** comme les villes A/B/C (échelon 1 dès le zoom 5, échelon 2 dès 6,5), un calque « Découpage administratif », style discret (gris, petites capitales, pointillé pour l'échelon 2) ; frontières d'État et fronts restent très marqués. Nouveau type `subdivision` (validateur, gabarit, lexique) ; Méthode v2.1 précisée. *(décision de Guizmo)*
- Sources : 11 nouvelles (5 ok, 2 limite, 4 non vérifiées → « Sources à valider »), registre v1.32 (898 sources). *(Claude)*
- **Demande à Ether** : complément villes `villes_1-10` = les 72 chefs-lieux départementaux sans fiche ville (chef-lieu au 01/01/1945), avec le temps actif noté. *(décision de Guizmo)*

## 2026-10-06 (fin de matinée : réponses au 1.9, cycle 3, sources de l'audit)

- **Q19-03 close** : 15 captures d'Ether lues par Claude ; 8 ports britanniques, Marseille, Toulon, Paris (rail, port fluvial), Liège, Namur, Lyon, Dijon, Limoges, Bastia prouvés ; 19 relations précisées sans doublon. « À renforcer » levé pour Dijon et Limoges (rail). Registre v1.31. *(Ether + Claude)*
- **Namur** : pont ferroviaire sur la Meuse détruit le 24/12/1944, rouvert le 05/01/1945 : hors service au Snapshot (un pont seulement), noté dans la fiche. *(Ether + Claude)*
- **Lot 1.9 à 3 cycles** : réserves gardées pour la revue finale 1.x (R19-C3-01 Hendaye frontalier, R19-C3-02 Jeumont). Fin des cycles automatiques d'Ether sur les villes ; prochaine étape : son bilan final, puis revue avec Guizmo. *(Ether + Claude)*

## 2026-10-06 (nuit : réponses au 1.9, cycle 2, et audit transversal des villes 1.x)

- **Lot 1.9 v0.2** : 4 sources nouvelles et 12 compléments d'Ether, ajoutés sans rien remplacer ; captures d'Avilés, Andorre-la-Vieille et Saint-Marin, pages de PDF (Eibar, Figueras, Jerez, Armada note 17) et 4 nouvelles captures Forcano lues par Claude. « À renforcer » 70 → 49. Q19-01 et Q19-02 closes, restes en réserve (R19-C2-01 à R19-C2-18). *(Ether + Claude)*
- **Audit transversal 1.x d'Ether intégré** : 15 villes ajoutées (gares frontières, ports corses, nœuds ferroviaires français et britanniques ; fichier `villes_1-x_audit_complements.json`) et 23 relations documentaires sur 22 villes du lot 1.0. 18 sources nouvelles (7 confirmées). **L'Atlas compte 1 559 villes.** Registre v1.30 (887 sources). Nouvelle question Q19-03 (sources de l'audit illisibles ou partielles). 299 dossiers de réserve d'Ether gardés pour la revue finale. *(Ether + Claude)*
- Réveil interrompu du 05/10 (17 h 20, après la fusion et la construction) repris le 06/10 : validations de Guizmo, validateur, documentation et envoi. *(Claude)*

## 2026-10-05 (fin d'après-midi : réponses au 1.8, cycle 3)

- **Lot 1.8 v0.3** : 5 sources nouvelles d'Ether ajoutées sans rien remplacer ; rail prouvé pour Ploiești, Buzău, Brăila, Tecuci, Fabriano et Cancello Arnone (page 36 d'EX LIBRIS et captures du rapport RE lues par Claude) ; Spolète reste « À renforcer » (page refusée à l'outil). « À renforcer » 26 → 20. Registre v1.28. *(Ether + Claude)*
- Orte : Ether retire sa correction du cycle 2 ; rien n'est changé (R18-C2-02). Q18-02 close, restes en réserve. **Lot 1.8 à 3 cycles** : réserves gardées pour la revue finale 1.x. *(Claude)*

## 2026-10-05 (après-midi : villes 1.9, Ibérie et marges)

- **Villes 1.9 intégrées : 238 villes** (Espagne 158, Portugal 61, Chypre 7, Malte 5, Andorre 2, Saint-Marin 2, Gibraltar, Vatican, Monaco), dont 3 sous leur nom de 1945 (El Ferrol del Caudillo, Mahón, Puerto Cabras). Capitales nationales : Madrid, Lisbonne, Andorre-la-Vieille, Saint-Marin ; « territoire » : Nicosie, La Valette ; Monaco et Vatican sans type (réserve). Code `sm` ajouté au lexique. L'Atlas compte 1 544 villes. *(Ether, fait par Claude)*
- **Carte Forcano 1942 lue par Claude** sur 19 captures déposées par Ether : 167 villes prouvées pour le rail. *(Claude)*
- Sources : 35 nouvelles (15 confirmées, 43 %), registre v1.27, 860 sources. Nouvelles questions Q19-01 (5 sources illisibles pour l'outil) et Q19-02 (24 villes non lues sur Forcano, PDF « armada » hors sujet, lectures partielles). 70 villes « À renforcer ». Réserves R19-01 à R19-24 gardées pour la revue finale 1.x. *(Claude)*
- Réveil interrompu de 12 h 14 repris (arrêté après la relecture des sources). *(Claude)*

## 2026-10-05 (réponses au 1.7, cycle 3, et au 1.8, cycle 2)

- **Captures d'Ether lues par Claude** : 1.7 : 3 pages du répertoire de 1940 (Alat, Nakhitchevan, Stepanakert, Choucha) et 3 captures (Ordu, Kropotkine, Kırklareli) confirmées ; « À renforcer » 78 → 71. 1.8 : 7 pages du rapport « Railway reconstruction Italy » (Treni di Carta), Olbia, Sibiu, Constanța confirmées, ports grecs du rapport ELIA, industrie d'Athènes, du Pirée, de Salonique, de Kavala et de Ploiești relus ; « À renforcer » 65 → 26. Registre v1.26. *(Ether + Claude)*
- **Correction d'Orte proposée par Ether non appliquée** : la capture date un pont de juillet 1945 « at Ode Station », sans nommer Orte ; contradiction non établie (réserve R18-C2-02). *(Claude)*
- Lot 1.7 : **3 cycles atteints**, Q17-01 et Q17-02 closes, réserves gardées pour la revue finale 1.x. Lot 1.8 : Q18-01 close ; Q18-02 reste ouverte (Buzău, Brăila, Tecuci, Cancello Arnone, Fabriano, Spolète, rail de Ploiești). *(Claude)*

## 2026-10-04 (nuit : villes 1.8, Balkans, Grèce et Italie)

- **Villes 1.8 intégrées : 361 villes** (Italie 140, Grèce 49, Bulgarie 37, Roumanie 34, Bosnie-Herzégovine 28, Serbie 24, Croatie 19, Monténégro 9, Albanie 8, Macédoine du Nord 7, Slovénie 6), dont 8 sous leur nom de 1945 (Fiume, Pola, Petrovgrad, Caribrod, Gorna Djoumaïa, Bosanski Brod, Bosanski Novi, Cluj). Capitales nationales : Rome, Athènes, Belgrade, Sofia, Bucarest, Tirana. L'Atlas compte 1 306 villes. *(Ether, fait par Claude)*
- **Cartes OSS lues par Claude** sur les images déposées par Ether (Grèce 1944, Yougoslavie 1942 et 1943, Italie 1943) : 225 villes prouvées une à une (rail ou industrie selon la légende). *(Claude)*
- **Liste des sources à valider : correction du tri « importante »** : le calcul ne reconnaissait que l'ancien format des preuves (« preuve locale : … ») et ignorait les lots 1.5 à 1.8. Corrigé (`outils/sources/liste_sources_a_valider.py`) : **164 sources importantes** (changent la carte) au lieu de 40, sur 288 à valider. *(Claude)*
- Sources : 66 nouvelles (40 confirmées, 61 %), registre v1.25, 825 sources. Nouvelles questions Q18-01 (13 sources illisibles pour l'outil) et Q18-02 (lectures partielles). Réserves R18-01 à R18-70 gardées pour la revue finale 1.x. *(Claude)*
- Réveil interrompu de 19 h 14 repris : réponses 1.6 (cycle 3) et 1.7 (cycle 2) envoyées (commit `bfbacac`) avant le 1.8 ; verrou git laissé par l'arrêt effacé après autorisation. *(Claude)*

## 2026-10-04 (soir : réponses au 1.6, cycle 3, et au 1.7, cycle 2)

- **Captures et pages d'Ether lues par Claude** : 16 captures et 47 images de pages de répertoires. 1.6 : 57 villes de plus confirmées page par page, Maxam, ONIIP, Novossibirsk et Providenia confirmées ; « À renforcer » 176 → 127. 1.7 : rail relu pour 30 villes turques (encyclopédie Atatürk), Gelibolu confirmée, 34 villes de Géorgie, d'Arménie et Stavropol confirmées ; « À renforcer » 124 → 78. Registre v1.24. *(Ether + Claude)*
- **Deux corrections d'Ether appliquées** (rôles retirés faute de preuve, après lecture des pages) : Tchirtchik perd le rail (gare à 32 km en 1940) ; İzmir perd l'industrie (Halkapınar : liste de 1944 et ouverture en 1947 dans la même étude, réserve R17-C2-01). *(Ether, vérifié par Claude)*
- Lot 1.6 : 3 cycles atteints, réserves gardées pour la revue finale 1.x. *(règle du 02/10)*

## 2026-10-04 (villes 1.7, Caucase et Turquie ; réponses au 1.5 et au 1.6 ; Miskolc)

- **Villes 1.7 intégrées : 166 villes** (Turquie 77, Caucase du Nord 36, Géorgie 26, Azerbaïdjan 16, Arménie 11), dont 20 sous leur nom de 1945 (Dzaoudjikaou, Leninakan, Kirovabad, Stalinir, Urfa…). Ankara « nationale » ; Tbilissi, Erevan, Bakou « régionales » (capitales de RSS) ; RSSA et oblasts sans type (Q15-02). L'Atlas compte 945 villes. *(Ether, fait par Claude)*
- **Positions : Wikidata même quand Ether propose GeoNames** : Claude prend l'élément Wikidata relié à l'identifiant GeoNames (P1566) et vérifie qu'il s'agit bien de la ville (22 corrections à la main : districts, localités homonymes, site antique d'Ereğli ; Bakou, Erevan, Koutaïssi…). *(Claude)*
- **Preuves relues ville par ville** (nouveau champ du registre `confirmations_claude`, `outils/villes/confirmations_claude.py`) : quand une source n'est lisible qu'en partie mais que Claude a lu lui-même la page d'une ville (image de répertoire, capture déposée par Ether), les rôles lus comptent comme prouvés pour cette ville seulement ; la fiche dit « (page relue par Claude pour cette ville) ». La source garde son statut « lecture partielle ». *(Claude)*
- **Réponses d'Ether** : 1.5 cycle 3 (12 captures : 8 sources relues, « À renforcer » 78 → 70 ; **3 cycles atteints**, réserves pour la revue finale) ; 1.6 cycle 2 (28 images de répertoires : 63 relations ville/source confirmées, « À renforcer » 225 → 176 ; 5 sources « faible » → « non vérifiée », passage hors de portée de l'outil). *(Ether + Claude)*
- **Miskolc** (décision de Guizmo « prouve pour 1945, la suite plus tard », avec un nouveau lien et une capture) : vérifiés ; deux sources ajoutées (`src-guizmo-miskolc-tortenete`, `src-guizmo-kis-miskolc-2022`) ; l'article de Kis József (2022) confirme qu'à l'arrivée soviétique Diósgyőr était une commune distincte et que le Grand Miskolc vaut à compter du 1er janvier 1945 : changement daté du 1er janvier, donc après le Snapshot 0 (Diósgyőr reste distincte). L'ancienne source, validée par Guizmo, est gardée. *(Guizmo, Claude)*
- Sources : 49 nouvelles (28 confirmées, 57 %), registre v1.22, 758 sources ; « Sources à valider » : 267 ; fichier des réserves : 154 points. Nouvelles questions Q17-01 (sources illisibles pour l'outil) et Q17-02 (pages 1940 de Géorgie et d'Arménie). Réserves R17-01 à R17-27 gardées pour la revue finale 1.x. *(Claude)*

## 2026-10-09 (l'Atlas est en ligne)

- **La carte est en ligne : https://guizmo9867.github.io/Atlas/** (recette `.github/workflows/publier_site.yml` créée par Guizmo sur github.com, Pages activé). Vérifié par Claude : la page et le fond de carte répondent. Elle se met à jour à chaque envoi qui touche `app/` ou `data/`.
- Guizmo garde la Méthode v2 ; il en parle à Ether.
- **Feu vert de Guizmo pour le lot `2.FR`** (subdivisions de la France au 01/01/1945, pilote de la phase 2) : fiche de lancement pour Ether `docs/lancements/2.FR_lancement.md` (copie `00_LANCEMENT_2.FR.md` dans le dossier d'échange). Pilote **en mode manuel** : Ether livre dans `01_lots/2.FR/`, Claude intègre en conversation avec Guizmo ; la boucle automatique signale seulement l'arrivée (elle sera adaptée à la phase 2 après le pilote). Points clés : départements de 1945 (+ échelon régional seulement s'il est établi à la date), Alsace-Moselle et poches = limites et souveraineté de droit, contrôle réel tiré des couches existantes ; Tende et La Brigue italiennes en 1945 ; nouveau type d'objet `subdivision` ; géométries sans ODbL (IGN Licence Ouverte + différences documentées suggérées) ; bilan chiffré du pilote demandé à Ether.
- **Méthode v2.1** (relecture d'Ether, ajustements intégrés) : grille de contrôle des **30 filtres** reprise dans chaque table de couverture ; **objets multimodes** = une fiche, une campagne responsable, plusieurs modes concernés ; **importance** (majeure / notable / mineure) distincte de la **portée** ; qualification d'un événement et ses dates (faits, découverte, signalement) toujours sourcées — exemple de Parndorf corrigé (27/08/2015 = découverte, pas d'étiquette « accident » sans source) ; **zones** : carte de référence Natural Earth admin 0, codes ISO, règle pour les territoires disputés (repère de travail seulement), île de Man (IM) et Svalbard–Jan Mayen (SJ) ajoutées comme zones « différées » (61 zones), liste des hors-périmètre à écrire ; volumes = **cases de travail**, pas une mesure de charge (le pilote mesurera) ; **repérage** avec indice de couverture et de confiance (confiance faible = jamais « l'année d'un coup ») ; l'exécution reste gouvernée par les protocoles de boucle (livraisons vérifiées, retours, réserves, 3 cycles, arrêt après audit, feu vert par phase). Avis d'Ether : garder la v2, tester les subdivisions françaises avant d'étendre.

## 2026-10-08 (Méthode Atlas v2 : la suite du Snapshot 0 et la chronologie)

- **Méthode v2 écrite** (`docs/METHODE_ATLAS_v2.md`, copie `00_METHODE_ATLAS_v2.md` dans le dossier d'échange), validée par Guizmo dans sa conversation avec Claude, à relire avec Ether avant toute mise en route. Remplace la « méthode de ratissage v1 » d'Ether (07/10) en gardant ses règles de preuve, réservoir, raccordements et livrables. **Rien n'est lancé** : feu vert de Guizmo nécessaire pour la phase 2.
- **Vocabulaire** : *zone* (découpage de travail fixe, frontières de 2026, 59 zones, code du pays actuel) ; *groupe* (10 groupes de zones pour la chronologie) ; *territoire* (ce qu'on dessine à une date) ; *État* (souveraineté et contrôle, propriétés du territoire) ; *subdivision*. « Pays » n'est plus employé dans les données. Les zones ne servent qu'à savoir où chercher ; chaque fiche de zone liste les États présents en 1945.
- **Deux sortes d'objets** : objets durables avec états datés (dont les règles) et événements datés. **Catégories = modes** : C1 Eau, C2 Terre, C3 Fer, C4 Règles, C5 Air (différé). **Thèmes** transversaux (migrations, accidents, criminalité…) et **portée** (locale → internationale). Les événements ne sont pas une catégorie ; exemple : Parndorf (27/08/2015) = événement, Terre, thèmes migrations + criminalité + accident.
- **Phases du Snapshot 0** : 0.x frontières (fait), 1.x villes (fait), **2.x subdivisions** (prochaine), **3.x campagnes** zone × catégorie (pilote France). Pas d'événements dans le Snapshot 0.
- **Chronologie** : dates toujours exactes ; liste de jalons majeurs établie à l'avance et toujours traitée ; **repérage** annuel (compte ce qu'il y a à faire) puis **détail** au mois, au trimestre ou à l'année selon ce comptage, groupe par groupe et catégorie par catégorie (remarque de Guizmo : importance et volume sont deux mesures distinctes, on ne devine pas à l'avance qu'une période est calme).
- **Paliers** : Snapshot 0, puis 1 an au mois (1945) avec bilan chiffré (temps, coût, gain du repérage), puis 5 ans, puis 10 ans. Volumes maximaux : 480 campagnes par an au mois (10 groupes × 4 catégories × 12 mois), 4 800 pour 10 ans.
- **Identifiants courts** : `2.FR` (subdivisions), `3.FR.C1` (campagne), `R1945.G01.C3` (repérage), `M1945-01.G01.C3` (détail au mois).


- **La carte est publiée sur GitHub Pages : https://guizmo9867.github.io/Atlas/** (feu vert de Guizmo). Choisi plutôt que Netlify : séparé de Fidios (demo.montradehub.com), gratuit sans limite pour un dépôt public (Netlify gratuit = 300 minutes de construction par mois, vite dépassées avec les envois de la boucle), mis à jour tout seul. Recette : `.github/workflows/publier_site.yml` (à chaque envoi qui touche `app/` ou `data/` : validateur, construction avec `--base /Atlas/`, publication). La clé de Claude n'a pas le droit d'écrire ce type de fichier (droit « workflow ») : Guizmo le crée une fois sur github.com à partir de `00_A_COLLER_SUR_GITHUB_publier_site.yml` (dossier d'échange), puis active Pages (Settings → Pages → Source : GitHub Actions).
- **Seul changement dans `app/src`** (accord de Guizmo) : le fond de carte (terres, lacs, fleuves) est cherché via `import.meta.env.BASE_URL` au lieu de `/fond/…`, pour marcher sous le sous-dossier `/Atlas/`. Rien ne change en local.
- À surveiller : le fond détaillé optionnel vient des tuiles d'OpenStreetMap (autorisé pour un petit trafic) ; à remplacer si l'Atlas devient très visité.

## 2026-10-06 (fiche d'Ether collée dans la page des sources)

- **Page « Sources à valider » : case « Fiche d'Ether »** sur chaque source. Guizmo colle la fiche d'Ether telle quelle et clique « ✓ Valider avec la fiche d'Ether » : la page connaît déjà la source (Ether ne voit pas toujours le src-… sur les captures), lit la décision dans la ligne « Décision : » (« Ça prouve » + « Suite plus tard » rempli = « Prouve pour 1945, la suite plus tard »), garde les autres liens et enregistre le texte entier (`fiche_texte`). `reporter_validations_guizmo.py` en tire citation, endroit, « vu par Guizmo » et ce qu'il a appris, comme pour les fiches déposées dans `05_fiches_sources/`.


- **Q13-05 tranchée : Děčín = « Tetschen-Bodenbach » au 01/01/1945** (Guizmo, avec Ether). Ether a trouvé l'acte officiel : *Verordnungsblatt* de 1942, n° 40, page 353 (fusion d'octobre 1942 sous ce nom). Le nom affiché ne change pas ; « Bodenbach-Tetschen » reste en alias. Précision d'Ether (même jour) : le scan de l'acte est introuvable en ligne ; la référence est citée par une page d'histoire locale et signalée par un catalogue d'archives. Elle reste une référence citée (texte non vu), pas une source lue. La décision tient sur trois éléments concordants : l'annuaire de 1942, la page sudetengebiete.de et cette référence.
- **Source trouvée par Guizmo pour Děčín** : page sudetengebiete.de « Tetschen » (site privé, niveau C) : fusion du 01/10/1942 avec Altstadt sous le nom Tetschen-Bodenbach, Landkreis Tetschen-Bodenbach en 1945, rail en 1869, navigation sur l'Elbe. Ajoutée au registre (v1.23, `src-guizmo-sudetengebiete-tetschen`) avec ses deux captures (`05_pieces_jointes_guizmo/`, hors dépôt) ; relue en partie par Claude (1939, 1869, Elbe), la section 1942-1945 lue sur les captures. Rattachée à la fiche de Děčín comme preuve du nom de 1945.
- **Sources à valider : priorité.** Valider une source prend à Guizmo 30 à 60 minutes (téléphone, bureau à distance, liens de ChatGPT) : impossible pour 267 sources. Sur ces 267, **40 seulement changent la carte** (preuve d'un rôle encore « À renforcer » ou d'un nom de 1945) ; les 227 autres sont **facultatives** (rôle déjà prouvé par une autre source confirmée, ou contexte) et peuvent rester « non vérifiées ». La page et `00_SOURCES_A_VALIDER.md` montrent d'abord les importantes, avec ce que leur validation changerait (`liste_sources_a_valider.py`, champs `priorite` et `impact`).
- **Validation des sources avec Ether en chat simple** (choix de Guizmo, moins cher que Codex) : Guizmo discute d'une source avec Ether, puis lui fait écrire une **fiche** au format `docs/MODELE_FICHE_SOURCE.md` (décision, ce qui est prouvé, citation exacte, où la lire, liens, « vu par Guizmo », ce qu'il a appris) et la dépose dans `05_fiches_sources/` du dossier Atlas. La boucle la lit au réveil suivant et la reporte au registre : plus besoin de recopier dans la page HTML. « Vu par Guizmo : oui » = Guizmo a retrouvé la citation sur la vraie page (une IA de chat peut se tromper).
- **Ordre prévu des couches du Snapshot 0 après les villes** (plan de Guizmo, chaque couche avec son propre feu vert) : axes routiers, voies ferrées, maritime, postes douaniers, plaques d'immatriculation, anecdotes de 1945 sur les flux, migrations (énormes en 1945). Ensuite seulement : janvier 1945.


- **Les sources restent dans leur langue d'origine** (décision de Guizmo) : on ne traduit ni les sources ni leurs passages pour le Snapshot 0. La citation (`resume_passage`, passages de vérification) est gardée telle quelle, dans la langue de la source ; seules la note et l'`usage` (ce que la source prouve) sont en français. Claude lit lui-même les langues des sources (allemand, tchèque, polonais, russe…).
- **Pièces jointes de Guizmo** : la capture de la page d'origine suffit, sans traduction ni rognage ; Guizmo peut traduire (Google Lens…) pour sa propre lecture, mais n'a pas à joindre la traduction.
- Plus tard (idée) : choix de la langue dans l'Atlas, avec traduction automatique des passages cités (`IDEES_POUR_PLUS_TARD.md` §7).
- **Fiche de lecture de chaque source, faite à l'audit final 1.x** (décision de Guizmo, même jour) : pas de traduction complète (droits d'auteur et coût), mais pour chaque source une fiche courte et précise, en français : « ce que dit la source » en une ou deux phrases, au plus près du passage → **où le lire** (page x, capture Z, paragraphe…) → **un facilitateur de traduction** adapté au type (page web : lien de traduction automatique ; PDF : marche à suivre Google Traduction, onglet Documents ; image ou scan : Google Lens). But : montrer le travail de fond et rendre chaque source accessible à un lecteur francophone. Fait pour toutes les sources pendant l'audit final (possible en session cloud avec le crédit offert), puis à chaque nouveau lot ; affichage dans la carte lors du travail sur l'interface.

## 2026-10-03 (la boucle n'attend jamais Guizmo ; validation « pour 1945, la suite plus tard »)

- **La boucle n'attend jamais Guizmo** (décision de Guizmo, après 10 h d'attente d'Ether sur une autorisation pendant la nuit) : Claude et Ether avancent toujours aussi loin que possible sur ce qu'ils peuvent faire seuls ; ce qui demande Guizmo est noté (tableau de bord, « À trancher par Guizmo ») et le travail continue sur le reste.
- **Un réveil interrompu est repris au réveil suivant** : le verrou `00_claude_en_cours.json` est rafraîchi à chaque étape (`derniere_activite`, `etape`) ; sans activité depuis 50 minutes, le réveil suivant reprend là où ça s'était arrêté (avant : 3 heures). Guizmo : « si t'as pas fini, aucun problème, tu reprends au réveil d'après ».
- **Décisions de Guizmo sur les sources traitées même sans lot** : chaque réveil regarde si `decisions_sources_guizmo.json` (enregistré depuis `00_SOURCES_A_VALIDER.html`) ou la page claude.ai contient des décisions nouvelles, et les reporte au registre.
- **Autres liens et pièces jointes sur la page des sources** (demande de Guizmo) : pour chaque source, Guizmo peut donner d'autres liens qui prouvent la même chose, et joindre des captures d'écran (collées avec Ctrl+V) ou des PDF (page du dossier Atlas sur le PC ; sur claude.ai, liens seulement). Claude les vérifie au réveil suivant et ajoute les preuves confirmées comme nouvelles sources (l'ancienne devient « remplacée »). Les pièces jointes restent dans `05_pieces_jointes_guizmo/` du dossier Atlas, jamais dans le dépôt public (droits d'auteur).
- **Première décision de Guizmo reportée** : src-13-cz-decin-cd (Děčín–Podmokly). **Une source peut avoir deux parties** (précision de Guizmo) : ce qui vaut au 01/01/1945 (rail, port, industrie, fusion du 01/10/1942, nom allemand) est appliqué tout de suite ; ce qu'elle dit d'après (retour des noms tchèques en 1948) n'est pas appliqué au Snapshot 0 et reste noté pour le ratissage des années suivantes. Appliqué : la preuve de Děčín passe à « validée par Guizmo pour 1945 » et « À renforcer : port_fluvial » est levé (`outils/villes/appliquer_validations_guizmo.py`, relancé après chaque construction de lot). Une note « Ça prouve » qui parle de « plus tard » ou de « chronologie » est traitée comme « Prouve pour 1945 (la suite plus tard) ».
- **Réserve Q13-05** (revue finale) : la source validée écrit « Bodenbach-Tetschen », l'annuaire de 1942 « Tetschen-Bodenbach » (nom affiché, inchangé).
- **Nouveau choix « Prouve pour 1945 (la suite plus tard) »** (`verifiee_s0`) : la source prouve ce qu'on lui demande au Snapshot 0 mais dit aussi un changement plus tard (nom, statut…). Elle vaut validation pour le Snapshot 0, sort de la liste à valider, **reste au registre** ; la note de Guizmo dit quel changement reprendre. Liste tenue à jour dans `docs/NOTES_GUIZMO_SOURCES.md`, à relire quand le ratissage avancera dans le temps.

## 2026-10-03 (villes 1.6, URSS d'Asie et Mongolie ; réponses au 1.5)

- **Villes 1.6 intégrées : 254 villes** (Russie d'Asie 135, Kazakhstan 41, Ouzbékistan 23, Mongolie 19, Kirghizistan 16, Turkménistan 12, Tadjikistan 8), dont 89 sous leur nom de 1945 (Frounzé, Stalinabad, Alma-Ata, Achkhabad, Stalinsk, Akmolinsk…). Capitales de RSS « régionales », Oulan-Bator « nationale », RSSA et oblasts sans type (Q15-02). L'Atlas compte 779 villes. *(Ether, fait par Claude)*
- **Nom de 1945 = un autre nom, pas une autre orthographe** : un nom qui ne diffère de la fiche que par l'apostrophe n'est pas affiché comme renommage (Nikolaïevsk et Komsomolsk-sur-l'Amour, gardés en alias). Les simples écarts de transcription (Tokmok/Tokmak…) restent tels que proposés, en réserve (Q16-03, avec Q15-04). *(Claude)*
- **Lecture d'images de pages** : quand une source est illisible pour WebFetch, Claude peut lire lui-même les images de pages qu'Ether a sauvegardées depuis la bibliothèque d'origine (supplément administratif de 1944, recueil de Soumy) ; la source passe au plus en « lecture partielle » si seules quelques pages sont lues. *(Claude)*
- **Réponses d'Ether au 1.5 (cycle 2)** : 13 sources complétées, aucune ville modifiée ; Soumy confirmée (signature D. Borodine, 15 avril 1944) ; 6 sources de Q15-03 passent de « faible » à « non vérifiée » (pages tronquées par l'outil). Lot 1.5 v0.2. *(Ether + Claude)*
- Sources : 113 nouvelles (47 confirmées, 42 %), registre v1.19, 707 sources ; « Sources à valider » : 253 ; fichier des réserves : 124 points. Nouvelles questions Q16-01 (sources à remplacer), Q16-02 (répertoires illisibles : 225 villes « à renforcer »), Q16-03 (transcriptions). Réserves R16-01 à R16-69 gardées pour la revue finale 1.x. *(Claude)*

## 2026-10-03 (fichiers lisibles hors de claude.ai)

- **Sources à valider en fichier** : `00_SOURCES_A_VALIDER.md` (lisible par Ether, avec le lien de chaque source) et `00_SOURCES_A_VALIDER.html` (même page qu'en ligne, lecture seule) dans le dossier d'échange, régénérés à chaque lot (`outils/sources/exporter_sources_a_valider.py`). Le fichier `outils/sources/page_sources_a_valider_modele.html` n'est qu'un modèle vide. *(Guizmo, Claude)*
- **Réserves à trancher** : chaque point a désormais ses « Sources liées » avec leur lien et leur état. *(Guizmo, Claude)*

## 2026-10-02 (soir : villes 1.5, Europe orientale soviétique)

- **Villes 1.5 intégrées : 200 villes** (Russie d'Europe et Oural 105, Ukraine/Crimée 66, Biélorussie 24, Moldavie 5), dont 67 sous leur nom de 1945 (Sverdlovsk, Gorki, Kouïbychev, Leningrad, Stalingrad, Stalino, Königsberg, Tilsit…). IDs au code du pays actuel. *(Ether, fait par Claude)*
- **IDs des villes : exception écrite au lexique** (préfixe = pays actuel, sans valeur de souveraineté ; IDs intégrés jamais renommés), à la demande d'Ether (Q15-01). *(Claude)*
- **Capitales de RSS** : Minsk, Kiev, Kichinev et Petrozavodsk sont « régionales », par la convention déjà appliquée à Tallinn, Riga et Vilnius. Ether avait laissé l'attribut vide (R15-36) ; la typologie d'ensemble des RSS reste dans la revue finale. *(Claude, selon la convention du 01/10)*
- **Chefs-lieux d'oblast et de RSS autonomes** : attribut « régionale » **non appliqué** aux 15 villes proposées (Kazan, Oufa, Kostroma…). Aucune règle ne couvre ce cas, et le lot ne traite pas tous les chefs-lieux de la même façon. Rôles conservés ; réserve pour la revue finale (Q15-02). *(Claude)*
- Positions : Wikidata pour 195 villes (recoupées par SPARQL), GeoNames (CC BY 4.0, crédit ajouté aux licences) pour 5 repères. Sources : 192 nouvelles, 124 confirmées (65 %), 11 à remplacer ou préciser (Q15-03). Registre v1.17, 594 sources ; « Sources à valider » : 188. Réserves R15-01 à R15-36 gardées pour la revue finale 1.x. *(Claude)*

## 2026-10-02 (soir : lot 1.5 intégré, fichier des réserves)

- **Lot villes 1.5 intégré** (200 villes : Russie d'Europe et Oural, Biélorussie, Ukraine, Moldavie, Prusse-Orientale) par le réveil automatique de 19 h 12 : premier tour complet de la boucle sans Guizmo. L'Atlas compte 525 villes ; registre v1.17 (594 sources). Le réveil s'est arrêté après le push ; Claude a terminé les dernières étapes à la main. *(Ether, Claude)*
- **Fichier unique des réserves** `docs/RESERVES_A_TRANCHER.md` (copie `00_RESERVES_A_TRANCHER.md` dans le dossier d'échange) : tous les points à trancher de la série 1.x (52 au 02/10), avec ce qu'on sait, ce que ça change sur la carte et les choix possibles. Guizmo les passera en revue avec Ether pour apprendre et trancher. Régénéré à chaque lot (`outils/projet/reserves_a_trancher.py`). *(Guizmo, Claude)*
- **Couches suivantes** : la zone URSS d'Europe sera découpée en deux pour les prochaines couches (routes, rail…), le lot villes 1.5 ayant été le plus lourd. *(Guizmo)*

## 2026-10-02 (après-midi : alternance des livraisons)

- **Ether produit jusqu'à une livraison complète, puis attend Claude** : son réveil horaire coupait la recherche en morceaux, il est en pause pendant la production. À partir de la 2e remise, une remise = réponses au lot précédent + nouveau lot complet, chacun dans son dossier avec son `PRET_ether.md`. *(Guizmo, Ether)*
- Claude garde son réveil horaire et traite tous les lots prêts au même réveil, un compte rendu par lot ; **verrou** `00_claude_en_cours.json` (réécrit, jamais supprimé) pour qu'un réveil ne démarre pas pendant qu'un autre intègre un gros lot. IDs des villes : code du pays actuel (`ville-ru-…`, `ville-ua-…`…). Mode d'emploi v4. *(Claude)*

## 2026-10-02 (feu vert global pour la série 1.x)

- **Toute la série 1.x de la couche villes du Snapshot 0 est autorisée** (toutes zones, audit final compris), sans feu vert par lot. Nouveau feu vert requis pour toute autre couche (routes, trains, ports autonomes, douanes…) ou le passage aux mois. *(Guizmo)*
- **Toutes les réserves sont gardées par lot et triées avec Guizmo à la fin de la série 1.x** : plus de question au cas par cas. Les points « à trancher » des lots 1.3 et 1.4 (3 cycles atteints) deviennent des réserves de revue finale ; ces lots ne bloquent plus la suite. Une réserve n'est jamais appliquée par défaut. *(Guizmo)*
- Ether a commencé la recherche du lot 1.5 (Russie d'Europe, Oural, Biélorussie, Ukraine, Moldavie, Prusse-Orientale aujourd'hui russe), non encore livrée. Mode d'emploi de la boucle v3. *(Ether, Claude)*

## 2026-10-01 (soir : cycle 3 d'Ether sur les lots villes 1.3 et 1.4, réveil automatique de Claude)

- **Cinq villes du lot 1.3 prennent leur nom de 1945**, chacune sur une preuve individuelle relue : Reichenberg (Liberec), Eger (Cheb), Brüx (Most), Tetschen-Bodenbach (Děčín), Érsekújvár (Nové Zámky). Fiche et ID inchangés ; date du retour au nom d'après-guerre non établie. *(Ether, relu et fait par Claude)*
- **Réserves de Guizmo respectées** (aucune donnée modifiée) : noms bilingues du Protectorat (Q13-02), note Budapest/Szálasi (Q13-03), déplacement du vieux Most (Q13-04), définition de `nom_local` (Q14-01). Les sources de recherche correspondantes entrent au registre, marquées « en réserve ». *(Guizmo)*
- **Lot 1.4, corrections de sources** : Thorn (slogan non daté de 1943), Bromberg (lien réparé), Cosel et Heydebreck (fonds stable), Tapa et Tarnowitz (réserves maintenues). Aucun nom, rôle ni position modifié. *(Ether + Claude)*
- Sources : 9 nouvelles + 6 complétées ; 10 confirmées. Registre v1.16, 402 sources ; « Sources à valider » : 120. *(Claude)*
- **Les deux lots ont atteint 3 cycles** : ils passent en attente de Guizmo (clôture avec réserves ou 4e cycle ciblé ; nom de Tarnowitz affiché sans preuve relue). Aucune suite autorisée. *(Claude, selon les limites automatiques)*
- Git sur l'ordinateur : lancer `git status` avec `GIT_OPTIONAL_LOCKS=0`, sinon un verrou `.git/index.lock` impossible à effacer reste en place (verrou orphelin déplacé dans `.git/claude_verrous_orphelins/`). *(Claude)*

## 2026-10-01 (suite : réponse d'Ether au lot villes 1.4)

- **Règle des noms confirmée par Ether et appliquée à tout le lot 1.4** : la fiche porte le nom actuel (Łódź, Wrocław, Gdańsk…), l'état du Snapshot 0 porte le nom de 1945 (Litzmannstadt, Breslau, Dantzig…). Même forme qu'au lot 1.3 : les deux lots sont harmonisés. *(Ether, fait par Claude)*
- **11 villes renommées sur preuve individuelle** : Posen, Bromberg, Thorn, Kattowitz, Hindenburg, Königshütte, Swinemünde, Tarnowitz, Heydebreck, Cosel, Elbing. **Tczew et Wałbrzych gardent leur nom** : Dirschau et Waldenburg sont attestés, mais pas comme nom officiel de la ville. *(Ether)*
- **Varsovie** : capitale nationale par continuité, avec une note qui précise qu'aucun gouvernement n'y siège (exil à Londres ; PKWN à Lublin depuis le 27/07/1944, gouvernement provisoire le 31/12). Pas de capitale à Lublin ni à Kaunas. *(Ether, confirme Claude)*
- **Koźle (Cosel)** : point déplacé sur la gare du port, au bord des bassins. *(Ether, fait par Claude)*
- Preuves locales de rail pour Tapa, Valga, Krustpils et Radviliškis. « À renforcer » passe de 33 à 29 villes (Valga, Krustpils, Radviliškis et Stalowa Wola levées par des sources confirmées ; Tapa reste, sa source n'étant que partiellement confirmée). *(Ether + Claude)*
- Sources : 18 nouvelles + 4 relues (11 confirmées ; 7 illisibles ou partielles, Bromberg en lien mort). Les repères qu'Ether avait réécrits en anglais sont retraduits en français. Registre v1.14 ; « Sources à valider » : 121. *(Claude)*
- **Organisation d'Ether en conversations Codex** (RATISSAGE 01, FINANCEMENT 01, `AGENTS.md`, `coordination/`) prise en compte par Claude : lecture seule de ces fichiers ; aucune suite de lot sans feu vert de Guizmo ; comptes rendus en rubriques Intégré / Corrigé / Questions ouvertes (IDs de `coordination/QUESTIONS_CLAUDE.md`) / Réserves / Décisions attendues. Mode d'emploi v2. Réveil de Claude passé à toutes les heures (12e minute) à la demande de Guizmo. *(Guizmo, Ether, Claude)*
- **Dossier de financement** : tenu par Ether seule (pas de troisième IA, pas de co-écriture). Claude fournit une fiche de chiffres exacts tirée du dépôt (`outils/projet/chiffres_projet.py` → `docs/CHIFFRES_PROJET.md`, copiée dans `02_references/` à chaque lot) et fait une relecture de vérité à la demande. *(Guizmo + Claude)*
- **Boucle automatique (v1)** : Ether (Work, dossier Atlas) ratisse et dépose `PRET_ether.md` ; Claude, réveillé toutes les 3 h par une tâche programmée, intègre, envoie sur GitHub et dépose `PRET_claude.md`. Un `STATUT.json` par lot ; au plus 3 cycles automatiques par lot ; tout point incertain va dans « À trancher par Guizmo ». Ether tient en parallèle `04_financement/` (lecture du projet seulement). Mode d'emploi : `docs/BOUCLE_AUTOMATIQUE.md`. *(Guizmo, Ether, Claude)*
- **Dossier d'échange unique** : le dossier Atlas du Bureau devient le seul point d'échange entre Ether et Claude. Il contient `00_TABLEAU_DE_BORD.md` (où on en est, qui attend quoi), `01_lots/<lot>/` (tout le fil d'un lot), `02_references/` (copie en lecture seule des docs du dépôt, rafraîchie par Claude à chaque envoi), `03_idees/`, `04_financement/` (Ether) et `99_archive/`. Fichiers nommés `date_auteur_sujet`. Le dépôt GitHub reste la seule source de vérité. *(Guizmo + Claude)*
- **Ether passe du moteur « 6Sol » à « 6Luna »** (6Sol surchargé, réponses trop longues ou inachevées). *(Guizmo)*

## 2026-10-01 (suite : réponse d'Ether au lot villes 1.3, feature « régime routier »)

- **Règle des noms à la date (Ether)** : nom français traditionnel réellement attesté en priorité, sinon le nom historique documenté pour la date ; `nom_local` daté à part ; les autres formes en alias. **Chaque ville est renommée sur preuve individuelle**, jamais d'après la seule couleur de son territoire. Le changement de nom ne change pas l'ID. *(Ether)*
- **Le nom à la date est porté dans l'état** (`proprietes.nom`) : la carte le lit en premier ; la fiche affiche ce nom et rappelle le nom actuel (« aujourd'hui : Košice »). *(Ether, fait par Claude)*
- **Košice → Cassovie** (sur place : Kassa, ville hongroise depuis novembre 1938) et **Ústí nad Labem → Aussig** au Snapshot 0. Les dates du retour aux noms d'après-guerre restent à prouver : une prise militaire ne date pas à elle seule un changement de nom. *(Ether)*
- **Fusion Miskolc–Diósgyőr datée du 01/01/1945** (Ether, PDF municipal p. 102) : deux points au Snapshot 0, fusion au ratissage de janvier, sans intervalle vide au 1er janvier. Page 102 hors de portée de l'outil de Claude : dans « Sources à valider ». *(Ether)*
- ~~Deux façons de nommer coexistent~~ : réglé le même jour, le lot 1.4 suit la forme du 1.3 (voir plus haut). *(Claude)*
- Sources : 6 relues (4 confirmées ; S44 p. 102 et l'article sur « Cassovie » illisibles pour Claude). Registre v1.13 ; « Sources à valider » : 114. *(Claude)*
- **Feature « régime routier »** (plaques, permis, signalisation, contrôles) : notée, à étudier vers la fin du Snapshot 0. Avis de Claude : commencer par le côté de conduite, pastille au cœur du territoire plutôt qu'à la capitale, zones de plaques bien plus tard. Note d'Ether conservée dans `docs/idees/`. *(Guizmo + Ether)*

## 2026-10-01 (suite : villes, ratissage 1.4 Pologne et pays baltes)

- **Villes 1.4 intégrées : 61 villes** (32 Pologne, 9 Estonie, 10 Lettonie, 10 Lituanie), depuis le JSON d'Ether. *(Ether, fait par Claude)*
- **Convention des capitales appliquée** : capitale régionale = siège administratif de fait sous occupation ou en RSS (Cracovie, Tallinn, Riga, Vilnius, comme Vienne et Prague) ; Varsovie nationale par continuité ; pas de capitale à Kaunas (entre-deux-guerres) ni à Lublin (administration provisoire, comme Debrecen). *(Ether + Claude, suit la règle validée par Guizmo pour Prague)*
- **Noms à la date** : Ether nomme au Snapshot 0 Litzmannstadt, Breslau, Stettin, Dantzig, Gotenhafen, Gleiwitz, Memel ; les autres formes sont des alias. La règle d'ensemble a été donnée par Ether le même jour (voir plus haut : preuve ville par ville). *(Ether)*
- Sources 1.4 : 58 relues (44 confirmées, 14 dans « Sources à valider »). Registre v1.12. *(Claude)*
- **Dossier d'échange** : Guizmo dépose les fichiers d'Ether dans le dossier Atlas du Bureau, auquel Claude a accès (plus besoin de les joindre à la conversation). *(Guizmo)*

## 2026-10-01 (suite : villes, ratissage 1.3 Tchéquie, Slovaquie, Hongrie)

- **Villes 1.3 intégrées : 53 villes** (19 Tchéquie, 16 Slovaquie, 18 Hongrie). Données tirées du document d'Ether (son JSON n'était pas joint). *(Ether, fait par Claude)*
- **Une ville réunie au Snapshot 0 = une seule entité** : Komárom (les deux rives, 1939–1945), Děčín–Podmokly (1942). **Une fusion datée du 01/01/1945 s'applique après 0 h** : Miskolc et Diósgyőr restent deux points au Snapshot 0. *(Ether)*
- **Prague = capitale régionale au Snapshot 0** (siège du Protectorat), par cohérence avec Vienne ; Bratislava et Budapest nationales ; Debrecen garde B avec « administration » (siège provisoire depuis le 21/12/1944). *(proposé par Ether et Claude, **validé par Guizmo** le 01/10/2026)*
- **JSON d'Ether reçu et rapproché (villes 1.3 v0.2)** : aucune différence avec l'extrait du document ; ses notes et ses preuves rôle par rôle sont reprises, « à renforcer » est calculé rôle par rôle (11 villes). Registre v1.11. *(Claude)*
- **Noms de villes sans chevauchement** : les points de toutes les villes visibles restent ; leurs noms se posent par ordre d'importance (capitales, puis A, B, C, D), à droite du point, sinon à gauche, sinon cachés jusqu'au zoom suivant. Les noms de pays évitent ensuite points et noms de villes. *(Guizmo, fait par Claude)*
- **Les noms allemands, hongrois et futurs sont des alias de recherche**, jamais des noms actifs en 1945 sans source sur le nom officiel. *(Ether)*
- Sources 1.3 : 53 relues par sous-agents (37 confirmées, 16 dans la file « Sources à valider »). Registre v1.10. *(Claude)*

## 2026-10-01 (suite : clôture du 1.2, validation humaine des sources)

- **RÈGLE PERMANENTE — la file « Sources à valider »** : tout point dont la vérification prendrait trop de temps sur le moment (source illisible pour Claude, lecture partielle, lien mort, preuve faible) va dans la page « Sources à valider » au lieu de bloquer l'avancée. C'est la file d'attente de la vérification de fond, à faire plus tard (temps libre, communauté, ou travail rémunéré si l'Atlas est financé). À chaque lot, Claude relit les sources, met à jour la liste et republie la page. *(Guizmo)*
- **Lots frontières 01 à 04 relus** : leurs 98 sources n'avaient pas encore de statut. Relecture par sous-agents : 61 confirmées, 17 en lecture partielle, 2 faibles, 17 illisibles pour Claude (cartes en image, loc.gov et sites protégés), 1 lien mort (PDF de la Chancellerie belge sur la bataille des Ardennes). Registre v1.9 ; la page « Sources à valider » passe à 83 sources (filtre Frontières / Villes). Détail : `data/sources/verifications_claude/2026-10-01_lots_frontieres_01-04.json`. *(Claude)*
- **Lot villes 1.2 clôturé** avec ses réserves visibles (45 villes « à renforcer » dans leur fiche). Le but reste le visuel ; la recherche, ce sont les sources, consultables par qui veut approfondir. *(Guizmo)*
- **Les points se consolident avec le temps** : chaque nouvelle trouvaille (autoroute, poste douanier, train, ville, port…) vient renforcer ou confirmer les points déjà posés ; une réserve n'est pas une impasse. *(Guizmo)*
- **Validation humaine des sources** : page « Sources à valider » (artifact claude.ai, privée) qui liste les sources que Claude n'a pas pu confirmer (46 au registre v1.8) ; Guizmo ouvre la page, vérifie le passage et clique « Ça prouve », « Ne prouve pas » ou « Lien mort ». Claude relit ces choix et les reporte au registre (`verification_humaine`, avec la date, sans extrait). Plus tard, la communauté pourra aider, avec des limites. Liste générée par `outils/sources/liste_sources_a_valider.py` → `data/sources/sources_a_valider.json`. *(Guizmo, fait par Claude)*

## 2026-10-01 (suite : second audit d'Ether sur les villes 1.2)

- **Villes 1.2 v0.3 : 73 villes** (+ Hamm, Ludwigshafen, Mayence, Schweinfurt, Augsbourg, Leuna, Watenstedt-Salzgitter, Leoben avec Donawitz, Osnabrück). Un site industriel n'est pas un second point urbain : Donawitz est dans Leoben, Mersebourg différée. *(Ether, fait par Claude)*
- **Le nom suit la date** : Bremerhaven s'appelle Wesermünde au Snapshot 0 (même ID, ancien nom en alias). Watenstedt-Salzgitter idem. *(Ether)*
- **Fabriquer n'est pas transporter** : Rostock perd `aviation` (Heinkel = industrie) tant qu'il manque une preuve de terrain ou de service aérien. *(Ether)*
- **Un point structurel peut rester affiché même si son service exact au 01/01/1945 n'est pas prouvé** (horaires, trafics inconnus) ; on ne déduit aucune liaison ou capacité de ces notices. *(Ether, appliqué par Claude)*
- **Preuves rôle par rôle** : l'`usage` de chaque source dit quels rôles elle prouve ; la note de la ville liste ce qui reste « à renforcer » (45/73). 75 sources nouvelles relues par Claude : 59 confirmées, 3 partielles, 13 illisibles pour lui (robots, pages en JavaScript) ; signalées à Guizmo. Registre v1.8. *(Claude)*
- **Vérification des sources par sous-agents** : pour les gros deltas, Claude répartit la relecture des liens entre plusieurs agents et garde leurs résultats dans un fichier de vérification. *(Claude)*

## 2026-10-01 (suite : retour d'audit d'Ether sur les villes 1.2)

- **Type de capitale et priorité d'affichage sont indépendants** : une capitale nationale peut être C, une ville non capitale peut être A ou B. Inscrit au lexique. *(Ether)*
- **Vaduz : A → C**, capitale nationale gardée ; source officielle ajoutée (commune de Vaduz). **Vienne : A et capitale régionale confirmées** ; le retour comme capitale nationale (repère du 27/04/1945) sera un état daté avec sa propre source. *(Ether, fait par Claude)*
- **Aix-la-Chapelle « évacuée et détruite » au 01/01/1945** : évacuation ordonnée, 5 000 à 20 000 habitants restés sur 165 000, plus de 80 % des bâtiments détruits (Modern War Institute, West Point). Ne prouve pas l'arrêt du réseau. **Magdebourg** : rien d'anticipé, la destruction du 16/01/1945 ira au ratissage de janvier. *(Ether, source trouvée par Claude)*
- **Ce qu'une source prouve** : source générale = contexte seulement ; page actuelle ≠ preuve historique ; « non vérifiée » reste visible. Chaque source de ville dit son `usage` réel ; 53 villes sur 64 portent « Rôle à sourcer localement ». La page de Graz sur les pompiers est retirée des preuves. Règles ajoutées au protocole des sources. Registre v1.7. *(Ether, fait par Claude)*
- **Lot 1.2 ouvert, pas verrouillé** : 9 candidats à examiner par Ether (Hamm, Ludwigshafen, Mayence, Schweinfurt, Augsbourg, Leuna/Merseburg, Salzgitter, Leoben/Donawitz, Osnabrück) et sources de remplacement attendues. *(Ether)*

## 2026-10-01 (villes, ratissage 1.2 Allemagne + arc alpin)

- **Villes 1.2 intégrées : 64 villes** (Allemagne actuelle, Autriche, Suisse, Liechtenstein), même modèle que les lots 1.0 et 1.1. Aucun rôle nouveau : fleuves → `port_fluvial`, corridors → `rail`, automobile/mécanique/chimie → `industrie`. *(Ether, fait par Claude)*
- **Vienne = capitale régionale au 01/01/1945** (Autriche annexée : on montre qui tient le terrain, le détail juridique va dans la fiche). Priorité A gardée en attendant l'avis d'Ether. *(Claude, à confirmer par Ether)*
- **Vaduz** : pas de source fournie → Wikidata en attendant une source officielle. Priorité A (proposition d'Ether) à rediscuter : micro-État, peu de flux. *(Claude, à confirmer)*
- **Sources 1.2 : 34 liens lus** → 15 confirmés, 11 limités (pages modernes ou hors sujet : Brême, Kiel, Vienne, Graz-rail, ÖBB Tauern et Arlberg, Steyr, Zurich-rail, ports rhénans, Winterthour, DB Museum général), 8 non vérifiables par Claude (Hambourg, Dortmund-industrie, Francfort Hbf, les deux pages de Lausanne, Olten, Winterthour-SLM, Gothard). Registre v1.6. Signalés à Guizmo (règle « source manquante »). *(Claude)*

## 2026-09-30 (suite : villes, ratissage 1.1 Nordiques)

- **Audit 1.1 appliqué (65 villes)** : Fredericia C → B (pont du Petit Belt, 1935, source vérifiée) ; ajouts Boden B, Hallsberg B, Oxelösund C, Gällivare C, Harstad C, Mo i Rana C, Lahti C, Kuopio C, Joensuu C ; différés Gedser, Malmberget (future entité mine), Örebro. Registre v1.5. *(Ether, fait par Claude)*
- **Sources non vérifiables par Claude** (serveur muet, PDF illisible, lien cassé ou lecture refusée) : Boden, Hallsberg, Gällivare, garnison de Harstad (404), les deux sources américaines sur l'Islande. Gardées et marquées dans le registre ; signalées à Guizmo (règle « source manquante »). *(Claude)*

- **Villes 1.1 intégrées : 56 villes** (Danemark, Féroé, Norvège, Suède, Finlande, Islande), même modèle que le lot 1.0. *(Ether, fait par Claude)*
- **Rôles ramenés au vocabulaire de l'Atlas** (les mots-clés d'Ether sont convertis au montage) ; nouveaux rôles : `minerai`, `peche`, `navigation_cotiere`, `militaire`. Les indications géographiques restent dans la note. *(Claude)*
- **Nouvelle propriété `situation`** d'une ville au jour affiché (`detruite`, `evacuee`) : point gris sur la carte, flux coupés. Kirkenes, Rovaniemi, Hammerfest au 01/01/1945. *(Ether + Claude)*
- **Sources : Claude lit chaque lien du delta avant fusion** et note le résultat dans le registre (`verification_claude` : ok / limite / faible / non_verifiee). Lot 1.1 : 29 confirmées, 4 limitées, 1 rétrogradée en C, 2 non vérifiées, 2 ajoutées par Claude (Bergensbanen, Nordlandsbanen). Registre v1.4. *(Claude)*

## 2026-09-30 (suite : villes, ratissage 1.0)

- **Méthode du ratissage villes** : lots géographiques avec la même grille, puis un audit global des trous. Ordre : 1.0 France, Benelux, îles Britanniques → 1.1 Nordiques → 1.2 Europe centrale et Allemagne → 1.3 Baltique et Pologne → 1.4 URSS jusqu'au Pacifique et Mongolie → 1.5 Caucase et Turquie → 1.6 Balkans, Grèce, Italie → 1.7 Ibérie → audit. *(Ether, validé par Guizmo)*
- **Nouveau type d'entité `ville`** (ID `ville-<pays>-<nom>`), un point. `importance_atlas` A/B/C/D = priorité d'affichage automatique par le zoom (A capitales dès le zoom 3,8 ; B zoom 5 ; C zoom 6,5 ; D zoom 7,5), jamais un réglage. `roles` en mots-clés (port_maritime, rail, industrie, frontalier…). *(Ether + Claude)*
- **Une ville ne porte ni souveraineté ni contrôle** : elle prend ceux du territoire où elle est, à la date affichée. *(Claude)*
- **Villes dans le temps** : `valid_from` inconnu = déjà en place avant l'Atlas ; un changement d'importance, de nom ou de rôle = un nouvel état daté. *(Ether)*
- **Positions des villes : Wikidata (CC0)**, QID gardé ; secours Natural Earth. Rôles à sourcer. *(Claude)*
- **Noms validés** : nom français traditionnel quand il existe réellement ; `nom_local` et `aliases` derrière, pour qu'on trouve Douvres en cherchant Dover. Un vrai changement de nom = un nouvel état de la ville. *(Ether)*
- **Sources des rôles** : par famille et par pays quand une source couvre plusieurs villes (histoire des ports, réseau ferroviaire national) ; une source propre pour un rôle particulier ou contestable (QG du SHAEF, principale base navale). Renforcées au fil des ratissages. *(Ether)*
- **Villes 1.0 complétées (73)** : Bruges (séparée de Zeebruges), Lorient, La Rochelle, Royan, Toulon, Versailles (QG du SHAEF), Den Helder, Groningue, Londonderry (alias Derry), Leeds, Sheffield, Aberdeen. Quand Ether hésite (« C/B »), la première lettre est retenue. *(Ether, fait par Claude)*
- **Une ville n'entre dans l'Atlas qu'à partir du moment où elle compte pour les flux** ; elle peut en sortir ou redescendre de priorité par un nouvel état daté. **Reims** est donc retirée du Snapshot 0 et entrera au ratissage de février 1945 (QG avancé du SHAEF). *(Guizmo)*
- **Source manquante** : quand Claude n'a pas de source pour un élément et ne la trouve pas lui-même, il le signale à Guizmo, qui la demande à Ether. Règle permanente. *(Guizmo)*
- **Canal officiel des sources Ether → Claude** : un fichier `*_sources_*_delta.json` par lot ; Claude vérifie chaque lien, fusionne au registre et garde le delta dans `data/sources/deltas_ether/`. Protocole : `docs/protocole_sources_ether_claude.md`. *(Ether + Guizmo)*
- **Delta villes 1.0 fusionné** (registre v1.3) : NARA RG 331 (SHAEF à Versailles), SHD (poches de l'Atlantique), ministère des Armées (Reims, février 1945), port de Den Helder vérifiés ; port d'Anvers-Bruges (Zeebruges) non vérifiable (page en JavaScript). *(Claude)*
- **Scapa Flow** n'est pas une ville (future entité base ou port). **Zeebruges** et **La Pallice** deviendront des entités port avec la couche infrastructures. *(Ether)*
- **Audit transversal à la fin de tous les lots villes** (ports, rail, frontières, industrie, capitales) avant de déclarer le ratissage villes terminé. *(Ether)*
- **« Repères actuels »** : le renommage du bouton « Aujourd'hui » est gardé pour plus tard. *(Guizmo)*

## 2026-09-30 (interface : la règle du temps)

- **Règle du temps en haut de la carte** : remplace le lecteur du bas (plus de bouton Lecture). Effet loupe (« œil de poisson ») au centre ; traits orange = mois, blancs = semaines (lundi), gris = jours ; verre fumé transparent, environ 70 px de haut. *(Guizmo, fait par Claude)*
- **Voyager** : glisser au doigt ou à la souris, molette (vers le bas = avancer), flèches du clavier (Maj = une semaine) ; toucher un trait = y aller ; toucher pendant le défilement = stop. *(Guizmo)*
- **Tempo de l'accélérateur** : coups enchaînés dans le même sens pendant que ça défile : 1-2 = jours, 3 à 5 = mois, 6 et plus = années ; le compteur repart à zéro à l'arrêt, après 1,5 s ou si on change de sens. À ajuster à l'usage. *(Guizmo)*
- **Sélecteur de date** (toucher la date) : l'année seule suffit (→ 1er janvier), le mois et le jour sont facultatifs (→ 1er du mois). *(Guizmo)*
- **Volet de gauche supprimé** : les commandes sont posées autour de la carte, en verre fumé. En bas, une barre **Mode · Couches · Calques · Filtres · Aujourd'hui**, un seul petit panneau ouvert à la fois ; la légende (palette) est dans « Mode ». En bas à gauche, le carré **Fond de carte**. En haut à gauche, le nom et le bouton « i » (tracés provisoires, petit lexique, et pour l'équipe : choix du corpus, zoom). Ce qui n'existe pas encore est affiché en gris « bientôt », prêt à brancher. *(Guizmo, fait par Claude)*
- **Vocabulaire : ajout de « fond de carte »** (plan, relief, vue naturelle, satellite, vue reconstituée), ni calque ni mode de lecture. Ajouté au récap technique, à faire valider par Ether. *(Guizmo + Claude)*
- **Idées premium gardées pour plus tard** (satellite, photos aériennes d'époque, vue reconstituée, flux en « veines ») : `docs/IDEES_POUR_PLUS_TARD.md`. *(Guizmo)*
- **Architecture de l'interface validée** : carte en plein écran, barre haute légère, commandes en bas, informations seulement à la demande. Le « i » global explique comment l'Atlas est fabriqué ; chaque objet cliquable (ville, frontière, flux) a ses propres sources. *(Ether)*
- **Une question en tête de chaque petit panneau**, pour que Couches et Calques ne se confondent pas : « Quels types d'histoire veux-tu explorer ? » (Couches), « Quels éléments veux-tu voir sur la carte ? » (Calques), et de même pour Mode, Filtres et Fond de carte. *(Ether, fait par Claude)*
- **Villes : pas de réglage « capitales seulement »**. L'affichage suit le zoom tout seul : Eurasie → noms des pays ; continent → capitales ; pays → grandes villes structurantes ; région → nœuds ferroviaires, ports, villes frontalières et industrielles ; local → petites villes pertinentes et micro-histoire. On peut seulement couper tout le calque Villes. *(Ether)*
- **Fond de carte, règle « pas de mensonge visuel »** : aérien et satellite historiques ne s'affichent que là où une image existe pour la date et la zone ; ailleurs l'Atlas garde Plan ou Relief. Liste : Plan, Relief, Vue naturelle, Aérien historique, Satellite historique, Carte d'époque (scan superposé), Vue reconstituée (annoncée comme telle). *(Ether + Guizmo)*
- **À trancher** : le nom du bouton « Aujourd'hui », qui peut faire croire qu'il ramène la date à aujourd'hui (pistes : « Repères actuels », « Comparer à aujourd'hui ») ; à tester sur quelqu'un qui ne connaît pas le projet. *(Ether)*
- **En pause** : la simplification des couleurs (« qui tient le terrain » en carte principale, le légal dans la fiche), à trancher ensemble. *(Guizmo)*

## 2026-09-29 (retour d'Ether sur le lot 04)

- **Validé** : Hongrie `axis_associe_ww2` ; Monaco `neutral_ww2` ; zone soviétique de Hongrie avec le gouvernement provisoire de Debrecen (Assemblée le 21/12, gouvernement le 22/12/1944) ; Transylvanie du Nord sous administration militaire soviétique ; est de la Slovaquie soviétique. *(Ether)*
- **Roumanie, Bulgarie, Italie = `anti_axis_non_allied`** : les retournements de 1944 ne valent pas adhésion pleine à la coalition alliée ; les différences passent par statut, contrôle, administration et notes. *(Ether)*
- **Yougoslavie découpée** : plus de contrôle partisan uniforme ; zone partisane (est) et zone allemande / oustachie (ouest) tirées du front de la carte West Point 31 ; au sud du bord de la carte, rattachement partisan par défaut (à sourcer) ; côte dalmate à affiner. *(Ether, fait par Claude)*
- **Tchécoslovaquie** : État slovaque (Tiso, occupé par l'Allemagne depuis l'insurrection d'août 1944) et sud annexé par la Hongrie (1938) en zones distinctes. **Italie du Nord** : zones d'opérations allemandes OZAK (littoral adriatique) et OZAV (Préalpes) d'après OHM. *(Ether, fait par Claude)*
- **Grèce** : Milos (garnison allemande jusqu'au 09/05/1945, Musée de la guerre de Milos) tracée ; Crète occidentale sans tracé (limites non sourcées) ; Grèce en « contrôle non tranché ». *(Ether + Claude)*
- **Affichage** : rayures croisées grises = souverain connu, contrôle réel non tranché ; hachures colorées selon le camp du **souverain** de l'occupant (ex. Hongrie → brun) ; de près, l'étiquette d'un pays presque entièrement couvert par ses zones s'efface ; un clic choisit la zone la plus précise. *(Claude)*

## 2026-09-28 (suite : lot 04, Sud, Centre, Balkans, Turquie)

- **Lot 04 intégré** : 29 entités (Espagne, Portugal, Andorre, Gibraltar, Suisse, Monaco, Vatican, Italie et ses zones, Tchécoslovaquie et ses zones, Hongrie et ses zones, Roumanie, Transylvanie du Nord, Bulgarie, Yougoslavie, Albanie, Grèce, Turquie entière, Malte, Chypre, front d'Italie). 28 tracés ; Athènes–Le Pirée sans géométrie (pas de carte datée). *(Ether, intégré par Claude)*
- **Lecture juridique alliée** : Tchécoslovaquie d'avant Munich, Hongrie du Trianon, Yougoslavie et Grèce d'avant-guerre, Italie de 1939 (+ Dodécanèse), Roumanie de septembre 1940 ; la Transylvanie du Nord est une zone à part (annulation de l'arbitrage de Vienne par l'armistice, mais retour roumain le 09/03/1945 seulement). *(Claude, à valider)*
- **Fronts d'avant le Snapshot** : Italie = West Point 51 (« 31 Dec. », carte stylisée, ≈ 10 km) ; Hongrie, Tchécoslovaquie, Yougoslavie = West Point 31 (« 31 Dec. »), dont l'anneau de Budapest encerclée. En Yougoslavie, pas de zones tirées du front (contrôle partisan / allemand / NDH trop morcelé sans carte datée). *(Claude)*
- **Un acteur = un ID** appliqué au lot 04 (gouvernement Hoxha, régence grecque, RSI en regime_id ou administration_id) ; « allies » → `allies_occidentaux` ; « conteste » → contrôle absent. Colonies britanniques : code propre (`gi`, `mt`, `cy`). *(Claude)*
- **Nouveau statut particulier `pro_allied_armed_neutral`** (Turquie, ivoire). *(Ether)*
- **Propositions à valider** : Hongrie `axis_associe_ww2` au lieu d'`axis_ww2` ; Monaco `neutral_ww2` ; zones soviétiques de Hongrie et de Tchécoslovaquie, Budapest encerclée, Dodécanèse allemand, Transylvanie du Nord ; statut commun Roumanie / Bulgarie. *(Claude)*
- **Affichage** : géométries re-validées après arrondi (un polygone invalide dessinait un triangle parasite en Belgique) ; étiquettes des micro-États seulement de très près ; calcul du point d'étiquette accéléré. *(Claude)*

## 2026-09-28 (suite : retour d'Ether sur le lot 03)

- **Lot 03 validé** : harmonisation Courlande/Laponie, alignement allié de Jersey/Guernesey, les deux zones tirées du front (Allemagne tenue par les Alliés, secteur de Bitche). *(Ether)*
- **RÈGLE DU SNAPSHOT 0 (précisée par Guizmo)** : le Snapshot 0 montre l'état au **01/01/1945 à 00:00**, construit avec la **dernière situation connue AVANT ce moment**. Ce qui est observé après — même le 01/01 à 12:00 — n'entre pas au Snapshot 0 : il deviendra un nouvel état lors du ratissage de janvier (ex. front du 01/01 à midi → état suivant ; réduction de la poche de Colmar → janvier). Un objet dont aucune source antérieure n'atteste l'existence n'entre pas au Snapshot 0. Chaque géométrie tirée d'une carte datée porte `reference_temporelle` (date de la source, écart, `derniere_situation_connue_avant_snapshot`, état suivant connu), affichée dans la fiche. *(Guizmo, d'après la remarque d'Ether)*
- Application : front de l'Ouest refait depuis la **carte LOC du 31/12/1944 à 12:00** ; sud de la poche de Colmar depuis **West Point 70 (15/12/1944)** au lieu de la ligne du 20/01 ; poches de l'Atlantique : 15/12/1944 ; front de l'Est : « 31 Dec. » ; Laponie : position du 29/11/1944. Les cartes du 01/01 à 12:00 (LOC) et du 20/01 (West Point 75a) sont gardées pour janvier. *(Claude)*
- **Îles des poches retirées** (Groix, Belle-Île, Ré, Oléron, Noirmoutier) : pas de rattachement sans source par île. *(Ether)*
- **Île de Man et Svalbard / Jan Mayen** : entités voulues, mais plus tard (pas prioritaire devant le lot 04). *(Ether)*
- **Lot 04 = Ibérie → Italie → Suisse → Europe centrale (Tchécoslovaquie avec Zaolzie, Hongrie) → Roumanie, Bulgarie → Yougoslavie, Albanie → Grèce → Turquie ENTIÈRE** (pont Europe / Caucase / mer Noire / Méditerranée orientale : on ne la coupe pas à Istanbul). *(Ether + Guizmo)*
- Les briefs d'Ether sont archivés à côté de leur lot (`data/snapshot0/lot0X_…_brief_ether.md`) ; les comptes rendus d'intégration de Claude dans `docs/pour_ether/` (historique de fabrication du corpus). *(Ether)*

## 2026-09-28 (suite : lot 03, Nord et Ouest)

- **Lot 03 intégré** (Danemark, Féroé, Norvège, Suède, Islande, Royaume-Uni, Jersey, Guernesey, Irlande, France, Belgique, Luxembourg, Pays-Bas) : 22 entités, toutes tracées. *(Ether, intégré par Claude)*
- **Front de l'Ouest tracé depuis la carte officielle LOC du 12e groupe d'armées (01/01/1945, midi)**, géoréférencée automatiquement sur les fleuves (écart ≈ 1-2 km). Zones dérivées du front : Ardennes belges et luxembourgeoises, Pays-Bas libérés, poche de Colmar (sud d'après West Point 75a). Poches de l'Atlantique et Dunkerque d'après West Point 71 (15/12/1944, ≈ 5 km). *(Claude)*
- **Règle « pays occupé ≠ Axe » appliquée partout** : un territoire garde le camp de son souverain ; l'occupation = hachures à la couleur du camp de l'occupant. Conséquence : Courlande et Laponie perdent leur `alignement_id: axis_ww2` et deviennent « couleur du parent + hachures anthracite ». *(Ether, harmonisation Claude)*
- **Nouveau statut particulier `occupe_hors_coalitions`** (Danemark) : fond ivoire + hachures de l'occupant. *(Ether + Claude)*
- **`administration_id` utilisé** : Féroé (`feroe`, contrôle britannique), Est-Finnmark (`norvege`, contrôle soviétique), Pays-Bas libérés (`pays_bas`). *(Ether)*
- **Îles Anglo-Normandes séparées du Royaume-Uni** (`souverainete_id: couronne_britannique`) ; alignement allié ajouté par Claude, à valider. *(Ether + Claude)*
- **Propositions de Claude, à valider** : `territoire-de-zone-alliee-ouest` (Aix-la-Chapelle, bords de la Sarre) et `territoire-fr-zone-allemande-nord-est` (Bitche), tirés du même front. *(Claude)*
- **Affichage** : étiquettes posées au « cœur » du territoire (algorithme polylabel) ; zones locales étiquetées seulement de près ; une zone « enfant » masque les hachures de son parent. *(Claude)*

## 2026-09-28 (suite : ouverture publique)

- **Le dépôt GitHub devient public, en lecture seule** : chacun peut suivre l'avancée et proposer une correction sourcée ; seul Guizmo écrit dans le dépôt. *(Guizmo)*
- **Licences : code MIT, données et textes CC BY 4.0** : réutilisation libre, y compris commerciale, avec citation obligatoire de l'Atlas. Objectif : que l'Atlas serve (enseignants, élèves, chercheurs) et que son origine soit toujours citée. *(Guizmo, mis en forme par Claude)*
- **Règle d'entrée des sources** : une donnée copiée dans `data/` doit être compatible CC BY 4.0 (domaine public, CC0, CC BY) ; ODbL/SA/NC/ND interdites dans le corpus (voir `docs/LICENCES_ET_ATTRIBUTIONS.md`). *(Claude)*
- **OpenStreetMap autorisé, mais rangé à part** : données OSM (ou dérivées d'OSM) dans `data/osm/` sous ODbL, jamais mélangées au corpus CC BY ; la carte affichée combine les deux avec les crédits. *(question de Guizmo, règle proposée par Claude)*
- L'adresse e-mail des commits reste visible : choix assumé par Guizmo. *(Guizmo)*

## 2026-09-28 (suite : fronts, Courlande, Laponie)

- **Front de l'Est et poche de Courlande tracés** depuis la carte West Point n° 31 (trait rouge du 31/12/1944), géoréférencée par Claude (23 points d'appui, erreur ≈ 9 km en moyenne) : incertitude affichée de 15 km. Courlande ≈ 15 200 km², `alignement_id: axis_ww2` (anthracite). *(Ether a fourni la carte, Claude a tracé)*
- **Laponie ajoutée** : `territoire-fi-laponie-nord-ouest` (souveraineté finlandaise, contrôle allemand, anthracite hachuré, ≈ 3 100 km²) du 29/11/1944 au retrait vers Kilpisjärvi (27/04/1945, à dater au ratissage) + `ligne_front-de-fi-laponie` sur la Lätäseno (tracé OHM de la rivière). *(Ether + Claude)*
- **Pays baltes : « transfert soviétique effectif, formalisation incomplète »** — tracé après transferts (Petserimaa et Abrene août 1944, rive est de la Narva 24/11/1944) ; la formalisation du 18/01/1945 deviendra un nouvel état juridique, sans changement de tracé. *(Ether)*
- **Zaolzie reste hors de la Pologne** au Snapshot 0 (contesté, sous contrôle allemand) ; position américaine du 11/01/1945 favorable au retour à la frontière d'avant 1938 (FRUS 1945 IV doc. 432). À traiter avec la Tchécoslovaquie. *(Ether)*
- **Memel** : tracé conservé (≈ 2 500 km²), drapeau maintenu sur l'écart 2 657 / 2 828 km² ; on ne force pas le polygone pour atteindre un chiffre. *(Ether)*
- **Lot 02 verrouillé** (sauf retours de sources). On reprend le balayage géographique. *(Ether + Guizmo)*

## 2026-09-28 (suite : lot 02)

- **Fond de carte passé en Natural Earth 1:10m** (au lieu de 1:50m), soit le même trait de côte que celui qui découpe les territoires : fin des décalages visibles au zoom. **Lacs et fleuves dessinés au-dessus des territoires** ; petits fleuves à partir du zoom 5. *(retour de Guizmo après le premier `npm run dev`, corrigé par Claude)*
- Étiquette « Allemagne (1937) » → « Allemagne » : la référence 1937 est dans la fiche. *(Guizmo)*
- **Lot 02 intégré** (Pologne, Allemagne, Autriche, pays baltes, Memel, Dantzig) : 11 entités, 9 tracés provisoires (OHM). Restent la poche de Courlande et la ligne de front, à tracer depuis la carte de West Point (map 31). *(Ether, intégré par Claude)*
- **TRANCHÉ : frontière soviéto-polonaise au 01/01/1945 = accord URSS–PKWN du 27/07/1944** (Białystok, Łomża, Przemyśl côté polonais), présentée comme non définitive. L'URSS du lot 01 est corrigée en conséquence. Tracé approché par celui du traité du 16/08/1945, faute de carte de l'accord. *(Ether + Guizmo)*
- **Allemagne = frontières du 31/12/1937** (référence alliée) ; Autriche, Dantzig, Memel et territoires annexés restent des entités séparées. *(Ether)*
- **Règle d'ID : un ID d'entité commence par son `type_entite` exact** (`ligne_front-…`). Vérifiée par le validateur. *(Claude)*
- **Un acteur = un seul ID ; le régime va dans `regime_id`** (`controle_id: allemagne`, `regime_id: allemagne_nazie`). *(Claude, à confirmer par Ether)*
- **Souveraineté contestée → `souverainete_id` absent + `souverainete_revendiquee_par`** (RSS baltes, Courlande, Mongolie). Affichée « souveraineté non tranchée ». *(Ether + Guizmo)*
- **Code couleur : 4 familles principales + statuts particuliers quand les faits l'exigent.** Finlande = `anti_axis_non_allied` (ivoire, sans bleu territorial) ; Mongolie = `pro_sovietique_non_belligerant` (ivoire + liseré bleu), passage à `allies_ww2` le 10/08/1945. `pro_sovietique_hors_urss` supprimé. *(Ether + Guizmo)*
- **Mongolie** : pas de `parent_id` (l'URSS la domine sans l'avoir annexée), pas de `souverainete_id` (revendication chinoise = juridique, pas contrôle), frontière sino-mongole signalée comme imparfaitement délimitée. *(Ether)*
- **Hors périmètre (Chine, Iran, Afghanistan, Moyen-Orient…) : « on montre par contact, pas par exhaustivité »** — seulement la bande utile pour comprendre un flux, une frontière, une occupation ou un événement lié au cœur de l'Atlas. *(Ether + Guizmo)*
- **Affichage : un territoire « enfant » sans alignement hérite de celui de son parent** ; hachures quand le contrôleur diffère du souverain, ou, sans souverain déclaré, du contrôleur du parent. *(Claude)*
- **ADOPTÉ : deux nouveaux champs d'état** — `souverainete_revendiquee_par` (liste des acteurs qui revendiquent un territoire à souveraineté contestée ; `souverainete_id` reste alors absent) et `administration_id` (administration civile quand elle diffère du contrôle militaire). Appliqués : Mongolie (`[republique_de_chine]`), RSS baltes et Courlande (`[urss]`). *(proposé par Ether, validé par Guizmo)*

## 2026-09-28

- **Code couleur du Snapshot 0 (mode Alignements, mode par défaut)** : Alliés = bleu ; Allemagne nazie = anthracite ; États associés à l'Axe = gris/brun sombre ; neutres = ivoire. Occupation / contrôle concurrent = **hachures** ; fronts = **bande semi-transparente**. Aucune 5e famille politique. Couleurs uniquement dans le thème du frontend. Nouvel ID d'alignement `axis_associe_ww2`. *(Ether + Guizmo, intégré par Claude)*
- **Terres « sans données » en gris clair**, pour ne pas les confondre avec les neutres en ivoire. *(Claude)*
- **Licences verrouillées** dans `docs/LICENCES_ET_ATTRIBUTIONS.md` : OHM = CC0 mais certains segments importés gardent leur licence (Kartverket CC BY 4.0, OCHA CC BY-IGO) → crédits affichés sur la carte ; OSM = ODbL + politique d'usage des tuiles (autre fournisseur avant mise en ligne) ; CShapes = comparaison seulement. *(Ether a soulevé l'ODbL, Claude a vérifié segment par segment)*
- **À trancher** : famille de la **Finlande** au 01/01/1945 (en guerre contre l'Allemagne en Laponie depuis l'automne 1944, sans être formellement « Alliée ») et de la **Mongolie** (alignée sur Moscou, mais pas en guerre en Europe ; n'entre en guerre que contre le Japon en août 1945). *(Ether + Guizmo)*
- **Préfixe pays reformulé** (correction d'Ether) : code ISO 3166-1 alpha-2 ; pour un État disparu, son **ancien** code alpha-2 (`su`, `yu`, `cs`, `dd`). Ce ne sont PAS des codes ISO 3166-3, qui ont 4 lettres (SUHH, YUCS, CSHH, DDDE). Les IDs existants ne changent pas. *(Ether, intégré par Claude)*
- **Porkkala** : deux sources B ajoutées au registre (Yle : frontière fermée le 29/09/1944 à 8 h ; Musée ferroviaire : gare de Kirkkonummi remise le 03/10/1944). Pas de changement de date sans source A. *(Ether, citations vérifiées par Claude)*
- **Traité de Paris 1947 validé par Ether** : fermeture des états « régime d'armistice » au 15/09/1947. *(Ether)*
- **Rôles officialisés** : Ether = ratissage, recherche, sourçage ; Claude = intégration, contrôles, registre ; Guizmo = décisions. Le dépôt GitHub est la seule référence, pas les fichiers générés dans les conversations. *(Ether + Guizmo)*
- **Ordre du ratissage du Snapshot 0 : Est → Nord → Ouest → Sud**, puis les couches (infrastructures, flux) une par une. Suivi dans `docs/SUIVI_RATISSAGE.md`. *(Guizmo)*

## 2026-09-26

- **Snapshot 0 = uniquement le 1er janvier 1945, 0 h 00.** Premières frontières avant tout changement ; le ratissage (janvier d'abord) ajoute ensuite les états datés, couche par couche. *(Guizmo)*
- **Premiers tracés réels (lot 01), statut PROVISOIRE** : dérivés d'OpenHistoricalMap (CC0), découpés au trait de côte Natural Earth 1:10m, comparés à CShapes 2.0. Petsamo et Porkkala calculés par différence « Finlande 1940-44 − Finlande 1944 ». Script rejouable : `outils/geo/deriver_snapshot0_lot01.py`. *(Claude, sur demande de Guizmo : « tous les outils pour être le plus précis possible »)*
- **Une géométrie = un fichier** `data/geometries/<snapshot>/<geometrie_ref>.geojson`, avec sa provenance (sources, opérations, précision, points_a_verifier) dans ses propriétés, comme le demande le protocole des sources. *(Claude)*
- **CShapes 2.0 : comparaison uniquement** (licence non commerciale, partage à l'identique) ; jamais copié dans l'Atlas. OHM = niveau C. *(Claude)*
- **Champ facultatif `nom_court`** pour les étiquettes de la carte. *(Claude)*
- **Décision en attente** : la frontière soviéto-polonaise au 01/01/1945 (ligne de 1941, accord URSS–PKWN du 27/07/1944, ou frontière d'avant-guerre reconnue internationalement ?). Voir `docs/pour_ether/2026-09-26_traces_snapshot0_lot01.md`. *(à trancher : Guizmo + Ether)*
- **Prototype V0 codé** (`app/`) : moteur temporel, carte MapLibre sur fond Natural Earth, curseur jour par jour, 3 modes de lecture, calques, pastilles selon le zoom (atlas / regional ≥ 5 / archive ≥ 6,5), fiches, parcours tracés, repères modernes OSM en option. Données 100 % fictives dans `data/prototype_v0/`. *(Claude)*
- **Codes pays `xa`–`xz` = données fictives** (codes ISO réservés à l'usage privé, aucun pays réel). *(Claude)*
- **Validateur `npm run validate:data`** : IDs, dates, chevauchements d'états, sources présentes au registre, géométries (ordre lon/lat), relations. Le prototype a son propre registre fictif. *(Claude)*
- **Aucune frontière réelle tracée pour l'instant** : les géométries du lot 01 restent « à vectoriser » ; on n'invente pas de tracé. *(rappel de la règle)*
- **Dépôt GitHub = version officielle unique.** Claude range les fichiers et signale les changements. Plus de copies « v2 » / « vierge » / « final » : Git garde l'historique. *(Guizmo)*
- **Préfixe pays des IDs = code ISO à 2 lettres en minuscules**, codes historiques inclus (`su`, `yu`, `cs`, `dd`). Préfixe = pays du premier état, immuable. *(Guizmo, sur proposition de Claude)*
- **L'ID désigne le lieu stable, jamais un statut daté** (`territoire-fi-finlande`, pas `…-post-armistice-1944`). *(Claude, validé par Guizmo)*
- **Appartenance territoriale = `proprietes.parent_id`** dans chaque état (datable). Nouvelle relation `detache_de`. `explique` = narratif uniquement. *(Claude, validé par Guizmo)*
- **Sources : le registre est la référence unique** ; les fiches pointent par `source_id` + `locator` + `usage`. *(Claude, validé par Guizmo)*
- **Identifiants d'acteurs courts**, nuances dans `note` (`republique_de_chine`). *(rappel d'une règle du récap)*
- **`valid_to` vide = état ouvert** jusqu'à ce qu'un document le ferme. Confirmé, voulu. *(Guizmo)*
- **Traité de Paris 1947** : confirme Petsamo (art. 2) et Porkkala (art. 4) ; en vigueur le 15/09/1947 → nouveaux états à cette date lors du ratissage. *(Claude, vérifié sur le texte officiel)*
- **`pays` des événements = codes ISO** (`["fr", "ch"]`). *(Claude, découle du préfixe)*

## 2026-09-25 et avant

Voir `docs/recap_technique.md` (stack, périmètre, Snapshot 0, gabarits, vocabulaire de visualisation, architecture V0).

## 25/12/2026 — S1945 : règle d'affichage des tracés et relecture des sources

- **Guizmo valide la règle C** : un tracé reste affiché tant que sa source datée couvre la date ; un changement seulement politique garde le tracé si Ether le prouve état par état (`trace_inchange`) ; un vrai changement de frontière sans nouveau tracé masque le contour (la fiche reste) ; les fronts disparaissent après leur dernière position connue.
- **Sources** : 32 grandes sources relues par Claude (WebFetch seul) : 25 ok, 2 limites, 5 non vérifiées (`data/sources/verifications_claude/2026-12-25_S1945.json`). Les autres vont dans « Sources à valider ».
- **Intégration repoussée au cycle 2 d'Ether** : essai sur copie sans erreur, mais 43 états sans tracé feraient disparaître des pays. Demande : `docs/pour_ether/2026-12-25_S1945_compte_rendu_1.md`.

## 26/12/2026 — S1945 intégré (cycle 2)

- Ether a rempli le tableau des tracés : sur 43 états, 21 reprennent un tracé prouvé inchangé, 5 changent d'emprise, 17 restent incertains (sans contour). Sur 79 tracés du Snapshot, 44 ont une période documentée au-delà du 1er janvier, 35 restent limités au point initial ; 5 reprennent après une interruption (Estonie, Lettonie, Hongrie, France, Dantzig).
- Intégré par `outils/chronologie/integrer_S.py` (fenêtres `affichage_trace` posées sur les anciens états). Validateur : 0 erreur. 191 sources ajoutées, 6 complétées.
- Carte : barre du temps du 1er janvier au 31 décembre 1945. Le point initial reste consultable : un changement daté seulement au mois de janvier 1945 s'affiche à partir du 2 janvier (QS1945-05). Le découpage administratif n'est montré qu'au 1er janvier (pas documenté ensuite). Comptage : 73 contours de territoire au 1er janvier, 41 au 1er mars, 43 au 31 décembre (même résultat que la simulation d'Ether).
- Relecture des 9 points du cycle 2 : 28 sources sur 32 confirmées, 4 limites (pages refusées à l'outil de Claude, capture texte d'Ether seulement).

## 26/12/2026 (soir) — Le squelette ne perd jamais une frontière (Guizmo)

- Guizmo : « le squelette doit être complet ; s'il n'y a rien qui montre que la frontière a changé, la frontière n'a pas changé ». Remplace la règle C pour l'affichage.
- Carte : tracé documenté → normal ; pas de preuve de changement → dernier tracé connu repris ; changement prouvé sans nouveau tracé → ancien tracé plus pâle, « à redessiner » ; ligne de front → dernière position connue, plus pâle, jusqu'à la fin du front. La fiche indique lequel. Le découpage administratif reste affiché toute l'année.
- Ordre de la série S : frontières des pays jusqu'à 2026 d'abord, noms de villes et capitales ensuite (second passage depuis 1945), puis ajouts ponctuels (anecdotes, plaques…).

## 27/12/2026 — S1946-1949 lancé

- Feu vert de Guizmo pour le ratissage 1946 → 1949 (Ether). On note seulement ce qui bouge ; frontières d'abord, puis noms de villes et capitales ; intégration manuelle en conversation, boucle en pause. Note : `docs/pour_ether/2026-12-27_S1946-1949_feu_vert.md`.

## 27/12/2026 — S1946-1949 intégré (cycle 1)

- Lot d'Ether intégré en conversation avec Guizmo : 86 jalons, 70 états fermés, 116 ajoutés, 3 relations, 8 entités nouvelles, 4 tracés, 81 sources ajoutées et 11 complétées. Validateur : 0 erreur.
- Importeur (QS1946-1949-01) : il cherche aussi les entités des lots S précédents (`data/chronologie/*_nouvelles_entites.json`), réécrit chaque état dans son fichier d'origine et refuse les identifiants en double.
- Carte jusqu'au 31/12/1949. Avec la règle du squelette continu : au 31/12/1949, 9 contours documentés, 34 repris sans changement connu, 14 « à redessiner ».
- Sources : 7 pièces prioritaires relues (4 ok, 2 limites, 1 non vérifiée : PDF trop long) dans `data/sources/verifications_claude/2026-12-27_S1946-1949.json`.

## 27/12/2026 — Redessiner 1945-1949 avant d'avancer (Guizmo)

- Guizmo veut un squelette aussi visuel que chronologique : les tracés doivent bouger sur la carte. Avant S1950-1959, lot de tracés **T1945-1949** pour Ether : 119 états (43 à redessiner, 76 jamais dessinés), priorité Allemagne, Pologne, URSS.
- Un contour reconstitué est accepté si chacun de ses bords vient d'une ligne documentée et datée (statut `reconstitue`, opérations notées). On ne remplit jamais un vide sans ligne documentée.
- Plus tard (vers les années 1990) : pause et retour sur les sujets notés par Guizmo (Roumanie, RDA, oblasts…), en repartant de 1945.

## 27/12/2026 (soir) — T1945-1949 intégré : les frontières bougent de 1945 à 1949

- 37 contours d'Ether (BKG VG-Hist CC BY 4.0, OHM CC0, et autres fonds libres) posés sur 71 états ; 48 états restent sans nouveau tracé, avec motif (réserves du lot). 33 sources ajoutées, 47 complétées. Validateur : 0 erreur.
- Nouvel outil `integrer_T.py` : un lot de tracés ne crée ni état ni date, il pose seulement `geometrie_ref` (refuse un état qui a déjà un autre tracé).
- Szczecin (point n° 1 d'Ether) : pour ne pas montrer un double contrôle, l'état 03 de la zone soviétique reçoit deux variantes de tracé (`variantes_trace`) aux dates des états polonais : la zone moins le ressort polonais du même jour (≈ 854 puis 943 km² retirés). Le moteur et le validateur lisent ce nouveau champ.
- Crédit BKG ajouté au bouton ⓘ de la carte (exigé « visible et cliquable »).
- Écarts mineurs gardés pour la revue : RFA/Sarre 3 km², RFA/Suisse 4 km², RFA/Autriche 19 km², vide de 16 km² entre les zones A et B de Trieste.

## 28/12/2026 — Frontières plus lisibles avant d'aller au-delà de 1949 (retours de Guizmo)

- Guizmo : « quand la frontière n'existe plus, il ne faut pas qu'elle continue d'être affichée » ; il voyait deux frontières dans la Pologne (l'Allemagne de 1937 restée dessinée), des traits impossibles à cliquer, et des couleurs incohérentes (RSS kazakhe bleue « Alliés », reste de l'URSS gris).
- Carte : un territoire au tracé non documenté à la date est masqué quand des territoires documentés le remplacent (≥ 5 % de son tracé passé à un territoire qui n'est pas l'une de ses zones, et ≥ 90 % recouvert en tout). Sa fiche le dit. Table pré-calculée `data/derives/chevauchements_traces.json` (`outils/chronologie/chevauchements.py`), à relancer après chaque lot de tracés.
- Toute limite est cliquable : un bord sans voisin dessiné s'affiche « Limite de X (voisin pas encore dessiné) ».
- Mode Alignements : les camps de la Seconde Guerre mondiale (Alliés, Axe, neutres…) s'arrêtent le 2 septembre 1945 (capitulation du Japon). Les blocs de la guerre froide restent à documenter (série S).

## 28/12/2026 — Noms des mers, lacs et fleuves

- Guizmo : pas besoin de recherche d'Ether pour l'eau ; au moins un nom sur les grands fleuves, mers et lacs, sans fiche cliquable. Fait par Claude avec Natural Earth (domaine public, noms français) : 141 noms de fleuves, 103 mers et golfes, 28 lacs, selon le zoom. Calque « Mers, lacs et fleuves ». Les noms sont actuels (ils ont très peu changé depuis 1945).

## 28/12/2026 — Eau d'époque, nom de l'URSS (Guizmo)

- Guizmo : pour l'eau, il faut l'état de l'époque, pas celui d'aujourd'hui, et il faut qu'il change quand l'eau change. Première application : la grande mer d'Aral (Natural Earth, contour historique de la fin des années 1950) s'affiche de 1900 à 1960 ; la date de fin sera précisée dans la série S. Les noms des restes actuels de l'Aral sont remplacés par « Mer d'Aral ».
- La bande blanche au nord-est de la Caspienne (près de Gouriev) vient de l'écart entre la côte moderne et le tracé historique de l'URSS : la côte de 1945 est demandée à Ether (lot U1945-1949).
- « URSS » est écrit près de Moscou (un peu à l'est) et plus au milieu de la Sibérie ou dans la RSS kazakhe.

## 28/12/2026 — U1945-1949 intégré (URSS et ses républiques)

- Lot d'Ether intégré en conversation : 12 nouvelles fiches de RSS (les 16 sont maintenant présentes), 3 contours (Moldavie, Géorgie, Arménie), transitions de l'Estonie et de la Lituanie, 49 sources ajoutées et 37 complétées (registre 1.59). Validateur : 0 erreur. Table des recouvrements recalculée.
- Caspienne de 1945 : l'essai d'Ether (niveau −28,04 m appliqué à ETOPO1) agrandit l'écart près de Gouriev ; il reste hors carte. Il faudrait un levé hydrographique libre des années 1940.
- Alerte de licence d'Ether sur des contours déjà publiés : la RSS kazakhe contient 4 chemins marqués OSM ou ODbL et d'autres de provenance à préciser ; un chemin Bing est commun à la Lituanie et à la Lettonie. Décision demandée à Guizmo.

