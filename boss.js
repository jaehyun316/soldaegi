// 보스 암기 패턴. 보스마다 순서가 정해져 있고, 한 순서를 모두 피해야 지쳐서(그로기) 제대로 맞는다.
// 처음 한 바퀴는 위험한 곳을 보여주고, 그 뒤로는 순서도 번호도 알려주지 않는다. 체력이 절반 아래면 순서가 바뀐다.
// hit(dx,dy): 보스에서 본 위치가 위험한가. act: 바닥이 아니라 행동으로 피하는 패턴
const MOVES={
 out:{n:'떨어져!',hit:(x,y)=>Math.hypot(x,y)<=3.5},
 in:{n:'붙어!',hit:(x,y)=>Math.hypot(x,y)>2.1},
 cross:{n:'대각선으로!',hit:(x,y)=>Math.abs(x)<.9||Math.abs(y)<.9},
 diag:{n:'일직선으로!',hit:(x,y)=>Math.abs(x)>=.9&&Math.abs(y)>=.9},
 west:{n:'오른쪽으로!',hit:x=>x<.6},
 east:{n:'왼쪽으로!',hit:x=>x>-.6},
 stop:{n:'멈춰!',act:()=>S.t-moveT<.4},
 run:{n:'계속 움직여!',act:()=>S.t-moveT>.12},
 roll:{n:'굴러!',act:()=>S.t-rollT>.45}};
const CAST=1.25,GAP=.6,GROGGY=5.5,WALL=.15,OPEN=2.4;// 시전, 사이 간격, 빈틈 시간, 평소 피해 배율, 빈틈 피해 배율
let moveT=-9,rollT=-9;
const SEQ={
 chief:[['out','in','out'],['cross','out','stop','in']],
 crystal:[['out','stop','in','cross'],['west','in','out','run','diag']],
 queen:[['east','in','stop','out'],['diag','out','roll','west','in','run']],
 mino:[['out','cross','stop','in','run'],['roll','out','diag','west','in','stop']],
 dragon:[['west','out','stop','east','in'],['out','cross','roll','in','diag','run']]};
