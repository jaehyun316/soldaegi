// 실시간 필드 전투. 모든 시간은 초 단위, 메뉴나 대화가 열리면 멈춘다.
const HPK=2.4,BOSSK=9;// 몬스터 체력 배율: 어렵게 하려면 올린다
// 보스는 쓰러진 뒤 5분(플레이 시간)이 지나면 다시 나타난다
const BOSS_BACK=300,bossUp=id=>!S.bosses[id]||S.t-(S.bossT[id]??-1e9)>=BOSS_BACK;
let shots=[],aoe=[],loot=[],timers=[],cds={},gcd=0,buff=null,hpo=0,inv=0,dash=null,dashCd=0,sw=null,tgt=null,heldAtk=false,combat=0,shake=0,heroFl=0,bossTalk=false;
const later=(t,f)=>timers.push({t,f});
// 기본 공격 사이의 간격(초). 기술은 이 간격을 기다리지 않는다
const RATE={none:.7,stick:.8,sword:.85,staff:1.05,dagger:.62,bow:1,glove:.68,spear:.92};
const RNG={staff:6.2,bow:6.8};
const pd=(m,x=hpx/T,y=hpy/T)=>Math.hypot(m.px-x,m.py-y);
const reachOf=m=>m.boss?.9:0;

// ---------- 숙련도 10 진화 ----------
const EVN={slash:['회오리','일섬'],punch:['충격파','파쇄'],arrow:['폭렬','일점'],fire:['폭발','푸른'],ice:['휘몰아치는','만년'],holy:['퍼지는','찬란한'],dark:['번지는','칠흑의'],heal:['샘솟는','기적의'],bolt:['끝없는','내리꽂는'],buff:['끝없는','극한의']};
function evoOpt(k,i){const n=EVN[k.t==='buff'?'buff':k.fx][i]+' '+k.n,o={...k,n,evo:i+1};let d;
 if(k.t==='buff'){if(i)o.b=Object.fromEntries(Object.entries(k.b).map(([a,v])=>[a,v>1?a==='eva'?v+15:1+(v-1)*1.5:v])),d='효과 1.5배';else o.dur=2,d='지속 시간 2배'}
 else if(k.t==='heal'){if(i)o.p*=1.5,d='회복량 1.5배';else o.mp=Math.round(k.mp/2),o.cdk=.5,d='MP와 대기 시간 절반'}
 else if(k.chain){if(i)o.p*=1.4,d='위력 1.4배';else o.chain=k.chain+4,d='4번 더 번진다'}
 else if(k.all){if(i)o.p*=1.4,d='위력 1.4배';else o.rad=1.6,o.p*=1.15,d='범위 1.6배, 위력 1.15배'}
 else if(k.hits){if(i)o.p*=1.4,d='한 방마다 위력 1.4배';else o.hits=Math.ceil(k.hits*1.5),o.near=1,d='타격 횟수 1.5배, 주변 적까지'}
 else if(i)o.p*=1.45,d='한 명에게 위력 1.45배';else o.all=1,o.p*=.85,d='전체 공격으로 변화';
 return{k:o,n,d}}
// 진화는 숙련도 10, 15, 20에서 한 번씩, 매번 둘 중 하나. 고른 값은 S.evo, S.evoB, S.evoC에 쌓인다
const ESTORE=['evo','evoB','evoC'];
function evo15(k,i){const o={...k};if(i===0){o.cdk=(k.cdk||1)*.65;o.mpk=(k.mpk||1)*.75;return{k:o,n:'신속',d:(k.mp?'대기 시간 35% 감소':'공격 간격 35% 감소')+', MP 소모 25% 감소'}}
 if(k.t==='buff'){o.dur=(k.dur||1)*1.6;return{k:o,n:'지속',d:'지속 시간 1.6배'}}if(k.t==='heal'){o.p*=1.4;return{k:o,n:'풍요',d:'회복량 1.4배'}}o.cp=30;o.cdm=.4;return{k:o,n:'예리',d:'치명타 확률 +30%, 치명타 피해 +40%'}}
function evo20(k,i){const o={...k};if(k.t==='buff'||k.t==='heal'){if(i===0){if(k.t==='buff'){o.mend=.25;return{k:o,n:'재생',d:'쓸 때 최대 HP의 25% 회복'}}o.over=.3;return{k:o,n:'수호',d:'회복하면서 6초 동안 방어 1.6배'}}if(k.t==='heal')o.p*=1.7;else o.b=Object.fromEntries(Object.entries(k.b).map(([a,v])=>[a,v>1?a==='eva'?v+20:1+(v-1)*1.6:v]));return{k:o,n:'각성',d:'효과가 크게 강해진다'}}
 if(i===0){o.echo=1;return{k:o,n:'메아리',d:'0.3초 뒤 60% 위력으로 한 번 더 나간다'}}o.p*=1.6;return{k:o,n:'각성',d:'위력 1.6배'}}
// 25레벨부터는 5레벨마다 끝없이. 네 가지 갈림길이 차례로 돌아온다
function evoMore(k,t,i){const o={...k},r=(t-3)%4,dn=(q,v)=>Math.max(.3,(q||1)*v);
 if(k.t==='buff'){if(i===0){o.dur=Math.min(4,(k.dur||1)*1.2);return{k:o,n:'지속',d:'지속 시간 1.2배'}}o.b=Object.fromEntries(Object.entries(k.b).map(([a,v])=>[a,v>1?a==='eva'?Math.min(75,v+5):1+(v-1)*1.2:v]));return{k:o,n:'증폭',d:'효과 1.2배'}}
 if(k.t==='heal'){if(i===0){o.p*=1.25;return{k:o,n:'충만',d:'회복량 1.25배'}}o.cdk=dn(k.cdk,.85);o.mpk=dn(k.mpk,.8);return{k:o,n:'순환',d:'대기 시간 15%, MP 소모 20% 감소'}}
 const power=(m,n)=>{o.p*=m;return{k:o,n,d:`위력 ${m}배`}};
 if(r===0){if(i===0)return power(1.3,'맹공');o.cdk=dn(k.cdk,.85);o.mpk=dn(k.mpk,.75);return{k:o,n:'절제',d:'대기 시간 15%, MP 소모 25% 감소'}}
 if(r===1){if(i===0){o.drain=Math.min(.4,(k.drain||0)+.08);return{k:o,n:'흡혈',d:'준 피해의 8%만큼 회복'}}o.cp=(k.cp||0)+15;o.cdm=(k.cdm||0)+.25;return{k:o,n:'급소',d:'치명타 확률 +15%, 치명타 피해 +25%'}}
 if(r===2){if(i===1)return power(1.35,'집중');if(k.chain){o.chain=k.chain+3;return{k:o,n:'확산',d:'3번 더 번진다'}}if(k.all&&(k.rad||1)<2.1){o.rad=Math.min(2.2,(k.rad||1)*1.2);o.p*=1.1;return{k:o,n:'확산',d:'범위 1.2배, 위력 1.1배'}}if(k.hits){o.hits=k.hits+2;return{k:o,n:'난타',d:'두 번 더 때린다'}}if(!k.all&&!k.near){o.near=1;o.p*=1.1;return{k:o,n:'관통',d:'옆의 적까지 때리고 위력 1.1배'}}return power(1.25,'확산')}
 if(i===0){o.bd=(k.bd||0)+.3;return{k:o,n:'용살',d:'보스에게 주는 피해 +30%'}}o.cdk=dn(k.cdk,.8);return{k:o,n:'질풍',d:'대기 시간 20% 감소'}}
