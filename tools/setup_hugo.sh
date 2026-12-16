#!/usr/bin/env bash
# Installs Hugo for building the website (CI and locally on Linux x64):
# the official release file from GitHub, checked against a pinned SHA-256,
# so no third-party action and no "latest". Prints the folder to put on PATH.
# Same version as the jellyqda website.
#
#   export PATH="$(bash tools/setup_hugo.sh ~/.cache/glassbox-hugo):$PATH"
#
# Update: change the version, then the hash (hugo_<v>_checksums.txt of the release).
set -euo pipefail
HUGO_VERSION="0.152.2"
HUGO_SHA256="52b6eda6c00f4449d96f0cbfd7300e834c26179c4fe68e0510ef566db52dba04"

dir="${1:-${RUNNER_TEMP:-/tmp}/glassbox-hugo}"
mkdir -p "$dir/bin"
cd "$dir"
if [ ! -x bin/hugo ] || ! bin/hugo version | grep -q "v$HUGO_VERSION"; then
  curl -sSLo hugo.tgz "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_${HUGO_VERSION}_linux-amd64.tar.gz"
  echo "$HUGO_SHA256  hugo.tgz" | sha256sum -c --quiet >&2
  tar xzf hugo.tgz -C bin hugo && rm hugo.tgz
fi
echo "$dir/bin"
