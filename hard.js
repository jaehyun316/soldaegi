// 태양 사막과 재의 왕좌 사이의 사냥터 열 곳. 열 번째 끝에 잿불룡 바르칸의 왕좌가 있다. 몬스터는 언제나 주인공보다 레벨이 높고, 곳마다 다른 위험이 있다
// hz: rain 운석, bolt 낙뢰, mist 독안개, wave 해일, wind 돌풍, slow 느린 시간 / 특성: boom 터지며 죽음, rev 한 번 되살아남, rage 동료가 죽으면 날뜀, mir 피해 반사
const HGR=[
 ['잿빛 협곡','stone','#6a4a48','#7a3f36','l',.3,'ember',{rain:1.5},'하늘에서 불붙은 바위가 떨어진다',
  [['wolf','잿불 늑대','#ff7a4a',{poison:0}],['golem','용암 골렘','#a8442f',{}],['worm','화산 벌레','#c86a3a',{boom:1}]],['worm','협곡의 포식자 우르간','#d8482a','대지를 삼키는 입'],'용암 심장석','#ff6a3a',['burnc','am']],
 ['천둥 고원','stone','#5a6a8a','#4a5470','~',.25,'dust',{bolt:2.4},'서 있는 자리에 벼락이 꽂힌다. 멈추지 말 것',
  [['deer','번개 사슴','#8fb8ff',{far:'#ffe95c'}],['icewisp','폭풍 정령','#c0a0ff',{far:'#ffe95c'}],['yeti','고원 설인','#8a9ac0',{rage:1}]],['deer','뇌록왕 에클라르','#ffe05a','만 갈래 벼락'],'벼락 뿔','#ffe95c',['aspd','critd']],
 ['숨 막히는 숲','moss','#3f5a3a','#4a5a34','~',.42,'fly',{mist:5},'안개를 마시면 중독된다. 독 저항이 없으면 오래 버틸 수 없다',
  [['shroom','포자 거인','#8a4fc0',{boom:1,poison:.4}],['snake','썩은 구렁이','#6f8f2a',{poison:.5}],['mandra','비명 뿌리','#4f7f3a',{poison:.35,rage:1}]],['queen','썩은 숲의 어머니','#7a5fa0','시든 왕관'],'검은 포자','#8fae3f',['poisonc','hpr']],
 ['가라앉은 신전','stone','#3a5a6a','#34505f','~',.36,'snow',{wave:3.8},'해일이 길을 휩쓴다. 옆으로 비켜야 산다',
  [['toad','심해 두꺼비','#2f7f8f',{poison:.3}],['ghost','익사한 사제','#7fc8d8',{far:'#7fe0f0',rev:1}],['snake','심해 뱀','#3f6fc0',{drain:.3}]],['toad','심연의 입 마고라','#1f4f7f','바다의 바닥'],'심해 진주','#7fe0f0',['mpr','dr']],
 ['거울 동굴','stone','#8a7fb0','#6a5f96','r',.3,'snow',{},'이곳의 몬스터를 때리면 나도 아프다',
  [['golem','거울 골렘','#c0b8e8',{mir:1}],['mimic','수정 미믹','#e0a0f0',{mir:1}],['wisp','깨진 빛','#d8f0ff',{mir:1,far:'#dff6ff'}]],['crystal','천 개의 얼굴 미라주','#e0c8ff','거울 파편'],'깨진 거울','#dff6ff',['thorn','pen']],
 ['피의 전장','stone','#5a2f34','#5a3036','l',.36,'ember',{rain:3.4},'하나를 죽이면 나머지가 미쳐 날뛴다',
  [['skeleton','피의 해골 기사','#c83a3a',{rage:1}],['minoS','전장의 도살자','#8f2a2a',{rage:1}],['goblin','광기 고블린','#b04a2a',{rage:1,drain:.4}]],['mino','도살왕 카르고스','#a01f1f','백만의 비명'],'굳은 피','#c0303a',['drain','crit']],
 ['부서진 하늘섬','stone','#c8b890','#a08a60','~',.08,'petal',{wind:4.2,bolt:4.6},'돌풍이 몸을 밀어낸다',
  [['bat','하늘 가오리','#8fc8f0',{drain:.3}],['fairy','바람 칼날','#f0e0a0',{far:'#fff7c0'}],['whelp','폭풍 새끼 용','#6f9fd8',{far:'#a9d8ff',rage:1}]],['dragon','천공룡 세레네','#7fb8f0','하늘의 무게'],'구름 비늘','#a9d8ff',['eva','move']],
 ['영원한 밤','stone','#2a2440','#241f3a','r',.86,'dust',{mist:9},'앞이 거의 보이지 않는다. 쓰러뜨려도 다시 일어난다',
  [['skeleton','밤의 기사','#4a4f8a',{rev:1}],['ghost','굶주린 어둠','#3a2f6a',{rev:1,far:'#8a6fe0',drain:.4}],['mummy','이름 없는 왕족','#5a4f6a',{rev:1,rage:1}]],['ghost','밤 그 자체 녹스','#5a3fb0','별이 꺼지는 소리'],'밤의 조각','#6a5fc0',['bossd','hpp']],
 ['멈춘 시간의 폐허','stone','#7a7050','#5f573e','r',.34,'dust',{slow:1.6,bolt:3.6},'시간이 느리게 흘러 기술이 늦게 돌아온다',
  [['minoS','태엽 파수병','#c0a040',{rev:1,mir:1}],['golem','시간을 먹은 돌','#8f8a5a',{rev:1}],['ghost','어제의 나','#a0b8c0',{rage:1,far:'#e0d090'}]],['golem','멈춘 거인 크로노돈','#d0b050','영원의 한순간'],'멈춘 톱니','#e0c060',['aspd','loot']],
 ['세상의 끝','stone','#3a3040','#2a2030','l',.5,'ember',{rain:1.8,bolt:3.2,wind:7,slow:1.35},'모든 것이 여기서 끝난다',
  [['ember','공허의 파수장','#7a4fc0',{rage:1,rev:1}],['whelp','공허룡의 새끼','#5a3f9a',{far:'#c06fff',boom:1,rage:1}],['imp','끝을 보는 눈','#c04f9a',{far:'#ff6fc0',mir:1,poison:.4}]],['dragon','공허룡 니르','#8a4fe0','마지막 페이지'],'끝의 조각','#c06fff',['amp','bossd','hpp']]];
