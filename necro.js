// 네크로맨서(옛 심연의 군주)와 그림자 군주. 쓰러뜨린 적의 혼을 흡수해 두었다가, 그 몬스터 모습의 혼으로 꺼내 같이 싸운다. 저장이 깨지지 않게 안쪽 이름(abyss, doomking)은 그대로 쓴다
const mixIn=(a,b)=>Object.defineProperties(a,Object.getOwnPropertyDescriptors(b));
// 품는 혼과 꺼내는 혼은 레벨이 오를수록 늘어난다. 혼 해방의 숙련도가 1 오를 때마다 소환 +1, 저장 +2
const heroLv=()=>typeof S==='undefined'||!S?10:S.lv,legUp=()=>typeof S==='undefined'||!S?0:skl('legion')-1,soulCap=(j,l)=>15+Math.floor(l/2)+(j==='doomking'?20:0)+legUp()*2,outCap=(j,l)=>Math.min(60,5+Math.floor(l/6)+(j==='doomking'?8:0)+legUp());
const soulPs=j=>`적을 쓰러뜨리면 파란 혼이 떨어지고, 다가가면 먹는다. 레벨과 혼 해방의 숙련도가 오를수록 많이 품고 많이 꺼낸다 (지금 저장 ${soulCap(j,heroLv())}, 소환 ${outCap(j,heroLv())}). 품은 혼 하나마다 공격력과 마법력 +2% (최대 +40%)`;
BASIC.soul={id:'b_soul',n:'혼불',t:'best',p:.9,mp:0,fx:'dark',rng:4};
mixIn(JOBS.abyss,{n:'네크로맨서',look:{top:'#26302c',robe:1,hat:'hood',hatc:'#1a2420',cape:'#5fb07a',belt:'#e6e0d0'},d:'쓰러뜨린 적의 혼을 먹고, 그 혼을 불러내 싸운다.',get ps(){return soulPs('abyss')}});
mixIn(JOBS.doomking,{n:'그림자 군주',look:{top:'#120e1c',robe:1,hat:'crown',hatc:'#8a6fe0',cape:'#3a2a70',belt:'#6fb8ff'},d:'그가 삼킨 혼은 모두 그의 그림자가 된다.',get ps(){return '그림자가 1.25배 강함. 그림자는 쓰러져도 마나를 써서 계속 되살아난다 (최대 MP의 4%, 던전 몬스터 6%, 보스 10%). 한 싸움에서 거듭 되살아날수록 25%씩 더 든다. 마나가 모자라면 영영 사라진다. 레벨 80, 그림자 해방 숙련도 20이 되면 검은 심장을 얻는다. '+soulPs('doomking')}});
{const k=id=>SKILLS.find(k=>k.id===id),set=(id,o)=>{const q=k(id);for(const x of['p','all','st','vs','chain','drain'])if(!(x in o))delete q[x];mixIn(q,o)};
set('soul',{n:'영혼 흡수',t:'buff',sp:'recall',b:{rc:2},mp:3,free:1,cd:4,d:'불러낸 혼을 모두 다시 흡수한다. 다친 혼도 다음에 부르면 멀쩡하다. 주위에 떨어진 파란 혼도 끌어오고, 흡수한 혼 하나마다 HP를 1% 회복한다 (최대 30%)'});
set('legion',{n:'혼 해방',t:'buff',lv:10,sp:'raise',b:{rs:3},mp:7,cd:3,get d(){return `먹은 혼을 한 번에 ${outMax()}개까지 불러낸다. 불러낸 혼은 쓰러질 때까지 곁에서 싸운다. 가득 나와 있을 때 쓰면 약한 혼이 더 강한 혼과 교대한다. 숙련도가 1 오를 때마다 하나씩 더 나온다 (최대 60). 살아 있을 때의 특성(원거리, 근거리, 독, 흡혈)도 그대로 쓴다. 강한 적의 혼일수록 강하다. 혼이 준 대미지로 숙련도가 오른다`}});
set('end',{n:'혼 폭발',t:'best',sp:'blast',p:2.5,all:1,st:['poison',.5],cd:10,d:'불러낸 혼을 모두 터뜨린다. 터진 혼은 영영 사라진다. 혼이 많고 강할수록 크게 터지고, 자주 중독시킨다'});
set('doomk0',{n:'망령 사슬',t:'best',p:3.1,chain:6,d:'망령이 최대 6번 옮겨 붙는다'});
set('doomk1',{n:'명계의 문',t:'best',p:3.2,all:1,st:['poison',.7],raise:2,d:'적 전체. 자주 중독. 품은 혼 둘이 함께 뛰쳐나온다'});
set('doomk2',{n:'혼의 행진',t:'best',p:4.2,all:1,rad:1.4,bone:.04,d:'넓은 범위. 품은 혼 하나마다 위력 4% 증가 (최대 1.8배)'})}
Object.assign(SA,{legion:['soul','#8fc8ff','#1f3a6a','rise'],b_soul:['flame','#6fb8ff','#1f3a6a','thrust'],soul:['hand','#b58be0','#1f1a30','rise'],end:['burstx','#6fb8ff','#3a2440','fall'],doomk1:['gate','#7fe08a','#0f1a14','pop'],doomk2:['skull','#7fe08a','#2a1a3a','fall']});
// 그림자 군주가 되면 모든 기술 이름이 그림자로 바뀐다
const LORD=()=>typeof S!=='undefined'&&S?.job==='doomking',soulW=()=>LORD()?'그림자':'혼';
for(const[id,b]of Object.entries({soul:'그림자 흡수',legion:'그림자 해방',end:'그림자 폭발'})){const q=SKILLS.find(k=>k.id===id),a=q.n;Object.defineProperty(q,'n',{get:()=>LORD()?b:a,enumerable:true,configurable:true})}
for(const[id,b]of Object.entries({doomk0:'그림자 사슬',doomk1:'그림자 문',doomk2:'그림자 행진'}))SKILLS.find(k=>k.id===id).n=b;
Object.defineProperty(BASIC.soul,'n',{get:()=>LORD()?'그림자 불꽃':'혼불',enumerable:true});
SKILLS.find(k=>k.id==='doomk0').d='그림자가 최대 6번 옮겨 붙는다';
// ---------- 혼 ----------
// S.souls: 흡수해 둔 혼(몬스터 이름표). minions: 밖으로 나와 싸우는 혼
let minions=[];const BONE=()=>S.job==='abyss'||S.job==='doomking',soulMax=()=>soulCap(S.job,S.lv),outMax=()=>outCap(S?.job,heroLv()),soulN=()=>BONE()?(S.souls||[]).length:0;
const soulSpr=id=>(()=>{const c=LORD()?'sh':'so';return chars[c+id]||(chars[c+id]=recolor(monSprite(id),LORD()?'#4a3f9a':'#9fd0ff',1))})(),soulId=id=>id.startsWith('tw')?MON[id].of:id;
// 검은 심장: 그림자 군주가 충분히 강해지면 가슴에서 뛰기 시작한다. 끼면 최대 MP가 10000. 재생 비용과 전투 중 회복은 원래 MP(mmp0)를 기준으로 한다
addEq('blackheart',{n:'검은 심장',slot:'c',str:60,int:60,vit:60,price:0,f:{amp:.1},d:'최대 MP 10000. 그림자들이 이 고동에 맞춰 걷는다'});
const HEART={lv:80,sk:20};
let heartT=0;function heartTick(dt){if(!LORD()||S.flags.heart||(heartT-=dt)>0)return;heartT=1;if(combat>0||S.lv<HEART.lv||skl('legion')<HEART.sk||mode!=='map'||ui.length)return;S.flags.heart=1;addGear('blackheart');shake=.8;sfx('lv');for(const c of['#120e1c','#4a3f9a','#8a6fe0'])burst(hpx+8,hpy,60,c);parts.push({ring:1,big:120,x:hpx+8,y:hpy+8,l:.9,m:.9,c:'#8a6fe0'});save();lock(async()=>{await say(null,'쿵… 쿵… 가슴 속에서 무언가 뛰기 시작했다. 네 심장이 아니다.');await say(null,'모든 그림자가 한꺼번에 무릎을 꿇는다. 손안에 검은 심장이 놓여 있다.');toast('검은 심장을 얻었다! 장비 탭에서 끼면 최대 MP가 10000이 된다')})()}
const soulPas=(r,s)=>{if(s.eq?.c==='blackheart'&&r.mmp<1e4){r.mmp0=r.mmp;r.mmp=1e4}if(s.job!=='abyss'&&s.job!=='doomking')return;const m=1+.02*Math.min(20,(s.souls||[]).length);r.atk=Math.round(r.atk*m);r.mag=Math.round(r.mag*m)};
// 적의 몸에서 혼이 빠져나와 빨려 들어온다
function sip(id,x,y,back){const L=S.souls=S.souls||[];for(let i=0;i<7;i++)parts.push({orb:1,x:x*T+8+rnd(-7,7),y:y*T+rnd(-6,8),e:{get px(){return hpx/T},get py(){return hpy/T}},l:.3+i*.05,m:.3+i*.05,c:i%2?'#6fb8ff':'#dcefff'});L.push(soulId(id));dirty=1;/* 가득 찼을 때 새로 먹으면 가장 약한 혼 하나가 빠진다. 되돌아온 혼(back)은 자리가 없어도 품는다 */if(!back&&L.length>soulMax()){let w=0;for(let i=1;i<L.length;i++)if(soulLv(L[i])<soulLv(L[w]))w=i;L.splice(w,1)}}
// 강한 순서: 보스, 던전 몬스터, 레벨. 레벨이 높은 몬스터의 혼일수록 공격과 체력도 세다
const soulLv=id=>(MON[id]?.lv||1)+(MON[id]?.boss?200:MON[id]?.elite?60:0),soulGrow=id=>.9+Math.min(120,MON[id]?.lv||1)/200;
// 쓰러진 자리에 파란 혼이 떠 있다. 다가가야 먹는다
function dropSoul(id,x,y){if(loot.filter(o=>o.so).length>40)return;loot.push({so:soulId(id),x:x*T+8,y:y*T+8,vx:0,vy:0,z:0,t:0})}
function soulStep(o,dt){o.t+=dt;if(o.t>40){loot.splice(loot.indexOf(o),1);return}if(o.t<.5)return;const dx=hpx+8-o.x,dy=hpy+8-o.y,d=Math.hypot(dx,dy);if(d<11){loot.splice(loot.indexOf(o),1);take(o)}else if(d<26||o.pull){const v=o.pull?210:110;o.x+=dx/d*Math.min(d,v*dt);o.y+=dy/d*Math.min(d,v*dt)}}
// 이미 가득 나와 있는데 더 센 혼을 먹으면, 나와 있는 가장 약한 혼과 그 자리에서 바뀐다
function takeOver(id){if(!minions.length||minions.length<outMax())return false;const w=minions.reduce((a,b)=>soulLv(b.id)<soulLv(a.id)?b:a);if(soulLv(id)<=soulLv(w.id))return false;const old=w.id,X=w.x,Y=w.y;minions.splice(minions.indexOf(w),1);const m=putSoul(id,w.t,w.k);m.x=X;m.y=Y;burst(X*T+8,Y*T+6,26,LORD()?'#8a6fe0':'#6fb8ff');sip(old,X,Y);if(time-tkT>1.5){tkT=time;toast(`더 센 ${LORD()?'그림자로':'혼으로'} 바뀌었다: ${MON[old].n} → ${MON[id].n}`)}return true}
let tkT=-9;
function eatSoul(o){const full=soulN()>=soulMax();if(takeOver(o.so)){sfx('ok');dirty=1;return}sip(o.so,(o.x-8)/T,(o.y-8)/T);sfx('ok');float(hpx+8,hpy-16,full?'혼이 가득':`${MON[o.so].n}의 혼`,'h')}
function soulDraw(o,ox,oy){if(o.t>34&&(o.t*6|0)%2)return;const g=Math.min(1,o.t/.5),X=Math.round(o.x-ox),Y=Math.round(o.y-oy-7*g+Math.sin(time*3+o.x)*2),big=MON[o.so]?.boss?1.5:1,R=15*big,z=cx.createRadialGradient(X,Y,1,X,Y,R);z.addColorStop(0,'#6fb8ff');z.addColorStop(1,'#3a7bff00');cx.globalAlpha=.75*g;cx.fillStyle=z;cx.fillRect(X-R,Y-R,R*2,R*2);cx.globalAlpha=g;
 const p=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(Math.round(X+x*big),Math.round(Y+y*big),Math.ceil(w*big),Math.ceil(h*big))},f=(time*7+o.x|0)%2;p(-4,-3,8,7,'#17305f');p(-3,-5,6,10,'#17305f');p(f?-1:0,-9,2,4,'#17305f');p(-3,-2,6,5,'#4a9bff');p(-2,-4,4,8,'#4a9bff');p(f?0:-1,-7,1,3,'#8ccaff');p(-1,-2,3,4,'#c9e8ff');p(-2,-1,1,2,'#17305f');p(1,-1,1,2,'#17305f');cx.globalAlpha=1}
