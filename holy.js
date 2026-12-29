// 새벽 신전: 신성 마법, 축복, 정화. 지하도시의 흑마법과 짝을 이룬다
MAPDEF.holy={w:40,h:38,fill:'.',seed:2203,p:{n:'새벽 신전',floor:'green',bgm:'holy',amb:'petal'},make(M){
 M.border(2,'T');M.scatter('T',.05,'.');M.scatter('f',.2,'.');M.scatter('w',.08,'.');
 M.blob(20,17,13,8.5,'.');M.rect(11,13,18,11,'p');M.rect(18,13,4,25,'p');M.rect(9,26,22,2,'p');
 M.blob(7,19,3.2,3.4,'~');M.blob(32.5,19,3.2,3.4,'~');
 M.house(12,4,16,9,'#e8dcc0','','in_holy','새벽 신전');
 for(const y of[14,17,20,23])for(const x of[12,27])M.obj('hpillar',x,y);for(const y of[29,32,35])for(const x of[16,23])M.obj('hpost',x,y);
 M.obj('angel',14,17,2,1);M.obj('angel',24,17,2,1);M.obj('spring',19,18,2,1);M.obj('sign',22,34);M.portal={x:26,y:22};
 M.npcs=[['pil0',15,21,'up'],['pil1',22,20,'left'],['pil2',10,27,'right'],['pil3',29,26,'left'],['hguard',17,14,'down']];
 M.exits=M.exits.map(e=>e.to==='in_holy'?{...e,tx:8,ty:12}:e).concat([18,19,20,21].map(x=>({x,y:37,to:'city',tx:x<20?8:9,ty:1,d:'down'})))}};
{const D=MAPDEF.city,f=D.make;D.make=function(M){f.call(this,M);M.rect(8,0,2,17,'p');M.exits.push(...[8,9].map(x=>({x,y:0,to:'holy',tx:x+11,ty:36,d:'up'})))}}
MAPDEF.in_holy={w:17,h:14,fill:'_',seed:5,p:{n:'새벽 신전',floor:'stone',bgm:'holy',cave:1,room:1,norug:1,wall:'wstone'},make(M){
 M.border(1,'#');M.rect(0,0,17,2,'#');M.rect(7,4,3,10,'p');M.rect(3,4,11,2,'p');M.set(8,13,'p');M.set(7,13,'#');M.set(9,13,'#');
 M.obj('angel',7,2,3,1);for(const x of[4,12])for(const y of[7,9,11])M.obj('hpillar',x,y);for(const x of[5,11])M.obj('hpost',x,2);M.obj('shelf',1,2,2,1);M.obj('shelf',14,2,2,1);M.obj('plant',1,12);M.obj('plant',15,12);M.obj('plant',1,7);M.obj('plant',15,7);
 M.npcs=[['hpriest',8,4,'down'],['hbless',3,4,'down'],['hpure',13,4,'down'],['hnov',10,8,'left'],['pil1',2,10,'up'],['pil3',14,10,'up']];
 M.exits=[{x:8,y:13,to:'holy',tx:20,ty:13,d:'down'}]}};
PORTALS.push('holy');
SIGN.city+=' 북쪽 언덕길: 새벽 신전.';SIGN.holy='새벽 신전. 신성 마법을 배우고, 축복을 받고, 어둠을 씻는 곳. 샘물은 누구나 마셔도 됩니다.';
SONGS_ADD.holy={b:.27,l:[72,0,76,0,79,0,76,0,74,0,77,0,81,0,79,0,76,0,79,0,84,0,83,0,81,0,79,0,77,0,76,0,74,0,77,0,81,0,79,0,76,0,72,0,74,0,71,0,72,0,0,0,76,0,74,0,72,0,0,0,0,0,0,0],c:[48,43,45,41,41,48,43,48]};
function holyArt(){OBJ.hpillar=recolor(OBJ.pillar,'#e6dcc6',1);{const c=mk(14,34),p=pen(c);p.R(6,12,3,20,'#d9cdb0');p.R(3,30,9,3,'#c9b98f');p.R(4,11,7,2,'#ffb545');p.E(7,6,5,5,'#ffe08a');p.E(5.5,4.5,1.8,1.8,'#fffdf0',1);OBJ.hpost=outline(c)}
 {const c=mk(30,46),p=pen(c),A='#e6e0d4',B='#c9c0ae',D='#a89e8a';p.R(5,38,20,7,B);p.R(5,38,20,2,A);p.R(3,43,24,3,D);p.P([[13,14],[1,8],[3,22],[11,28]],B);p.P([[17,14],[29,8],[27,22],[19,28]],B);p.P([[11,16],[19,16],[22,38],[8,38]],A);p.P([[16,16],[19,16],[22,38],[17,38]],B);p.E(15,10,4,4.5,A);p.R(12,20,6,3,A);p.R(11,1,8,2,'#ffd166');p.R(14,22,2,8,D);OBJ.angel=outline(c)}}
