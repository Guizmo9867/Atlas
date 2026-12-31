#!/bin/bash
# Envoi d'un lot de fichiers préparé dans le cloud. Usage, sur le PC : bash outils/envoi.sh <archive.tar.gz> "<message>" <commit de départ>
# Refuse d'écraser un fichier qu'une autre conversation a changé depuis le commit de départ. N'envoie que les fichiers de l'archive.
cd "$HOME/mnt/GitHub--Atlas" || exit 1
A="$HOME/mnt/Desktop--Atlas/_to_delete/$1"; BASE="${3:?commit de départ manquant}"; G="bash .git/claude_git.sh"
mapfile -t F < <(tar tzf "$A" | grep -v '/$' | grep -vE '^/|(^|/)\.\.(/|$)|^\.git/')
[ ${#F[@]} -gt 0 ] || { echo "archive vide"; exit 1; }
$G cat-file -e "$BASE^{commit}" 2>/dev/null || { echo "ARRÊT : commit de départ inconnu"; exit 1; }
C=$($G diff --name-only "$BASE" -- "${F[@]}")
[ -z "$C" ] || { echo "ARRÊT : changé entre-temps par une autre conversation, à reprendre :"; echo "$C"; exit 2; }
S=$(mktemp -d); for f in "${F[@]}"; do [ -f "$f" ] && mkdir -p "$S/$(dirname "$f")" && cp "$f" "$S/$f"; done
python3 - "$A" "${F[@]}" <<'P'
import tarfile,os,sys
t=tarfile.open(sys.argv[1])
for n in sys.argv[2:]:
    m=t.getmember(n)
    if m.isfile(): os.makedirs(os.path.dirname(n) or '.',exist_ok=True); open(n,'wb').write(t.extractfile(m).read())
P
if ! node app/scripts/validate-data.mjs > /tmp/v.log 2>&1; then
  tail -5 /tmp/v.log; for f in "${F[@]}"; do [ -f "$S/$f" ] && cat "$S/$f" > "$f"; done
  echo "ARRÊT : le validateur a une erreur, fichiers remis comme avant (les fichiers nouveaux restent, non envoyés)"; exit 1
fi
tail -1 /tmp/v.log
$G add -- "${F[@]}"
$G commit -q -m "$2

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" -- "${F[@]}"
$G push origin HEAD:main 2>&1 | tail -1
for l in $(find .git -maxdepth 1 -name '*.lock'); do mv "$l" ".git/stale-$(date +%s%N)-$(basename "$l")"; done
cp docs/REPRISE.md "$HOME/mnt/Desktop--Atlas/00_REPRISE.md"
$G log --oneline -1
