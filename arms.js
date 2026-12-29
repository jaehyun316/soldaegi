// ================= 무기를 쓰는 몸짓 =================
// 무기를 든 몬스터는 몸과 무기를 따로 그린다: 칼과 몽둥이는 치켜들었다 내려치고, 활은 시위를 당겼다 놓고, 지팡이는 들어 올려 빛을 모은다
// p: 손의 위치, l: 무기 길이, w: 원래 그림의 너비
const WPART={
 skeleton:{p:[24,23],l:20,w:32,d({R,P}){P([[23,24],[25,24],[27,3],[24,5]],'#a9b9c9');R(21,22,6,2,'#8a5a3a')}},
 goblin:{p:[26,22],l:15,w:32,d({R,P}){P([[25,23],[27,23],[30,8],[26,8]],'#a8764a');R(26,9,5,6,'#7a5230')}},
 chief:{p:[37,31],l:21,w:46,d({R,P}){const q=v=>v*1.42;P([[q(25),q(23)],[q(27),q(23)],[q(30),q(8)],[q(26),q(8)]],'#a8764a');R(q(26),q(9),q(5),q(6),'#7a5230')}},
 mino:{p:[29,21],l:18,w:32,d({R,P}){R(28,6,2,20,'#7a5230');P([[26,5],[31,5],[31,13],[26,11]],'#c3cedb')}},
 ember:{p:[28,22],l:20,w:32,d({R}){R(27,3,2,21,'#ffb545');R(28,3,1,21,'#ff6f3d');R(25,20,6,2,'#c9a06a');R(27,22,2,5,'#4a3f52')}}};
// 무기 종류: bow, orb(지팡이), 그 밖에는 휘두르는 무기의 주인 이름
function wpOf(id){id=soulBase(id);for(let i=id,n=0;i&&n<5;i=MON[i]?.of,n++){if(ARM[i])return{k:ARM[i][0],c:ARM[i][1]};if(WPART[i])return MON[id].heavy?null:{k:'arm',b:WPART[i]}}return null}
const lerpA=(a,b,u)=>a+(b-a)*u,WHIT=.32;
// w: 준비(0~1), h: 때린 뒤(0~1). 하나만 넘긴다
function armPose(w,h){if(w!=null){if(w<.68){const u=ease(w/.68);return{a:.85*u,x:1.5*u,y:-1.5*u,t:0}}const u=(w-.68)/.32;return{a:lerpA(.85,-1.65,u*u),x:lerpA(1.5,-11,u),y:lerpA(-1.5,0,u),t:u}}
 if(h<.35){const u=h/.35;return{a:lerpA(-1.65,-2.1,u),x:-11.5,y:1.5*u,t:1-u}}const u=ease((h-.35)/.65);return{a:lerpA(-2.1,0,u),x:lerpA(-11.5,0,u),y:1.5*(1-u),t:0}}
