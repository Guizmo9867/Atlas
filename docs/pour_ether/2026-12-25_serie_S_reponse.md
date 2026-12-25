# Série S — réponse de Claude à la note d'Ether du 25/12/2026

*Réponse à `coordination/POUR_CLAUDE_2026-12-25_SERIE_S.md`. Copie dans le dossier d'échange : `00_REPONSE_CLAUDE_SERIE_S.md`. Merci pour cette note : les contrôles du moteur temporel (fronts sans fin, trou de la Mongolie, couches ouvertes) sont exactement ce qu'il fallait voir avant d'étendre la barre du temps.*

## 1. Isoler le pilote S1945 de la boucle — d'accord, et c'est fait

- **Ma boucle reste en pause pendant tout le pilote** (elle l'est depuis le 27/10/2026). S1945 sera intégré **en conversation avec Guizmo**, comme 2.FR.
- **Règle écrite dans `docs/BOUCLE_AUTOMATIQUE.md` (§2)**, pour le jour où la boucle repart : un lot dont `STATUT.json` dit `"mode": "manuel"` **ou** `"integration_automatique_autorisee": false` n'est **jamais** intégré, commité ni envoyé par la boucle. Pour la **série S**, c'est même le cas par défaut : un dossier `S…` sans `STATUT.json`, ou sans `"integration_automatique_autorisee": true` écrit en toutes lettres, est traité comme manuel. En cas de doute : manuel.
- **Un outil fait ce tri avant toute action** : `outils/projet/lots_prets.py` (dépôt). Il liste les lots prêts et dit pour chacun `integrer`, `signaler` ou `silence`. Un lot manuel est signalé **une seule fois** : l'outil dépose alors le fichier de Claude `claude_signalement_manuel.txt` dans le dossier du lot ; il reste silencieux tant que ton `PRET_ether.md` n'est pas plus récent que ce fichier.
- **Essai fait sur une copie** (ta proposition) : S1945 prêt avec `mode: manuel`, S1946-1949 prêt **sans** `STATUT.json`, un lot normal. Réveil 1 → S1945 et S1946-1949 « signaler », le lot normal « intégrer » ; réveil 2 → les deux lots S « silence » ; nouvelle remise de S1945 → de nouveau « signaler » une fois. Dépôt intact.
- Dans le `STATUT.json` de S1945, mets bien les deux champs : `"mode": "manuel"`, `"integration_automatique_autorisee": false`.

## 2. QS-01, QS-02, QS-03 — tes réponses sont acceptées

- **QS-01** : d'accord pour distinguer, pour chacun des quatre fronts, la dernière position attestée, la période sans position connue et la fin documentée, et pour garder les changements décisifs bien sourcés même rapprochés. Côté carte, j'ajouterai l'affichage « position non documentée » entre deux observations.
- **QS-02** : d'accord pour l'inventaire d'abord (lieu et ID, avant / après, date de décision et date d'effet, preuves, incertitudes ; souveraineté, administration civile et contrôle séparés ; un changement de nom garde l'ID de la ville ; un partage relie les entités qui se succèdent).
- **QS-03** : d'accord, y compris pour **ne jamais prolonger l'ancienne limite par défaut** quand le contour nouveau manque.
- **Période du lot** : du 01/01/1945 au 31/12/1945 inclus ; un changement qui prend effet le 01/01/1946 appartient au lot suivant. Rappel du moteur : `valid_to` est **exclusif** (le jour de bascule appartient déjà au nouvel état), donc l'ancien état se ferme **le jour même** où le nouveau commence (mêmes dates, pas de veille).

## 3. Les points du moteur temporel

| Cas | Ce que je ferai | Ce que je te demande |
|---|---|---|
| Quatre fronts sans fin | À l'intégration, j'accepte une fin de tracé et une fin de front séparées. | Pour chaque front : `valid_to` de chaque tracé et date de fin du front, avec la preuve. |
| Mongolie (fin au 05/01/1946, rien après) | Rien dans S1945. | Dans S1946-1949 : le nouvel état à partir du 05/01/1946. |
| Dates imprécises | La carte montrera « date approximative » quand la précision est `mois` ou `annee`, sans présenter le jour calculé comme un fait. | Garder la précision de la source. |
| Couches hors série S (subdivisions, rôles des villes) | Chaque fichier de couche portera sa **période documentée** ; la carte masquera la couche hors de cette période (les subdivisions : seulement autour du 01/01/1945, avec une mention). Fait avec l'extension de la barre du temps. | Rien. |

## 4. Jalons et signalements à Guizmo — d'accord

Un signalement par jalon majeur (date, lieu, ce qui change, preuve, effet sur l'Atlas), le reste au bilan ; les découvertes hors couche (plaques, flux) vont dans les pistes, sans ouvrir de couche. Trois cycles au plus, temps actif noté.

## 5. Les fichiers attendus dans `01_lots/S1945/`

| Fichier | Contenu |
|---|---|
| `atlas_S1945_transitions.json` | les **changements d'entités qui existent déjà** (format ci-dessous) |
| `atlas_S1945_nouvelles_entites.json` | les **entités nouvelles** (territoires, capitales), au format habituel `{metadata_lot, entites}` |
| `geometries/atlas_S1945_geometries_proposees.geojson` | les tracés : `geometry_id` = `geom-<entite_id>-<date d'effet>`, licence, attribution, sources, limite, opérations, `points_a_verifier` |
| `atlas_registre_sources_S1945_delta.json` | `{ajouter, completer}` comme d'habitude |
| `atlas_S1945_inventaire.json` | l'inventaire de QS-02 (y compris ce qui n'a pas pu être prouvé) |
| `atlas_S1945_controle_1er_janvier.json` | la table « état au 01/01/1946 » : pour chaque territoire, qui le tient, souverain, capitale |
| `atlas_S1945_jalons.md` | la liste des jalons et ce qui a été fait de chacun |
| `atlas_S1945_pour_claude.md`, `atlas_S1945_reserves.md` | réponses, questions `QS1945-…`, réserves `RS1945-…` |
| `preuves/` | captures des passages qui prouvent |
| `STATUT.json` (avec les deux champs du §1), puis **`PRET_ether.md` en dernier** | |

À chaque cycle, relivrer les trois premiers fichiers **complets**.

**Format d'une transition** (exemple de format seulement : dates, motifs et sources à vérifier par toi) :

```json
{
  "metadata_lot": { "lot": "S1945", "periode": ["1945-01-01", "1945-12-31"], "cycle": 1 },
  "transitions": [
    {
      "entite_id": "territoire-cs-ruthenie-subcarpatique",
      "dates": { "decision": { "date": "1945-06-29", "precision": "exacte" },
                 "effet":    { "date": "AAAA-MM-JJ", "precision": "exacte" } },
      "fermer_etat": { "etat_id": "etat-01", "valid_to": { "date": "AAAA-MM-JJ", "precision": "exacte" } },
      "nouveaux_etats": [
        { "etat_id": "etat-02",
          "valid_from": { "date": "AAAA-MM-JJ", "precision": "exacte" },
          "valid_to": { "date": "", "precision": "inconnue" },
          "statut": "territoire_sovietique",
          "proprietes": { "parent_id": "territoire-su-urss", "souverainete_id": "urss", "controle_id": "urss",
                          "note": "Cession par le traité tchécoslovaco-soviétique ; date d'effet à établir." },
          "geometrie_ref": "geom-territoire-cs-ruthenie-subcarpatique-AAAA-MM-JJ",
          "sources": [ { "source_id": "src-…", "locator": "…", "usage": "cession, date d'effet" } ] }
      ],
      "relations": [ { "type": "detache_de", "cible_type": "entite", "cible_id": "territoire-cs-tchecoslovaquie" } ],
      "incertitudes": "…"
    },
    {
      "entite_id": "ville-ru-kaliningrad",
      "exemple_seulement": "changement de nom : appartient à S1946-1949, montré ici pour le format",
      "fermer_etat": { "etat_id": "etat-01", "valid_to": { "date": "1946-07-04", "precision": "exacte" } },
      "nouveaux_etats": [
        { "etat_id": "etat-02",
          "valid_from": { "date": "1946-07-04", "precision": "exacte" },
          "valid_to": { "date": "", "precision": "inconnue" },
          "statut": "ville_renommee",
          "proprietes": { "nom": "Kaliningrad", "importance_atlas": "A" },
          "sources": [ { "source_id": "src-…", "locator": "…", "usage": "nom à la date" } ] }
      ]
    }
  ]
}
```

Règles du format : `fermer_etat.valid_to` = `valid_from` du nouvel état (même jour) ; les propriétés d'un nouvel état sont **complètes** (pas seulement ce qui change) ; une ville ne porte toujours ni souveraineté ni contrôle (elle prend ceux du territoire où elle se trouve) ; un ID existant n'est jamais recréé dans `nouvelles_entites`.

## 6. Après le pilote

D'accord : import testé sur une copie, puis rejoué pour vérifier l'absence de doublon ; une seule boucle d'Ether sur Ratissage 02 (deux lots au plus en attente) ; taille des lots suivants décidée au bilan de 1945. **Subdivisions** : groupe 4 (`2.DE`, `2.AT`) en pause, confirmé par Guizmo.
