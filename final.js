// 2부와 진짜 마지막: 성소의 파수장, 세 봉인, 재의 왕좌, 잿불룡 바르칸
// ---------- 성소의 새 보스 ----------
SPR.ember=({R,E,P,D})=>{P([[9,13],[23,13],[27,31],[5,31]],'#8c2f39');P([[20,13],[23,13],[27,31],[21,31]],'#6d2230');R(11,25,4,6,'#4a3f52');R(17,25,4,6,'#38304a');E(16,19,7,7,'#5b4d63');P([[11,15],[21,15],[16,24]],'#ff8a3d');P([[13,16],[19,16],[16,21]],'#ffe08a');E(8,16,4,3.5,'#77667f');E(24,16,4,3.5,'#5b4d63');E(16,9,6,6,'#77667f');R(11,9,10,3,D);R(12,10,3,1,'#ffb545');R(17,10,3,1,'#ffb545');P([[10,6],[13,4],[10,0]],'#ff6f3d');P([[14,4],[18,4],[16,0]],'#ffd166');P([[19,4],[22,6],[22,0]],'#ff6f3d');if(!NW){R(27,3,2,21,'#ffb545');R(28,3,1,21,'#ff6f3d');R(25,20,6,2,'#c9a06a');R(27,22,2,5,'#4a3f52')}};
Object.assign(MON,{
 ember:{n:'잿불 파수장 이그니스',lv:17,boss:1,big2:1,hp:14.45,a:1.2,d:1.2,s:1.1,xp:8.5,big:['잿불 검무',1.8],drop:[['scale',1]]},
 ashguard:{n:'재의 근위병',of:'ember',col:'#6a4a52',lv:106,elite:1,xp:4,hp:15,a:4.7,d:1.5,s:1.1,drop:[['xpotion',.1],['xether',.08],['ore',.5]]}});
Object.assign(MON.dragon,{lv:115,steps:1,hp:72,a:5.4,d:1.7,s:1.2,elite:1,gx:20,big:['잿불 숨결',1.9],cast:1.08,wrath:.75,drop:[['barkan',1],['xpotion',1],['xether',1]]});
Object.assign(ESS,{ember:{p:.2,c:'#ff8a3d',f:{amp:.1,hpp:.1,critd:.15,burnc:.06,bossd:.08}},ashguard:{p:.02,c:'#8a5a62',f:{am:110,hp:300,burnc:.08}},
 dragon:{p:1,c:'#ff6f3d',f:{am:140,amp:.4,hpp:.4,critd:.4,burnc:.15,bossd:.2}}});
addEq('barkan',{n:'바르칸의 심장',slot:'c',str:60,int:60,vit:60,agi:25,price:120000,f:{amp:.25,critd:.4,burnc:.2,dr:.08},d:'아직도 뜨겁게 뛰고 있다'});
SEQ.ember=SEQ.dragon;
// 체력이 3분의 2, 3분의 1 아래로 내려갈 때마다 순서가 바뀐다
SEQ.dragon=[['east','out','stop','in','cross','roll','west','diag','run'],['in','cross','run','out','west','stop','diag','in','roll','east','out'],['roll','diag','in','stop','out','east','cross','run','west','in','roll','out','diag']];

// ---------- 재의 왕좌 ----------
MAPDEF.throne={w:27,h:47,fill:'#',seed:1601,p:{n:'재의 왕좌',floor:'ash',wall:'wash',bgm:'dungeon',cave:1,dark:.4,amb:'ember'},make(M){
 M.blob(13,11,11.4,9.4,'_');M.rect(12,20,3,12,'_');M.rect(5,31,17,11,'_');M.rect(12,42,3,5,'_');
 for(const y of[33,37,40])for(const x of[8,18])M.obj('pillar',x,y);M.rect(5,34,2,5,'l');M.rect(20,34,2,5,'l');for(const[x,y]of[[10,24],[16,24],[10,28],[16,28]])M.rect(x,y,1,2,'l');
 M.exits=[12,13,14].map(x=>({x,y:46,to:'desert',tx:45,ty:17,d:'left'}));M.bosses=[{id:'dragon',x:13,y:10}];
 M.zones=[{x:9,y:31,w:9,h:8,n:4,t:['ashguard'],max:2}]}};
