// 암시장 거리: 상회, 가치 저울, 도박장
// 긴 거리 하나. 가게는 모두 위쪽에 한 줄로 서 있다. 도박장 왼쪽은 물건을 사는 곳, 오른쪽은 물건을 파는 곳(매입소)
MAPDEF.market={w:104,h:18,fill:'#',seed:1931,p:{n:'암시장',floor:'cave',wall:'wcave',bgm:'city',cave:1,dark:.3,amb:'ember',tint:1},make(M){
 M.rect(2,3,100,12,'_');M.rect(2,9,100,5,'p');M.rect(4,14,4,3,'_');M.rect(5,14,2,4,'p');
 M.house(3,3,7,6,'#3a3a4a','shop','in_black','까마귀 상회');M.house(54,3,7,6,'#7a1f3a','','in_casino','도박장 검은 주사위');M.house(93,3,7,6,'#5a4a2a','inn','in_pub','주점 깨진 잔');
 const st=(x,id,sell)=>{if(sell){M.obj('coal',x,6,2,1);M.obj('barrel',x+3,6);M.obj('barrel',x+4,6)}else{M.obj('goods',x,6,2,1);M.obj('goods',x+3,6,2,1)}M.obj('counter',x+1,8,3,1);M.npcs.push([id,x+2,7,'down'])};
 ['mgear','mess','mmat','mpot','msoul','mall'].forEach((id,i)=>st(12+i*7,id));['bgear','bess','bmat','ball'].forEach((id,i)=>st(64+i*7,id,1));
 for(const x of[10,17,24,31,38,45,52,62,69,76,83,90])M.obj('orbpost',x,8);for(let x=12;x<102;x+=10)M.obj('orbpost',x,14);
 for(const[x,y]of[[14,14],[15,14],[29,14],[45,14],[46,14],[59,14],[69,14],[79,14],[80,14],[96,14],[101,8]])M.obj('barrel',x,y);for(const x of[18,37,56,75,94])M.obj('crysO',x,14);
 for(let i=0;i<40;i++){const x=9+Math.round(i*2.25),y=10+[0,2,1,3,1,2,0,3][i%8];if(!SOLID.has(M.at(x,y)))M.npcs.push(['mk'+i%14,x,y,['down','left','right','up'][i*3%4]])}
 M.marks=[...['장비','정수','재료','약','혼','뭐든'].map((t,i)=>[t+' 사는 곳',14+i*7,9.35]),...['장비','정수와 혼','재료','뭐든'].map((t,i)=>[t+' 파는 곳',66+i*7,9.35])];
 M.exits=M.exits.concat([5,6].map(x=>({x,y:17,to:'under',tx:34,ty:14,d:'down'})))}};
