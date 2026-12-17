#!/usr/bin/env bash
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
: "${1:?Choose a destination directory on a separate disk}"
: "${2:?Supply the GPG recipient fingerprint}"
target=$(realpath "$1")/portfolio-$(date +%Y%m%d-%H%M%S).tar.gz.gpg
npm run content -- backup
latest=$(ls -t .private/backup-*.sqlite | head -1)
tar czf - "$latest" public src/assets reel/public | gpg --encrypt --recipient "$2" --output "$target"
echo "Saved $target"
