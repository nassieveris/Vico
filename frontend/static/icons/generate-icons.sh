#!/bin/bash
# Script para generar iconos PNG desde SVG
# Requiere: inkscape o imagemagick

SIZES="72 96 128 144 152 192 384 512"
SVG_FILE="icon.svg"

cd "$(dirname "$0")"

# Verificar si existe el SVG
if [ ! -f "$SVG_FILE" ]; then
    echo "Error: $SVG_FILE not found"
    exit 1
fi

# Intentar usar inkscape primero
if command -v inkscape &> /dev/null; then
    echo "Using Inkscape..."
    for size in $SIZES; do
        inkscape -w $size -h $size "$SVG_FILE" -o "icon-${size}x${size}.png"
        echo "Generated icon-${size}x${size}.png"
    done
# Si no hay inkscape, intentar con convert (ImageMagick)
elif command -v convert &> /dev/null; then
    echo "Using ImageMagick..."
    for size in $SIZES; do
        convert -background none -resize ${size}x${size} "$SVG_FILE" "icon-${size}x${size}.png"
        echo "Generated icon-${size}x${size}.png"
    done
else
    echo "Error: Neither inkscape nor imagemagick found"
    echo "Please install one of them:"
    echo "  sudo apt install inkscape"
    echo "  sudo apt install imagemagick"
    exit 1
fi

echo "Done! All icons generated."
