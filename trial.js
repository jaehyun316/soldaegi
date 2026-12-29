// 용의 동굴과 용의 시련, 용기사
// ---------- 몬스터 그림 ----------
SPR.whelp=({R,E,P,D})=>{P([[12,17],[2,6],[4,18],[8,17],[9,22]],'#8c2f39');P([[21,17],[30,6],[28,18],[24,17],[23,22]],'#6d2230');P([[22,25],[30,29],[29,22]],'#c04a45');E(16,22,7.5,7,'#c04a45');E(16,24,4.5,5,'#f0b878');for(let y=21;y<29;y+=3)R(13,y,6,1,'#c98a50');E(16,11,7.5,6.5,'#d3584f');P([[10,7],[13,5],[9,0]],'#f3e3c3');P([[19,5],[22,7],[23,0]],'#e0c9a0');R(11,9,4,4,'#ffe08a');R(18,9,4,4,'#ffe08a');R(13,9,1,4,D);R(19,9,1,4,D);R(12,15,9,1,D);R(13,16,1,1,'#fff');R(19,16,1,1,'#fff');R(11,28,3,3,'#8c2f39');R(18,28,3,3,'#8c2f39')};
Object.assign(ITEMS,{fang:{n:'새끼 용의 송곳니',sell:120,d:'용의 동굴 몬스터가 떨어뜨린다',c:'#f3e3c3'}});
Object.assign(MON,{
 whelp:{n:'새끼 용',lv:16,elite:1,hp:2.6,a:1.5,d:1.1,s:1.1,far:'#ff9a3d',drop:[['fang',.55],['hpotion',.15]]},
 dguard:{n:'용혈 전사',of:'skeleton',col:'#d05a3a',lv:18,elite:1,hp:3.2,a:1.6,d:1.2,s:1,drop:[['fang',.5],['ore',.5]]},
 twhelp:{n:'시련의 새끼 용',of:'whelp',col:'#5fa8e0',lv:15,scale:0,elite:1,hp:2.4,a:1.6,d:1.1,s:1.2,far:'#8fd8ff',drop:[]},
 tguard:{n:'시련의 파수꾼',of:'skeleton',col:'#7fb0e0',lv:15,scale:0,elite:1,hp:3,a:1.7,d:1.2,s:1.2,drop:[]},
 tdragon:{n:'시련의 용 아르덴',of:'dragon',col:'#4f8fd0',lv:16,scale:2,boss:1,elite:1,hp:8,a:2.2,d:1.4,s:1.1,big:['시련',1.8],drop:[]}});
Object.assign(ESS,{whelp:{p:.025,c:'#d3584f',f:{am:17,burnc:.05}},dguard:{p:.025,c:'#d05a3a',f:{def:14,hp:60,bossd:.04}}});
SEQ.tdragon=[['in','east','out','stop','cross'],['roll','west','in','diag','out','run','east']];
NPCS.arden={n:'용인 아르덴',look:{hair:'#d9d4f0',top:'#7a2230',robe:1,long:1,hat:'cat',cape:'#e0a93a'},talk:['용은 힘만으로 굴복하지 않는다.']};