const bowC={};function bowArt(c1){if(bowC[c1])return bowC[c1];const c=mk(12,34),g=c.getContext('2d'),R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(x,y,w,h)};for(const[x,y,w,h]of[[4,7,4,4],[2,9,4,5],[1,12,4,10],[2,20,4,5],[4,23,4,4]])R(x,y,w,h,OUT);for(const[x,y]of[[5,8],[6,8],[4,9],[3,10],[3,11],[2,13],[2,14],[2,15],[2,16],[2,17],[2,18],[2,19],[2,20],[3,21],[3,22],[4,23],[5,24],[6,24]])R(x,y,2,1,c1);return bowC[c1]=c}
// 왼쪽을 보는 그림 기준. spr(접미사)로 몸과 무기 그림을 얻는다. aim은 겨누는 각도
function drawArmed(wp,spr,w,h,aim,sh){const b=spr(':nw'),W=b.width,H=b.height,z=W/(wp.b?.w||32),L=-W/2|0,Tp=-H+2,at=(x,y)=>[L+x*z,Tp+y*z];
 if(wp.k==='arm'){const p=armPose(w,h),q=spr(':wp'),[X,Y]=at(...wp.b.p),PX=X+p.x*z,PY1=Y+p.y*z;if(w!=null&&w<.68)cx.drawImage(b,L,Tp);else{cx.save();cx.translate(-1.5*z,0);cx.drawImage(b,L,Tp);cx.restore()}
  // 휘두른 자국
  if(p.t>.05){cx.save();cx.globalAlpha*=.75*Math.min(1,p.t*1.6);cx.strokeStyle=sh?'#cfc6ff':'#fff7e6';cx.lineCap='butt';const r=wp.b.l*z,e=p.a-1.57;for(const[k,lw]of[[.96,3*z],[.78,1.5*z]]){cx.lineWidth=lw;cx.beginPath();cx.arc(PX,PY1,r*k,e,Math.min(-.75,e+1.9*p.t+.25));cx.stroke()}cx.restore()}
  cx.save();cx.translate(PX,PY1);cx.rotate(p.a);cx.drawImage(q,L-X,Tp-Y);cx.restore();return}
 if(wp.k==='bow'){const u=w!=null?ease(Math.min(1,w/.75)):0,pull=w!=null?7*u:Math.sin(h*26)*2*(1-h),[X,Y]=at(4,16);cx.drawImage(b,L,Tp);cx.save();cx.translate(X,Y);cx.rotate(aim);cx.scale(z,z);cx.translate(w!=null?-2*u:-2+2*h,0);cx.drawImage(bowArt(sh?'#8a7fd8':'#c8854a'),-4,-16);cx.strokeStyle='#a8967e';cx.lineWidth=1;cx.beginPath();cx.moveTo(3.5,-7);cx.lineTo(3.5+pull,.5);cx.lineTo(3.5,8);cx.stroke();
  if(w!=null){const t=3+pull;cx.drawImage(arrowSpr(Math.PI,FLET[wp.c]||wp.c),Math.round(t-5)-9,-9)}cx.restore();return}
 const u=w!=null?ease(w):1-h,a=w!=null?.12*u:-.75*Math.sin(Math.min(1,h*1.3)*Math.PI),[X,Y]=at(5,22);cx.drawImage(b,L,Tp);cx.save();cx.translate(X-(w!=null?0:3*z*Math.sin(h*Math.PI)),Y-5*z*(w!=null?u:1-h));cx.rotate(a);cx.scale(z,z);const R=(x,y,ww,hh,c)=>{cx.fillStyle=c;cx.fillRect(x-5,y-22,ww,hh)};R(3,9,4,20,OUT);R(4,10,2,18,sh?'#6a5fb8':'#8a5a3a');R(1,3,8,8,OUT);R(2,4,6,6,wp.c);R(3,5,2,2,'#ffffff');
 const r=w!=null?4+11*u:6+16*h,g=cx.createRadialGradient(0,-15,1,0,-15,r);g.addColorStop(0,w!=null?'#ffffff':wp.c);g.addColorStop(.35,wp.c);g.addColorStop(1,wp.c+'00');cx.globalAlpha*=w!=null?.35+.5*u:.8*(1-h);cx.fillStyle=g;cx.fillRect(-r,-15-r,r*2,r*2);cx.restore()}
// 몬스터의 지금 몸짓. 무기가 없거나 쉬는 중이면 null
const armNow=m=>{if(!(m.wind>0||m.hitT>0)||m.boss&&m.ph&&m.ph!=='chase')return null;return wpOf(m.id)};
const aimOf=a=>clamp(-Math.atan2(Math.sin(a),Math.abs(Math.cos(a))),-1.1,1.1);
function mobArmed(m,wp){const w=m.wind>0?clamp(1-m.wind/(m.boss?.45:.42),0,1):null;drawArmed(wp,q=>monSprite(m.id+q),w,w==null?clamp(1-m.hitT/WHIT,0,1):null,aimOf(m.aa||0))}
// 가늘고 긴 화살. 돌려 그리면 번지므로 각도마다 점을 찍어 만들어 둔다. 촉과 깃에는 어두운 테두리를 둘러 눈밭에서도 보인다
const ARN=48,arC={};
function arrowSpr(a,c){const n=((Math.round(a/6.28319*ARN)%ARN)+ARN)%ARN,k=n+c;if(arC[k])return arC[k];const C=Math.cos(n/ARN*6.28319),D=Math.sin(n/ARN*6.28319),s=mk(19,19),g=s.getContext('2d'),dot=(t,w,q)=>{g.fillStyle=q;g.fillRect(9+Math.round(C*t-D*w),9+Math.round(D*t+C*w),1,1)};
 for(const[t,w]of[[4,0],[5,0],[3.4,.9],[3.4,-.9]])dot(t,w,'#e8f0f6');for(const w of[-.9,.9])dot(-5,w,c);outline(s,OUT);
 for(let t=-5;t<=3;t+=.5)dot(t,0,'#b5773c');return arC[k]=s}
