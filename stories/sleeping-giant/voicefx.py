"""Deepen the giant (and the monster in part 3). Works on untouched copies in voice/raw so it can be rerun."""
import json,os,shutil,subprocess
for p in (1,2,3):
    d=f'part{p}/';C=json.load(open(d+'clips.json'));os.makedirs(d+'voice/raw',exist_ok=True)
    for i,c in enumerate(C):
        deep={'GIANT':(.76,1.12,'dry')}.get(c['who']) or ((.74,1.35,'mix') if p==3 and c['who']=='KNOCKER' else None)
        if not deep or c.get('fx'):continue
        f=d+f'voice/{i:02d}.mp3';raw=d+f'voice/raw/{i:02d}.mp3'
        if not os.path.exists(raw):shutil.copy(f,raw)
        r,tm,mode=deep;k=1/(r*tm);low=f'aresample=44100,asetrate={int(44100*r)},aresample=44100,atempo={tm}'
        if mode=='dry':fl=f'[0:a]{low},bass=g=5:f=110,aecho=0.8:0.5:55|110:0.25|0.15,volume=1.3[o]'
        else:fl=f'[0:a]asplit[a][b];[a]{low},bass=g=4:f=110[x];[b]aresample=44100,atempo={r*tm:.4f}[y];[x][y]amix=2:normalize=0:weights=1 0.75,aecho=0.8:0.5:60:0.25[o]'
        subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-filter_complex',fl,'-map','[o]',f],check=True)
        for w in c['words']:w['start']*=k;w['end']*=k
        c['fx']=1;print(p,i,c['who'],round(k,2))
    json.dump(C,open(d+'clips.json','w'),indent=1)
