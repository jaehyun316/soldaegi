// 지하도시, 흑마법, 암시장
// ================= 지하도시 =================
MAPDEF.under={w:36,h:28,fill:'#',seed:1907,p:{n:'지하도시 그늘골',floor:'cave',wall:'wcave',bgm:'cave',cave:1,dark:.38,amb:'dust',tint:1,liq:['swampw','#5a4a6a','#3a2f4a']},make(M){
 M.rect(3,5,30,19,'_');M.blob(18,14,15.5,10.5,'_');M.rect(16,23,4,4,'_');
 M.rect(17,8,2,18,'p');M.rect(5,16,26,2,'p');M.rect(13,12,10,9,'p');
 M.rect(4,20,9,1,'~');M.rect(4,21,8,2,'~');M.rect(23,20,9,1,'~');M.rect(24,21,8,2,'~');
 M.house(5,9,6,5,'#5a2f6a','','in_dark','흑마법 제단');M.house(25,9,6,5,'#3a3a4a','chief','in_bong','이장 집');M.house(14,5,8,5,'#6a3a3a','inn','in_uinn','박쥐 날개 여관');
 M.rect(8,14,1,2,'p');M.rect(28,14,1,2,'p');M.rect(18,10,1,2,'p');
 for(const[x,y]of[[12,11],[23,11],[12,21],[23,21],[4,18],[31,18],[15,23],[20,23]])M.obj('orbpost',x,y);
 for(const[x,y]of[[4,6],[11,7],[24,7],[32,6],[4,14],[32,14],[13,23],[22,23]])if(M.at(x,y)==='_')M.obj('crysO',x,y);
 M.obj('fountain',17,15,2,2);M.portal={x:21,y:13};M.obj('sign',20,20);
 M.npcs=[['ushade',7,18,'right'],['ukid',15,19,'right'],['uguard',16,24,'right'],['uold',29,19,'left']];
 M.exits=M.exits.concat([17,18].map(x=>({x,y:26,to:'in_inn',tx:10,ty:7,d:'left'})));M.rect(17,26,2,1,'p')}};