const HLO=(h,t,o={})=>({hair:h,top:t,robe:1,...o});
Object.assign(NPCS,{
 hpriest:{n:'대사제 루미엘',look:HLO('#fff1d6','#f3ead6',{long:1,hat:'halo',cape:'#ffd166',belt:'#ffb545'}),talk:['빛은 언제나 네 곁에 있단다.']},
 hbless:{n:'축복의 사제 세라',look:HLO('#e0a93a','#f3ead6',{long:1,belt:'#7fbcff'}),talk:['새벽의 축복이 함께하기를.']},
 hpure:{n:'정화의 사제 백은',look:HLO('#cfd8e6','#dfe9f2',{hat:'hood',hatc:'#cfd8e6',belt:'#7fe0b5'}),talk:['씻지 못할 어둠은 없습니다.']},
 hnov:{n:'견습 사제 하늘이',look:HLO('#a9764a','#e6eef6',{belt:'#ff9db0'}),talk:['언젠가 저도 모험을 떠나고 싶어요! …대사제님이 허락해 주시면요.','치유의 빛은 하루에 백 번씩 연습해요. 화분한테요. 엄청 잘 자라요!','혹시 같이 다닐 사람을 찾으시면… 아, 아니에요!']},
 hguard:{n:'신전 기사 단호',look:{hair:'#5a4a3a',top:'#e8e2d4',hat:'helm',hatc:'#ffd166',cape:'#3f7fb0'},talk:['신전에서는 뛰지 마십시오. …구르지도 마십시오.','흑마법 냄새가 나는 자도 막지는 않습니다. 돌아설 기회는 누구에게나 있으니까요.']},
 pil0:{n:'순례자',look:HLO('#8a5a3a','#6a7f92',{hat:'hood',hatc:'#5a6f82'}),talk:['태초마을에서 걸어왔어요. 샘물 한 모금이면 다리가 다 나아요.']},
 pil1:{n:'기도하는 할머니',look:HLO('#dfe4ee','#8f7fb0',{long:1,hat:'bun'}),wander:1,talk:['우리 손주가 무사히 돌아오게 해 달라고 빌고 있단다. 그 애도 모험가거든.']},
 pil2:{n:'정원사',look:{hair:'#6a8a4a',top:'#5f8f4f',hat:'straw'},wander:1,talk:['이 언덕 꽃은 겨울에도 안 져. 신기하지?']},
 pil3:{n:'다친 병사',look:{hair:'#4a4458',top:'#6f7a92',hat:'band',hatc:'#fff7e6'},talk:['해골이랑 미라한테는 신성 마법이 특효야. 진작 배울걸.']}});

// ================= 신성 마법 =================
// 직업과 상관없이 배운다. 흑마법과 달리 MP를 많이 쓴다. 죽은 것들에게 1.4배
const HOLY=[['치유의 빛',15,4000,'heal',1.1,{mp:14,cd:8,fx:'heal'},'따뜻한 빛으로 체력을 회복한다'],
 ['빛의 화살',20,8000,'best',2.9,{mp:12,cd:3.4},'빛으로 된 화살을 쏜다'],
 ['축복의 갑옷',28,18000,'buff',0,{mp:18,cd:20,b:{def:1.5,eva:8}},'10초 동안 방어와 회피가 오른다'],
 ['심판의 기둥',36,36000,'best',2.5,{mp:25,cd:7,all:1,st:['stun',.35]},'적 무리에 빛기둥이 떨어진다. 가끔 기절'],
 ['정화의 파동',48,80000,'heal',2,{mp:34,cd:16,fx:'heal',pure:1},'체력을 크게 회복하고 중독을 씻어 낸다'],
 ['새벽의 강림',65,180000,'best',4.6,{mp:50,cd:14,all:1,rad:1.6,st:['mark',.6]},'아주 넓은 범위. 자주 낙인을 찍는다']];
