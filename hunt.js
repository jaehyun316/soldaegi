// ================= 자동 사냥 =================
// 가장 센 넷은 곁에 남고, 나머지는 무리를 지어 지도 곳곳의 잔몹을 잡으러 간다. 보스에게는 덤비지 않는다
const GUARDS=4;let hunt=[],huT=0,huOn=0;
const preyOf=()=>mobs.filter(q=>q.hp>0&&!q.dummy&&!q.boss);
function toggleHunt(){if(!BONE())return;S.auto=S.auto?0:1;huT=0;sfx(S.auto?'up':'ok');huntBtn();save();
 toastOnce(!S.auto?`자동 사냥 끝. ${soulW()}${LORD()?'가':'이'} 돌아온다`:rankFile().length>GUARDS?'자동 사냥 시작! 가장 센 넷은 곁에 남는다':`자동 사냥을 켰다. ${LORD()?'그림자가':'혼이'} 다섯 이상 나와 있어야 사냥을 떠난다`)}
function huntBtn(){const b=$('#huntB');if(!b)return;const bn=!!S&&BONE(),on=!!S&&(bn||!!spKind())&&mode!=='title'&&!$('#hud').hidden;if(b.hidden===on)b.hidden=!on;if(!on)return;const t=bn?`자동 사냥 ${S.auto?'켜짐':'꺼짐'} (H)`:spBtnText();if(b.textContent!==t){b.textContent=t;b.classList.toggle('on',bn?!!S.auto:!(spCd>0))}}
// 목표까지의 걸음 수 지도
// 지나갈 수 있는 칸. 왼쪽 끝 칸을 막아 줄이 다음 줄로 이어지지 않게 한다
function huntPass(){const W=M.w,P=new Uint8Array(W*M.h);for(let y=0;y<M.h;y++)for(let x=1;x<W;x++)P[y*W+x]=wall(x,y)?0:1;return P}
function huntField(P,x,y){const W=M.w,D=new Int16Array(W*M.h).fill(-1),q=[y*W+x];D[q[0]]=0;for(let i=0;i<q.length;i++){const c=q[i],n=D[c]+1;for(const s of[1,-1,W,-W]){const a=c+s;if(a<0||a>=D.length||D[a]>=0||!P[a])continue;D[a]=n;q.push(a)}}return D}
function huntTick(dt){huntBtn();if((huT-=dt)>0)return;huT=.4;const ps=S.auto&&BONE()&&mode==='map'&&!mobs.some(q=>q.boss&&q.ag&&q.hp>0)?preyOf():[];
 const H=ps.length?[...minions.filter(m=>m.cm&&m.cr!=='g'),...rankFile().sort((a,b)=>soulLv(b.id)-soulLv(a.id)).slice(cmBon('g')?12:GUARDS)]:[],S0=new Set(H);for(const m of minions)if(!S0.has(m)&&m.hu){m.hu=0;m.ht=null}huOn=H.length;if(!H.length){hunt=[];return}
 const W=M.w,P=huntPass();
 const L=minions.filter(m=>S0.has(m)),size=Math.max(3,Math.ceil(L.length/ps.length)),K=Math.ceil(L.length/size);hunt.length=Math.min(hunt.length,K);
 for(let k=0;k<K;k++){let h=hunt[k];const T1=L.slice(k*size,(k+1)*size);if(!h||h.e.hp<=0||!mobs.includes(h.e)){const a=T1[0],F=huntField(P,Math.round(a.x),Math.round(a.y)),used=new Set(hunt.map(q=>q?.e)),dist=q=>{const v=F[q.y*W+q.x];return(v<0?999:v)+(used.has(q)?40:0)};const e=ps.reduce((p,q)=>!p||dist(q)<dist(p)?q:p,null);h=hunt[k]={e}}
  h.D=huntField(P,h.e.x,h.e.y);for(const m of T1){m.hu=1;m.ht=h}}}
// 사냥 나간 혼의 걸음. 길을 따라가다가 보이면 달라붙거나 멀리서 쏜다
function huntMove(m,e,far,V,go,dt){const d=Math.hypot(e.px-m.x,e.py-m.y)-reachOf(e),see=clear(m.x,m.y,e.px,e.py);if(see&&d<(far?4.6:2.4)){m.stuck=0;if(!far){const[x,y]=slotAt(e,m.o,1.2+reachOf(e)*.7,.9);if(Math.hypot(x-m.x,y-m.y)>.25)go(m,x,y,V)}return}
 const D=m.ht.D,W=M.w,X=Math.round(m.x),Y=Math.round(m.y),v=D[Y*W+X];if(m.stuck>1.6||v==null||v<0){m.x=hpx/T;m.y=hpy/T;m.stuck=0;return}
 let bx=X,by=Y,b=v;for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=D[(Y+q)*W+X+p];if(c>=0&&c<b){b=c;bx=X+p;by=Y+q}}
 // 한 번에 한 칸씩, 모서리에 걸리지 않게 칸 가운데를 지난다
 if(bx!==X&&Math.abs(m.y-Y)>.3)by=Y,bx=X;else if(by!==Y&&Math.abs(m.x-X)>.3)bx=X,by=Y;go(m,bx,by,V+1.2)}