// 태초마을 여관 구석의 창고 계단으로 이어진다
{const D=MAPDEF.in_inn,f=D.make;D.make=function(M){f.call(this,M);M.set(11,7,'S');M.exits.push({x:11,y:7,to:'under',tx:17,ty:24,d:'up'})}}
NPCS.inn.talk.push('구석 계단이요? 그냥 창고예요. 밤마다 발소리가 들리긴 하지만… 신경 쓰지 마세요.');
room('in_dark','흑마법 제단','soot','wstone',['under',8,14],M=>{M.norug=0;M.obj('shelf',2,2,2,1);M.obj('shelf',9,2,2,1);M.obj('orb',5,2);M.obj('orb',7,2);M.obj('crysO',1,4);M.obj('crysO',11,4);M.obj('crysO',1,7);M.obj('crysO',11,7);M.obj('orbpost',3,5);M.obj('orbpost',9,5);M.npcs=[['neria',6,3,'down']]});
room('in_bong','이장 집','wood','wstone',['under',28,14],M=>{M.obj('hearth',6,2,2,1);M.obj('shelf',2,2,2,1);M.obj('shelf',9,2,2,1);M.obj('table',2,5,2,1);M.obj('crysO',11,4);M.obj('crysO',1,7);M.obj('orb',11,2);M.npcs=[['bongdal',5,4,'down']]});
room('in_uinn','박쥐 날개 여관','wood','wstone',['under',18,10],M=>{M.obj('counter',2,4,3,1);M.obj('goods',2,2,2,1);for(const x of[7,9,11])M.obj('bed',x,2,1,2);M.obj('orb',5,2);M.obj('table',9,6,2,1);M.obj('barrel',1,7);M.npcs=[['uinn',3,3,'down']]});
PORTALS.push('under');
Object.assign(SIGN,{under:'왼쪽: 흑마법 제단. 위쪽: 여관. 이곳에서 본 것은 위에서 말하지 말 것.'});
Object.assign(NPCS,{
 neria:{n:'흑마법사 네리아',look:{hair:'#d9d4f0',skin:'#cbb8d8',top:'#2a1030',robe:1,long:1,hat:'hood',hatc:'#3a1440',cape:'#8a1f3a'},talk:['피는 거짓말을 하지 않아.']},
 crow:{n:'암시장 주인 까마귀',look:{hair:'#1d1a2b',top:'#2f2f3a',robe:1,hat:'hood',hatc:'#1a1a22',cape:'#4a3a2a',beard:'#5a5a6a'},talk:['돈? 그런 건 위에서나 써.']},
 uinn:{n:'여관 주인 바트',role:'inn',look:{hair:'#5a4a6a',skin:'#b9a9c9',top:'#6a3a3a',belt:'#e0a93a'},talk:['여긴 아침이 없어. 그래서 늦잠도 없지.']},
 ushade:{n:'그늘골 주민',look:{hair:'#6a5a7a',skin:'#b9a9c9',top:'#3f4a5a',robe:1},talk:['네리아한테 배울 거면 물약부터 챙겨. 흑마법은 마나 대신 네 피를 마시거든.','적이 많을 때 피를 너무 쓰면 이기고도 죽는 수가 있어.']},
 ukid:{n:'지하 아이 먹물',look:{hair:'#2a2440',skin:'#cbb8d8',top:'#5a7a5a',small:1},talk:['위에는 진짜 하늘이 있어? 파란색이야?','봉달 이장님은 위에 사는 형이랑 똑같이 생겼대!']},
 bongdal:{n:'이장 봉달',look:{hair:'#4a4458',skin:'#cbb8d8',top:'#3a2f5a',beard:'#4a4458',robe:1,cape:'#6a3fb0'},talk:['그늘골 이장 봉달일세. 위에 있는 달봉이? 내 쌍둥이 형이지. 형은 햇볕을 골랐고, 나는 그늘을 골랐어.','여긴 위에서 못 살게 된 이들이 모여 사는 곳이야. 말썽만 안 부리면 누구든 환영하네.','형님은 아직도 허리가 아프다던가? …안부는 전하지 말게. 쑥스러우니까.','힘이 필요하면 네리아를 찾아가게. 다만 값이 금화만은 아닐 걸세.']},
 uguard:{n:'문지기 돌턱',look:{hair:'#4a4458',skin:'#a99ab9',top:'#4a4a5a',hat:'helm',hatc:'#5a5a6a'},talk:['그늘골에 온 걸 환영하진 않지만… 막지도 않겠다.','여기선 아무도 네 이름을 묻지 않는다.']},
 uold:{n:'늙은 짐꾼',look:{hair:'#c9c4d0',skin:'#b9a9c9',top:'#6a5a3a',beard:'#c9c4d0'},talk:['무릎이 시리군. 젊을 땐 나도 별걸 다 날랐지.','벽도 오래 보고 있으면 말을 걸어 온다네.']}});

// ================= 흑마법 =================
// 직업과 상관없이 배운다. MP 대신 최대 HP의 일부(hpc)를 바친다
const BLACK=[['피의 창',15,4000,'best',3.4,{cd:3.5,hpc:.06},'피로 만든 창을 던진다'],
 ['저주의 낙인',20,8000,'best',1.4,{cd:7,hpc:.05,st:['mark',1]},'반드시 낙인을 찍는다. 낙인이 찍힌 적은 8초 동안 피해를 30% 더 받는다'],
 ['썩은 안개',28,18000,'best',1.9,{cd:6,hpc:.08,all:1,st:['poison',1]},'적 무리를 반드시 중독시킨다'],
 ['악마의 계약',36,36000,'buff',0,{cd:22,hpc:.15,b:{atk:1.5,def:.7}},'10초 동안 공격이 크게 오르고 방어가 30% 떨어진다'],
 ['영혼 찢기',48,80000,'best',5.2,{cd:8,hpc:.12,vs:['poison',1.5]},'중독된 적에게 1.5배'],
 ['검은 태양',65,180000,'best',4.8,{cd:14,hpc:.2,all:1,rad:1.6,st:['stun',.5]},'아주 넓은 범위. 자주 기절']];
