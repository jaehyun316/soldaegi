// 고레벨 사냥터와 던전. 숨은 입구의 위치는 맵을 만들 때 자동으로 정해진다.

// ---------- 새 몬스터 그림 ----------
const SPR={
 toad({R,E,P,eye}){E(16,22,12,8,'#6f9a3f');E(16,25,8,4.5,'#d9d38a',1);E(9,13,4,4,'#86b04a');E(23,13,4,4,'#86b04a');eye(8,12);eye(22,12);R(9,20,14,1,'#2d3a1d');E(6,28,4,2.5,'#577a30');E(26,28,4,2.5,'#577a30');for(const[x,y]of[[8,18],[24,19],[15,16],[20,15]])R(x,y,2,2,'#a8cc5f')},
 snake({R,E,P,D}){E(16,25,13,5,'#3f8a78');E(16,22,10,4.5,'#4fa58f');E(16,19,7,3.5,'#3f8a78');P([[13,20],[20,20],[21,8],[13,8]],'#4fa58f');E(16,8,7,5.5,'#5fbfa5');R(11,6,3,3,'#ffd166');R(18,6,3,3,'#ffd166');R(12,6,1,3,D);R(19,6,1,3,D);R(13,12,1,3,'#fff7e6');R(18,12,1,3,'#fff7e6');R(15,13,2,3,'#ff6f59');R(14,16,5,1,'#c9e6a8');R(14,19,5,1,'#c9e6a8')},
 mud({R,E,P}){E(16,24,13,7,'#6b5238');E(16,15,9,10,'#7f6243');E(5,20,4,6,'#7f6243');E(27,20,4,6,'#6b5238');R(11,11,4,4,'#ffe08a');R(18,11,4,4,'#ffe08a');R(12,13,2,2,'#2a1a12');R(19,13,2,2,'#2a1a12');E(16,20,4,2.5,'#2a1a12',1);for(const[x,y]of[[9,26],[22,27],[14,7]])R(x,y,3,2,'#8fa04a')},
 yeti({R,E,P,D}){R(9,25,5,6,'#c9d8e6');R(18,25,5,6,'#b3c6d9');E(16,19,10,9,'#e6f0f8');E(5.5,20,4,8,'#d3e2ef');E(26.5,20,4,8,'#bfd1e2');E(16,9,8,7,'#f3f9fd');R(11,7,10,7,'#7fa5c9');R(12,8,2,3,'#fff');R(18,8,2,3,'#fff');R(13,9,1,2,D);R(18,9,1,2,D);R(13,12,6,1,D);R(13,13,1,1,'#fff');R(18,13,1,1,'#fff');P([[7,6],[11,4],[6,0]],'#d8c9a0');P([[21,4],[25,6],[26,0]],'#d8c9a0')},
 scorpion({R,E,P}){E(16,22,9,6,'#b5652f');E(16,17,6,4,'#cf7d3d');for(const x of[4,7,24,27])R(x,24+(x%2),3,5,'#8a4a22');E(5,14,4,3.5,'#cf7d3d');E(27,14,4,3.5,'#cf7d3d');R(4,10,2,3,'#8a4a22');R(26,10,2,3,'#8a4a22');E(16,10,2.5,2.5,'#b5652f');E(18,6,2.5,2.5,'#b5652f');E(21,3.5,2.5,2.5,'#cf7d3d');P([[22,5],[25,4],[24,9]],'#ffe08a');R(13,16,2,2,'#1d1a2b');R(17,16,2,2,'#1d1a2b')},
 mummy({R,E,P}){const b='#d9caa0',s='#a8976c';R(11,24,4,7,b);R(17,24,4,7,s);R(10,13,12,12,b);R(5,14,5,3,b);R(3,15,4,3,s);R(22,14,5,3,s);R(25,15,4,3,b);E(16,8,6.5,6,b);for(let y=4;y<28;y+=3)R(10,y,12,1,s);R(11,7,10,3,'#2a1a22');R(12,7,2,2,'#7ff0c0');R(18,7,2,2,'#7ff0c0');R(22,17,1,6,s);R(9,20,1,7,b)},
 mino({R,E,P,D}){R(10,25,4,6,'#5f3a28');R(18,25,4,6,'#4a2c1f');E(16,20,8,7,'#8a5636');E(6,19,3.5,6,'#8a5636');E(26,19,3.5,6,'#6f4329');R(9,22,14,4,'#c8503f');E(16,10,7,6,'#a56a42');E(16,13.5,4.5,3,'#d9a87c');R(13,13,1,1,D);R(18,13,1,1,D);R(15,15,3,1,'#ffd166');R(11,8,3,3,'#ff5a4a');R(18,8,3,3,'#ff5a4a');R(12,9,1,1,'#fff');R(19,9,1,1,'#fff');P([[10,8],[7,8],[2,1],[5,2]],'#f3e3c3');P([[25,8],[22,8],[27,2],[30,1]],'#f3e3c3');R(28,6,2,20,'#7a5230');P([[26,5],[31,5],[31,13],[26,11]],'#c3cedb')},
 mimic({R,E,P,D}){R(4,17,24,13,'#8a5530');R(4,17,24,2,'#6b3f22');P([[3,16],[29,14],[27,4],[6,6]],'#b8733c');R(7,6,20,2,'#d8924f');R(5,15,23,3,'#2a1018');for(let x=6;x<27;x+=4)P([[x,15],[x+3,15],[x+1.5,18]],'#fff7e6');for(let x=7;x<27;x+=4)P([[x,20],[x+3,20],[x+1.5,17]],'#fff7e6');E(16,23,3,5,'#e0506a');R(9,9,4,4,'#ffe08a');R(19,9,4,4,'#ffe08a');R(11,10,2,3,D);R(19,10,2,3,D);R(4,28,3,2,'#6b3f22');R(25,28,3,2,'#6b3f22')},
 fairy({R,E,P,D}){for(const s of[-1,1]){E(16+s*8,12,6,8,'#bfe8ff');E(16+s*7,21,4,5,'#e8c8ff')}R(14,18,2,9,'#f6cfa8');R(17,18,2,9,'#f6cfa8');P([[11,23],[22,23],[19,14],[14,14]],'#ff8fc0');E(16.5,10,5.5,5.5,'#ffd98a');R(13,9,8,5,'#f6cfa8');R(13,8,8,2,'#ffd98a');R(14,10,2,3,'#a8263a');R(18,10,2,3,'#a8263a');R(15,13,4,1,D);R(12,4,10,2,'#7fe0b5');R(16,2,2,2,'#ff7d66')},
 mandra({R,E,P,D}){E(16,20,8,9,'#c99a62');E(16,14,7,6,'#d8ad74');R(8,20,2,8,'#a87a48');R(23,20,2,8,'#a87a48');R(12,28,3,3,'#a87a48');R(18,28,3,3,'#a87a48');R(11,13,3,4,D);R(18,13,3,4,D);E(16,20,3,3.5,'#3a1a1a',1);R(14,18,1,1,'#fff');R(18,18,1,1,'#fff');for(const[x,y]of[[5,3],[10,0],[16,-1],[22,0],[27,3]])P([[14,9],[18,9],[x+3,y+3],[x,y]],'#5fb95a');E(16,7,4,3,'#ff8fc0');E(16,7,1.6,1.4,'#ffe08a',1)},
 deer({R,E,P,D}){E(18,19,9,5.5,'#b9a0f0');for(const x of[10,14,21,25])R(x,22,2,9,x%4?'#8f78cf':'#a58be0');P([[11,19],[16,17],[12,8],[7,9]],'#b9a0f0');E(8,10,5,4,'#cbb8f8');R(3,11,4,3,'#e4d8ff');R(3,12,1,1,D);R(7,9,2,2,'#fff7e6');R(7,9,1,2,D);for(const s of[0,5]){R(8+s,1,2,7,'#8fe3f2');R(6+s,2,2,2,'#8fe3f2');R(10+s,0,2,3,'#dff6ff')}for(const[x,y]of[[16,17],[20,16],[23,19]])R(x,y,2,2,'#efe6ff');E(27,17,2,2,'#efe6ff')},
 ghost({R,E,P,D}){E(16,13,9,10,'#b9b4e0');R(7,13,18,11,'#b9b4e0');for(const[x,c]of[[7,'#b9b4e0'],[13,'#a39dd0'],[19,'#b9b4e0']])P([[x,24],[x+6,24],[x+3,31]],c);R(11,10,4,5,D);R(18,10,4,5,D);R(12,11,1,2,'#8fe3f2');R(19,11,1,2,'#8fe3f2');E(16.5,19,2.5,3,D,1);E(5,17,2.5,3,'#a39dd0');E(27,17,2.5,3,'#a39dd0')},
 worm({R,E,P}){E(16,27,11,3.5,'#c9a05a');for(let i=0;i<5;i++)E(16+Math.sin(i*1.1)*2,26-i*4,7.5-i*.2,3.6,i%2?'#c07a55':'#d18f66');E(17,7,8,6.5,'#d18f66');E(17,7,5.5,4.5,'#4a1f2a',1);for(const[x,y]of[[13,3],[17,2],[21,3],[13,9],[17,10],[21,9]])R(x,y,1,2,'#fff7e6');E(17,7,2,1.8,'#c8405a',1)}};