// 사막 동쪽 끝으로 길을 낸다 (다른 배치가 바뀌지 않게 맨 끝에)
{const D=MAPDEF.desert,f=D.make;D.make=function(M){f.call(this,M);M.rect(43,17,5,2,',');M.exits.push(...[17,18].map(y=>({x:47,y,to:'throne',tx:13,ty:44,d:'up',quest:'m8'})))}}
SIGN.desert='서쪽: 얼어붙은 설원. 동쪽: 재의 왕좌. 그 아래에 누군가 덧붙였다. "가지 마라."';

// ---------- 2부 이야기 ----------
{const q=id=>QUESTS.find(q=>q.id===id);
Object.assign(q('m4'),{done:'수정 골렘이 지키고 있었다니… 그 아래에 더 큰 무언가가 있다는 뜻이로군. 설마, 그 전설이….'});
Object.assign(q('m5'),{n:'성소의 불길',goal:{k:'boss',id:'ember'},ask:'광산 위 성소에 불이 다시 켜졌다네. 전설 속 잿불룡 바르칸을 섬기던 곳일세. 그 안에 누가 있는지 보고 와주게.',done:'용은 없고 파수장만 있었다고? 그렇다면 바르칸은 아직 깨어나지 않은 거야. 세 봉인이 녀석을 붙잡고 있을 테니… 이 깃털을 가져가게. 긴 여정이 될 걸세.'});
Object.assign(q('s12'),{done:'이제 마을은 안심이야. 자네는 앞만 보고 가게.'});
QUESTS.splice(QUESTS.indexOf(q('m5'))+1,0,
 {id:'m6',main:1,npc:'chief',need:'m5',n:'첫 번째 봉인',goal:{k:'kill',id:'mud',c:12},where:'마탑도시 동쪽, 안개 늪',ask:'첫 번째 봉인은 안개 늪 밑바닥에 있다네. 진흙 괴물들이 봉인을 파먹고 있어. 열두 마리를 쓰러뜨려 봉인을 지켜주게.',done:'늪이 조용해졌구먼. 하지만 봉인에 이미 금이 가 있었다고…? 서둘러야겠어.',r:{exp:14000,gold:5000,items:{xpotion:4,xether:2}}},
 {id:'m7',main:1,npc:'chief',need:'m6',n:'두 번째 봉인',goal:{k:'kill',id:'yeti',c:12},where:'안개 늪 동쪽, 얼어붙은 설원',ask:'두 번째 봉인은 설원의 얼음 속에 있네. 그런데 설원의 눈이 녹기 시작했다더군. 난폭해진 설인 열두 마리를 막아주게.',done:'눈 녹은 물이 끓고 있었다고? 바르칸이 꿈속에서 숨을 쉬고 있는 걸세.',r:{exp:36000,gold:12000,items:{xpotion:6,xether:4}}},
 {id:'m8',main:1,npc:'chief',need:'m7',n:'마지막 봉인',goal:{k:'kill',id:'worm',c:12},where:'얼어붙은 설원 동쪽, 태양 사막',ask:'마지막 봉인은 태양 사막에 있다네. 이것마저 풀리면 바르칸이 깨어나. 봉인을 갉아먹는 모래 벌레 열두 마리를 부탁하네.',done:'늦었구먼…. 방금 동쪽 하늘이 붉게 갈라지는 걸 보았네. 봉인이 모두 풀렸어. 바르칸이 왕좌에서 눈을 떴네.',r:{exp:95000,gold:30000,items:{xpotion:8,xether:6}}},
 {id:'m9',main:1,npc:'chief',need:'m8',n:'잿불룡 바르칸',goal:{k:'boss',id:'dragon'},where:'태양 사막 동쪽 끝, 재의 왕좌',ask:'이제 세상에서 가장 강한 불과 맞서야 하네. 숨은 던전의 우두머리들조차 녀석 앞에서는 작은 불씨일 뿐이야. 준비가 되기 전에는 절대 가지 말게. 꼭… 살아서 돌아오게.',done:'하늘이… 다시 파랗구먼. 자네가 해냈어. 정말로 해냈어! 이 세상은 영원히 자네 이름을 기억할 걸세.',r:{exp:600000,gold:300000,items:{xpotion:20,xether:20}}});}
