#!/bin/bash
# Grid Generator: installer for Adobe Illustrator on macOS.
# Install:  bash panel/install.sh        Remove:  bash panel/install.sh --uninstall
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
DEST="$HOME/Library/Application Support/Adobe/CEP/extensions/com.gridgenerator.panel"

if [ "$1" = "--uninstall" ]; then
    rm -rf "$DEST"
    echo "Панель видалено. Перезапустіть Illustrator. / Removed. Restart Illustrator."
    exit 0
fi

for f in CSXS/manifest.xml css js jsx/host.jsx icons index.html; do
    if [ ! -e "$HERE/$f" ]; then echo "Не знайдено / Missing: $HERE/$f" >&2; exit 1; fi
done

rm -rf "$DEST"
mkdir -p "$DEST"
cp -R "$HERE/CSXS" "$HERE/css" "$HERE/js" "$HERE/jsx" "$HERE/icons" "$HERE/index.html" "$DEST/"
xattr -dr com.apple.quarantine "$DEST" 2>/dev/null || true

# Allow unsigned extensions (CEP developer mode).
for v in 9 10 11 12 13; do
    defaults write "com.adobe.CSXS.$v" PlayerDebugMode 1
done

echo "Готово / Done: $DEST"
echo "Перезапустіть Illustrator / Restart Illustrator: Window > Extensions > Grid Generator"