// 불러낸 혼은 시간이 아니라 체력이 다하면 사라진다. t는 체력 배수(진화), k는 위력 배수(진화)
const soulHp=m=>Math.round(stats().mhp*1.3*soulGrow(m.id)*(m.t||1)*(MON[m.id].boss?2.2:MON[m.id].elite?1.4:1));
function putSoul(id,t,k,q=1){let X=hpx/T,Y=hpy/T;for(let i=0;i<12;i++){const a=hpx/T+rnd(-1.6,1.6),b=hpy/T+rnd(-1.6,1.6);if(!wall(Math.round(a),Math.round(b))){X=a;Y=b;break}}const m={id,k,t,q,x:X,y:Y,c:rnd(.2,.6),f:0,l:1,w:0,o:Math.random()*6.3,up:.4,iv:0,sh:0};minions.push(m);burst(X*T+8,Y*T+8,16,'#6fb8ff');return m}
function raise(n,t=1,k=1,swap){const L=S.souls=(S.souls||[]).filter(i=>MON[i]);L.sort((a,b)=>soulLv(a)-soulLv(b));let k0=0;const free=Math.min(n,outMax()-minions.length);for(let i=0;i<free&&L.length;i++){putSoul(L.pop(),t,k);k0++}
 // 자리가 없으면 품고 있는 더 강한 혼이 약한 혼과 교대한다
 if(swap)for(let i=0;i<n&&L.length;i++){const w=[...minions].sort((a,b)=>soulLv(a.id)-soulLv(b.id))[0];if(!w||soulLv(L[L.length-1])<=soulLv(w.id))break;minions.splice(minions.indexOf(w),1);putSoul(L.pop(),t,k);L.push(w.id);L.sort((a,b)=>soulLv(a)-soulLv(b));k0++}
 if(swap)for(const m of minions){m.t=Math.max(m.t,t);m.k=k}
 dirty=1;return k0}