// 지하도시 동쪽 끝, 움푹 들어간 벽이 사실은 뚫려 있다. 아무 표시도 하지 않는다(hush)
{const D=MAPDEF.under,f=D.make;D.make=function(M){f.call(this,M);M.sec={...(M.sec||{}),'34,13':1};M.exits.push({x:34,y:13,to:'market',tx:5,ty:15,d:'up',hush:1})}}
room('in_black','까마귀 상회','wood','wstone',['market',6,9],M=>{M.obj('counter',5,4,3,1);M.obj('goods',2,2,2,1);M.obj('goods',8,2,2,1);M.obj('armor',10,2);M.obj('sword1',11,2);M.obj('barrel',1,5);M.obj('barrel',1,6);M.obj('barrel',2,7);M.obj('barrel',11,6);M.obj('barrel',10,7);M.obj('orb',11,4);M.obj('ingot',1,3);M.npcs=[['crow',6,3,'down']]});
room('in_casino','도박장 검은 주사위','soot','wstone',['market',57,9],M=>{M.obj('counter',1,4,3,1);M.obj('counter',5,4,3,1);M.obj('counter',9,4,3,1);M.obj('orbpost',4,2);M.obj('orbpost',8,2);M.obj('table',1,6,2,1);M.obj('table',10,6,2,1);M.npcs=[['gdice',2,3,'down'],['gslot',6,3,'down'],['gcard',10,3,'down'],['mk3',3,7,'up'],['mk7',9,7,'up'],['mk11',9,6,'right']]});
room('in_pub','주점 깨진 잔','wood','wwood',['market',96,9],M=>{M.obj('counter',2,4,4,1);M.obj('goods',2,2,2,1);M.obj('goods',4,2,2,1);M.obj('hearth',8,2,2,1);M.obj('table',8,5,2,1);M.obj('table',2,6,2,1);M.obj('barrel',11,2);M.obj('barrel',11,3);M.obj('barrel',1,7);M.npcs=[['pub',3,3,'down'],['mk1',7,5,'right'],['mk5',10,5,'left'],['mk9',4,6,'left'],['mk12',10,7,'up']]});
Object.assign(NPCS,{
 mgear:{n:'쇠이빨 장비 상회',shopk:'g',mode:'buy',look:{hair:'#8a5a3a',skin:'#c99a7a',top:'#5a3a2a',belt:'#c9d1e0',beard:'#8a5a3a'},talk:['']},
 mess:{n:'유리눈 정수 상회',shopk:'e',mode:'buy',look:{hair:'#b9d3f0',skin:'#cbb8d8',top:'#2f4a7a',robe:1,long:1,hat:'wiz',hatc:'#24386a'},talk:['']},
 mmat:{n:'뼈다귀 재료 상회',shopk:'i',mode:'buy',look:{hair:'#e6e0d0',skin:'#b9a99a',top:'#4a5a3a',cape:'#e6e0d0'},talk:['']},
 mpot:{n:'독사 약방',shopk:'p',mode:'buy',look:{hair:'#3a6a3a',skin:'#b9c9a9',top:'#2f5a4a',robe:1,long:1},talk:['']},
 msoul:{n:'속삭임 혼령 상회',shopk:'s',mode:'buy',look:{hair:'#e6f6ff',skin:'#bfd8f0',top:'#1f3a6a',robe:1,hat:'hood',hatc:'#17305f'},talk:['']},
 mall:{n:'만물 상회',shopk:'*',mode:'buy',look:{hair:'#c9a06a',top:'#8a6a1f',hat:'crown',hatc:'#ffd166',cape:'#7a1f3a',beard:'#c9a06a'},talk:['']},
 bgear:{n:'고철이네 장비 매입소',shopk:'g',mode:'sell',sells:'g',look:{hair:'#6a6a7a',skin:'#c9a08a',top:'#4a4a5a',hat:'band',hatc:'#8d99b3',beard:'#6a6a7a'},talk:['']},
 bess:{n:'정수와 혼 매입소',shopk:'e',mode:'sell',sells:'es',look:{hair:'#7fe0f0',skin:'#cbb8d8',top:'#3a2f6a',robe:1,hat:'hood',hatc:'#2a1f5a'},talk:['']},
 bmat:{n:'주머니쥐 재료 매입소',shopk:'i',mode:'sell',sells:'i',look:{hair:'#8a7a6a',skin:'#c9b09a',top:'#6a5a3a',hat:'straw'},talk:['']},
 ball:{n:'만물 매입소',shopk:'*',mode:'sell',sells:'geis',look:{hair:'#c9a06a',top:'#3f6a5a',hat:'crown',hatc:'#7fe0b5',cape:'#24483a',beard:'#c9a06a'},talk:['']},
 pub:{n:'주점 주인 외눈 마리',role:'inn',look:{hair:'#c8503f',skin:'#e0b89a',top:'#3a2a3a',belt:'#e0a93a',long:1},talk:['여기선 술 대신 정보를 팔지. 잠자리도 있고.']},
 gdice:{n:'주사위꾼 떼구르르',look:{hair:'#2a2440',top:'#7a1f3a',hat:'band',hatc:'#ffd166'},talk:['']},
 gslot:{n:'깡통 인형 짤랑이',look:{hair:'#8d99b3',skin:'#c9d1e0',top:'#5a6a8a',hat:'helm',hatc:'#8d99b3'},talk:['']},
 gcard:{n:'카드 마담 흑장미',look:{hair:'#1d1a2b',skin:'#e6c9b9',top:'#1f1a30',robe:1,long:1,belt:'#e0405a'},talk:['']}});
