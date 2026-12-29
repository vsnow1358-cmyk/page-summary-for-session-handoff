#!/bin/bash
# dense.sh part [shots] [2 fractions] : overview, 24 shots a sheet, two moments each
cd "$(cd "$(dirname "$0")" && pwd)"/part$1; tools/stills.sh ${2:-all} ${3:-.2,.85} >/dev/null; cd check; rm -f d*.jpg
python3 - <<'P'
from PIL import Image,ImageDraw
import glob
f=sorted(glob.glob('f/*.jpg'));n=len(f)//2
for p in range(0,n,20):
    g=range(p,min(n,p+20));s=Image.new('RGB',(10*195,-(-len(g)//10)*2*346))
    for k,i in enumerate(g):
        for j in(0,1):
            m=Image.open(f[i*2+j]).resize((194,345));ImageDraw.Draw(m).text((3,2),f[i*2+j][2:5],fill='#0f0');s.paste(m,(k%10*195,(k//10*2+j)*346))
    s.save(f'd{p//20}.jpg',quality=88)
P
ls d*.jpg