const evoAt=(k,t,i)=>{const r=t<3?[evoOpt,evo15,evo20][t](k,i):evoMore(k,t,i);if(k.hpc)r.d=r.d.replace('MP 소모','바치는 HP').replace('MP와','바치는 HP와');if(k.sp==='recall')r.d=r.d.replace('지속 시간','떨어진 혼을 끌어오는 거리').replace('효과가 크게 강해진다','회복량이 크게 늘어난다').replace(/^효과/,'회복량');if(k.line){if(r.k.all&&!k.all){r.k.line=1;r.d='꿰뚫은 적 모두에게 온전한 피해'}r.d=r.d.replace('범위','꿰뚫는 폭과 거리')}if(k.sp==='raise')r.d=r.d.replace('지속 시간','불러낸 혼의 체력').replace('효과가 크게 강해진다','불러낸 혼이 크게 강해진다').replace(/^효과/,'불러낸 혼의 위력');return r};
const evoGet=(id,t)=>t<3?S[ESTORE[t]][id]:S.evoX?.[id]?.[t-3],evoSet=(id,t,v)=>{if(t<3)S[ESTORE[t]][id]=v;else{const X=S.evoX=S.evoX||{};(X[id]=X[id]||[])[t-3]=v}},tierLv=t=>10+t*5,isTier=l=>l>=10&&l%5===0;
function evo(k){let q=k,n=0;for(let t=0;;t++){const v=evoGet(k.id,t);if(v==null)break;q=evoAt(q,t,v).k;if(t)n++}return n?{...q,en:n,n:q.n+' '+(n<4?'★'.repeat(n):'★'+n)}:q}
// 지금 고를 수 있는 진화 단계, 없으면 -1
const evoOpenT=k=>{let t=0;while(evoGet(k.id,t)!=null)t++;return t},evoNext=k=>{const t=evoOpenT(k);return skl(k.id)>=tierLv(t)?t:-1};
const evoReady=k=>evoNext(k)>=0;
const cdOf=k=>(k.cd||(k.t==='buff'?11:k.t==='heal'?4:k.vs||k.p>=2.4?2.8:k.all?2.5:1.4))*(k.cdk||1);

