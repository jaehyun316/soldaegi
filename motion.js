// 보스의 공격 몸짓. 그림만 움직이고 실제 자리와 판정은 그대로다
// 준비 동작은 미리 보여 주는 첫 바퀴에서만 패턴마다 다르다. 그 뒤로는 모두 같은 웅크리기라서, 몸짓만 보고는 다음 패턴을 알 수 없다
const MSTYLE={dragon:'dragon',tdragon:'dragon',ember:'blade',golem:'smash',crystal:'smash',mino:'smash',minoS:'smash',chief:'smash',yeti:'smash',mimic:'smash',ghost:'float',wisp:'float',icewisp:'float',fairy:'float',bat:'float',imp:'float',shadow:'blade',skeleton:'blade',mummy:'blade'};
const rootOf=id=>{let i=id,n=0;while(!MSTYLE[i]&&MON[i]?.of&&n++<4)i=MON[i].of;return i},styleOf=m=>m.sty||(m.sty=MSTYLE[rootOf(m.id)]||'leap');
const motC=m=>m.mc||(m.mc=ESS[m.id]?.c||MON[m.id].col||({smash:'#d8c8a0',float:'#b58be0',blade:'#ffb545',dragon:'#ff6f3d',leap:'#e0c070'})[styleOf(m)]);
const MD=.55,ease=u=>1-(1-u)*(1-u),bump=u=>Math.sin(Math.min(1,Math.max(0,u))*Math.PI);
function motStart(m,k){m.mk=k;m.m0=time;const c=motC(m),X=m.px*T+8,Y=m.py*T+10,st=styleOf(m);
 if(k==='out'||k==='run')for(let i=0;i<26;i++){const a=i*.2417;parts.push({x:X+Math.cos(a)*14,y:Y+Math.sin(a)*8,vx:Math.cos(a)*rnd(60,130),vy:Math.sin(a)*rnd(40,80)-20,g:120,l:rnd(.25,.5),c:pickOf([c,'#fff1d6','#8a7a68']),s:pickOf([2,2,3])})}
 if(st==='dragon'&&k!=='stop'&&k!=='run')for(let i=0;i<34;i++){const a=k==='west'?rnd(2.2,4.1):k==='east'?rnd(-1,1):rnd(0,6.3);parts.push({x:X,y:Y-26,vx:Math.cos(a)*rnd(90,210),vy:Math.sin(a)*rnd(70,150),g:-20,l:rnd(.3,.6),c:pickOf([c,'#ffe08a','#ffb545']),s:pickOf([2,3,4])})}}
