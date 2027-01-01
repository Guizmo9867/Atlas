# Atlas — Licences et attributions

Ce qu'on a le droit de faire avec chaque source de données ou chaque outil, et comment le créditer. À mettre à jour dès qu'une nouvelle source de **géométrie** ou de **fond de carte** entre dans le dépôt. Les sources historiques (documents, livres, archives) sont dans le registre des sources.

## Données utilisées dans l'Atlas

*La carte renvoie à cette page (« tous les crédits »). Pour les tracés des subdivisions (phase 2.x), chaque nouvelle source sous CC BY ou licence ouverte y est ajoutée par Claude à l'intégration (`docs/BOUCLE_AUTOMATIQUE.md`, §3 ter).*

| Source | Licence | Ce qu'on en fait | Obligation |
|---|---|---|---|
| **OpenHistoricalMap (OHM)** | CC0 (domaine public), sauf certains objets sous leur licence d'origine | tracés provisoires du Snapshot 0 (`data/geometries/`) | Crédit **demandé mais pas obligatoire** pour la partie CC0. Formule proposée par OHM : « Map data courtesy of the OpenHistoricalMap project, in the public domain unless otherwise noted. » |
| ↳ segments **Kartverket** (limites communales norvégiennes), importés dans OHM | CC BY 4.0 | frontière Finlande–Norvège et URSS–Norvège (Petsamo) | **Crédit obligatoire** : « Kartverket (Norwegian Mapping Authority), CC BY 4.0 » |
| ↳ segments **OCHA / HDX** (limites administratives du Kazakhstan), importés dans OHM | CC BY-IGO | frontières de la RSS kazakhe | **Crédit obligatoire** : « OCHA / Humanitarian Data Exchange, CC BY-IGO » |
| ↳ segments **GURS** (Administration géodésique de Slovénie, e-prostor), importés dans OHM | CC BY 4.0 | frontière sud de l'Autriche (lot 02) ; contours de l'Autriche et de ses zones d'occupation en 1945 (lot S1945, `data/geometries/chronologie/`) | **Crédit obligatoire** : « GURS / e-prostor (Slovénie), CC BY 4.0 » |
| **BKG** (Bundesamt für Kartographie und Geodäsie), VG-Hist (districts historiques à partir de 1945) | CC BY 4.0 | zones d'occupation, Bizone, Trizone, RFA, RDA, Berlin, Sarre 1946-1947 (lot T1945-1949, `data/geometries/chronologie/`), sélections par date, fusions et raccords par Ether puis Claude | **Crédit obligatoire, visible et cliquable** : « © BKG (2026) CC BY 4.0, Datenquellen: https://sgx.geodatenzentrum.de/web_public/gdz/datenquellen/datenquellen_vg-hist.pdf » + « Bearbeitung durch Atlas Eurasie » (ajouté au bouton ⓘ de la carte) |
| Autres crédits du lot T1945-1949 | selon l'objet | ČÚZK, GUGiK, Istat, ACT, Département d'État américain, CIA, USGS, « Datenquelle: Land Tirol - data.tirol.gv.at » | crédit gardé dans les propriétés de chaque tracé (`attribution`) |
| ↳ segments **HDX** (frontière Pologne–Ukraine, jeu ukrainien d'origine), importés dans OHM | CC BY 3.0 IGO (OHM indique CC BY 4.0 : garder les deux mentions) | ligne polono-soviétique de 1946 et 1948 (lot S1946-1949) | **Crédit obligatoire** : « HDX / OCHA, CC BY 3.0 IGO » |
| ↳ segments tagués « CC BY 4.0 » sans auteur indiqué (relations URSS et Pologne 1945) | CC BY 4.0 | frontière de l'URSS | origine à identifier ; en attendant, créditer « contributeurs OpenHistoricalMap » |
| **TRF-GIS Départements (1870–1940)**, v2.4, Victor Gay (Toulouse School of Economics), Harvard Dataverse | CC BY 4.0 | tracés reconstitués des 90 départements et de 13 régions de 1945 (lot 2.FR, millésime 1940, simplifiés par Claude ; `data/geometries/snapshot0/geom-subdivision-fr-*`) ; points de 65 villes du lot 1.10 (mairies modernes, `data/snapshot0/villes_1-10_complement_france.json`) | **Crédit obligatoire** : « Victor Gay, TRF-GIS Départements (1870–1940), v2.4, DOI 10.7910/DVN/ULQYM5 ; Gay (2021), Historical Methods 54(4), 189–207 », CC BY 4.0 (affiché par la carte) |
| **Limites communales historiques 1920–1977**, Administration du cadastre et de la topographie (ACT, Luxembourg), data.public.lu, ressource du 24/07/2017 | CC0 (domaine public) | tracés reconstitués de 10 cantons et du district de Luxembourg en 1945 (lot 2.LU, union des communes par Ether, simplifiés par Claude ; `data/geometries/snapshot0/geom-subdivision-lu-*`) | aucune (crédit apprécié) : « ACT Luxembourg, Limites communales historiques 1920–1977, CC0 » |
| **NLGIS, communes des Pays-Bas 1945** (Dr. O. W. A. Boonstra, Radboud Universiteit Nijmegen), DANS, doi:10.17026/dans-xb9-t677, version 2.2 | CC0-1.0 (domaine public) | tracés reconstitués de 10 provinces néerlandaises et du Noordoostpolder en 1945 (lot 2.NL, union des communes par Ether, simplifiés par Claude ; `data/geometries/snapshot0/geom-subdivision-nl-*`) | aucune (crédit apprécié) : « O. W. A. Boonstra, NLGIS shapefiles, DANS, CC0 » |
| **histmaps** (Johan Junkka, paquet R, révision 3861a14), données SIG historiques suédoises du Riksarkivet | CC0 (domaine public) ; code MIT | tracés provisoires de 23 län suédois en 1945 (lot 2.SE, simplifiés par Claude ; `data/geometries/snapshot0/geom-subdivision-se-*`) | aucune (crédit apprécié) : « Riksarkivet, données préparées par J. Junkka (histmaps), CC0 » |
| **OFS / BFS GEOSTAT — limites administratives historisées G1** (Office fédéral de la statistique, Suisse), via opendata.swiss | « Utilisation libre » (`terms_open` : usage commercial et non commercial autorisés, mention de la source recommandée) | 200 contours des cantons et districts suisses au 01/01/1945 (lot 2.CH) ; accepté par Guizmo le 17/10/2026 | crédit donné quand même : « Office fédéral de la statistique (OFS), GEOSTAT, limites administratives historisées G1 » |
| **Istat — Confini delle unità amministrative a fini statistici, limites provinciales 1936** (Istituto nazionale di statistica, Italie) | CC BY 4.0 (notes légales du site Istat) | 80 contours provisoires des provinces italiennes au 01/01/1945 (lot 2.IT, simplifiés par l'outil ; `data/geometries/snapshot0/geom-subdivision-it-*`) | **Crédit obligatoire** : « Istat, Confini delle unità amministrative a fini statistici (limiti 1936), CC BY 4.0 » |
| **SAPO — communes historiques de Finlande 1865-2010** (FinnONTO Consortium / SeCo, Aalto University), traitement Sorvi (Pyry Kantanen, rOpenGov), https://ropengov.github.io/sorvi/articles/finnish-historical-maps.html | CC BY 4.0 (page https://dev.hipla.fi/) | contours reconstitués des 10 provinces de Finlande en 1945 (`data/geometries/**/geom-subdivision-fi-*`), communes réunies et simplifiées par l'Atlas | **Crédit obligatoire** : « FinnONTO Consortium / SeCo, Aalto University (SAPO) ; Sorvi, Pyry Kantanen ; CC BY 4.0, modifié » |
| **Náttúrufræðistofnun (NÁTT) — Sveitarfélög tímalína** (limites municipales historiques, Islande) | CC BY 4.0 (page « Open data » de natt.is) | 3 contours provisoires de villes indépendantes islandaises au 01/01/1945 (Siglufjörður, Ólafsfjörður, Seyðisfjörður ; lot 2.IS, simplifiés par l'outil ; `data/geometries/snapshot0/geom-subdivision-is-*`) | **Crédit obligatoire** : « Náttúrufræðistofnun (NÁTT), Sveitarfélög tímalína, CC BY 4.0 » |
| **Kartverket — limites administratives de 1998 et grunnkretser** (Norvège) | CC BY 4.0 | contours des 20 fylker de 1945 et d'Oslo en 1948 (`data/geometries/**/geom-subdivision-no-*`), changements depuis 1945 annulés, simplifiés par l'Atlas | **Crédit obligatoire** : « © Kartverket, CC BY 4.0, modifié » |
| **OpenHistoricalMap — amter du Danemark** | CC0 | contours des amter de 1945 (`data/geometries/snapshot0/geom-subdivision-dk-*`) | aucune (crédit apprécié) |
| **OpenHistoricalMap d'après Statbel — provinces belges d'avant 1963** | CC BY 4.0 | contours des 9 provinces belges de 1945 (`data/geometries/snapshot0/geom-subdivision-be-*`) | **Crédit obligatoire** : « Statbel, Statistical sectors 2022, CC BY 4.0, modifié, via OpenHistoricalMap » |
| **IGN Espagne — BDLJE, provinces** | CC BY 4.0 | contours des 50 provinces de 1945 (`data/geometries/snapshot0/geom-subdivision-es-*`) | **Crédit obligatoire** : « BDLJE CC-BY 4.0 ign.es », modifié |
| **Direção-Geral do Território — CAOP** (Portugal) | CC BY 4.0 | contours des 11 provinces portugaises de 1945 (`data/geometries/snapshot0/geom-subdivision-pt-*`) | **Crédit obligatoire** : « Direção-Geral do Território, CAOP, CC BY 4.0 », modifié |
| **OpenHistoricalMap — comtés d'Irlande** (en partie d'après Ordnance Survey, six pouces) | CC0 et CC BY 4.0 selon la ligne | contours des comtés de 1945 (`data/geometries/snapshot0/geom-subdivision-ie-*`) | citer OpenHistoricalMap |
| **OpenHistoricalMap — Pologne, Tchécoslovaquie, Hongrie** | CC0 (quelques lignes CC BY 4.0) | contours des régions de 1945 à 1949 (`geom-subdivision-pl-*`, `-cs-*`, `-hu-*`) | citer OpenHistoricalMap |
| **PRG, GUGiK** (communes de Pologne) | données publiques, réutilisation libre | limites de quelques cantons polonais | citer GUGiK |
| **Lechner Tudásközpont** (Hongrie, copie geoBoundaries) | CC BY 4.0 | canton de Balatonfüred | **Crédit obligatoire** |
| **Service géographique militaire grec, HDX/OCHA (COD-AB)** | CC BY 3.0 IGO | nomes de Grèce (`geom-subdivision-gr-*`) | **Crédit obligatoire**, modifié |
| **Institut géodésique de Serbie et Agence cadastrale du Kosovo, HDX/OCHA (COD-AB)** | CC BY 3.0 IGO | Voïvodine et Kosovo (`geom-subdivision-yu-*`) | **Crédit obligatoire**, modifié |
| **UNICEF, HDX/OCHA (COD-AB Bulgarie)** | CC BY 3.0 IGO | régions de Bulgarie (`geom-subdivision-bg-*`) | **Crédit obligatoire**, modifié |
| **OpenHistoricalMap — républiques yougoslaves** | CC0 (quelques lignes CC BY 4.0, Slovénie) | `geom-subdivision-yu-*` | citer OpenHistoricalMap |
| **ANCPI (cadastre roumain), par geoBoundaries ROU-ADM2** | CC BY 4.0 | départements de Roumanie (`geom-subdivision-ro-*`) | **Crédit obligatoire**, modifié |
| **OpenHistoricalMap — départements roumains** | CC0 | `geom-subdivision-ro-*` | citer OpenHistoricalMap |
| **Natural Earth** | domaine public | fond de carte (terres, lacs, fleuves) + découpage du trait de côte + position de secours d'une ville (Charleroi) | aucune (crédit apprécié) |
| **Drapeaux** (`data/drapeaux/drapeaux.json`) | dessins de l'Atlas ; aigle albanais, armes du Portugal et couronne du Liechtenstein : flag-icons 7.10.0, © 2013 Panayiotis Lipiridis, licence MIT | petit drapeau daté devant le nom des pays et dans leur fiche | garder la mention flag-icons (MIT, texte : https://github.com/lipis/flag-icons/blob/main/LICENSE) |
| **Voies ferrées et gares de France** (`data/reseaux/`) : *French Historical GIS, 1700-2020*, A. Litvine, I. Séguy, T. Thévenin et al. (2026), https://doi.org/10.5281/zenodo.19572031 | CC BY 4.0 (version de 2026 archivée sous ce numéro ; une version plus récente est en CC BY-NC, **ne pas l'utiliser**) | sélection 1945-1949, tronçons réunis et simplifiés (`outils/reseaux/rail_fr.py`) | citer les auteurs et indiquer les modifications (bouton ⓘ, fiche de la voie ferrée) |
| **Lettres des plaques françaises 1928-1950** (`data/plaques/`) : Francoplaque, https://francoplaque.fr/site_html/f_rec1f.html | fait administratif, cité | premières lettres de chaque département | citer la source |
| **HILDA+ v1.0** (K. Winkler, R. Fuchs, M. Rounsevell, M. Herold, 2020), PANGAEA, https://doi.org/10.1594/PANGAEA.921846 | CC BY 4.0 | fond « Satellite simulé » : place des champs, prés, forêts et villes en 1960 (`app/public/fond/satellite/`) ; couleurs et parcelles inventées | **Crédit obligatoire** + dire que c'est modifié |
| **Archives nationales américaines (NARA 306035)**, photo aérienne du 21/12/1944, https://catalog.archives.gov/id/306035 | domaine public (œuvre de l'administration fédérale américaine) | photo de la fiche « Auschwitz », recadrée (`app/public/lecture/photos/`) | crédit affiché sous la photo |
| **IGN — BD ORTHO Historique 1950-1965** (France), service en ligne de la Géoplateforme | Licence Ouverte 2.0 | photos aériennes de près, non copiées | **Crédit obligatoire** : « IGN » |
| **swisstopo — SWISSIMAGE HIST 1946** (Suisse), service en ligne | données libres de swisstopo, usage commercial permis | photos aériennes de près, non copiées | **Crédit obligatoire** : « © swisstopo » |
| **IGN España / SCNE — Vuelo Americano serie B 1956-1957** (Espagne), service en ligne | CC BY 4.0 | photos aériennes de près, non copiées | **Crédit obligatoire** : « AMS 1956-1957 CC BY 4.0 scne.es » |
| **Wikidata** | CC0 (domaine public) | position des villes (`data/snapshot0/villes_*.json`), QID noté dans chaque source | aucune (crédit apprécié) |
| **GeoNames** | CC BY 4.0 | position de repérage de 5 villes du lot 1.5 (Ivanovo, Rodniki, Teïkovo, Kokhma, Tchernikovsk) quand Wikidata manquait ou était trop grossier | **Crédit obligatoire** : « GeoNames (geonames.org), CC BY 4.0 » (registre : `src-geonames-ivanovo-textile-reperes`, `src-geonames-tchernikovsk-568834`) |
| **OpenStreetMap** (tuiles du calque « repères modernes ») | données ODbL ; tuiles soumises à la politique d'usage d'OSM | simple affichage des tuiles, aucune donnée copiée | **Crédit obligatoire** « © OpenStreetMap contributors » (affiché par la carte). Les serveurs de tuiles d'OSM ne sont pas faits pour un site public à fort trafic : **avant la mise en ligne**, passer par un autre fournisseur de tuiles ou héberger les nôtres. Si un jour on **copie** des données OSM dans le corpus, l'ODbL impose le partage à l'identique de la base dérivée : à éviter ou à décider consciemment. |
| **Carte West Point n° 31** (US Military Academy, Department of History) | œuvre d'une institution fédérale américaine, en principe domaine public aux États-Unis | géoréférencée pour tracer le front de l'Est et la Courlande (seules des **coordonnées dérivées** sont dans le dépôt, pas l'image) | crédit donné par politesse et traçabilité (registre : `src-westpoint-russian-balkan-baltic-1944`) |
| **CShapes 2.0** (ETH Zurich) | CC BY-NC-SA 4.0 (**non commercial**, partage à l'identique) | **comparaison uniquement** (repérer des écarts) | Ne jamais copier ses tracés dans l'Atlas. |

Le détail « segment par segment » se trouve dans chaque fichier de géométrie (propriété `licences_segments`), rempli par les scripts `outils/geo/deriver_snapshot0_lot*.py`.

## Logiciels

| Outil | Licence |
|---|---|
| MapLibre GL JS | BSD 3 clauses |
| React | MIT |
| Vite | MIT |
| QGIS (si utilisé pour vectoriser à la main) | GNU GPL (libre) ; les cartes produites avec QGIS n'héritent pas de cette licence |
| Shapely / GEOS, pyproj | BSD / LGPL / MIT |

## Dans l'application

Le bouton ⓘ en bas à droite de la carte affiche les crédits : Natural Earth, OpenHistoricalMap (CC0), Kartverket (CC BY 4.0), GURS Slovénie (CC BY 4.0), OCHA (CC BY-IGO), West Point (fronts), et l'Atlas lui-même (CC BY 4.0), et OpenStreetMap quand le calque « repères modernes » est actif.

## Licences de l'Atlas (décidées le 28/09/2026)

- **Code** (`app/`, `outils/`) : **MIT** (fichier `LICENSE`).
- **Données et textes** (`data/`, `docs/`, `gabarits/`) : **CC BY 4.0** (fichier `LICENCE_DONNEES.md`) : réutilisation libre, y compris commerciale, **citation obligatoire**.
- Guizmo reste l'auteur : ces licences ne l'empêchent pas de proposer plus tard une version financée, des services ou une autre licence pour ses propres contributions.

## Règle d'entrée d'une nouvelle source de données

Avant qu'une donnée **copiée** (tracé, point, attribut) entre dans `data/`, vérifier que sa licence permet de la republier sous CC BY 4.0 :

| Licence de la source | Peut entrer dans le corpus ? |
|---|---|
| Domaine public, CC0 | oui |
| CC BY, CC BY-IGO, licence ouverte Etalab / OGL | oui, **avec le crédit** (dans `licences_segments` et le bouton ⓘ) |
| ODbL (OpenStreetMap) | **oui, mais dans un dossier à part** (`data/osm/`, sous ODbL, avec « © OpenStreetMap contributors ») : jamais mélangée aux fichiers CC BY. Une donnée tirée ou retouchée d'OSM (ex. une route de 1945 redessinée sur une route OSM) reste ODbL et va dans ce dossier |
| CC BY-SA | même principe : dossier à part, sous sa propre licence |
| NC (non commercial), ND (pas de modification), « tous droits réservés » | **non** : comparaison, lecture ou citation courte seulement |

Pourquoi OSM à part : l'ODbL autorise tout (y compris public et commercial), mais exige que la base qui **contient** ses données soit partagée sous ODbL. Deux bases posées côte à côte gardent chacune leur licence ; une base où on les a mélangées devient entièrement ODbL. La **carte affichée** (l'image) peut, elle, combiner les deux avec les crédits.

Les documents historiques (livres, archives, articles) ne sont jamais copiés : on les **cite** (référence + court extrait), ce qui reste permis quelle que soit leur licence.