const HID=i=>'x'+(i+1),HX=Object.fromEntries(HGR.map((h,i)=>[HID(i),i])),HMAT=new Set(),HBT={};
HGR.forEach(([n,fl,fc,wc,liq,dark,amb,hz,warn,mobs3,bs,mn,mc,mf],i)=>{const id=HID(i),k=i+1,lv=115+k*4,F='hf'+k,W='hw'+k,mat='hm'+k;
 HMAT.add(mat);ITEMS[mat]={n:mn,sell:1100+260*k,d:n+'의 몬스터가 떨어뜨린다',c:mc};MATS[mat]=[lv+4+k*2,mf,mn.split(' ').pop()];
 mobs3.forEach(([of,mn2,col,x],j)=>{const m=id+'abc'[j],o=MON[of];MON[m]={n:mn2,of,col,lv,scale:2+k,elite:1,hz:id,xpx:1.4+.22*k,xp:4,hp:(4.2+.72*k)*[.9,1.25,1][j],a:4.6+.12*k,d:1.5+.03*k,s:Math.min(1.7,Math.max(.8,o.s)+.03*k),heavy:o.heavy,link:1,eye:8,gx:2+.4*k,far:0,poison:0,drain:0,...x,drop:[['xpotion',.1],['xether',.08],['ore',.6],[mat,.3]]};
  if(x.far)MON[m].heavy=0;const fx=mf[j%mf.length];ESS[m]={p:.012,c:col,dun:id,f:{am:Math.round(lv*1.15+k*6),hp:260+60*k,[fx]:+((fx==='am'?20+4*k:(FXV[fx]||.05)*(1.6+.12*k))).toFixed(3)}}});
 const z=id+'z',[bof,bn,bcol,big]=bs;MON[z]={n:bn,of:bof,col:bcol,big2:bof!=='crystal'&&bof!=='dragon'||k===10,lv:lv+6,scale:5+k,boss:1,elite:1,hz:id,xpx:1.5+.25*k,hp:42+5*k,a:5.6+.2*k,d:1.7,s:1.2,gx:20+4*k,far:0,poison:0,big:[big,1.9],cast:+(1.1-.018*k).toFixed(3),wrath:.8,drop:[['hq'+k,1],[mat,1],[mat,1],['xpotion',1],['xether',1],['egg',.25]]};
 ESS[z]={p:.3,c:bcol,dun:id,f:{am:150+16*k,amp:+(.4+.03*k).toFixed(2),hpp:+(.4+.03*k).toFixed(2),bossd:+(.2+.015*k).toFixed(3),[mf[0]]:+(mf[0]==='am'?60:(FXV[mf[0]]||.05)*2.4).toFixed(3)}};
 addEq('hq'+k,{n:['우르간의 이빨','에클라르의 뿔관','썩은 어머니의 씨앗','마고라의 눈물','미라주의 조각','카르고스의 쇠사슬','세레네의 비늘','녹스의 속삭임','크로노돈의 태엽','니르의 심장'][i],slot:'c',str:66+9*k,int:66+9*k,vit:64+9*k,agi:26+4*k,price:150000+50000*k,hard:z,f:{amp:+(.26+.03*k).toFixed(2),bossd:+(.16+.02*k).toFixed(2),...(q=>({[q]:+(q==='am'?60+8*k:(FXV[q]||.05)*(2+.1*k)).toFixed(3)}))(mf[1]==='bossd'?mf[2]:mf[1])},d:n+'의 주인이 남긴 것'});
 // 보스 순서: 셋. 뒤로 갈수록 길다. 순서는 늘 같다
 const r=rng(88000+k*977),K=Object.keys(MOVES),mk1=len=>{const o=[];while(o.length<len){const q=K[r()*K.length|0];if(!o.slice(-2).includes(q))o.push(q)}return o};SEQ[z]=[mk1(9+(k>>1)),mk1(10+(k*.7|0)),mk1(12+(k*.8|0))];
 HBT[z]=['땅이 숨을 쉰다. 아니, 숨을 쉬는 건 땅 밑에 있는 것이다.','구름이 갈라지고, 뿔 사이로 번개가 엉킨다.','"아가야… 너도 여기서 썩으렴."','바닥이 열린다. 그것은 바닥이 아니었다.','천 개의 네가 너를 바라본다. 그중 하나가 웃는다.','"더! 더 많은 피를! 네 피도 내놔라!"','하늘이 날개를 편다.','불이 꺼졌다. 그리고 다시는 켜지지 않을 것 같다.','째깍. 네 심장 소리가 한 번 늦게 들린다.','"여기까지 온 이야기는 네가 처음이다. 그러니 마지막도 너로 하자."'][i];
 MAPDEF[id]={w:50,h:38,fill:'#',seed:9000+k*61,p:{n,floor:F,wall:W,bgm:'dungeon',cave:1,dark,amb,hz,warn,liq:liq==='~'?['water',tone(fc,.3),tone(fc,-.2)]:undefined},make(M){
  const j=v=>Math.round((M.r()*2-1)*v),N=[[6,19],[14,9+j(1)],[15,28+j(1)],[25,18+j(2)],[34,8+j(1)],[34,29+j(1)],[42,19]],L=[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6],[1,4],[2,5]].slice(0,k%2?9:10),way=()=>L.forEach(([a,b])=>M.line(N[a][0]-1,N[a][1]-1,N[b][0]-1,N[b][1]-1,3,'_'));
  N.forEach(([x,y],q)=>M.blob(x,y,q===6?6.4:q===0?4:5.6,q===6?6:q===0?3.4:4.4,'_'));way();
  if(liq!=='r')for(const q of[1,2,3,4,5])M.blob(N[q][0]+j(2),N[q][1]+(M.r()<.5?-2:2),2.2,1.3,liq);M.scatter('r',liq==='r'?.06:.03,'_');way();M.blob(42,19,5,4.6,'_');M.blob(6,19,3,2.6,'_');
  M.rect(0,18,6,2,'_');M.rect(45,18,5,2,'_');M.portal={x:6,y:16};
  const back=k===1?['desert',45,0,'left']:[HID(i-1),48,18,'left'];M.exits=[18,19].map(y=>({x:0,y,to:back[0],tx:back[1],ty:k===1?y-1:y,d:back[3]}));M.exits.push(...[18,19].map(y=>({x:49,y,...(k<10?{to:HID(i+1),tx:1,ty:y,d:'right'}:{to:'throne',tx:13,ty:44,d:'up'}),gate:z})));
  M.bosses=[{id:z,x:42,y:19}];M.zones=[1,2,3,4,5].map(q=>({x:N[q][0]-5,y:N[q][1]-4,w:11,h:9,n:4+(k>4?1:0)+(k>7?1:0),t:[id+'a',id+'b',id+'c'],max:2}));
  M.chests=[{x:N[1][0],y:N[1][1]-3,i:{xpotion:10,xether:10,[mat]:2},g:40000*k}];M.set(N[1][0],N[1][1]-3,'_');M.set(N[1][0],N[1][1]-2,'_')}};
 PORTALS.push(id);HUNT.push(id)});
