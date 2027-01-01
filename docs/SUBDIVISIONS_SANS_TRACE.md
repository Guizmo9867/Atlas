# Subdivisions sans tracé sur la carte — suivi

*Mis à jour le 01/01/2027 par `outils/subdivisions/suivi_traces.py` (demande de Guizmo du 24/10/2026 : garder dans un coin les pays qui posent problème). Les fiches existent toujours (noms, rangs, sources) ; seul le dessin manque. À reprendre plus tard, pays par pays.*

**En tout : 770 subdivisions tracées sur 1150.**

| Lot | Subdivisions | Tracées | État | Pourquoi | Pistes |
|---|---|---|---|---|---|
| 2.AD | 6 | 0 | aucun tracé | 6 paroisses sans tracé libre. | chercher une reconstitution ou une base historique de l'état de 1945 sous licence libre (pas d'adaptation d'une carte moderne : règle du 25/10) |
| 2.GB | 197 | 0 | aucun tracé | GB Historical GIS est sous CC BY-SA (refusée par notre liste) ; ONS 1921 (OGL) n'a pas le bon découpage ; rien pour l'Irlande du Nord ni l'Écosse (R2GB-01). | décider si on accepte CC BY-SA pour les tracés historiques de GB Historical GIS (question pour Guizmo) ; pas d'adaptation de limites modernes (règle du 25/10) |
| 2.SM | 8 | 0 | aucun tracé | aucun tracé historique ni licence propre trouvés ; le cadastre ne connaît que les paroisses, la carte des castelli date de la loi de 2020 (R2SM-03). | voir réserves R2SM ; un tracé ancien des castelli à licence libre reste à trouver |
| 2.BE | 50 | 9 | en partie | les 9 provinces sont dessinées depuis le 01/01/2027 (OpenHistoricalMap d’après Statbel, `outils/geo/ohm_pays_1945.py`). Restent les 41 arrondissements. | réunir les secteurs statistiques de Statbel par arrondissement |
| 2.DK | 30 | 24 | en partie | les 23 unités du premier échelon sont dessinées depuis le 01/01/2027 (OpenHistoricalMap, `outils/geo/dk_amter_1945.py`), et Færø Amt. Restent les six sysler des Féroé. | limite Haderslev – Tønder estimée sur 20 km : à remplacer par DigDag (Rigsarkivet, CC BY 4.0) si un compte Dataforsyningen est ouvert |
| 2.ES | 57 | 50 | en partie | les 50 provinces sont dessinées depuis le 01/01/2027 (IGN, CC BY 4.0, `outils/geo/es_provinces_1945.py`). Restent les 7 îles à cabildo. | îles : découper le contour des Canaries de l’Atlas |
| 2.FI | 58 | 10 | en partie | les 10 grandes régions sont dessinées depuis le 01/01/2027 (communes SAPO réunies, `outils/geo/fi_laanit_1945.py`). Les 48 districts (kihlakunnat) restent sans tracé. | même méthode : l'annuaire 1944-45 (tableau 15) donne aussi les communes de chaque district. À surveiller après 1945 : Anjala, Elimäki, Iitti, Jaala et Kuusankoski passent d'Uusimaa à Kymi (SAPO : 1949 au plus tard, date à prouver). |
| 2.IE | 31 | 29 | en partie | 27 comtés, Cork et Waterford dessinés depuis le 01/01/2027 (OpenHistoricalMap, `outils/geo/ohm_pays_1945.py`). Manquent les villes de Dublin et de Limerick, comprises dans leur comté. | Dublin : annexe de la loi de 1930 et ajouts de 1941-1942 ; Limerick : limite de ville à trouver |
| 2.IS | 33 | 3 | en partie | 23 comtés sans tracé : la seule couche ouverte (« Gömlu sýslurnar », LMÍ) est fondée sur une carte de 1990, englobe des villes indépendantes et n'établit pas les limites de 1945 (R2IS-01) ; 7 villes sans tracé fiable (périodes incompatibles, Surtsey, Ísafjörður absent : R2IS-02, R2IS-06). | la carte des comtés de 1990 n'est pas retenue (règle du 25/10) ; chercher un tracé de l'état de 1945 ; la frise des communes (NÁTT, CC BY 4.0) seulement si elle donne les limites de 1945 |
| 2.PT | 33 | 15 | en partie | les 11 provinces et les 4 districts des îles sont dessinés depuis le 01/01/2027 (`outils/geo/pt_provincias_1945.py`). Les 18 districts du continent, second découpage parallèle, ne sont pas dessinés : les deux se chevaucheraient sur la carte. | les dessiner si l’affichage permet de choisir l’un ou l’autre |
| 2.RO | 58 | 41 | en partie | 41 départements sur 58 dessinés le 01/01/2027 (`outils/geo/ro_judete_1945.py`). Manquent 17 départements de Transylvanie, du Banat et de Bucovine : limites de 1925 sans source libre assez sûre. | recensement de 1930 (villages par plasa) pour répartir les communes ; RoHGIS et geo-spatial.org refusés (CC BY-SA) ; Cluj-Turda uni jusqu’au 01/05/1945 ; régions de 1950 à dessiner |
| 2.LI | 0 | 0 | rien à tracer | territoire Liechtenstein créé le 24/10 ; pas de découpage interne retenu (Landschaften surtout électorales, décision de Guizmo). |  |
| 2.MC | 0 | 0 | rien à tracer | pas de découpage utile en 1945 (rien à tracer). |  |
| 2.VA | 0 | 0 | rien à tracer | pas de découpage utile en 1945 (rien à tracer). |  |
| 2.BG | 9 | 9 | tout tracé | 9 régions dessinées le 01/01/2027 (`outils/geo/bg_oblasti_1945.py`). | les 14 départements (okrugs) de septembre 1949 restent à dessiner |
| 2.CH | 200 | 200 | tout tracé | plus rien : 200 contours affichés depuis le 17/10 (licence opendata.swiss acceptée). |  |
| 2.CS | 3 | 3 | tout tracé | Bohême, Moravie-Silésie et Slovaquie dessinées le 01/01/2027 (`outils/geo/cs_pays_1945.py`). | les 19 régions (kraje) du 01/01/1949 restent à dessiner |
| 2.FR | 108 | 108 | tout tracé | toutes les régions sont dessinées ; Bordeaux et Toulouse le sont en **estimé** depuis le 01/01/2027 (accord de Guizmo) : Gironde et Landes mises entières à Bordeaux. | trouver une liste de compétence civile des deux commissaires pour l’hiver 1944-1945 |
| 2.GR | 51 | 51 | tout tracé | nomes de 1945 à 1949 dessinés le 01/01/2027 (`outils/geo/gr_nomes_1945.py`). | date de création du nome de Leucade (1946 ou 1955) ; Spetses, passée à l’Attique en 1948 |
| 2.HU | 25 | 25 | tout tracé | 25 comitats dessinés le 01/01/2027 (`outils/geo/hu_megyek_1945.py`). | autres petits transferts du décret du 8 juillet 1945 |
| 2.IT | 94 | 94 | tout tracé | les 94 provinces sont dessinées depuis le 01/01/2027 (`outils/geo/it_trous_1945.py`), avec les pertes du traité de paix du 15/09/1947. | Caserta, recréée le 11/06/1945 à partir de Naples : à dessiner |
| 2.LU | 15 | 15 | tout tracé | tout est dessiné depuis le 01/01/2027 ; le Kammerwald est ajouté le 23/04/1949. |  |
| 2.NL | 12 | 12 | tout tracé | tout est dessiné depuis le 01/01/2027, sans les minuscules enclaves de Baarle. |  |
| 2.NO | 20 | 20 | tout tracé | 20 fylker dessinés le 01/01/2027 (`outils/geo/no_fylker_1945.py`), et Oslo agrandie en 1948. | six très petits changements (fermes, forêts) non repris ; Bergen 1955 et 1972 à dessiner quand on y arrivera |
| 2.PL | 19 | 19 | tout tracé | voïvodies de 1945 à 1949 dessinées le 01/01/2027 (`outils/geo/pl_wojewodztwa_1945.py`). | villes de Varsovie et de Łódź comprises dans leur voïvodie ; Łomża à préciser |
| 2.SE | 25 | 25 | tout tracé | tout est dessiné depuis le 01/01/2027 : Stockholm ville (commune de 1916-1948, histmaps) et son comté, avec Spånga rattachée en 1949. |  |
| 2.YU | 8 | 8 | tout tracé | six républiques, Voïvodine et Kosovo dessinés le 01/01/2027 (`outils/geo/yu_republiques_1945.py`). | petits échanges de villages entre républiques de 1945 à 1947 |