// q는 남은 체력 비율
// 그림자 군주의 그림자는 마나가 남아 있는 한 다시 일어선다
const reCost=m=>Math.max(1,Math.round((stats().mmp0||stats().mmp)*(MON[m.id].boss?.1:MON[m.id].elite?.06:.04)*(1+.25*(m.rv||0))));
function reform(m){if(!LORD())return false;const c=reCost(m);if(S.mp<c){toastOnce('마나가 모자라 그림자가 사라졌다');return false}S.mp-=c;m.rv=(m.rv||0)+1;m.q=1;m.dn=1.6;m.f=0;burst(m.x*T+8,m.y*T+8,18,'#8a6fe0');float(m.x*T+8,m.y*T-4,'마나 -'+c,'n');dirty=1;return true}
function hurtSoul(m,e,p,fr){if(m.pal)return hurtPal(m,e,p,fr);if(m.iv>0||m.up>0||m.dn>0||!minions.includes(m))return;const h=soulHp(m),d=fr?h*fr:Math.min(h*.24,dmg(e.atk,stats().def,p));m.iv=.35;m.q-=d/h;m.sh=.12;float(m.x*T+8,m.y*T-10,Math.round(d),'n');if(m.q<=0&&reform(m))return;if(m.q<=0){minions.splice(minions.indexOf(m),1);burst(m.x*T+8,m.y*T+6,22,'#6fb8ff');parts.push({ring:1,big:12,x:m.x*T+8,y:m.y*T+8,l:.3,m:.3,c:'#6fb8ff'});dirty=1}}
function soulAoe(a){for(const m of[...allies()]){const X=m.x,Y=m.y;if(a.rect?X>a.rect[0]-.4&&X<a.rect[0]+a.rect[2]-.6&&Y>a.rect[1]-.4&&Y<a.rect[1]+a.rect[3]-.6:Math.hypot(X-a.x,Y-a.y)<=a.r)hurtSoul(m,a.e,a.p)}}
function soulShot(s){const m=allies().find(m=>!(m.dn>0)&&Math.hypot(s.x-m.x*T-8,s.y-m.y*T-4)<8);if(!m)return false;hurtSoul(m,s.e,1);burst(s.x,s.y,8,s.c);return true}
// 적은 곁에 있는 혼을 먼저 노린다. 열에 하나는 혼을 무시하고 나를 노린다
// 보스의 m.tm은 패턴 시계라서 혼 표적은 m.gt에 따로 둔다
function foeTarget(m,dt){const al=allies();if(m.wind>0){if(!m.wtm)return null;if(al.includes(m.wtm)&&!(m.wtm.dn>0))return m.wtm;m.wind=0;m.wtm=null;m.cd=.4}if(!al.length){m.tgT=0;return m.gt=null}
 if((m.tgT=(m.tgT??0)-dt)<=0||(m.gt&&(!al.includes(m.gt)||m.gt.dn>0))){m.tgT=rnd(1.5,3);const D=q=>Math.hypot(q.x-m.px,q.y-m.py)-(q.pal&&CMP[q.pal].kind==='tank'?2.5:0);m.gt=Math.random()<(minions.length?.1:.45)?null:al.filter(q=>!(q.dn>0)&&D(q)<7).sort((a,b)=>D(a)-D(b))[0]||null}return m.gt}