// ---------- 진짜 마지막: 재의 왕좌 ----------
// 사막 동쪽 끝은 이제 잿빛 협곡으로 이어지고, 왕좌는 세상의 끝 너머에 있다
{const D=MAPDEF.desert,f=D.make;D.make=function(M){f.call(this,M);for(const e of M.exits)if(e.to==='throne')Object.assign(e,{to:'x1',tx:1,ty:e.y+1,d:'right'})}}
{const D=MAPDEF.throne,f=D.make;D.make=function(M){f.call(this,M);for(const e of M.exits)if(e.to==='desert')Object.assign(e,{to:'x10',tx:48,ty:18,d:'left'})}}
SIGN.desert='서쪽: 얼어붙은 설원. 동쪽: 잿빛 협곡, 그리고 그 너머 열 개의 땅. 그 아래에 누군가 덧붙였다. "가지 마라."';
Object.assign(MON.ashguard,{lv:160,scale:13,hp:14,a:6,xpx:3.9,drop:[['xpotion',.15],['xether',.12],['ore',.8],['hm10',.3]]});
Object.assign(MON.dragon,{lv:170,scale:18,hp:118,a:8,xpx:4.6,cast:.9,wrath:.88,gx:80});
Object.assign(ESS.ashguard.f,{am:260,hp:900,burnc:.12});
Object.assign(ESS.dragon.f,{am:380,amp:.85,hpp:.8,critd:.7,burnc:.2,bossd:.45});
Object.assign(EQ.barkan,{str:190,int:190,vit:180,agi:80,price:900000,f:{amp:.65,bossd:.4,critd:.6,burnc:.2,dr:.1}});
// 어느 보스보다 긴 순서: 15, 18, 22
SEQ.dragon=[['east','out','stop','in','cross','roll','west','diag','run','in','east','stop','out','diag','roll'],['in','cross','run','out','west','stop','diag','in','roll','east','out','cross','stop','west','run','diag','roll','in'],['roll','diag','in','stop','out','east','cross','run','west','in','roll','out','diag','stop','east','in','run','cross','west','roll','out','diag']];
{const q=QUESTS.find(q=>q.id==='m9');q.where='태양 사막 동쪽, 열 개의 땅 너머 재의 왕좌';q.ask='바르칸의 왕좌는 세상의 끝 너머에 있다네. 사막 동쪽으로 열 개의 땅을 지나야 해. 하나하나가 지옥이고, 땅마다 주인이 있지. 그 주인들조차 녀석 앞에서는 작은 불씨일 뿐이야. 준비가 되기 전에는 절대 가지 말게. 꼭… 살아서 돌아오게.'}
function hardArt(){HGR.forEach(([,fl,fc,wc],i)=>{TILE['hf'+(i+1)]=TILE[fl].map(c=>recolor(c,fc,1));TILE['hw'+(i+1)]={top:recolor(TILE.wrock.top,wc,1),face:recolor(TILE.wrock.face,wc,1)}})}
// ---------- 위험 ----------
let hzT={},HZ=null,hzMap='',mirT=0;
const hzSrc=(f,n)=>({...makeMob(HZ,-99,-99,null),hp:1e15,mhp:1e15,dummy:1,ag:1,frac:f,hzn:n});
function hardTick(dt){const h=M.hz;if(!h)return;if(hzMap!==M.id){hzMap=M.id;HZ=M.id+'a';hzT={};for(const k in h)hzT[k]=h[k]+1.5;toast(M.warn)}
 if(mode!=='map'||grace>0||mobs.some(m=>m.boss&&m.ag)||Math.hypot(hpx/T-M.portal.x,hpy/T-M.portal.y)<5)return;const hx=hpx/T,hy=hpy/T,due=k=>h[k]&&(hzT[k]-=dt)<=0&&(hzT[k]=h[k]*rnd(.8,1.2),true);
 if(due('rain'))for(let i=0;i<2;i++)aoe.push({x:hx+(i?rnd(-4,4):rnd(-1.2,1.2)),y:hy+(i?rnd(-3,3):rnd(-1.2,1.2)),r:1.35,t:0,d:1.05,p:1,e:hzSrc(.3)});
 if(due('bolt')){const X=hx,Y=hy;aoe.push({x:X,y:Y,r:1.2,t:0,d:.85,p:1,e:hzSrc(.35)});later(.85,()=>{for(let i=0;i<3;i++)parts.push({zap:1,x:X*T+8+rnd(-10,10),y:Y*T-130,x2:X*T+8,y2:Y*T+10,l:.25,m:.25});sfx('slam')})}
 if(due('wave')){const v=Math.random()<.5;aoe.push({rect:v?[Math.round(hx)-1,Math.round(hy)-9,3,19]:[Math.round(hx)-12,Math.round(hy)-1,25,3],t:0,d:1.15,p:1,e:hzSrc(.4)})}
 if(due('mist')&&hpo<=0&&Math.random()<.8*(1-stats().ex.pres)){hpo=6;toastOnce('안개를 들이마셨다. 중독되었다!')}
 if(due('wind')){const d=pickOf(Object.keys(DIR)),[a,b]=DIR[d];toastOnce('돌풍이 분다!');sfx('mag');for(let i=0;i<40;i++)parts.push({x:hpx+8+rnd(-90,90),y:hpy+8+rnd(-60,60),vx:a*220,vy:b*220,g:0,l:.5,c:'#fff7e6',s:1});for(let i=0;i<3;i++)later(.12+i*.16,()=>{const x=S.x+a,y=S.y+b;if(mode!=='map'||wall(x,y)||mobs.some(m=>m.x===x&&m.y===y)||M.exits.some(e=>e.x===x&&e.y===y))return;const o=S.dir;held=[];path=[];moving=null;hpx=S.x*T;hpy=S.y*T;step(d);S.dir=o})}}