// 밝기는 그대로 두고 지정한 색으로 물들인다. k는 확대 배율
function recolor(src,col,k){const w=src.width,h=src.height,c=mk(w*k,h*k),g=c.getContext('2d'),d=src.getContext('2d').getImageData(0,0,w,h).data,t=hex(col);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!d[i+3])continue;const p=[d[i],d[i+1],d[i+2]],mn=Math.min(...p),l=(p[0]*.3+p[1]*.55+p[2]*.15)/150;
  if((p[0]===29&&p[1]===26&&p[2]===43)||mn>215)g.fillStyle=`rgb(${p})`;else g.fillStyle=`rgb(${t.map((v,q)=>Math.round(clamp(l<1?v*(.25+.75*l):v+(255-v)*(l-1)*.75,0,255)*.86+p[q]*.14))})`;g.fillRect(x*k,y*k,k,k)}return c}

// ---------- 새 사냥터의 몬스터 ----------
Object.assign(ITEMS,{
 toxin:{n:'독주머니',sell:95,d:'늪의 몬스터가 떨어뜨린다',c:'#8fd14f'},
 frost:{n:'서리 결정',sell:170,d:'설원의 몬스터가 떨어뜨린다',c:'#a9e8f7'},
 gem:{n:'사막 보석',sell:300,d:'사막의 몬스터가 떨어뜨린다',c:'#ffb545'}});
Object.assign(MON,{
 toad:{n:'독늪 두꺼비',lv:19,hp:1.2,a:1,d:1,s:.7,poison:.3,drop:[['toxin',.5],['hpotion',.15]]},
 snake:{n:'늪 독사',lv:21,hp:.95,a:1.15,d:.9,s:1.3,poison:.45,drop:[['toxin',.55],['ether',.2]]},
 mud:{n:'진흙 괴물',lv:23,hp:1.5,a:1.1,d:1.3,s:.5,calm:1,drop:[['toxin',.6],['ore',.6]]},
 frostwolf:{n:'서리 늑대',of:'wolf',col:'#a9c9ea',lv:27,hp:1,a:1.15,d:.95,s:1.4,link:1,drop:[['frost',.5],['hpotion',.2]]},
 icewisp:{n:'얼음 정령',of:'wisp',col:'#cfeeff',lv:29,hp:.9,a:1.1,d:.8,s:1,far:'#dff6ff',drop:[['frost',.5],['ether',.3]]},
 yeti:{n:'설인',lv:32,hp:1.6,a:1.2,d:1.2,s:.8,drop:[['frost',.65],['hpotion',.3]]},
 scorpion:{n:'붉은 전갈',lv:36,hp:1,a:1.15,d:1.3,s:1.2,poison:.4,link:1,drop:[['gem',.45],['hpotion',.2]]},
 mummy:{n:'떠도는 미라',lv:39,hp:1.35,a:1.15,d:1.05,s:.7,drain:.4,drop:[['gem',.5],['ether',.3]]},
 worm:{n:'모래 벌레',lv:42,hp:1.4,a:1.25,d:1,s:.9,far:'#e6c48b',drop:[['gem',.6],['xpotion',.08]]}});
for(const i of['toad','snake','mud','frostwolf','icewisp','yeti','scorpion','mummy','worm']){const m=MON[i];m.xp=m.hp*1.5;m.hp*=3.2;m.a*=1.6;m.d*=1.2}
Object.assign(ESS,{
 toad:{p:.025,c:'#8fd14f',f:{hp:90,def:10}},snake:{p:.025,c:'#4fa58f',f:{am:20,agi:4}},mud:{p:.02,c:'#a8764a',f:{def:22,hp:80}},
 frostwolf:{p:.025,c:'#a9c9ea',f:{am:26,crit:2}},icewisp:{p:.025,c:'#dff6ff',f:{am:18,mp:60}},yeti:{p:.02,c:'#e6f0f8',f:{hp:220,def:20,am:12}},
 scorpion:{p:.02,c:'#e07a3a',f:{am:34,critd:.08}},mummy:{p:.02,c:'#d9caa0',f:{drain:.02,hp:180}},worm:{p:.02,c:'#d18f66',f:{am:42,crit:2}}});
Object.assign(ITEMS,{relic:{n:'미궁의 조각',sell:230,d:'망각의 미궁 몬스터가 떨어뜨린다',c:'#b9b4e0'},feather:{n:'불사조의 깃털',d:'쓰러지는 순간 한 번 되살아난다. 하나만 가질 수 있다',c:'#ff9a3d'}});
Object.assign(MON,{
 ghost:{n:'길 잃은 망령',lv:30,hp:3.2,a:1.7,d:1,s:1.1,far:'#b9b4e0',drop:[['relic',.5],['ether',.3]]},
 mimic:{n:'미믹',lv:32,hp:4.6,a:2,d:1.4,s:1.2,eye:3,drop:[['relic',.55],['ore',.8],['xpotion',.12]]},
 minoS:{n:'미궁지기',of:'mino',col:'#a08a78',lv:35,hp:5.4,a:2,d:1.3,s:1,heavy:0,drop:[['relic',.7],['hpotion',.3]]},
 mino:{n:'미노타우로스',lv:40,boss:1,elite:1,big2:1,hp:22,a:3.1,d:1.6,s:1.1,gx:4,big:['돌진',1.8],drop:[['horn9',1],['xpotion',1]]}});