// 두 곳 사이에 벽이 없는가. 벽 너머로는 누구도 때리거나 쏠 수 없다 (나무, 물, 용암 너머로는 쏠 수 있다)
function clear(ax,ay,bx,by){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*4);for(let i=1;i<n;i++){const x=Math.round(ax+(bx-ax)*i/n),y=Math.round(ay+(by-ay)*i/n);if('#XH'.includes(M.at(x,y))&&!M.sec?.[x+','+y])return false}return true}
const seeHero=(m,x=hpx/T,y=hpy/T)=>clear(m.px,m.py,x,y),seeMob=(a,b)=>a===b||clear(a.px,a.py,b.px,b.py);
// ---------- 주인공의 공격 ----------
function nearest(r){let b=null,bd=1e9;const[dx,dy]=DIR[S.dir];for(const m of mobs){if(m.hp<=0)continue;const d=pd(m)-reachOf(m);if(d>r)continue;const f=((m.px-hpx/T)*dx+(m.py-hpy/T)*dy)/(pd(m)||1),s=d-f*.7-(m===tgt?2:0)-(m.ag?.6:0);if(s<bd&&seeHero(m)){bd=s;b=m}}return b}
const isFar=k=>!k.self&&(k.fx==='arrow'||k.t==='mag'||(k.t==='best'&&(k.chain||!['stick','spear'].includes(wtOf()))));
const areaOf=k=>(k.self?3.1:2.7)*(k.rad||1);
const rangeOf=k=>k.rng&&!k.all?k.rng:isFar(k)?RNG[wtOf()]||6.2:k.leap?5.8:k.all?areaOf(k):wtOf()==='spear'?2.6:1.75;
function faceTo(m){const dx=m.px-hpx/T,dy=m.py-hpy/T;S.dir=Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up'}
function attack(){if(gcd>0||cds.atk>0||dash)return false;const k=evo(basic()),r=rangeOf({...k,all:0}),t=nearest(r),st=stats();gcd=.2;cds.atk=cdm.atk=RATE[wtOf()]*(k.cdk||1)*(1-Math.min(.35,st.agi*.004))/(1+st.ex.aspd);
 if(t)faceTo(t);swing();if(!t){sfx('miss');return false}
 const c=cost(k),tired=S.mp<c;if(tired)toastOnce('MP가 없어 힘이 빠졌다! 위력 절반');else S.mp-=c;dirty=1;fire(tired?{...k,p:k.p*.5}:k,t,st);return true}
function swing(){if(BONE())return;sw={t:0,d:.2,dir:S.dir,wt:wtOf()}}
function cast(id){const k0=SKILLS.find(k=>k.id===id);if(!k0||mode!=='map'||ui.length||dash||S.hp<=0)return;const k=evo(k0),c=cost(k),st=stats();if(cds[id]>0||gcd>0)return;if(S.mp<c){sfx('bad');return toastOnce('MP가 부족해요')}if(k.hpc&&S.hp<=hpCost(k)){sfx('bad');return toastOnce('바칠 피가 모자라요')}
 let t=null;if(k.p&&k.t!=='heal'&&k.sp!=='blast'){t=nearest(rangeOf(k));if(!t)return toastOnce('사거리 안에 적이 없어요');faceTo(t)}if(k.t==='heal'&&S.hp>=st.mhp)return toastOnce('체력이 가득해요');
 S.mp-=c;gcd=.34;cds[id]=cdOf(k);cdm[id]=cds[id];float(hpx+8,hpy-14,k.n,'n');if(k.cost)S.hp=Math.max(1,S.hp-Math.round(st.mhp*k.cost));if(k.hpc){const h=hpCost(k);S.hp-=h;heroFl=.08;float(hpx+8,hpy-2,'-'+h,'b');burst(hpx+8,hpy+4,10,'#c0304a')}dirty=1;
 if(k.mend)S.hp=Math.min(st.mhp,S.hp+Math.round(st.mhp*k.mend));if(k.over&&!buff)buff={b:{def:1.6},t:6,m:6,n:k.n};
 if(k.sp){stamp(k);return special3(k)}
 if(k.t==='buff'){const L=skl(id),pw=skPow(L);buff={b:Object.fromEntries(Object.entries(k.b).map(([a,v])=>[a,v>1?a==='eva'?Math.min(75,v+L):1+(v-1)*pw:v])),t:(L>=5?13:10)*(k.dur||1),n:k.n,tr:k0};buff.m=buff.t;stamp(k);sfx('up');burst(hpx+8,hpy+4,22,'#ffd166');return}
 if(k.t==='heal'){const v=healV(k,st),h0=S.hp;S.hp=Math.min(st.mhp,S.hp+v);sfx('heal');float(hpx+8,hpy-4,'+'+v,'h');burst(hpx+8,hpy+4,20,'#7fe0b5');stamp(k);heal3(v);if(k.pure&&hpo>0){hpo=0;toastOnce('중독이 씻겨 나갔다')}if(combat>0)train(k0,S.hp-h0);return}
 if(k.leap)leapTo(t);swing();if(k.t!=='phys')sfx('mag');if(k.leap)later(.22,()=>{shake=.2;sfx('slam');fire(k,t,stats())});else fire(k,t,st)}
// 적의 바로 옆 빈칸으로 뛰어든다
function leapTo(t){let b=null,bd=1e9;const D=flow();for(const d in DIR){const x=t.x+DIR[d][0],y=t.y+DIR[d][1];if(wall(x,y)||M.exits.some(e=>e.x===x&&e.y===y)||mobs.some(m=>m.hp>0&&m.x===x&&m.y===y)||D[y*M.w+x]<0)continue;const q=Math.hypot(x-S.x,y-S.y);if(q<bd){bd=q;b=[x,y]}}if(!b||bd<1)return;dash={fx:hpx/T,fy:hpy/T,t:0,d:.2,leap:1};S.x=b[0];S.y=b[1];moving=null;path=[];inv=.35}
function fire(k,t,st){hitWith(k,t,st);stamp(k,t);fire3(k,t);if(k.echo)later(.3,()=>{const q=t.hp>0?t:nearest(rangeOf(k));if(q)hitWith({...k,p:k.p*.6,echo:0},q,stats())})}
const cdm={};let tOnce=0;const toastOnce=t=>{if(time-tOnce>1.2){tOnce=time;toast(t)}};
// 사거리가 있는 공격은 날아간 뒤에 맞는다
function hitWith(k,t,st){combat=5;const L=skl(k.id),pw=skPow(L),far=isFar(k),bf=buff?.b||{},base=(HEROA()?Math.max(st.atk,st.mag):k.t==='phys'?st.atk:k.t==='mag'?st.mag:Math.max(st.atk,st.mag))*(bf.atk||1),focus=bf.focus||1,bk=buff;if(bf.focus)buff=null;let tot=0;
 const fc3=crit3(),strike=(e,mul,h=0)=>{const cr=fc3||k.crit||Math.random()*100<st.crit+(k.cp||0),vs=k.vs&&e[k.vs[0]]>0,d=Math.round((e.boss?1+st.ex.bossd+(k.bd||0):1)*dmg(base,e.def*(1-st.ex.pen),k.p*pw*mul)*(cr?1.6+st.critd+(k.cdm||0):1)*(vs?k.vs[1]:1)*(e.mark>0?1.3:1)*focus*mul3(e,k));if(vs&&!h)float(e.px*T+8,e.py*T-26,'약점!','c');tot+=d;if(st.drain&&!e.dummy)S.hp=Math.min(st.mhp,S.hp+Math.min(Math.ceil(d*st.drain),Math.ceil(st.mhp*.05)));hitFx(e.px*T+8,e.py*T+2,k.fx);sfx(cr?'crit':'hit');if(cr)shake=.12;const h0=e.hp;hurtMob(e,d,cr?'c':'');const dealt=e.dummy?d*.5:h0-e.hp;train(k,dealt);if(bk?.tr)train(bk.tr,dealt*(bf.focus?1:.3));hit3(e,dealt,cr,k);
   if(e.hp>0&&!e.dummy){for(const[c,s,t]of[['burnc','burn',5],['poisonc','poison',5],['freezec','stun',1.2]])if(st.ex[c]&&!(e[s]>0)&&Math.random()<st.ex[c]){e[s]=t;if(s==='stun')e.wind=0}}
   if(k.st&&e.hp>0&&Math.random()<k.st[1]+(L>=5?Math.min(.4,.02*L):0)){const s=k.st[0];e[s]=s==='stun'?(e.boss?.8:1.8):s==='mark'?8:5;if(s==='stun')e.wind=0}};
 // 연쇄: 맞은 적에게서 가장 가까운 다른 적으로 튄다
 if(k.chain){const done=[];let from={px:hpx/T,py:hpy/T},cur=t;const hop=i=>{if(!cur||mode!=='map')return;done.push(cur);parts.push({zap:1,x:from.px*T+8,y:from.py*T+2,x2:cur.px*T+8,y2:cur.py*T+2,l:.28,m:.28});const c=cur;from={px:c.px,py:c.py};strike(c,.9**i);if(i<k.chain){cur=mobs.filter(m=>m.hp>0&&!done.includes(m)&&Math.hypot(m.px-from.px,m.py-from.py)<3.8&&seeMob(from,m)).sort((a,b)=>Math.hypot(a.px-from.px,a.py-from.py)-Math.hypot(b.px-from.px,b.py-from.py))[0];later(.1,()=>hop(i+1))}};later(.05,()=>hop(0));return}
 // 관통: 맞은 뒤에도 멈추지 않고 일직선으로 날아가며 길에 있는 적을 차례로 꿰뚫는다. 벽에서 멈춘다
 if(k.line){const n=k.hits||1,V=30,W=.7*(k.rad||1);for(let h=0;h<n;h++)later(h*.09,()=>{if(mode!=='map')return;const X=hpx/T,Y=hpy/T,a=Math.atan2(t.py-Y,t.px-X),C=Math.cos(a),D=Math.sin(a);let len=0;const mx=10*Math.min(1.5,k.rad||1);while(len<mx&&clear(X,Y,X+C*(len+.25),Y+D*(len+.25)))len+=.25;
   const off=m=>[(m.px-X)*C+(m.py-Y)*D,Math.abs((m.py-Y)*C-(m.px-X)*D)];parts.push({arrow:1,tr:1,x:X*T+8,y:Y*T+4,e:{px:X+C*len,py:Y+D*len},l:len/V,m:len/V});
   for(const m of mobs){if(m.hp<=0)continue;const[d]=off(m);if(d<-.3||d>len+.4+reachOf(m)*.5)continue;later(Math.max(0,d)/V,()=>{if(m.hp<=0||mode!=='map')return;const[d2,s]=off(m);if(s>W+reachOf(m)*.6||d2<-.6||(m!==t&&!clear(X,Y,m.px,m.py)))return;strike(m,m===t||k.line===1?1:k.line,h)})}
   if(h===n-1&&k.drain)later(len/V+.02,()=>{const v=Math.min(Math.round(tot*k.drain),Math.round(st.mhp*.3));if(v>0){S.hp=Math.min(st.mhp,S.hp+v);float(hpx+8,hpy-4,'+'+v,'h');dirty=1}})});return}
 const once=h=>{let ts=k.all?mobs.filter(m=>m.hp>0&&(far?Math.hypot(m.px-t.px,m.py-t.py)<=2.3*(k.rad||1)&&seeMob(t,m):pd(m)-reachOf(m)<=areaOf(k)&&seeHero(m))):[t.hp>0?t:nearest(far?6.5:k.leap?5.8:wtOf()==='spear'?2.9:2.2)].filter(Boolean);if(k.near&&ts[0]){const o=mobs.find(m=>m.hp>0&&m!==ts[0]&&Math.hypot(m.px-ts[0].px,m.py-ts[0].py)<2&&seeMob(ts[0],m));if(o)ts.push(o)}if(k.self&&k.fx==='ice'&&!h)for(let i=0;i<70;i++){const a=rnd(0,6.28),q=rnd(.2,1)*areaOf(k)*T;parts.push({x:hpx+8+Math.cos(a)*q,y:hpy+8+Math.sin(a)*q,vx:-Math.sin(a)*70,vy:Math.cos(a)*70,g:0,l:rnd(.3,.8),c:pickOf(['#ffffff','#a9e8f7','#dff6ff']),s:pickOf([1,2,2,3])})}
  if(k.self&&k.fx==='bolt'&&!h)for(let i=0;i<9;i++){const q=rnd(0,6.28),z=areaOf(k)*T;parts.push({zap:1,x:hpx+8+Math.cos(q)*8,y:hpy+4+Math.sin(q)*8,x2:hpx+8+Math.cos(q)*z,y2:hpy+8+Math.sin(q)*z,l:rnd(.2,.4),m:.4})}
  if(k.id==='thunder'&&!h)parts.push({zap:1,x:t.px*T+8+rnd(-14,14),y:t.py*T-110,x2:t.px*T+8,y2:t.py*T+6,l:.35,m:.35});
  if(k.all&&!h)parts.push({ring:1,big:far?2.3*T*(k.rad||1):areaOf(k)*T,x:(far?t.px*T:hpx)+8,y:(far?t.py*T:hpy)+8,l:.3,m:.3,c:FXC[k.fx]||'#fff7e6'});
  for(const e of ts)strike(e,1,h);
  if(h===(k.hits||1)-1){if(k.steal&&!t.dummy){const v=Math.round((5+S.lv*2)*k.steal*pw);S.gold+=v;float(hpx+8,hpy-20,'+'+v+'G','c')}if(k.drain){const v=Math.min(Math.round(tot*k.drain),Math.round(st.mhp*.3));S.hp=Math.min(st.mhp,S.hp+v);float(hpx+8,hpy-4,'+'+v,'h')}dirty=1}};
 for(let h=0;h<(k.hits||1);h++){if(far&&k.all&&RAINF[k.id]){later(h*.09,()=>arrowRain(k,t));later(h*.09+RAINT,()=>once(h))}else if(far){const f=.08+pd(t)*.022;later(h*.09,()=>parts.push(k.fx==='arrow'?{arrow:1,x:hpx+8,y:hpy+4,e:t,l:f,m:f}:{orb:1,x:hpx+8,y:hpy+2,e:t,l:f,m:f,c:FXC[k.fx]||'#b58be0'}));later(h*.09+f,()=>once(h))}else later(.06+h*.085,()=>once(h))}}
const dmg=(a,d,p)=>Math.max(1,Math.round(a*p*a/(a+d)*rnd(.9,1.1)));
function aggro(m,n=1){if(m.dummy||m.ag||m.hp<=0)return;m.ag=1;if(m.boss&&SEQ[m.id]&&!PR)(S.met=S.met||{})[m.id]=1;m.ph=null;m.demo={};m.lost=0;if(m.boss)bgm('boss');m.alert=.8;m.cd=rnd(.4,.8);if(n&&MON[m.id].link)for(const o of mobs)if(o!==m&&o.id===m.id&&Math.hypot(o.px-m.px,o.py-m.py)<4.5)aggro(o,0)}
function hurtMob(e,d,c){if(e.hp<=0)return;e.lost=0;aggro(e);if(e.boss)d=bossDmg(e,d);if(pd(e)<9)combat=5;const fl=e.boss?floorOf(e):0;if(fl&&e.hp-d<=fl){e.hp=Math.min(e.hp,fl);if(e.ph==='grog'){e.ph='chase';e.tm=1.6;shake=.5;sfx('slam');burst(e.px*T+8,e.py*T,60,'#ff6f3d')}}else e.hp=Math.max(fl,e.hp-d);e.fl=.12;e.kx=(e.px-hpx/T)*2.5;e.ky=(e.py-hpy/T)*2.5;float(e.px*T+8+rnd(-6,6),e.py*T-14-(e.boss?18:0),d,c);if(e.dummy){e.hp=e.mhp;e.kx*=.4;e.ky*=.4;return}if(e.hp<=0)die(e)}
function die(e){if(PR)return prDie(e);if(hardDie(e))return;if(pd(e)<10)sfx('die');burst(e.px*T+8,e.py*T,e.boss?60:18,e.boss?'#ffd166':'#fff1d6');mobs.splice(mobs.indexOf(e),1);if(tgt===e)tgt=null;onKill(e.id);kill3(e);const drop=(o)=>loot.push({x:e.px*T+8,y:e.py*T+8,vx:rnd(-34,34),vy:rnd(-60,-30),z:0,t:0,...o});drop({g:Math.max(1,Math.round(e.gold*(MON[e.id].gx||1)*rnd(.85,1.2)*(1+stats().goldup)))});const lu=1+stats().ex.loot;if(ESS[e.id]&&Math.random()<ESS[e.id].p*lu){drop({e:e.id});parts.push({ring:1,big:30,x:e.px*T+8,y:e.py*T+8,l:.6,m:.6,c:ESS[e.id].c})}
 for(const[i,p]of MON[e.id].drop)if(Math.random()<p*lu)drop({i});float(e.px*T+8,e.py*T-26,'경험치 +'+Math.round(expCap(e.exp,e.boss)*(e.xm||1)*(MON[e.id].xpx||1)*petXp()*cutXp()),'n');levelToast(gainExp(Math.round(expCap(e.exp,e.boss)*(e.xm||1)*(MON[e.id].xpx||1)*petXp()*cutXp())));if(e.id==='mino'&&!e.dummy)toast('미궁 남쪽 어딘가에서 문이 열리는 소리가 들렸다');dirty=1;palGain(Math.round(expCap(e.exp,e.boss)*(e.xm||1)*(MON[e.id].xpx||1)));
 if(e.boss&&(M.id==='dtrial'||M.id==='t3arena'||M.id==='tower')){aoe=[];shots=[];shake=.6;sfx('lv')}
 else if(e.boss){const first=!S.bosses[e.id];if(M.dun){delete S.chests[S.map+0];later(1.2,()=>toast('봉인이 풀렸다! 안쪽 상자를 열 수 있다'))}S.bosses[e.id]=1;S.bossT[e.id]=S.t;if(e.id==='d16z'&&S.lv>=50&&!e.slip&&!S.flags.clock&&!JOBS[S.job].t3){S.flags.clock=1;later(2,()=>{sfx('lv');toast('째깍… 멈춰 있던 시계가 다시 움직이기 시작했다')})}const map=M,home=e.home;later(BOSS_BACK,()=>{if(M===map&&!mobs.some(m=>m.id===e.id)){mobs.push(makeMob(e.id,home[0],home[1]));toast(MON[e.id].n+'이(가) 다시 나타났다!')}});if(first&&e.id==='chief')toast('마탑도시와 광산으로 가는 길이 열렸다!');aoe=[];shots=[];shake=.6;sfx('lv');bgm(M.bgm);toast(MON[e.id].n+'을(를) 쓰러뜨렸다!');QUESTS.forEach(q=>{if(q.goal.id===e.id&&qReady(q))toast(NPCS[q.npc].n+'에게 돌아가자')});save()}
 else if(e.z){const z=e.z,map=M;later(16,()=>{if(M===map)spawn(z)})}}
let lootN=0,lootT=-9;// 한꺼번에 주운 것들의 글씨가 겹치지 않게 위로 쌓는다
function take(o){if(o.so){if(BONE())eatSoul(o);return}if(o.e){S.ess[o.e]=(S.ess[o.e]||0)+1;sfx('lv');burst(hpx+8,hpy,26,ESS[o.e].c);toast(`${MON[o.e].n}의 정수를 얻었다! ${essText(ESS[o.e].f)}`);toast(essUsed()<essMax()?'메뉴의 정수 탭에서 낄 수 있어요':'정수 칸이 가득 찼어요. 정수 탭에서 바꿔 끼우세요');dirty=1;return save()}if(o.g){S.gold+=o.g;sfx('coin')}else if(EQ[o.i]){if(!S.bag[o.i]){addGear(o.i);toast(EQ[o.i].n+'을(를) 얻었다!');sfx('chest')}}else{addItem(o.i);(S.mats=S.mats||{})[o.i]=1;if(o.i==='egg'){sfx('lv');toast('신비한 알을 얻었다! 메뉴의 펫 탭에서 깨워 보세요')}lootN=time-lootT<.7?(lootN+1)%5:0;lootT=time;float(hpx+8,hpy-16-lootN*11,ITEMS[o.i].n+' +1','h');sfx('ok');const q=QUESTS.find(q=>S.q[q.id]?.s==='on'&&q.goal.id===o.i&&S.items[o.i]===q.goal.c);if(q)toast(q.n+': 다 모았어요! '+NPCS[q.npc].n+'에게 가져다주세요')}dirty=1}
function takeAll(){for(const o of loot)take(o);loot=[]}

// ---------- 주인공이 맞을 때 ----------
function hurtHero(e,p,sure){if(inv>0||dash||S.hp<=0||mode!=='map')return;if(parT>0&&parried(e))return;const st=stats(),bf=buff?.b||{};combat=5;if(!sure&&Math.random()*100<st.eva+(bf.eva||0)+st.ex.eva*100){float(hpx+8,hpy-8,'회피');inv=.25;return}
 const d=e.frac?Math.max(1,Math.round(st.mhp*e.frac*(1-st.ex.dr))):Math.max(1,Math.min(Math.round(st.mhp*.9*(1-(BONE()?cmBon('g'):0)/100)),/* 한 방에 최대 HP의 90%까지만: 풀피에서 바로 죽지는 않는다 */Math.round(dmg(e.atk,st.def*(bf.def||1),p)*(1-st.ex.dr)*(1-(BONE()?cmBon('g'):0)/100)*(S.job==='guardian'&&S.hp<st.mhp*.3?.5:1))));S.hp=Math.max(0,S.hp-d);inv=.3;heroFl=.15;shake=p>1.3?.3:.1;float(hpx+8,hpy-8,d,'b');sfx('hurt');dirty=1;const m=MON[e.id];if(m.poison&&hpo<=0&&Math.random()<m.poison*(1-st.ex.pres)){hpo=5;toastOnce('중독되었다!')}if(m.drain)e.hp=Math.min(e.mhp,e.hp+Math.round(d*m.drain));
 if(st.ex.thorn&&S.hp>0&&e.hp>0){float(e.px*T+8,e.py*T-24,'반사','n');hurtMob(e,Math.max(1,Math.round(d*st.ex.thorn)),'')}
 if(bf.counter&&e.hp>0&&pd(e)<3&&seeHero(e)){swing();hitFx(e.px*T+8,e.py*T+2,'slash');hurtMob(e,dmg(Math.max(st.atk,st.mag),e.def,bf.counter),'')}if(S.hp<=0)lose()}
// 쓰러지면 계정(저장)이 통째로 초기화된다. 최고 기록만 남는다
const REC='solbaram.record';
const record=()=>{try{return JSON.parse(localStorage.getItem(REC))||{n:0}}catch(e){return{n:0}}};
async function lose(){if(PR)return prFall();if(save3())return;if(S.items.feather){addItem('feather',-1);const t=stats();S.hp=Math.round(t.mhp*.6);S.mp=t.mmp;inv=3;hpo=0;shots=[];aoe=[];sfx('lv');shake=.4;burst(hpx+8,hpy,70,'#ff9a3d');burst(hpx+8,hpy-8,40,'#ffe08a');toast('불사조의 깃털이 타오르며 되살아났다!');dirty=1;save();return}
 mode='dead';S.dead=1;held=[];path=[];heldAtk=false;sfx('bad');bgm(null);
 const o=record(),kills=Object.values(S.kills).reduce((x,y)=>x+y,0),top=Object.entries(S.sk).sort((x,y)=>y[1].l-x[1].l)[0],best=!(o.lv>=S.lv);o.n=(o.n||0)+1;if(best){o.lv=S.lv;o.job=JOBS[S.job].n;o.name=S.name}try{localStorage.setItem(REC,JSON.stringify(o));localStorage.removeItem(idKey(S.name));keepFallen(S)}catch(e){}
 hud();await sleep(1500);const all=[...SKILLS,...Object.values(BASIC)],tk=top&&all.find(k=>k.id===top[0]);
 panel('모험이 끝났다','',`<div class="it"><canvas data-j="${S.job}"></canvas><div><b>${esc(S.name)}</b> Lv.${S.lv} ${JOBS[S.job].n}<br><small>${M.n}에서 쓰러졌다. 모든 기록이 바람에 흩어진다…</small></div></div><div class="it"><div>모험 시간 ${Math.floor(S.t/60)}분<br>쓰러뜨린 몬스터 ${kills}마리${tk?`<br>가장 갈고닦은 기술 ${tk.n} Lv.${top[1].l}`:''}<br><span class="gd">${best?'새로운 최고 기록!':`최고 기록 Lv.${o.lv} ${esc(o.job||'')}`}</span></div></div><button data-a="rv">관리자 암호로 되살리기</button><button data-a="ok">처음부터 다시 시작</button>`,a=>{const n=S.name;closePanel();titleId=n;if(a==='rv')showTitle('rv');else{titleMsg='같은 아이디로 처음부터 새로 시작해요. 아이디를 바꿔도 돼요.';showTitle('new')}},()=>showTitle())}
function dodge(){if(mode!=='map'||ui.length||dash||dashCd>0)return;let[dx,dy]=DIR[held[held.length-1]||S.dir];if(held.length)S.dir=held[held.length-1];let n=0,x=S.x,y=S.y;for(let i=1;i<=3;i++){const a=S.x+dx*i,b=S.y+dy*i;if(wall(a,b))break;if(!mobs.some(m=>m.hp>0&&m.x===a&&m.y===b)){n=i;x=a;y=b}}dashCd=1;if(!n)return;dash={fx:hpx/T,fy:hpy/T,t:0,d:.2};S.x=x;S.y=y;moving=null;path=[];sfx('miss');inv=.32;rollT=S.t}
function quaff(k){if(mode!=='map'||ui.length)return;const t=stats(),gap=k==='hp'?t.mhp-S.hp:t.mmp-S.mp,l=k==='hp'?(gap>t.mhp*.4&&t.mhp>500?['xpotion','hpotion','potion']:gap>150?['hpotion','potion','xpotion']:['potion','hpotion','xpotion']):(gap>t.mmp*.45&&t.mmp>120?['xether','ether']:['ether','xether']);const i=l.find(i=>S.items[i]);if(!i)return toastOnce(k==='hp'?'물약이 없어요':'마나 물약이 없어요');if(cds.pot>0)return;if(!useItem(i))return toastOnce('지금은 쓸 필요가 없어요');cds.pot=cdm.pot=1.5;float(hpx+8,hpy-6,ITEMS[i].n,'h');dirty=1}

// ---------- 몬스터 ----------
function makeMob(id,x,y,z){const s=monStat(MON[id]),b=!!MON[id].boss,hp=Math.round(s.hp*(b?BOSSK:HPK));const m0={id,z,x,y,px:x,py:y,home:[x,y],...s,hp,mhp:hp,boss:b,dummy:MON[id].dummy,dir:'left',t:rnd(.3,2),f:Math.random()*9,cd:0,wind:0,poison:0,burn:0,mark:0,stun:0,fl:0,kx:0,ky:0,alert:0,pat:2,tick:0,walk:0,hitT:0,aa:0};const L0=mobLv(MON[id]);return setGap(m0,z&&!b&&!MON[id].dummy?rollGap(L0):0,L0)}
function moveMob(m,x,y){if(wall(x,y)||(x===S.x&&y===S.y)||mobs.some(o=>o!==m&&o.x===x&&o.y===y)||M.exits.some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<2))return false;if(x!==m.x)m.dir=x>m.x?'right':'left';m.x=x;m.y=y;return true}
function stepTo(m,tx,ty){const dx=tx-m.x,dy=ty-m.y,a=[Math.sign(dx),0],b=[0,Math.sign(dy)],o=Math.abs(dx)>Math.abs(dy)?[a,b]:[b,a];for(const[x,y]of o)if((x||y)&&moveMob(m,m.x+x,m.y+y))return true;const s=Math.random()<.5?1:-1,[p,q]=o[0];return moveMob(m,m.x+q*s,m.y+p*s)}
// 주인공까지의 걸음 수 지도: 벽과 수정에 걸리지 않고 돌아서 쫓아온다
let flowK='',flowD=null;
function flow(){const k=S.map+S.x+','+S.y;if(k===flowK)return flowD;flowK=k;const W=M.w,D=new Int16Array(W*M.h).fill(-1),q=[[S.x,S.y]];D[S.y*W+S.x]=0;for(let i=0;i<q.length;i++){const[x,y]=q[i],n=D[y*W+x]+1;if(n>32)continue;for(const d in DIR){const a=x+DIR[d][0],b=y+DIR[d][1];if(a<0||b<0||a>=W||b>=M.h||D[b*W+a]>=0||wall(a,b))continue;D[b*W+a]=n;q.push([a,b])}}return flowD=D}
// 나무에 가려져 있어도 걸어서 n칸 안이면 알아챈다. 벽 너머는 모른다
const near2=(m,n)=>{const v=flow()[m.y*M.w+m.x];return v>=0&&v<=n};
function chase(m){const D=flow(),W=M.w,at=(x,y)=>x<0||y<0||x>=W||y>=M.h?-1:D[y*W+x],me=at(m.x,m.y);if(me<0)return stepTo(m,S.x,S.y);
 const o=Object.values(DIR).map(([x,y])=>[m.x+x,m.y+y]).map(([x,y])=>({x,y,d:at(x,y),e:Math.hypot(x-S.x,y-S.y)})).filter(o=>o.d>=0&&o.d<=me).sort((a,b)=>a.d-b.d||a.e-b.e);for(const p of o)if(moveMob(m,p.x,p.y))return true;return false}
