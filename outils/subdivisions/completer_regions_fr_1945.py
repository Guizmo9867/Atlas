"""Complète les régions d'Angers, Orléans et Poitiers (lot REGIONS_FR_1945 d'Ether, 30/12/2026).
Contour = union des départements déjà dessinés (TRF-GIS 1940, CC BY 4.0), raccordée aux régions voisines déjà en place.
Usage : python3 outils/subdivisions/completer_regions_fr_1945.py <delta des sources d'Ether>"""
import json, sys, pathlib
from shapely.geometry import shape, mapping
from shapely.ops import unary_union
from shapely import set_precision
R = pathlib.Path(__file__).resolve().parents[2]
P = R / 'data/snapshot0/subdivisions_2-FR.json'
G = R / 'data/geometries/snapshot0'
AJOUTS = {
  'angers': (['37'], ['src-ad49-30w117-debre-1945-02-23', 'src-rdvh-debre-region-angers'], "Indre-et-Loire comprise pendant le mandat de Michel Debré (10/08/1944 – avril 1945) ; acte de réunion non retrouvé."),
  'orleans': (['18'], ['src-ad45-andre-mars-orleans-1945-05-08'], "Cher compris pendant le mandat d'André Mars ; acte de réunion non retrouvé. Indre dans Limoges."),
  'poitiers': (['16', '86'], ['src-ad86-106w-commissariat-poitiers'], "Unité de la Charente et de la Vienne rétablie par arrêté du commissaire de Poitiers du 12/09/1944."),
}
d = json.loads(P.read_text(encoding='utf-8')); E = {e['entite_id']: e for e in d['entites']}
deps = {e['etats'][0]['proprietes'].get('code'): e for e in d['entites'] if e['etats'][0]['proprietes'].get('niveau') == 2}
lire = lambda ref: json.loads((G / f'{ref}.geojson').read_text(encoding='utf-8'))
geo = lambda ref: shape(lire(ref)['geometry']).buffer(0)
regs = {i: geo(e['etats'][0]['geometrie_ref']) for i, e in E.items() if '-commissariat-' in i and e['etats'][0].get('geometrie_ref') and i.split('commissariat-')[1] not in AJOUTS}
occupe = unary_union(list(regs.values()))
zones_voisines = unary_union([geo(x['etats'][0]['geometrie_ref']) for x in deps.values() if x['etats'][0]['proprietes'].get('parent_id') in regs])
for nom, (codes, sources, note) in AJOUTS.items():
    rid = f'subdivision-fr-commissariat-{nom}'; s = E[rid]['etats'][0]; p = s['proprietes']
    p['departements_codes_etablis'] = sorted(set(p['departements_codes_etablis']) | set(codes))
    p.update(composition_complete_documentee=True, departements_candidats_non_valides=[], note=note)
    p['reserves'] = [r for r in p['reserves'] if r != 'R2FR-03']
    dates = [x for x in s['sources'] if x['source_id'] not in sources]
    s['sources'] = dates + [{'source_id': x, 'locator': 'voir la fiche de la source', 'usage': 'composition de la région au 1er janvier 1945'} for x in sources]
    for c in codes:
        q = deps[c]['etats'][0]; q['proprietes']['parent_id'] = rid
        q['proprietes']['reserves'] = [r for r in q['proprietes'].get('reserves', []) if r != 'R2FR-03']
        q['sources'] = [x for x in q['sources'] if x['source_id'] not in sources] + [{'source_id': x, 'locator': 'voir la fiche de la source', 'usage': 'rattachement à la région au 1er janvier 1945'} for x in sources]
    u = unary_union([geo(deps[c]['etats'][0]['geometrie_ref']) for c in p['departements_codes_etablis']])
    # petits vides et recouvrements dus aux deux simplifications (400 m et 600 m) : on s'aligne sur la région voisine déjà dessinée
    vides = u.buffer(0.012).intersection(zones_voisines).difference(occupe).buffer(0)
    grille = lambda x: set_precision(x, 1e-5)
    u = grille(grille(unary_union([u, vides])).difference(grille(occupe)))
    u = grille(u.buffer(-3e-4, join_style='mitre').buffer(3e-4, join_style='mitre').difference(occupe)) # retire les languettes de quelques mètres
    pol = [x for x in (u.geoms if u.geom_type == 'MultiPolygon' else [u]) if x.geom_type == 'Polygon' and x.area > 2e-5]
    pol = [type(x)(x.exterior, [r for r in x.interiors if type(x)(r).area > 1e-3]) for x in pol]
    arr = lambda c: [[round(x, 5), round(y, 5)] for x, y in c]
    m = [[arr(x.exterior.coords)] + [arr(r.coords) for r in x.interiors] for x in pol]
    ref = f'geom-{rid}-1945-01-01'
    modele = lire('geom-subdivision-fr-commissariat-dijon-1945-01-01')['properties']
    pr = {**modele, 'geometry_id': ref, 'entite_id': rid, 'date_creation': '2026-12-30', 'script': 'outils/subdivisions/completer_regions_fr_1945.py', 'auteur': 'Ether (composition), Claude (tracé)', 'reserves': ['R2FR-01'],
      'sources': [{'source_id': 'src-trfgis-departements-1940', 'locator': 'union des départements ' + ', '.join(p['departements_codes_etablis']), 'usage': 'tracé reconstitué (millésime 1940)'}] + [{'source_id': x, 'locator': 'composition de la région', 'usage': 'liste des départements'} for x in sources],
      'operations': ['Union des départements déjà simplifiés à 400 m', 'Raccord aux régions voisines déjà dessinées (Claude, 30/12/2026)']}
    g = {'type': 'Polygon', 'coordinates': m[0]} if len(m) == 1 else {'type': 'MultiPolygon', 'coordinates': m}
    (G / f'{ref}.geojson').write_text(json.dumps({'type': 'Feature', 'geometry': g, 'properties': pr}, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    s['geometrie_ref'] = ref
    print(nom, p['departements_codes_etablis'], g['type'], len(m), sum(len(r) for x in m for r in x), 'valide', shape(g).is_valid, 'recouvre', round(shape(g).intersection(occupe).area, 6))
P.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
# Sources
F = R / 'data/sources/atlas_registre_sources.json'; r = json.loads(F.read_text(encoding='utf-8')); connus = {x['source_id'] for x in r['sources']}
delta = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')); L = next(v for v in delta.values() if isinstance(v, list) and v and 'source_id' in v[0]) if isinstance(delta, dict) else delta
relues = {'src-ad86-106w-commissariat-poitiers', 'src-ad45-andre-mars-orleans-1945-05-08'}
utiles = {x for v in AJOUTS.values() for x in v[1]} | {'src-ad34-1000w335-epuration-region-montpellier'}
for x in L:
    if x['source_id'] in utiles and x['source_id'] not in connus:
        x = {k: v for k, v in x.items()}; x['verification_claude'] = 'ok' if x['source_id'] in relues else 'non_verifiee'; r['sources'].append(x)
if 'src-rdvh-debre-region-angers' not in connus:
    r['sources'].append({'source_id': 'src-rdvh-debre-region-angers', 'titre': "Gouverner en temps d'exception : Michel Debré, commissaire de la République pour la région d'Angers", 'institution': "Rendez-vous de l'histoire, Blois", 'url': 'https://rdv-histoire.com/programme/gouverner-en-temps-dexception-michel-debre-commissaire-de-la-republique-pour-la-region', 'niveau': 'B', 'locator': 'Présentation de la conférence, liste des cinq départements', 'cibles': ['subdivision-fr-commissariat-angers', 'subdivision-fr-indre-et-loire'], 'type_source': 'publication_institutionnelle', 'date_consultation': '2026-12-30', 'usages_atlas': ["Composition de la région d'Angers à la Libération."], 'notes': 'Ajoutée par Claude pour confirmer la proposition d’Ether.', 'zones': ['FR'], 'periode_couverte': ['1944', '1945'], 'priorite_relecture': 'normale', 'verification_claude': 'ok'})
r['metadata']['version'] = '1.62'
F.write_text(json.dumps(r, ensure_ascii=False, indent=1) + '\n', encoding='utf-8'); print(len(r['sources']) - len(connus), 'sources ajoutées')