// ---------- 용기사와 창 ----------
JOBS.dragoon={n:'용기사',hid:1,grow:[5,3,3,3],hp:1.32,mp:1.25,wt:'spear',look:{top:'#7a2230',hat:'helm',hatc:'#d8503f',plume:'#ffd166',cape:'#e0a93a'},d:'용의 시련을 넘어선 자. 긴 창으로 찌르고 용의 숨결을 내뿜는다.'};
WT.spear='창';BASIC.spear={id:'b_spear',n:'창 찌르기',t:'best',p:1.1,mp:0,fx:'slash'};
['낡은 창','강철창','기사의 창','용잡이 창','늪그늘 창','서리심장 창','태양왕의 창'].forEach((n,i)=>{const v=[6,16,30,46,73,122,200][i];addEq('spear'+i,{n,slot:'w',wt:'spear',atk:v,mag:v,vit:[1,2,4,6,10,16,26][i],price:[60,260,850,2200,7000,20000,60000][i],tier:i})});
addEq('spearD',{n:'아르덴의 용창',slot:'w',wt:'spear',atk:78,mag:78,vit:10,price:15000,f:{burnc:.12,bossd:.1}});
for(const[id,n]of[['d1','왕젤리 장창'],['d4','도깨비왕의 장창'],['d7','지옥불 장창'],['d10','심장을 삼킨 장창'],['d13','태양신의 장창'],['d16','시간을 가르는 장창']]){const lv=DUN.find(d=>d[0]===id)[2],v=30+lv*4;addEq('L'+id+'spear',{leg:1,dun:id,price:lv*700,n,slot:'w',wt:'spear',atk:v,mag:v,vit:Math.round(lv*.3),f:{critd:.3,crit:5}})}
SKILLS.push(
 {id:'dthr',j:'dragoon',lv:15,n:'용창 찌르기',mp:12,t:'best',p:2.9,fx:'fire',st:['burn',.4],d:'불타는 창으로 꿰뚫는다. 가끔 화상'},
 {id:'djump',j:'dragoon',lv:15,n:'천공 강습',mp:15,t:'best',p:3.2,leap:1,fx:'slash',st:['stun',.35],d:'멀리 있는 적에게 뛰어올라 내리꽂는다. 가끔 기절'},
 {id:'dbre',j:'dragoon',lv:15,n:'용의 숨결',mp:19,t:'best',p:2.3,all:1,self:1,fx:'fire',st:['burn',.6],d:'자기 주위를 불태운다. 자주 화상'},
 {id:'dscale',j:'dragoon',lv:17,n:'용의 비늘',mp:13,t:'buff',b:{def:1.8,atk:1.25,counter:1.2},fx:'holy',d:'10초 동안 방어와 공격 상승, 맞으면 반격'},
 {id:'dking',j:'dragoon',lv:20,n:'승천하는 용',mp:26,t:'best',p:.85,hits:5,near:1,fx:'fire',vs:['burn',1.5],d:'다섯 번 몰아친다. 화상 입은 적에게 1.5배'});

// ---------- 맵 ----------
MAPDEF.dcave={w:30,h:36,fill:'#',seed:1501,p:{n:'용의 동굴',floor:'ash',wall:'wash',bgm:'cave',cave:1,dark:.45,amb:'ember'},make(M){
 M.blob(25,29,4,3.2,'_');M.blob(14,27,5,3.6,'_');M.blob(7,17,4.5,4.2,'_');M.blob(20,15,5.5,4,'_');M.blob(14.5,6,6.5,4,'_');
 const way=()=>{M.line(27,29,14,27,2,'_');M.line(13,27,7,17,2,'_');M.line(7,17,20,15,2,'_');M.line(19,15,14,7,2,'_')};way();
 M.blob(21,14,1.6,1.2,'l');M.blob(5,16,1.2,1,'l');M.blob(14,29,1.8,.9,'l');M.scatter('r',.03,'_');way();
 M.rect(28,29,2,2,'_');M.exits=[29,30].map(y=>({x:29,y,to:'forest',tx:1,ty:y-15,d:'right'}));
 M.rect(11,4,8,5,'_');for(const x of[10,19])for(const y of[5,8])M.obj('pillar',x,y);M.npcs=[['arden',15,5,'down']];M.obj('spring',18,16,2,1);M.rect(17,17,4,1,'_');
 M.chests=[{x:4,y:19,i:{hpotion:4,ether:4},g:900}];M.rect(4,18,3,2,'_');
 M.zones=[{x:9,y:23,w:11,h:8,n:4,t:['whelp','dguard'],max:1},{x:3,y:13,w:9,h:9,n:4,t:['dguard','whelp'],max:1},{x:15,y:11,w:11,h:8,n:4,t:['whelp'],max:1}]}};
MAPDEF.dtrial={w:27,h:25,fill:'#',seed:1507,p:{n:'시련의 제단',floor:'stone',wall:'wash',bgm:'boss',cave:1,dark:.25,amb:'ember'},make(M){M.blob(13,12.5,11,9.6,'_');for(const[x,y]of[[5,8],[21,8],[5,17],[21,17]])M.obj('pillar',x,y);M.exits=[];M.start=[13,18]}};