function updMob(m,dt){const D=MON[m.id];m.fl-=dt;m.alert-=dt;if(m.quit>0)m.quit-=dt;m.kx*=.8;m.ky*=.8;m.tick+=dt;
 for(const c of['poison','burn','mark','stun'])if(m[c]>0)m[c]-=dt;if(m.tick>=1){m.tick-=1;for(const c of['poison','burn'])if(m[c]>0&&m.hp>0)hurtMob(m,Math.max(1,Math.round(m.mhp*(m.boss?.008:.04))),'b')}if(m.hp<=0||m.dummy)return;
 if(m.boss&&m.ag&&pd(m)<=11&&bossAI(m,dt))return;if(m.stun>0)return;
 let sp=dt*(m.ag?2.2+D.s*1.1:2)*(1+.12*(m.rg||0));m.hitT-=dt;const going=m.px!==m.x||m.py!==m.y;
 if(D.heavy&&going){const w=m.walk;m.walk=(w+dt*1.9)%2;sp*=.3+1.1*Math.abs(Math.sin(m.walk*Math.PI));if((w|0)!==(m.walk|0)&&pd(m)<9){for(let i=0;i<6;i++)parts.push({x:m.px*T+8+rnd(-9,9),y:m.py*T+15,vx:rnd(-22,22),vy:rnd(-16,-5),g:40,l:rnd(.25,.45),c:'#a89aa8',s:2});if(m.ag&&pd(m)<5){sfx('thud');shake=Math.max(shake,.05)}}}
 m.px+=clamp(m.x-m.px,-sp,sp);m.py+=clamp(m.y-m.py,-sp,sp);const still=Math.abs(m.px-m.x)+Math.abs(m.py-m.y)<.01,ds=pd(m);
 if(!m.ag){// 완전히 놓친 뒤에만 천천히 회복한다
  if(m.hp<m.mhp&&!m.boss&&(m.calmT=(m.calmT||0)+dt)>4)m.hp=Math.min(m.mhp,m.hp+m.mhp*.05*dt);
  if(!D.calm&&S.hp>0&&grace<=0&&(m.boss?ds<5&&see(m):ds<9&&near2(m,D.eye||5))){if(m.boss){if(!bossTalk)bossIntro(m);return}aggro(m);return}
  if(m.boss)return;if(still&&(m.t-=dt)<=0){m.t=rnd(.8,2.6);const d=DIR[pickOf(Object.keys(DIR))];if(Math.hypot(m.x+d[0]-m.home[0],m.y+d[1]-m.home[1])<4)moveMob(m,m.x+d[0],m.y+d[1])}return}
 if(ds<9)combat=Math.max(combat,1);m.calmT=0;
 // 거리가 멀어지면 어그로가 풀린다: 8칸 넘게 0.6초(보스는 11칸, 2초). 알아채는 거리보다 넉넉해서 켜졌다 꺼졌다 하지 않는다
 m.lost=ds>(m.boss?11:8)&&(m.boss||!minions.some(q=>q.hu&&Math.hypot(q.x-m.px,q.y-m.py)<8))?(m.lost||0)+dt:0;if(m.lost>(m.boss?2:.6)){m.ag=0;m.lost=0;m.wind=0;if(m.boss){m.hp=m.mhp;m.x=m.px=m.home[0];m.y=m.py=m.home[1];aoe=[];bgm(M.bgm)}else{m.home=[m.x,m.y];m.t=1.5;m.quit=1.2}return}
 m.cd-=dt;const tm=foeTarget(m,dt);if(tm)return soulFight(m,tm,D,still,dt);
 if(m.wind>0){m.wind-=dt;if(m.wind<=0){m.cd=clamp(1.75-D.s*.35,.9,1.7);m.hitT=D.heavy?.38:wpOf(m.id)?WHIT:.2;if(D.heavy);else if(D.far){const a=Math.atan2(hpy/T-m.py,hpx/T-m.px);shots.push({x:m.px*T+8,y:m.py*T+4,vx:Math.cos(a)*82,vy:Math.sin(a)*82,l:1.6,e:m,c:D.far})}else if(ds-reachOf(m)<=1.55&&seeHero(m))hurtHero(m,1)}return}
 const r=D.far?5:1.3+reachOf(m);if(ds<=r&&(D.far?see(m):seeHero(m))){if(hpx/T!==m.px)m.dir=hpx/T>m.px?'right':'left';if(m.cd<=0){m.wind=D.heavy?.75:m.boss?.45:.42;m.aa=Math.atan2(hpy/T-m.py,hpx/T-m.px);if(D.heavy)aoe.push({x:m.px+Math.cos(m.aa)*.5,y:m.py+Math.sin(m.aa)*.5,r:m.boss?2:1.35,t:0,d:.75,p:1.15,e:m,melee:1})}return}if(still)chase(m)}