HOLY.forEach(([n,lv,g,t,p,o,d],i)=>SKILLS.push({id:'hly'+i,j:'holy',lv,gold:g,n,t,p:p||undefined,fx:'holy',...o,d,pureOnly:i>=4}));
Object.assign(SA,{hly0:['cross','#7fe0b5','#2a5a4a','rise'],hly1:['bigarrow','#ffe08a','#5a4a1a','thrust'],hly2:['shield','#fff1b8','#3f6fa0','pop'],hly3:['ray','#ffe08a','#4a3a6a','fall'],hly4:['wavel','#a9f0e0','#2a5a6a','rise'],hly5:['wings','#fff1b8','#a8763a','fall']});
const hasHoly=k=>!!S.holy?.[k.id],isSaint=()=>S.job==='saint'||S.job==='archangel',holyCost=k=>isSaint()?k.gold/2:k.gold,anyBlack=()=>Object.keys(S.black||{}).length>0;
const UNDEAD=new Set(['skeleton','ghost','mummy','wisp']),undead=e=>UNDEAD.has(e.id)||UNDEAD.has(MON[e.id].of);
const icons=()=>$('#pn').querySelectorAll('canvas[data-bk]').forEach(c=>{c.width=c.height=20;c.getContext('2d').drawImage(icon(SKILLS.find(k=>k.id===c.dataset.bk)),0,0)});
function holyPanel(done){const L=SKILLS.filter(k=>k.j==='holy'),bl=anyBlack();panel(`신성 마법 <span class="gd">${goldTxt()}G</span>`,'',`<small class="dim">"빛은 빌리는 것이 아니라 나누는 것이란다." 어떤 직업이든 배울 수 있고, 전직하거나 직업을 바꿔도 잊지 않아요. 신성 공격은 해골, 망령, 미라, 도깨비불 같은 것들에게 1.4배로 아파요.${isSaint()?' <span class="gd">빛의 길을 걷는 이에게는 반값이에요.</span>':''}${bl?' <span class="dn">흑마법을 지닌 채로는 마지막 두 가지를 배우거나 쓸 수 없어요. 정화의 사제에게 씻어 내세요.</span>':''}</small>`+L.map(k=>{const h=hasHoly(k),c=holyCost(k),no=k.pureOnly&&bl,ok=S.lv>=k.lv&&S.gold>=c&&!no;return`<div class="it"><canvas class="ic" data-bk="${k.id}"></canvas><div><b>${k.n}</b> <small>MP ${cost(k)}</small><br><small>${k.d}<br>대기 시간 ${k.cd}초</small></div>${h?`<small class="${no?'dn':'up'}">${no?'잠김':'배웠어요'}</small>`:`<button data-a="${k.id}" ${ok?'':'disabled'}>${S.lv<k.lv?`Lv.${k.lv}부터`:no?'흑마법 때문에<br>막힘':cnt(c)+'G'}</button>`}</div>`}).join(''),a=>{const k=L.find(k=>k.id===a);if(!k||hasHoly(k)||S.lv<k.lv||S.gold<holyCost(k)||k.pureOnly&&anyBlack())return;S.gold-=holyCost(k);(S.holy=S.holy||{})[k.id]=1;fillBar();sfx('lv');for(const c of['#ffe08a','#fffdf0','#7fe0b5'])burst(hpx+8,hpy,30,c);toast(`신성 마법 '${k.n}'을(를) 배웠다!`);if(!S.bar.includes(k.id))toastOnce('메뉴의 단축키 탭에서 키에 넣어 주세요');save();hud();holyPanel(done)},done);icons()}

