#!/usr/bin/env bash
# Glass Box check: checks a git repository against the Glass Box criteria,
# works out the level it reaches and compares it with the level its GLASSBOX.md claims.
#
# Usage:  glassbox-check.sh [repository-dir] [--svg FILE]
#   --svg FILE   also write the badge of the level reached to FILE
# Exit:   0 = the claim holds (or there is none yet), 1 = GLASSBOX.md claims more
#         than the repository shows, 2 = usage error
#
# A machine can only see whether evidence is there, not whether it is true.
# Needs only bash, git and grep. Code: MIT. https://github.com/thedivingshellyfish/glassbox

set -u
SITE="https://thedivingshellyfish.github.io/glassbox"
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
BADGES="$HERE/../static/badges"

dir=. svg=
while [ $# -gt 0 ]; do
  case $1 in
    --svg) svg=${2:-}; [ -n "$svg" ] || { echo "--svg needs a file name" >&2; exit 2; }; shift 2 ;;
    -h|--help) sed -n '2,10p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    -*) echo "unknown option: $1 (see --help)" >&2; exit 2 ;;
    *) dir=$1; shift ;;
  esac
done
case $svg in ''|/*) ;; *) svg="$PWD/$svg" ;; esac
cd "$dir" 2>/dev/null || { echo "not a directory: $dir" >&2; exit 2; }
git rev-parse --git-dir >/dev/null 2>&1 || { echo "not a git repository: $dir" >&2; exit 2; }

# ---- helpers: only files tracked by git are looked at -----------------------
MD=(':(icase)*.md' ':(exclude).github/**')   # templates are not statements
META=(':(icase)CITATION.cff' ':(icase)codemeta.json' 'DESCRIPTION' ':(icase)README*'
      ':(icase).zenodo.json' 'package.json' 'pyproject.toml')
LIC=('DESCRIPTION' 'package.json' ':(icase)CITATION.cff' 'pyproject.toml')   # plus the licence files below
found()    { git grep -qIE  -e "$1" -- "${@:2}" 2>/dev/null; }   # case-sensitive
where_i()  { git grep -lIiE -e "$1" -- "${@:2}" 2>/dev/null | head -n 1; }
file_like(){ git ls-files | grep -iE "$1" | head -n 1; }
heading()  { echo "^#{1,6} .*($1)"; }                          # a Markdown heading

# ---- GLASSBOX.md: which items are ticked, with a link as evidence ----------
gb=$(file_like '(^|/)GLASSBOX\.md$')
ticks=""      # e.g. " 1 2 3 3.1 3.2 3.3 4 5 "
if [ -n "$gb" ]; then
  ticks=" $(awk '
    function flush() { if (cur != "" && link) printf "%s ", cur; cur = ""; link = 0 }
    /^#/ { flush(); main = ""; next }
    /^- \[[ xX]\] \*\*[0-9]\./ {
      flush(); n = $0; sub(/^- \[[ xX]\] \*\*/, "", n); sub(/\..*/, "", n); main = n; sub_n = 0
      if ($0 ~ /^- \[[xX]\]/) cur = n }
    /^[ \t]+- \[[ xX]\]/ && main != "" {
      flush(); sub_n++; if ($0 ~ /\[[xX]\]/) cur = main "." sub_n }
    /\]\(|<https?:\/\// { link = 1 }
    END { flush() }' "$gb") "
fi
ticked() { case $ticks in *" $1 "*) return 0 ;; esac; return 1; }

# ---- the eight criteria ------------------------------------------------------
# state: ok = found in the repository, claim = ticked in GLASSBOX.md with a link
#        (cannot be checked by machine), no = missing
declare -a S N   # state and note per criterion
set_c() { S[$1]=$2; N[$1]=$3; }
either() { # n note-if-found found? -> ok, else claim if ticked, else no
  if [ "$3" = 1 ]; then set_c "$1" ok "$2"
  elif ticked "$1"; then set_c "$1" claim "ticked in $gb with evidence"
  else set_c "$1" no "$4"; fi
}