const FLET={'#fff7e6':'#ff7d66','#dff6ff':'#5fa8e0'};
function drawArrow(X,Y,a,c){cx.drawImage(arrowSpr(a,FLET[c]||c),Math.round(X)-9,Math.round(Y)-9)}
// ---------- 하늘에서 떨어지는 화살 ----------
// [화살 수, 깃 색, 크기]. 하늘로 쏘아 올린 뒤 범위 안에 비스듬히 쏟아져 땅에 꽂힌다
const RAINF={rain:[26,'#8fd8ff',1],skyhu0:[40,'#ffe95c',1],skyhu2:[1,'#8fd8ff',5]},RAINT=.34,FA=1.25;
function arrowRain(k,t){const[n0,c,z]=RAINF[k.id],R=2.3*(k.rad||1),n=z>1?1:Math.round(n0*Math.min(2,(k.rad||1)**2)),X=t.px,Y=t.py;for(let i=0;i<(z>1?1:5);i++)parts.push({fall:1,up:1,x:hpx+8+i*4-8,y:hpy,c,z:Math.min(2,z),l:.2,m:.2});
 for(let i=0;i<n;i++){const a=rnd(0,6.28),q=n<2?0:Math.sqrt(Math.random())*R,x=X+Math.cos(a)*q,y=Y+Math.sin(a)*q*.9,d=n<2?.02:rnd(0,.26);if(n>1&&solid(Math.round(x),Math.round(y)))continue;later(d,()=>parts.push({fall:1,x:x*T+8,y:y*T+(n<2?8:12),c,z,l:.85,m:.85}))}
 if(z>1)later(RAINT,()=>{shake=.4;sfx('slam');burst(X*T+8,Y*T+8,50,c);for(const q of[1,.6])parts.push({ring:1,big:R*T*q,x:X*T+8,y:Y*T+8,l:.45,m:.45,c})})}
let bigA=null;const bigArrow=()=>{if(bigA)return bigA;const c=mk(25,66),p=pen(c);p.R(10,8,5,42,'#c9945f');p.R(10,8,2,42,'#e6b980');p.P([[10,2],[2,10],[2,24],[10,17]],'#8fd8ff');p.P([[15,2],[23,10],[23,24],[15,17]],'#5fa8e0');p.P([[3,44],[22,44],[12.5,64]],'#dfe9f2');p.P([[13,44],[22,44],[13,64]],'#a9b8c8');return bigA=outline(c)};
// 거대한 화살은 똑바로 떨어져 땅에 깊이 박힌다
function drawBigFall(p,ox,oy){const s=bigArrow(),u=p.m-p.l,F=.32,x=Math.round(p.x-ox),y=Math.round(p.y-oy),h=u<F?(1-u/F)*230:Math.sin((u-F)*50)*Math.max(0,3-(u-F)*20),S1=u<F?s.height:s.height-10;cx.save();cx.globalAlpha=.4*Math.min(1,u/F);cx.fillStyle='#0b1a22';cx.beginPath();cx.ellipse(x,y,u<F?22*u/F:18,u<F?9*u/F:7,0,0,7);cx.fill();cx.globalAlpha=u<F?1:Math.min(1,p.l/.25);if(u<F){cx.fillStyle='rgba(190,232,255,.5)';for(const[d,w]of[[-9,2],[0,4],[8,2]])cx.fillRect(x+d,y-h-s.height-50,w,54)}cx.drawImage(s,0,0,s.width,S1,Math.round(x-s.width/2),Math.round(y-h-S1),s.width,S1);cx.restore()}
function drawFall(p,ox,oy){if(p.z>1&&!p.up)return drawBigFall(p,ox,oy);const s=arrowSpr(p.up?-1.57:FA,p.c),z=p.z,w=s.width*z,u=p.m-p.l;let x=p.x-ox,y=p.y-oy;cx.save();cx.imageSmoothingEnabled=false;
 if(p.up)y-=u/p.m*170;else{const F=.24,r=6*z;/* 촉이 땅에 닿도록 몸통을 뒤로 물린다 */if(u<F){const h=(1-u/F)*190;cx.globalAlpha=.3*u/F;cx.fillStyle='#0b1a22';cx.beginPath();cx.ellipse(x,y,4*z,1.8*z,0,0,7);cx.fill();cx.globalAlpha=1;x-=h*Math.cos(FA)/Math.sin(FA);y-=h;cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=z;cx.beginPath();cx.moveTo(x-Math.cos(FA)*r*2,y-Math.sin(FA)*r*2);cx.lineTo(x-Math.cos(FA)*r*4.5,y-Math.sin(FA)*r*4.5);cx.stroke()}else{cx.globalAlpha=Math.min(1,p.l/.25);if(!p.hit){p.hit=1;for(let i=0;i<3;i++)parts.push({x:p.x,y:p.y,vx:rnd(-35,35),vy:rnd(-50,-15),g:160,l:rnd(.15,.3),c:'#e8dcc0',s:1})}x+=Math.sin((u-F)*60)*Math.max(0,1.5-(u-F)*12)}x-=Math.cos(FA)*r;y-=Math.sin(FA)*r}
 cx.drawImage(s,Math.round(x-w/2),Math.round(y-w/2),w,w);cx.restore()}
