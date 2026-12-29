// 맵: 글자 격자 + 물건 + 사람 + 몬스터 구역
const SOLID=new Set(['T','~','#','F','r','H','l','X']);
function buildMap(id){const m=MAPDEF[id],W=m.w,H=m.h,g=Array.from({length:H},()=>Array(W).fill(m.fill)),r=rng(m.seed),M={id,w:W,h:H,g,objs:[],npcs:[],exits:[],zones:[],chests:[],bosses:[],...m.p};
  M.r=r;M.at=(x,y)=>x<0||y<0||x>=W||y>=H?'X':g[y][x];M.set=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)g[y][x]=c};
  M.rect=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)M.set(i,j,c)};
  M.blob=(x,y,rx,ry,c)=>{for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(((i-x)/rx)**2+((j-y)/ry)**2<=1+r()*.15)M.set(i,j,c)};
  M.line=(x0,y0,x1,y1,w,c)=>{let x=x0,y=y0;const put=()=>M.rect(x,y,w,w,c);put();while(x!==x1){x+=Math.sign(x1-x);put()}while(y!==y1){y+=Math.sign(y1-y);put()}};
  M.doors=[];M.house=(x,y,w,h,roof,icon,to,name)=>{M.rect(x,y,w,h,'H');const dx=x+(w>>1),dy=y+h-1;M.set(dx,dy,'D');M.doors.push({x:dx,y:dy,to,name,hx:x+w/2,hy:y});M.exits.push({x:dx,y:dy,to,tx:6,ty:7,d:'up'});M.objs.push({k:'house',x,y,w,h,s:houseSprite(w,h,roof,icon),by:(y+h)*T})};
  M.obj=(k,x,y,w=1,h=1)=>{M.rect(x,y,w,h,'H');M.objs.push({k,x,y,w,h,by:(y+h)*T})};
  M.border=(n,c)=>{for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(i<n||j<n||i>=W-n||j>=H-n)g[j][i]=c};
  M.scatter=(c,p,on)=>{for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(g[j][i]===on&&r()<p)g[j][i]=c};
  m.make(M);
  if(M.portal)M.obj('portal',M.portal.x,M.portal.y);
  hideDoors(M);
  // 나무는 물건으로 바꿔서 앞뒤 순서를 맞춘다
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=g[y][x];if(c==='T'){const v=r();M.objs.push({k:m.p.tree||(m.p.pine?'pine':'tree'),v:m.p.tree||m.p.pine?v*3|0:v<.5?0:v<.93?1:2,x,y,w:1,h:1,by:(y+1)*T-1})}if(c==='r')M.objs.push({k:m.p.cave?'crys':'rock',x,y,w:1,h:1,by:(y+1)*T});if(c==='F')M.objs.push({k:'fence',x,y,w:1,h:1,by:(y+1)*T})}
  M.objs.sort((a,b)=>a.by-b.by);return M}
