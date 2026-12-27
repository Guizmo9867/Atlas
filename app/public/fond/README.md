# Fond de carte physique

Données **Natural Earth 1:10m** (domaine public, https://www.naturalearthdata.com), sans frontières politiques ni noms modernes :
terres (+ petites îles), lacs, fleuves. Découpées sur l'emprise Eurasie (-30°/15°N → 180°/85°N), coordonnées arrondies à 4 décimales (~10 m).

C'est **le même trait de côte** que celui utilisé pour découper les territoires historiques (`outils/geo/`) : fond et territoires se superposent exactement.
Lacs et fleuves sont dessinés **au-dessus** des territoires.

`noms_eaux.geojson` (28/12/2026) : noms français des mers, grands lacs et grands fleuves (Natural Earth 1:10m, couches rivers_lake_centerlines, lakes, geography_marine_polys ; domaine public), un point par nom (deux pour les fleuves de plus de 1 500 km) avec angle et zoom d'apparition. Généré par `outils/geo/noms_eaux.py`. Calque « Mers, lacs et fleuves ».

`eaux_historiques.geojson` (28/12/2026) : eau d'époque, affichée seulement entre ses dates `du` et `au` (fin exclusive). Aujourd'hui : la **grande mer d'Aral** (Natural Earth `ne_10m_lakes_historic`, « Historic Aral Sea », contour de la fin des années 1950, domaine public), de 1900 à 1960. La date de fin sera précisée quand la série S arrivera aux années 1960.
