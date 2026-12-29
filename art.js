// 모든 그림은 코드로 찍은 도트. 이미지 파일 없음.
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const tone=(c,k)=>{const h=hex(c);return'#'+h.map(v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k))).toString(16).padStart(2,'0')).join('')};
const OUT='#1d1a2b';
function pen(c){const g=c.getContext('2d');return{g,
  R(x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},
  // 3톤 음영이 들어가는 타원
  E(cx,cy,rx,ry,col,flat){const hi=tone(col,.28),lo=tone(col,-.28);for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy>1)continue;const l=dx*.5+dy*.8;g.fillStyle=flat?col:l<-.55?hi:l>.42?lo:col;g.fillRect(x,y,1,1)}},
  P(pts,col){let y0=1e9,y1=-1e9;for(const p of pts){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}g.fillStyle=col;for(let y=Math.floor(y0);y<y1;y++){const xs=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],Y=y+.5;if((a[1]<=Y)!==(b[1]<=Y))xs.push(a[0]+(Y-a[1])*(b[0]-a[0])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)g.fillRect(Math.round(xs[i]),y,Math.max(1,Math.round(xs[i+1])-Math.round(xs[i])),1)}}}}
function outline(c,col=OUT){const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h).data,on=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>0;g.fillStyle=col;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!on(x,y)&&(on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1)))g.fillRect(x,y,1,1);return c}
const flip=c=>{const n=mk(c.width,c.height),g=n.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);return n};

// ---------- 사람 (18x24) ----------
const chars={};
function charSprite(o,dir,f){const k=JSON.stringify(o)+dir+f;if(chars[k])return chars[k];
  if(dir==='left')return chars[k]=flip(charSprite(o,'right',f));
  const c=mk(18,24),p=pen(c),{R,E,P}=p,sk=o.skin||'#f6cfa8',h=o.hair,t=o.top,b=o.leg||'#4a4458',td=tone(t,-.25),tl=tone(t,.2),hd=tone(h,-.25),hl=tone(h,.25),side=dir==='right',up=dir==='up',bob=f?1:0;
  // 망토
  if(o.cape&&!up){R(side?3:3,12,side?4:12,8,tone(o.cape,-.2))}
  // 다리
  if(side){R(f===1?5:6,18,3,4,b);R(f===1?10:9,18,3,f===2?3:4,tone(b,-.2))}
  else{R(5,18,3,f===1?3:4,b);R(10,18,3,f===2?3:4,b)}
  const Y=bob?-0:0;
  // 몸
  if(o.robe){P([[5,12],[13,12],[15,21],[3,21]],t);R(12,14,1,7,td);R(3,20,12,1,td)}
  else{R(5,12,8,7,t);R(11,12,2,7,td);R(5,12,2,5,tl)}
  R(5,17,8,1,o.belt||'#6b4a2e');
  if(side){R(8,13,3,4,td);R(8,17,2,1,sk)}
  else{R(3,12,2,5,t);R(13,12,2,5,td);R(3,17,2,1,sk);R(13,17,2,1,sk)}
  if(o.cape&&up){R(4,12,10,8,o.cape);R(11,12,3,8,tone(o.cape,-.25))}
  if(o.apron&&!up)R(6,14,6,5,'#f3ead6');
  // 머리
  E(9,7.5,6,5.5,h,1);R(4,4,3,2,hl);
  if(o.long)R(3,7,12,up?8:6,h),R(3,12,12,1,hd);
  if(!up){
    if(side){R(7,7,7,5,sk);R(7,5,7,2,h);R(11,8,1,2,OUT);R(6,7,2,3,h);R(12,10,1,1,'#ef9d86')}
    else{R(5,7,8,5,sk);R(5,6,8,1,h);R(5,7,2,1,h);R(11,7,2,1,h);R(6,8,1,2,OUT);R(11,8,1,2,OUT);R(5,10,1,1,'#ef9d86');R(12,10,1,1,'#ef9d86')}
    if(o.beard){R(side?9:6,10,side?5:6,3,o.beard);R(side?11:8,13,2,1,o.beard)}
  }else R(4,10,10,2,hd);
  // 모자
  const H=o.hat,hc=o.hatc||t,hx=tone(hc,-.25),hh=tone(hc,.25);
  if(H==='wiz'){R(2,5,14,2,hx);P([[4,5],[14,5],[11,0],[9,0]],hc);R(5,4,8,1,'#ffd166')}
  if(H==='helm'){E(9,5.5,6,4.5,hc,1);R(4,2,3,2,hh);R(3,6,12,1,hx);if(!up){R(side?12:3,7,2,4,hx);if(!side)R(13,7,2,4,hx)}R(8,0,2,3,o.plume||'#ff6f59')}
  if(H==='hood'){E(9,6.5,6.5,5.5,hc,1);R(4,3,3,2,hh);if(!up){if(side)R(8,6,6,6,sk),R(11,8,1,2,OUT);else R(5,6,8,6,sk),R(5,6,8,1,h),R(6,8,1,2,OUT),R(11,8,1,2,OUT)}}
  if(H==='band'){R(3,5,12,2,hc);R(side?1:14,6,2,3,hx)}
  if(H==='crown'){R(4,4,10,2,hc);R(4,1,2,3,hc);R(8,0,2,4,hc);R(12,1,2,3,hc);R(4,5,10,1,hx);R(8,4,2,1,'#fff7e6')}
  if(H==='halo'){R(5,3,8,1,'#ffe08a');R(8,2,2,3,'#ffd166')}
  if(H==='bun'){E(9,2.5,3,2.5,h,1)}
  if(H==='cat'){P([[4,4],[7,2],[4,0]],h);P([[14,4],[11,2],[14,0]],h)}
  return chars[k]=outline(c)}

