// Example duel following the angles of the reference fight: feet, chest-up exchange, under the blade, low wide roll and leap,
// close clash, deep lunge, thrown into the sky, dive at the lens, hands, scratch, sword hand.
import {start} from './core.js';
import {Person} from './people.js';
import {fightShot,arena,ARENA,blade,scabbard} from './fight.js';
const ada=()=>new Person({top:0xf0703a,fit:'jacket',c2:0xfff0d8,sleeve:0xf0703a,legs:0x3a2a4a,shoes:0x2a1c24,hair:'swept',hairColor:0xf4c23c});
const brom=()=>new Person({top:0x2b3f86,fit:'armor',c2:0xe0b040,legs:0x1c2036,shoes:0x14141c,hair:'messy',hairColor:0x15131a,skin:0xd9a57c});
const set=(S,fa,fb)=>{const st=S('day',ARENA('meadow')),a=ada(),b=brom();return{st,arena:arena('meadow'),a,b,wa:blade(),wb:blade({col:0xc8d0e8,guard:0x9a6cff,glow:0xc8b8ff}),wb2:scabbard(),update:t=>{a.face(fa(t));b.face(fb(t))}}};
// 1. through the legs, push off, then six hits chest-up without a cut
fightShot(0,S=>({...set(S,()=>'yell',()=>'determined'),xa:-9,xb:3,
 A:[[0,'guard',{x:-9}],[.4,'low',{x:-9}],[.66,'low'],[.82,'run',{x:-7.6}],[1.12,'run',{x:-2.6}],[1.3,'windHigh',{x:-1}],[1.46,'cutDown',{x:-.4}],[1.62,'windLow',{x:-.3}],[1.8,'cutUp',{x:-.1}],[1.98,'windSide',{x:0}],[2.16,'cutSide',{x:.2}],[2.42,'blockHigh',{x:-.1}],[2.6,'guard',{x:-.4}],[2.82,'blockSide',{x:-.5}],[3.0,'windStab',{x:-.6}],[3.2,'stab',{x:.2}],[3.34,'follow',{x:.4}]],
 B:[[0,'guard',{x:3}],[1.2,'guard'],[1.46,'blockHigh',{x:3.2}],[1.64,'guard',{x:3.4}],[1.8,'blockSide'],[2.0,'guard',{x:3.6}],[2.16,'blockSide',{x:3.8}],[2.28,'windHigh',{x:3.8}],[2.42,'cutDown',{x:3.7}],[2.64,'windSide',{x:3.6}],[2.82,'cutSide',{x:3.5}],[3.02,'guard',{x:3.8}],[3.2,'blockSide',{x:4}],[3.34,'windSide',{x:4}]],
 cams:[[0,'feet',{on:'a',roll:-.08}],[.92,'mid',{yaw:-.42,orbit:.85,roll:.05,dist:9.8}]]}),
 {hits:[{t:1.46},{t:1.8},{t:2.16},{t:2.42,by:'b'},{t:2.82,by:'b'},{t:3.2}],fx:[[.68,'push','a',{pow:1.3}]]});
// 2. under the blade
fightShot(3.34,S=>({...set(S,()=>'shock',()=>'yell'),xa:0,xb:4,
 A:[[0,'follow',{x:.2}],[.2,'limbo',{x:0,e:'snap'}],[1.2,'limbo']],B:[[0,'windSide',{x:4}],[.24,'sweep',{x:3.2,aM:[-.35,.66,1],bM:[.05,-.12,1]}],[1.2,'sweep',{x:3.05,aM:[-.35,.66,1],bM:[.05,-.12,1]}]],
 cams:[[0,'under',{on:'a',roll:.06}]]}),{sfx:[['whoosh',.1]]});
// 3. low wide: spin on the ground, leap over, roll under, swap sides
fightShot(4.5,S=>({...set(S,()=>'yell',()=>'angry'),xa:0,xb:3.2,
 A:[[0,'limbo'],[.2,'tuck',{x:-1.4,pitch:-6.283}],[.38,'low',{x:-1.8,pitch:-6.283}],[.6,'crouchWide',{x:-1.2,pitch:-6.283}],[.9,'tuck',{x:1.6,z:1.6,pitch:0}],[1.12,'windLow',{x:4.6,z:1}],[1.3,'cutUp',{x:4.8,z:0}],[1.5,'windSide',{x:5,turn:0}],[1.75,'spinCut',{x:4.6,turn:6.283}],[1.95,'crouchWide',{x:4.8,turn:6.283}]],
 B:[[0,'sweep',{x:3.2}],[.25,'windHigh',{x:2.6}],[.5,'airCut',{x:1.4,y:2.6}],[.68,'crouchWide',{x:.4}],[.95,'star',{x:1.2,y:3.4}],[1.15,'land',{x:1}],[1.3,'blockSide',{x:.6}],[1.5,'guard',{x:.4}],[1.75,'blockSide',{x:.2}],[1.95,'brace',{x:0}]],
 cams:[[0,'low',{yaw:.3,orbit:-.7,room:4.4,roll:-.06}]]}),
 {hits:[{t:1.3},{t:1.75,pow:1.3}],fx:[[.68,'slam','b'],[.4,'push','a']]});