// 거리를 채우는 손님들. 이름표는 달지 않는다
[['두건 쓴 손님','#3a3450','#4a3a5a',{hat:'hood',hatc:'#2a2440'},'쉿. 나 여기서 봤다고 말하지 마.'],['용병','#8a5a3a','#6f3a2a',{hat:'band',hatc:'#c8503f'},'쇠이빨네 물건은 비싸도 안 부러져.'],['약초꾼','#6a8a4a','#3f6a3a',{long:1},'독사 약방 특급 물약, 그거 하나로 세 번 살았어.'],['취한 사내','#c98a50','#5a5a3a',{beard:'#c98a50'},'도박장에서… 신발까지 걸었는데… 딸꾹.'],['도굴꾼','#5a4a3a','#7a6a4a',{hat:'straw'},'도박장 왼쪽은 사는 곳, 오른쪽은 파는 곳. 헷갈리면 만물 매입소로 가.'],['수집가','#d9d4f0','#4a4a7a',{robe:1},'보스의 정수를 찾고 있나? 유리눈한테 가 보게. 값은 각오하고.'],['방랑 검객','#2a2440','#3a5a7a',{cape:'#7a2f3a'},'여긴 검을 뽑으면 까마귀가 가만두지 않아.'],['도박꾼','#e0a93a','#3a6a5a',{},'이번엔 진짜 감이 왔어. 진짜라니까?'],['가면 쓴 귀족','#e6e0d0','#6a2f6a',{hat:'crown',hatc:'#c9a0f0',robe:1},'위에서는 못 사는 걸 사러 왔지.'],['짐꾼','#6a4a3a','#5f6f4a',{beard:'#6a4a3a'},'까마귀 상회 물건은 금방 바뀌어. 하루에도 몇 번씩 짐을 나른다고.'],['점쟁이','#b58be0','#3a1f5a',{robe:1,long:1,hat:'wiz',hatc:'#2a1040'},'검은 심장… 그림자를 다스리는 자의 가슴에서 뛰게 될 거야.'],['소매치기','#4a4458','#4a4a4a',{},'어이쿠, 미안! …아무것도 안 가져갔어. 진짜로.'],['늙은 마법사','#dfe4ee','#3a4a8a',{robe:1,beard:'#dfe4ee',hat:'wiz',hatc:'#2a3a7a'},'혼을 사고파는 상회라니… 세상 말세로고.'],['아이','#a9764a','#8a5a2a',{small:1},'나 여기 살아! 분수에 금화 던지면 까마귀 아저씨가 주워 가.']]
 .forEach(([n,h,t,o,tk],i)=>NPCS['mk'+i]={n,quiet:1,wander:1,look:{hair:h,top:t,...o},talk:[tk]});
// 암시장이 있다는 것은 게임 어디에도 적어 두지 않는다. 포탈에도 안 나온다. 달봉 촌장만 슬쩍 흘린다
NPCS.chief.talk.push('내 동생 봉달이가 땅 밑에 산다네. 그 동네 동쪽 벽에선 가끔 사람 소리가 난다던데… 아, 아닐세. 늙은이 헛소리야.');