// ---------- 몬스터 ----------
const MW=36;
// 'golem:up'처럼 콜론 뒤에 동작을 붙인다 (w1, w2 걷기 / up 팔 들기 / slam 내려찍기)
// NW가 1이면 무기를 빼고 몸만 그린다 (:nw). 무기만 따로 그릴 때는 :wp
let NW=0;
function monSprite(key){if(key.startsWith('shadow')){const q='ms'+JSON.stringify(look());return chars[q]||(chars[q]=recolor(charSprite(look(),'left',0),'#4a3f8a',2))}const k='m'+key;if(chars[k])return chars[k];const[id,fr]=key.split(':'),V=MON[id];if(V&&V.of)return chars[k]=recolor(monSprite(V.of+(fr?':'+fr:'')),V.col,V.big2?2:1);
  const big={dragon:64,chief:46,crystal:52}[id]||32,c=mk(big,big),{R,E,P}=pen(c),D=OUT,W='#fff7e6';if(fr==='wp'){WPART[id]?.d({R,E,P,D});return chars[k]=outline(c)}NW=fr==='nw'?1:0;
  const eye=(x,y,col=D)=>{R(x,y,2,3,col);R(x,y,1,1,W)};
  if(id==='slime'){E(16,21,11,9,'#5fd0a5');R(6,26,20,4,'#3f9f83');R(8,29,16,1,'#3f9f83');R(10,15,4,2,'#d6fff0');eye(11,20);eye(19,20);R(14,24,4,1,D);R(9,23,2,1,'#ff9d8a');R(21,23,2,1,'#ff9d8a')}
  if(id==='rabbit'){P([[9,14],[13,13],[12,1],[9,3]],'#e9d6bd');P([[19,13],[23,14],[23,3],[20,1]],'#e9d6bd');R(10,5,1,7,'#f3a49a');R(21,5,1,7,'#f3a49a');P([[14,11],[18,11],[16,2]],'#ffd166');E(16,24,8,6,'#e0c7a6');E(16,16,8,7,'#f4e6d2');eye(11,15,'#a8263a');eye(19,15,'#a8263a');R(15,19,2,1,'#e0736a');R(10,28,4,2,'#f4e6d2');R(18,28,4,2,'#f4e6d2')}
  if(id==='shroom'){E(16,23,6,7,'#f3e3c3');E(16,12,13,10,'#c0457e');R(4,15,24,3,'#8d2f63');E(9,10,2.5,2,'#ffe3ef',1);E(18,6,3,2,'#ffe3ef',1);E(24,12,2,2,'#ffe3ef',1);eye(12,21);eye(18,21);R(14,26,4,1,D)}
  if(id==='wolf'){E(17,19,10,6,'#6f7a92');P([[25,17],[31,9],[29,20]],'#8d99b3');R(9,23,3,7,'#58627a');R(13,24,3,6,'#6f7a92');R(20,24,3,6,'#58627a');R(24,22,3,8,'#6f7a92');E(9,14,7,6,'#8d99b3');P([[4,10],[9,9],[5,3]],'#8d99b3');P([[10,9],[14,11],[14,4]],'#58627a');R(1,15,6,4,'#c9d1e0');R(1,15,2,1,D);R(3,19,1,2,W);R(6,19,1,2,W);R(6,12,3,2,'#ffd166');R(7,12,1,2,D)}
  if(id==='goblin'||id==='chief'){const s=id==='chief'?1.42:1,q=v=>v*s,g=id==='chief'?'#8a9a3a':'#7fae4c',L=id==='chief'?'#8c2f39':'#8a5a3a';
    R(q(11),q(26),q(3),q(4),g);R(q(18),q(26),q(3),q(4),g);E(q(16),q(22),q(6.5),q(6),L);E(q(8),q(21),q(2.5),q(4),g);E(q(24),q(20),q(2.5),q(4),g);
    P([[q(8),q(9)],[q(8),q(14)],[q(0),q(7)]],g);P([[q(24),q(9)],[q(24),q(14)],[q(31),q(7)]],tone(g,-.25));E(q(16),q(11),q(9),q(7),g);
    R(q(11),q(9),q(3),q(3),'#ffe08a');R(q(18),q(9),q(3),q(3),'#ffe08a');R(q(13),q(10),2,2,D);R(q(18),q(10),2,2,D);R(q(12),q(14),q(8),q(1.5),'#4b2230');R(q(12),q(13.2),2,3,W);R(q(19),q(13.2),2,3,W);
    if(!NW){P([[q(25),q(23)],[q(27),q(23)],[q(30),q(8)],[q(26),q(8)]],'#a8764a');R(q(26),q(9),q(5),q(6),'#7a5230')}
    if(s>1){R(q(9),q(3),q(14),q(3),'#ffd166');for(const x of[9,14.5,20])P([[q(x),q(3)],[q(x+3),q(3)],[q(x+1.5),q(0)]],'#ffd166');R(q(15),q(4),2,2,'#ff6f59')}}
  if(id==='wisp'){P([[7,20],[25,20],[16,1]],'#7fd6e8');E(16,20,9.5,9,'#7fd6e8');E(16,22,6,5.5,'#e8fcff',1);eye(12,19);eye(19,19);R(14,24,4,2,'#2f6f8a')}
  if(id==='bat'){P([[13,14],[1,4],[3,16],[6,14],[8,19],[11,16],[13,20]],'#5d4672');P([[19,14],[31,4],[29,16],[26,14],[24,19],[21,16],[19,20]],'#493559');E(16,16,6,7,'#7d6196');P([[11,11],[15,10],[11,4]],'#7d6196');P([[17,10],[21,11],[21,4]],'#7d6196');R(12,14,3,2,'#ff6f59');R(17,14,3,2,'#ff6f59');R(14,19,1,2,W);R(17,19,1,2,W)}
  if(id==='skeleton'){const b='#ece3cf',d='#b7a98f';E(16,8,7,6.5,b);R(12,13,8,3,b);R(12,7,3,4,D);R(17,7,3,4,D);R(13,8,1,1,'#ff6f59');R(18,8,1,1,'#ff6f59');for(let i=12;i<20;i+=2)R(i+1,14,1,2,D);R(15,16,2,9,d);R(11,17,10,2,b);R(12,20,8,1,b);R(12,22,8,1,b);R(8,17,2,8,b);R(22,17,2,6,b);R(12,25,8,2,d);R(12,26,2,5,b);R(18,26,2,5,b);if(!NW){P([[23,24],[25,24],[27,3],[24,5]],'#a9b9c9');R(21,22,6,2,'#8a5a3a')}}
  if(id==='golem'||id==='crystal'){const s=id==='crystal'?1.6:1,q=v=>v*s,a=id==='crystal'?'#6b6f96':'#8c7f74';const[lx,ly,rx,ry,bd,lh,rh]={w1:[5.5,16,26.5,19.5,0,4,6],w2:[5.5,19.5,26.5,16,0,6,4],up:[6.5,9.5,25.5,9.5,1,6,6],slam:[8.5,22,23.5,22,3,6,6]}[fr]||[5.5,18,26.5,18,0,6,6],arms=()=>{E(q(lx),q(ly),q(4.5),q(8),a);E(q(rx),q(ry),q(4.5),q(8),tone(a,-.12));const fy=fr==='up'?-6:6;E(q(lx),q(ly+fy),q(4.6),q(3.4),tone(a,.1));E(q(rx),q(ry+fy),q(4.6),q(3.4),a)};
    R(q(9),q(24),q(5),q(lh),tone(a,-.2));R(q(18),q(24),q(5),q(rh),tone(a,-.3));if(fr!=='slam')arms();E(q(16),q(17+bd*.6),q(9),q(9-bd*.6),a);E(q(16),q(8+bd),q(6),q(5),tone(a,.12));c.getContext('2d').translate(0,Math.round(q(bd)));
    const e=id==='crystal'?'#ff8bd0':'#ffd166';R(q(12.5),q(7),q(2.5),q(2),e);R(q(17),q(7),q(2.5),q(2),e);R(q(11),q(15),q(4),1,tone(a,-.45));R(q(18),q(20),q(4),1,tone(a,-.45));
    if(s>1){for(const [x,y,w,h]of[[4,12,4,11],[28,12,4,11],[11,6,3,9],[21,6,3,9],[16,3,4,10]]){P([[q(x-w/2),q(y)],[q(x+w/2),q(y)],[q(x+w/4),q(y-h*.75)],[q(x-w/6),q(y-h)]],'#8fe3f2');P([[q(x),q(y)],[q(x+w/2),q(y)],[q(x+w/4),q(y-h*.75)]],'#4fa9cf')}E(q(16),q(17),q(3.5),q(4),'#ff8bd0')}c.getContext('2d').setTransform(1,0,0,1,0,0);if(fr==='slam')arms()}
  if(SPR[id])SPR[id]({R,E,P,D,W,eye});
  if(id==='dummy'){R(14,24,4,7,'#6b432a');R(5,15,22,4,'#8a5a3a');E(16,16,7,10,'#b98352');E(16,7,6,3,'#e0b07a',1);E(16,7,3,1.5,'#b98352',1);E(16,16,4.5,5,'#fff1d6',1);E(16,16,3,3.4,'#d5604f',1);E(16,16,1.2,1.4,'#fff1d6',1);R(10,23,12,2,'#c9a86a');R(10,11,12,1,'#8a5f3a')}
  if(id==='imp'){P([[10,16],[1,7],[4,20]],'#8c2f39');P([[22,16],[31,7],[28,20]],'#6d2230');E(16,21,6,7,'#d3503f');E(16,11,7.5,7,'#e8644c');P([[9,8],[12,5],[8,0]],'#f3e3c3');P([[20,5],[23,8],[24,0]],'#f3e3c3');R(11,10,4,3,'#ffe08a');R(17,10,4,3,'#ffe08a');R(13,11,1,2,D);R(18,11,1,2,D);R(12,15,8,1,D);R(13,16,1,1,W);R(18,16,1,1,W);R(12,27,3,3,'#8c2f39');R(17,27,3,3,'#8c2f39')}
  if(id==='dragon'){const a='#9c3340',b='#e8a15a';P([[24,30],[2,4],[3,22],[8,20],[8,32],[14,28],[20,40]],'#6d2230');P([[40,30],[62,4],[61,22],[56,20],[56,32],[50,28],[44,40]],'#571a28');P([[44,50],[62,56],[60,44],[56,50],[46,42]],a);
    E(32,42,15,16,a);E(32,45,9,12,b);for(let y=38;y<56;y+=4)R(26,y,12,1,tone(b,-.3));E(20,54,6,6,a);E(44,54,6,6,tone(a,-.15));for(const x of[16,20,24,40,44,48])R(x,59,2,3,W);
    P([[26,34],[38,34],[37,18],[27,18]],a);E(32,16,11,9,'#b53d49');P([[22,12],[26,8],[17,0]],'#f3e3c3');P([[38,8],[42,12],[47,0]],'#e0c9a0');E(32,22,8,5,'#c9525a');R(28,21,2,1,D);R(34,21,2,1,D);R(24,13,5,3,'#ffe08a');R(35,13,5,3,'#ffe08a');R(26,13,2,3,D);R(36,13,2,3,D);R(26,25,12,1,D);for(const x of[26,30,33,37])R(x,26,1,2,W);E(32,42,3,3,'#ffd166')}
  return chars[k]=outline(c)}

