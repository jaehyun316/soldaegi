// 무한의 탑, 도감, 펫, 장비 제작
// ================= 장비 제작 =================
Object.assign(ITEMS,{egg:{n:'신비한 알',sell:800,d:'따뜻하다. 메뉴의 펫 탭에서 깨울 수 있다',c:'#ffe9a8'},soot:{n:'꺼지지 않는 재',sell:900,d:'재의 근위병이 떨어뜨린다',c:'#ff8a3d'}});
MON.ashguard.drop.push(['soot',.45]);
// [id, 이름, 무기, 방어, 재료 셋(주, 부, 광석 수), 장신구 [이름, 능력], 2개 효과, 3개 효과]
const SETS=[
 ['wild','야생',21,14,['pelt','horn',2],['늑대 이빨 목걸이',{str:5,int:5,agi:5}],{aspd:.06},{move:.1,crit:5}],
 ['gob','도깨비',35,24,['charm','ember',3],['도깨비 방울',{str:8,int:8,vit:4}],{gold:.25},{loot:.2,am:12}],
 ['deep','깊은 굴',51,36,['core','bone',4],['골렘 심장석',{vit:14,str:8,int:8}],{pen:.08},{dr:.08,thorn:1.2}],
 ['drake','용비늘',66,46,['fang','cinder',5],['용송곳니 귀걸이',{str:16,int:16,vit:8}],{burnc:.08},{am:32,amp:.08}],
 ['mist','독안개',92,64,['toxin','core',6],['독샘 부적',{str:20,int:20,vit:14}],{poisonc:.12,pres:.3},{hpr:.005,drain:.03}],
 ['rime','만년설',150,104,['frost','pelt',8],['얼음꽃 브로치',{str:28,int:28,vit:20}],{freezec:.06},{dr:.1,critd:.3}],
 ['maze','미궁',166,112,['relic','bone',8],['길잃은 자의 나침반',{agi:26,str:26,int:26}],{eva:.05},{loot:.3,pen:.14}],
 ['dream','꿈결',178,108,['petal','ember',8],['요정의 귀걸이',{int:34,str:34,agi:16}],{mpr:.5},{hpr:.008,amp:.12}],
 ['sol','태양신',248,170,['gem','cinder',10],['태양의 눈',{str:44,int:44,vit:26}],{bossd:.12},{amp:.18,critd:.3}],
 ['ashk','재의 왕',450,300,['soot','gem',14],['재의 왕관',{str:70,int:70,vit:55,agi:25}],{bossd:.2,burnc:.12},{amp:.3,hpp:.25}]];
const CRN={sword:'검',staff:'지팡이',dagger:'단검',bow:'활',glove:'권갑',stick:'막대기',spear:'창'},CRAFT=[];
for(const[id,n,v,df,[m1,m2,o],[an,as],b2,b3]of SETS){const R=(a,b,c)=>({[m1]:a,[m2]:b,ore:c}),val=r=>Math.round(Object.keys(r).reduce((s,i)=>s+ITEMS[i].sell*r[i],0)*1.5),put=(k,o,r)=>{addEq(k,{...o,set:id,price:val(r)});CRAFT.push({id:k,set:id,r,g:Math.round(val(r)*.4)})};
 for(const w in CRN)put('c_'+id+'_'+w,{n:`${n} ${CRN[w]}`,slot:'w',wt:w,atk:w==='staff'?Math.round(v*.4):v,mag:['staff','stick','spear'].includes(w)?v:0,agi:w==='dagger'?Math.round(v*.18):0},R(12,6,o));
 put('c_'+id+'_a',{n:n+' 갑옷',slot:'a',def:df},R(10,8,o));put('c_'+id+'_c',{n:an,slot:'c',...as},R(8,8,Math.ceil(o/2)))}