BLACK.forEach(([n,lv,g,t,p,o,d],i)=>SKILLS.push({id:'blk'+i,j:'black',lv,gold:g,n,mp:1,free:1,t,p:p||undefined,fx:'dark',...o,d:d+'. 흑마법: MP 대신 HP를 바친다'}));
Object.assign(SA,{blk0:['lance','#e0405a','#3a1020','thrust'],blk1:['eye','#c86fe0','#2a1030','pop'],blk2:['cloud','#8fae3f','#2a2a1a','rise'],blk3:['horn','#ff5a4a','#2a1020','rise'],blk4:['claws','#b04ae0','#1a1020','thrust'],blk5:['sun','#6a3fb0','#0f0a18','fall']});
const hasBlack=k=>!!S.black?.[k.id],hpCost=k=>Math.max(1,Math.round(stats().mhp*k.hpc*(k.mpk||1)));
const hpTxt=k=>`HP ${+(k.hpc*(k.mpk||1)*100).toFixed(1)}%`;
function darkPanel(done){const L=SKILLS.filter(k=>k.j==='black');panel(`흑마법 제단 <span class="gd">${goldTxt()}G</span>`,'',`<small class="dim">"마나는 하늘이 빌려주는 힘이지. 흑마법은 달라. <span class="dn">네 피</span>로 값을 치르는 거야." 어떤 직업이든 배울 수 있고, 전직하거나 직업을 바꿔도 잊지 않아요. HP가 모자라면 쓸 수 없어요.${S.holy?.hly4||S.holy?.hly5?' <span class="dn">흑마법을 하나라도 배우면 정화의 파동과 새벽의 강림이 잠겨요.</span>':''}</small>`+L.map(k=>{const h=hasBlack(k),ok=S.lv>=k.lv&&S.gold>=k.gold;return`<div class="it"><canvas class="ic" data-bk="${k.id}"></canvas><div><b>${k.n}</b> <small class="dn">${hpTxt(k)}</small><br><small>${k.d.replace('. 흑마법: MP 대신 HP를 바친다','')}<br>대기 시간 ${k.cd}초</small></div>${h?'<small class="up">배웠어요</small>':`<button data-a="${k.id}" ${ok?'':'disabled'}>${S.lv<k.lv?`Lv.${k.lv}부터`:k.gold+'G'}</button>`}</div>`}).join(''),a=>{const k=L.find(k=>k.id===a);if(!k||hasBlack(k)||S.lv<k.lv||S.gold<k.gold)return;S.gold-=k.gold;(S.black=S.black||{})[k.id]=1;fillBar();sfx('lv');shake=.3;burst(hpx+8,hpy,50,'#8a1f3a');burst(hpx+8,hpy,30,'#6a3fb0');toast(`흑마법 '${k.n}'을(를) 배웠다!`);if(!S.bar.includes(k.id))toastOnce('메뉴의 단축키 탭에서 키에 넣어 주세요');save();hud();darkPanel(done)},done);
 $('#pn').querySelectorAll('canvas[data-bk]').forEach(c=>{c.width=c.height=20;c.getContext('2d').drawImage(icon(SKILLS.find(k=>k.id===c.dataset.bk)),0,0)})}