// 보스의 패턴은 위험한 칸에 서 있는 혼도 쓸어버린다
function soulZone(b,k,dd){if(k.act)return;for(const m of[...allies()]){/* 나와 바짝 붙어 있는 동료는 나와 같은 자리로 친다 */const c=m.pal&&Math.hypot(m.x-hpx/T,m.y-hpy/T)<1;if(!k.hit((c?hpx/T:m.x)-b.px,(c?hpy/T:m.y)-b.py))continue;if(dd&&!b.show){if(m.pal)killPal(m);else{m.iv=0;hurtSoul(m,b,1,9)}}else hurtSoul(m,b,1,m.pal?b.show?.25:.5:.3)}}
function soulFight(m,e,D,still,dt){const d=Math.hypot(e.x-m.px,e.y-m.py)-reachOf(m);
 if(m.wind>0){m.wind-=dt;if(m.wind<=0){m.wtm=null;m.cd=clamp(1.75-D.s*.35,.9,1.7);m.hitT=D.heavy?.38:.2;if(D.heavy);else if(D.far){const a=Math.atan2(e.y-m.py,e.x-m.px);shots.push({x:m.px*T+8,y:m.py*T+4,vx:Math.cos(a)*82,vy:Math.sin(a)*82,l:1.6,e:m,c:D.far})}else if(d<=2.1)hurtSoul(e,m,1)}return}
 if(d<=(D.far?5:1.7)){if(e.x!==m.px)m.dir=e.x>m.px?'right':'left';if(m.cd<=0){m.wtm=e;m.wind=D.heavy?.75:.45;m.aa=Math.atan2(e.y-m.py,e.x-m.px);if(D.heavy)aoe.push({x:m.px+Math.cos(m.aa)*.5,y:m.py+Math.sin(m.aa)*.5,r:m.boss?2:1.35,t:0,d:.75,p:1.15,e:m,melee:1})}return}
 if(still)stepTo(m,Math.round(e.x),Math.round(e.y))}