const SETOF=Object.fromEntries(SETS.map(s=>[s[0],s]));
const setCount=(s,id)=>['w','a','c'].filter(k=>EQ[s.eq[k]]?.set===id).length;
function setBonus(o,s){const seen={};for(const k of['w','a','c']){const id=EQ[s.eq[k]]?.set;if(!id||seen[id])continue;seen[id]=1;const n=setCount(s,id),S0=SETOF[id];for(const f of[n>=2?S0[6]:{},n>=3?S0[7]:{}])for(const q in f)o[q]=(o[q]||0)+f[q]}return o}
const setText=e=>{const s=SETOF[e.set],n=setCount(S,e.set);return`<br><span class="${n>=2?'up':'dim'}">${s[1]} 세트 ${n}/3. 2개: ${essText(s[6])}</span><br><span class="${n>=3?'up':'dim'}">3개: ${essText(s[7])}</span>`};
const matSrc=i=>Object.keys(MON).filter(m=>MON[m].drop?.some(d=>d[0]===i));
const knowMat=i=>(S.items[i]||0)>0||S.mats?.[i]||matSrc(i).some(m=>S.kills[m]);
let smTab='fr';
function craftBody(){const wt=wtOf()==='none'?'stick':wtOf();return'<small class="dim">몬스터가 떨어뜨린 재료로 장비를 만들어요. 같은 세트를 2개, 3개 끼면 추가 효과가 생겨요. 다섯 번에 한 번쯤은 +2 강화된 <span class="gd">걸작</span>이 나와요.</small>'+SETS.map(s=>{if(!knowMat(s[4][0]))return'<div class="it" style="opacity:.55"><div>??? 세트<br><small>아직 만나지 못한 몬스터의 재료가 필요해요</small></div></div>';
 return`<h3>${s[1]} 세트</h3><small>2개: ${essText(s[6])}<br>3개: ${essText(s[7])}</small>`+CRAFT.filter(c=>c.set===s[0]&&(EQ[c.id].slot!=='w'||S.job==='legend'||EQ[c.id].wt===wt)).map(c=>{const ok=S.gold>=c.g&&Object.keys(c.r).every(i=>(S.items[i]||0)>=c.r[i]);return`<div class="it"><div>${EQ[c.id].n} ${S.bag[c.id]?`<small class="up">보유 ${S.bag[c.id]}</small>`:''}<br><small>${eqDesc({...EQ[c.id],set:0,id:c.id})}</small><br><small>${Object.keys(c.r).map(i=>`<span class="${(S.items[i]||0)>=c.r[i]?'up':'dn'}">${ITEMS[i].n} ${S.items[i]||0}/${c.r[i]}</span>`).join(', ')}</small></div><button data-a="c:${c.id}" ${ok?'':'disabled'}>제작<br><small>${c.g}G</small></button></div>`}).join('')}).join('')}
function doCraft(id){const c=CRAFT.find(c=>c.id===id);if(!c||S.gold<c.g||Object.keys(c.r).some(i=>(S.items[i]||0)<c.r[i]))return;S.gold-=c.g;for(const i in c.r)addItem(i,-c.r[i]);addGear(id);const m=Math.random()<.2&&(S.up[id]||0)<2;if(m)S.up[id]=2;const e=EQ[id],k=e.slot==='a'?'def':e.wt==='staff'?'mag':'atk';sfx(m?'lv':'up');toast(m?`걸작이 나왔다! ${eqName(id)}`:e.n+'을(를) 만들었다!');if(e.slot!=='c'&&canWear(e)&&(!S.eq[e.slot]||eqv(id,k)>eqv(S.eq[e.slot],k))||e.slot==='c'&&!S.eq.c){S.eq[e.slot]=id;toast(e.n+' 착용')}hud();save()}

