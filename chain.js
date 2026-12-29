// 사냥터를 한 줄로 잇는다: 성소 → 늪 → 미궁 → 설원 → 사막 → 재의 왕좌. 곳곳의 보스를 잡아야 다음이 열린다
// ---------- 순서가 바뀐 만큼 레벨을 맞춘다 ----------
for(const[id,lv]of Object.entries({toad:20,snake:22,mud:24,ghost:26,mimic:28,minoS:30,mino:33,frostwolf:34,icewisp:36,yeti:38,scorpion:43,mummy:45,worm:48}))MON[id].lv=lv;
MATS.relic[0]=29;MATS.frost[0]=37;MATS.gem[0]=46;
for(const i of['twhelp','tguard','wraith3'])MON[i].fair=1;// 시간 제한이 있는 시험의 적은 그대로 둔다
// ---------- 새 보스 셋 ----------
Object.assign(MON,{
 bogking:{n:'늪의 군주 그룩',of:'toad',col:'#6f9a3a',big2:1,lv:26,boss:1,elite:1,hp:17,a:2.7,d:1.5,s:.9,gx:4,poison:.3,big:['독늪 폭발',1.8],drop:[['bogeye',1],['xpotion',1]]},
 frostking:{n:'설원의 폭군 요툰',of:'yeti',col:'#8fc4f0',big2:1,lv:41,boss:1,elite:1,hp:23,a:3.2,d:1.6,s:1,gx:4,big:['눈사태',1.8],drop:[['jotun',1],['xpotion',1],['xether',1]]},
 sandking:{n:'모래폭풍의 여왕 네페라',of:'scorpion',col:'#e0a030',big2:1,lv:51,boss:1,elite:1,hp:26,a:3.4,d:1.7,s:1.1,gx:5,big:['모래폭풍',1.85],drop:[['nefera',1],['xpotion',1],['xether',1]]}});
SEQ.bogking=[['out','in','stop','west','cross'],['roll','in','out','diag','stop','east']];
SEQ.frostking=[['in','diag','stop','out','run','west'],['east','out','roll','in','cross','stop','diag']];
SEQ.sandking=[['run','in','cross','out','east','stop','diag'],['out','roll','west','in','stop','diag','out','cross']];
addEq('bogeye',{n:'늪왕의 눈',slot:'c',str:26,int:26,vit:24,agi:8,price:14000,f:{pres:.5,poisonc:.1,bossd:.08},d:'아직도 깜빡인다'});
addEq('jotun',{n:'요툰의 심장 조각',slot:'c',str:42,int:42,vit:40,agi:12,price:34000,f:{dr:.06,freezec:.05,bossd:.14},d:'손이 시리다'});
addEq('nefera',{n:'네페라의 꼬리침',slot:'c',str:50,int:50,vit:42,agi:24,price:52000,f:{critd:.3,amp:.1,bossd:.16},d:'끝에서 금빛 독이 흐른다'});
Object.assign(ESS,{bogking:{p:.25,c:'#8fc24a',f:{am:30,amp:.13,hpp:.13,pres:.4,bossd:.1}},frostking:{p:.25,c:'#8fc4f0',f:{am:52,amp:.18,hpp:.18,freezec:.04,bossd:.13}},sandking:{p:.25,c:'#e0a030',f:{am:62,amp:.2,hpp:.2,critd:.2,bossd:.15}}});
// ---------- 길 잇기 ----------
const later1=(id,g)=>{const D=MAPDEF[id],f=D.make;D.make=function(M){f.call(this,M);g(M)}};
later1('city',M=>{M.exits=M.exits.filter(e=>e.to!=='maze');for(const e of M.exits)if(e.to==='swamp')e.gate='ember';M.rect(17,30,2,2,'T')});
later1('swamp',M=>{M.exits=M.exits.filter(e=>e.to!=='snow').concat([16,17].map(y=>({x:45,y,to:'maze',tx:y+15,ty:1,d:'down',gate:'bogking'})));M.blob(24.5,25,6.5,4.6,'.');M.bosses=[{id:'bogking',x:24,y:25}]});
later1('maze',M=>{M.exits=[31,32].map(x=>({x,y:0,to:'swamp',tx:44,ty:x-15,d:'left'})).concat([31,32].map(x=>({x,y:60,to:'snow',tx:1,ty:x-14,d:'right',gate:'mino'})));M.rect(31,58,2,3,'_')});
later1('snow',M=>{for(const e of M.exits){if(e.to==='swamp')Object.assign(e,{to:'maze',tx:e.y+14,ty:59,d:'up'});if(e.to==='desert')e.gate='frostking'}M.blob(27,25,6.5,4.5,'.');M.bosses=[{id:'frostking',x:27,y:25}]});
later1('desert',M=>{M.blob(40,24.5,5,5,'.');M.bosses=[{id:'sandking',x:40,y:24}]});
Object.assign(SIGN,{city:'동쪽: 안개 늪. 성소의 파수장 이그니스를 쓰러뜨린 사람만 지나갈 수 있다. 남쪽 문은 무너져 막혔다.',swamp:'서쪽: 마탑도시. 동쪽: 망각의 미궁. 늪의 군주가 길을 막고 있다. 미궁은 들어간 사람은 많지만 나온 사람은 드물다.',snow:'서쪽: 망각의 미궁. 동쪽: 태양 사막. 북동쪽: (글씨가 지워져 읽을 수 없다)'});
// ---------- 이야기 ----------
{const q=id=>QUESTS.find(q=>q.id===id);
Object.assign(q('m6'),{goal:{k:'boss',id:'bogking'},ask:'첫 번째 봉인은 안개 늪 밑바닥에 있다네. 그런데 늪의 군주 그룩이 봉인을 삼키려 하고 있어. 녀석을 쓰러뜨려 주게.',done:'늪이 조용해졌구먼. 하지만 봉인에 이미 금이 가 있었다고…? 서둘러야겠어.'});
Object.assign(q('m7'),{need:'m65',goal:{k:'boss',id:'frostking'},where:'망각의 미궁 남쪽, 얼어붙은 설원',ask:'두 번째 봉인은 설원의 얼음 속에 있네. 그런데 설원의 눈이 녹기 시작했다더군. 폭군 요툰이 눈을 떴어. 녀석을 막아주게.'});
Object.assign(q('m8'),{goal:{k:'boss',id:'sandking'},ask:'마지막 봉인은 태양 사막에 있다네. 이것마저 풀리면 바르칸이 깨어나. 모래폭풍의 여왕 네페라를 막아주게.'});
QUESTS.splice(QUESTS.indexOf(q('m6'))+1,0,{id:'m65',main:1,npc:'chief',need:'m6',n:'돌아오지 못한 길',goal:{k:'boss',id:'mino'},where:'안개 늪 동쪽, 망각의 미궁 한가운데',ask:'설원으로 가려면 늪 너머 망각의 미궁을 지나야 하네. 한가운데의 미노타우로스가 남쪽 문을 지키고 있어. 길을 꼭 기억하면서 가게.',done:'그 미궁에서 돌아오다니! 남쪽 문이 열렸을 걸세. 이제 설원으로 갈 수 있어.',r:{exp:22000,gold:8000,items:{xpotion:5,xether:3}}});
Object.assign(q('s18'),{need:'m6',ask:'늪 너머 미궁은 누가, 왜 만들었을까? 미궁의 조각 여덟 개만 모이면 수수께끼가 풀릴 것 같네.'});
Object.assign(q('s16'),{need:'m65'});Object.assign(q('s17'),{need:'m7'})}
