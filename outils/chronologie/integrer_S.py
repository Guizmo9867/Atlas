"""Intègre un lot de la série S (squelette chronologique) livré par Ether dans 01_lots/S<période>/.
Écrit le 25/12/2026 pour le pilote S1945 (intégration manuelle, en conversation avec Guizmo).

Usage (racine du dépôt) :
  python3 outils/chronologie/integrer_S.py <dossier du lot> [--verif <relecture Claude>] [--essai <dossier copie>]
  --essai : copie le dossier data/ dans <dossier copie> et y applique le lot (le dépôt n'est pas touché) ; sert au test
            d'import et au rejeu (lancer deux fois sur la même copie : la deuxième fois ne doit rien changer).

Ce que fait l'outil (idempotent : relancé sur le même lot, il ne crée aucun doublon) :
  1. transitions (atlas_S…_transitions.json) : pour chaque entité existante, ferme l'état indiqué (valid_to), ajoute les
     nouveaux états (remplacés s'ils existent déjà avec le même etat_id), ajoute les relations sans doublon, et range
     fin_entite / suivi_front / incertitudes dans entite["chronologie"][lot] ;
  2. nouvelles entités → data/chronologie/<lot>_nouvelles_entites.json (le fichier entier est réécrit) ;
  3. tracés → data/geometries/chronologie/<geometry_id>.geojson (statut provisoire) ;
  4. sources → registre (ajout, ou complément des cibles), statut de relecture de Claude s'il est fourni, sinon non_verifiee ;
  5. garde la livraison d'Ether dans data/sources/deltas_ether/ et écrit un rapport dans outils/chronologie/rapports/.
Il s'arrête sans rien écrire sur une erreur bloquante (entité ou état introuvable, état déjà fermé à une autre date…).
"""
import argparse, copy, datetime, json, pathlib, shutil, sys

R = pathlib.Path(__file__).resolve().parents[2]
ap = argparse.ArgumentParser(); ap.add_argument('lot'); ap.add_argument('--verif'); ap.add_argument('--essai')
a = ap.parse_args()
LOT = pathlib.Path(a.lot); NOM = LOT.name
DATA = R / 'data'
if a.essai:
    DEST = pathlib.Path(a.essai)
    if not (DEST / 'data').exists(): shutil.copytree(DATA, DEST / 'data')
    DATA = DEST / 'data'
AUJ = datetime.date.today().isoformat()
lire = lambda p: json.load(open(p, encoding='utf-8'))
def retrait(p):
    # garde la mise en forme d'origine du fichier (nombre d'espaces du retrait), pour un diff lisible
    lignes = open(p, encoding='utf-8').read().split('\n')
    l = next((x for x in lignes[1:] if x.strip()), '')
    return len(l) - len(l.lstrip(' ')) or None
ecrire = lambda p, d, ind=1: (p.parent.mkdir(parents=True, exist_ok=True), p.write_text(json.dumps(d, ensure_ascii=False, indent=ind) + '\n', encoding='utf-8'))
erreurs, bilan = [], {'etats_fermes': 0, 'etats_ajoutes': 0, 'etats_remplaces': 0, 'relations_ajoutees': 0}

tr = lire(LOT / f'atlas_{NOM}_transitions.json')
ne = lire(LOT / f'atlas_{NOM}_nouvelles_entites.json')
geo = lire(LOT / 'geometries' / f'atlas_{NOM}_geometries_proposees.geojson')
delta = lire(LOT / f'atlas_registre_sources_{NOM}_delta.json')
verif = {r['id']: r for r in lire(a.verif)['resultats']} if a.verif else {}

# --- 1. transitions sur les entités existantes ---
# Entités cherchées dans le Snapshot 0 ET dans les créations des lots S précédents (data/chronologie/*_nouvelles_entites.json),
# sauf celles du lot en cours (ce fichier-là est réécrit en entier à l'étape 2). Chaque état est réécrit dans le fichier qui le porte.
FICHIER_DU_LOT = DATA / 'chronologie' / f'{NOM}_nouvelles_entites.json'
fichiers = {p: lire(p) for p in [*sorted((DATA / 'snapshot0').glob('*.json')),
                                 *sorted(x for x in (DATA / 'chronologie').glob('*_nouvelles_entites.json') if x != FICHIER_DU_LOT)]}