// ---------- 타일 ----------
const T=16,TILE={};
function tiles(){const r=rng(7);
  const base=(c1,c2,c3,n)=>{const c=mk(T,T),{R}=pen(c);R(0,0,T,T,c1);for(let i=0;i<n;i++){const x=r()*15|0,y=r()*14|0;R(x,y,1,2,c2);if(r()<.5)R(x+1,y+1,1,1,c2);if(r()<.4)R(x+2,y,1,1,c3)}return c};
  for(const [k,a,b,d]of[['green','#7cc46a','#5fa95a','#a5dc82'],['forest','#4f9560','#3d7a53','#72b56e'],['moss','#5a9a8f','#478378','#7ab8a8'],['cave','#6b5b73','#57495f','#83718a'],['ash','#54404a','#43313c','#6e5158']])TILE[k]=[4,7,3,10].map(n=>base(a,b,d,n));
  TILE.path=[5,8].map(n=>base('#e6c48b','#cfa86f','#f4dcab',n));TILE.fpath=[5,8].map(n=>base('#b79a6b','#9c8057','#ccb283',n));
  TILE.plaza=[0,1].map(i=>{const c=mk(T,T),{R}=pen(c);R(0,0,T,T,'#d9c9b0');for(const[y,o]of[[0,0],[8,4]])for(let x=-8;x<16;x+=8){R(x+o,y,7,7,(x+y+i*8)%16?'#e8dac2':'#e1d0b5');R(x+o,y+6,7,1,'#c2ae93')}return c});
  TILE.water=[0,1,2].map(f=>{const c=mk(T,T),{R}=pen(c);R(0,0,T,T,'#3f9fc4');R((2+f*3)%13,3,4,1,'#8fd8e8');R((9+f*3)%13,8,3,1,'#6cc3da');R((4+f*3)%13,13,4,1,'#8fd8e8');return c});
  TILE.lava=[0,1,2].map(f=>{const c=mk(T,T),{R}=pen(c);R(0,0,T,T,'#e2562f');R((2+f*3)%12,3,5,2,'#ffb545');R((9+f*3)%12,9,4,1,'#ffe08a');R((5+f*2)%12,13,5,1,'#ff8a3d');return c});
  TILE.bridge=(()=>{const c=mk(T,T),{R}=pen(c);R(0,0,T,T,'#b07a4a');for(let x=0;x<16;x+=4)R(x,0,1,T,'#80532f');R(0,2,T,1,'#c9945f');return c})();
  const wall=(a)=>({top:(()=>{const c=mk(T,T),{R}=pen(c);R(0,0,T,T,tone(a,-.55));for(let i=0;i<5;i++)R(r()*13|0,r()*14|0,3,1,tone(a,-.45));return c})(),face:(()=>{const c=mk(T,T),{R}=pen(c);R(0,0,T,T,a);R(0,0,T,2,tone(a,.25));for(const[x,y,w]of[[0,3,7],[8,3,7],[-3,8,7],[5,8,7],[13,8,5],[1,13,8],[10,13,6]]){R(x,y,w,4,tone(a,r()*.16-.08));R(x,y+4,w,1,tone(a,-.35))}R(0,14,T,2,tone(a,-.4));return c})()});
  TILE.wcave=wall('#8a7690');TILE.wash=wall('#7a4a4c');TILE.wrock=wall('#8c8576')}
