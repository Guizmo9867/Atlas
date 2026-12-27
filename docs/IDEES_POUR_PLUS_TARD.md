# Idées pour plus tard (Atlas « premium »)

Idées de Guizmo, gardées ici pour ne pas les perdre. Elles ne sont **pas** au programme du prototype. Beaucoup demandent un vrai travail de recherche : elles deviennent réalistes quand le projet est financé.

Principe (Guizmo, 30/09/2026) : l'Atlas ne doit pas se résumer à « une IA a fait des recherches et voilà les flux ». Il faut une vraie recherche, des choix sur ce qu'on montre et ce qu'on ne montre pas, et une vision du produit, celle de Guizmo.

## 1. Fonds de carte

Le **fond de carte** est l'image du dessous, sur laquelle tout le reste est posé (comme « Plan / Satellite / Relief » dans Google Maps). Le bouton existe déjà en bas à gauche de l'Atlas. Seul « Plan » marche pour l'instant.

| Fond | Années | État | Piste |
|---|---|---|---|
| Plan | toutes | fait | Natural Earth (domaine public) |
| Relief | toutes | à brancher | relief ombré de Natural Earth (domaine public) |
| Vue naturelle | toutes | à brancher | couleurs du terrain de Natural Earth (domaine public) |
| Satellite historique | à partir de 1960 environ | plus tard, gros chantier | 1960-1972 : satellites CORONA (noir et blanc, par endroits, publics depuis 1995) ; à partir de 1972 : Landsat (libre de droits) |
| Aérien historique | années 1940 et après | plus tard, par endroits | photos de reconnaissance alliées et allemandes, prises à des dates différentes et rarement prêtes à l'emploi : à géoréférencer secteur par secteur ; droits d'utilisation à vérifier archive par archive |
| Carte d'époque | toutes | plus tard | une carte scannée de l'époque, calée et superposée |
| Vue reconstituée | 1945 et après | projet, si financement | partir de la vue naturelle, puis recréer ce qui a changé (taille des villes, barrages et lacs artificiels construits après 1945, mer d'Aral encore pleine…). Toujours l'appeler « reconstituée », jamais « satellite ». |

**Règle « pas de mensonge visuel »** (Ether) : aérien et satellite historiques ne s'affichent que là où une image existe pour la date et la zone (ex. Strasbourg couvert, Sibérie non). Ailleurs, l'Atlas garde automatiquement Plan ou Relief. Il faudra donc noter, pour chaque image, sa date et la zone qu'elle couvre.

## 2. Les flux en « veines »

- Des flux dessinés comme un **liquide** qui coule dans des veines, sur les réseaux concernés.
- Inspiration : l'état de la circulation de Google Maps (vert = fluide, orange = léger ralentissement, rouge = bouchon), mais en version Atlas.
- Un code couleur par type de flux, à fixer. Premières idées de Guizmo : bleu = maritime, rouge = ferroviaire, jaune = routier, vert ou noir pour les flux migratoires et militaires.
- Les veines n'apparaissent que selon la couche, les calques et les filtres choisis (principe « maximum d'informations, minimum de visibilité »).

## 3. Interface (déjà notées dans SUIVI_RATISSAGE.md)

- Fiches courtes : un clic, quelques lignes et le lien vers la source.
- On zoome et on comprend l'essentiel ; on clique pour le détail.

## 4. Claude fait les commits : RÉGLÉ le 01/10/2026

Guizmo a choisi la piste complète : Claude enregistre (commit) et envoie (push) lui-même, par petites étapes.
- Clé GitHub « Claude Atlas » : limitée au seul dépôt Atlas, droit « Contents : Read and write », expire au bout de 90 jours (à renouveler vers fin décembre 2026). Guizmo peut l'annuler à tout moment sur GitHub (Settings > Developer settings > Personal access tokens).
- La clé est rangée dans le dossier caché `.git` du dépôt, que Git n'envoie jamais. La configuration partagée avec GitHub Desktop n'est pas modifiée.
- Les commits de Claude apparaissent sous le nom « Claude (pour Guizmo) ». Revenir en arrière reste possible à tout moment (historique Git).
- Avant chaque commit, Claude lance le validateur ; il ne commite jamais un fichier de clé ou un fichier hors du dépôt.

## 5. Sources : recherche et validation (01/10/2026)

- **Recherche par mot-clé dans les sources** (une fois l'Atlas financé), pour ceux qui veulent approfondir. Pas le but premier : l'Atlas reste visuel. *(Guizmo)*
- **Validation par la communauté** : la page « Sources à valider » est privée pour l'instant ; plus tard, l'ouvrir à des contributeurs, avec des limites (droits « contributeur », trace de qui valide quoi, relecture avant report au registre). *(Guizmo)*

## 6. Feature « régime routier » (01/10/2026) — à étudier vers la fin du Snapshot 0

Note complète d'Ether : `docs/idees/2026-10-01_feature_regime_routier_ether.md`. Idée : le filtre Route montre aussi *comment* on circule à une date (plaques, permis, règles, signalisation, contrôles), avec une pastille « régime routier » par territoire dont le détail suit le zoom (pays → région → local). *(Guizmo + Ether)*

Avis de Claude (01/10/2026) :
- Compatible avec l'architecture : état (ce qui s'applique) / événement (le changement), comme pour les frontières et les villes ; le détail selon le zoom réutilise le placement des étiquettes.
- Commencer petit : au Snapshot 0, le **côté de conduite** (gauche/droite) par territoire — visuel, lié aux flux, bien documenté (Tchécoslovaquie 1939, Hongrie 1941, Suède 1967…). Plaques et permis ensuite, au niveau national.
- Ancrer la pastille au « cœur » du territoire (point déjà calculé pour son nom), pas à la capitale, pour ne pas suggérer une règle propre à la capitale.
- Zones de plaques (ex. Allemagne) = de vrais contours à construire : bien plus tard.
- Photos de plaques : Wikimedia Commons (licences libres), chargées seulement à l'ouverture de la fiche.