// 몸의 모양: x, y 이동, 가로세로 배율, 기울기, 잔상
function motOf(m){const o={x:0,y:0,sx:1,sy:1,r:0,af:0,b:0};if(!SEQ[m.id]||!m.ag)return o;const st=styleOf(m),fl=st==='float',v=(time-(m.m0??-9))/MD;
 if(m.mk&&v>=0&&v<1){const p=bump(v),e=1-ease(v),big=st==='dragon'?.7:1;o.af=e;o.b=e*.5;
  switch(m.mk){
   // 뛰어올랐다가 내리찍기
   case'out':if(v<.12){o.y=-20*big*(1-v/.12)}else{o.sx=1+.32*e;o.sy=1-.28*e}break;
   // 몸을 부풀려 터뜨리는 포효
   case'in':o.sx=o.sy=1+.3*p;o.x=rnd(-1.5,1.5)*e;break;
   // 네 방향으로 번갈아 내지르기
   case'cross':{const q=Math.min(3,v*4|0),[a,b]=[[1,0],[-1,0],[0,1],[0,-1]][q],w=bump(v*4-q);o.x=a*15*w*big;o.y=b*10*w*big;o.r=a*.16*w;break}
   // 비스듬히 두 번 베기
   case'diag':{const q=v<.5?1:-1,w=bump((v*2)%1);o.r=q*.42*w;o.x=q*11*w*big;o.y=-7*w;break}
   // 온몸으로 한쪽을 휩쓸기
   case'west':o.x=-24*p*big;o.r=-.34*p;o.sx=1+.12*p;break;
   case'east':o.x=24*p*big;o.r=.34*p;o.sx=1+.12*p;break;
   // 꼼짝 않고 노려보기
   case'stop':o.sy=1+.12*e;o.b=e;break;
   // 발 구르기 연타
   case'run':{const w=bump((v*3)%1);o.y=-11*w*big;o.sy=1+.1*w-.14*(1-w)*e;o.sx=1+.1*(1-w)*e;break}
   // 제자리에서 한 바퀴 돌아 후려치기
   case'roll':o.sx=Math.cos(v*Math.PI*4)||.05;if(Math.abs(o.sx)<.12)o.sx=.12*Math.sign(o.sx);o.y=-5*p;break}
  if(fl&&m.mk!=='stop')o.y-=6*p;return o}
 if(m.ph==='cast'){const u=1-Math.max(0,m.tm)/castOf(m),k=SEQ[m.id][m.sq||0][m.i];o.b=u*.35;
  if(!m.show||k==='stop'){o.sx=1+.1*u;o.sy=1-.13*u;o.x=rnd(-1,1)*u*1.6;return o}
  switch(k){case'out':o.y=-20*u*u*(st==='dragon'?.7:1);o.sy=1+.1*u;o.sx=1-.06*u;break;case'in':o.sx=o.sy=1-.18*u;break;case'cross':o.x=Math.sin(u*16)*3*u;break;case'diag':o.r=-.2*u;break;case'west':o.x=9*u;o.r=.2*u;break;case'east':o.x=-9*u;o.r=-.2*u;break;case'run':o.y=-Math.abs(Math.sin(u*12))*5*u;break;case'roll':o.sx=1-.45*u;o.r=.1*u}return o}
 if(m.ph==='grog'){o.sy=.9+Math.sin(time*3)*.02;o.sx=1.05;o.r=Math.sin(time*2.2)*.07;o.y=2;return o}
 const w=(time-(m.roar??-9))/.9;if(w>=0&&w<1){const p=bump(w);o.sx=o.sy=1+.22*p;o.x=rnd(-2,2)*p;o.b=p*.7;return o}
 // 쫓아와서 때릴 때
 if(m.wind>0){o.sx=1.07;o.sy=.9;o.r=(Math.cos(m.aa)>0?-1:1)*.12}else if(m.hitT>0){const h=Math.min(1,m.hitT/.2),s=Math.cos(m.aa)>0?1:-1;o.r=s*.24*h;o.sx=1.12;o.x=s*5*h}return o}
