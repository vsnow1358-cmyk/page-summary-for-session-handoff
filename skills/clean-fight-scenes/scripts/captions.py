"""One word at a time, bold white, black edge, 70% down the frame. Speakers other than the narrator get their own colour."""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));col=P.get('captionColors',{});w,h=P['width'],P['height'];k=w/1080
bgr=lambda c:c[4:6]+c[2:4]+c[0:2]
T=lambda t:f'{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}'
o=f'''[Script Info]
ScriptType: v4.00+
PlayResX: {w}
PlayResY: {h}
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: C,Liberation Sans,{104*k:.0f},&H00FFFFFF,&H00FFFFFF,&H00080608,&H60000000,-1,0,0,0,100,100,0,0,1,{6*k:.1f},{4*k:.1f},5,40,40,0,1

[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
'''
for i,x in enumerate(W):
    n=W[i+1]['s'] if i+1<len(W) else x['e']+.2
    e=n if n-x['e']<.4 else x['e']+.15
    t=re.sub(r'^[^\w$]+|[^\w%]+$','',x['w']).replace('\u2019',"'")
    t=t if t=='I' or t.startswith("I'") or not re.search(r'[.?!]["\']*$',W[i-1]['w'] if i else '.') else t[0].lower()+t[1:]
    o+=f"Dialogue: 0,{T(x['s'])},{T(e)},C,,0,0,0,,{{\\pos({w//2},{int(h*.705)})\\1c&H{bgr(col.get(x['who'],'FFFFFF'))}&}}{t}\n"
open('captions.ass','w',encoding='utf8').write(o);print(len(W),'captions')