// 불러낸 혼은 저장이 가득 차 있어도 모두 다시 품는다
function recall(k){const L=S.souls=S.souls||[],near=loot.filter(o=>o.so&&Math.hypot(o.x-hpx-8,o.y-hpy-8)<8*T*(k.dur||1));let n=0;for(const m of[...minions].sort((a,b)=>soulLv(b.id)-soulLv(a.id))){minions.splice(minions.indexOf(m),1);sip(m.id,m.x,m.y,1);n++}for(const o of near)o.pull=1;if(!n&&!near.length)return 0;
 if(n){const t=stats(),v=Math.round(t.mhp*Math.min(.3,.01*n*(k.b.rc-1)));if(v&&S.hp<t.mhp){S.hp=Math.min(t.mhp,S.hp+v);float(hpx+8,hpy-4,'+'+v,'h')}train(SKILLS.find(q=>q.id==='soul'),needOf(k)/12)}
 parts.push({ring:1,big:40,x:hpx+8,y:hpy+8,l:.4,m:.4,c:'#6fb8ff'});dirty=1;return 1}
// 불러낸 혼을 모두 터뜨려 잃는다
function blast(k){if(!minions.length)return 0;const L=minions,st=stats(),c=Math.min(1,Math.sqrt(3/L.length)),R=2.3*(k.rad||1);minions=[];shake=.35;sfx('slam');
 L.forEach((m,i)=>later(i*.035,()=>{if(mode!=='map')return;const X=m.x,Y=m.y;burst(X*T+8,Y*T+4,20,LORD()?'#8a6fe0':'#6fb8ff');parts.push({ring:1,big:R*T,x:X*T+8,y:Y*T+8,l:.35,m:.35,c:LORD()?'#8a6fe0':'#6fb8ff'});if(i%3===0)sfx('hit');
  const w=k.p*c*(m.k||1)*(LORD()?1.25:1)*(MON[m.id].boss?2.5:MON[m.id].elite?1.4:1),go=p=>{if(mobs.some(q=>q.hp>0&&Math.hypot(q.px-X,q.py-Y)<=R))hitWith({...k,sp:0,cl:1,echo:0,p,...(k.drain?{drain:k.drain/L.length}:{})},{px:X,py:Y,hp:1,x:Math.round(X),y:Math.round(Y)},st)};go(w);if(k.echo)later(.3,()=>go(w*.6))}));dirty=1;return 1}