// ================= 암시장 =================
// 10분마다 물건이 바뀐다. 돈은 받지 않고 재료와 정수로만 바꾼다. 값은 떠돌이 상인의 3분의 1쯤
const BM={every:600,rate:.3};
const bmSlot=()=>Math.floor((S.t||0)/BM.every);
const bmMats=()=>{const l=Object.keys(MATS).filter(i=>i!=='ore'&&MATS[i][0]<=Math.max(6,S.lv+2)&&(S.mats?.[i]||S.items[i]||matSrc(i).some(m=>S.kills[m])));return l.length?l:['jelly','horn']};
function bmStock(){const lv=S.lv,l=[],mats=bmMats().sort((a,b)=>MATS[b][0]-MATS[a][0]),top=mats.slice(0,6),val=i=>ITEMS[i].sell||28;
 // 값을 재료로 매긴다. 비싼 물건은 두 가지로 나눠 받는다
 const pay=v=>{v*=BM.rate;const two=v>val(top[0])*14&&top.length>1,a=pickOf(top),b=pickOf(top.filter(i=>i!==a)),P=(i,x)=>[i,Math.min(50,Math.max(1,Math.round(x/val(i))))];return two?[P(a,v*.5),P(b,v*.5)]:[P(a,v)]};
 const add=(o,v,c=1)=>l.push({...o,pay:pay(v),c});
 // 장비: 등급이 보장된 것
 const gear=n=>{const gr=Math.random()<.16?4:Math.random()<.55?3:2,slot=pickOf(['w','w','a','c']),wt=wtOf()==='none'?'stick':wtOf(),odds=[0,0,0,0,0];odds[gr]=100;const L=Math.max(3,Math.round(lv*(.9+Math.random()*.15))),V=(400+L*95)*{2:1,3:2.4,4:6}[gr],us=mats.slice(0,3).map(i=>[{lv:MATS[i][0],u:1,fx:MATS[i][1],nm:MATS[i][2]},5]);add({k:'g',o:rollGear({odds,lv:L,us,V},slot,wt)},V)};
 gear();gear();
 // 정수: 내 레벨보다 조금 높은 것까지
 for(const e of Object.keys(ESS).filter(i=>(ESS[i].dun!=='garden'||S.seen.garden)&&MON[i].lv<=lv+14&&MON[i].lv>=lv-12&&(!MON[i].boss||Math.random()<.3)).sort(()=>Math.random()-.5).slice(0,2))add({k:'e',id:e},essPrice(e)*4);
 // 정수끼리 맞바꾸기: 남는 정수 여러 개를 더 좋은 정수 하나로
 const spare=Object.keys(S.ess).filter(i=>freeEss(i)>=2);if(spare.length){const g=pickOf(spare),up=Object.keys(ESS).filter(i=>i!==g&&(ESS[i].dun!=='garden'||S.seen.garden)&&essPrice(i)>essPrice(g)*1.5&&essPrice(i)<essPrice(g)*9&&MON[i].lv<=lv+20);if(up.length){const t=pickOf(up);l.push({k:'e',id:t,pe:[g,Math.max(2,Math.min(12,Math.round(essPrice(t)/essPrice(g)*.6)))],c:1})}}
 // 재료끼리 맞바꾸기: 흔한 재료를 귀한 재료로
 if(mats.length>2){const t=pickOf(mats.slice(0,3)),f=pickOf(mats.slice(mats.indexOf(t)+1));l.push({k:'i',id:t,n:5,pay:[[f,Math.max(2,Math.round(val(t)*5*.6/val(f)))]],c:3})}
 const sp=[{k:'p',id:'pt',n:'능력의 열매',d:'능력치 포인트 +5',v:600+lv*lv*9},{k:'p',id:'sk',n:'기술의 비급',d:'배운 모든 기술 숙련도 +1',v:900+lv*lv*12},{k:'i',id:'egg',n:1,v:3000+lv*60}];if(!S.items.feather)sp.push({k:'i',id:'feather',n:1,v:3000+lv*lv*20});
 for(const{v,...o}of sp.sort(()=>Math.random()-.5).slice(0,2))add(o,v);
 add({k:'i',id:lv<18?'hpotion':'xpotion',n:5},lv<18?500:1000,3);return l}
