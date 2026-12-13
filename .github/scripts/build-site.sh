#!/usr/bin/env bash
# Stellt die Seite für GitHub Pages zusammen (kein Build der App, nur Dateien kopieren):
#   _site/        = letztes freigegebenes Release (Beta)
#   _site/alpha/  = aktueller Stand von main (Alpha)
# Schreibt je Kanal version.js und prüft das Release (CHANGELOG-Abschnitt, dosen.js nur mit MINOR).
#
# Umgebung:
#   BETA_TAG   Tag des Releases (Standard: neuestes veröffentlichtes GitHub-Release, per gh)
#   OUT        Zielordner (Standard: _site)
set -euo pipefail
OUT="${OUT:-_site}"
SEMVER='^v[0-9]+\.[0-9]+\.[0-9]+$'

if [ -z "${BETA_TAG:-}" ]; then
  BETA_TAG="$(gh api "repos/${GITHUB_REPOSITORY}/releases/latest" --jq .tag_name)"
fi
[[ "$BETA_TAG" =~ $SEMVER ]] || { echo "::error::Release-Tag '$BETA_TAG' hat nicht die Form vX.Y.Z"; exit 1; }
VER="${BETA_TAG#v}"
echo "Beta = $BETA_TAG"

# --- Prüfungen für das Release ---
if ! git show "$BETA_TAG:CHANGELOG.md" | grep -Eq "^## ${VER//./\\.}( |$)"; then
  echo "::error::CHANGELOG.md im Release $BETA_TAG hat keinen Abschnitt '## $VER – Datum'. Beta wird nicht ausgeliefert."
  exit 1
fi
PREV="$(git tag -l 'v*' --sort=-v:refname | grep -E "$SEMVER" | awk -v t="$BETA_TAG" 'f{print;exit} $0==t{f=1}')"
if [ -n "$PREV" ] && ! git diff --quiet "$PREV" "$BETA_TAG" -- dosen.js; then
  IFS=. read -r a1 b1 _ <<<"${PREV#v}"; IFS=. read -r a2 b2 _ <<<"$VER"
  if [ "$a1" = "$a2" ] && [ "$b1" = "$b2" ]; then
    echo "::error::dosen.js hat sich seit $PREV geändert, $BETA_TAG ist aber nur ein PATCH. Dosisänderungen brauchen eine neue MINOR-Version."
    exit 1
  fi
  echo "Hinweis: dosen.js geändert seit $PREV."
fi

copy_tree() {  # $1 = Git-Ref oder leer (Arbeitsstand), $2 = Ziel
  mkdir -p "$2"
  if [ -n "$1" ]; then git archive "$1" | tar -x -C "$2"; else git ls-files -z | xargs -0 -I{} cp --parents {} "$2"; fi
  rm -rf "$2/.github" "$2/tests" "$2/docs/ENTWICKLUNG.md" "$2/CLAUDE.md"   # Kurzanleitung (docs/*.pdf) wird mit ausgeliefert
}
iso() { TZ=Europe/Berlin git log -1 --format=%cd --date=format-local:%Y-%m-%dT%H:%M "$1"; }

rm -rf "$OUT"
# Beta
copy_tree "$BETA_TAG" "$OUT"
printf "// Automatisch erzeugt.\nself.VN_BUILD = { kanal: 'beta', version: '%s', nach: null, commit: '%s', datum: '%s' };\n" \
  "$VER" "$(git rev-parse --short "$BETA_TAG^{commit}")" "$(iso "$BETA_TAG^{commit}")" > "$OUT/version.js"
# Alpha
copy_tree "" "$OUT/alpha"
printf "// Automatisch erzeugt.\nself.VN_BUILD = { kanal: 'alpha', version: null, nach: '%s', commit: '%s', datum: '%s' };\n" \
  "$VER" "$(git rev-parse --short HEAD)" "$(iso HEAD)" > "$OUT/alpha/version.js"
sed -i 's/"name": "[^"]*"/"name": "VetNarkose ALPHA (nur Test)"/; s/"short_name": "[^"]*"/"short_name": "VN ALPHA"/; s/"theme_color": "[^"]*"/"theme_color": "#c1121f"/' "$OUT/alpha/manifest.webmanifest"
echo "Fertig: Beta $VER, Alpha $(git rev-parse --short HEAD)"