const packSouls=()=>minions.map(m=>[m.id,+m.q.toFixed(2),m.t,+m.k.toFixed(2)]);
function unpackSouls(s){minions=(s.job==='abyss'||s.job==='doomking')&&Array.isArray(s.out)?s.out.filter(o=>MON[o[0]]&&o[1]>0).slice(0,60).map(o=>({id:o[0],q:o[1],t:o[2]||1,k:o[3]||1,x:s.x,y:s.y,c:rnd(.2,.8),f:0,l:1,w:0,o:Math.random()*6.3,up:0,iv:0,sh:0})):[]}
const moveSouls=(x,y)=>{if(!BONE())minions=[];for(const m of minions){m.x=x;m.y=y;m.stuck=0;m.iv=1}};
const kill5=e=>{if(BONE()&&!e.dummy)dropSoul(e.id,e.px,e.py)};
// 강한 적의 혼일수록 강하다: 보스의 혼은 2.5배, 던전 몬스터의 혼은 1.4배
// 여럿이 나오는 만큼 하나하나는 조금씩 약해진다
const bonePow=m=>1.15*soulGrow(m.id)*(m.k||1)*Math.min(1,(3/outMax())**.75)*skPow(skl('legion'))*(S.job==='doomking'?1.25:1)*(MON[m.id].boss?2.5:MON[m.id].elite?1.4:1);
let capLv=null;
function boneTick(dt){heartTick(dt);if(BONE()){const b=soulMax(),d=outMax(),q=capLv;if(q&&q[0]===S.job&&q[3]===S&&(b>q[1]||d>q[2]))toast([d>q[2]?`불러내는 ${soulW()} ${q[2]} → ${d}`:'',b>q[1]?`품는 ${soulW()} ${q[1]} → ${b}`:''].filter(Boolean).join(', '));if(!q||q[0]!==S.job||q[1]!==b||q[2]!==d||q[3]!==S)capLv=[S.job,b,d,S]}else capLv=null;if(!minions.length)return;if(!BONE()){minions=[];return}const hx=hpx/T,hy=hpy/T,go=(m,X,Y,v)=>{const q=Math.hypot(X-m.x,Y-m.y);if(q<.05)return;const sx=(X-m.x)/q*Math.min(q,v*dt),sy=(Y-m.y)/q*Math.min(q,v*dt),ok=(a,b)=>!wall(Math.round(a),Math.round(b));if(Math.abs(sx)>.002)m.l=sx<0?1:0;m.w+=dt*9;let mv=0;if(ok(m.x+sx,m.y)){m.x+=sx;mv+=Math.abs(sx)}if(ok(m.x,m.y+sy)){m.y+=sy;mv+=Math.abs(sy)}m.stuck=mv<v*dt*.2?(m.stuck||0)+dt:0};
 for(const m of[...minions]){if(m.iv>0)m.iv-=dt;if(m.sh>0)m.sh-=dt;if(combat<=0)m.rv=0;if(combat<=0&&m.q<1)m.q=Math.min(1,m.q+dt*.04);if(m.up>0){m.up-=dt;continue}if(m.dn>0){m.dn-=dt;if(m.dn<=0){m.iv=.8;m.up=.4;burst(m.x*T+8,m.y*T+6,20,'#8a6fe0');parts.push({ring:1,big:14,x:m.x*T+8,y:m.y*T+10,l:.3,m:.3,c:'#8a6fe0'})}continue}if(m.f>0)m.f-=dt;
  if(Math.hypot(m.x-hx,m.y-hy)>8||m.stuck>.9){m.x=hx;m.y=hy;m.stuck=0}
  // 살아 있을 때의 특성을 그대로 쓴다: 원거리, 묵직한 범위 공격, 독, 흡혈, 빠르기
  const D=MON[m.id],far=!!D.far,V=3.6+Math.min(2.2,D.s*1.1),e=mobs.filter(q=>q.hp>0&&!q.dummy&&(q.ag||pd(q)<4)&&pd(q)<7).sort((a,b)=>Math.hypot(a.px-m.x,a.py-m.y)-Math.hypot(b.px-m.x,b.py-m.y))[0];m.c-=dt;
  if(!e){m.o+=dt*.4;const R=1.5+Math.min(1.6,minions.length*.06);go(m,hx+Math.cos(m.o)*R,hy+Math.sin(m.o)*R*.75,V);continue}
  // 가까이서 싸우는 혼은 적을 빙 둘러싸고, 멀리서 싸우는 혼은 바깥에 선다
  const d=Math.hypot(e.px-m.x,e.py-m.y)-reachOf(e),G=minions.filter(o=>!!MON[o.id].far===far),si=G.indexOf(m),[ring,at,rn]=slotOf(si,G.length),sa=at*6.283/rn+.4+ring*.4,sr=(far?3.6+ring*.6:1.45+ring*1.05)+reachOf(e)*.7,tx=e.px+Math.cos(sa)*sr,ty=e.py+Math.sin(sa)*sr*.85;
  if(Math.hypot(tx-m.x,ty-m.y)>.25)go(m,tx,ty,d>2?V+.8:3);
  if(d<=(far?6:2.1+ring*1.05)&&m.c<=0){m.c=D.heavy?1.8:1.1;m.f=.25;m.l=e.px<m.x?1:0;const fl=far?.1+d*.05:.12;if(far)parts.push({orb:1,x:m.x*T+8,y:m.y*T+2,e,l:fl,m:fl,c:D.far});
   later(fl,()=>{if(mode!=='map')return;const s=stats(),leg=SKILLS.find(k=>k.id==='legion'),strike=(q,p)=>{if(q.hp<=0)return;if(!q.gt&&!(q.wind>0)&&Math.random()<.5){q.gt=m;q.tgT=2}const h0=q.hp;hurtMob(q,dmg(Math.max(s.atk,s.mag),q.def,bonePow(m)*p),'');const got=h0-Math.max(0,q.hp);train(leg,got*.5);if(D.poison&&q.hp>0&&Math.random()<Math.max(.2,D.poison)*(q.boss?.5:1)){if(!(q.poison>0))float(q.px*T+8,q.py*T-22,'중독','n');q.poison=Math.max(q.poison||0,4)}if(D.drain&&got>0)m.q=Math.min(1,m.q+.12)};
    if(D.heavy){const X=e.px,Y=e.py;parts.push({ring:1,big:1.5*T,x:X*T+8,y:Y*T+10,l:.25,m:.25,c:LORD()?'#8a6fe0':'#6fb8ff'});for(const q of mobs.filter(q=>q.hp>0&&!q.dummy&&(q===e||q.ag)&&Math.hypot(q.px-X,q.py-Y)-reachOf(q)<=1.5))strike(q,q===e?1.6:.9)}else strike(e,1)})}}}
