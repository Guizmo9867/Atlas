# Lancement de la série S — le squelette chronologique (frontières et noms de villes, 1945 → aujourd'hui)

*Fiche rédigée par Claude le 21/12/2026, à la demande de Guizmo, pour Ether. **Statut : prête, pas encore lancée.** Guizmo la lance lui-même en la transmettant à Ether ; Claude relance alors sa boucle. Cadre : `00_METHODE_ATLAS_v2.md` (v2.1).*

## 0. L'idée, en deux phrases

Plutôt que de creuser 1945 très en profondeur avant d'avoir une autre date, on monte d'abord **le squelette de toute la période** : les frontières et les noms des villes, de 1945 à aujourd'hui, pour que la barre du temps fonctionne de bout en bout. On remplit ensuite, couche par couche, avec ce qu'on apprend en chemin.

## 1. Ce qui change dans l'ordre du projet

- **Subdivisions (2.x)** : en pause après le groupe 4 (Reich `2.DE`, Autriche `2.AT`, ouvert le 26/10/2026). Les groupes 5 à 7 attendront. Rien n'est perdu.
- **Campagnes 3.x** (réseaux de 1945) : reportées après le squelette.
- **Série S** : devient la priorité. Les identifiants `R…`, `M…`, `T…`, `A…` de la méthode restent réservés aux campagnes détaillées de la chronologie, plus tard.

## 2. Ce qu'on cherche

Pour toute la zone de l'Atlas (les zones de la méthode, §6), du **01/01/1945 à aujourd'hui** :