function bmCheck(){const n=bmSlot();if(!S.bm||S.bm.s!==n||S.bm.w!==wtOf())S.bm={s:n,w:wtOf(),l:bmStock()}}
const bmHas=x=>x.pe?freeEss(x.pe[0])>=x.pe[1]:x.pay.every(([i,n])=>(S.items[i]||0)>=n);
function barter(done){bmCheck();const l=S.bm.l,left=Math.max(1,Math.ceil(((S.bm.s+1)*BM.every-S.t)/60));
 panel('암시장','',`<small class="dim">"돈은 필요 없어. 네가 잡은 것들을 내놔. 대신 위에서 부르는 값의 반도 안 받지." <span class="gd">약 ${left}분 뒤 물건이 싹 바뀌어요.</span></small>`+l.map((x,i)=>{const e=x.k==='g'?x.o:null,nm=x.k==='e'?MON[x.id].n+'의 정수':e?`<span style="color:${GRADES[e.gr][1]}">${esc(e.n)}</span>`:x.k==='i'?ITEMS[x.id].n+(x.n>1?' '+x.n+'개':''):x.n,ds=x.k==='e'?essText(ESS[x.id].f):e?(EQ._bm={...e,id:'_bm'},eqDesc(EQ._bm)):x.k==='i'?ITEMS[x.id].d:x.d,
  cost=x.pe?`<span class="${bmHas(x)?'up':'dn'}">${MON[x.pe[0]].n}의 정수 ${x.pe[1]}개</span> (남는 것 ${Math.max(0,freeEss(x.pe[0]))})`:x.pay.map(([j,n])=>`<span class="${(S.items[j]||0)>=n?'up':'dn'}">${ITEMS[j].n} ${n}개</span> (${S.inf?'무한':S.items[j]||0})${(S.items[j]||0)>=n&&!S.inf&&(S.items[j]||0)-n<reserve(j)?' <span class="gd">퀘스트에 필요한 재료예요</span>':''}`).join(', ');
  return`<div class="it">${x.k==='e'?`<canvas class="ic" data-e="${ESS[x.id].c}"></canvas>`:''}<div>${nm}${x.c>1?` <small class="dim">${x.c}번 가능</small>`:''}<br><small>${ds}</small><br><small>내놓을 것: ${cost}</small></div><button data-a="${i}" ${x.c>0&&bmHas(x)?'':'disabled'}>${x.c>0?'바꾸기':'끝났음'}</button></div>`}).join(''),a=>{const x=l[+a];if(!x||x.c<1||!bmHas(x))return;if(x.k==='i'&&x.id==='feather'&&S.items.feather)return toast('깃털은 하나만 가질 수 있어요');
  if(x.pe){S.ess[x.pe[0]]-=x.pe[1];if(S.ess[x.pe[0]]<=0)delete S.ess[x.pe[0]]}else for(const[i,n]of x.pay)addItem(i,-n);x.c--;sfx('coin');
  if(x.k==='e')S.ess[x.id]=(S.ess[x.id]||0)+1;else if(x.k==='g'){delete EQ._bm;const id='u'+(S.mk=(S.mk||0)+1);(S.made=S.made||{})[id]=x.o;addEq(id,x.o);addGear(id);if(x.o.gr===4)sfx('lv')}else if(x.k==='i')addItem(x.id,x.n);else if(x.id==='pt')S.pt+=5;else for(const k of[basic(),...skills()]){const q=S.sk[k.id]||(S.sk[k.id]={l:1,x:0});q.l++;q.x=0}
  toast(pickOf(['거래 끝. 넌 여기 온 적 없는 거다.','좋은 눈이군.','영수증은 없어.']));save();hud();barter(done)},done);delete EQ._bm}
