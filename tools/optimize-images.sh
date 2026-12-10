#!/usr/bin/env bash
# Regenerates the web image derivatives in img/web/ from the masters in img/.
# Requires ImageMagick. Run from the repo root: bash tools/optimize-images.sh
set -euo pipefail
cd "$(dirname "$0")/.."

OUT=img/web
mkdir -p "$OUT"
Q=76

# --- role crops -------------------------------------------------------------
# hero: 4:5 portrait of the house from the approach road in winter sun
# (cropped to the house, the snowy bank and the road; sky and sun kept above the roof)
convert img/20251228_103357.jpg -auto-orient -crop 2400x3000+1300+0 +repage \
  -resize 1500x1875 -strip -interlace Plane -sampling-factor 4:2:0 -quality "$Q" "$OUT/hero-1500.jpg"
for w in 700 1100; do
  convert "$OUT/hero-1500.jpg" -resize "${w}x" \
    -strip -interlace Plane -quality "$Q" "$OUT/hero-$w.jpg"
done

# hero (wide): 2:1 from the wider frame, for viewports at 2:1 and above
# (house and sun held in the central band; the utility cabinet at the right is cut)
convert img/20251228_103353.jpg -auto-orient -crop 3480x1740+0+400 +repage \
  -resize 3200x1600 -strip -interlace Plane -sampling-factor 4:2:0 -quality "$Q" "$OUT/hero-wide-3200.jpg"
for w in 1200 2000; do
  convert "$OUT/hero-wide-3200.jpg" -resize "${w}x" \
    -strip -interlace Plane -quality "$Q" "$OUT/hero-wide-$w.jpg"
done

# about: 4:5 portrait from the living room
convert img/20251228_094218.jpg -auto-orient -resize '1400x1750^' \
  -gravity center -crop 1000x1250+0+0 +repage \
  -strip -interlace Plane -quality "$Q" "$OUT/about-1000.jpg"
convert "$OUT/about-1000.jpg" -resize 640x800 -strip -quality "$Q" "$OUT/about-640.jpg"

# social card
convert img/20251228_092512.jpg -auto-orient -resize '1260x' \
  -gravity center -crop 1200x630+0+0 +repage \
  -strip -interlace Plane -quality 82 "$OUT/og-1200x630.jpg"

# --- gallery ----------------------------------------------------------------
for src in img/202512{28,29}_*.jpg; do
  [ -e "$src" ] || continue
  base="$(basename "$src" .jpg)"
  convert "$src" -auto-orient -resize '1200x1200>' -strip -interlace Plane \
    -sampling-factor 4:2:0 -quality "$Q" "$OUT/$base-1200.jpg"
  convert "$OUT/$base-1200.jpg" -resize '880x880>' -strip -quality "$Q" "$OUT/$base-880.jpg"
  convert "$OUT/$base-880.jpg" -resize '480x480>' -strip -quality "$Q" "$OUT/$base-480.jpg"
done

echo "done: $(du -sh "$OUT" | cut -f1) in $OUT"
