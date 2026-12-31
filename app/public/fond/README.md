# Fond de carte physique

Données **Natural Earth 1:10m** (domaine public, https://www.naturalearthdata.com), sans frontières politiques ni noms modernes :
terres (+ petites îles), lacs, fleuves. Découpées sur l'emprise Eurasie (-30°/15°N → 180°/85°N), coordonnées arrondies à 4 décimales (~10 m).

C'est **le même trait de côte** que celui utilisé pour découper les territoires historiques (`outils/geo/`) : fond et territoires se superposent exactement.
Lacs et fleuves sont dessinés **au-dessus** des territoires.

`noms_eaux.geojson` (28/12/2026) : noms français des mers, grands lacs et grands fleuves (Natural Earth 1:10m, couches rivers_lake_centerlines, lakes, geography_marine_polys ; domaine public), un point par nom (deux pour les fleuves de plus de 1 500 km) avec angle et zoom d'apparition. Généré par `outils/geo/noms_eaux.py`. Calque « Mers, lacs et fleuves ».

`eaux_historiques.geojson` (28/12/2026) : eau d'époque, affichée seulement entre ses dates `du` et `au` (fin exclusive). Aujourd'hui : la **grande mer d'Aral** (Natural Earth `ne_10m_lakes_historic`, « Historic Aral Sea », contour de la fin des années 1950, domaine public), de 1900 à 1960. La date de fin sera précisée quand la série S arrivera aux années 1960.

`naturel/` et `mer_10m.geojson` (31/12/2026) : fond « Vue naturelle ». Image Natural Earth II 1:10m, relief et végétation (`NE2_HR_LC_SR`, domaine public), couleurs assourdies, en tuiles (zoom 0 à 5). La mer est redessinée par-dessus avec le même trait de côte. Généré par `outils/fond/vue_naturelle.py` et `outils/fond/mer.py`.

`satellite/` (31/12/2026) : fond « Satellite simulé ». Winkler, Fuchs, Rounsevell, Herold (2020), HILDA+ Global Land Use Change between 1960 and 2019, PANGAEA, https://doi.org/10.1594/PANGAEA.921846, CC BY 4.0 (état 1960, modifié : couleurs, grain et parcelles inventés), sur le relief Natural Earth II (domaine public). Généré par `outils/fond/satellite_simule.py`.
