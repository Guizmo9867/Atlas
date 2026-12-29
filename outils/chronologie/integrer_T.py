"""Intègre un lot de TRACÉS (série T) livré par Ether dans 01_lots/T<période>/.
Écrit le 27/12/2026 pour T1945-1949 (demande de Guizmo : redessiner les frontières avant d'avancer).

Un lot T ne crée ni état, ni date, ni entité : il pose seulement un tracé (geometrie_ref) sur des états existants.

Usage (racine du dépôt) :
  python3 outils/chronologie/integrer_T.py <dossier du lot> [--verif <relecture Claude>] [--essai <dossier copie>]

Ce que fait l'outil (idempotent) :
  1. affectations (atlas_T…_affectations.json) : pour chaque état listé, pose geometrie_ref = geometry_id ;
     refuse un état introuvable ou qui a déjà un autre tracé ;
  2. tracés → data/geometries/chronologie/<geometry_id>.geojson (statut provisoire_*) ;
  3. sources → registre (ajout, ou complément des cibles) ;
  4. copie de la livraison dans data/sources/deltas_ether/ et rapport dans outils/chronologie/rapports/.
Il s'arrête sans rien écrire sur une erreur bloquante.

Lots R (contours redessinés par l'Atlas, 29/12/2026) : si la livraison contient atlas_<lot>_remplacements.json, l'ancien
tracé listé est détaché de l'état après contrôle de son empreinte (sha256), puis remplacé. Le fichier de l'ancien tracé
reste dans data/geometries ; l'ancienne référence et ses fenêtres sont gardées dans trace_lot.remplace.
Si une affectation porte fenetre_proposee et que l'état n'a pas de fin connue (ou remplace un tracé), elle devient affichage_trace.
"""
import argparse, datetime, hashlib, json, pathlib, shutil, sys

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
    lignes = open(p, encoding='utf-8').read().split('\n')
    l = next((x for x in lignes[1:] if x.strip()), '')
    return len(l) - len(l.lstrip(' ')) or None
ecrire = lambda p, d, ind=1: (p.parent.mkdir(parents=True, exist_ok=True), p.write_text(json.dumps(d, ensure_ascii=False, indent=ind) + '\n', encoding='utf-8'))
erreurs, bilan = [], {'etats_traces': 0, 'deja_poses': 0}

aff = lire(LOT / f'atlas_{NOM}_affectations.json')['affectations']
geo = lire(LOT / 'geometries' / f'atlas_{NOM}_geometries_proposees.geojson')
delta = lire(LOT / f'atlas_registre_sources_{NOM}_delta.json')
verif = {r['id']: r for r in lire(a.verif)['resultats']} if a.verif else {}
P_REMP = LOT / f'atlas_{NOM}_remplacements.json'
remp = {(x['entite_id'], x['etat_id']): x for x in lire(P_REMP)['remplacements']} if P_REMP.exists() else {}
ids_geo = {f['properties']['geometry_id'] for f in geo['features']}

# --- 1. affectations : entités du Snapshot 0 et des lots S (data/chronologie) ---
fichiers = {p: lire(p) for p in [*sorted((DATA / 'snapshot0').glob('*.json')), *sorted((DATA / 'chronologie').glob('*_nouvelles_entites.json'))]}
ou = {}
for p, d in fichiers.items():
    for e in d.get('entites', []):
        if e['entite_id'] in ou: erreurs.append(f"{e['entite_id']} : identifiant en double")
        ou[e['entite_id']] = (p, e)