const OBJ={};
function objects(){let c,p;const r=rng(3);
  const tree=(l,big)=>{c=mk(32,40);p=pen(c);p.R(14,28,4,10,'#7a5236');p.R(17,28,1,10,'#573a28');p.E(16,24,12,8,tone(l,-.15));p.E(16,16,13,10,l);p.E(15,9,9,7,tone(l,.08));for(let i=0;i<16;i++){const x=6+r()*20|0,y=5+r()*22|0;p.R(x,y,2,1,r()<.5?tone(l,.28):tone(l,-.25))}return outline(c,'#1c3530')};
  const pine=l=>{c=mk(32,40);p=pen(c);p.R(14,32,4,6,'#5f4030');for(const[y,w]of[[14,8],[23,11],[33,14]]){p.P([[16-w,y],[16+w,y],[16,y-14]],l);p.P([[16+w*.3,y],[16+w,y],[16,y-14]],tone(l,-.22));p.R(16-w+2,y-1,w,1,tone(l,.2))}return outline(c,'#142c2c')};
  OBJ.tree=[tree('#4fa35a'),tree('#66b35a'),tree('#e58e73')];OBJ.pine=[pine('#2f7a62'),pine('#3b8a5e'),pine('#2a6a5c')];
  OBJ.rock=(()=>{c=mk(18,16);p=pen(c);p.E(9,9,7,6,'#a49a92');p.R(5,6,3,1,'#d5ccc3');return outline(c)})();
  OBJ.crys=(()=>{c=mk(18,20);p=pen(c);p.P([[4,18],[9,18],[7,4]],'#8fe3f2');p.P([[8,18],[14,18],[12,1]],'#5fc0dd');p.P([[11,18],[14,18],[12,1]],'#3f8fb8');return outline(c)})();
  OBJ.fence=(()=>{c=mk(16,16);p=pen(c);p.R(0,6,16,2,'#c9945f');p.R(0,11,16,2,'#a8764a');p.R(3,3,3,12,'#d9a86f');p.R(11,3,3,12,'#d9a86f');return outline(c)})();
  OBJ.chest=[0,1].map(o=>{c=mk(18,18);p=pen(c);p.R(2,o?9:5,14,o?8:12,'#b8733c');p.R(2,o?9:10,14,1,'#6b3f22');if(o){p.R(2,3,14,5,'#8a5530');p.R(3,8,12,2,'#2a1a22')}else p.R(2,5,14,2,'#d8924f');p.R(7,o?10:8,4,4,'#ffd166');return outline(c)});
  OBJ.sign=(()=>{c=mk(18,20);p=pen(c);p.R(8,10,3,9,'#80532f');p.R(2,2,14,9,'#c9945f');p.R(4,4,10,1,'#80532f');p.R(4,7,7,1,'#80532f');return outline(c)})();
  OBJ.board=(()=>{c=mk(34,28);p=pen(c);p.R(4,8,3,19,'#80532f');p.R(27,8,3,19,'#80532f');p.R(2,5,30,16,'#a8764a');p.R(4,7,26,12,'#7a5230');p.R(6,8,7,9,'#fff1d6');p.R(15,9,6,7,'#f6d9c0');p.R(23,8,6,8,'#fff1d6');p.R(9,8,1,1,'#ff6f59');p.R(18,9,1,1,'#ff6f59');p.R(26,8,1,1,'#ff6f59');p.R(7,11,5,1,'#a08a72');p.R(7,13,4,1,'#a08a72');p.R(24,11,4,1,'#a08a72');p.P([[0,6],[34,6],[28,1],[6,1]],'#d5604f');return outline(c)})();
  OBJ.fountain=[0,1].map(f=>{c=mk(36,42);p=pen(c);p.E(18,30,16,10,'#cfc4b8');p.E(18,28,13,7,'#3f9fc4',1);p.R(8+f*3,27,5,1,'#a9e4ef');p.R(21-f*2,31,5,1,'#a9e4ef');p.R(16,12,5,17,'#cfc4b8');p.R(19,12,2,17,'#a49a92');p.E(18,13,7,3,'#e0d6ca');p.R(17,4+f,3,8,'#d8f6fb');p.R(12-f,8,2,12+f*3,'#a9e4ef');p.R(23+f,8,2,12+f*3,'#a9e4ef');return outline(c)});
  OBJ.spring=[0,1].map(f=>{c=mk(34,30);p=pen(c);p.E(17,18,15,10,'#8fb7a5');p.E(17,17,12,7,'#7ff0e0',1);p.R(9+f*2,15,5,1,W1);p.R(18,20-f,5,1,W1);p.R(10,3+f,1,4,'#d8fff6');p.R(24,5-f,1,4,'#d8fff6');return outline(c)});
  OBJ.cavein=(()=>{c=mk(48,40);p=pen(c);p.E(24,24,22,20,'#8c8576');p.E(24,30,11,15,'#211c2b',1);p.R(13,39,22,1,'#211c2b');p.R(12,14,3,24,'#7a5230');p.R(33,14,3,24,'#7a5230');p.R(10,12,28,4,'#a8764a');return outline(c)})();
  OBJ.stairs=(()=>{c=mk(16,16);p=pen(c);p.R(0,0,16,16,'#1a1420');for(let i=0;i<4;i++)p.R(i,i*4,16-i*2,3,tone('#a58fb0',-i*.2));return c})();
  OBJ.lamp=(()=>{c=mk(12,30);p=pen(c);p.R(5,9,2,20,'#4b4a5e');p.R(2,2,8,8,'#4b4a5e');p.R(3,3,6,6,'#ffe08a');p.R(1,1,10,1,'#4b4a5e');return outline(c)})();
  OBJ.cat=(()=>{c=mk(18,16);p=pen(c);p.E(10,11,5,4,'#f0a55a');p.E(5,7,4,3.5,'#f7b96f');p.P([[1,5],[4,4],[1,1]],'#f0a55a');p.P([[6,4],[9,5],[9,1]],'#f0a55a');p.R(3,7,1,1,OUT);p.R(6,7,1,1,OUT);p.R(14,4,2,6,'#f0a55a');return outline(c)})();
  OBJ.pillar=(()=>{c=mk(18,40);p=pen(c);p.R(3,4,12,34,'#8a6a68');p.R(11,4,4,34,'#5d4448');p.R(1,1,16,5,'#a88480');p.R(1,34,16,5,'#a88480');for(let y=10;y<32;y+=7)p.R(4,y,10,1,'#5d4448');return outline(c)})()}