// ================= 펫 =================
// atk: [위력, 간격, 상태, 확률, 범위], f: 항상 붙는 효과(레벨마다 5%씩, 최대 3배)
const PETS={
 jelly:{n:'말랑이',w:16,c:'#5fd0a5',d:'동전 냄새를 기가 막히게 맡는다',f:{gold:.2,loot:.1},art:({E,R},D)=>{E(8,10,7,5.5,'#5fd0a5');R(3,13,10,2,'#3f9f83');R(4,6,3,1,'#d6fff0');R(5,9,1,2,D);R(10,9,1,2,D);R(7,11,2,1,D)}},
 pup:{n:'꼬마 늑대',w:16,c:'#8d99b3',d:'겁은 많지만 물면 안 놓는다',atk:[.5,1.1],art:({E,R,P},D)=>{E(9,11,5,3.5,'#8d99b3');P([[13,9],[16,5],[15,11]],'#6f7a92');R(5,13,2,2,'#6f7a92');R(11,13,2,2,'#6f7a92');E(5,7,4.5,4,'#a9b4cc');P([[1,5],[3,0],[5,4]],'#6f7a92');P([[6,4],[8,0],[9,5]],'#6f7a92');R(3,7,1,2,D);R(6,7,1,2,D);R(1,9,2,1,D)}},
 fox:{n:'불여우',w:12,c:'#ff8a3d',d:'꼬리에서 불씨가 튄다',atk:[.55,1.4,'burn',.3],art:({E,R,P},D)=>{P([[11,12],[16,3],[14,1],[10,8]],'#ff6f3d');P([[14,4],[16,1],[15,0],[13,3]],'#ffe08a');E(8,11,4.5,3.5,'#ff8a3d');E(5,7,4,3.5,'#ff9a4d');P([[1,6],[2,0],[5,4]],'#ff6f3d');P([[5,4],[8,0],[9,6]],'#ff6f3d');R(3,7,1,2,D);R(6,7,1,2,D);R(3,9,4,1,'#fff1d6');R(5,14,2,1,D);R(10,14,2,1,D)}},
 owl:{n:'눈부엉이',w:12,c:'#dff1f7',d:'깃털 하나하나가 눈송이다',atk:[.5,1.6,'stun',.14],art:({E,R,P},D)=>{E(8,9,6,6.5,'#dff1f7');E(8,11,3.5,4,'#fff');P([[2,5],[1,13],[4,12]],'#a9c9d9');P([[14,5],[15,13],[12,12]],'#a9c9d9');E(5.5,6,2.3,2.3,'#ffd166',1);E(10.5,6,2.3,2.3,'#ffd166',1);R(5,5,1,2,D);R(10,5,1,2,D);R(7,8,2,2,'#e0a93a')}},
 fairy:{n:'꽃요정',w:12,c:'#ff8fc0',d:'다친 곳에 꽃잎을 붙여 준다',f:{hpr:.004},art:({E,R},D)=>{E(3,6,3,4,'#ffd9ea');E(13,6,3,4,'#ffd9ea');E(8,11,3,4,'#ff8fc0');E(8,5,3.5,3.5,'#f6cfa8');R(4,1,8,3,'#7fe08a');R(6,5,1,2,D);R(9,5,1,2,D)}},
 fly:{n:'반디',w:12,c:'#c9f29b',d:'깜깜한 곳일수록 밝게 웃는다',f:{mpr:.4},art:({E,R},D)=>{E(4,4,3,3,'#e6fbff');E(12,4,3,3,'#e6fbff');E(8,10,4,5,'#fff59b');E(8,6,3.5,3,'#4a4458');R(6,6,1,1,'#fff');R(9,6,1,1,'#fff');R(5,11,6,1,'#e0b52f')}},
 ghost:{n:'꼬마 유령',w:9,c:'#e6e0f6',d:'대신 놀라 준다',f:{dr:.04,eva:.03},art:({E,R,P},D)=>{E(8,7,5.5,6,'#e6e0f6');P([[2,7],[14,7],[15,15],[11,12],[8,15],[5,12],[1,15]],'#e6e0f6');R(5,6,2,3,D);R(9,6,2,3,D);R(7,10,2,1,'#ff9db0')}},
 fawn:{n:'별사슴',w:7,c:'#b9a0f0',d:'걸을 때마다 별가루가 떨어진다',f:{xp:.12},art:({E,R,P},D)=>{R(4,11,1,4,'#8a70c8');R(10,11,1,4,'#8a70c8');E(8,9,5,3,'#b9a0f0');E(4,6,3,3,'#cbb8f8');R(2,0,1,4,'#ffe08a');R(6,0,1,4,'#ffe08a');R(1,1,3,1,'#ffe08a');R(5,1,3,1,'#ffe08a');R(3,6,1,1,D);R(7,8,1,1,'#fff');R(10,8,1,1,'#fff')}},
 drake:{n:'아기 용',w:4,c:'#ff6f3d',d:'재채기를 하면 숲이 탄다',atk:[.95,2,'burn',.5,2],f:{am:0},art:({E,R,P},D)=>{P([[8,8],[15,2],[15,9]],'#8c2f39');E(8,11,4.5,3.8,'#c04a45');E(7,12,2.5,2.5,'#f0b878');E(5,6,4,3.5,'#d3584f');P([[4,3],[5,0],[7,3]],'#f3e3c3');R(3,6,2,2,'#ffe08a');R(3,6,1,2,D);R(1,8,2,1,D);R(5,14,2,1,'#8c2f39');R(9,14,2,1,'#8c2f39')}}};
