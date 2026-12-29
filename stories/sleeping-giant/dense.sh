#!/bin/bash
# dense.sh part [shots] [fractions(2)]: overview sheets of 24 shots, two moments each
cd "$(cd "$(dirname "$0")" && pwd)"/part$1; tools/stills.sh ${2:-all} ${3:-.2,.85} >/dev/null; cd check; rm -f d*.jpg
python3 - <<'P'
from PIL import Image,ImageDraw
import glob
f=sorted(glob.glob('f/*.jpg'));n=len(f)//2
for p in range(0,n,24):
    g=range(p,min(n,p+24));s=Image.new('RGB',(12*162,-(-len(g)//12)*2*288))
    for k,i in enumerate(g):
        for j in(0,1):
            m=Image.open(f[i*2+j]).resize((162,288));ImageDraw.Draw(m).text((3,2),f[i*2+j][2:5],fill='#0f0');s.paste(m,(k%12*162,(k//12*2+j)*288))
    s.save(f'd{p//24}.jpg',quality=88)
P
ls d*.jpg