// 숨은 사냥터의 몬스터: 주인공 레벨을 따라 강해진다
Object.assign(ITEMS,{petal:{n:'꿈꾸는 꽃잎',sell:260,d:'숨은 정원의 몬스터가 떨어뜨린다',c:'#ff8fc0'}});
Object.assign(MON,{
 fairy:{n:'장난꾸러기 요정',lv:15,scale:2,elite:1,hp:4,a:1.8,d:1,s:1.3,far:'#ff8fc0',gx:2,drop:[['petal',.5],['xether',.12]]},
 mandra:{n:'만드라고라',lv:15,scale:2,elite:1,hp:6,a:1.9,d:1.3,s:.7,poison:.25,gx:2,drop:[['petal',.6],['xpotion',.12]]},
 deer:{n:'별빛 사슴',lv:15,scale:3,elite:1,hp:5,a:2.1,d:1.2,s:1.6,link:1,gx:2,drop:[['petal',.6],['ore',.5]]},
 queen:{n:'정원의 여왕 티타',of:'fairy',col:'#d86fe0',lv:18,scale:4,boss:1,elite:1,big2:1,hp:15,a:2.6,d:1.5,s:1.2,gx:5,big:['꽃의 심판',1.8],drop:[['tiara',1],['xpotion',1],['xether',1]]}});
addEq('tiara',{n:'여왕의 티아라',slot:'c',str:20,int:20,vit:20,agi:20,price:20000,f:{mpr:.6,loot:.15,amp:.08}});
Object.assign(ESS,{fairy:{p:.02,c:'#ff8fc0',dun:'garden',f:{am:24,mpr:.16,move:.025}},mandra:{p:.02,c:'#5fb95a',dun:'garden',f:{hp:240,hpr:.0025,pres:.13}},deer:{p:.02,c:'#b9a0f0',dun:'garden',f:{am:30,crit:3,move:.04}},queen:{p:.25,c:'#d86fe0',dun:'garden',f:{amp:.18,hpp:.18,loot:.1,mpr:.12}}});
addEq('horn9',{n:'미궁왕의 뿔',slot:'c',str:34,int:34,vit:28,agi:12,price:24000,f:{move:.08,bossd:.12}});
Object.assign(ESS,{ghost:{p:.025,c:'#b9b4e0',f:{am:22,eva:.03}},mimic:{p:.025,c:'#d8924f',f:{am:16,gold:.2,loot:.12}},minoS:{p:.02,c:'#a08a78',f:{am:32,hp:120,bossd:.03}},mino:{p:.25,c:'#c8503f',f:{am:40,amp:.16,hpp:.16,bossd:.12}}});
Object.assign(ITEMS,{xpotion:{n:'특급 물약',use:{hpp:.45},price:420,d:'최대 체력의 45% 회복'},xether:{n:'특급 마나 물약',use:{mpp:.5},price:360,d:'최대 MP의 50% 회복'}});

// ---------- 던전 ----------
// [맵 id, 사냥터, 레벨, 이름, 바닥, 벽, 몬스터 둘, 우두머리]  몬스터: [원본, 이름, 색, 정수 종류]
const DUN=[
 ['d1','field',14,'슬라임 굴','moss','wcave',[['slime','맹독 슬라임','#8fce2f','am'],['slime','황금 슬라임','#f0b52a','gold']],['slime','슬라임 대왕','#3f7fe0','만물 삼키기']],
 ['d2','field',22,'잊힌 왕릉','stone','wrock',[['rabbit','핏빛 뿔토끼','#c8283c','crit'],['shroom','광기 버섯','#6b3fd0','def']],['rabbit','만월의 토끼왕','#b9c4ff','달빛 추락']],
 ['d3','forest',26,'달 없는 굴','soot','wcave',[['wolf','칠흑 늑대','#3a3550','am'],['wolf','은빛 늑대','#cfd8e6','agi']],['wolf','달을 삼킨 늑대','#6a4fc0','월식']],
 ['d4','forest',32,'도깨비 불야성','ash','wforge',[['wisp','붉은 도깨비불','#ff4a3a','mp'],['goblin','고블린 근위병','#4f7fa8','def']],['chief','고블린 황제','#b03050','황제의 철퇴']],
 ['d5','mine',36,'핏빛 둥지','cave','wash',[['bat','흡혈 박쥐','#b01f38','drain'],['skeleton','해골 기사','#7a90c0','crit']],['bat','밤의 군주','#4a1f6b','피의 폭풍']],
 ['d6','mine',42,'거인의 심장','ash','wforge',[['golem','용암 골렘','#e0592a','hp'],['golem','흑요석 골렘','#3f3a55','def']],['crystal','태고의 거신','#4f8f5a','대지 분쇄']],
 ['d7','sanctum',46,'재의 감옥','soot','wash',[['imp','지옥 임프','#8a1f5a','am'],['skeleton','불타는 해골','#ff8a3a','critd']],['imp','재의 대공','#6f6470','지옥문']],
 ['d8','sanctum',54,'용의 무덤','stone','wcave',[['skeleton','용아병','#d9b84a','hp'],['wisp','용의 혼불','#5fe0a0','am']],['dragon','명계룡 네크라','#4a3f8a','죽음의 숨결']],
 ['d9','swamp',58,'가라앉은 사원','moss','wrock',[['toad','고대 두꺼비','#3f9f9a','def'],['snake','사원의 독사','#d0a030','crit']],['snake','이무기','#2f6fd0','승천']],
 ['d10','swamp',64,'썩은 심장','soot','wcave',[['mud','살점 괴물','#c05a6a','hp'],['shroom','심장 버섯','#e02f50','drain']],['mud','늪의 부패왕','#6f7f2a','부패의 물결']],
 ['d11','snow',70,'서리 미궁','ice','wice',[['icewisp','칼바람 정령','#5fa8ff','mp'],['frostwolf','빙랑','#6fc4f0','am']],['yeti','설산의 폭군','#7f9fe0','눈사태']],
 ['d12','snow',78,'얼어붙은 왕궁','ice','wice',[['skeleton','얼음 기사','#7fd0ea','def'],['yeti','왕궁 설인','#b9a0e8','hp']],['crystal','빙하 거신','#5fb8e8','절대 영역']],
 ['d13','desert',88,'파라오의 잠자리','sand','wsand',[['mummy','저주받은 미라','#7f9f6a','drain'],['scorpion','황금 전갈','#f0c030','critd']],['mummy','파라오 아켄','#f0b83a','태양의 심판']],
 ['d14','desert',100,'세계의 끝','ash','wash',[['worm','공허 벌레','#5a3fa8','am'],['imp','종말의 사도','#3f3a4a','crit']],['dragon','종말룡 아포칼','#2f2a3f','세계 종결']],
 ['d15','maze',52,'거울 회랑','ice','wice',[['ghost','거울 망령','#8fd8ff','mp'],['mimic','보석 미믹','#c86fe0','gold']],['mimic','탐욕의 왕','#e0b030','황금 폭식']],
 ['d16','maze',62,'시간의 틈','stone','wash',[['minoS','멈춘 파수꾼','#5f7f9f','critd'],['ghost','어제의 그림자','#4a3f7a','am']],['mino','시간을 먹는 황소','#7a3fc0','영겁의 돌진']],
 ['d17','garden',40,'꿈의 온실','moss','wrock',[['mandra','독니 만드라고라','#8f3fc0','hp'],['fairy','가시 요정','#3fbf6a','am']],['mandra','뿌리의 군주','#c0503f','세계수 붕괴']],
 ['d18','garden',75,'잠든 별의 무덤','ice','wash',[['deer','유성 사슴','#4f7fe0','crit'],['fairy','어둠 요정','#4a3a6a','mp']],['deer','별을 삼킨 사슴','#ffd166','별의 종말']]];