const petNeed=l=>8+6*l,petMul=l=>Math.min(3,1+.05*(l-1));
const petSpr=id=>{const k='pet'+id;if(chars[k])return chars[k];const c=mk(17,17);PETS[id].art(pen(c),OUT);return chars[k]=outline(c)};
const curPet=s=>s.pet&&s.pets?.[s.pet]?PETS[s.pet]:null;
function petPas(r,s){const p=curPet(s);if(!p?.f)return r;const m=petMul(s.pets[s.pet].l);for(const k in p.f){const v=p.f[k]*m;if(k==='gold')r.goldup+=v;else if(k!=='xp'&&k!=='am')r.ex[k]=(r.ex[k]||0)+v}return r}
const petXp=()=>{const p=curPet(S);return p?.f?.xp?1+p.f.xp*petMul(S.pets[S.pet].l):1};
const petText=(p,l)=>{const m=petMul(l),a=[];if(p.atk)a.push(`${p.atk[1]}초마다 공격 (위력 ${Math.round(p.atk[0]*(1+.06*(l-1))*100)}%${p.atk[2]?`, ${{burn:'화상',stun:'기절'}[p.atk[2]]} ${Math.round(p.atk[3]*100)}%`:''}${p.atk[4]?', 주변 적까지':''})`);const f={};for(const k in p.f||{})if(p.f[k]&&k!=='xp')f[k]=+(p.f[k]*m).toFixed(4);const t=essText(f);if(t)a.push(t);if(p.f?.xp)a.push(`경험치 +${Math.round(p.f.xp*m*100)}%`);return a.join(', ')};
function petGain(n){const o=S.pets?.[S.pet];if(!o)return;o.x+=n;let u=0;while(o.x>=petNeed(o.l)){o.x-=petNeed(o.l);o.l++;u=1}if(u){toast(`${PETS[S.pet].n} Lv.${o.l}!`);sfx('up');dirty=1}}
function hatch(){if(!S.items.egg)return;addItem('egg',-1);const L=Object.keys(PETS);let r=Math.random()*L.reduce((a,i)=>a+PETS[i].w,0),id=L[0];for(const i of L)if((r-=PETS[i].w)<=0){id=i;break}
 if(S.pets[id]){const o=S.pets[id];o.x+=40;while(o.x>=petNeed(o.l)){o.x-=petNeed(o.l);o.l++}sfx('up');toast(`또 ${PETS[id].n}! 둘이 하나가 되어 Lv.${o.l}`)}else{S.pets[id]={l:1,x:0};if(!S.pet)S.pet=id;sfx('lv');toast(`알에서 ${PETS[id].n}이(가) 태어났다!`)}PT=null;hud();save()}
