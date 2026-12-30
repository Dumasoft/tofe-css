#!/bin/bash

# Prepara el catálogo para GitHub Pages, que solo publica docs/: compila los CSS en docs/publicado y copia las fuentes y las
# imágenes que usan. Los proyectos tienen que estar en la misma carpeta que tofe-css.
# El repositorio es público: no se copian Font Awesome Pro (docs/ usa la versión gratuita) ni Nasalization (sin licencia).

set -eo pipefail
cd "$(dirname "$0")"

OUT=docs/publicado

for PROJECT_NAME in bookriders dumasoft hispt; do
    if [ ! -d "../project-$PROJECT_NAME/$PROJECT_NAME/recursos" ]; then
        echo "Falta ../project-$PROJECT_NAME: clónalo junto a tofe-css" >&2
        exit 1
    fi
done

rm -rf "$OUT"

for PROJECT_NAME in bookriders dumasoft hispt; do
    RECURSOS=../project-$PROJECT_NAME/$PROJECT_NAME/recursos
    mkdir -p "$OUT/$PROJECT_NAME/style" "$OUT/$PROJECT_NAME/fonts"

    for FILE in tofe admin login "$PROJECT_NAME"; do
        SASS=sass/projects/$PROJECT_NAME/$FILE.sass
        [ -f "$SASS" ] || continue
        sass --style=compressed --no-source-map "$SASS" | sed 's/@font-face{[^}]*nasalization[^}]*}//g' > "$OUT/$PROJECT_NAME/style/$FILE.css"
    done

    # Solo las fuentes que piden esos CSS
    for FONT in $(grep -ohE '\.\./fonts/[A-Za-z0-9._-]+' "$OUT/$PROJECT_NAME"/style/*.css | sort -u); do
        cp "$RECURSOS/fonts/$(basename "$FONT")" "$OUT/$PROJECT_NAME/fonts/"
    done
    cp "$RECURSOS"/fonts/OFL-*.txt "$OUT/$PROJECT_NAME/fonts/" 2>/dev/null || true
done

# Imágenes de los ejemplos: {% static 'img/…' %}. De momento solo las hay en Book Riders
mkdir -p "$OUT/bookriders/img"
for IMG in $(grep -ohE "\{% static 'img/[^']+'" docs/elementos/bookriders.js | sed "s/.*'\(.*\)'/\1/" | sort -u); do
    cp "../project-bookriders/bookriders/recursos/$IMG" "$OUT/bookriders/$IMG"
done

echo "Catálogo preparado en $OUT"