// 정수 종류별 효과: 레벨에 비례
const EFF={am:L=>({am:L*1.1}),gold:L=>({gold:.25,am:L*.5}),crit:L=>({am:L*.7,crit:4}),critd:L=>({am:L*.7,critd:.2}),def:L=>({def:L*.9,hp:L*2}),hp:L=>({hp:L*9,def:L*.3}),agi:L=>({agi:L*.35,am:L*.5}),mp:L=>({mp:L*3,am:L*.8}),drain:L=>({drain:.025,hp:L*4})};
const DBOSS=[['amp','hpp'],['amp','critd'],['hpp','critd']];
for(const[id,from,lv,name,floor,wl,ms,bs]of DUN){
 ms.forEach(([of,n,col,k],i)=>{const o=MON[of],m=id+'ab'[i],f=EFF[k](lv);for(const q in f)if(f[q]>1)f[q]=Math.round(f[q]);
  MON[m]={n,of,col,lv,elite:1,xp:4,hp:(8+lv*.07)*Math.min(1.25,Math.max(.85,o.hp)),a:2.4+lv*.022,d:1.5,s:Math.max(.5,o.s),far:o.far,heavy:o.heavy,link:o.link,poison:o.poison,drain:o.drain,drop:[['xpotion',.07],['xether',.06],['ore',.5]]};
  ESS[m]={p:.02,c:col,f,dun:id}});
 const[of,n,col,big]=bs,o=MON[of],m=id+'z',t=+id.slice(1),pw=+(.1+lv*.0022).toFixed(2),ks=DBOSS[t%3];
 MON[m]={n,of,col,big2:!o.boss||of==='mino',lv:lv+4,boss:1,elite:1,hp:14+lv*.22,a:2.2+lv*.024,d:1.6,s:Math.max(.7,o.s),far:0,heavy:o.heavy,poison:o.poison,big:[big,1.85],pats:3,drop:[['xpotion',1],['xether',1]]};
 ESS[m]={p:.15,c:col,f:{am:lv,[ks[0]]:pw,[ks[1]]:pw},dun:id};
 MAPDEF[id]={w:36,h:33,fill:'#',seed:900+t*7,p:{n:name,floor,wall:wl,bgm:'dungeon',cave:1,dark:.5,amb:t%2?'dust':'ember',dun:1,lv},make(M){
  const fx=M.r()<.5,X=x=>fx?35-x:x,j=()=>M.r()*2-1,R=[[7,26],[18,25],[29,23],[27,13],[16,14],[8,7]].map(([x,y],i)=>[Math.round(X(x)+(i<5?j():0)),Math.round(y+(i<5?j():0))]);
  R.forEach(([x,y],i)=>M.blob(x,y,[4,4.5,4.5,4.5,5,5.6][i],[3,3.2,4,3.6,3.6,4.6][i],'_'));const way=()=>{for(let i=0;i<5;i++)M.line(R[i][0],R[i][1],R[i+1][0],R[i+1][1],2,'_')};way();M.scatter('r',.04,'_');way();
  const[ex,ey]=R[0];M.line(ex,ey,ex,30,1,'_');M.set(ex,31,'_');const[bx,by]=R[5];M.blob(bx,by,4,3.2,'_');M.set(bx,by-3,'_');
  const pr=getMap(from).exits.find(e=>e.to===id);M.exits=[{x:ex,y:31,to:from,tx:pr.x,ty:pr.y+1,d:'down'}];M.start=[ex,29];
  M.chests=[{x:bx,y:by-3,i:{}}];M.bosses=[{id:m,x:bx,y:by}];
  M.zones=[1,2,3,4].map(i=>({x:R[i][0]-4,y:R[i][1]-3,w:9,h:7,n:4,t:[id+'a',id+'b'],max:1}))}}}

// ---------- 새 사냥터 맵 ----------
Object.assign(MAPDEF,{
 swamp:{w:46,h:34,fill:'.',seed:301,p:{n:'안개 늪',floor:'swamp',bgm:'forest',amb:'fly',tree:'dtree',liq:['swampw','#5a5a3a','#2f4a3a'],gc:'#5f7a4a',bgc:'#2f4030',fog:1},make(M){
  M.border(2,'T');for(const[x,y,a,b]of[[10,8,4,2.5],[24,7,3.5,3],[37,10,4,3],[12,25,4.5,3],[27,26,5,2.6],[39,25,3,3.5],[20,16.5,2.5,1.4]])M.blob(x,y,a,b,'~');M.scatter('T',.07,'.');M.scatter('r',.015,'.');
  M.rect(0,16,46,2,',');M.rect(16,4,2,26,',');M.rect(32,5,2,25,',');M.rect(19,16,4,2,'b');M.scatter('w',.2,'.');M.rect(3,12,4,4,'.');M.portal={x:4,y:13};
  M.exits=[...[16,17].map(y=>({x:0,y,to:'city',tx:34,ty:y+1,d:'left'})),...[16,17].map(y=>({x:45,y,to:'snow',tx:1,ty:y+1,d:'right'}))];M.obj('sign',8,14);M.obj('sign',42,14);M.chests=[{x:41,y:4,i:{hpotion:5,xpotion:1},g:900}];M.rect(40,4,3,3,'.');M.line(41,6,33,8,1,'.');
  M.zones=[{x:4,y:4,w:14,h:26,n:8,t:['toad','snake'],max:1},{x:18,y:4,w:14,h:26,n:8,t:['toad','snake','mud'],max:1},{x:32,y:4,w:11,h:26,n:7,t:['mud','snake'],max:1}]}},
 snow:{w:46,h:36,fill:'.',seed:317,p:{n:'얼어붙은 설원',floor:'snow',bgm:'city',amb:'snow',tree:'spine',liq:['water','#c9e0ee','#6fb5d3'],gc:'#e6f0f6',bgc:'#c3d6e2'},make(M){
  M.border(2,'T');for(const[x,y,a,b]of[[12,9,4,3],[33,8,5,2.6],[24,27,6,3]])M.blob(x,y,a,b,'~');for(const[x,y,a,b]of[[7,27,3,3],[39,26,3,3.5],[22,8,2.5,3]])M.blob(x,y,a,b,'T');M.scatter('T',.05,'.');M.scatter('r',.03,'.');
  M.rect(0,17,46,2,',');M.rect(18,4,2,29,',');M.rect(36,5,2,27,',');M.rect(3,13,4,4,'.');M.portal={x:4,y:14};
  M.exits=[...[17,18].map(y=>({x:0,y,to:'swamp',tx:44,ty:y-1,d:'left'})),...[17,18].map(y=>({x:45,y,to:'desert',tx:1,ty:y,d:'right'}))];M.obj('sign',8,15);M.obj('sign',42,15);M.chests=[{x:4,y:4,i:{xpotion:3},g:1800}];M.rect(3,4,4,3,'.');M.line(5,6,18,14,1,'.');
  M.zones=[{x:4,y:4,w:14,h:28,n:8,t:['frostwolf','icewisp'],max:1},{x:18,y:4,w:14,h:28,n:8,t:['frostwolf','icewisp','yeti'],max:1},{x:32,y:4,w:11,h:28,n:7,t:['yeti','icewisp'],max:1}]}},
 desert:{w:48,h:36,fill:'.',seed:331,p:{n:'태양 사막',floor:'sand',bgm:'field',amb:'sand',tree:'cactus',liq:['water','#7fae4c','#2f7fa5'],gc:'#e8cc8a',bgc:'#d9b56f',path:'stone'},make(M){
  M.border(2,'r');M.blob(24,26,4,2.6,'~');M.scatter('T',.05,'.');M.scatter('r',.04,'.');M.rect(0,17,44,2,',');M.rect(14,4,2,29,',');M.rect(33,4,2,29,',');M.rect(3,13,4,4,'.');M.portal={x:4,y:14};
  for(const[x,y]of[[20,8],[23,8],[26,8],[20,12],[26,12],[40,8],[40,12]])M.obj('pillar',x,y);
  M.exits=[17,18].map(y=>({x:0,y,to:'snow',tx:44,ty:y,d:'left'}));M.obj('sign',8,15);M.chests=[{x:44,y:31,i:{xpotion:4,xether:3},g:4000}];M.rect(43,30,3,3,'.');M.line(44,30,34,26,1,'.');
  M.zones=[{x:4,y:4,w:14,h:28,n:8,t:['scorpion','mummy'],max:1},{x:18,y:4,w:15,h:28,n:9,t:['scorpion','mummy','worm'],max:1},{x:33,y:4,w:12,h:28,n:7,t:['worm','mummy'],max:1}]}}});