// 잔상과 몸. drawMob이 몸을 그릴 자리에서 부른다 (이미 발끝으로 옮겨져 있다)
function motBody(m,s,mt){const put=(a,x,y)=>{cx.save();cx.globalAlpha*=a;cx.translate(Math.round(mt.x*x),Math.round(mt.y*y));cx.rotate(mt.r*x);cx.scale(mt.sx,mt.sy);if(m.dir==='right')cx.scale(-1,1);cx.drawImage(s,-s.width/2|0,-s.height+2);cx.restore()};if(mt.af>.1&&(mt.x||mt.y||mt.r)){put(.18*mt.af,.25,.25);put(.3*mt.af,.6,.6)}put(1,1,1)}
// 터질 때 바닥과 허공에 남는 자국. 실제로 맞는 자리와 같은 모양이다
function drawMotion(m,ox,oy){const v=(time-(m.m0??-9))/MD;if(!m.mk||v<0||v>=1)return;const X=m.px*T+8-ox,Y=m.py*T+8-oy,c=motC(m),e=1-v,st=styleOf(m),q=ease(v);cx.save();cx.lineCap='butt';
 const ring=(r,w,col,a=e)=>{cx.globalAlpha=Math.max(0,a);cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.arc(X,Y,Math.max(1,r),0,7);cx.stroke()};
 const beam=(a,len,w)=>{cx.save();cx.translate(X,Y);cx.rotate(a);const L=len*Math.min(1,v*3.2);for(const[h,col,al]of[[w,OUT,.5],[w*.72,c,.85],[w*.3,'#fffdf0',1]]){cx.globalAlpha=al*e;cx.fillStyle=col;const H=h*(1-v*.6);cx.beginPath();cx.moveTo(8,-H/2);cx.lineTo(L-10,-H/2);cx.lineTo(L,0);cx.lineTo(L-10,H/2);cx.lineTo(8,H/2);cx.fill()}cx.restore()};
 // 초승달 모양 베기
 const arc=(a0,a1,r,w)=>{const E=a0+(a1-a0)*Math.min(1,v*2.4),B=a0+(a1-a0)*Math.max(0,v*1.7-.7);if(Math.abs(E-B)<.02)return;for(const[h,col,al]of[[w,OUT,.45],[w*.7,c,.9],[w*.25,'#fffdf0',1]]){cx.globalAlpha=al*e;cx.strokeStyle=col;cx.lineWidth=h;cx.beginPath();cx.arc(X,Y,r,B,E,a1<a0);cx.stroke()}};
 const crack=(n,R)=>{const r=rng(((m.m0*1000)|0)+7);cx.strokeStyle=OUT;for(let i=0;i<n;i++){let a=i/n*6.283+r()*.4,x=X,y=Y;cx.globalAlpha=e*.9;cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y);for(let j=0;j<4;j++){const L=R/4*Math.min(1,v*4);a+=(r()-.5)*.8;x+=Math.cos(a)*L;y+=Math.sin(a)*L*.85;cx.lineTo(Math.round(x),Math.round(y))}cx.stroke()}};
 switch(m.mk){
  case'out':ring(3.5*T*q,7,c);ring(3.5*T*q*.72,3,'#fffdf0');if(st==='smash'||st==='leap')crack(9,3.4*T);break;
  case'in':for(let i=0;i<3;i++){const z=q-i*.13;if(z>0)ring(2.2*T+z*7*T,6-i,i?c:'#fffdf0')}break;
  case'cross':for(let i=0;i<4;i++)beam(i*Math.PI/2,9*T,T*1.7);break;
  case'diag':for(let i=0;i<4;i++)beam(Math.PI/4+i*Math.PI/2,10*T,T*2.6);break;
  case'west':for(const r of[2,3.6,5.2,6.8])arc(-Math.PI/2,-Math.PI*1.5,r*T,T*(st==='blade'?.9:1.15));break;
  case'east':for(const r of[2,3.6,5.2,6.8])arc(-Math.PI/2,Math.PI/2,r*T,T*(st==='blade'?.9:1.15));break;
  case'stop':{cx.globalAlpha=e*.32;cx.fillStyle='#b58be0';cx.fillRect(0,0,VW,VH);cx.globalAlpha=e;cx.fillStyle='#fffdf0';const y=Y-34,w=46*(1-v*.4);cx.beginPath();cx.moveTo(X-w,y);cx.lineTo(X,y-3*e);cx.lineTo(X+w,y);cx.lineTo(X,y+3*e);cx.fill();ring(10+q*60,3,'#d8b8ff');break}
  case'run':for(let i=0;i<3;i++){const z=v*3-i;if(z>0&&z<1.4){cx.globalAlpha=Math.max(0,1-z/1.4);cx.strokeStyle=i%2?'#fff1d6':c;cx.lineWidth=4;cx.beginPath();cx.ellipse(X,Y+4,z*8*T,z*4.6*T,0,0,7);cx.stroke()}}break;
  case'roll':arc(0,6.28,2.4*T,T*.9);arc(3.14,9.42,4.6*T,T*.8);arc(1.57,7.85,6.6*T,T*.6);break}
 cx.restore()}
// 쫓아와서 후려칠 때의 짧은 베기 자국
function drawSwipe(m,ox,oy){if(!(m.hitT>0)||m.ph==='cast'||m.ph==='gap')return;const u=Math.min(1,m.hitT/.2),X=m.px*T+8-ox,Y=m.py*T+4-oy;cx.save();for(const[w,col]of[[7,OUT],[5,motC(m)],[2,'#fffdf0']]){cx.globalAlpha=u;cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.arc(X,Y,24,m.aa-1.1,m.aa+1.1-2*u*.8);cx.stroke()}cx.restore()}
