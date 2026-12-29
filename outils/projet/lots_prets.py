"""Liste les lots prêts pour Claude dans le dossier d'échange, et met de côté les lots en MODE MANUEL.
Écrit le 25/12/2026 (réponse à la note d'Ether POUR_CLAUDE_2026-12-25_SERIE_S.md, §1).

Usage : python3 outils/projet/lots_prets.py <dossier d'échange> [--signaler]

Un lot est prêt si PRET_ether.md est plus récent que PRET_claude.md (ou s'il n'y a pas de PRET_claude.md).
Il est MANUEL (jamais intégré par la boucle) si son STATUT.json dit "mode": "manuel" ou
"integration_automatique_autorisee": false — ou, pour un lot de la série S (dossier S…), si STATUT.json manque
ou ne dit pas explicitement "integration_automatique_autorisee": true (en cas de doute : manuel).
Un lot manuel prêt est signalé UNE seule fois : avec --signaler, l'outil écrit le fichier de Claude
`claude_signalement_manuel.txt` dans le dossier du lot ; tant que PRET_ether.md n'est pas plus récent que ce fichier,
le lot reste silencieux. Sortie : une ligne JSON par lot prêt {lot, action: integrer | signaler | silence}.
"""
import json, pathlib, sys, datetime

d = pathlib.Path(sys.argv[1]) / '01_lots'
signaler = '--signaler' in sys.argv
m = lambda p: p.stat().st_mtime if p.exists() else None
for lot in sorted(x for x in d.iterdir() if x.is_dir()):
    pe, pc = m(lot / 'PRET_ether.md'), m(lot / 'PRET_claude.md')
    if pe is None or (pc is not None and pc >= pe): continue
    try: st = json.load(open(lot / 'STATUT.json', encoding='utf-8'))
    except Exception: st = None
    auto = (st or {}).get('integration_automatique_autorisee')
    manuel = bool(st and (st.get('mode') == 'manuel' or auto is False)) or (lot.name.startswith(('S', 'TEST_FICHE', 'FICHE')) and auto is not True)  # S : squelette ; FICHE : un pays et une année
    if not manuel:
        action = 'integrer'
    else:
        marque = lot / 'claude_signalement_manuel.txt'
        if m(marque) is not None and m(marque) >= pe:
            action = 'silence'
        else:
            action = 'signaler'
            if signaler:
                marque.write_text(f"Lot manuel signalé par Claude le {datetime.datetime.now().astimezone():%d/%m/%Y %H:%M} : "
                                  "rien n'est intégré automatiquement ; intégration en conversation avec Guizmo.\n", encoding='utf-8')
    print(json.dumps({'lot': lot.name, 'action': action, 'statut': 'absent' if st is None else 'present'}, ensure_ascii=False))