# 1 Imprint and accountability
f=$(where_i '^authors:|^Authors@R|^Maintainer:|"author"' "${META[@]}")
[ -z "$f" ] && f=$(where_i "$(heading 'imprint|impressum|legal notice|contact|kontakt')" "${MD[@]}")
either 1 "${f:-}" "$([ -n "$f" ] && echo 1 || echo 0)" \
  "no CITATION.cff authors and no imprint or contact section"

# 2 Open source: source files are in the repository
src=$(git ls-files | grep -viE '(\.md|^LICEN[CS]E.*|^COPYING.*|^\.github/.*|^\.gitignore)$' | wc -l | tr -d ' ')
either 2 "$src tracked source files" "$([ "$src" -gt 0 ] && echo 1 || echo 0)" "no source files in the repository"

# 3 Public repository with history, plus AI disclosure, reflection, how it is checked
commits=$(git rev-list --count HEAD 2>/dev/null || echo 0)
vis="visibility not checked (runs locally)"
if [ -n "${GITHUB_EVENT_PATH:-}" ] && [ -f "$GITHUB_EVENT_PATH" ]; then
  if grep -qE '"private": *true' "$GITHUB_EVENT_PATH"; then vis=private
  elif grep -qE '"private": *false' "$GITHUB_EVENT_PATH"; then vis=public; fi
fi
ai=$(file_like '(^|/)(AI|KI)[_-]?(DISCLOSURE|USE|OFFENLEGUNG|NUTZUNG)\.md$')
[ -z "$ai" ] && ai=$(where_i "$(heading 'ai disclosure|use of ai|ai use|ai[- ]assist|with ai|generative ai|ki-offenlegung|ki-nutzung|ki-unterstützung|mit ki|einsatz von ki')" "${MD[@]}")
refl=$(where_i "$(heading 'reflect|reflexion|ethic|ethik')" "${MD[@]}")
chk=$(where_i "$(heading 'how .*(checked|reviewed|tested)|code review|peer review|review process|quality assurance|testing|wie .*geprüft|qualitätssicherung')" "${MD[@]}")
if [ -z "$chk" ]; then   # tests and CI in the repository are evidence too
  t=$(git ls-files | grep -iE '^(tests?|spec|__tests__)/' | head -n 1)
  w=$(git ls-files | grep -E '^\.(github/workflows|gitlab-ci|forgejo/workflows|woodpecker)' | head -n 1)
  [ -n "$t" ] && chk="${t%%/*}/"; [ -n "$w" ] && chk="${chk:+$chk + }CI"
fi
sub_ok() { [ -n "$1" ] || ticked "$2"; }
missing3=""
sub_ok "$ai"   3.1 || missing3="$missing3, AI disclosure"
sub_ok "$refl" 3.2 || missing3="$missing3, ethics reflection"
sub_ok "$chk"  3.3 || missing3="$missing3, how the code is checked"
if [ "$vis" = private ]; then set_c 3 no "the repository is private"
elif [ "$commits" -lt 1 ]; then set_c 3 no "no commit history"
elif [ -n "$missing3" ]; then set_c 3 no "missing: ${missing3#, }"
else
  how="history, ${ai:-AI disclosure ticked}"; [ "$vis" = public ] && how="public, $how"
  if [ -n "$ai" ] && [ -n "$refl" ] && [ -n "$chk" ]; then set_c 3 ok "$how"
  else set_c 3 claim "$how; partly ticked in $gb"; fi
fi