function see(m){const n=Math.ceil(pd(m)*2);for(let i=1;i<n;i++){const x=Math.round(m.px+(hpx/T-m.px)*i/n),y=Math.round(m.py+(hpy/T-m.py)*i/n);if('T#XH'.includes(M.at(x,y)))return false}return true}
const BT={bogking:'늪이 부글부글 끓더니 거대한 두꺼비가 솟아오른다. "꾸르륵… 봉인은 내 뱃속으로 들어갈 거다!"',frostking:'눈보라가 멎고, 얼음 산이 천천히 일어선다. "누가… 내 겨울을 깨웠느냐."',sandking:'모래폭풍이 갈라지며 금빛 꼬리가 번뜩인다. "사막에 발을 들인 자는 모두 모래가 되었지."',queen:'"어머, 손님이네? 여긴 아무도 못 찾는 곳인데… 재미있게 놀아줄게."',mino:'미로 한가운데, 거대한 황소가 콧김을 내뿜으며 일어선다. "길을 찾은 자여… 여기가 네 끝이다."',chief:'"크크크, 이 길은 못 지나간다! 통행료로 목숨을 내놔라!"',crystal:'수정으로 뒤덮인 거인이 땅을 울리며 몸을 일으킨다.',ember:'"바르칸 님의 잠을 깨우러 왔느냐. 여기 있는 것은 내 검뿐이다. 타올라라!"',dragon:'하늘이 붉게 물든다. "세 봉인을 지나 여기까지 온 작은 불씨여. 세상의 마지막을 가장 가까이서 보게 해 주마."'};
async function bossIntro(m){bossTalk=true;mode='talk';held=[];path=[];heldAtk=false;await say(null,HBT[m.id]||BT[m.id]||`${MON[m.id].n}이(가) 눈을 떴다. 온몸이 얼어붙을 것 같은 기운이다!`);if(!S.flags.tip2){S.flags.tip2=1;await say(null,'보스는 정해진 순서로 공격한다. 첫 한 바퀴는 위험한 곳이 빨강, 안전한 곳이 초록으로 보인다. 그다음부터는 터진 뒤에야 보인다. 순서를 외우자!');await say(null,'한 순서를 전부 피하면 보스가 지쳐서 빈틈이 생긴다. 그 전에는 거의 피해를 줄 수 없다. 체력이 절반이 되면 순서가 바뀐다!')}mode='map';bossTalk=false;aggro(m,0);bossStart(m);bgm('boss')}