ou = {}
for p, d in fichiers.items():
    for e in d.get('entites', []):
        if e['entite_id'] in ou: erreurs.append(f"{e['entite_id']} : identifiant en double ({ou[e['entite_id']][0].name} et {p.name})")
        ou[e['entite_id']] = (p, e)
nouveaux_ids = {e['entite_id'] for e in ne['entites']}
erreurs += [f'{i} : nouvelle entité déjà présente dans le corpus' for i in sorted(nouveaux_ids & set(ou))]
modifies = set()
ajoutes = {(t['entite_id'], x['etat_id']) for t in tr['transitions'] for x in t.get('nouveaux_etats', [])}
for t in tr['transitions']:
    eid = t['entite_id']
    if eid not in ou: erreurs.append(f'{eid} : entité introuvable'); continue
    p, e = ou[eid]
    f = t['fermer_etat']
    cible = next((s for s in e['etats'] if s['etat_id'] == f['etat_id']), None)
    if not cible: erreurs.append(f"{eid} : état {f['etat_id']} introuvable"); continue
    deja = cible.get('valid_to', {}).get('date')
    if deja and deja != f['valid_to']['date']: erreurs.append(f"{eid}/{f['etat_id']} : déjà fermé le {deja}, le lot dit {f['valid_to']['date']}"); continue
    if not deja: bilan['etats_fermes'] += 1
    cible['valid_to'] = f['valid_to']
    cible.setdefault('fermeture', {})[NOM] = {k: v for k, v in f.items() if k not in ('etat_id', 'valid_to')}
    for s in t.get('nouveaux_etats', []):
        s = copy.deepcopy(s)
        i = next((k for k, x in enumerate(e['etats']) if x['etat_id'] == s['etat_id']), None)
        if i is None: e['etats'].append(s); bilan['etats_ajoutes'] += 1
        else: e['etats'][i] = s; bilan['etats_remplaces'] += 1
    rel = e.setdefault('relations', [])
    for r in t.get('relations', []):
        if r['cible_id'] not in ou and r['cible_id'] not in nouveaux_ids: erreurs.append(f"{eid} : relation vers {r['cible_id']} introuvable"); continue
        if not any(x.get('type') == r['type'] and x.get('cible_id') == r['cible_id'] for x in rel): rel.append(r); bilan['relations_ajoutees'] += 1
    e.setdefault('chronologie', {})[NOM] = {k: t[k] for k in ('dates', 'fin_entite', 'suivi_front', 'incertitudes') if k in t}
    modifies.add(p)
# --- 1 bis. fenêtres d'affichage des tracés du Snapshot (règle C du 25/12/2026) ---
# Chaque tracé du Snapshot n'est montré que dans les fenêtres que sa source couvre (fin exclusive). On les pose sur
# les anciens états qui utilisent ce tracé ; les états ajoutés par le lot portent eux-mêmes geometrie_valid_to.
bilan['fenetres_posees'] = 0
for lim in tr.get('limites_de_publication_snapshot', []):
    fen = lim.get('fenetres_1945') or [{'du': '1945-01-01', 'au': lim['valid_to']['date']}]
    trouve = False
    for p, d in fichiers.items():
        for e in d.get('entites', []):
            for st in e['etats']:
                if st.get('geometrie_ref') != lim['geometry_id'] or (e['entite_id'], st['etat_id']) in ajoutes: continue
                st['affichage_trace'] = {'lot': NOM, 'fenetres': fen, 'nature': lim.get('nature', ''),
                                         **({'couverture_source': lim['couverture_source']} if lim.get('couverture_source') else {})}
                bilan['fenetres_posees'] += 1; modifies.add(p); trouve = True
    if not trouve: erreurs.append(f"limite d'affichage : tracé {lim['geometry_id']} utilisé par aucun ancien état")
