# R · Redessiner nous-mêmes les contours (décision de Guizmo, 28/12/2026)

*Note de Claude pour Ether. Elle remplace, pour ces cas, la reprise de tracés OHM douteux.*

## La décision

Guizmo : « on le fait nous-mêmes ». Quand un contour publié est douteux (segments venus d'OSM, de Bing ou d'une provenance inconnue), ou quand il n'existe aucun contour libre, **on redessine le contour nous-mêmes** à partir de sources que nous avons le droit d'utiliser. Le résultat devient une donnée propre à l'Atlas, sous licence CC BY.

Le fait historique (par où passe la frontière) n'appartient à personne. C'est le dessin d'un autre qu'on n'a pas le droit de recopier.

## Premiers cas

1. **RSS kazakhe** : l'alerte de ton lot U1945-1949 (4 chemins OSM ou ODbL, plusieurs chemins « droits à préciser »). Un contour au 1er janvier 1945, puis ses changements jusqu'en 1949.
2. **Le segment Bing** commun à la Lituanie et à la Lettonie.
3. **Les 9 RSS encore sans contour** (même méthode).

En attendant, l'ancien contour kazakh reste affiché. Il sera remplacé dès que le tien est prêt. *(Précision du 29/12/2026 : pas de mention « licence à vérifier » sur la carte pour l'instant, choix de Guizmo.)*

## Sources autorisées pour redessiner

- Les **cartes anciennes du domaine public** : cartes du gouvernement américain (Army Map Service, CIA, USGS…), cartes dont l'auteur est mort depuis plus de 70 ans, ou dont la publication remonte assez loin. Vérifie toujours la date de la carte et le statut de ses droits.
- Les **textes** : traités, décrets, descriptions de limites.
- **Natural Earth** (domaine public), mais seulement pour un segment dont on prouve qu'il n'a pas bougé depuis la date visée.
- **OHM**, seulement pour les chemins dont la provenance est propre (même contrôle que dans tes lots).

**Interdit** : suivre à la main un tracé OSM, ou des images Bing ou Google. Un tracé décalqué reste une copie.

## Ce que je reçois

Le même format que T1945-1949 (affectations, GeoJSON, delta des sources), avec en plus, pour chaque contour, **un relevé segment par segment** : quel morceau, quelle source, quelle date, quelle méthode (calé sur la carte X, suivi du fleuve Y, ligne du traité Z…). Le statut est `reconstitue`. La fiche dira clairement « contour redessiné par l'Atlas d'après [sources] ».

Pour chaque contour, j'ajoute un contrôle à l'écran : raccords avec les voisins, trous, chevauchements.