// ================= 가치 저울 =================
// 무엇이든 내놓고 무엇이든 가져간다. 내놓은 것의 가치가 물건의 가치를 넘기만 하면 된다. 남는 가치는 금화로 돌려받는다
const seenEss=i=>(ESS[i].dun!=='garden'||S.seen.garden)&&(!MON[i].hz||S.seen[MON[i].hz]),cnt=n=>Math.round(n).toLocaleString();
const gearVal=i=>{const e=EQ[i],L=gearLv(i);return Math.round(Math.max((e.price||0)*1.6,(400+L*95)*(e.leg?6:e.f?4:e.set?3:1.2))/10)*10};
const soulVal=i=>Math.round((MON[i].lv*40+100)*(MON[i].boss?14:MON[i].elite?3:1));
// 살 수 있는 것: k 종류, id, n 이름, d 설명, v 가치, max 한 번에 살 수 있는 수
const LIM={pt:5,sk:2,egg:3};
const limLeft=i=>{const s=bmSlot();if(!S.bmq||S.bmq.s!==s)S.bmq={s};return LIM[i]-(S.bmq[i]||0)};
function wares(k){const lv=S.lv,l=[];
 if(k==='i')for(const i in MATS)if(!HMAT.has(i)||S.mats?.[i])l.push({k:'i',id:i,n:ITEMS[i].n,d:ITEMS[i].d,v:Math.round((ITEMS[i].sell||28)*2),max:99});
 if(k==='o')l.push({k:'i',id:'ore',n:ITEMS.ore.n,d:'강화에 쓴다. 모루골이라 싸다',v:30,max:99});
 if(k==='p'){for(const i of['potion','hpotion','xpotion','ether','xether','stone'])if(ITEMS[i]?.price)l.push({k:'i',id:i,n:ITEMS[i].n,d:ITEMS[i].d,v:Math.round(ITEMS[i].price*.9),max:99});
  l.push({k:'i',id:'feather',n:ITEMS.feather.n,d:ITEMS.feather.d,v:4000+lv*lv*24,max:S.items.feather?0:1},{k:'i',id:'egg',n:ITEMS.egg.n,d:ITEMS.egg.d,v:6000+lv*150,max:limLeft('egg'),lim:1},{k:'p',id:'pt',n:'능력의 열매',d:'능력치 포인트 +5',v:1200+lv*lv*14,max:limLeft('pt'),lim:1},{k:'p',id:'sk',n:'기술의 비급',d:'배운 모든 기술 숙련도 +1',v:1800+lv*lv*18,max:limLeft('sk'),lim:1})}
 if(k==='e')for(const i in ESS)if(seenEss(i))l.push({k:'e',id:i,n:MON[i].n+'의 정수',d:essText(ESS[i].f),v:Math.round(essPrice(i)*(MON[i].boss?5:3)),max:20,c:ESS[i].c});
 if(k==='g')for(const i in EQ){const e=EQ[i];if(e.made||e.hard&&!S.bosses[e.hard]||i==='blackheart'||i==='stick'||!canWear(e)||(e.dun==='garden'&&!S.seen.garden))continue;l.push({k:'g',id:i,n:(e.leg?'★ ':'')+e.n,d:eqDesc(e),v:gearVal(i),max:1})}
 if(k==='s'&&BONE())for(const i in MON)if(S.kills[i]&&!MON[i].dummy&&(!MON[i].of||ESS[i]))l.push({k:'s',id:i,n:MON[i].n+'의 혼',d:[MON[i].far?'원거리':'근거리',MON[i].heavy?'범위 공격':'',MON[i].poison?'독':'',MON[i].drain?'흡혈':'',MON[i].boss?'힘 2.5배':MON[i].elite?'힘 1.4배':''].filter(Boolean).join(', '),v:soulVal(i),max:20});
 return l.sort((a,b)=>a.v-b.v)}
// 내놓을 수 있는 것
function goods(){const l=[];for(const o of potList()){const t=o.k[0],id=o.k.slice(2);l.push({k:o.k,n:t==='g'?eqHtml(id):o.n,c:t==='i'?Math.max(0,o.c):o.c,v:Math.max(1,Math.round(t==='i'?ITEMS[id].sell||12:t==='e'?essPrice(id):(EQ[id].price||20)*.35)),q:t==='i'?reserve(id):0})}
 if(BONE()){const c={};for(const i of S.souls||[])c[i]=(c[i]||0)+1;for(const i in c)l.push({k:'s:'+i,n:`Lv.${MON[i].lv} ${MON[i].n}의 혼`,c:c[i],v:Math.round(soulVal(i)*.35)})}return l}