const petBody=()=>`<div class="it"><canvas class="ic" data-e="#ffe9a8"></canvas><div>신비한 알 <b>${S.items.egg||0}</b>개<br><small>모든 몬스터가 아주 드물게 떨어뜨려요. 보스와 무한의 탑에서 더 잘 나와요.</small></div><button data-a="pe" ${S.items.egg?'':'disabled'}>깨우기</button></div>`+Object.keys(PETS).map(i=>{const p=PETS[i],o=S.pets[i];if(!o)return`<div class="it" style="opacity:.5"><div>???<br><small>아직 만나지 못했어요</small></div></div>`;const on=S.pet===i;return`<div class="it"><canvas class="ic" data-p="${i}"></canvas><div><div class="row"><span>${p.n}${p.w<8?' <small class="gd">희귀</small>':''}</span><b class="gd">Lv.${o.l}</b></div><small>${p.d}</small><br><small class="up">${petText(p,o.l)}</small>${bar('xp',o.x,petNeed(o.l))}</div><button data-a="pp:${i}">${on?'쉬게 하기':'데리고 다니기'}</button></div>`}).join('');
let PT=null;// 화면 위의 펫 {x,y(칸), c 다음 공격, f 뛰는 시간}
function petTick(dt){const p=curPet(S);if(!p){PT=null;return}const[dx,dy]=DIR[S.dir],hx=hpx/T,hy=hpy/T;if(!PT||PT.id!==S.pet||Math.hypot(PT.x-hx,PT.y-hy)>7)PT={id:S.pet,x:hx-dx*.9,y:hy-dy*.9,c:1,f:0,l:1,w:0};
 const gx=hx-dx*1.05+(dy?.55:0),gy=hy-dy*.9+(dx?.25:0),q=Math.hypot(gx-PT.x,gy-PT.y);if(q>.12){const v=Math.min(q,(q>1?7.5:3.6)*dt);if(Math.abs(gx-PT.x)>.05)PT.l=gx<PT.x?1:0;PT.x+=(gx-PT.x)/q*v;PT.y+=(gy-PT.y)/q*v;PT.w+=dt*10}else PT.w=0;if(PT.f>0)PT.f-=dt;
 if(p.atk&&(PT.c-=dt)<=0){const e=mobs.filter(m=>m.hp>0&&m.ag&&!m.dummy&&Math.hypot(m.px-hx,m.py-hy)<5.2&&seeHero(m)).sort((a,b)=>Math.hypot(a.px-PT.x,a.py-PT.y)-Math.hypot(b.px-PT.x,b.py-PT.y))[0];if(!e){PT.c=.25;return}const[pw,iv,st,ch,ar]=p.atk,l=S.pets[S.pet].l;PT.c=iv;PT.f=.25;PT.l=e.px<PT.x?1:0;parts.push({orb:1,x:PT.x*T+8,y:PT.y*T+4,e,l:.2,m:.2,c:p.c});
  later(.2,()=>{const s=stats(),A=Math.max(s.atk,s.mag);for(const m of ar?[...mobs].filter(m=>m.hp>0&&!m.dummy&&Math.hypot(m.px-e.px,m.py-e.py)<=ar):[e]){if(m.hp<=0)continue;if(st&&!m.boss&&Math.random()<ch)m[st]=Math.max(m[st],st==='stun'?1:4);hurtMob(m,dmg(A,m.def,pw*(1+.06*(l-1))),'')}if(ar)parts.push({ring:1,big:ar*T,x:e.px*T+8,y:e.py*T+8,l:.25,m:.25,c:p.c})})}}
const petDraw=(ox,oy)=>{if(!PT||!curPet(S))return;const X=PT.x*T+8-ox,Y=PT.y*T+15-oy,h=(PT.w?Math.abs(Math.sin(PT.w))*3:Math.sin(time*3)*1)+(PT.f>0?Math.sin(PT.f/.25*3.14)*6:0);shadow(X,Y,8);cx.save();cx.translate(Math.round(X),Math.round(Y-h));if(!PT.l)cx.scale(-1,1);cx.drawImage(petSpr(PT.id),-8,-16);cx.restore()};
// 적이 쓰러질 때: 알, 펫 경험치, 재료 기록
function kill4(e){petGain(1+(e.boss?12:0)+Math.floor((MON[e.id].lv||1)/25));if(e.dummy||M.id==='dtrial'||M.id==='t3arena')return;if(Math.random()<(e.boss?.12:.006)*(1+stats().ex.loot))loot.push({x:e.px*T+8,y:e.py*T+8,vx:rnd(-20,20),vy:-60,z:0,t:0,i:'egg'})}