const MAPDEF={
 village:{w:34,h:29,fill:'.',seed:11,p:{n:'태초마을',floor:'green',bgm:'village',amb:'petal'},make(M){
  M.border(2,'T');for(let i=2;i<32;i+=1){if(M.r()<.35)M.set(i,2,'T');if(M.r()<.4)M.set(i,26,'T')}
  M.rect(0,14,34,2,',');M.rect(16,8,2,16,',');M.rect(12,23,14,1,',');M.rect(8,12,1,2,',');M.rect(25,12,1,2,',');M.rect(13,12,8,6,'p');
  M.house(14,3,6,5,'#5f9e6e','chief','in_chief','촌장 집');M.house(6,8,5,4,'#d5604f','inn','in_inn','여관');M.house(23,8,5,4,'#e0a03a','shop','in_shop','두루 상점');M.rect(6,18,5,1,'F');M.rect(6,22,5,1,'F');M.rect(6,19,5,3,'v');M.house(23,18,5,5,'#7b6a94','smith','in_smith','대장간');M.portal={x:19,y:13};
  M.blob(13,20.5,1.9,1.6,'~');M.obj('fountain',16,14,2,2);M.obj('board',20,10,2,1);M.obj('sign',30,13);M.obj('lamp',12,13);M.obj('lamp',21,17);M.obj('lamp',12,23+1);M.obj('lamp',22,12);
  M.rect(28,20,4,1,'F');M.rect(28,24,4,1,'F');for(let y=21;y<24;y++)for(let x=28;x<32;x++)M.set(x,y,'v');
  M.scatter('f',.1,'.');M.scatter('w',.12,'.');
  M.npcs=[['herb',20,20,'down'],['kid',14,17,'right'],['granny',11,16,'down'],['guard',30,16,'left']];
  M.obj('anvil',22,22);M.obj('barrel',22,21);M.exits=M.exits.concat([14,15].map(y=>({x:0,y,to:'dojo',tx:20,ty:y-6,d:'left'})),[14,15].map(y=>({x:33,y,to:'field',tx:1,ty:y+1,d:'right'})))}},
 field:{w:46,h:32,fill:'.',seed:23,p:{n:'초록 들판',floor:'green',bgm:'field',amb:'petal'},make(M){
  M.border(2,'T');M.blob(14,6,3,2.2,'T');M.blob(6,24,2.5,2.5,'T');M.blob(17,25,3,2,'~');M.blob(32,24,3.5,2.5,'T');M.blob(41,16,2,3.5,'T');M.blob(29,7,2,2.5,'T');
  M.rect(23,0,2,32,'~');M.rect(22,8,2,5,'~');M.rect(24,20,2,6,'~');M.scatter('T',.035,'.');M.scatter('r',.012,'.');
  M.rect(0,15,38,2,',');M.rect(36,0,2,17,',');M.rect(22,15,4,2,'b');M.rect(22,26,4,1,'b');M.scatter('f',.09,'.');M.scatter('w',.2,'.');
  M.chests=[{x:4,y:5,i:{potion:2,ether:1}},{x:42,y:28,i:{stone:2},g:120}];M.rect(3,4,3,3,'.');M.rect(41,27,3,3,'.');M.set(20,14,'.');M.obj('sign',35,14);M.rect(15,9,7,6,'.');M.house(16,10,5,4,'#8a6a45','','in_hunt','사냥꾼 오두막');M.set(18,14,',');M.rect(2,12,4,3,'.');M.portal={x:4,y:13};M.rect(8,7,7,6,'.');M.rect(9,7,5,2,'H');M.rect(10,9,3,1,'.');M.set(11,8,'.');M.objs.push({k:'cavein',x:10,y:7,w:3,h:2,by:9*T-1});M.obj('sign',13,10);M.exits.push({x:11,y:8,to:'d1',d:'up',ask:1});
  M.exits=M.exits.concat([15,16].map(y=>({x:0,y,to:'village',tx:32,ty:y-1,d:'left'})).concat([36,37].map(x=>({x,y:0,to:'forest',tx:x-18,ty:32,d:'up'}))));
  M.zones=[{x:4,y:4,w:17,h:24,n:9,t:['slime','slime','rabbit'],max:2},{x:27,y:4,w:16,h:24,n:9,t:['shroom','rabbit','shroom'],max:2}]}},
 dojo:{w:22,h:18,fill:'.',seed:71,p:{n:'훈련장',floor:'green',bgm:'village',amb:'petal'},make(M){
  M.border(2,'T');M.rect(4,4,13,10,'p');M.rect(16,8,6,2,',');for(let x=3;x<18;x++){M.set(x,3,'F');M.set(x,14,'F')}for(let y=4;y<14;y++){M.set(3,y,'F');if(y!==8&&y!==9)M.set(17,y,'F')}
  M.obj('rack',5,4,2,1);M.obj('rack',8,4,2,1);M.obj('spring',14,4,2,1);M.obj('barrel',4,13);M.obj('barrel',16,13);M.scatter('f',.12,'.');M.scatter('w',.15,'.');
  M.dummies=[[6,7],[6,10],[9,7],[9,8],[8,10],[9,11],[10,10],[13,11]];M.npcs=[['hHero',14,7,'down']];
  M.exits=[8,9].map(y=>({x:21,y,to:'village',tx:1,ty:y+6,d:'right'}))}},
 forest:{w:40,h:34,fill:'T',seed:37,p:{n:'속삭이는 숲',floor:'forest',bgm:'forest',amb:'fly',pine:1},make(M){
  M.blob(19,28,5,3,'.');M.blob(10,24,5,3.5,'.');M.blob(7,14,4.5,4,'.');M.blob(18,16,5,4,'.');M.blob(31,24,5.5,4,'.');M.blob(29,13,5,3.5,'.');M.blob(15,6,5,3,'.');
  M.line(18,33,18,16,2,',');M.line(18,16,29,12,2,',');M.line(11,24,18,27,2,'.');M.line(8,14,9,24,2,'.');M.line(7,13,15,16,2,'.');M.line(21,28,31,24,2,'.');M.line(30,23,29,14,2,'.');M.line(8,12,14,6,2,'.');
  M.line(30,11,30,3,1,',');M.rect(28,1,5,2,'H');M.rect(29,3,3,2,',');M.set(29,8,'T');M.set(31,8,'T');M.objs.push({k:'cavein',x:29,y:1,w:3,h:2,by:3*T-1});M.set(30,2,',');
  M.scatter('r',.02,'.');M.scatter('w',.25,'.');M.scatter('f',.05,'.');M.obj('spring',6,13,2,1);
  M.exits=[18,19].map(x=>({x,y:33,to:'field',tx:x+18,ty:1,d:'down'})).concat([{x:30,y:2,to:'mine',tx:5,ty:28,d:'up',gate:'chief'},...[8,9].map(y=>({x:39,y,to:'city',tx:1,ty:y+9,d:'right',gate:'chief'}))]);
  M.chests=[{x:15,y:4,i:{hpotion:2,ether:2},g:200}];M.bosses=[{id:'chief',x:30,y:7}];M.cat={x:34,y:25};M.rect(8,14,2,2,'.');M.npcs=[['hFist',9,14,'left']];M.blob(30,7,4,2.8,'.');M.set(30,10,',');M.set(29,8,'.');M.set(31,8,'.');M.line(30,11,30,3,1,',');M.rect(30,8,10,2,',');M.obj('sign',35,7);M.rect(21,28,3,3,'.');M.portal={x:22,y:29};M.set(34,25,'.');M.set(33,25,'.');M.set(15,4,'.');M.set(15,5,'.');
  M.zones=[{x:5,y:18,w:20,h:12,n:7,t:['wolf','goblin','wolf'],max:2},{x:4,y:4,w:20,h:15,n:7,t:['wolf','wisp','goblin'],max:3},{x:25,y:11,w:12,h:17,n:7,t:['goblin','wisp','goblin'],max:3}];M.rect(0,14,5,2,',');M.exits.push(...[14,15].map(y=>({x:0,y,to:'dcave',tx:28,ty:y+15,d:'left'})))}},
 city:{w:36,h:32,fill:'.',seed:83,p:{n:'마탑도시',floor:'moss',bgm:'city',amb:'fly',tint:1},make(M){
  M.border(2,'T');M.rect(0,17,36,2,'p');M.rect(12,13,12,11,'p');M.rect(17,11,2,21,'p');M.obj('sign',20,28);
  M.blob(6,23,2.6,2.4,'~');M.blob(29.5,23,2.6,2.4,'~');M.rect(10,10,1,18,'~');M.rect(25,10,1,18,'~');M.rect(10,17,1,2,'b');M.rect(25,17,1,2,'b');
  M.house(14,7,7,5,'#5a55a8','','in_tower','마탑');Object.assign(M.objs[M.objs.length-1],{k:'mtower'});M.doors[0].hy=9;
  M.house(3,11,5,5,'#4f6fb0','inn','in_cinn','별빛 여관');M.house(28,11,5,5,'#8a4fa0','shop','in_cshop','마도구 상점');M.rect(5,16,1,1,'p');M.rect(30,16,1,3,'p');
  M.obj('orbpost',12,13);M.obj('orbpost',23,13);M.obj('orbpost',12,23);M.obj('orbpost',23,23);M.obj('orbpost',4,20);M.obj('orbpost',31,20);M.obj('crysO',13,9);M.obj('crysO',22,9);M.obj('crysO',12,11);M.obj('crysO',23,11);M.obj('fountain',17,20,2,2);M.portal={x:21,y:15};
  M.scatter('T',.04,'.');M.scatter('f',.16,'.');M.scatter('w',.1,'.');M.npcs=[['watch',3,19,'up'],['student',20,20,'left'],['scholar',14,21,'right']];
  M.exits=M.exits.concat([17,18].map(y=>({x:0,y,to:'forest',tx:38,ty:y-9,d:'left'})),[17,18].map(y=>({x:35,y,to:'swamp',tx:1,ty:y-1,d:'right'})),[17,18].map(x=>({x,y:31,to:'maze',tx:x+14,ty:1,d:'down'})))}},
 mine:{w:36,h:32,fill:'#',seed:41,p:{n:'버려진 광산',floor:'cave',bgm:'cave',amb:'dust',cave:1,dark:.62,wall:'wcave'},make(M){
  M.blob(6,26,4,3,'_');M.blob(17,25,5,3.5,'_');M.blob(29,24,4.5,4.5,'_');M.blob(27,13,5,3.5,'_');M.blob(14,14,5.5,4,'_');M.blob(6,7,4,3.5,'_');M.blob(29,5,3.5,2.6,'_');
  M.line(6,26,17,25,2,'_');M.line(17,25,29,24,2,'_');M.line(29,24,28,13,2,'_');M.line(15,24,14,14,2,'_');M.line(14,14,27,13,2,'_');M.line(6,8,12,14,2,'_');M.line(29,12,29,5,1,'_');
  M.scatter('r',.035,'_');for(const[x,y,x1,y1]of[[6,26,17,25],[17,25,29,24],[14,14,27,13]])M.line(x,y,x1,y1,1,'_');M.line(29,24,28,13,1,'_');M.line(15,24,14,14,1,'_');M.line(6,8,12,14,1,'_');M.line(29,12,29,5,1,'_');M.rect(4,27,4,2,'_');M.set(5,29,'_');
  M.rect(28,3,3,3,'_');M.set(29,3,'S');M.obj('spring',25,12,2,1);M.rect(24,13,4,1,'_');M.set(28,8,'#');M.set(30,8,'#');
  M.exits=[{x:5,y:29,to:'forest',tx:30,ty:4,d:'down'},{x:29,y:3,to:'sanctum',tx:11,ty:20,d:'up',gate:'crystal'}];
  M.chests=[{x:5,y:6,i:{hpotion:3},g:400},{x:32,y:25,i:{ether:4,ore:2}}];M.rect(5,6,1,3,'_');M.rect(31,25,2,2,'_');M.rect(7,6,2,2,'_');M.npcs=[['hAbyss',8,6,'down']];M.blob(29,8,4,2.8,'_');M.rect(7,25,3,3,'_');M.portal={x:8,y:26};M.bosses=[{id:'crystal',x:29,y:8}];
  M.zones=[{x:10,y:21,w:14,h:8,n:5,t:['bat','skeleton','bat'],max:3},{x:24,y:19,w:9,h:10,n:4,t:['skeleton','golem','bat'],max:3},{x:8,y:10,w:14,h:8,n:5,t:['skeleton','golem'],max:3},{x:3,y:4,w:7,h:6,n:2,t:['golem'],max:2}]}},
 sanctum:{w:23,h:23,fill:'#',seed:53,p:{n:'잿불 성소',floor:'ash',bgm:'cave',amb:'ember',cave:1,dark:.3,wall:'wash'},make(M){
  M.rect(3,3,17,17,'_');M.rect(10,19,3,3,'_');M.set(11,22,'_');M.rect(4,6,3,4,'l');M.rect(16,6,3,4,'l');M.rect(4,13,3,4,'l');M.rect(16,13,3,4,'l');
  for(const y of[5,11,17])for(const x of[8,14])M.obj('pillar',x,y);
  M.exits=[{x:11,y:22,to:'mine',tx:29,ty:4,d:'down'}];M.bosses=[{id:'ember',x:11,y:6}];M.portal={x:9,y:18};M.zones=[{x:7,y:10,w:9,h:8,n:5,t:['imp'],max:3}]}}};