// 던전 우두머리는 깊을수록 순서가 길다. 우두머리마다 늘 같은 순서다
for(const d of DUN){const r=rng(7000+(+d[0].slice(1))*131),t=+d[0].slice(1),n=3+Math.floor(((t>14?t-7:t)+1)/3),K=Object.keys(MOVES).slice(0,t<3?7:9),mk1=len=>{const o=[];while(o.length<len){const k=K[r()*K.length|0];if(!o.slice(-2).includes(k))o.push(k)}return o};SEQ[d[0]+'z']=[mk1(n),mk1(n+1)]}
function bossStart(m){m.ph='wait';m.tm=1;m.demo={};m.wind=0}
// 순서가 둘이면 체력 절반에서, 셋이면 3분의 1씩 나눠 바뀐다
const phaseOf=m=>{const n=SEQ[m.id].length;return Math.max(0,Math.min(n-1,Math.floor((1-m.hp/m.mhp)*n+1e-9)))},castOf=m=>(MON[m.id].cast||CAST)*(deadly(m)?1.5:1);
// 어떤 보스든 순서를 하나씩 다 피해야만 다음 순서로, 마지막 순서까지 피해야만 쓰러진다. 화력이 아무리 좋아도 건너뛸 수 없다.
// 지치기(빈틈) 전에는 그 순서의 끝에서 1% 위까지만 깎인다
const floorOf=m=>{if(!SEQ[m.id]?.length)return 0;const n=SEQ[m.id].length,b=Math.floor(m.mhp*(n-1-(m.sq||0))/n);return m.ph==='grog'?b:b+Math.ceil(m.mhp*.01)};
// 지금 선 자리에서 그대로 시작한다. 벽에 붙어서 피할 곳이 없는 패턴이 하나라도 있으면 가장 가까운 트인 자리로 비켜선다
function roomy(X,Y,q){const W=M.w,D=new Map([[Y*W+X,0]]),Q=[[X,Y,0]],need=new Map(q.filter(i=>MOVES[i].hit).map(i=>[i,0]));for(let i=0;i<Q.length;i++){const[x,y,n]=Q[i];for(const[k,v]of need)if(!MOVES[k].hit(x-X,y-Y))need.set(k,v+1);if(n>=6)continue;for(const d in DIR){const a=x+DIR[d][0],b=y+DIR[d][1],k=b*W+a;if(a<0||b<0||a>=W||b>=M.h||D.has(k)||wall(a,b))continue;D.set(k,n+1);Q.push([a,b,n+1])}}for(const v of need.values())if(v<6)return false;return true}
function bossSpot(m,q){const X=Math.round(m.px),Y=Math.round(m.py),c=[];for(let y=-9;y<=9;y++)for(let x=-9;x<=9;x++)c.push([Math.hypot(x,y),X+x,Y+y]);c.sort((a,b)=>a[0]-b[0]);for(const[,x,y]of c)if(!wall(x,y)&&!(x===S.x&&y===S.y)&&route(x,y)&&roomy(x,y,q))return[x,y];return[...m.home]}
function bossCycle(m){m.sq=phaseOf(m);m.show=!m.demo[m.sq]||!!PR?.show;if(m.show)m.roar=time;m.demo[m.sq]=1;m.i=0;m.miss=0;m.wind=0;[m.x,m.y]=bossSpot(m,SEQ[m.id][m.sq]);m.px=m.x;m.py=m.y;m.kx=m.ky=0;burst(m.px*T+8,m.py*T+8,34,'#ffd166');shake=.25;sfx('slam');m.ph='gap';m.tm=1.1;if(m.show&&!m.demo['t'+m.sq]&&(m.demo['t'+m.sq]=1))toast(m.sq?'보스가 분노했다! 순서가 바뀐다. 다시 외우자! 초록은 안전, 빨강은 위험!':'패턴의 순서를 외우자! 초록은 안전, 빨강은 위험! 미리 보여주는 건 이번 한 바퀴뿐이다')}
// 보스가 순서를 진행 중이면 true: 그동안은 쫓아오거나 평타를 치지 않는다
function bossAI(m,dt){const L=SEQ[m.id];if(!L)return false;if(!m.ph)bossStart(m);m.tm-=dt;m.stun=0;if(m.ft>0)m.ft-=dt;const q=L[m.sq||0];
 if(m.ph==='cast'){if(m.tm>0)return true;const k=MOVES[q[m.i]],X=hpx/T-m.px,Y=hpy/T-m.py,bad=k.act?k.act():k.hit(X,Y),st=stats();shake=.3;sfx('slam');blastFx(m,k);const dd=deadly(m);if(allies().length)soulZone(m,k,dd);m.fk=k;m.ft=.55;motStart(m,q[m.i]);
  if(bad&&!seeHero(m)){/* 벽 뒤에 숨으면 맞지는 않지만 피한 것으로 치지 않는다 */m.miss++;m.slip=1;float(hpx+8,hpy-12,'벽 뒤','n')}else if(bad){m.miss++;if(PR){PR.miss++;prBar()}m.slip=1;const d=dd?m.show?Math.max(0,S.hp-1):S.hp:Math.max(1,Math.round(st.mhp*(m.show?.25:MON[m.id].wrath||.55)));if(dd){shake=.8;burst(hpx+8,hpy,60,'#120e1c');burst(hpx+8,hpy,40,'#e0203a');float(hpx+8,hpy-24,'즉사','c');if(m.show)toast('심장이 멎을 뻔했다. 다음번엔 정말로 죽는다!')}S.hp=Math.max(0,S.hp-d);heroFl=.2;combat=5;float(hpx+8,hpy-10,d,'c');sfx('hurt');m.hp=Math.min(m.mhp,m.hp+m.mhp*(m.show?0:.02));dirty=1;if(S.hp<=0){lose();return true}}else float(hpx+8,hpy-12,'피했다!','h');
  m.i++;if(m.i<q.length){m.ph='gap';m.tm=GAP;return true}
  if(!m.miss){m.ph='grog';m.tm=GROGGY;sfx('crit');toast('모두 피했다! 보스가 지쳤다. 지금 공격!');float(m.px*T+8,m.py*T-44,'그로기!','c')}else{m.ph='chase';m.tm=4.5;toast('놓쳤다! 한 순서를 전부 피해야 빈틈이 생긴다')}return true}
 if(m.ph==='gap'){if(m.tm<=0){m.ph='cast';m.tm=castOf(m);sfx('bad');if(deadly(m)){sfx('slam');shake=.3;toast('죽음의 기운이 모인다…! 맞으면 끝이다')}}return true}
 if(m.ph==='grog'){if(m.tm<=0){m.ph='chase';m.tm=2.5}return true}
 if(m.tm<=0){bossCycle(m);return true}return m.ph==='wait'}
const bossDmg=(e,d)=>{if(!SEQ[e.id])return d;const g=e.ph==='grog';if(!g)toastOnce('단단한 기운이 막고 있다. 패턴을 모두 피하면 빈틈이 생긴다');return Math.max(1,Math.round(d*(g?OPEN:WALL)))};
const cellsOf=(m,f)=>{for(let y=-8;y<=8;y++)for(let x=-9;x<=9;x++){const X=Math.round(m.px)+x,Y=Math.round(m.py)+y;if(!'T#XH'.includes(M.at(X,Y)))f(X,Y,X-m.px,Y-m.py)}};
function blastFx(m,k){if(k.act){for(let i=0;i<40;i++)parts.push({x:hpx+8+rnd(-34,34),y:hpy+8+rnd(-24,24),vx:0,vy:rnd(-50,-15),g:40,l:rnd(.25,.5),c:pickOf(['#b58be0','#fff1d6']),s:2});return}
 cellsOf(m,(X,Y,x,y)=>{if(k.hit(x,y)&&Math.random()<.75)parts.push({x:X*T+rnd(2,14),y:Y*T+rnd(2,14),vx:0,vy:rnd(-60,-15),g:60,l:rnd(.25,.55),c:pickOf(['#ff6f3d','#ffb545','#ffe08a']),s:2})})}