// ================= 무한의 탑 =================
NPCS.towerk={n:'탑지기 층층',look:{hair:'#5a4a7a',top:'#3f3a6a',robe:1,hat:'hood',hatc:'#2f2a4a',cape:'#8f5fe0'},talk:['탑은 끝이 없다네.']};
{const D=MAPDEF.city,f=D.make;D.make=function(M){f.call(this,M);M.rect(14,14,2,2,'p');M.npcs.push(['towerk',14,14,'down'])}}
MAPDEF.tower={w:25,h:23,fill:'#',seed:1801,p:{n:'무한의 탑',floor:'stone',wall:'wcave',bgm:'dungeon',cave:1,dark:.3,amb:'dust'},make(M){M.rect(3,3,19,17,'_');for(const x of[6,18])for(const y of[6,11,16])M.obj('pillar',x,y);M.exits=[];M.start=[12,17]}};
let TW=null;// {f 층, st 진행 중}
for(const i of['twA','twB','twZ'])MON[i]={n:'탑의 몬스터',of:'slime',col:'#8f8fd0',lv:1,elite:1,boss:i==='twZ'?1:0,hp:1,a:1,d:1,s:1,drop:[]};SEQ.twZ=[['out','in','out'],['in','out','cross']];
const twLv=f=>Math.round(4+1.5*f),TWC=['#8f6fd0','#5fa8c0','#c86f8f','#7fae6c','#d09a4c','#6f7fc0','#c05a4a','#5fb09a'];
function twSet(f){const r=rng(5000+f*97),L=twLv(f),base=Object.keys(MON).filter(i=>!MON[i].boss&&!MON[i].dummy&&!i.startsWith('tw')&&!MON[i].hz&&!/^d\d|^t(whelp|guard)|3$/.test(i)&&MON[i].lv<=L+14),bs=['chief','crystal','ember','mino','queen','dragon'],pick=l=>l[r()*l.length|0];for(const k in chars)if(k.startsWith('mtw'))delete chars[k];
 const mkm=(id,b,boss)=>{const o=MON[b];MON[id]={n:boss?`${f}층의 주인`:'탑의 '+o.n,of:b,col:pick(TWC),lv:boss?L+3:L,fixed:1,elite:1,boss:boss?1:0,big2:b==='mino'||b==='ember'?1:0,hp:boss?14+f*.22:3.2+Math.min(7,f*.08),a:boss?2.2+f*.02:1.5+Math.min(3,f*.032),d:1.2,s:Math.max(.7,o.s||1),far:boss?0:o.far,heavy:o.heavy,poison:o.poison,drain:o.drain,big:boss?['주인의 분노',1.8]:undefined,drop:boss?[['xpotion',1],['xether',1]]:[['hpotion',.05],['ether',.05]]}};
 mkm('twA',pick(base));mkm('twB',pick(base));mkm('twZ',bs[Math.floor(f/10-1)%bs.length]||'chief',1);const K=Object.keys(MOVES),n=Math.min(11,3+Math.floor(f/15)),s=len=>{const o=[];while(o.length<len){const k=K[r()*K.length|0];if(!o.slice(-2).includes(k))o.push(k)}return o};SEQ.twZ=[s(n),s(n+1)]}