// ---------- 시련 ----------
let TR=null;// {st 단계, t 남은 시간, wave, kills}
const TNAME=['','힘의 시련','인내의 시련','지혜의 시련'];
const trialOk=()=>S.job!=='novice'&&!S.path.includes('dragoon')&&!JOBS[S.job].t3&&S.lv>=15;
function trialText(){if(!TR)return'';const t=Math.max(0,Math.ceil(TR.t));return TR.st===1?`<em>${TNAME[1]}</em><span>모두 쓰러뜨리기. 남은 적 ${mobs.length+TR.left}</span><span>남은 시간 ${t}초</span>`:TR.st===2?`<em>${TNAME[2]}</em><span>쏟아지는 불을 피해 버티기</span><span>${t}초만 더!</span>`:TR.st===3?`<em>${TNAME[3]}</em><span>순서를 읽고 아르덴을 이기기</span>`:'<em>용의 시련</em>'}
function trialWave(){const n=Math.min(TR.left,3+TR.wave);TR.wave++;for(let i=0;i<n;i++)for(let k=0;k<40;k++){const x=5+Math.random()*17|0,y=5+Math.random()*13|0;if(wall(x,y)||Math.hypot(x-S.x,y-S.y)<4||mobs.some(m=>m.x===x&&m.y===y))continue;const m=makeMob(i%2?'tguard':'twhelp',x,y,null);mobs.push(m);aggro(m,0);burst(x*T+8,y*T+8,16,'#8fd8ff');break}TR.left-=n}
const arden=async(...l)=>{for(const t of l)await say('arden',t)};
async function trialStage(n){TR.st=0;mode='talk';held=[];path=[];tgt=null;heldAtk=false;mobs=[];shots=[];aoe=[];const t=stats();if(n>1){S.hp=Math.min(t.mhp,S.hp+Math.round(t.mhp*.6));S.mp=t.mmp;sfx('heal')}
 await arden(...{1:['첫 번째는 힘의 시련이다. 몰려오는 파수꾼들을 시간 안에 모두 쓰러뜨려라!'],2:['제법이군. 두 번째는 인내의 시련. 내 불길 속에서 끝까지 버텨 보아라. 붉은 바닥을 밟지 마라!'],3:['훌륭하다. 마지막은 지혜의 시련이다. 나의 움직임을 읽고, 외우고, 넘어서라!']}[n]);
 if(!TR)return;Object.assign(TR,{st:n,t:[0,100,40,9e9][n],wave:0,left:n===1?12:0,next:1});if(n===1)trialWave();if(n===2){TR.src=makeMob('tdragon',13,5,null);TR.src.dummy=1}if(n===3){const m=makeMob('tdragon',13,9,null);if(S.x===13&&S.y===9)S.y=12;mobs.push(m);aggro(m,0);bossStart(m)}mode='map';dirty=1}
function trialTick(dt){if(!TR||!TR.st)return;const o=Math.ceil(TR.t);TR.t-=dt;if(Math.ceil(TR.t)!==o)dirty=1;
 if(TR.st===1){if(!mobs.length){if(TR.left>0)trialWave();else return void trialStage(2)}if(TR.t<=0)return void trialFail('시간이 다 되었다.')}
 if(TR.st===2){if(TR.t<=0)return void trialStage(3);TR.next-=dt;if(TR.next<=0){const u=1-TR.t/40;TR.next=.95-.4*u;const p=1.1+u*.3,hit=(x,y,r,d)=>aoe.push({x,y,r,t:0,d,p,e:TR.src});hit(hpx/T,hpy/T,1.3,.85);const n=2+(u*3|0);for(let i=0;i<n;i++)hit(4+Math.random()*19,4+Math.random()*16,1.2+Math.random()*.8,1.05);if(Math.random()<.22+u*.15){const v=Math.random()<.5;aoe.push({rect:v?[Math.round(hpx/T)-1,3,3,20]:[2,Math.round(hpy/T)-1,23,3],t:0,d:1.15,p,e:TR.src})}}}
 if(TR.st===3&&!mobs.some(m=>m.boss))return void trialWin()}