## 7. Sources dans la langue du lecteur (04/10/2026) — plus tard, après le Snapshot 0

Idée de Guizmo : le lecteur choisit sa langue, et les passages cités des sources s'affichent traduits dans cette langue (traduction automatique, avec l'original toujours visible à côté). Pour le Snapshot 0, on ne traduit rien : les citations restent dans la langue de la source (journal, 04/10/2026).

Mise à jour du 04/10/2026 : en attendant, chaque source aura à l'audit final une fiche de lecture en français (ce qu'elle dit, où le lire, facilitateur de traduction selon le type : page web, PDF, image) — voir le journal du 04/10/2026.

## 8. Vue 3D, globe et « rideaux » de frontière (21/12/2026)

- **Globe et relief** : l'outil de carte sait afficher un globe et le relief. Le relief a peu changé depuis 1945 : acceptable. **Pas d'images satellite** (elles montrent 2026 : villes, routes, barrages ; contraire à la règle « pas de donnée de 1945, pas de donnée »). *(Guizmo + Claude)*
- **Eau de l'époque** : avec des sources datées, montrer la mer d'Aral pleine, le Zuiderzee avant les polders, l'absence des grands réservoirs soviétiques d'après 1945. *(Claude)*
- **Rideaux lumineux** (idée de Guizmo, inspirée des portes de passage des jeux de course) : un voile translucide et lumineux qui monte du sol le long d'une frontière. Vu d'en haut, c'est un trait lumineux ; en inclinant la vue, c'est un mur de lumière. Réservé aux **frontières d'État et aux fronts** (sinon trop chargé). À essayer en maquette ; attention au poids pour les PC modestes. *(Guizmo)*

## 9. Retours du 26/12/2026 : rendre l'Atlas compréhensible pour tout le monde (idées de Guizmo, rien de lancé)

Premier avis extérieur (Marianne) : « c'est très pour les pros, on a du mal à comprendre ». Guizmo veut prendre le temps d'y réfléchir point par point avant de lancer quoi que ce soit.

**Fiche d'un pays ou d'une ville (au clic)**
- D'abord un **résumé simple à la date** (« L'Allemagne au 28 mai 1945, c'était… »), pédagogique.
- L'historique des états, le tracé et les sources passent **en option** (un bouton qui ouvre une fenêtre ou un onglet). Une source peut être montrée, pas toutes.
- Pouvoir cliquer sur une **région ou un district** (pas seulement sur le point de la ville), avec un côté plus ludique.

**Barre du temps**
- Défilement fluide, « comme un panorama », à vitesse réelle.
- La molette va trop vite avec une souris sensible : à régler.
- Le site rame quand on change de date : à optimiser.
- **Plage réglable** : choisir une période (par exemple 2001 → 2004) et la barre ne couvre plus que celle-ci.

**Filtres et couches (le menu du bas, à simplifier)**
- Catégories d'événements :
  - militaires, quand ils touchent des flux (troupes, ponts, zones de transit ; exemple : l'Ukraine depuis 2022) ;
  - politiques, quand ils font bouger des frontières ;
  - humains (réfugiés, déportations, migrations) ;
  - micro-histoires ;
  - plaques d'immatriculation ;
  - réglementaires (sécurité…).
- Comparer un même filtre entre deux dates (par exemple, transport routier seul, de 2001 à 2004).
- Ponts, routes, autoroutes : beaucoup de choses à montrer, à expliquer simplement.

**Fond de carte « vulgarisation »**
- Une **vue satellite reconstituée** de l'époque, aussi proche du réel que possible.
- Toujours écrire clairement que ce n'est pas une donnée, mais une reconstitution (même esprit que la vulgarisation scientifique). Voir aussi le §8 (globe 3D, relief).

**Modèle économique (à réfléchir, rien de décidé)**
- Une partie gratuite et grand public.
- Une partie payante pour la recherche (historiens, géopolitique).
- Des offres pour l'enseignement, en France notamment.
- But de Guizmo : que l'Atlas rapporte un peu d'argent, à terme. Le dossier de financement d'Ether est dans `04_financement/`.

**Ajouts du 28/12/2026 (questions de Guizmo)**
- **Eau de l'époque** : la mer d'Aral du fond de carte est celle d'aujourd'hui, presque asséchée. En 1945, c'était l'un des plus grands lacs du monde, et elle ne s'assèche qu'à partir des années 1960. Il faut un contour historique libre (même chose pour le niveau de la Caspienne). Le petit morceau blanc au nord-est de la Caspienne, près de Gouriev, est un décalage entre la côte moderne et le tracé historique de l'URSS : ce n'est pas un pays.
- **Nom des très grands pays** : écrire « URSS » près de Moscou plutôt qu'au centre de la Sibérie ? Pour le bac à sable visuel : nom près de la capitale pour les pays immenses (URSS, Chine…).