const twText=()=>TW?`<em>무한의 탑 ${TW.f}층</em><span>${TW.f%10?'남은 적 '+(mobs.length+TW.left):'층의 주인 쓰러뜨리기'}</span><span>내 기록 ${S.tw||0}층</span>`:'';
function twWave(){const n=Math.min(TW.left,4+Math.floor(TW.f/25));for(let i=0;i<n;i++)for(let k=0;k<50;k++){const x=4+Math.random()*17|0,y=4+Math.random()*13|0;if(wall(x,y)||Math.hypot(x-S.x,y-S.y)<4||mobs.some(m=>m.x===x&&m.y===y))continue;const m=makeMob(Math.random()<.5?'twA':'twB',x,y,null);mobs.push(m);aggro(m,0);burst(x*T+8,y*T+8,14,'#b58be0');TW.left--;break}}
async function twFloor(f){$('#fade').classList.add('on');mode='warp';await sleep(200);twSet(f);enter('tower',12,17,'up');TW={f,left:f%10?Math.min(16,5+Math.floor(f/6)):0,st:1};$('#place').textContent=`무한의 탑 ${f}층`;if(f%10)twWave();else{const m=makeMob('twZ',12,8,null);mobs.push(m)}$('#fade').classList.remove('on');mode='map';hud()}
function twTick(){if(!TW?.st||mobs.length)return;if(TW.left>0)return twWave();TW.st=0;twClear()}
const MATLV=[['pelt',6],['charm',8],['bone',11],['core',13],['fang',17],['toxin',22],['frost',30],['relic',36],['gem',42],['soot',105]];
let twClear=()=>lock(async()=>{const f=TW.f,L=twLv(f),first=f>(S.tw||0),out=[];held=[];takeAll();await sleep(350);const t=stats(),boss=f%10===0;S.hp=Math.min(t.mhp,S.hp+Math.round(t.mhp*(boss?1:.2)));S.mp=Math.min(t.mmp,S.mp+Math.round(t.mmp*(boss?1:.35)));
 const g=Math.round(L*(boss?90:14)*(first?1:.4));S.gold+=g;out.push(g+'G');const ms=MATLV.filter(m=>m[1]<=L+3).slice(-2),mt=pickOf(ms.length?ms:[MATLV[0]])[0],mc=(first?3:1)+(boss?6:0);addItem(mt,mc);out.push(`${ITEMS[mt].n} ${mc}개`);
 if(first){S.tw=f;if(boss){addItem('egg',1);S.pt+=4;out.push('신비한 알','능력치 포인트 4')}try{const o=record();if(!(o.tw>=f)){o.tw=f;localStorage.setItem(REC,JSON.stringify(o))}}catch(e){}}sfx(boss?'lv':'chest');dirty=1;hud();
 const c=await say(null,`${f}층을 돌파했다!${first?' 새 기록!':''} 얻은 것: ${out.join(', ')}`,[`${f+1}층으로 올라간다${(f+1)%10?'':' (층의 주인이 기다린다)'}`,'탑에서 내려간다']);if(c===0)later0(()=>twFloor(f+1));else{TW=null;later0(()=>go('city',14,15,'down'))}})();
const later0=f=>setTimeout(f,30);
async function towerTalk(){const b=S.tw||0,L=[1];for(let f=10;f<=b;f+=10)L.push(f+1);await say('towerk',b?`자네는 ${b}층까지 올랐었지. 오늘은 더 높이 가 보겠나?`:'이 탑에는 끝이 없다네. 한 층마다 적을 모두 쓰러뜨리면 위로 올라가는 길이 열리지. 열 층마다 그 층의 주인이 기다린다네.');let f=0;
 await waitPanel(r=>panel('무한의 탑','',`<div class="it"><div><b>내 기록 ${b}층</b><br><small>모든 캐릭터 최고 기록 ${record().tw||0}층</small></div></div><small class="dim">10층마다 다시 시작할 수 있는 층이 열려요. 처음 깨는 층은 보상이 더 많고, 10층마다 신비한 알을 줘요. <span class="dn">탑에서 쓰러져도 모든 것이 초기화돼요.</span></small>`+L.slice(-6).reverse().map(x=>`<button data-a="${x}">${x}층부터 오르기</button>`).join(''),a=>{f=+a;closePanel()},r));if(f)later0(()=>twFloor(f))}

