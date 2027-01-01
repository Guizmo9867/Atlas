"""Crée le lot de régions d'un pays (fiches et contours) à partir de morceaux assemblés selon les dates de loi (01/01/2027).
Un morceau est dessiné une seule fois ; une région = une liste de morceaux à chaque date ; une limite qui ne bouge pas reste identique."""
import json
from regions import *
def nettoyer(C, seuil=600, part=0.35):
    """C en mètres. Les petits bouts détachés d'un morceau (< seuil km²) vont au voisin qui les entoure le plus (au moins `part` de leur contour) ; les vraies îles restent."""
    for tour in range(3):
        bouge = 0
        for k in list(C):
            L = sorted(polys(C[k]), key=lambda x: -x.area)
            for x in L[1:]:
                if x.area > seuil * 1e6: continue
                z = x.buffer(300); v = {q: C[q].intersection(z).area for q in C if q != k and shapely.dwithin(C[q], x, 300)}
                if not v: continue
                q = max(v, key=v.get)
                if sum(v.values()) < part * (z.area - x.area): continue
                C[q] = surf(shapely.union(C[q], x.buffer(1), grid_size=.1)); C[k] = surf(shapely.difference(C[k], x.buffer(1), grid_size=.1)); bouge += 1
        print('nettoyage', bouge)
        if not bouge: break
    return C
def assembler(M, cles, pays):
    g = shapely.union_all([M[k] for k in cles], grid_size=1e-5).intersection(pays, grid_size=1e-5)
    return MultiPolygon([Polygon(x.exterior, [h for h in x.interiors if Polygon(h).area > 3e-5]) for x in polys(g) if x.area > 2e-6])
def publier(code, parent, souv, M, frontieres, regions, props, sources, note_lot, debut='1945-01-01', seuil=1.0, essai=False, officiel=None, echelon=1):
    """M : {morceau: géométrie en degrés}. frontieres : [(date, contour du pays)].
    regions : [(id court, nom, terme local, [(date, morceaux ou None si la région finit, note, [sources])])]."""
    ents = []; vide = {'date': '', 'precision': 'inconnue'}; ex = lambda d: {'date': d, 'precision': 'exacte'}
    pays = lambda d: [g for x, g in frontieres if x <= d][-1]; actif = {}
    for rid, nom, terme, et, *plus in regions:
        ech, par = plus[0] if plus else (echelon, parent)   # (échelon, parent) pour une région à l'intérieur d'une autre
        eid = f'subdivision-{code}-{rid}'; fin = next((d for d, k, *_ in et if k is None), None); et = [e for e in et if e[1] is not None]; d0 = et[0][0]
        dates = sorted({e[0] for e in et} | {d for d, _ in frontieres if d > d0 and (not fin or d < fin)}); etats = []; prec = None
        for d in dates:
            cles, note, src = [e[1:4] for e in et if e[0] <= d][-1]; loi = any(e[0] == d for e in et); g = assembler(M, cles, pays(d))
            if prec is not None and km2(g.symmetric_difference(prec)) < (seuil if loi else 12):
                if not loi: continue
                ref = etats[-1]['geometrie_ref']
            else: ref = f'geom-{eid}-{d}' if essai else ecrire(eid, g, d, {**props, 'sources': props['sources'] + [s for s in src if s['source_id'] not in {x['source_id'] for x in props['sources']}]}); prec = g
            if etats: etats[-1]['valid_to'] = ex(d)
            if not loi: note = 'La frontière du pays change à cette date ; la région la suit.'
            etats.append({'etat_id': f'etat-{len(etats) + 1:02}', 'valid_from': ex(d), 'valid_to': vide, 'statut': 'contour_reconstitue_par_l_atlas', 'proprietes': {'nom': nom, 'niveau': ech, 'echelon': ech, 'parent_id': par, 'souverainete_id': souv, 'statut_administratif': terme, 'note': note}, 'sources': list(src) + [s for s in sources if s['source_id'] not in {x['source_id'] for x in src}], 'geometrie_ref': ref}); actif.setdefault(d, {})
        if fin: etats[-1]['valid_to'] = ex(fin)
        ents.append({'entite_id': eid, 'type_entite': 'subdivision', 'nom': nom, 'nom_court': nom, 'etats': etats, 'relations': []})
        print(f"{rid:26}", ' → '.join(f"{s['valid_from']['date']} {km2(assembler(M, [e[1] for e in et if e[0] <= s['valid_from']['date']][-1], pays(s['valid_from']['date']))):.0f}" for s in etats), f'→ fin {fin}' if fin else '')
    for d in sorted({e[0] for r in regions for e in r[3]} | {x for x, _ in frontieres}):
        L = [assembler(M, [e[1] for e in r[3] if e[0] <= d][-1], pays(d)) for r in regions if len(r) == 4 and r[3][0][0] <= d and [e[1] for e in r[3] if e[0] <= d][-1] is not None]
        u = shapely.union_all(L, grid_size=1e-5); print('  ', d, len(L), 'régions | vide', round(km2(pays(d).difference(u)), 1), '| dehors', round(km2(u.difference(pays(d))), 1), '| recouvrement', round(sum(km2(x) for x in L) - km2(u), 2), 'km2')
    if essai: return
    f = S0 / f'subdivisions_2-{code.upper()}.json'
    f.write_text(json.dumps({'metadata_lot': {'nom': f'snapshot0_subdivisions_2-{code.upper()}', 'date_reference': '1945-01-01', 'heure_reference': '00:00', 'version': '1.0', 'statut': 'fait_par_claude', 'date_integration': '2027-01-01', 'gabarit_source': 'gabarits/gabarit_entite_temporelle_atlas.json', 'note': note_lot, 'regles': ["échelon 1 = premier niveau sous l'État ; le terme local reste dans statut_administratif", 'une subdivision porte la souveraineté de droit ; le contrôle réel vient des territoires et des lignes de front', 'contours reconstitués par l’Atlas'], 'sans_trace': []}, 'entites': ents}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