let mkTab='g',mkMode='buy',want=null,wantN=1,scale={},scaleG=0;
const KN={g:'장비',e:'정수',i:'재료',p:'약과 귀한 것',s:'혼'};
function takeGood(k,n){const t=k[0],i=k.slice(2);if(t==='i')addItem(i,-n);if(t==='e'){S.ess[i]-=n;if(S.ess[i]<=0)delete S.ess[i]}if(t==='g'){S.bag[i]-=n;if(S.bag[i]<=0){delete S.bag[i];delete S.up[i];if(S.made?.[i])delete S.made[i]}}if(t==='s')for(let q=0;q<n;q++)S.souls.splice(S.souls.indexOf(i),1)}
function giveWare(x,n){if(x.lim){limLeft(x.id);S.bmq[x.id]=(S.bmq[x.id]||0)+n}if(x.k==='i')addItem(x.id,n);if(x.k==='e')S.ess[x.id]=(S.ess[x.id]||0)+n;if(x.k==='g')addGear(x.id);if(x.k==='s')for(let q=0;q<n;q++)sip(x.id,hpx/T,hpy/T);if(x.id==='pt')S.pt+=5*n;if(x.id==='sk')for(const k of skAll()){const q=skO(k.id);q.l+=n;q.x=0}}
function market(n,done){const own=NPCS[n.id].shopk,all=own==='*',mode=NPCS[n.id].mode,md=mode||mkMode,sells=NPCS[n.id].sells||'geis';if(mode==='sell')want=null;if(!all)mkTab=own;const G=goods(),val=()=>scaleG+G.reduce((a,o)=>a+Math.min(scale[o.k]||0,o.c)*o.v,0),again=()=>market(n,done),end=()=>{want=null;scale={};scaleG=0;done()};let h='';
 const tabs=want?'<button data-a="back">← 물건 고르기</button>':mode?'':`<button data-a="m:buy" class="${mkMode==='buy'?'on':''}">사기</button><button data-a="m:sell" class="${mkMode==='sell'?'on':''}">팔기</button>`;
 if(want){const V=want.v*wantN,O=val(),ok=O>=V&&want.max>0,mx=Math.min(want.max,want.k==='g'?1:99);
  h=`<div class="it"><div><b>${want.n}</b>${mx>1?` x${wantN}`:''}<br><small>${want.d||''}</small></div>${mx>1?'<button data-a="w:-1" aria-label="하나 줄이기">−</button><button data-a="w:1" aria-label="하나 늘리기">+</button><button data-a="w:10">+10</button>':''}</div>
  <div class="it" style="outline:3px solid ${ok?'#7fe0b5':'#3f7f8f'};outline-offset:-3px"><div><b>저울</b> 내놓은 가치 <b class="${ok?'up':'dn'}">${cnt(O)}</b> / 필요한 가치 <b class="gd">${cnt(V)}</b>${bar('xp',Math.min(O,V),V)}<small>${ok?O>V?`남는 가치 ${cnt(O-V)}은 금화로 돌려받아요`:'딱 맞아요':`${cnt(V-O)} 모자라요`}</small></div><button data-a="deal" ${ok?'':'disabled'}>거래하기</button></div>
  <div class="two"><button data-a="auto">알아서 맞추기<br><small>금화 먼저, 다음은 싼 재료부터</small></button><button data-a="clr">저울 비우기</button></div>
  <div class="it"><div>금화 <b class="${scaleG?'gd':'dim'}">${cnt(scaleG)}</b> / ${goldTxt()}<br><small>1G에 가치 1</small></div><button data-a="g:1000">+1,000</button><button data-a="g:10000">+1만</button><button data-a="g:max">필요한 만큼</button></div>`;
  for(const[t,nm]of Object.entries(KN)){const l=G.filter(o=>o.k[0]===t).sort((a,b)=>b.v-a.v);if(l.length)h+=`<h3>${nm}</h3>`+l.map(o=>{const q=Math.min(scale[o.k]||0,o.c);return`<div class="it"><div>${o.n} <b class="${q?'gd':'dim'}">${q} / ${o.c}</b><br><small>하나에 가치 ${cnt(o.v)}${o.q&&o.c-q<o.q?' <span class="gd">퀘스트에 필요한 재료예요</span>':''}</small></div><button data-a="-:${o.k}" ${q?'':'disabled'} aria-label="하나 빼기">−</button><button data-a="+:${o.k}" ${q<o.c?'':'disabled'} aria-label="하나 올리기">+</button><button data-a="x:${o.k}" ${q<o.c?'':'disabled'}>전부</button></div>`}).join('')}}
 else if(md==='buy'){h=(all?`<div class="two" style="grid-template-columns:repeat(${BONE()?5:4},1fr)">${Object.keys(KN).filter(k=>k!=='s'||BONE()).map(k=>`<button data-a="c:${k}" class="${mkTab===k?'on':''}">${KN[k]}</button>`).join('')}</div>`:'')+'<small class="dim">"가치만 맞으면 뭐든 바꿔 주지. 금화든, 재료든, 정수든, 입던 갑옷이든." 물건을 고르면 저울이 나와요.</small>';
  const l=wares(mkTab);h+=l.map((x,i)=>`<div class="it">${x.c?`<canvas class="ic" data-e="${x.c}"></canvas>`:''}<div>${x.n}${x.k==='g'&&S.bag[x.id]?' <small class="up">보유 중</small>':x.k==='i'&&S.items[x.id]?` <small class="dim">보유 ${S.items[x.id]}</small>`:''}${x.lim?` <small class="dim">지금 ${Math.max(0,x.max)}개까지</small>`:''}<br><small>${x.d||''}</small></div><button data-a="b:${i}" ${x.max>0?'':'disabled'}>고르기<br><small>가치 ${cnt(x.v)}</small></button></div>`).join('')||`<p class="dim">${mkTab==='s'&&!BONE()?'"네게는 혼을 담을 그릇이 없구나. 혼을 다루는 자가 되어 돌아오렴."':mkTab==='s'?'"네가 쓰러뜨려 본 녀석의 혼만 내어 줄 수 있단다."':'아직 팔 물건이 없어요.'}</p>`}
 else h='<small class="dim">"값은 후하게 쳐 주지. 뭐든 올려 봐." 착용 중인 장비와 낀 정수는 안 나와요.</small>'+(Object.entries(KN).filter(([t])=>sells.includes(t)).map(([t,nm])=>{const l=G.filter(o=>o.k[0]===t).sort((a,b)=>b.v-a.v);return l.length?`<h3>${nm}</h3>`+l.map(o=>`<div class="it"><div>${o.n} x${o.c}${o.q?`<br><small class="gd">퀘스트에 ${o.q}개 필요</small>`:''}</div><button data-a="s1:${o.k}">1개<br><small>${cnt(o.v)}G</small></button>${o.c>1?`<button data-a="sa:${o.k}">전부<br><small>${cnt(o.v*o.c)}G</small></button>`:''}</div>`).join(''):''}).join('')||'<p class="dim">팔 물건이 없어요.</p>');
 panel(`${NPCS[n.id].n} <span class="gd">${goldTxt()}G</span>`,tabs,h,a=>{const i=a.indexOf(':'),c=i<0?a:a.slice(0,i),v=a.slice(i+1),o=G.find(o=>o.k===v),q=scale[v]||0;
  if(c==='m')mkMode=v;if(c==='c')mkTab=v;if(c==='back'){want=null;scale={};scaleG=0}
  if(c==='b'){want=wares(mkTab)[+v];wantN=1;scale={};scaleG=0;$('#pn .bd')?.scrollTo(0,0)}
  if(c==='w')wantN=clamp(wantN+ +v,1,Math.min(want.max,99));
  if(c==='+'&&o)scale[v]=Math.min(o.c,q+1);if(c==='-')scale[v]=Math.max(0,q-1);if(c==='x'&&o)scale[v]=o.c;if(c==='clr'){scale={};scaleG=0}
  if(c==='g'){const left=Math.max(0,want.v*wantN-val());scaleG=Math.min(S.gold,scaleG+(v==='max'?left:+v))}
  if(c==='auto'){scale={};scaleG=Math.min(S.gold,want.v*wantN);let left=want.v*wantN-scaleG;for(const o of G.filter(o=>o.k[0]==='i').sort((a,b)=>a.v-b.v)){if(left<=0)break;const k=Math.min(Math.max(0,o.c-(o.q||0)),Math.ceil(left/o.v));scale[o.k]=k;left-=k*o.v}if(left>0)toastOnce('금화와 재료만으로는 모자라요. 정수나 장비도 올려 보세요')}
  if(c==='deal'){const V=want.v*wantN,O=val();if(O<V||want.max<wantN)return;S.gold-=scaleG;for(const o of G){const k=Math.min(scale[o.k]||0,o.c);if(k)takeGood(o.k,k)}S.gold+=Math.floor(O-V);giveWare(want,wantN);sfx('coin');later(.2,()=>sfx('ok'));toast(`${want.n}${wantN>1?' '+wantN+'개':''}을(를) 손에 넣었다!`);want=null;scale={};scaleG=0;save();hud()}
  if((c==='s1'||c==='sa')&&o){const k=c==='sa'?o.c:1;takeGood(v,k);S.gold+=k*o.v;sfx('coin');save();hud()}
  again()},end)}