// ================= 도감 =================
const CDX='solbaram.codex';let CX=null;
const codex=()=>{if(!CX){try{CX=JSON.parse(localStorage.getItem(CDX))||{}}catch(e){CX={}}for(const k of['m','e','j','p'])CX[k]=CX[k]||{}}return CX};
function codexSync(){if(!S)return;const c=codex();let n=0;const put=(k,i)=>{if(!c[k][i]){c[k][i]=1;n++}};for(const i in S.kills)if(CDM().ids.has(i))put('m',i);for(const i in S.ess)if(ESS[i]&&S.ess[i])put('e',i);for(const i of S.path)put('j',i);for(const i in S.pets||{})put('p',i);if(n)try{localStorage.setItem(CDX,JSON.stringify(c))}catch(e){}}
let CDL=null;// 사냥터마다 나오는 몬스터 목록
const CDM=()=>{if(CDL)return CDL;const g=[],ids=new Set();for(const m of['field','forest','dcave','mine','sanctum','garden','swamp','maze','snow','desert',...HGR.map((_,i)=>HID(i)),'throne',...DUN.map(d=>d[0])]){const q=getMap(m),l=[...new Set([...q.zones.flatMap(z=>z.t),...q.bosses.map(b=>b.id)])].filter(i=>!ids.has(i));l.forEach(i=>ids.add(i));if(l.length)g.push([m,l])}return CDL={g,ids}};
let cdTab='m';
function codexBody(){codexSync();const c=codex(),D=CDM(),J=Object.keys(JOBS),E=Object.keys(ESS).filter(i=>D.ids.has(i)),P=Object.keys(PETS),N={m:[D.ids.size,[...D.ids].filter(i=>c.m[i]).length],e:[E.length,E.filter(i=>c.e[i]).length],j:[J.length,J.filter(i=>c.j[i]).length],p:[P.length,P.filter(i=>c.p[i]).length]},all=Object.values(N).reduce((a,x)=>[a[0]+x[0],a[1]+x[1]],[0,0]),cell=(cv,t,on)=>`<div class="cd${on?'':' no'}">${on?cv:'<b>?</b>'}<small>${on?t:'???'}</small></div>`;
 let h=`<div class="it"><div><b>모은 기록 ${all[1]} / ${all[0]}</b> <span class="gd">${Math.floor(100*all[1]/all[0])}%</span>${bar('xp',all[1],all[0])}<small>도감은 쓰러져도 사라지지 않아요.</small></div></div><div class="tabs">${[['m','몬스터'],['e','정수'],['j','직업'],['p','펫']].map(([k,n])=>`<button data-a="cd:${k}" class="${k===cdTab?'on':''}">${n} ${N[k][1]}/${N[k][0]}</button>`).join('')}</div>`;
 if(cdTab==='m')h+=D.g.map(([m,l])=>{const any=l.some(i=>c.m[i]);return`<h3>${any?MAPDEF[m].p.n:'???'} <small>${l.filter(i=>c.m[i]).length}/${l.length}</small></h3><div class="cg">${l.map(i=>cell(`<canvas data-m="${i}"></canvas>`,MON[i].n+(MON[i].boss?' <span class="gd">보스</span>':''),c.m[i])).join('')}</div>`}).join('');
 if(cdTab==='e')h+=`<div class="cg">${E.map(i=>cell(`<canvas class="ic" data-e="${ESS[i].c}"></canvas>`,MON[i].n+'<br>'+essText(ESS[i].f),c.e[i])).join('')}</div>`;
 if(cdTab==='j')h+=[['1차까지',j=>!JOBS[j].t3&&!JOBS[j].hid&&(j==='novice'||JOBS[j].from==='novice')],['2차',j=>!JOBS[j].t3&&!JOBS[j].hid&&j!=='novice'&&JOBS[j].from!=='novice'],['히든',j=>!JOBS[j].t3&&JOBS[j].hid],['3차',j=>JOBS[j].t3]].map(([n,f])=>`<h3>${n}</h3><div class="cg">${J.filter(f).map(j=>cell(`<canvas data-j="${j}"></canvas>`,JOBS[j].n,c.j[j])).join('')}</div>`).join('');
 if(cdTab==='p')h+=`<div class="cg">${P.map(i=>cell(`<canvas class="ic" data-p="${i}"></canvas>`,PETS[i].n+'<br>'+PETS[i].d,c.p[i])).join('')}</div>`;return h}