// ---------- 매 순간 ----------
function updBattle(dt){gcd-=dt;inv-=dt;dashCd-=dt;heroFl-=dt;shake-=dt;combat-=dt;const sl=slowOf();for(const k in cds)if(cds[k]>0)cds[k]-=dt*sl;
 for(const o of timers)o.t-=dt;const due=timers.filter(o=>o.t<=0);if(due.length){timers=timers.filter(o=>o.t>0);for(const o of due)o.f()}
 if(buff&&(buff.t-=dt)<=0){toast(buff.n+' 효과가 끝났다');buff=null}
 const st=stats();acc+=dt;if(acc>=1){acc-=1;const h=S.hp,q=S.mp;if(st.ex.hpr)S.hp=Math.min(st.mhp,S.hp+Math.ceil(st.mhp*st.ex.hpr));if(hpo>0){hpo-=1;const d=Math.max(1,Math.round(st.mhp*.025*(1-st.ex.pres)));S.hp=Math.max(1,S.hp-d);float(hpx+8,hpy-8,d,'b')}else if(combat<=0)S.hp=Math.min(st.mhp,S.hp+Math.ceil(st.mhp*.025));S.mp=Math.min(st.mmp,S.mp+Math.ceil((combat>0&&st.mmp0||st.mmp)*(M.dummies?.12:combat>0?.02:.05)*(1+st.ex.mpr)));if(h!==S.hp||q!==S.mp)dirty=1}
 for(const m of[...mobs]){if(mode!=='map')return;if(tstop>0&&!m.boss)continue;updMob(m,dt)}
 for(const s of tstop>0?[]:[...shots]){s.l-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const x=Math.floor(s.x/T),y=Math.floor(s.y/T);if(Math.hypot(s.x-hpx-8,s.y-hpy-6)<9){if(!dash&&inv<=0)hurtHero(s.e,1);s.l=0;burst(s.x,s.y,8,s.c)}else if(allies().length&&s.l>0&&soulShot(s))s.l=0;if(s.l<=0||'T#XH'.includes(M.at(x,y)))shots.splice(shots.indexOf(s),1);if(mode!=='map')return}
 for(const a of[...aoe]){if(tstop>0&&!a.e?.boss)continue;a.t+=dt;if(a.melee&&(a.e.hp<=0||a.e.stun>0||!a.e.ag)){aoe.splice(aoe.indexOf(a),1);continue}if(a.t<a.d)continue;aoe.splice(aoe.indexOf(a),1);const X=hpx/T,Y=hpy/T,hit=a.rect?X>a.rect[0]-.4&&X<a.rect[0]+a.rect[2]-.6&&Y>a.rect[1]-.4&&Y<a.rect[1]+a.rect[3]-.6:Math.hypot(X-a.x,Y-a.y)<=a.r&&clear(a.x,a.y,X,Y);if(a.rect||Math.hypot(X-a.x,Y-a.y)<9){shake=.2;sfx(a.melee?'slam':'hit')}if(a.melee)parts.push({ring:1,big:(a.r+.5)*T,x:a.x*T+8,y:a.y*T+12,l:.3,m:.3,c:'#e0d2c0'});const n=a.rect?40:18;for(let i=0;i<n;i++){const x=a.rect?a.rect[0]+Math.random()*a.rect[2]:a.x+.5+rnd(-a.r,a.r)*.8,y=a.rect?a.rect[1]+Math.random()*a.rect[3]:a.y+.5+rnd(-a.r,a.r)*.8;parts.push({x:x*T,y:y*T,vx:0,vy:rnd(-60,-20),g:60,l:rnd(.3,.6),c:pickOf(a.melee?['#a89aa8','#8c7f74','#d5c8b8']:['#ff6f3d','#ffb545']),s:2})}if(allies().length)soulAoe(a);if(hit)hurtHero(a.e,a.p,1);if(mode!=='map')return}
 for(const o of[...loot]){if(o.so){soulStep(o,dt);continue}o.t+=dt;if(o.t<.4){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=280*dt;continue}const dx=hpx+8-o.x,dy=hpy+8-o.y,d=Math.hypot(dx,dy);if(d<9){loot.splice(loot.indexOf(o),1);take(o)}else if(d<44||o.t>2.5){const v=o.t>2.5?230:150;o.x+=dx/d*Math.min(d,v*dt);o.y+=dy/d*Math.min(d,v*dt)}}}