modifies = set()
for x in aff:
    if x['geometry_id'] not in ids_geo: erreurs.append(f"{x['geometry_id']} : tracé absent du GeoJSON"); continue
    if x['entite_id'] not in ou: erreurs.append(f"{x['entite_id']} : entité introuvable"); continue
    p, e = ou[x['entite_id']]
    for eid in x['etat_ids']:
        st = next((s for s in e['etats'] if s['etat_id'] == eid), None)
        if not st: erreurs.append(f"{x['entite_id']}/{eid} : état introuvable"); continue
        if st.get('geometrie_ref') == x['geometry_id']: bilan['deja_poses'] += 1; continue
        ancien = None; rp = remp.get((x['entite_id'], eid))
        if rp and st.get('geometrie_ref') == rp['ancien'] and rp['nouveau'] == x['geometry_id']:
            if hashlib.sha256((DATA / rp['fichier']).read_bytes()).hexdigest() != rp['sha256']: erreurs.append(f"{rp['ancien']} : empreinte différente, remplacement refusé"); continue
            if st.get('variantes_trace'): erreurs.append(f"{x['entite_id']}/{eid} : a des variantes_trace, remplacement refusé"); continue
            ancien = {'geometrie_ref': st.pop('geometrie_ref'), 'affichage_trace': st.pop('affichage_trace', None)}
            bilan['remplaces'] = bilan.get('remplaces', 0) + 1
        if st.get('geometrie_ref') or st.get('geometrie'): erreurs.append(f"{x['entite_id']}/{eid} : a déjà le tracé {st.get('geometrie_ref')}"); continue
        st['geometrie_ref'] = x['geometry_id']
        st['trace_lot'] = {'lot': NOM, 'sources': x.get('sources', []), 'motif': x.get('motif') or x.get('justification', '')}
        if ancien: st['trace_lot']['remplace'] = ancien
        fp = x.get('fenetre_proposee')
        if fp and (ancien or not (st.get('valid_to') or {}).get('date')):
            jour = lambda d: d + '-01' if len(d) == 7 else d
            debut = max(jour(fp['du']), jour((st.get('valid_from') or {}).get('date') or fp['du']))
            st['affichage_trace'] = {'lot': NOM, 'fenetres': [{'du': debut, 'au': jour(fp['au_exclu'])}], 'nature': 'Période couverte par le contour redessiné ; ensuite, tracé repris.'}
        bilan['etats_traces'] += 1; modifies.add(p)
if erreurs:
    print('✗ Erreurs bloquantes, rien n’est écrit :'); [print('  -', m) for m in erreurs]; sys.exit(1)
for p in modifies: ecrire(p, fichiers[p], retrait(p))

# --- 2. tracés ---
G = DATA / 'geometries' / 'chronologie'
for f in geo['features']:
    p = dict(f['properties'])
    p['statut'] = 'provisoire_' + str(p.get('statut') or 'ohm')
    p['sources'] = [s if isinstance(s, dict) else {'source_id': s, 'usage': 'tracé'} for s in p.get('sources') or []]
    if isinstance(p.get('operations'), str): p['operations'] = [p['operations']]
    p.setdefault('operations', []); p['integre_par'] = f'Claude, {AUJ} (lot {NOM})'
    ecrire(G / f"{p['geometry_id']}.geojson", {'type': 'Feature', 'geometry': f['geometry'], 'properties': p}, None)

# --- 3. sources (même règle que integrer_S.py) ---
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
    if not x:  # complément d'une source absente du registre : on l'ajoute comme une nouvelle
        v = verif.get(s['source_id'], {'statut': 'non_verifiee', 'commentaire': 'pas encore relue par Claude'})
        fiche = {k: val for k, val in s.items() if k not in ('note',)}; fiche['verification_claude'] = v['statut']
        fiche['notes'] = f"Proposée par Ether (lot {NOM}, complément sans fiche antérieure). {s.get('note', '')}".strip()
        reg['sources'].append(fiche); par[s['source_id']] = fiche; aj += 1; continue
    x['cibles'] = list(dict.fromkeys([*x.get('cibles', []), *s.get('cibles', [])]))
    marque = f' Lot {NOM} : '
    if marque not in x.get('notes', ''): x['notes'] = x.get('notes', '') + marque + str(s.get('note') or s.get('usage') or 'cibles ajoutées'); cp += 1
if aj or cp:
    maj, mi = reg['metadata']['version'].split('.'); reg['metadata']['version'] = f'{maj}.{int(mi) + 1}'
ecrire(RP, reg, retrait(RP))

# --- 4. copies et rapport ---
D = DATA / 'sources' / 'deltas_ether'
ecrire(D / f'{AUJ}_{NOM}_affectations_ether.json', {'note': f'Copie fidèle de 01_lots/{NOM}/atlas_{NOM}_affectations.json (Ether), sous la clé proposition_ether.', 'proposition_ether': aff})
ecrire(D / f'{AUJ}_{NOM}_sources_delta.json', delta)
rap = {'lot': NOM, 'date': AUJ, **bilan, 'traces': len(geo['features']), 'sources_ajoutees': aj, 'sources_completees': cp, 'registre': reg['metadata']['version'], 'erreurs': erreurs}
ecrire((pathlib.Path(a.essai) if a.essai else R) / 'outils' / 'chronologie' / 'rapports' / f'{AUJ}_{NOM}.json', rap)
print(json.dumps(rap, ensure_ascii=False))