// 건물 안: 13x9 방. 문은 아래 가운데
const room=(id,n,floor,wl,back,make)=>{MAPDEF[id]={w:13,h:9,fill:'_',seed:5,p:{n,floor,bgm:'village',cave:1,room:1,wall:wl},make(M){M.border(1,'#');M.rect(0,0,13,2,'#');M.set(6,8,'_');M.exits=[{x:6,y:8,to:back[0],tx:back[1],ty:back[2],d:'down'}];make(M)}}};
room('in_chief','촌장 집','wood','wwood',['village',17,8],M=>{M.obj('hearth',6,2,2,1);M.obj('shelf',2,2,2,1);M.obj('shelf',9,2,2,1);M.obj('table',2,5,2,1);M.obj('plant',11,2);M.obj('plant',1,7);M.npcs=[['chief',5,4,'down']]});
room('in_inn','여관','wood','wwood',['village',8,12],M=>{M.obj('counter',2,4,3,1);M.obj('goods',2,2,2,1);for(const x of[7,9,11])M.obj('bed',x,2,1,2);M.obj('table',2,6,2,1);M.obj('barrel',5,2);M.npcs=[['inn',3,3,'down'],['mRogue',10,6,'left']]});
room('in_shop','두루 상점','wood','wwood',['village',25,12],M=>{M.obj('counter',5,4,3,1);M.obj('goods',2,2,2,1);M.obj('goods',4,2,2,1);M.obj('goods',8,2,2,1);M.obj('goods',10,2,2,1);M.obj('barrel',1,6);M.obj('barrel',2,7);M.obj('plant',11,7);M.npcs=[['shop',6,3,'down']]});
room('in_tower','마법탑','stone','wstone',['city',17,12],M=>{for(const x of[1,3,8,10])M.obj('shelf',x,2,2,1);M.obj('orb',5,2);M.obj('orb',7,2);M.obj('table',2,5,2,1);M.obj('crysO',10,5);M.obj('crysO',11,6);M.npcs=[['sage',6,3,'down']]});
room('in_cinn','별빛 여관','wood','wstone',['city',5,16],M=>{M.obj('counter',2,4,3,1);M.obj('goods',2,2,2,1);for(const x of[7,9,11])M.obj('bed',x,2,1,2);M.obj('orb',5,2);M.obj('table',9,6,2,1);M.obj('plant',1,7);M.npcs=[['cinn',3,3,'down']]});
room('in_cshop','마도구 상점','stone','wstone',['city',30,16],M=>{M.obj('counter',5,4,3,1);M.obj('goods',2,2,2,1);M.obj('goods',4,2,2,1);M.obj('goods',8,2,2,1);M.obj('goods',10,2,2,1);M.obj('orb',1,5);M.obj('orb',11,5);M.obj('crysO',11,7);M.npcs=[['cshop',6,3,'down']]});
room('in_smith','대장간','soot','wforge',['village',25,23],M=>{M.norug=1;M.glow=[104,40];M.obj('bigforge',5,2,3,1);M.obj('bellows',4,2);M.obj('coal',2,2,2,1);M.obj('trough',8,2,2,1);M.obj('armor',10,2);M.obj('sword1',11,2);M.obj('anvil',6,4);M.obj('bench',1,4,2,1);M.obj('ingot',1,7);M.obj('coal',1,6);M.obj('grind',11,6);M.obj('armor',11,4);M.npcs=[['smith',5,4,'right'],['mSword',9,5,'left']]});
room('in_hunt','사냥꾼 오두막','wood','wwood',['field',18,14],M=>{M.obj('hearth',5,2,2,1);M.obj('bed',2,2,1,2);M.obj('barrel',10,2);M.obj('barrel',11,2);M.obj('table',9,5,2,1);M.obj('plant',1,7);M.npcs=[['mBow',7,4,'down']]});
const PORTALS=['village','city','field','forest','mine','sanctum'];
const mapCache={};const getMap=id=>mapCache[id]||(mapCache[id]=buildMap(id));
// 바닥 그림을 물결 3장으로 미리 그린다
function ground(M){if(M.gr)return M.gr;const r=rng(99),pick=Array.from({length:M.w*M.h},()=>r());
  return M.gr=[0,1,2].map(f=>{const c=mk(M.w*T,M.h*T),{g,R}=pen(c),fl=TILE[M.floor],P=M.path?TILE[M.path]:M.pine?TILE.fpath:TILE.path,q=rng(5);
   for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const k=M.at(x,y),v=pick[y*M.w+x],X=x*T,Y=y*T,D=i=>g.drawImage(i,X,Y),n=[M.at(x,y-1),M.at(x+1,y),M.at(x,y+1),M.at(x-1,y)];
    D(fl[v*4|0]);if(M.room&&!M.norug&&x>=5&&x<8&&y>=5&&y<8){R(X,Y,16,16,'#a8434f');R(X,Y+(y===5?1:15),16,1,'#ffd166');if(y===5||y===7)R(X,Y+(y===5?0:15),16,1,'#7a2f3f');if(x===5)R(X,Y,1,16,'#ffd166');if(x===7)R(X+15,Y,1,16,'#ffd166')}
    if(k==='H'&&(M.at(x-1,y)==='p'||M.at(x+1,y)==='p')&&M.at(x,y+2)==='p')D(TILE.plaza[(x+y)&1]);
    if(k===','||k==='p'){D(k==='p'?TILE.plaza[(x+y)&1]:P[v*2|0]);const gc=M.gc?M.gc:M.pine?'#4f9560':'#7cc46a';n.forEach((a,i)=>{if(!'.fwTrF'.includes(a))return;for(let s=0;s<16;s+=2){const d=1+q()*3|0;i===0?R(X+s,Y,2,d,gc):i===1?R(X+16-d,Y+s,d,2,gc):i===2?R(X+s,Y+16-d,2,d,gc):R(X,Y+s,d,2,gc)}})}
    if(k==='~'||k==='l'){D(TILE[k==='~'?(M.liq?M.liq[0]:'water'):'lava'][(f+x+y)%3]);const e=k==='~'?(M.liq?M.liq[1]:'#e6d3a0'):'#2f2028',e2=k==='~'?(M.liq?M.liq[2]:'#2f7fa5'):'#a83a24';n.forEach((a,i)=>{if(a===k||a==='b'||a==='X')return;i===0?(R(X,Y,16,3,e),R(X,Y+3,16,2,e2)):i===1?R(X+14,Y,2,16,e):i===2?R(X,Y+14,16,2,e):R(X,Y,2,16,e)})}
    if(k==='b'){D(TILE.bridge);if(n[0]==='~')R(X,Y,16,3,'#80532f');if(n[2]==='~')R(X,Y+13,16,3,'#80532f')}
    if(k==='S')D(OBJ.stairs);
    if(k==='v'){R(X,Y,16,16,'#8a5f42');for(let i=0;i<16;i+=5)R(X,Y+i,16,1,'#6e4932');R(X+5,Y+3,5,5,'#5fa95a');R(X+6,Y+2,3,2,'#a5dc82');R(X+7,Y+9,2,3,'#ff9d5a')}
    if(k==='f'){const o=['#ff8f7a','#ffe08a','#f3d9ff'];for(let i=0;i<3;i++){const a=2+((v*97+i*5)%11|0),b=2+((v*53+i*7)%11|0);R(X+a,Y+b+2,1,3,'#3d8a4a');R(X+a-1,Y+b,3,2,o[(i+(v*9|0))%3]);R(X+a,Y+b,1,1,'#fff7e6')}}
    if(k==='w'){const o=M.pine?'#2f6f50':'#4f9e50';for(let i=0;i<4;i++){const a=1+((v*89+i*4)%13|0),b=3+((v*61+i*6)%9|0);R(X+a,Y+b,1,4,o);R(X+a+2,Y+b+1,1,3,o);R(X+a+1,Y+b+2,1,3,M.pine?'#6fb878':'#a5dc82')}}
    if(k==='#'){const w=TILE[M.wall];D(n[2]!=='#'&&n[2]!=='X'?w.face:w.top)}
    else if(M.cave&&n[0]==='#'&&!M.room){R(X,Y,16,4,'#0003')}}
   return c})}