# 4 Free licences (needs a licence file or field; nothing non-free)
free='Permission is hereby granted|(^|[^A-Za-z])(MIT|ISC|BSD|0BSD|CC0|EUPL|MPL|[AL]?GPL)([^A-Za-z]|$)|Apache[- ]License|Apache-2|GNU (Affero |Lesser |Library )?General Public|Mozilla Public|Creative Commons (Zero|Attribution)|CC[- ]BY|Unlicense|zlib|Artistic License|Boost Software|Blue ?Oak'
nonfree='NonCommercial|NoDerivatives|CC[- ]BY[- ]N[CD]|Commons Clause|Business Source|BUSL|Elastic License|SSPL|Server Side Public|PolyForm'
LF=(); while IFS= read -r f; do LF+=("$f"); done < <(git ls-files | grep -iE '^(LICEN[CS]E|COPYING)[^/]*$|^LICENSES/')
[ ${#LF[@]} -gt 0 ] && LIC+=("${LF[@]}")
lf=""; [ ${#LF[@]} -gt 0 ] && lf=$(git grep -lIE -e "$free" -- "${LF[@]}" 2>/dev/null | head -n 1)   # licence files first
[ -z "$lf" ] && lf=$(git grep -lIE -e "$free" -- "${LIC[@]}" 2>/dev/null | head -n 1)
if found "$nonfree" "${LIC[@]}"; then set_c 4 no "a non-free licence term was found ($(git grep -lIE -e "$nonfree" -- "${LIC[@]}" | head -n 1))"
elif [ -n "$lf" ]; then set_c 4 ok "$lf"
else set_c 4 no "no free licence found in LICENSE, COPYING or package metadata"; fi

# 5 No paywall, no data trading: only the project can say so
if ticked 5; then set_c 5 claim "ticked in $gb with evidence"
else set_c 5 no "not ticked in GLASSBOX.md (cannot be checked by machine)"; fi

# 6 Privacy first: a privacy or network statement
p=$(file_like '(^|/)PRIVACY[^/]*\.md$')
[ -z "$p" ] && p=$(where_i "$(heading 'privacy|datenschutz|data protection|telemetr|network (access|requests|traffic|connections)|netzwerk(zugriff|verbindung|anfragen)')" "${MD[@]}")
either 6 "${p:-}" "$([ -n "$p" ] && echo 1 || echo 0)" "no privacy or network statement found"

# 7 ORCID
orcid='[0-9]{4}-[0-9]{4}-[0-9]{4}-[0-9]{3}[0-9X]'
o=$(where_i "orcid.*$orcid|$orcid.*orcid|orcid\.org/$orcid" "${META[@]}")
if [ -n "$o" ]; then set_c 7 ok "$o"; else set_c 7 no "no ORCID in CITATION.cff, codemeta.json, DESCRIPTION or README"; fi

# 8 Zenodo DOI
z=$(where_i '10\.5281/zenodo\.[0-9]+|zenodo\.org/(records?|badge|doi)/' "${META[@]}")
if [ -n "$z" ]; then set_c 8 ok "$z"
elif [ -n "$(file_like '(^|/)\.zenodo\.json$')" ]; then set_c 8 no ".zenodo.json is prepared, but no DOI yet"
else set_c 8 no "no Zenodo DOI found"; fi

# ticked in GLASSBOX.md although the machine finds nothing? Say so.
for n in 4 7 8; do
  if [ "${S[$n]}" = no ] && ticked "$n"; then N[$n]="${N[$n]} (ticked in $gb, but not found)"; fi
done

# ---- level -------------------------------------------------------------------
met() { [ "${S[$1]}" != no ]; }
level=0
if met 1 && met 2 && met 3 && met 4 && met 5; then level=1
  if met 6; then level=2; if met 7 && met 8; then level=3; fi; fi
fi
NAMES=(none Maxim Plus Excellent); SLUGS=("" maxim plus excellent)

claimed="" claimed_n=""
if [ -n "$gb" ]; then
  line=$(grep -iE '\*\*(level reached|erreichte stufe):?\*\*' "$gb" | head -n 1)
  words=$(printf '%s' "$line" | sed 's/.*\*\*[^*]*\*\*//' | grep -oiE 'maxime?|plus|excellent|exzellent' || true)
  if [ "$(printf '%s\n' "$words" | grep -c .)" -eq 1 ]; then
    case $(printf '%s' "$words" | tr 'A-Z' 'a-z') in
      maxim|maxime) claimed_n=1 ;; plus) claimed_n=2 ;; excellent|exzellent) claimed_n=3 ;;
    esac
    claimed=${NAMES[$claimed_n]}
  fi
fi

# ---- report (Markdown: terminal and GitHub job summary) -----------------------
TITLES=("" "Imprint and accountability" "Open source" "Public repository" "Free licences"
        "No paywall, no data trading" "Privacy first" "ORCID" "Zenodo")
icon() { case $1 in ok) echo "✅" ;; claim) echo "☑️" ;; *) echo "❌" ;; esac; }
repo=${GITHUB_REPOSITORY:-$(basename "$(git rev-parse --show-toplevel)")}