let acc=0,dirty=0;
function resetBattle(){shots=[];aoe=[];loot=[];timers=[];buff=buff;dash=null;sw=null;tgt=null;combat=0;gcd=0;inv=0;$('#fx').innerHTML=''}

// ---------- 그리기 ----------
const FXC={fire:'#ff9a3d',ice:'#a9e8f7',holy:'#ffe08a',dark:'#b58be0',punch:'#ffd166',arrow:'#fff7e6',slash:'#ffffff',bolt:'#ffe95c',heal:'#7fe0b5'};
function drawAoe(ox,oy){for(const a of aoe){const u=a.t/a.d,fl=u>.75&&(time*20|0)%2;cx.fillStyle=fl?'rgba(255,190,120,.55)':'rgba(230,50,40,.28)';if(a.rect){const[x,y,w,h]=a.rect.map(v=>v*T);cx.fillRect(x-ox,y-oy,w,h);cx.fillStyle='rgba(255,60,40,.4)';cx.fillRect(x-ox+w*(1-u)/2,y-oy+h*(1-u)/2,w*u,h*u)}else{const X=a.x*T+8-ox,Y=a.y*T+8-oy,R=(a.r+.4)*T;cx.beginPath();cx.arc(X,Y,R,0,7);cx.fill();cx.fillStyle='rgba(255,60,40,.4)';cx.beginPath();cx.arc(X,Y,R*u,0,7);cx.fill();cx.strokeStyle='#ff7d66';cx.lineWidth=1;cx.beginPath();cx.arc(X,Y,R,0,7);cx.stroke()}}}
function drawMob(m,ox,oy){let X=(m.px+m.kx*.06)*T+8-ox,Y=(m.py+m.ky*.06)*T+15-oy;if(X<-50||X>VW+50||Y<-10||Y>VH+70)return;if(m.id==='dragon'&&parts.length<260)for(let i=0;i<2;i++)parts.push({x:m.px*T+8+rnd(-26,26),y:m.py*T+rnd(-40,12),vx:rnd(-6,6),vy:rnd(-46,-16),g:-10,l:rnd(.4,.9),c:pickOf(['#ff6f3d','#ffb545','#ffe08a','#c8303f']),s:pickOf([1,2,2,3])});const D=MON[m.id],mv=m.px!==m.x||m.py!==m.y,s=monSprite(D.heavy?m.id+(m.stun>0?'':m.wind>0?':up':m.hitT>0?':slam':mv?(m.walk<1?':w1':':w2'):''):m.id),h=m.stun>0||D.heavy?(D.heavy&&mv?Math.abs(Math.sin(m.walk*Math.PI))*2|0:0):m.boss?(Math.sin(time*2.5)>0?1:0):Math.abs(Math.sin(time*(m.ag?8:5)+m.f))*3|0;
 // 때리기 직전에는 몸을 뒤로 빼고, 때릴 때 앞으로 내지른다. 큰 몬스터는 주인공을 덮지 않게 살짝 떨어뜨려 그린다
 const aw=armNow(m),mo=aw?m.hitT>0?Math.sin(Math.min(1,m.hitT/WHIT)*Math.PI)*(D.far?-1:4):0:m.wind>0?-3:m.hitT>0?(D.far?-2:D.heavy?2:Math.sin(Math.min(1,m.hitT/.2)*Math.PI)*9):0,ds=pd(m)||1,sep=D.heavy&&m.ag&&ds<2?(2-Math.max(1,ds))*(m.boss?13:8):0,dx=Math.cos(m.aa)*mo+(m.px-hpx/T)/ds*sep,dy=Math.sin(m.aa)*mo+(m.py-hpy/T)/ds*sep*.6;X+=dx;Y+=dy;shadow(X,Y,m.boss?s.width*.6|0:14);
 if(m===tgt||m.ag&&m===lastT){cx.strokeStyle='#ffd166';cx.lineWidth=1;cx.beginPath();cx.ellipse(X,Y,s.width*.42,4,0,0,7);cx.stroke()}
 const mt=!aw&&m.boss&&SEQ[m.id]?motOf(m):null;cx.save();cx.translate(Math.round(X+(m.wind>0&&!D.heavy&&!aw?rnd(-1,1):0)),Math.round(Y-h));if(!mt&&m.dir==='right')cx.scale(-1,1);const zk=mobK(m);if(zk>1)cx.scale(zk,zk);if(m.fl>0)cx.filter='brightness(2.6)';else if(m.wind>0)cx.filter='brightness(1.35) saturate(1.6)';else if(m.stun>0||m.ph==='grog')cx.filter='saturate(.4) brightness(1.3)';else if(mt&&mt.b>.08)cx.filter=`brightness(${(1+mt.b*.7).toFixed(2)})`;if(aw)mobArmed(m,aw);else if(mt)motBody(m,s,mt);else cx.drawImage(s,-s.width/2|0,-s.height+2);cx.restore();
 const top=m.boss?Math.max(innerWidth<620?150/SC:24,Y-s.height):Y-30*zk;if(m.hp<m.mhp||m.ag){const w=m.boss?40:20;cx.fillStyle=OUT;cx.fillRect(X-w/2-1|0,top-5|0,w+2,4);cx.fillStyle='#5a2430';cx.fillRect(X-w/2|0,top-4|0,w,2);cx.fillStyle=m.ag?'#ff7d66':'#7fe0b5';cx.fillRect(X-w/2|0,top-4|0,Math.ceil(w*m.hp/m.mhp),2);let i=0;for(const[k,c]of[['poison','#8fd14f'],['burn','#ff9a3d'],['mark','#ffd166'],['stun','#a9e8f7']])if(m[k]>0){cx.fillStyle=OUT;cx.fillRect(X-w/2-1+i*5|0,top-10|0,5,5);cx.fillStyle=c;cx.fillRect(X-w/2+i*5|0,top-9|0,3,3);i++}}
 if(m.boss)drawPips(m,X,top);
 if(m.quit>0&&!m.ag){cx.fillStyle=OUT;for(let i=0;i<3;i++)cx.fillRect(X-8+i*6|0,top-12|0,5,5);cx.fillStyle='#b9d3cd';for(let i=0;i<3;i++)cx.fillRect(X-7+i*6|0,top-11|0,3,3)}
 if(m.alert>0){cx.fillStyle=OUT;cx.fillRect(X-3|0,top-17|0,6,11);cx.fillStyle='#ff7d66';cx.fillRect(X-1|0,top-16|0,2,5);cx.fillRect(X-1|0,top-10|0,2,2)}}