// ================= 자폭병 =================
// 그림자 폭발: 가진 것 중 가장 약한 열을 적에게 달려가게 해 터뜨린다. 나머지는 그대로 남는다
const BOMBN=10;let bombs=[],boT=0;
function blast(k){const pool=[...rankFile().map(m=>({id:m.id,m})),...(S.souls||[]).map(id=>({id}))];if(!pool.length)return'none';
 const F=huntField(huntPass(),Math.round(hpx/T),Math.round(hpy/T)),at=q=>F[q.y*M.w+q.x],ts=mobs.filter(q=>q.hp>0&&!q.dummy&&pd(q)<10&&at(q)>=0&&at(q)<26).sort((a,b)=>!!b.ag-!!a.ag||pd(a)-pd(b));if(!ts.length)return'far';
 pool.sort((a,b)=>soulLv(a.id)-soulLv(b.id)||!!a.m-!!b.m);const tg=ts.some(q=>q.boss&&q.ag)?ts.filter(q=>q.boss&&q.ag).slice(0,1):ts.slice(0,4),st=stats();
 pool.slice(0,BOMBN).forEach((o,i)=>{let x=hpx/T,y=hpy/T;if(o.m){x=o.m.x;y=o.m.y;minions.splice(minions.indexOf(o.m),1)}else{S.souls.splice(S.souls.indexOf(o.id),1);x+=Math.cos(i*.63)*.7;y+=Math.sin(i*.63)*.5}
  if(Math.hypot(x-hpx/T,y-hpy/T)>12||solid(Math.round(x),Math.round(y))){x=hpx/T;y=hpy/T}bombs.push({id:o.id,x,y,k:o.m?.k||1,t:1,q:1,f:0,l:1,w:0,o:i,up:0,dn:0,iv:0,sh:0,e:tg[i%tg.length],age:-i*.09,sk:k,st,stuck:0})});
 boT=0;sfx('mag');dirty=1;save();return 0}
function bombGo(b){bombs.splice(bombs.indexOf(b),1);const k=b.sk,X=b.x,Y=b.y,R=2.3*(k.rad||1),c=LORD()?'#8a6fe0':'#6fb8ff';burst(X*T+8,Y*T+4,26,c);burst(X*T+8,Y*T+4,12,'#ff7d4a');parts.push({ring:1,big:R*T,x:X*T+8,y:Y*T+8,l:.35,m:.35,c});shake=Math.max(shake,.22);sfx('slam');
 const w=k.p*(b.k||1)*(LORD()?1.25:1)*(MON[b.id].boss?2.5:MON[b.id].elite?1.4:1),go=p=>{const L=mobs.filter(q=>q.hp>0&&Math.hypot(q.px-X,q.py-Y)-reachOf(q)<=R);if(!L.length)return;for(const q of L)q.bs=time;hitWith({...k,sp:0,cl:1,echo:0,p,...(k.drain?{drain:k.drain/BOMBN}:{})},{px:X,py:Y,hp:1,x:Math.round(X),y:Math.round(Y)},b.st)};go(w);if(k.echo)later(.3,()=>{if(mode==='map')go(w*.6)})}
function bombTick(dt){if(!bombs.length)return;if(!BONE()){bombs=[];return}if((boT-=dt)<=0){boT=.25;const P=huntPass(),C=new Map();for(const b of bombs){if(b.e.hp<=0||!mobs.includes(b.e))b.e=mobs.filter(q=>q.hp>0&&!q.dummy&&Math.hypot(q.px-b.x,q.py-b.y)<8).sort((p,q)=>Math.hypot(p.px-b.x,p.py-b.y)-Math.hypot(q.px-b.x,q.py-b.y))[0]||b.e;if(!C.has(b.e))C.set(b.e,huntField(P,b.e.x,b.e.y));b.D=C.get(b.e)}}
 for(const b of[...bombs]){b.age+=dt;if(b.age<0)continue;const e=b.e,live=e.hp>0&&mobs.includes(e),d=Math.hypot(e.px-b.x,e.py-b.y)-reachOf(e);if(live&&d<.95||b.age>4||!live&&b.age>.4){bombGo(b);continue}
  let gx=e.px,gy=e.py;if(!clear(b.x,b.y,e.px,e.py)||solid(Math.round((b.x+e.px)/2),Math.round((b.y+e.py)/2))){const X=Math.round(b.x),Y=Math.round(b.y),v=b.D[Y*M.w+X];let m=v;for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=b.D[(Y+q)*M.w+X+p];if(c>=0&&c<m){m=c;gx=X+p;gy=Y+q}}}
  const q=Math.hypot(gx-b.x,gy-b.y)||1,v=Math.min(q,8.5*dt),sx=(gx-b.x)/q*v,sy=(gy-b.y)/q*v,ok=(x,y)=>!solid(Math.round(x),Math.round(y));if(Math.abs(sx)>.002)b.l=sx<0?1:0;b.w+=dt*12;if(ok(b.x+sx,b.y))b.x+=sx;if(ok(b.x,b.y+sy))b.y+=sy;
  if(Math.random()<dt*22)parts.push({x:b.x*T+8+rnd(-3,3),y:b.y*T-10,vx:rnd(-14,14),vy:rnd(-34,-14),g:30,l:rnd(.15,.35),c:pickOf(['#ffd166','#ff7d4a','#fff1d6']),s:pickOf([1,2])})}}
// 달리는 동안 빨갛게 깜빡인다
function bombDraw(b,ox,oy){boneDraw(b,ox,oy);const X=b.x*T+8-ox,Y=b.y*T-2-oy,u=.5+.5*Math.sin(time*(14+Math.max(0,b.age)*10));if(X<-30||X>VW+30||Y<-30||Y>VH+30)return;const g=cx.createRadialGradient(X,Y,1,X,Y,15);g.addColorStop(0,`rgba(255,90,60,${.25+.5*u})`);g.addColorStop(1,'rgba(255,90,60,0)');cx.fillStyle=g;cx.fillRect(X-15,Y-15,30,30)}