// ================= 축복 =================
// 한 번에 하나. 게임 시간으로 10분(성자와 대천사는 20분)
const BLESS={pow:['힘의 축복','공격력과 마법력 +12%','#ff8f7a'],life:['생명의 축복','최대 HP +18%, 방어력 +10%','#7fe0b5'],mind:['지혜의 축복','최대 MP +25%, MP 회복량 +60%','#7fbcff'],luck:['행운의 축복','골드 +30%, 아이템 확률 +25%','#ffd166']};
const blessOn=s=>s.bless&&s.bless.t>(s.t||0)?s.bless.k:null,blessPrice=()=>Math.round((150+S.lv*30+S.lv*S.lv*1.5)/10)*10;
function blessPas(r,s){const k=blessOn(s);if(!k)return;if(k==='pow'){r.atk=Math.round(r.atk*1.12);r.mag=Math.round(r.mag*1.12)}if(k==='life'){r.mhp=Math.round(r.mhp*1.18);r.def=Math.round(r.def*1.1)}if(k==='mind'){r.mmp=Math.round(r.mmp*1.25);r.ex.mpr=(r.ex.mpr||0)+.6}if(k==='luck'){r.goldup+=.3;r.ex.loot=(r.ex.loot||0)+.25}}
let blT=0;function blessTick(dt){if(!S.bless||(blT-=dt)>0)return;blT=.5;if(!blessOn(S)){toast(BLESS[S.bless.k][0]+'이 스러졌다');delete S.bless;hud()}}
const blessTxt=()=>{const k=blessOn(S);return k?`<span style="color:${BLESS[k][2]}">축복 ${Math.max(1,Math.ceil((S.bless.t-S.t)/60))}분</span>`:''};
function blessPanel(done){const p=blessPrice(),on=blessOn(S),m=isSaint()?20:10;panel(`축복 <span class="gd">${goldTxt()}G</span>`,'',`<small class="dim">"어떤 빛을 나누어 드릴까요?" 축복은 한 번에 하나만 받을 수 있고, 게임 시간으로 ${m}분 동안 이어져요. 다시 받으면 시간이 처음부터 새로 시작돼요.${on?` 지금: <b class="gd">${BLESS[on][0]}</b>`:''}</small>`+Object.entries(BLESS).map(([k,[n,d,c]])=>`<div class="it"><div><b style="color:${c}">${n}</b>${on===k?` <small class="up">${Math.ceil((S.bless.t-S.t)/60)}분 남음</small>`:''}<br><small>${d}</small></div><button data-a="${k}" ${S.gold<p?'disabled':''}>${cnt(p)}G</button></div>`).join(''),a=>{if(!BLESS[a]||S.gold<p)return;S.gold-=p;S.bless={k:a,t:(S.t||0)+m*60};sfx('heal');burst(hpx+8,hpy,50,BLESS[a][2]);parts.push({ring:1,big:50,x:hpx+8,y:hpy+8,l:.6,m:.6,c:BLESS[a][2]});toast(BLESS[a][0]+'을 받았다!');save();hud();blessPanel(done)},done)}

// ================= 정화 =================
// 배운 흑마법을 잊고 배운 값의 절반을 돌려받는다. 숙련도와 진화는 남아 있어서 다시 배우면 이어진다
function purePanel(done){const L=SKILLS.filter(k=>k.j==='black'&&hasBlack(k)),sum=L.reduce((a,k)=>a+k.gold/2,0);panel('정화','',`<small class="dim">"어둠을 내려놓으시겠습니까?" 고른 흑마법을 잊고, 배울 때 낸 금화의 절반을 돌려받아요. 숙련도와 진화는 남아 있어서 다시 배우면 이어져요.</small>`+(L.length?L.map(k=>`<div class="it"><canvas class="ic" data-bk="${k.id}"></canvas><div><b>${k.n}</b><br><small>숙련도 Lv.${skl(k.id)}</small></div><button data-a="${k.id}">잊기<br><small>+${cnt(k.gold/2)}G</small></button></div>`).join('')+(L.length>1?`<button data-a="all" style="width:100%">모두 씻어 내기 <small>+${cnt(sum)}G</small></button>`:''):'<p class="dim">"당신에게는 씻을 어둠이 없군요. 맑은 분이십니다."</p>'),a=>{const T=a==='all'?L:L.filter(k=>k.id===a);if(!T.length)return;for(const k of T){delete S.black[k.id];S.gold+=k.gold/2}fillBar();sfx('heal');shake=.15;burst(hpx+8,hpy,50,'#dfe9f2');burst(hpx+8,hpy,20,'#8a1f3a');toast(T.length>1?'모든 어둠이 씻겨 나갔다':`${T[0].n}을(를) 잊었다`);save();hud();purePanel(done)},done);icons()}
const HOLYP={hpriest:holyPanel,hbless:blessPanel,hpure:purePanel};
