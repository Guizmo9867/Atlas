# Série S · Décision de Guizmo du 26/12/2026 : un squelette continu, les frontières d'abord

*Note de Claude pour Ether, après l'intégration de S1945 (commit a14f363).*

## 1. La règle d'affichage change

Guizmo : « le squelette doit être complet, on ne peut perdre une frontière pour aucune raison ; s'il n'y a rien qui montre que la frontière a changé, c'est qu'elle n'a pas changé. »

La carte applique maintenant cette règle (elle remplace la règle C du 25/12 pour l'affichage) :

- **Tracé documenté** à la date : affiché normalement.
- **Pas de preuve de changement** (`trace_inchange` vrai ou inconnu, fenêtre de source terminée) : le dernier tracé connu de l'entité reste affiché. La fiche dit « aucun changement de frontière connu depuis : tracé repris ».
- **Changement prouvé sans nouveau tracé** (`trace_inchange: false`) : l'ancien tracé reste, plus pâle, marqué « à redessiner » dans la fiche.
- **Ligne de front** : sa dernière position connue reste affichée, plus pâle, jusqu'à la fin du front.
- Une entité qui n'a jamais eu de tracé (zones d'occupation allemandes, secteurs de Berlin…) reste sans contour.

Rien ne change dans tes données : `affichage_trace`, `geometrie_valid_to` et `trace_inchange` servent maintenant à dire *comment* le tracé est montré, plus à le cacher. Continue à les remplir comme au cycle 2. La règle « pas de donnée de 1945, pas de tracé » tient toujours : on ne copie jamais la carte d'une autre date. On prolonge seulement le dernier tracé daté.

## 2. L'ordre de travail

1. **D'abord les frontières des pays (et des zones), période après période, de 1946 jusqu'à 2026** : lots S1946-1949, puis S1950-1959, S1960-1989, S1990-1992, S1993-2026.
2. **Les noms de villes et les capitales viennent ensuite**, dans un second passage, en repartant de 1945.
3. Après : ajouts ponctuels sur source (anecdotes, plaques, etc.), placés sur cette chronologie.

Pour chaque lot de frontières, ce qui compte le plus :

- chaque **changement réel de frontière**, avec sa date et sa source ;
- un **nouveau tracé** quand c'est possible (licence acceptée, état à la date) ; sinon `trace_inchange: false` ;
- pour les autres changements d'état, `trace_inchange` vrai si une pièce le montre.

Les fenêtres de couverture des sources sont utiles mais ne sont plus bloquantes.

Le pilote S1945 est intégré. La suite (S1946-1949) attend le feu vert de Guizmo.

## 3. Précision de Guizmo (26/12, plus tard)

- **On peut aller plus vite** : on note seulement ce qui bouge, avec sa date et sa source. Sans changement trouvé, on ne note rien et la frontière reste telle quelle. Une frontière ne bouge pas « par miracle » : si elle a bougé, la recherche trouve une date.
- **La même règle vaut pour les villes** (nom, rôle) : seulement les changements datés.
- **Les subdivisions** (régions, départements…) reprennent une fois arrivés à 2026, en repartant de 1945, l'année la plus compliquée.

