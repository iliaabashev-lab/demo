#!/bin/sh
# Проба чистки карт в облаке: только нужные состояния и крупные участки. sh tools/probe.sh <сайт> "<состояния>" "<состояние канал:x,y ...;...>"
set -e; export PYTHONIOENCODING=utf-8; R=https://github.com/iliaabashev-lab/demo.git; L=lm_t22; mkdir -p dist/tmp/pt light; gunzip -kf $L/hid.bin.gz
python - <<'P'
import numpy as np; from PIL import Image; Image.MAX_IMAGE_PIXELS = None
for k in 'ABLCS':
    a, d = (np.asarray(Image.open(f'lm_t22/{n}_{k}.png').convert('RGB')) for n in ('old', 'del')); Image.fromarray(a + d).save(f'lm_t22/new_{k}.png', compress_level=1)
P
git clone -q --depth 1 -b bake-338-patch --single-branch $R c_patch; cp c_patch/light/*.npz light/; : > light/S_4096.webp
for st in $2; do STS=$st python tools/under.py build_t22 $L light dist/tmp/pt & P="$P $!"; done; for p in $P; do wait $p; done
(python tools/seams.py s1 throw_bed bed light; python tools/seams.py s1 throw_bed bed; python tools/seams.py b0 bed rug_bed; python tools/seams.py b1 sofa rug_liv) > dist/tmp/seams.txt 2>&1 || true
python tools/audit.py dist/tmp/pt | cut -c1-330 > dist/tmp/audit.txt; i=0; echo "$3" | tr ';' '\n' | while read st rest; do i=$((i+1)); H=90 python tools/spots.py $st $rest; mv dist/tmp/spots.png dist/tmp/sp_$i.png; done; cat dist/tmp/audit.txt; cat dist/tmp/seams.txt
