# Le nouveau ratissage : une fiche par pays et par année

*Écrit le 29/12/2026 pour toute conversation Claude qui travaille sur l'Atlas (en premier : « carte 1945-1949 »), et pour Ether. Décisions de Guizmo. À lire avant d'intégrer quoi que ce soit de nouveau.*

## 1. Ce qui change

| Avant | Maintenant |
|---|---|
| On prenait un sujet (frontières, villes, départements) et on faisait le tour de l'Eurasie. | On prend **un pays et une année**, et on remplit **tous les sujets** de cette fiche. |
| Pour ajouter un sujet, il fallait refaire tout le tour. | Une fiche finie l'est vraiment : on passe à l'année suivante ou au pays suivant. |
| Lots 1.x (villes), 2.x (départements), S, T, U, R (frontières). | Fiches « France 1945 », « France 1946 »… |

**Rien de l'ancien travail n'est perdu.** Les frontières, villes et départements déjà intégrés restent, et servent de point de départ à chaque fiche.

## 2. Ce qu'il y a dans une fiche

- **38 points**, rangés dans 7 sujets : pays, chemins, passages, flux, règles, sécurité, vie sur la route.
- La liste exacte est dans le **tableau de suivi** : https://claude.ai/artifact/Cy6tV92U334xTvQCTqFpEm (privé, compte de Guizmo). Un clic sur une case ouvre la fiche ; un bouton copie la demande pour Ether.
- Le fluvial et l'aérien sont prévus pour plus tard : ni comptés, ni demandés.
- **3 582 fiches** en tout, de 1945 à 2026, en comptant seulement les années où chaque pays existe.

## 3. Les règles

1. **La première fiche d'un pays** donne tout ce qui est en place. **Les suivantes** donnent seulement ce qui change dans l'année. Les chiffres annuels, eux, sont cherchés chaque année.
2. **« Fait » veut dire année entière**, du 1er janvier au 31 décembre. Un point connu seulement au 1er janvier est « commencé ».
3. **Pas de chiffre, pas d'affichage.** On n'estime pas, on n'invente pas.
4. **Chercher sans trouver est un résultat** : on écrit « introuvable » et où on a cherché.
5. Chaque fait a sa date, son lieu, sa source, et l'identifiant Atlas quand il existe.
6. **Villes** : seulement celles liées à un flux (port, frontière, nœud, grande ville de commerce ou d'industrie).
7. **Plaques** : un exemple inventé, ce que veut dire chaque partie, les plaques particulières. Aucun numéro complet d'un véhicule privé.
8. **URSS** : par république, en gardant le lien avec l'État fédéral. Les règles communes sont écrites une seule fois, dans la fiche URSS.
9. Les observations de route de Guizmo restent privées : jamais dans le dépôt.

**Statuts** : à faire, commencé, fait avec réserves, fait (année entière), introuvable, n'existait pas.

## 4. Comment on procède

1. **Guizmo** copie la demande depuis le tableau et la donne à Ether.
2. **Ether** cherche, puis dépose tout dans un seul dossier de `01_lots/`. Son fichier `PRET_ether.md`, écrit en dernier, veut dire « c'est fini ».
3. **Claude** relit les sources, compare avec ce qui est déjà dans l'Atlas et signale les contradictions.
4. **Claude** intègre ce qui est sûr. Le reste part dans les réserves.
5. **Claude** met le tableau et le journal à jour.
6. **Guizmo** regarde et dit quelle fiche vient ensuite.

**Une seule conversation intègre à la fois.** Avant de commencer : `git status` propre, et `00_claude_en_cours.json` du dossier d'échange à `"en_cours": false`. On le passe à `true` pendant le travail, puis à `false` à la fin.

## 5. Où vont les données

| Ce que contient la fiche | Où ça va |
|---|---|
| Une frontière, un territoire, une ville qui change | Dans les fichiers déjà en place, comme avant (état daté). Outils de `outils/chronologie/`. |
| Un drapeau | `data/drapeaux/drapeaux.json` (en place depuis le 29/12/2026). |
| Plaques, règles, ports, accidents, flux, prix… | Nouveau rangement, **à décider avec France 1945**. Proposition de Claude : `data/fiches/<pays>/<année>.json`. |

Le nouveau rangement sera fixé sur un seul exemple, France 1945, avant d'être utilisé ailleurs. **Ne pas inventer un autre format de son côté.**

## 6. Où on en est (29/12/2026)

- **France 1945** : Ether a livré trois points d'essai (ports, plaques, prix du fret), dans `01_lots/TEST_FICHE_FRANCE_1945/`. Guizmo lui a demandé les 38 points : **travail en cours, ne pas y toucher** avant `PRET_ether.md` ou le signal de Guizmo.
- L'intégration de France 1945 est prévue dans la conversation **« bac à sable visuel »**.
- **La boucle automatique reste arrêtée.** On ne la relance que sur décision de Guizmo, après les premières fiches faites à la main.
- Le site s'arrête au 31/12/1949. La suite des frontières (lot S1950-1959) attend une décision de Guizmo : lot à part, ou fiche par fiche.

## 7. Ce qui ne change pas

Le validateur sans erreur avant tout envoi, aucun secret, aucune donnée OSM/ODbL, rien de supprimé, les fichiers d'Ether jamais modifiés, l'interface seulement sur décision de Guizmo, et les explications à Guizmo en français simple.