const W1='#ffffff',pickC=(l,v)=>l[v*l.length|0];
function indoor(){const r=rng(21);let c,p;TILE.wood=[0,1,2,3].map(i=>{c=mk(T,T);p=pen(c);p.R(0,0,T,T,'#b98352');for(let y=0;y<16;y+=4){p.R(0,y+3,T,1,'#94633a');p.R((i*5+y*3)%16,y,1,3,'#94633a');p.R(r()*10|0,y+1,4,1,'#cb9764')}return c});
 TILE.stone=[0,1,2,3].map(()=>{c=mk(T,T);p=pen(c);p.R(0,0,T,T,'#8a8594');for(const[x,y]of[[0,0],[8,0],[4,8],[12,8],[-4,8]]){p.R(x,y,7,7,tone('#9c97a6',r()*.12-.06))}return c});
 const wl=(q,t)=>{const top=mk(T,T);pen(top).R(0,0,T,T,'#2b2233');const f=mk(T,T);p=pen(f);p.R(0,0,T,T,q);for(let x=0;x<16;x+=8)p.R(x,0,1,T,tone(q,-.12));p.R(0,0,T,2,tone(t,.1));p.R(0,11,T,5,t);p.R(0,11,T,1,tone(t,.3));return{top,face:f}};
 TILE.wwood=wl('#f0ddb8','#8a5a3a');TILE.wstone=wl('#7b7590','#4b4660');
 const O=(k,w,h,f)=>{c=mk(w,h);p=pen(c);f(p);OBJ[k]=outline(c)};
 O('counter',50,22,p=>{p.R(1,3,48,8,'#c9945f');p.R(1,3,48,2,'#e0b07a');p.R(1,11,48,10,'#8a5a3a');for(let x=8;x<48;x+=10)p.R(x,13,1,7,'#6b432a')});
 O('table',34,24,p=>{p.E(17,10,15,8,'#b07a4a');p.R(15,17,4,6,'#6b432a');p.R(9,6,5,4,'#fff1d6');p.R(20,8,4,5,'#d5604f')});
 O('bed',18,34,p=>{p.R(1,2,16,30,'#8a5a3a');p.R(3,5,12,7,'#fff7e6');p.R(3,12,12,17,'#d5604f');p.R(3,12,12,3,'#f0a08e')});
 O('shelf',34,30,p=>{p.R(1,1,32,28,'#7a5230');for(let y=4;y<26;y+=8){p.R(3,y,28,6,'#4b2f1c');for(let x=4;x<30;x+=3)p.R(x,y+(x%2),2,6-(x%2),['#d5604f','#4f86b0','#e0a93a','#5fa95a','#7a4fb0'][(x+y)%5])}});
 O('goods',34,30,p=>{p.R(1,1,32,28,'#7a5230');for(let y=4;y<26;y+=8){p.R(3,y,28,6,'#4b2f1c');for(let x=5;x<29;x+=7){p.R(x,y+2,4,4,['#ff7d66','#6cc3da','#ffd166'][(x+y)%3]);p.R(x+1,y,2,2,'#fff1d6')}}});
 O('forge',34,38,p=>{p.R(2,8,30,29,'#7d746d');p.R(9,0,16,10,'#6a625c');p.R(7,18,20,14,'#2a1a22');p.E(17,29,8,5,'#ff7d3a');p.E(17,31,5,3,'#ffe08a',1);for(let x=4;x<30;x+=7)p.R(x,13,6,1,'#5a524d')});
 O('anvil',20,18,p=>{p.R(2,3,16,5,'#6f7a92');p.R(2,3,16,1,'#a9b9c9');p.R(7,8,6,4,'#58627a');p.R(4,12,12,5,'#7a5230')});
 O('rack',34,30,p=>{p.R(1,18,32,4,'#8a5a3a');p.R(3,20,3,9,'#6b432a');p.R(28,20,3,9,'#6b432a');for(const x of[8,16,24]){p.R(x,3,2,18,'#dfe9f2');p.R(x-2,17,6,2,'#ffd166')}});
 TILE.soot=[0,1,2,3].map(()=>{c=mk(T,T);p=pen(c);p.R(0,0,T,T,'#4d4650');for(const[x,y]of[[0,0],[8,0],[4,8],[12,8],[-4,8]])p.R(x,y,7,7,tone('#5f5763',r()*.16-.1));if(r()<.6)p.R(r()*12|0,r()*12|0,3,2,'#3a343d');return c});TILE.wforge=wl('#6a5a5c','#3f3238');
 OBJ.bigforge=[0,1].map(f=>{c=mk(54,48);p=pen(c);p.P([[14,1],[40,1],[44,18],[10,18]],'#4f4a58');p.R(14,1,26,3,'#6a6474');p.R(2,18,50,29,'#7d746d');for(let y=19,i=0;y<46;y+=6,i++)for(let x=3-(i%2)*5;x<50;x+=11)p.R(Math.max(3,x),y,Math.min(10,51-Math.max(3,x)),5,tone('#8c827a',((x+y)%4-1.5)*.08));p.E(27,34,16,13,'#2a1520',1);p.R(11,35,32,10,'#2a1520');p.E(27,41,14,5,'#e2562f');p.P([[16,43],[22,43],[19,28-f*3]],'#ff7d3a');p.P([[22,43],[33,43],[27,22+f*4]],'#ff9a3d');p.P([[31,43],[38,43],[35,31-f*2]],'#ff7d3a');p.P([[24,43],[31,43],[28,31+f*2]],'#ffe08a');p.R(9,45,36,2,'#4f4a58');p.R(36,36,14,2,'#ff7d3a');p.R(46,36,6,2,'#6f7a92');return outline(c)});
 O('bellows',20,24,p=>{p.P([[2,6],[16,3],[18,12],[2,16]],'#8a5a3a');for(let i=0;i<4;i++)p.R(4+i*3,6,1,9,'#5a3724');p.R(16,6,4,3,'#6f7a92');p.R(4,16,3,7,'#6b432a');p.R(12,14,3,9,'#6b432a')});
 O('coal',34,18,p=>{const q=rng(9);for(let i=0;i<22;i++)p.E(5+q()*24,8+q()*7,3+q()*2,2.5+q()*2,pickC(['#2f2a35','#3f3946','#24202a'],q()));p.R(12,8,2,1,'#ff7d3a');p.R(20,11,2,1,'#ff7d3a')});
 O('trough',34,22,p=>{p.R(1,6,32,14,'#7a5230');p.R(3,8,28,6,'#3f9fc4');p.R(6,9,7,1,'#a9e4ef');p.R(18,11,6,1,'#a9e4ef');p.R(1,16,32,2,'#4b4a5e');p.R(24,1,2,11,'#a9b9c9')});
 O('armor',18,32,p=>{p.R(8,20,3,11,'#6b432a');p.R(4,29,11,2,'#6b432a');p.E(9,14,7,7,'#a9b9c9');p.R(8,8,2,13,'#dfe9f2');p.E(9,5,4.5,4,'#8d99b3');p.R(5,5,8,1,'#3a3440')});
 O('sword1',18,30,p=>{p.R(1,2,16,26,'#6b432a');p.R(3,4,12,22,'#4b2f1c');for(const x of[5,10]){p.R(x,6,2,12,'#dfe9f2');p.R(x-1,18,4,1,'#ffd166');p.R(x,19,2,4,'#a8764a')}});
 O('bench',34,24,p=>{p.R(1,6,32,6,'#a8764a');p.R(1,6,32,1,'#c9945f');p.R(3,12,3,11,'#6b432a');p.R(28,12,3,11,'#6b432a');p.R(5,3,9,3,'#6f7a92');p.R(9,4,2,6,'#80532f');p.R(18,4,3,5,'#dfe9f2');p.R(24,3,6,4,'#c8503f')});
 O('ingot',18,16,p=>{for(const[x,y]of[[1,10],[9,10],[5,5]]){p.R(x,y,8,5,'#ffb545');p.R(x+1,y,6,1,'#ffe08a')}});
 O('grind',20,24,p=>{p.R(3,14,3,9,'#6b432a');p.R(14,14,3,9,'#6b432a');p.E(10,10,7.5,7.5,'#a49a92');p.E(10,10,2,2,'#4b4a5e',1)});
 O('barrel',18,22,p=>{p.E(9,12,7,9,'#a8764a');p.R(2,7,14,1,'#4b4a5e');p.R(2,16,14,1,'#4b4a5e');p.E(9,4,6,2.5,'#c9945f',1)});
 O('plant',18,26,p=>{p.R(5,17,8,8,'#c8703f');p.E(9,10,7,8,'#5fa95a')});
 O('orb',20,28,p=>{p.P([[4,27],[16,27],[13,17],[7,17]],'#7a5230');p.E(10,10,7,7,'#b58be0');p.E(8,8,2.5,2.5,'#fff7e6',1)});
 O('hearth',34,34,p=>{p.R(2,2,30,31,'#a49a92');p.R(0,0,34,4,'#7a5230');p.R(8,12,18,20,'#2a1a22');p.P([[11,31],[23,31],[17,15]],'#ff7d3a');p.P([[14,31],[20,31],[17,21]],'#ffe08a')});
 OBJ.portal=[0,1,2,3].map(f=>{c=mk(22,34);p=pen(c);p.E(11,28,10,5,'#a49a92');p.E(11,15,9,13,'#8f86a8');p.E(11,15,6,10,'#7ff0e0',1);for(let i=0;i<7;i++){const t=f*.4+i*.9;p.R(11+Math.cos(t)*4.5*(i/7+.2),15+Math.sin(t)*8*(i/7+.2),2,2,i%2?'#fff7e6':'#3f9fc4')}return outline(c)});
 O('orbpost',14,34,p=>{p.R(6,12,3,20,'#5d5765');p.R(3,30,9,3,'#5d5765');p.R(4,11,7,2,'#ffd166');p.E(7,6,5,5,'#b58be0');p.E(5.5,4.5,1.8,1.8,'#fff7e6',1)});
 OBJ.mtower=(()=>{const W=116,H=246;c=mk(W,H);p=pen(c);const S1='#8f88b8',cx0=58;
  // 받침과 몸통
  p.P([[6,H-2],[110,H-2],[100,H-58],[16,H-58]],tone(S1,-.12));p.P([[24,H-56],[92,H-56],[82,74],[34,74]],S1);p.P([[72,H-56],[92,H-56],[82,74],[68,74]],tone(S1,-.25));p.P([[26,H-56],[32,H-56],[40,74],[34,74]],tone(S1,.25));
  for(let y=80,i=0;y<H-60;y+=8,i++)for(let x=34-(i%2)*6;x<84;x+=13)p.R(x,y,1,6,tone(S1,-.2));for(let y=86;y<H-60;y+=8)p.R(32,y,52,1,tone(S1,-.16));for(let y=H-52,i=0;y<H-4;y+=8,i++){p.R(14,y,88,1,tone(S1,-.3));for(let x=16+(i%2)*7;x<100;x+=14)p.R(x,y,1,8,tone(S1,-.3))}
  // 띠와 발코니
  for(const[y,w1]of[[H-60,94],[150,76],[108,66],[70,70]]){p.R(cx0-w1/2,y,w1,6,'#5a55a8');p.R(cx0-w1/2,y,w1,2,'#8f88e0');p.R(cx0-w1/2,y+5,w1,2,'#ffd166')}
  // 창문
  for(const[x,y]of[[46,164],[64,164],[55,130],[48,90],[62,90]]){p.R(x-1,y,9,16,'#3a3450');p.R(x,y+2,7,13,'#ffe08a');p.E(x+3.5,y+3,3.5,3,'#ffe08a',1);p.R(x+3,y,1,15,'#3a3450')}
  // 지붕과 수정
  p.P([[20,72],[96,72],[62,18],[54,18]],'#4a4596');p.P([[64,72],[96,72],[62,18],[58,18]],'#37336f');for(let i=0;i<4;i++)p.P([[24+i*18,72],[38+i*18,72],[31+i*18,64]],'#ffd166');p.P([[50,20],[66,20],[58,0]],'#8fe3f2');p.P([[58,20],[66,20],[58,0]],'#4fa9cf');p.R(48,18,20,4,'#ffd166');
  for(const x of[16,92]){p.R(x,H-86,10,30,tone(S1,.05));p.P([[x-3,H-86],[x+13,H-86],[x+5,H-108]],'#4a4596');p.R(x+3,H-78,4,8,'#ffe08a')}
  // 문
  p.R(cx0-13,H-36,26,34,'#3a3450');p.E(cx0,H-36,13,10,'#3a3450',1);p.R(cx0-10,H-33,20,31,'#7a4528');p.E(cx0,H-34,10,7,'#7a4528',1);p.R(cx0-1,H-40,2,38,'#573a28');p.R(cx0-5,H-18,2,3,'#ffd166');p.R(cx0+3,H-18,2,3,'#ffd166');for(const x of[28,80]){p.R(x-1,H-38,10,18,'#3a3450');p.R(x,H-37,8,16,'#8fd8e8');p.R(x+3,H-37,1,16,'#3a3450')}
  const s=mk(W,H-54),q=s.getContext('2d');let y=0;for(const[f,t]of[[0,116],[146,160],[184,H]]){q.drawImage(c,0,f,W,t-f,0,y,W,t-f);y+=t-f}return outline(s,'#241f3a')})();
 OBJ.portalOff=(()=>{c=mk(22,34);p=pen(c);p.E(11,28,10,5,'#a49a92');p.E(11,15,9,13,'#8f86a8');p.E(11,15,6,10,'#3a3450',1);return outline(c)})()}