let lastT=null;
function drawShots(ox,oy){for(const s of shots){const X=s.x-ox|0,Y=s.y-oy|0;if(s.e?.id&&MON[s.e.id]&&wpOf(s.e.id)?.k==='bow'){drawArrow(X,Y,Math.atan2(s.vy,s.vx),s.c);continue}cx.fillStyle=OUT;cx.fillRect(X-4,Y-4,8,8);cx.fillStyle=s.c;cx.fillRect(X-3,Y-3,6,6);cx.fillStyle='#fff7e6';cx.fillRect(X-1,Y-1,2,2)}
 for(const o of loot){if(o.so){soulDraw(o,ox,oy);continue}if(o.e){const X=o.x-ox|0,Y=o.y-oy-4+Math.sin(time*4)*2|0,z=cx.createRadialGradient(X,Y,1,X,Y,15);z.addColorStop(0,ESS[o.e].c);z.addColorStop(1,ESS[o.e].c+'00');cx.globalAlpha=.6;cx.fillStyle=z;cx.fillRect(X-15,Y-15,30,30);cx.globalAlpha=1;cx.drawImage(essIcon(ESS[o.e].c),X-7,Y-8,14,16);continue}const X=o.x-ox|0,Y=(o.y-oy+(o.t>.4?Math.sin(time*6+o.x)*1.5:0))|0;cx.fillStyle='#1d1a2b44';cx.fillRect(X-3,o.y-oy+4|0,6,2);cx.fillStyle=OUT;cx.fillRect(X-3,Y-4,7,7);cx.fillStyle=o.g?'#ffd166':EQ[o.i]?'#ff8bd0':ITEMS[o.i].c||'#ff7d66';cx.fillRect(X-2,Y-3,5,5);cx.fillStyle='#fff7e6';cx.fillRect(X-2,Y-3,2,2)}}
function drawSwing(ox,oy){if(!sw)return;const u=sw.t/sw.d,a={right:0,down:1.57,left:3.14,up:-1.57}[sw.dir],X=hpx+8-ox,Y=hpy+7-oy;cx.save();cx.translate(Math.round(X),Math.round(Y));
 if(sw.wt==='bow'){cx.rotate(a);for(const[c,o]of[[OUT,3],['#b8733c',1.5]]){cx.strokeStyle=c;cx.lineWidth=o;cx.beginPath();cx.arc(4,0,8,-1.3,1.3);cx.stroke()}cx.strokeStyle='#fff7e6';cx.lineWidth=.8;cx.beginPath();cx.moveTo(6,-7);cx.lineTo(6-4*(1-u),0);cx.lineTo(6,7);cx.stroke()}
 else if(sw.wt==='spear'){cx.rotate(a);const r=-4+Math.sin(u*3.14)*17|0;cx.fillStyle=OUT;cx.fillRect(r-1,-2,26,4);cx.fillStyle='#a8764a';cx.fillRect(r,-1,18,2);cx.fillStyle=OUT;cx.fillRect(r+17,-4,9,8);cx.fillStyle='#dfe9f2';cx.fillRect(r+18,-3,4,6);cx.fillRect(r+22,-1,3,2);cx.fillStyle='#ff7d3a';cx.fillRect(r+15,-3,2,6)}
 else if(sw.wt==='none'||sw.wt==='glove'){cx.rotate(a);const r=4+Math.sin(u*3.14)*11|0;cx.fillStyle=OUT;cx.fillRect(r-1,-4,8,8);cx.fillStyle=sw.wt==='glove'?'#c8503f':'#f6cfa8';cx.fillRect(r,-3,6,6)}
 else{const[c,c2,L]={stick:S.eq.w==='stickW'?['#6fae5a','#ffd166',19]:['#a8764a','#a8764a',13],sword:['#dfe9f2','#ffd166',16],staff:['#a8764a','#8fe3f2',15],dagger:['#dfe9f2','#a8764a',10]}[sw.wt],r=a-1.15+u*2.3;cx.globalAlpha=.55*(1-u);cx.strokeStyle='#fff';cx.lineWidth=5;cx.beginPath();cx.arc(0,0,L+3,a-1.2,r);cx.stroke();cx.globalAlpha=1;cx.rotate(r);cx.fillStyle=OUT;cx.fillRect(3,-2,L+2,4);cx.fillStyle=c;cx.fillRect(4,-1,L,2);cx.fillStyle=c2;if(sw.wt==='staff')cx.fillRect(L,-2,5,5);else cx.fillRect(4,-2,2,4)}
 cx.restore()}
// 기술 그림
function iconOld(k){const id='io'+k.id+(k.evo||'');if(chars[id])return chars[id];const c=mk(20,20),{R,E,P}=pen(c),q=FXC[k.fx],l=tone(q,.5);
 if(k.t==='buff'){P([[10,2],[17,9],[13,9],[13,16],[7,16],[7,9],[3,9]],q);R(9,6,2,9,l);if(k.b.def)P([[4,3],[16,3],[16,11],[10,18],[4,11]],q),R(9,5,2,10,l),R(6,8,8,2,l)}
 else if(k.t==='heal'){R(8,3,4,14,q);R(3,8,14,4,q);R(8,3,1,14,l)}
 else if(k.fx==='slash'){const n=k.hits?3:k.all?2:1;for(let j=0;j<n;j++)for(let i=0;i<13;i++)R(3+i+j*3-(n-1),16-i-(j*2),2,2,i>9?l:q);if(k.all)E(10,10,8,3,q)}
 else if(k.fx==='punch'){R(5,6,10,9,'#f6cfa8');R(5,6,10,2,'#ffe3c7');for(let i=0;i<4;i++)R(5+i*3,9,1,4,'#c98f68');R(4,11,3,4,'#f6cfa8');if(k.all||k.hits){R(1,2,2,2,q);R(16,2,2,2,q);R(1,16,2,2,q);R(16,16,2,2,q)}}
 else if(k.fx==='arrow'){for(let j=0;j<(k.all||k.hits?3:1);j++){const o=(j-(k.all||k.hits?1:0))*5;R(3,10+o,12,1,'#c9945f');P([[14,7.5+o],[18,10.5+o],[14,13.5+o]],'#dfe9f2');R(2,9+o,3,3,'#ff7d66')}}
 else if(k.fx==='fire'){P([[4,13],[16,13],[13,6],[10,1],[7,6]],q);E(10,13,6.5,5,q);E(10,14,3.5,3,'#ffe08a',1);if(k.all)R(2,3,2,2,q),R(16,3,2,2,q)}
 else if(k.fx==='ice'){R(9,2,2,16,q);R(2,9,16,2,q);for(let i=-5;i<6;i++)R(10+i,10+i,1,1,l),R(10+i,10-i,1,1,l);if(k.all)E(10,10,3,3,'#e6fbff',1)}
 else if(k.fx==='bolt'){P([[11,0],[4,11],[9,11],[6,20],[16,7],[11,7],[15,0]],q);R(9,3,2,5,l)}
 else if(k.fx==='holy'){P([[10,1],[12,8],[19,10],[12,12],[10,19],[8,12],[1,10],[8,8]],q);E(10,10,2.5,2.5,'#fff7e6',1)}
 else{E(10,10,7,7,q);E(12,9,5,5,'#3a2a55',1);R(5,6,2,2,l);if(k.all)R(1,2,3,3,q),R(16,15,3,3,q)}
 return chars[id]=outline(c)}
