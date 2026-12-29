#!/bin/sh
# Сборка сайта в облаке (открытый репозиторий demo, ветка kv-build): ПК не участвует. sh tools/cloud.sh <папка опубликованного сайта> <куда сложить готовый>
set -e; export PYTHONIOENCODING=utf-8; PUB=$1; OUTD=$2; R=https://github.com/iliaabashev-lab/demo.git; L=lm_t22; mkdir -p dist/tmp/pt light; t() { echo "== $(date -u +%H:%M:%S) $*"; }
t карты; for f in "$PUB"/[ABLCS]_*.webp "$PUB"/[ABLCS]2_2048.webp "$PUB"/door_*.webp "$PUB"/door.json "$PUB"/fr_*.webp; do cp "$f" $L/; done; gunzip -kf $L/hid.bin.gz
python - <<'P'
import numpy as np; from PIL import Image; Image.MAX_IMAGE_PIXELS = None
for k in 'ABLCS':
    a, d = (np.asarray(Image.open(f'lm_t22/{n}_{k}.png').convert('RGB')) for n in ('old', 'del')); Image.fromarray(a + d).save(f'lm_t22/new_{k}.png', compress_level=1)
P
t поправки из облака; for b in out patch inner mid; do if git ls-remote --exit-code $R refs/heads/bake-338-$b > /dev/null; then if [ $b != mid ] || [ "$MID" = 1 ]; then git clone -q --depth 1 -b bake-338-$b --single-branch $R c_$b; cp c_$b/light/*.npz light/; [ $b = out ] && cp c_out/light/S_4096.webp light/ && cp c_out/light/L2_2048.webp $L/L2_raw.webp; fi; fi; done; ls light | tr '\n' ' '
t чистка; for g in "b0 b1 b2 m9" "s0 s1 s2 n" "va vb vc" "i0 i1 i2 i9 xa xb xc"; do STS="$g" python tools/under.py build_t22 $L light dist/tmp/pt > dist/tmp/u_$(echo $g | cut -c1-2).log 2>&1 & P="$P $!"; done; for p in $P; do wait $p || { cat dist/tmp/u_*.log; exit 1; }; done
[ "$(ls light | wc -l)" = "$(ls dist/tmp/pt | wc -l)" ]; python tools/spot.py build_t22 $L dist/tmp/pt
t проверка; python tools/audit.py dist/tmp/pt | cut -c1-260 > dist/tmp/audit.txt & 
t заплатки; python tools/patch.py dist/tmp/pt $L | tail -3; wait
t сборка; rm -rf "$OUTD"; mkdir -p "$OUTD"; OUT="$OUTD" node tools/pack.mjs build_t22 $L --one | head -3; cat dist/tmp/audit.txt; ls "$OUTD" | wc -l; t готово