// ================= 도박장 =================
// 게임 속 금화로만 논다. 확률은 숨기지 않는다. 결과는 바로 저장된다
// 한도는 없다. 가진 만큼 걸 수 있다
const BETS=()=>[100,1000,10000,100000,1000000,1e7].filter(b=>b<=1000||b<=S.gold);const betN=b=>b>=1e4?cnt(b/1e4)+'만':cnt(b);
let bet=100,rolling=false,gmsg='';
const betBar=()=>{const L=BETS();return`<div class="two" style="grid-template-columns:repeat(${L.length+1},1fr)">${L.map(b=>`<button data-a="bet:${b}" class="${bet===b?'on':''}" ${rolling?'disabled':''}>${betN(b)}G</button>`).join('')}<button data-a="bet:all" class="${bet===S.gold&&!L.includes(bet)?'on':''}" ${rolling||S.gold<1?'disabled':''}>전부</button></div><p style="text-align:center;margin:6px 0">거는 돈 <b class="gd">${cnt(bet)}G</b>${bet>S.gold?' <small class="dn">금화가 모자라요</small>':''} <button data-a="bet:x2" ${rolling||bet*2>S.gold?'disabled':''}>두 배로</button></p>`};
const setBet=v=>{bet=v==='all'?Math.max(1,S.gold):v==='x2'?Math.min(S.gold,bet*2):+v};
const pay=v=>{S.gold+=Math.floor(v);save();hud()};
const PIP=['⚀','⚁','⚂','⚃','⚄','⚅'];let dice=[3,4];
function gameDice(done){const g=()=>gameDice(done),off=rolling||S.gold<bet?'disabled':'';panel(`주사위 <span class="gd">${goldTxt()}G</span>`,'',betBar()+`<div style="text-align:center;font-size:72px;line-height:1.1;color:#fff7e6" aria-label="주사위 ${dice.join(', ')}">${dice.map(d=>PIP[d-1]).join(' ')}</div><p style="text-align:center;min-height:1.5em" role="status">${gmsg||'"자, 어디에 걸 텐가?"'}</p><div class="two">${[['odd','홀','1.95배','2번 중 1번'],['even','짝','1.95배','2번 중 1번'],['seven','합이 7','5.6배','6번 중 1번'],['pair','같은 눈','5.6배','6번 중 1번']].map(([k,n,x,p])=>`<button data-a="r:${k}" ${off}>${n} <b class="gd">${x}</b><br><small>${p}꼴</small></button>`).join('')}</div>`,async a=>{const[c,v]=a.split(':');if(rolling)return;if(c==='bet'){setBet(v);return g()}if(S.gold<bet)return;rolling=true;S.gold-=bet;const B=bet,fin=[1+Math.random()*6|0,1+Math.random()*6|0],s=fin[0]+fin[1],win={odd:s%2===1,even:s%2===0,seven:s===7,pair:fin[0]===fin[1]}[v],m=v==='odd'||v==='even'?1.95:5.6;if(win)S.gold+=Math.floor(B*m);save();
  gmsg='데굴데굴…';for(let i=0;i<7;i++){dice=[1+Math.random()*6|0,1+Math.random()*6|0];if(gopen('주사위'))g();sfx('step');await sleep(90)}dice=fin;rolling=false;gmsg=win?`<b class="up">${s}! 맞혔다! +${cnt(B*m-B)}G</b>`:`<span class="dn">${s}. 빗나갔다. -${cnt(B)}G</span>`;sfx(win?'lv':'bad');hud();if(gopen('주사위'))g()},()=>{gmsg='';done()})}