PORTALS.push('maze','swamp','snow','desert');
// 망각의 미궁: 20x20칸, 길 너비 2. 막다른 길이 많고 고리는 조금만 있다
MAPDEF.maze={w:61,h:61,fill:'#',seed:777,p:{n:'망각의 미궁',floor:'stone',wall:'wrock',bgm:'dungeon',cave:1,dark:.58,amb:'dust'},make(M){const N=20,r=M.r,X=i=>1+i*3,seen=new Set(),K=(a,c)=>a+','+c,inR=(a,c)=>a>=8&&a<=11&&c>=8&&c<=11,deg={};
  const open=(a,c,dx,dy)=>{M.rect(X(a)+Math.min(0,dx*1),X(c)+Math.min(0,dy*1),dx?3:2,dy?3:2,'_');for(const k of[K(a,c),K(a+dx,c+dy)])deg[k]=(deg[k]||0)+1};
  for(let a=0;a<N;a++)for(let c=0;c<N;c++)M.rect(X(a),X(c),2,2,'_');
  for(let a=8;a<=11;a++)for(let c=8;c<=11;c++)seen.add(K(a,c));M.rect(X(8),X(8),11,11,'_');
  const st=[[10,0]];seen.add(K(10,0));while(st.length){const[a,c]=st[st.length-1],o=[[0,1],[0,-1],[1,0],[-1,0]].filter(([x,y])=>a+x>=0&&c+y>=0&&a+x<N&&c+y<N&&!seen.has(K(a+x,c+y)));if(!o.length){st.pop();continue}const[x,y]=o[r()*o.length|0];open(a,c,x,y);seen.add(K(a+x,c+y));st.push([a+x,c+y])}
  // 가운데 방으로 들어가는 문은 아래쪽 하나뿐
  open(9,11,0,1);
  for(let i=0;i<16;i++){const a=r()*(N-1)|0,c=r()*(N-1)|0,v=r()<.5;if(!inR(a,c)&&!inR(a+(v?1:0),c+(v?0:1)))open(a,c,v?1:0,v?0:1)}
  M.rect(X(10),0,2,1,'_');M.exits=[0,1].map(i=>({x:X(10)+i,y:0,to:'city',tx:17+i,ty:30,d:'up'}));M.portal={x:X(9),y:X(0)};M.rect(X(10)-3,X(0),2,2,'_');M.rect(X(10)-1,X(0),1,2,'_');
  const ends=Object.keys(deg).filter(k=>deg[k]===1).map(k=>k.split(',').map(Number)).filter(([a,c])=>!inR(a,c)&&Math.hypot(a-10,c)>5),pickN=(n,q)=>{const s=[];while(s.length<n&&q.length)s.push(q.splice(r()*q.length|0,1)[0]);return s};
  const loot=[{i:{xpotion:3},g:2500},{i:{xether:3},g:2500},{i:{ore:20},g:3000},{i:{xpotion:2,xether:2},g:4000},{i:{relic:8},g:2000},{i:{feather:1},g:0},{i:{ore:12,xpotion:2},g:5000}];M.chests=pickN(loot.length,ends).map(([a,c],i)=>({x:X(a),y:X(c),...loot[i]}));
  M.bosses=[{id:'mino',x:X(9)+2,y:X(9)+1}];M.zones=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++)M.zones.push({x:1+a*15,y:1+c*15,w:14,h:14,n:3,t:['ghost','mimic','minoS'],max:1})}};
PORTALS.push('garden');
MAPDEF.garden={w:42,h:38,fill:'.',seed:909,p:{n:'요정의 비밀 정원',floor:'dream',bgm:'city',amb:'fly',tree:'ptree',liq:['water','#f6d6ea','#6fb5d3'],gc:'#c9a0dc',bgc:'#7a5a9a',hidden:1},make(M){
  M.border(2,'T');for(const s of[0,1]){const X=x=>s?41-x:x;M.blob(X(9),10,3.5,3,'~');M.blob(X(8),27,3.2,3.6,'T');M.blob(X(15),20,2.2,2,'~');M.blob(X(14),31,2.4,1.8,'T')}
  M.scatter('T',.04,'.');M.scatter('r',.015,'.');M.blob(20.5,9,6.5,5,'.');M.rect(20,4,2,31,'p');M.rect(5,18,32,2,'p');M.rect(16,24,10,6,'p');M.obj('fountain',20,26,2,2);M.rect(19,29,4,3,'p');M.scatter('f',.3,'.');M.scatter('w',.12,'.');
  for(const[x,y]of[[15,24],[26,24],[15,29],[26,29],[14,6],[27,6],[14,12],[27,12]])if(M.at(x,y)!=='~')M.obj('orbpost',x,y);M.portal={x:24,y:32};M.rect(22,31,5,3,'.');
  const pr=getMap('field').exits.find(e=>e.to==='garden');M.start=[20,33];M.rect(20,31,2,7,'p');M.exits=[20,21].map(x=>({x,y:37,to:'field',tx:pr.x,ty:pr.y+1,d:'down'}));M.chests=[{x:4,y:4,i:{xpotion:3,xether:3},g:3000},{x:37,y:4,i:{ore:15},g:3000}];M.rect(3,4,3,3,'.');M.rect(36,4,3,3,'.');M.line(5,6,5,18,1,'.');M.line(36,6,36,18,1,'.');
  M.bosses=[{id:'queen',x:20,y:9}];M.zones=[{x:3,y:3,w:14,h:15,n:6,t:['fairy','mandra'],max:1},{x:25,y:3,w:14,h:15,n:6,t:['fairy','deer'],max:1},{x:3,y:19,w:13,h:16,n:6,t:['mandra','deer'],max:1},{x:26,y:19,w:13,h:16,n:6,t:['deer','mandra','fairy'],max:1}]}};