// 4. crash in on the clash, pull back out on the deep lunge and hold
fightShot(6.45,S=>({...set(S,()=>'yell',()=>'determined'),xa:4.8,xb:0,
 A:[[0,'crouchWide',{x:4.8}],[.2,'windHigh',{x:4.4}],[.36,'cutDown',{x:3.9}],[.6,'lungeDeep',{x:3.3}],[1.35,'lungeDeep',{x:3.1}]],
 B:[[0,'brace',{x:0}],[.36,'blockHigh',{x:-.2}],[.6,'brace',{x:-.7}],[1.35,'brace',{x:-.9}]],
 cams:[[0,'clash',{yaw:-.5,dist:6,roll:.1}],[.5,'low',{yaw:-.4,room:4.6,blend:.16,roll:.05}]]}),
 {hits:[{t:.36,pow:1.6}],fx:[[.52,'push','a',{pow:1.2}]]});
// 5. launched into the sky, tumbles, dives straight at the lens
fightShot(7.8,S=>({...set(S,t=>t<.7?'shock':'yell',()=>'yell'),xa:3.1,xb:-.9,
 A:[[0,'lungeDeep',{x:3.1}],[.2,'star',{x:3.2,y:1.5}],[.62,'star',{x:3.4,y:13,pitch:-3.3,roll:.8}],[.95,'star',{x:3,y:14.5,pitch:-6.283}],[1.3,'dive',{x:3.2,z:2.6,y:8,pitch:-4.3,turn:1.57}],[1.5,'dive',{x:3.6,z:4.6,y:3,pitch:-4.2,turn:1.57}]],
 B:[[0,'brace',{x:-.9}],[.2,'lift',{x:.2,e:'snap'}],[.6,'lift',{x:.2}],[1.5,'guard',{x:.2}]],
 cams:[[0,'low',{yaw:-.5,room:3,roll:.05}],[.26,'launch',{on:'a',x:3.9,z:7.5,roll:-.12}]]}),{sfx:[['hit',.12],['whoosh',.2],['whoosh',1.1]]});
// 6. flips over him, lands sliding, springs back
fightShot(9.3,S=>({...set(S,()=>'determined',()=>'shock'),xa:2.8,xb:.2,
 A:[[0,'airCut',{x:3,y:4.4}],[.16,'airCut',{x:2.6,y:3.6}],[.42,'tuck',{x:-1.6,y:5.2,pitch:3.4}],[.74,'land',{x:-5.6,pitch:6.283}],[.98,'crouchWide',{x:-6.4,pitch:6.283}],[1.3,'crouchWide',{x:-6.5,pitch:6.283}],[1.5,'run',{x:-4.2}]],
 B:[[0,'guard',{x:.2}],[.16,'blockHigh'],[.45,'guard'],[.9,'low',{x:.4}],[1.5,'low']],
 cams:[[0,'low',{yaw:.3,orbit:.5,room:3.6,roll:.05}]]}),{hits:[{t:.16,pow:1.1}],fx:[[.74,'slam','a',{pow:1.2}],[1.34,'push','a']]});
// 7. hands: four clashes, very close
fightShot(10.8,S=>({...set(S,()=>'yell',()=>'yell'),xa:-3.2,xb:.7,
 A:[[0,'run',{x:-4}],[.14,'windSide',{x:-3.3}],[.28,'cutSide',{x:-3}],[.46,'windHigh',{x:-3}],[.62,'cutDown',{x:-2.9}],[.8,'windLow'],[.98,'cutUp',{x:-2.8}],[1.15,'windSide'],[1.34,'cutSide',{x:-2.6}],[1.55,'follow',{x:-2.5}]],
 B:[[0,'guard',{x:.7}],[.28,'blockSide'],[.44,'guard',{x:.8}],[.62,'blockHigh'],[.8,'guard',{x:.9}],[.98,'blockSide'],[1.16,'guard',{x:1}],[1.34,'blockSide'],[1.55,'guard',{x:1.1}]],
 cams:[[0,'gap',{yaw:-.2,orbit:.3,roll:-.05}]]}),{hits:[{t:.28},{t:.62},{t:.98},{t:1.34,pow:1.3}]});
// 8. over her shoulder, the cut, his cheek, her sword hand
fightShot(12.35,S=>({...set(S,()=>'determined',t=>t>.55?'worried':'angry'),xa:-2.6,xb:1.6,
 A:[[0,'follow',{x:-2.6}],[.3,'windSide',{x:-2.4}],[.52,'cutSide',{x:-1.7}],[.7,'follow',{x:-1.6}],[1.7,'follow']],
 B:[[0,'guard',{x:1.6}],[.5,'guard'],[.72,'hurtHead',{x:1.8,e:'out',tw:.1,ln:-.15}],[1.72,'stand',{x:1.8,hd:[-.2,0]}]],
 cams:[[0,'over',{on:'a',roll:-.05,side:2.6,dist:4.8}],[.62,'face',{on:'b',a:.85,dist:4.6,roll:.05}]]}),
 {hits:[{t:.52,type:'blade',part:'head',mark:1}]});
fightShot(14.05,S=>({...set(S,()=>'determined',()=>'worried'),xa:-1.6,xb:9,A:[[0,'low'],[2,'low']],B:[[0,'stand'],[2,'stand']],cams:[[0,'hand',{on:'a',roll:.06}]]}),{});
start({end:15.1});