const gopen=t=>!$('#pn').hidden&&($('#pn').dataset.t||'').startsWith(t);
// [그림, 나올 확률, 셋이 맞으면 몇 배]
const REEL=[['🟢',.3,6],['🔶',.25,10],['🔥',.2,16],['💎',.14,40],['💀',.07,180],['🖤',.04,800]];let reel=[0,3,5];
const spin1=()=>{let r=Math.random();for(let i=0;i<REEL.length;i++)if((r-=REEL[i][1])<0)return i;return 0};
function gameSlot(done){const g=()=>gameSlot(done);panel(`짤랑이 기계 <span class="gd">${goldTxt()}G</span>`,'',betBar()+`<div style="display:flex;justify-content:center;gap:10px;font-size:52px;margin:12px 0" aria-label="그림 세 칸">${reel.map(i=>`<span style="background:#0b262d;border:3px solid #ffd166;padding:6px 14px">${REEL[i][0]}</span>`).join('')}</div><p style="text-align:center;min-height:1.5em" role="status">${gmsg||'"짤랑! 레버를 당기세요!"'}</p><button data-a="go" ${rolling||S.gold<bet?'disabled':''} style="width:100%">레버 당기기</button><small class="dim">셋이 같으면 ${REEL.map(r=>`${r[0]} ${r[2]}배`).join(', ')}. 둘만 같으면 건 돈의 절반을 돌려받아요. 오래 하면 평균으로 건 돈의 10% 정도를 잃게 돼 있어요.</small>`,async a=>{const[c,v]=a.split(':');if(rolling)return;if(c==='bet'){setBet(v);return g()}if(S.gold<bet)return;rolling=true;const B=bet;S.gold-=B;const f=[spin1(),spin1(),spin1()],t=f[0]===f[1]&&f[1]===f[2],p=!t&&new Set(f).size===2,w=t?B*REEL[f[0]][2]:p?Math.floor(B/2):0;S.gold+=w;save();gmsg='드르르륵…';
  for(let i=0;i<12;i++){reel=[i<4?spin1():f[0],i<8?spin1():f[1],i<11?spin1():f[2]];if(gopen('짤랑이'))g();sfx('step');await sleep(95)}reel=f;rolling=false;gmsg=t?`<b class="up">${REEL[f[0]][0]} 셋! +${cnt(w-B)}G</b>`:p?`둘이 맞았다. ${cnt(w)}G를 돌려받았다`:`<span class="dn">꽝. -${cnt(B)}G</span>`;sfx(t?'lv':p?'ok':'bad');if(t&&f[0]>=4){shake=.5;toast('도박장이 떠들썩해졌다! 엄청난 대박이다!')}hud();if(gopen('짤랑이'))g()},()=>{gmsg='';done()})}
