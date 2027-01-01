"""Ajoute au registre les sources utilisées par les contours (sans toucher aux autres). Usage : from registre import ajouter."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[2] / 'data/sources/atlas_registre_sources.json'
def ajouter(L):
    t = F.read_text(encoding='utf-8'); d = json.loads(t); ids = {s['source_id']: n for n, s in enumerate(d['sources'])}
    for s in L:
        s = {'niveau': 'A', 'type_source': 'donnees_geographiques_officielles', 'date_consultation': '2027-01-01', 'periode_couverte': [], 'usages_atlas': ['subdivisions_snapshot0'], 'cibles': [], 'locator': '', 'archive_locale': None, 'verification_claude': 'ok', **s}
        if s['source_id'] in ids: d['sources'][ids[s['source_id']]].update(s)
        else: d['sources'].append(s)
    ind = len(t.split('\n')[1]) - len(t.split('\n')[1].lstrip()); F.write_text(json.dumps(d, ensure_ascii=False, indent=ind) + ('\n' if t.endswith('\n') else ''), encoding='utf-8')