if erreurs:
    print('✗ Erreurs bloquantes, rien n’est écrit :'); [print('  -', x) for x in erreurs]; sys.exit(1)
for p in modifies: ecrire(p, fichiers[p], retrait(p))

# --- 2. nouvelles entités ---
ecrire(DATA / 'chronologie' / f'{NOM}_nouvelles_entites.json', {
    'metadata_lot': {**ne.get('metadata_lot', {}), 'statut': 'integre_par_claude', 'date_integration': AUJ,
                     'note': f"Entités nées pendant la période du lot {NOM} (série S). Les changements des entités déjà présentes sont dans leurs fichiers d'origine."},
    'entites': ne['entites']})

# --- 3. tracés ---
G = DATA / 'geometries' / 'chronologie'
for f in geo['features']:
    p = dict(f['properties'])
    p['statut'] = 'provisoire_' + str(p.get('statut') or 'ohm')
    p['sources'] = [x if isinstance(x, dict) else {'source_id': x, 'usage': 'tracé'} for x in p.get('sources') or []]
    p.setdefault('operations', []); p['integre_par'] = f'Claude, {AUJ} (lot {NOM})'
    ecrire(G / f"{p['geometry_id']}.geojson", {'type': 'Feature', 'geometry': f['geometry'], 'properties': p}, None)

# --- 4. sources ---
RP = DATA / 'sources' / 'atlas_registre_sources.json'; reg = lire(RP)
par = {s['source_id']: s for s in reg['sources']}
aj = cp = 0
for s in delta.get('ajouter', []):
    v = verif.get(s['source_id'], {'statut': 'non_verifiee', 'commentaire': 'pas encore relue par Claude'})
    fiche = {k: val for k, val in s.items() if k not in ('usage', 'note')}
    fiche['usage'] = s.get('usage'); fiche['verification_claude'] = v['statut']
    fiche['notes'] = f"Proposée par Ether (lot {NOM}). {s.get('note', '')} Relecture Claude {AUJ} : {v.get('commentaire', '')}".strip()
    if s['source_id'] in par: par[s['source_id']].update(fiche)
    else: reg['sources'].append(fiche); par[s['source_id']] = fiche; aj += 1
for s in delta.get('completer', []):
    x = par.get(s['source_id'])
    if not x: erreurs.append(f"source à compléter introuvable : {s['source_id']}"); continue
    x['cibles'] = list(dict.fromkeys([*x.get('cibles', []), *s.get('cibles', [])]))
    marque = f' Lot {NOM} : '
    if marque not in x.get('notes', ''): x['notes'] = x.get('notes', '') + marque + str(s.get('note') or s.get('usage') or 'cibles ajoutées') ; cp += 1
if aj or cp:
    maj, mi = reg['metadata']['version'].split('.'); reg['metadata']['version'] = f'{maj}.{int(mi) + 1}'
ecrire(RP, reg, retrait(RP))

# --- 5. copies et rapport ---
D = DATA / 'sources' / 'deltas_ether'
ecrire(D / f'{AUJ}_{NOM}_transitions_ether.json', {'note': f'Copie fidèle de 01_lots/{NOM}/atlas_{NOM}_transitions.json (Ether), sous la clé proposition_ether pour que le validateur ne la lise pas comme un lot.', 'proposition_ether': tr})
ecrire(D / f'{AUJ}_{NOM}_sources_delta.json', delta)
rap = {'lot': NOM, 'date': AUJ, **bilan, 'nouvelles_entites': len(ne['entites']), 'traces': len(geo['features']),
       'sources_ajoutees': aj, 'sources_completees': cp, 'registre': reg['metadata']['version'], 'erreurs': erreurs}
ecrire((pathlib.Path(a.essai) if a.essai else R) / 'outils' / 'chronologie' / 'rapports' / f'{AUJ}_{NOM}.json', rap)
print(json.dumps(rap, ensure_ascii=False))