const SIGN={city:'남쪽: 망각의 미궁. 들어간 사람은 많지만 나온 사람은 드물다. 돌아가는 길을 꼭 기억할 것!',swamp:'서쪽: 마탑도시. 동쪽: 얼어붙은 설원.',snow:'서쪽: 안개 늪. 동쪽: 태양 사막.',desert:'서쪽: 얼어붙은 설원.'};
// 숨은 입구: 나무, 바위, 벽 가운데 하나를 골라 지나갈 수 있게 만든다
// 이미 알려진 위치가 맵을 고쳐도 바뀌지 않게 적어 둔다
const PIN={field:{d2:[18,20],garden:[31,19]},forest:{d3:[36,22],d4:[7,21]},mine:{d5:[10,11],d6:[24,24]},sanctum:{d7:[14,2],d8:[3,2]},swamp:{d9:[26,11],d10:[10,11]},snow:{d11:[6,29],d12:[26,31]},desert:{d13:[21,14],d14:[26,4]},maze:{d15:[45,39],d16:[25,45]},garden:{d17:[15,32],d18:[37,21]}};
function hideDoors(M){const l=DUN.filter(d=>d[1]===M.id&&d[0]!=='d1');if(M.id==='field')l.push(['garden']);if(!l.length)return;const W=M.w,H=M.h,s=(x,y)=>SOLID.has(M.at(x,y)),seen=new Set(),q=[];
 for(const e of M.exits)for(const d of[[0,1],[0,-1],[1,0],[-1,0]]){const x=e.x+d[0],y=e.y+d[1];if(!q.length&&!s(x,y)&&x>0&&y>0&&x<W-1&&y<H-1){q.push([x,y]);seen.add(x+','+y)}}
 const hard=(x,y)=>s(x,y)||M.npcs.some(n=>n[1]===x&&n[2]===y)||M.chests.some(c=>c.x===x&&c.y===y);
 for(let i=0;i<q.length;i++)for(const d of[[0,1],[0,-1],[1,0],[-1,0]]){const x=q[i][0]+d[0],y=q[i][1]+d[1],k=x+','+y;if(!seen.has(k)&&!hard(x,y)){seen.add(k);q.push([x,y])}}
 const far=(x,y,a,n)=>a.every(o=>Math.hypot(o.x-x,o.y-y)>=n),r=rng(4242+M.w*13+M.id.length*77),c=[];
 for(let y=2;y<H-3;y++)for(let x=2;x<W-2;x++)if('Tr#'.includes(M.at(x,y))&&seen.has(x+','+(y+1))&&M.at(x,y+1)!==','&&far(x,y,M.exits,7)&&far(x,y,M.bosses,5)&&far(x,y,M.chests,4)&&far(x,y,M.portal?[M.portal]:[],6))c.push([x,y]);
 M.sec={};const put=[];for(const d of l){const f=PIN[M.id]?.[d[0]];if(f){put.push({x:f[0],y:f[1]});M.sec[f[0]+','+f[1]]=1;M.exits.push({x:f[0],y:f[1],to:d[0],d:'up',secret:1});continue}const o=c.filter(([x,y])=>far(x,y,put,11)),p=(o.length?o:c)[r()*(o.length||c.length)|0];put.push({x:p[0],y:p[1]});M.sec[p[0]+','+p[1]]=1;M.exits.push({x:p[0],y:p[1],to:d[0],d:'up',secret:1})}}
// 던전에 들어가기 전에 꼭 물어본다
const askDungeon=e=>lock(async()=>{const D=MAPDEF[e.to].p,first=!S.seen[e.to];S.dir='up';if(D.hidden){if(first){sfx('lv');burst(hpx+8,hpy,40,'#ff8fc0');await say(null,'나무 사이로 분홍빛이 새어 나온다. 이런 곳에 길이 있었다니!');S.seen[e.to]=1}if(await say(null,`${D.n}. 이곳의 몬스터는 들어온 사람만큼 강해진다고 한다. 들어갈까?`,['들어간다','물러난다'])===0){const m=getMap(e.to);await go(e.to,m.start[0],m.start[1],'up')}else{S.x=e.x;S.y=e.y+1;S.dir='down';labels()}return}if(first&&e.secret){sfx('chest');await say(null,'이럴 수가, 숨겨진 틈새를 발견했다! 안쪽에서 엄청난 기운이 느껴진다…')}S.seen[e.to]=1;
 if(await say(null,`${D.n}. 이곳의 몬스터는 바깥과 차원이 다르다. 대신 엄청난 보물이 잠들어 있다. 쓰러지면 모든 것을 잃는다. 들어갈까?`,['들어간다','물러난다'])===0){const m=getMap(e.to);await go(e.to,m.start[0],m.start[1],'up')}else{S.x=e.x;S.y=e.y+1;S.dir='down';labels()}})();

// ---------- 새 타일과 물건 ----------
function moreArt(){OBJ.ptree=['#f08fc0','#e06fb0','#a98af0'].map((c,i)=>recolor(OBJ.tree[i],c,1));const r=rng(77),base=(a,b,d,n)=>{const c=mk(T,T),{R}=pen(c);R(0,0,T,T,a);for(let i=0;i<n;i++){const x=r()*14|0,y=r()*14|0;R(x,y,2,1,b);if(r()<.5)R(x+1,y+1,1,1,d)}return c};
 for(const[k,a,b,d]of[['swamp','#5f7a4a','#4c653d','#7d9660'],['snow','#e6f0f6','#d0e0ea','#ffffff'],['sand','#e8cc8a','#d9b874','#f3dfaa'],['ice','#a9cfe0','#8fbcd1','#d3ecf5'],['dream','#c9a0dc','#b086c8','#e6c8f2']])TILE[k]=[4,7,3,9].map(n=>base(a,b,d,n));
 TILE.swampw=[0,1,2].map(f=>{const c=mk(T,T),{R}=pen(c);R(0,0,T,T,'#4a6b52');R((2+f*3)%13,3,4,1,'#6b8f68');R((9+f*3)%13,8,3,1,'#5c7f5e');R((5+f*3)%13,12,2,2,'#7fa05a');return c});
 const wl=q=>{const t=mk(T,T),f=mk(T,T),a=pen(t),b=pen(f);a.R(0,0,T,T,tone(q,-.5));for(let i=0;i<5;i++)a.R(r()*13|0,r()*14|0,3,1,tone(q,-.4));b.R(0,0,T,T,q);b.R(0,0,T,2,tone(q,.4));for(const[x,y,w]of[[0,3,7],[8,3,7],[4,9,8],[13,9,3],[0,9,3]]){b.R(x,y,w,5,tone(q,r()*.2-.1));b.R(x,y+5,w,1,tone(q,-.3))}b.R(0,14,T,2,tone(q,-.35));return{top:t,face:f}};TILE.wice=wl('#6fa5c4');TILE.wsand=wl('#c99a5a');
 const O=(k,col,l)=>{OBJ[k]=l.map(f=>{const c=mk(32,40);f(pen(c));return outline(c,col)})};
 const dt=s=>p=>{p.P([[13,39],[20,39],[18,14],[15,14]],'#5a4a42');p.R(17,16,1,22,'#3f332e');for(const[x,y,w]of s){p.R(Math.min(16,x),y,Math.abs(16-x)+1,2,'#5a4a42');p.R(x,y-5,2,6,'#5a4a42')}p.E(10,13,4,2.5,'#6f8a4a');p.E(22,10,5,3,'#5f7a42');p.R(8,15,1,6,'#6f8a4a');p.R(24,12,1,7,'#5f7a42')};
 O('dtree','#1f2a24',[dt([[7,20],[25,17],[10,12]]),dt([[6,16],[26,22],[21,10]]),dt([[9,23],[24,14],[12,9]])]);
 O('spine','#2a4456',['#4f8a90','#5b97a0','#477f88'].map(q=>p=>{p.R(14,32,4,7,'#5f4030');for(const[y,w]of[[14,8],[23,11],[33,14]]){p.P([[16-w,y],[16+w,y],[16,y-14]],q);p.P([[16-w*.7,y-4],[16+w*.6,y-5],[16,y-14]],'#f3f9fd');p.R(16-w+1,y-2,w*1.2,2,'#dcebf3')}}));
 O('cactus','#2a3a24',[0,1,2].map(i=>p=>{const q=['#5f9a52','#6fa85a','#558c4c'][i];p.E(16,26,5,13,q);p.R(6,20+i,4,9,q);p.R(6,27+i,8,3,q);p.R(22,16+i,4,9,q);p.R(18,23+i,8,3,q);for(let y=16;y<38;y+=4){p.R(14,y,1,2,'#d3e8a0');p.R(18,y+2,1,2,'#d3e8a0')}if(i===1){p.R(14,11,4,3,'#ff8bb0')}}))}