1. **Chaque changement de territoire, avec sa vraie date** : naissance ou disparition d'un État, frontière déplacée, annexion, partage, zone d'occupation créée ou supprimée, changement de **souveraineté** ou de **contrôle** réel. Chaque changement = un **nouvel état daté** du territoire (`valid_from` = jour du changement ; `valid_to` de l'état précédent = ce même jour).
2. **Les noms des villes déjà dans l'Atlas** : chaque changement de nom, daté (Königsberg → Kaliningrad, 04/07/1946 ; Stalingrad → Volgograd, 1961 ; Leningrad → Saint-Pétersbourg, 1991…), et les changements de **capitale** (nationale, régionale, territoire).
3. **Les nouveaux États et leurs capitales** quand une capitale n'existe pas encore comme fiche ville (elle est alors créée, au format des villes 1.x).

**Pas dans cette série** : les subdivisions, les routes et réseaux, les événements (sauf comme preuve d'un changement), les villes nouvelles qui ne sont pas des capitales (notées pour plus tard).

## 3. Les règles

- **Les dates restent exactes.** Le 1er janvier de chaque année sert seulement de **point de contrôle** : à la fin de chaque lot, une table « état au 1er janvier » pour chaque année de la période (qui tient quoi, quelle capitale), pour vérifier qu'aucune année n'a été sautée.
- **Pas de donnée, pas de tracé** (règle de Guizmo du 25/10/2026) : un tracé doit montrer l'état à la date. Jamais une carte d'une autre date retouchée par nous. Un changement prouvé sans tracé disponible est quand même livré (fiche sans géométrie) et part en réserve.
- **Sources de tracés** : OpenHistoricalMap (CC0, frontières datées par `start_date`/`end_date`, déjà utilisé), Natural Earth (domaine public) pour l'état actuel, et les licences acceptées de la fiche 2.x. **Jamais d'OpenStreetMap ni d'ODbL.** CShapes 2.0 (non commercial) : comparaison seulement, jamais copié.
- **Souveraineté et contrôle restent séparés** (comme au Snapshot 0) : l'Allemagne occupée, Berlin, Trieste, Chypre du Nord, la Transnistrie, etc.
- **Liste des jalons majeurs** faite d'avance pour chaque période (méthode, §4) : ils sont toujours traités, même dans une période qui paraît calme.
- Réserves gardées par lot pour la revue avec Guizmo ; au plus **3 cycles** par lot ; on n'applique jamais un point incertain.

## 4. Le découpage en lots (par périodes, toute la zone à chaque fois)

| Lot | Période | Pourquoi ce découpage |
|---|---|---|
| **S1945** (pilote, mode manuel) | 01/01/1945 → 01/01/1946 | Fin de la guerre, zones d'occupation, frontières de Potsdam, Pologne déplacée, Ruthénie subcarpatique, Königsberg : l'année la plus chargée, idéale pour tester |
| S1946-1949 | 1946 → 1949 | Traités de Paris (1947), Trieste, les deux Allemagnes (1949) |
| S1950-1959 | 1950 → 1959 | Sarre (1957), Crimée (1954), Autriche (1955) |
| S1960-1989 | 1960 → 1989 | Période plutôt stable en Europe (Chypre 1960 et 1974…) : un seul lot, avec la liste des jalons |
| S1990-1992 | 1990 → 1992 | Réunification allemande, fin de l'URSS, Yougoslavie : au besoin découpé en parties (`S1990-1992-URSS`…) |
| S1993-2026 | 1993 → aujourd'hui | Tchécoslovaquie (1993), Monténégro (2006), Kosovo (2008), Crimée (2014)… |

Ether peut proposer un autre découpage si une période s'avère trop lourde, avec ses raisons.

## 5. Questions de départ (pilote S1945)

- **QS-01 — les fronts de 1945.** Au 01/01/1945, la carte a 4 lignes de front. Elles bougent tous les jours jusqu'au 8 mai, et suivre ça demanderait le passage au mois (qui demande un feu vert à part). Proposition de Claude : livrer seulement **la fin de chaque front** (capitulations, avec leur date) et, si une source datée existe, **quelques lignes intermédiaires** (une par mois au plus). Entre deux tracés, l'interface montrera la ligne comme « non suivie ». À valider ou à corriger par Ether avec ses sources.
- **QS-02** : la liste des territoires de 1945 qui changent dans l'année, avec leurs dates (proposition d'Ether, avant les fiches).
- **QS-03** : les sources de tracés par période (OHM couvre-t-il bien chaque changement ? où sont les trous ?).

## 6. Le livrable (comme les lots précédents)

Dans `01_lots/S<période>/` : les fiches (nouveaux états des territoires existants, nouveaux territoires, changements de nom des villes), les tracés et leur licence, le delta de sources, la table « état au 1er janvier », la liste des jalons et ce qui a été fait de chacun, les réserves, le temps de travail réel, `STATUT.json`, puis `PRET_ether.md` en dernier.

## 7. Ce que fait Claude

- **Pilote S1945 en mode manuel** : intégré en conversation avec Guizmo, comme 2.FR. Les lots suivants passent par la boucle automatique, une fois l'outil d'intégration écrit et testé sur le pilote.
- **La carte** : la barre du temps ne couvre aujourd'hui que janvier 1945. Claude l'étend à toute la période (avec une vue par années, puis par mois en zoomant), et ajoute l'affichage « front non suivi ». Ces changements de l'interface sont couverts par le lancement de Guizmo.
- Validateur, sources, comptes rendus, tableau de bord : comme d'habitude.

**Mise à jour du 25/12/2026** (note d'Ether et réponse de Claude `docs/pour_ether/2026-12-25_serie_S_reponse.md`) : la boucle de Claude **reste en pause pendant le pilote S1945** ; les lots S sont manuels par défaut (`outils/projet/lots_prets.py`) ; format des fichiers et des transitions au §5 de la réponse.

## 8. Pour lancer (Guizmo)

1. Transmettre cette fiche à Ether (copie dans le dossier d'échange : `00_LANCEMENT_S.md`).
2. Dire à Claude « on lance la série S » : il relance sa boucle (en pause depuis le 27/10/2026) et note le feu vert au journal.