// 높은 카드 낮은 카드: 맞힐 때마다 배수가 불어나고, 언제든 멈춰서 챙길 수 있다. S.hl {b 건 돈, m 배수, c 지금 카드, n 연승}
const CN=c=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'][c-1],hlX=(c,up)=>{const p=(up?13-c:c-1)/13;return p?+(.965/p).toFixed(2):0};
function gameCard(done){const g=()=>gameCard(done),o=S.hl;panel(`높게 낮게 <span class="gd">${goldTxt()}G</span>`,'',(o?'':betBar())+(o?`<div style="display:flex;justify-content:center;margin:10px 0"><div style="width:96px;height:132px;background:#fff7e6;color:${o.c%2?'#c8303f':'#1d1a2b'};border:4px solid #1d1a2b;display:grid;place-items:center;font-size:52px">${CN(o.c)}</div></div><p style="text-align:center" role="status">${gmsg||'다음 카드는 더 높을까, 낮을까?'}<br><small>${o.n}번 연속 성공. 지금 멈추면 <b class="gd">${cnt(o.b*o.m)}G</b></small></p><div class="two">${[[1,'더 높다'],[0,'더 낮다']].map(([u,t])=>{const x=hlX(o.c,u);return`<button data-a="h:${u}" ${x?'':'disabled'}>${t} <b class="gd">${x?'x'+x:'불가능'}</b><br><small>${x?`성공 확률 ${Math.round((u?13-o.c:o.c-1)/13*100)}%`:''}</small></button>`}).join('')}</div><button data-a="stop" ${o.n?'':'disabled'} style="width:100%;margin-top:8px">멈추고 챙기기</button><small class="dim">A가 가장 낮고 K가 가장 높아요. 같은 카드가 나오면 져요.</small>`:`<p style="text-align:center;min-height:1.5em" role="status">${gmsg||'"멈출 때를 아는 사람만 부자가 되지."'}</p><button data-a="deal" ${S.gold<bet?'disabled':''} style="width:100%">카드 받기</button>`),a=>{const[c,v]=a.split(':');if(c==='bet')setBet(v);
  if(c==='deal'&&!S.hl&&S.gold>=bet){S.gold-=bet;S.hl={b:bet,m:1,c:2+Math.random()*11|0,n:0};gmsg='';sfx('ok');pay(0)}
  if(c==='h'&&o){const x=hlX(o.c,+v),k=1+Math.random()*13|0,win=+v?k>o.c:k<o.c;if(!x)return;if(win&&o.n<12){o.m=+(o.m*x).toFixed(2);o.c=k;o.n++;gmsg=`<b class="up">${CN(k)}! 맞혔다!</b>`;sfx('up');if(o.n>=12){pay(o.b*o.m);gmsg=`<b class="up">열두 번 연속! ${cnt(o.b*o.m)}G를 챙겼다!</b>`;delete S.hl;sfx('lv')}}else{gmsg=`<span class="dn">${CN(k)}. 졌다. -${cnt(o.b)}G</span>`;delete S.hl;sfx('bad')}pay(0)}
  if(c==='stop'&&o?.n){const w=Math.floor(o.b*o.m);delete S.hl;pay(w);gmsg=`<b class="up">${cnt(w)}G를 챙겼다!</b>`;sfx('coin')}g()},()=>{gmsg='';done()})}
const MKT={gdice:gameDice,gslot:gameSlot,gcard:gameCard};