// 바깥 고리일수록 자리가 많다: 8, 14, 20, 26
const slotOf=(i,n)=>{let k=0,c=8;while(i>=c){i-=c;n-=c;k++;c+=6}return[k,i,Math.max(1,Math.min(c,n))]};
const boneDraw=(m,ox,oy)=>{const X=m.x*T+8-ox,Y=m.y*T+15-oy,s=soulSpr(m.id),k=1,h=3+Math.sin(time*4+m.o)*2+(m.f>0?Math.sin(m.f/.25*3.14)*5:0);if(X<-40||X>VW+40||Y<-10||Y>VH+50)return;if(m.dn>0){const w=9+Math.sin(time*6+m.o)*1.5,u=1-m.dn/1.6;cx.save();cx.fillStyle='#120e1c';cx.globalAlpha=.8;cx.beginPath();cx.ellipse(X,Y,w,3.5,0,0,6.3);cx.fill();cx.fillStyle='#4a3f9a';for(let i=0;i<5;i++){const h=(2+6*u)*(1+Math.sin(time*9+i*2+m.o)*.5);cx.fillRect(Math.round(X-7+i*3),Math.round(Y-h),2,Math.ceil(h))}cx.restore();return}const a=(m.sh>0?1:minions.length>18?.55:minions.length>4?.7:.85)*(m.up>0?1-m.up/.4:1)*(Math.hypot(m.x-hpx/T,m.y-.5-hpy/T)<1.4?.6:1);shadow(X,Y,8);cx.save();cx.globalAlpha=a;cx.translate(Math.round(X+(m.f>0?(m.l?-4:4):0)),Math.round(Y-h));if(!m.l)cx.scale(-1,1);const w=Math.round(s.width*k),H=Math.round(s.height*k);cx.drawImage(s,-w/2|0,-H,w,H);cx.restore();if(m.q<.995){const Z=Math.round(X)-7,V=Math.round(Y-H-h)-4;cx.fillStyle='#17305f';cx.fillRect(Z,V,14,3);cx.fillStyle=m.q<.35?'#ff7d66':'#8ccaff';cx.fillRect(Z+1,V+1,Math.max(1,Math.round(12*m.q)),1)}};
// 품고 있는 혼은 작은 불빛으로 주위를 돈다
function soulOrbs(ox,oy){const n=Math.min(16,soulN());for(let i=0;i<n;i++){const a=time*1.6+i*6.283/n,x=Math.round(hpx+8+Math.cos(a)*15-ox),y=Math.round(hpy+2+Math.sin(a)*6-oy);cx.fillStyle='#17305f';cx.fillRect(x-2,y-2,4,4);cx.fillStyle=i%2?'#6fb8ff':'#dcefff';cx.fillRect(x-1,y-1,2,2)}}