// 위험한 칸은 빨강과 빗금, 안전한 칸은 초록. 두 영역이 만나는 곳에는 굵은 선을 긋는다
function drawZone(m,k,ox,oy,a){const D=new Map();cellsOf(m,(X,Y,x,y)=>D.set(X+','+Y,k.hit(x,y)));
 for(const[q,bad]of D){const[X,Y]=q.split(',').map(Number),px=X*T-ox,py=Y*T-oy;if(px<-T||py<-T||px>VW||py>VH)continue;
  cx.globalAlpha=a*(bad?.66:.4);cx.fillStyle=bad?'#ff1f1f':'#2fe07a';cx.fillRect(px,py,T,T);
  if(bad){cx.globalAlpha=a*.55;cx.fillStyle='#5a0a10';for(let i=0;i<16;i+=2)cx.fillRect(px+((i+(Y%2)*8)%16),py+14-i,2,2)}else{cx.globalAlpha=a*.5;cx.fillStyle='#d8ffe6';cx.fillRect(px+7,py+7,2,2)}
  cx.globalAlpha=a;cx.fillStyle='#fff7e6';for(const[dx,dy,ex,ey,ew,eh]of[[1,0,15,0,2,16],[0,1,0,15,16,2]]){const n=D.get((X+dx)+','+(Y+dy));if(n!=null&&n!==bad)cx.fillRect(px+ex,py+ey,ew,eh)}}cx.globalAlpha=1}
function drawCast(ox,oy){for(const m of mobs){if(!m.boss||!SEQ[m.id])continue;const q=SEQ[m.id][m.sq||0],X=m.px*T+8-ox,Y=m.py*T+8-oy;
 // 터진 직후에는 매번 어디가 맞는 곳이었는지 잠깐 보여준다
 if(m.ft>0&&m.fk&&!m.fk.act)drawZone(m,m.fk,ox,oy,Math.min(1,m.ft/.4));
 // 몸과 공격 자국은 바닥 표시 위에 그린다
 drawMotion(m,ox,oy);drawSwipe(m,ox,oy);if(m.ft>0&&m.hp>0)drawMob(m,ox,oy);
 if(m.ag&&m.ph==='cast'){const u=1-m.tm/castOf(m),k=MOVES[q[m.i]];if(m.show&&!k.act){drawZone(m,k,ox,oy,u>.8&&(time*20|0)%2?.75:1);drawMob(m,ox,oy)}
  cx.strokeStyle=m.show?'#ffd166':'#ff7d66';cx.lineWidth=2;cx.beginPath();cx.arc(X,Y,14+(1-u)*46,0,7);cx.stroke();if(deadly(m))drawDeath(m,X,Y,u)}}}
// 첫 바퀴에는 발밑 고리로 지금 자리(행동)가 괜찮은지 알려준다: 초록이면 안전, 빨강이면 맞는다
function drawFooting(ox,oy){const m=mobs.find(m=>m.boss&&m.ag&&m.ph==='cast'&&m.show);if(!m)return;const q=SEQ[m.id][m.sq||0][m.i],k=MOVES[q],bad=k.act?k.act():k.hit(hpx/T-m.px,hpy/T-m.py),X=Math.round(hpx+8-ox),Y=Math.round(hpy+13-oy),c=bad?'#ff3b30':'#3dff8f';
 for(const[s,l]of[[OUT,4],[c,2]]){cx.strokeStyle=s;cx.lineWidth=l;cx.beginPath();cx.ellipse(X,Y,11,6,0,0,7);cx.stroke()}
 const y=Y-46,B=(a,b,w,h)=>{cx.fillStyle=OUT;cx.fillRect(X+a-1,y+b-1,w+2,h+2);cx.fillStyle=c;cx.fillRect(X+a,y+b,w,h)};
 if(q==='stop'){B(-5,0,3,10);B(2,0,3,10)}if(q==='run')for(const s of[-1,1])for(let i=0;i<5;i++)B(s*(4+i)-(s<0?1:0),5-(4-i),2,1+(4-i)*2);if(q==='roll'){cx.strokeStyle=OUT;cx.lineWidth=5;cx.beginPath();cx.arc(X,y+5,6,time*9,time*9+5);cx.stroke();cx.strokeStyle=c;cx.lineWidth=3;cx.beginPath();cx.arc(X,y+5,6,time*9,time*9+5);cx.stroke()}}
// 지쳤을 때만 남은 시간을 보여준다 (몇 번째 패턴인지는 일부러 알려주지 않는다)
function drawPips(m,X,top){if(!SEQ[m.id]||!m.ag)return;
 if(m.ph==='grog'){const w=40*m.tm/GROGGY;cx.fillStyle=OUT;cx.fillRect(X-21|0,top-11|0,42,5);cx.fillStyle='#ffd166';cx.fillRect(X-20|0,top-10|0,w,3);for(let i=0;i<3;i++){const a=time*4+i*2.1;cx.fillRect(X+Math.cos(a)*16|0,top+6+Math.sin(a)*4|0,3,3)}}}