const slowOf=()=>M?.hz?.slow&&!(Math.hypot(hpx/T-M.portal.x,hpy/T-M.portal.y)<5)?1/M.hz.slow:1;
// 한 번 되살아난다
function hardDie(e){const m=MON[e.id];if(!m.hz||m.boss)return false;if(m.rev&&!e.rv){e.rv=1;e.hp=Math.round(e.mhp*.5);e.poison=e.burn=0;e.wind=0;e.stun=0;burst(e.px*T+8,e.py*T+4,30,'#8a6fe0');parts.push({ring:1,big:26,x:e.px*T+8,y:e.py*T+8,l:.45,m:.45,c:'#8a6fe0'});float(e.px*T+8,e.py*T-24,'되살아났다!','b');sfx('bad');return true}
 if(m.boom)aoe.push({x:e.px,y:e.py,r:1.9,t:0,d:.8,p:1,e:{...hzSrc(.45)}});for(const o of mobs)if(o!==e&&o.ag&&MON[o.id].rage&&Math.hypot(o.px-e.px,o.py-e.py)<7&&(o.rg||0)<5){o.rg=(o.rg||0)+1;o.hp=Math.min(o.mhp,o.hp+o.mhp*.12);o.cd=Math.min(o.cd,.3);float(o.px*T+8,o.py*T-24,'분노!','b')}return false}
// 거울: 직접 때리면 되돌아온다
function hardHit(e,d){if(!MON[e.id].mir||d<=0||time-mirT<.5||S.hp<=1)return;mirT=time;const v=Math.max(1,Math.round(stats().mhp*.035*(1-stats().ex.dr)));S.hp=Math.max(1,S.hp-v);float(hpx+8,hpy-8,v,'b');parts.push({zap:1,x:e.px*T+8,y:e.py*T+2,x2:hpx+8,y2:hpy+4,l:.15,m:.15});dirty=1}