report() {
  echo "## Glass Box check"
  echo
  echo "Repository: \`$repo\` · criteria 0.1 · $SITE/criteria/"
  echo
  echo "| | Criterion | Evidence |"
  echo "|---|---|---|"
  for n in 1 2 3 4 5 6 7 8; do
    [ "$n" = 6 ] && echo "| | **Plus** | |"
    [ "$n" = 7 ] && echo "| | **Excellent** | |"
    echo "| $(icon "${S[$n]}") | $n. ${TITLES[$n]} | ${N[$n]} |"
  done
  echo
  echo "✅ found in the repository · ☑️ ticked in GLASSBOX.md with a link (not checkable by machine) · ❌ missing"
  echo
  if [ "$level" -gt 0 ]; then
    echo "**Level reached: ${NAMES[$level]}**"
    echo
    echo '```markdown'
    echo "[![Glass Box: ${NAMES[$level]}]($SITE/badges/glassbox-${SLUGS[$level]}.svg)](${gb:-GLASSBOX.md})"
    echo '```'
  else
    echo "**No level reached yet.** Start with the checklist: $SITE/badges/"
  fi
  echo
  if [ -z "$gb" ]; then
    echo "⚠️ No GLASSBOX.md yet. Copy the checklist into the repository: $SITE/checklist/GLASSBOX.en.md"
  elif [ -z "$claimed" ]; then
    echo "⚠️ $gb does not name one level under “Level reached”."
  elif [ "$claimed_n" -gt "$level" ]; then
    echo "❌ $gb claims **$claimed**, but the repository shows ${NAMES[$level]}."
  elif [ "$claimed_n" -lt "$level" ]; then
    echo "ℹ️ $gb claims $claimed. The repository would support ${NAMES[$level]}."
  else
    echo "✔️ $gb claims $claimed, and the repository shows it."
  fi
  # hints: not criteria, but they help others follow the project
  hints=""
  [ -z "$(file_like '(^|/)(NEWS|CHANGELOG|CHANGES|HISTORY)(\.md)?$')" ] && hints="$hints- No NEWS.md or CHANGELOG.md: a change log makes releases easy to follow.\n"
  [ -z "$(file_like '(^|/)CONTRIBUTING(\.md)?$')" ] && hints="$hints- No CONTRIBUTING.md.\n"
  [ -z "$(file_like '(^|/)SECURITY(\.md)?$')" ] && hints="$hints- No SECURITY.md: say how to report security problems.\n"
  if [ "$(git rev-parse --is-shallow-repository 2>/dev/null)" = true ]; then
    hints="$hints- Shallow clone: AI co-author lines in older commits were not counted (use fetch-depth: 0).\n"
  fi
  co=$(git log --format=%B 2>/dev/null | grep -ciE '^co-authored-by:.*(claude|anthropic|copilot|openai|chatgpt|gpt|gemini|codex|cursor|devin|aider)' || true)
  [ "${co:-0}" -gt 0 ] && hints="$hints- $co commits name an AI co-author (Co-Authored-By): AI use is visible in the history.\n"
  if [ -n "$hints" ]; then echo; echo "Hints (not part of the level):"; echo; printf "%b" "$hints"; fi
}

out=$(report)
echo "$out"
[ -n "${GITHUB_STEP_SUMMARY:-}" ] && echo "$out" >> "$GITHUB_STEP_SUMMARY"
[ -n "${GITHUB_OUTPUT:-}" ] && echo "level=${SLUGS[$level]:-none}" >> "$GITHUB_OUTPUT"

if [ -n "$svg" ]; then
  if [ "$level" -gt 0 ]; then cp "$BADGES/glassbox-${SLUGS[$level]}.svg" "$svg" && echo "Badge written: $svg"
  else echo "No badge written: no level reached yet."; fi
fi

if [ -n "$claimed_n" ] && [ "$claimed_n" -gt "$level" ]; then
  [ -n "${GITHUB_ACTIONS:-}" ] && echo "::error::GLASSBOX.md claims $claimed, the repository shows ${NAMES[$level]}"
  exit 1
fi
exit 0