const SONGS_ADD={dungeon:{b:.19,l:[57,0,0,60,0,59,0,0,57,0,0,64,0,63,0,0,57,0,0,60,0,59,0,56,57,0,0,0,0,0,0,0,65,0,0,64,0,60,0,0,62,0,0,60,0,56,0,0,57,0,60,0,64,0,68,0,69,0,0,0,68,0,0,0],c:[45,41,45,40,38,41,45,40]}};

// ---------- 던전 보상 ----------
// 던전마다 전설 장비가 하나씩 있다. 무기는 자기 직업에 맞는 종류로 나온다
const LEGEND={};
{const W={d1:'왕젤리',d4:'도깨비왕의',d7:'지옥불',d10:'심장을 삼킨',d13:'태양신의',d16:'시간을 가르는'},A={d2:'왕릉의 수호갑',d5:'밤의 군주 망토',d8:'용뼈 갑옷',d11:'만년설 갑옷',d14:'종말의 갑주',d17:'세계수 껍질 갑옷'},C={d3:'월식의 목걸이',d6:'거신의 심장',d9:'이무기의 여의주',d12:'빙하의 왕관',d15:'진실의 거울',d18:'별의 눈물'},wn={sword:'대검',staff:'지팡이',dagger:'단검',bow:'장궁',glove:'권갑',stick:'막대기'};
 for(const[id,,lv]of DUN){const g={leg:1,price:lv*700,dun:id};
  if(W[id]){LEGEND[id]=t=>'L'+id+(t==='none'?'stick':t);for(const t in wn){const v=30+lv*4;addEq('L'+id+t,{...g,n:W[id]+' '+wn[t],slot:'w',wt:t,atk:t==='staff'?Math.round(v*.4):v,mag:t==='staff'||t==='stick'?v:0,agi:t==='dagger'?Math.round(lv*.35):0,f:{critd:.3,crit:5}})}}
  if(A[id]){LEGEND[id]=()=>'L'+id;addEq('L'+id,{...g,n:A[id],slot:'a',def:Math.round(20+lv*2.2),vit:Math.round(lv*.4),f:{hpp:.2}})}
  if(C[id]){LEGEND[id]=()=>'L'+id;const v=Math.round(lv*.9);addEq('L'+id,{...g,n:C[id],slot:'c',str:v,int:v,vit:v,agi:Math.round(v*.5),f:{amp:.15,drain:.02}})}}}
for(const[id]of DUN){for(const k of'ab'){const m=MON[id+k];m.xp=8;m.gx=3;ESS[id+k].p=.04}MON[id+'z'].gx=4;ESS[id+'z'].p=.3}
// 우두머리를 쓰러뜨릴 때마다 상자가 한 번 열린다. 첫 정복 보상은 특별하다
async function dungeonChest(){const id=S.map,lv=MAPDEF[id].p.lv,k=id+0;if(S.chests[k])return void await say(null,'빈 상자다. 우두머리가 다시 나타났다가 쓰러지면 또 채워진다.');
 if(!S.bosses[id+'z']||mobs.some(m=>m.boss))return void await say(null,'우두머리의 기운이 상자를 봉인하고 있다. 쓰러뜨려야 열 수 있다!');
 const first=!S.clear[id];S.chests[k]=1;S.clear[id]=(S.clear[id]||0)+1;const out=[],g=lv*(first?800:250),L=LEGEND[id](wtOf()),it=first?{xpotion:8,xether:8,ore:25}:{xpotion:4,xether:3,ore:10};S.gold+=g;out.push(g+'G');for(const i in it){addItem(i,it[i]);out.push(ITEMS[i].n+' '+it[i]+'개')}
 if(first||Math.random()<.3){if(S.bag[L]){const v=Math.round(EQ[L].price*.6);S.gold+=v;out.push(`전설 장비 대신 ${v}G`)}else{addGear(L);out.push(`전설 장비 「${EQ[L].n}」`)}}
 if(first&&(id==='d14'||id==='d16')){addItem('feather');out.push('불사조의 깃털')}
 if(first){const e=id+'z';S.ess[e]=(S.ess[e]||0)+1;out.push(MON[e].n+'의 정수');const p=10+Math.round(lv/4);S.pt+=p;out.push('능력치 포인트 '+p);const up=1+Math.ceil(lv/30);for(const s of[basic(),...skills()]){const o=S.sk[s.id]||(S.sk[s.id]={l:1,x:0});o.l+=up;o.x=0}out.push('모든 기술 숙련도 +'+up)}
 sfx('lv');shake=.3;burst(hpx+8,hpy,60,'#ffd166');burst(hpx+8,hpy-10,40,'#ff8bd0');save();await say(null,(first?`${MAPDEF[id].p.n} 첫 정복! `:'보물상자를 열었다! ')+out.slice(0,4).join(', ')+'을(를) 얻었다!');if(out.length>4)await say(null,'그리고 '+out.slice(4).join(', ')+'까지 얻었다!')}

// ---------- 정수의 특수 효과: 그 몬스터다운 능력 ----------
// dr 받는 피해 감소, move 이동 속도, pres 독 저항, aspd 공격 속도, loot 아이템 확률, mpr MP 회복, hpr 초당 HP 회복, eva 회피, pen 방어 관통, burnc/poisonc/freezec 때릴 때 화상/중독/빙결, thorn 반사, bossd 보스 피해
const THEME={slime:{dr:.015},rabbit:{move:.03},shroom:{pres:.15},wolf:{aspd:.03},goblin:{loot:.06},wisp:{mpr:.15},bat:{eva:.02},skeleton:{pen:.04},golem:{dr:.025},imp:{burnc:.04},
 chief:{loot:.1,bossd:.05},crystal:{thorn:1.5},dragon:{burnc:.06,bossd:.08},toad:{pres:.2},snake:{poisonc:.05},mud:{dr:.02},frostwolf:{aspd:.04},icewisp:{freezec:.03},yeti:{hpr:.002},scorpion:{poisonc:.06},mummy:{hpr:.003},worm:{pen:.06},
 d1a:{poisonc:.05},d1b:{loot:.08},d2a:{move:.04},d3b:{move:.03,aspd:.03},d4a:{mpr:.2},d5a:{eva:.03},d6a:{burnc:.06},d6b:{thorn:1.5},d7b:{burnc:.05},d8a:{bossd:.05},d8b:{mpr:.2},d10a:{hpr:.003},d10b:{hpr:.003},d11a:{freezec:.04},d11b:{freezec:.03,move:.03},d12a:{freezec:.04},d12b:{hpr:.003},d12z:{freezec:.05,thorn:1.2},d15a:{thorn:1.2,eva:.03},d15b:{loot:.12},d15z:{loot:.2},d16a:{aspd:.05},d16b:{eva:.03},d17a:{poisonc:.06,hpr:.002},d17b:{thorn:1.2},d17z:{hpr:.003,dr:.02},d18a:{move:.04,aspd:.04},d18b:{mpr:.2,eva:.02},d18z:{move:.04,bossd:.06},d16z:{aspd:.06,bossd:.06},d14a:{pen:.07},d14b:{bossd:.06}};