function houseSprite(w,h,roof,icon){const c=mk(w*T,h*T+12),{R,P,E}=pen(c),W=w*T,H=h*T+12,wt=H-30,wall='#f6e6c8';
  R(4,wt-2,W-8,32,wall);R(4,wt-2,W-8,3,'#c4a582');for(const x of[4,W-7])R(x,wt,3,30,'#8a5a3a');R(4,H-4,W-8,4,'#a49a92');for(let x=6;x<W-8;x+=8)R(x,H-4,1,4,'#7d746d');
  P([[0,wt+2],[W,wt+2],[W-10,3],[10,3]],roof);for(let y=8,i=0;y<wt;y+=6,i++){R(10-(y-3)/(wt-1)*10,y,W-20+(y-3)/(wt-1)*20,1,tone(roof,-.28));for(let x=(i%2)*5+9;x<W-8;x+=10)R(x,y+1,1,5,tone(roof,-.2))}R(9,2,W-18,3,tone(roof,.3));R(0,wt,W,3,tone(roof,-.4));
  R(W-24,0,8,12,'#a49a92');R(W-25,0,10,3,'#7d746d');
  if(icon==='smith'){ // 대장간: 돌벽, 열린 화덕, 굵은 굴뚝
   R(4,wt+3,W-8,H-wt-3,'#77707e');for(let y=wt+4,i=0;y<H-4;y+=6,i++)for(let x=5-(i%2)*4;x<W-6;x+=9){const X=Math.max(5,x);R(X,y,Math.min(8,W-5-X),5,tone('#8f8896',((x*7+y*3)%5-2)*.05))}
   for(const x of[4,W-8])R(x,wt+3,4,H-wt-3,'#4b3626');R(4,wt+2,W-8,3,'#4b3626');R(W-32,0,20,16,'#5d5765');R(W-34,0,24,4,'#45404e');for(let y=6;y<15;y+=4)R(W-32,y,20,1,'#45404e')}
  const dx=(w>>1)*T+1;R(dx-1,H-22,16,20,'#573a28');R(dx,H-21,14,19,'#a5633a');R(dx+7,H-21,1,19,'#7a4528');R(dx+10,H-12,2,2,'#ffd166');
  if(icon==='smith'){R(8,H-23,18,19,'#3a3440');E(17,H-9,8,8,'#2a1a22',1);R(9,H-9,16,5,'#2a1a22');E(17,H-6,7,4,'#ff7d3a');E(17,H-5,4,2.5,'#ffe08a',1);R(8,H-4,18,2,'#5d5765');R(W-25,H-22,18,2,'#4b3626');for(const[x,c]of[[W-23,'#dfe9f2'],[W-17,'#a9b9c9'],[W-11,'#dfe9f2']]){R(x,H-20,2,10,c);R(x-1,H-11,4,1,'#ffd166');R(x,H-10,2,3,'#6b432a')}}
  else for(const x of[11,W-23]){R(x-1,H-21,14,12,'#8a5a3a');R(x,H-20,12,10,'#8fd8e8');R(x+1,H-19,4,3,'#e6fbff');R(x+5,H-20,1,10,'#8a5a3a');R(x,H-15,12,1,'#8a5a3a');R(x-1,H-9,14,2,'#5fa95a');R(x+2,H-10,2,1,'#ff6f59');R(x+8,H-10,2,1,'#ffd166')}
  if(icon){const ix=dx-3,iy=wt-14;R(ix,iy,20,13,'#fff1d6');R(ix,iy,20,1,'#80532f');R(ix,iy+12,20,1,'#80532f');R(ix,iy,1,13,'#80532f');R(ix+19,iy,1,13,'#80532f');const g=c.getContext('2d');
    if(icon==='inn'){R(ix+4,iy+4,2,6,'#8a5a3a');R(ix+4,iy+7,12,3,'#d5604f');R(ix+6,iy+5,4,2,'#fff')}
    if(icon==='shop'){E(ix+10,iy+8,4,3.5,'#ff6f59');R(ix+9,iy+2,3,3,'#8a5a3a')}
    if(icon==='smith'){R(ix+5,iy+3,8,4,'#6f7a92');R(ix+8,iy+7,2,4,'#8a5a3a')}
    if(icon==='temple'){R(ix+9,iy+2,2,9,'#e0a93a');R(ix+6,iy+4,8,2,'#e0a93a')}
    if(icon==='chief'){P([[ix+5,iy+10],[ix+15,iy+10],[ix+10,iy+2]],'#5fa95a')}}
  return outline(c,'#33263a')}