// 시간이 다 되면 쫓겨난다. 쓰러지면 다른 곳과 똑같이 lose()에서 계정이 초기화된다
async function trialFail(why){if(!TR)return;TR=null;mode='talk';held=[];path=[];tgt=null;heldAtk=false;mobs=[];shots=[];aoe=[];timers=[];const t=stats();S.hp=Math.max(1,Math.round(t.mhp*.3));dirty=1;sfx('bad');await arden((why||'거기까지다.')+' 아직은 용의 등에 오를 때가 아니다. 쓰러지기 전에 끝난 것을 다행으로 여겨라.');await go('dcave',15,8,'up');hud()}
async function trialWin(){TR=null;mode='talk';held=[];path=[];tgt=null;heldAtk=false;shots=[];aoe=[];const t=stats();S.hp=t.mhp;S.mp=t.mmp;hpo=0;sfx('lv');
 await arden('…내가 졌다. 힘과 인내, 그리고 지혜까지. 너는 용의 등에 오를 자격이 있다.');const old=JOBS[S.job].n,two=S.path.length>2;let sel=null;
 await waitPanel(r=>panel('히든 전직','',`<div class="it"><canvas data-j="dragoon"></canvas><div><b>용기사</b> <small class="gd">히든 직업</small><br><small>${JOBS.dragoon.d}</small><br>${SKILLS.filter(k=>k.j==='dragoon').map(k=>`<small><span class="gd">${k.n}</span> ${k.d}</small>`).join('<br>')}</div></div><small class="dim">${two?`지금 직업 ${old}과(와) 그 기술은 사라지고, 1차 직업의 기술은 남아요. `:''}레벨, 능력치, 장비, 돈은 그대로예요. 거절해도 시련에 다시 도전할 수 있어요.</small><button data-a="yes">용기사가 된다</button><button data-a="no">지금은 거절한다</button>`,a=>{sel=a;closePanel()},r));
 if(sel!=='yes'){await arden('좋다. 마음이 바뀌면 다시 찾아와 시련을 치러라.');return void await go('dcave',15,8,'up')}
 $('#fade').classList.add('on');await sleep(450);if(two)S.path=S.path.slice(0,2);S.path.push('dragoon');S.job='dragoon';['str','int','vit','agi'].forEach((k,i)=>S.st[k]+=JOBS.dragoon.grow[i]*4);addGear('spearD');S.eq.w='spearD';buff=null;fillBar();if(!S.bar.includes('atk'))S.bar[0]='atk';const z=stats();S.hp=z.mhp;S.mp=z.mmp;S.flags.dragoon=1;$('#fade').classList.remove('on');shake=.5;burst(hpx+8,hpy,80,'#ff9a3d');burst(hpx+8,hpy-8,50,'#ffd166');sfx('lv');toast('히든 직업 용기사로 전직했습니다!');toast('「아르덴의 용창」을 받아 착용했어요');save();hud();
 await arden('내 비늘로 벼린 창이다. 이제부터 너의 이름은 하늘까지 울릴 것이다, 용기사여.');await go('dcave',15,8,'up')}
const ardenTalk=async()=>{if(S.job==='dragoon'&&can3())return arden3Talk();if(S.job==='dragonking')return arden('용왕이시여. 이 늙은 용이 고개를 숙입니다.');if(JOBS[S.job].t3)return arden('이미 다른 끝에 닿은 자로군. 용의 등은 네 자리가 아니다.');if(S.job==='dragoon')return arden('나의 기사여. 네 창끝이 향하는 곳에 용의 가호가 있으리라.',S.bosses.dragon?'형제 바르칸이 드디어 편히 잠들었구나. 고맙다.':'동쪽 끝 왕좌에 잠든 바르칸은 내 형제다. 깨어난다면… 네가 멈춰다오.');if(S.job==='novice')return arden('아직 어떤 길도 걷지 않은 자로군. 먼저 직업을 얻고 다시 오너라.');if(S.lv<15)return arden('용의 피가 끓는 냄새를 맡고 왔나. 하지만 아직 약하다. 레벨 15가 되면 시련을 내려주마.');
 await arden('이 깊은 곳까지 온 인간은 오랜만이군. 나는 아르덴. 용의 등에 오를 기사를 기다리고 있다.','시련은 셋. 힘, 인내, 지혜. 모두 한 번에 통과해야 한다. 시련에서 쓰러지면 그것으로 끝이다. 네 모든 것이 사라진다.');
 if(await say('arden','목숨을 걸고 용의 시련에 도전하겠느냐?',['도전한다','준비하고 오겠다']))return;TR={st:0,t:0,left:0};$('#fade').classList.add('on');await sleep(240);enter('dtrial',13,18,'up');TR={st:0,t:0,left:0};$('#fade').classList.remove('on');await trialStage(1)};