for(const id in ESS){const e=ESS[id],t=THEME[id]||THEME[MON[id].of]||{},k=!e.dun?1:MON[id].boss?2.5:1.6;for(const q in t)e.f[q]=+(t[q]*k).toFixed(4)}
// 너무 많이 껴도 넘지 않는 한계
const EXCAP={dr:.5,pres:1,move:.5,aspd:.6,hpr:.04,eva:.35,pen:.7,burnc:.6,poisonc:.6,freezec:.35};
const exOf=E=>{const o={};for(const k of['dr','move','pres','aspd','loot','mpr','hpr','eva','pen','burnc','poisonc','freezec','thorn','bossd'])o[k]=Math.min(EXCAP[k]??99,E[k]||0);return o};

// ---------- 떠돌이 상인 ----------
addEq('pedWind',{n:'바람 방울',slot:'c',agi:18,price:9000,f:{move:.18,eva:.06}});
addEq('pedSage',{n:'현자의 돌',slot:'c',int:14,str:14,price:16000,f:{mpr:1.2,amp:.1}});
addEq('pedCoin',{n:'행운의 동전',slot:'c',agi:8,price:14000,f:{loot:.45,gold:.6}});
addEq('pedBlood',{n:'핏빛 반지',slot:'c',str:16,int:16,vit:10,price:18000,f:{drain:.05,critd:.25}});
addEq('pedTurtle',{n:'천년 거북 등껍질',slot:'c',vit:30,price:15000,f:{dr:.12,hpr:.006}});
NPCS.peddler={n:'떠돌이 상인 바람개비',look:{hair:'#c9a06a',top:'#7a4fb0',hat:'wiz',hatc:'#c8503f',cape:'#e0a93a',beard:'#c9a06a'},talk:['또 만나세!']};
// 세 번째 사냥터(광산)부터 나타난다. 떠난 뒤 최소 3분은 쉬고, 그 뒤로 20초마다 확률로 온다
const HUNT=['garden','mine','sanctum','maze','swamp','snow','desert'],PED={every:20,chance:.05,stay:100,rest:180};
let pedT=-180;
function pedStock(){const l=[],lv=S.lv,wt=wtOf(),t=Math.min(6,Math.max(1,shopTier()+1)),P=(n)=>Math.round(n/10)*10;
 // 정수: 내 레벨보다 조금 높은 몬스터 것까지
 const es=Object.keys(ESS).filter(i=>(ESS[i].dun!=='garden'||S.seen.garden)&&MON[i].lv<=lv+12&&MON[i].lv>=lv-14&&(!MON[i].boss||Math.random()<.25)).sort(()=>Math.random()-.5).slice(0,2);for(const e of es)l.push({k:'e',id:e,price:P(essPrice(e)*4)});
 const ac=['pedWind','pedSage','pedCoin','pedBlood','pedTurtle'].filter(i=>!S.bag[i]);if(ac.length)l.push({k:'g',id:pickOf(ac),price:0});
 const gear=[wt+t,'armor'+t].filter(i=>EQ[i]&&!S.bag[i]);if(gear.length)l.push({k:'g',id:pickOf(gear),price:0,up:3});
 for(const x of l)if(x.k==='g')x.price=P(EQ[x.id].price*(x.up?1.3:1)*(x.id.startsWith('ped')?Math.min(1,.25+lv*.02):1));
 l.push({k:'p',id:'pt',n:'능력의 열매',d:'능력치 포인트 +5',price:P(600+lv*lv*9)});if(Math.random()<.6)l.push({k:'p',id:'sk',n:'기술의 비급',d:'배운 모든 기술 숙련도 +1',price:P(900+lv*lv*12)});
 if(!S.items.feather&&Math.random()<.35)l.push({k:'i',id:'feather',c:1,price:P(3000+lv*lv*20)});l.push({k:'i',id:'xpotion',c:3,price:P(600)});return l}
function pedTick(dt){if(!HUNT.includes(M.id))return;const e=M.ents.find(n=>n.id==='peddler');if(e){if((e.until-=dt)<=0){M.ents.splice(M.ents.indexOf(e),1);labels();flowK='';burst(e.px*T+8,e.py*T+8,24,'#e0a93a');pedT=-PED.rest;toast('떠돌이 상인이 길을 떠났다')}return}
 if((pedT+=dt)<PED.every)return;pedT=0;if(Math.random()<PED.chance)pedCome()}
function pedCome(){const D=flow(),W=M.w,c=[];for(let y=1;y<M.h-1;y++)for(let x=1;x<W-1;x++){const v=D[y*W+x];if(v<4||v>12||mobs.some(m=>m.x===x&&m.y===y)||M.exits.some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<3))continue;let n=0;for(let a=-1;a<2;a++)for(let q=-1;q<2;q++)if((a||q)&&!wall(x+a,y+q))n++;if(n>=5)c.push([x,y])}if(!c.length)return false;const[x,y]=pickOf(c);M.ents.push({id:'peddler',x,y,px:x,py:y,dir:'down',home:[x,y],t:9,until:PED.stay,stock:pedStock()});pedT=-PED.rest;flowK='';labels();sfx('chest');burst(x*T+8,y*T+8,24,'#e0a93a');toast('딸랑딸랑… 근처에 떠돌이 상인이 나타났다!');return true}
function peddle(n,done){const l=n.stock;panel(`떠돌이 상인 <span class="gd">${goldTxt()}G</span>`,'',`<small class="dim">"귀한 물건뿐이라네. 곧 떠날 테니 서두르게나!" (${Math.ceil(n.until)}초 뒤 떠나요)</small>`+(l.map((x,i)=>{const e=x.k==='g'?EQ[x.id]:null,nm=x.k==='e'?MON[x.id].n+'의 정수':e?e.n+(x.up?' +'+x.up:''):x.k==='i'?ITEMS[x.id].n+(x.c>1?' '+x.c+'개':''):x.n,ds=x.k==='e'?essText(ESS[x.id].f):e?eqDesc(e):x.k==='i'?ITEMS[x.id].d:x.d;return`<div class="it">${x.k==='e'?`<canvas class="ic" data-e="${ESS[x.id].c}"></canvas>`:''}<div>${nm}<br><small>${ds}</small></div><button data-a="${i}" ${x.sold||S.gold<x.price?'disabled':''}>${x.sold?'팔림':x.price+'G'}</button></div>`}).join('')),a=>{const x=l[+a];if(!x||x.sold||S.gold<x.price)return;S.gold-=x.price;x.sold=1;sfx('coin');
 if(x.k==='e'){S.ess[x.id]=(S.ess[x.id]||0)+1}else if(x.k==='g'){addGear(x.id);if(x.up)S.up[x.id]=Math.max(S.up[x.id]||0,x.up)}else if(x.k==='i')addItem(x.id,x.c);else if(x.id==='pt')S.pt+=5;else for(const k of[basic(),...skills()]){const q=S.sk[k.id]||(S.sk[k.id]={l:1,x:0});q.l++;q.x=0}
 toast('좋은 거래였네!');save();hud();peddle(n,done)},done)}
const essPrice=i=>{const L=MON[i].lv;return Math.round((60+L*25)*(ESS[i].dun?(MON[i].boss?12:4):MON[i].boss?6:1))};
