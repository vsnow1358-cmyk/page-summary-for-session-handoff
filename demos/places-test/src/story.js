import {start} from './core.js';import {Person} from './people.js';import {fightShot,blade} from './fight.js';import * as E from './env.js';
const go=(at,k,place,cam,o={})=>fightShot(at,S=>{const st=S(...E.air(k)),a=new Person({top:0xe9dfca,fit:'jacket',c2:0x2a5a66,legs:0x35505e,hair:'swept',hairColor:0x8a3416}),b=new Person({top:0x3c5a8c,fit:'jacket',c2:0xd8dce8,legs:0x2a3248,hair:'long',hairColor:0xc2c8d4});E.PLACE[place](st,{air:k,...o});return{st,a,b,wa:blade({}),wb:blade({}),scarfA:{col:0xc8322a},xa:-2.4,xb:2.4,A:[[0,'windHigh',{x:-2.6}],[.4,'cutDown',{x:-2}],[1,'cutDown',{x:-2}]],B:[[0,'guard',{x:2.4}],[.4,'blockHigh',{x:2.2}],[1,'blockHigh',{x:2.4}]],cams:[[0,...cam]]}},{hits:[{t:.4}]});
const H=['home',{max:10}],Vv=['vista',{from:[2,2,40],ly:10}];
go(0,'moon','rooftops',H);go(1,'moon','rooftops',Vv);go(2,'moon','peaks',H);go(3,'sunset','peaks',Vv);go(4,'sunset','ruins',H);go(5,'sunset','ruins',Vv);go(6,'day','peaks',H);go(7,'cave','ruins',H);
start({end:8});
