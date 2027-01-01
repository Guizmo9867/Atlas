# Subdivisions sans tracé sur la carte — suivi

*Mis à jour le 01/01/2027 par `outils/subdivisions/suivi_traces.py` (demande de Guizmo du 24/10/2026 : garder dans un coin les pays qui posent problème). Les fiches existent toujours (noms, rangs, sources) ; seul le dessin manque. À reprendre plus tard, pays par pays.*

**En tout : 488 subdivisions tracées sur 976.**

| Lot | Subdivisions | Tracées | État | Pourquoi | Pistes |
|---|---|---|---|---|---|
| 2.AD | 6 | 0 | aucun tracé | 6 paroisses sans tracé libre. | chercher une reconstitution ou une base historique de l'état de 1945 sous licence libre (pas d'adaptation d'une carte moderne : règle du 25/10) |
| 2.BE | 50 | 0 | aucun tracé | aucun tracé de 1945 sous licence libre trouvé (R2BE-01). | chercher une reconstitution ou une base historique de l'état de 1945 sous licence libre (pas d'adaptation d'une carte moderne : règle du 25/10) |
| 2.ES | 57 | 0 | aucun tracé | aucun tracé de 1945 sous licence libre : l'IGN n'a que des scans de cartes, la base ouverte commence en 1998 (R2ES-01). | chercher une reconstitution ou une base historique de l'état de 1945 sous licence libre (pas d'adaptation d'une carte moderne : règle du 25/10) |
| 2.GB | 197 | 0 | aucun tracé | GB Historical GIS est sous CC BY-SA (refusée par notre liste) ; ONS 1921 (OGL) n'a pas le bon découpage ; rien pour l'Irlande du Nord ni l'Écosse (R2GB-01). | décider si on accepte CC BY-SA pour les tracés historiques de GB Historical GIS (question pour Guizmo) ; pas d'adaptation de limites modernes (règle du 25/10) |
| 2.IE | 31 | 0 | aucun tracé | candidat Tailte 2024 (CC BY 4.0) mais pas encore rapproché des 31 unités de 1945 (R2IE-01). | chercher une reconstitution ou une base historique de l'état de 1945 sous licence libre (pas d'adaptation d'une carte moderne : règle du 25/10) |
| 2.PT | 33 | 0 | aucun tracé | CAOP seulement moderne ; reconstitution REGIS annoncée CC BY-NC (refusée) ; droits des tracés d'Alves 2024 non établis (R2PT-01). | demander la licence des tracés reconstitués d'Alves 2024 (état historique) ; sinon rien (pas d'adaptation de la CAOP moderne : règle du 25/10) |
| 2.SM | 8 | 0 | aucun tracé | aucun tracé historique ni licence propre trouvés ; le cadastre ne connaît que les paroisses, la carte des castelli date de la loi de 2020 (R2SM-03). | voir réserves R2SM ; un tracé ancien des castelli à licence libre reste à trouver |
| 2.DK | 30 | 24 | en partie | les 23 unités du premier échelon sont dessinées depuis le 01/01/2027 (OpenHistoricalMap, `outils/geo/dk_amter_1945.py`), et Færø Amt. Restent les six sysler des Féroé. | limite Haderslev – Tønder estimée sur 20 km : à remplacer par DigDag (Rigsarkivet, CC BY 4.0) si un compte Dataforsyningen est ouvert |
| 2.FI | 58 | 10 | en partie | les 10 grandes régions sont dessinées depuis le 01/01/2027 (communes SAPO réunies, `outils/geo/fi_laanit_1945.py`). Les 48 districts (kihlakunnat) restent sans tracé. | même méthode : l'annuaire 1944-45 (tableau 15) donne aussi les communes de chaque district. À surveiller après 1945 : Anjala, Elimäki, Iitti, Jaala et Kuusankoski passent d'Uusimaa à Kymi (SAPO : 1949 au plus tard, date à prouver). |
| 2.FR | 108 | 106 | en partie | 2 régions (Bordeaux, Toulouse) à la composition incomplète (R2FR-03) : sort de la Gironde et des Landes non prouvé. | compléter les compositions régionales, puis unir les départements déjà tracés |
| 2.IS | 33 | 3 | en partie | 23 comtés sans tracé : la seule couche ouverte (« Gömlu sýslurnar », LMÍ) est fondée sur une carte de 1990, englobe des villes indépendantes et n'établit pas les limites de 1945 (R2IS-01) ; 7 villes sans tracé fiable (périodes incompatibles, Surtsey, Ísafjörður absent : R2IS-02, R2IS-06). | la carte des comtés de 1990 n'est pas retenue (règle du 25/10) ; chercher un tracé de l'état de 1945 ; la frise des communes (NÁTT, CC BY 4.0) seulement si elle donne les limites de 1945 |
| 2.IT | 93 | 80 | en partie | 11 provinces écartées par prudence par Ether (tracés jugés douteux pour 1945 : voir les réserves R2IT). | relire les réserves R2IT et lever la marque province par province |
| 2.LU | 15 | 11 | en partie | 4 cantons écartés par prudence par Ether (Vianden, Diekirch, Remich, Grevenmacher : rectifications de frontière). | vérifier les rectifications et lever la marque |
| 2.NL | 12 | 11 | en partie | Brabant-Septentrional écarté par prudence (enclaves de Baarle). | accepter le tracé avec réserve, ou découper les enclaves |
| 2.SE | 25 | 23 | en partie | 23 tracés intégrés (histmaps, CC0) ; seuls Stockholm ville et Stockholms län manquent : contour « county » de la ville de 192,53 km² contre 142,78 km² au tableau SCB, marqué « ne pas intégrer » par Ether (R2SE-02). | couche « municipal » 1916–1948 de histmaps (147,25 km²) à recouper avec le tableau SCB ; Spånga seulement après 1949. |
| 2.LI | 0 | 0 | rien à tracer | territoire Liechtenstein créé le 24/10 ; pas de découpage interne retenu (Landschaften surtout électorales, décision de Guizmo). |  |
| 2.MC | 0 | 0 | rien à tracer | pas de découpage utile en 1945 (rien à tracer). |  |
| 2.VA | 0 | 0 | rien à tracer | pas de découpage utile en 1945 (rien à tracer). |  |
| 2.CH | 200 | 200 | tout tracé | plus rien : 200 contours affichés depuis le 17/10 (licence opendata.swiss acceptée). |  |
| 2.NO | 20 | 20 | tout tracé | 20 fylker dessinés le 01/01/2027 (`outils/geo/no_fylker_1945.py`), et Oslo agrandie en 1948. | six très petits changements (fermes, forêts) non repris ; Bergen 1955 et 1972 à dessiner quand on y arrivera |
