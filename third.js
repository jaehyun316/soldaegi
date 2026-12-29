// 3차 전직: 직업 15개, 기술 45개, 고유 능력, 신전과 숨은 시험
// ---------- 직업 ----------
// [id, 앞 직업, 이름, 성장, hp, mp, 겉모습, 설명, 고유 능력]
const T3J=[
 ['guardian','paladin','천상의 수호자',[4,2,6,1],1.6,1.15,{top:'#fff7e6',hat:'helm',hatc:'#ffd166',plume:'#8fd8ff',cape:'#5fa8e0',belt:'#e0a93a'},'하늘의 방패를 든 자. 마지막 순간에 가장 단단하다.','HP가 30% 아래면 몬스터 공격에 받는 피해가 절반'],
 ['bloodlord','berserker','피의 군주',[7,0,3,3],1.4,.95,{top:'#3a1020',hat:'crown',hatc:'#c8303f',cape:'#8c1f2f',belt:'#c8303f'},'흘린 피만큼 강해지는 전장의 왕.','HP가 낮을수록 공격력 증가 (최대 +60%)'],
 ['inferno','pyro','염제',[0,8,2,3],1.12,1.55,{top:'#ff7a2f',robe:1,hat:'crown',hatc:'#ffd166',cape:'#a8263a'},'불의 황제. 불씨 하나로 무리를 태운다.','화상 입은 적이 쓰러지면 폭발해 주변까지 태움'],
 ['glacier','cryo','빙하의 군주',[0,7,3,3],1.2,1.55,{top:'#dff1f7',robe:1,hat:'crown',hatc:'#7fc4e0',cape:'#3f7fb0'},'모든 것을 멈춰 세우는 겨울.','기절했거나 지친 적에게 주는 피해 +40%'],
 ['stormlord','storm','폭풍의 지배자',[0,8,2,4],1.12,1.55,{top:'#3a3f7a',robe:1,hat:'crown',hatc:'#ffe95c',cape:'#e0b52f'},'벼락이 그의 손끝에서 태어난다.','치명타가 나면 번개가 옆의 적에게 튐'],
 ['executor','assassin','밤의 처형자',[6,0,2,6],1.15,1.15,{top:'#15131f',hat:'hood',hatc:'#15131f',cape:'#c8303f',belt:'#c8303f'},'밤이 내린 판결은 뒤집히지 않는다.','구르기 직후 첫 공격은 무조건 치명타'],
 ['kaleido','phantom','만화경',[5,2,3,6],1.25,1.3,{top:'#c8a0e8',hat:'hood',hatc:'#7a4fb0',cape:'#ff8fc0'},'어느 것이 진짜인지 본인도 모른다.','공격할 때 25% 확률로 분신이 한 번 더 때림'],
 ['skyhunter','ranger','하늘의 사냥꾼',[5,2,3,6],1.25,1.3,{top:'#dff1e0',hat:'hood',hatc:'#3f9f83',cape:'#8fd8ff'},'바람보다 먼저 화살이 도착한다.','공격 속도 +25%, 이동 속도 +20%'],
 ['farseer','sniper','천리안',[8,0,2,3],1.18,1.15,{top:'#2f3a4a',hat:'band',hatc:'#8fe3f2',cape:'#c8503f'},'보이는 것은 모두 과녁이다.','멀리 있는 적일수록 더 큰 피해 (최대 +60%)'],
 ['mugeuk','titan','무극',[8,0,4,4],1.5,1.15,{top:'#f0e2c0',hat:'band',hatc:'#ffffff',cape:'#1d1a2b',belt:'#ffd166'},'끝이 없는 주먹의 끝.','계속 때리면 점점 빠르고 세짐 (최대 +40%)'],
 ['doomking','abyss','종말의 왕',[6,6,3,3],1.25,1.45,{top:'#15101f',robe:1,hat:'crown',hatc:'#8f5fe0',cape:'#3a1f5a'},'죽은 것들이 그를 왕이라 부른다.','쓰러뜨린 적이 망령이 되어 잠시 같이 싸움 (최대 3)'],
 ['legend','hero','전설',[6,6,4,4],1.4,1.55,{top:'#3f8f6a',hat:'crown',hatc:'#ffd166',cape:'#fff7e6',belt:'#ffd166'},'이름 없던 모험가는 이제 이야기가 되었다.','모든 직업의 기술과 모든 무기를 쓸 수 있고, 무기마다 다른 힘을 얻음'],
 ['archangel','saint','대천사',[5,5,6,2],1.45,1.5,{top:'#ffffff',robe:1,hat:'halo',cape:'#fff1b8',belt:'#ffd166'},'기도가 날개가 되었다.','회복 기술을 쓰면 그 빛이 주위 적을 태움'],
 ['dragonking','dragoon','용왕',[8,5,4,4],1.5,1.4,{top:'#a8263a',hat:'crown',hatc:'#ffb545',cape:'#ff6f3d',belt:'#ffd166'},'용의 등에서 내려와 스스로 용이 되었다.','기술을 쓸 때마다 용의 불길이 같이 터짐'],
 ['chrono','*','시간술사',[6,6,4,5],1.35,1.6,{top:'#1f3a5a',robe:1,hat:'halo',cape:'#8fe3f2',belt:'#ffd166'},'멈춘 시계를 다시 움직인 자.','쓰러질 때 시간을 되돌려 살아남음 (3분에 한 번)']];
for(const[id,from,n,grow,hp,mp,look,d,ps]of T3J)JOBS[id]={n,t3:from,from:from==='*'?undefined:from,grow,hp,mp,look,d,ps,...(from==='*'||JOBS[from]?.hid?{hid:1}:{})};
// ---------- 기술 ---------- [이름, mp, 종류, 위력, 나머지, 설명]: 레벨 50, 65, 80
const T3S={
 guardian:[['천상의 검',26,'phys',4.2,{fx:'holy',st:['stun',.3]},'빛으로 벼린 일격. 가끔 기절'],['빛의 심판진',34,'phys',3.3,{fx:'holy',all:1,self:1,drain:.1},'자기 주위의 적 전체. 일부 회복'],['불멸의 서약',30,'buff',0,{fx:'holy',b:{def:2.6,atk:1.4,counter:2}},'10초 동안 방어 크게 상승, 맞으면 강하게 반격']],
 bloodlord:[['핏빛 가르기',24,'phys',5,{fx:'slash',cost:.05},'체력을 태운 일격'],['피의 폭풍',34,'phys',3.4,{fx:'slash',all:1,self:1,drain:.2},'자기 주위의 적 전체. 피해의 20% 회복'],['최후의 광기',46,'phys',1.55,{fx:'slash',hits:5,cost:.08},'체력을 태워 다섯 번 벤다']],
 inferno:[['지옥불',26,'mag',4.2,{fx:'fire',st:['burn',.8]},'거의 반드시 화상'],['화산 폭발',36,'mag',3.4,{fx:'fire',all:1,st:['burn',.7]},'적 무리를 불태운다. 자주 화상'],['태양 추락',52,'mag',4.8,{fx:'fire',all:1,rad:1.3,vs:['burn',1.3]},'넓은 범위. 화상 입은 적에게 1.3배']],
 glacier:[['빙룡의 숨결',28,'mag',2.9,{fx:'ice',all:1,st:['stun',.35]},'적 무리를 얼린다. 가끔 빙결'],['영구 동토',38,'mag',3.2,{fx:'ice',all:1,self:1,rad:1.2,st:['stun',.5]},'자기 주위를 얼린다. 자주 빙결'],['절멸의 빙창',50,'mag',6.8,{fx:'ice',vs:['stun',1.6]},'얼어붙은 적에게 1.6배']],
 stormlord:[['벼락 사슬',30,'mag',3,{fx:'bolt',chain:12},'번개가 최대 12번 번진다'],['폭풍의 눈',38,'mag',3.4,{fx:'bolt',all:1,self:1,rad:1.2,st:['stun',.4]},'자기 주위에 벼락. 자주 기절'],['만뢰',50,'mag',1.9,{fx:'bolt',hits:4,vs:['stun',1.4]},'네 번 내리친다. 기절한 적에게 1.4배']],
 executor:[['그림자 도약',24,'phys',4.2,{fx:'dark',leap:1,st:['poison',.7]},'멀리 있는 적에게 뛰어들어 벤다. 자주 중독'],['만 개의 칼날',34,'phys',3,{fx:'slash',all:1,self:1,st:['poison',.6]},'자기 주위의 적 전체. 자주 중독'],['처형',46,'phys',5.4,{fx:'dark',crit:1,vs:['poison',1.5]},'반드시 치명타. 중독된 적에게 1.5배']],
 kaleido:[['거울 난무',26,'phys',.76,{fx:'dark',hits:6},'분신과 함께 여섯 번 벤다'],['환영 군무',34,'phys',3.2,{fx:'dark',all:1,steal:2},'적 전체를 베고 골드를 훔친다'],['천 개의 얼굴',34,'buff',0,{fx:'dark',b:{eva:60,atk:1.7}},'10초 동안 회피와 공격 크게 상승']],
 skyhunter:[['폭풍 화살비',28,'phys',3.1,{fx:'arrow',all:1},'적 무리에게 화살이 쏟아진다'],['바람의 눈',34,'phys',.76,{fx:'arrow',hits:7},'일곱 발을 잇달아 쏜다'],['천공의 화살',48,'phys',4.6,{fx:'arrow',all:1,rad:1.4},'하늘에서 떨어지는 거대한 화살. 넓은 범위']],
 farseer:[['별을 꿰는 화살',26,'phys',4.4,{fx:'arrow',vs:['mark',1.5]},'표적에게 1.5배'],['만물 표적',32,'phys',2.3,{fx:'arrow',all:1,rad:1.3,st:['mark',1]},'적 무리를 모두 표적으로 만든다'],['최후의 한 발',52,'phys',6.8,{fx:'arrow',crit:1},'반드시 치명타']],
 mugeuk:[['나선권',24,'phys',4.4,{fx:'punch',leap:1},'멀리 있는 적에게 날아들어 친다'],['천지 진동',36,'phys',3.4,{fx:'punch',all:1,self:1,rad:1.2,st:['stun',.35]},'땅을 내리쳐 주위를 뒤흔든다. 가끔 기절'],['무극난타',48,'phys',.64,{fx:'punch',hits:12},'열두 번 때린다']],
 doomking:[['망령 사슬',28,'best',3.1,{fx:'dark',chain:6,drain:0},'망령이 최대 6번 옮겨 붙는다'],['심연의 문',36,'best',3.3,{fx:'dark',all:1,st:['poison',.7]},'적 전체. 자주 중독'],['세계의 끝',52,'best',4.7,{fx:'dark',all:1,rad:1.4,vs:['poison',1.4]},'넓은 범위. 중독된 적에게 1.4배']],
 legend:[['이름 없는 일격',26,'best',4.8,{fx:'slash'},'평범해 보이지만 가장 무거운 한 방'],['모두의 응원',32,'buff',0,{fx:'holy',b:{atk:1.8,def:1.8,eva:20}},'10초 동안 공격, 방어, 회피 크게 상승'],['전설의 시작',50,'best',1.8,{fx:'holy',all:1,self:1,rad:1.3,hits:3},'자기 주위의 적 전체를 세 번 때린다']],
 archangel:[['구원의 빛',28,'heal',4.6,{fx:'heal'},'체력을 크게 회복한다'],['천사의 창',34,'best',4.6,{fx:'holy',drain:.15,st:['stun',.35]},'일부 회복. 가끔 기절'],['최후의 심판',50,'best',4.6,{fx:'holy',all:1,rad:1.3},'넓은 범위에 빛이 쏟아진다']],
 dragonking:[['용왕의 창',26,'best',4.6,{fx:'fire',st:['burn',.7]},'불길을 두른 창. 자주 화상'],['하늘 찢기',34,'best',5.2,{fx:'fire',leap:1,st:['stun',.4]},'하늘로 솟았다가 내리꽂는다. 자주 기절'],['용왕 강림',52,'best',4.7,{fx:'fire',all:1,self:1,rad:1.3,st:['burn',.8]},'자기 주위를 모두 불태운다']],
 chrono:[['시간 정지',30,'buff',0,{fx:'dark',sp:'stop',b:{ts:4}},'4초 동안 보스가 아닌 모든 적의 시간을 멈춘다'],['시간 균열',36,'best',3.7,{fx:'dark',all:1,rad:1.2,st:['stun',.3]},'시간을 찢어 적 무리를 벤다. 가끔 기절'],['되감기',44,'buff',0,{fx:'holy',sp:'rewind',b:{rw:1.4}},'HP를 6초 전까지의 가장 높은 때로 되돌리고, 다른 기술의 대기 시간을 없앤다']]};
for(const j in T3S)T3S[j].forEach(([n,mp,t,p,o,d],i)=>SKILLS.push({id:j.slice(0,5)+i,j,lv:[50,65,80][i],n,mp,t,p:p||undefined,cd:t==='buff'?(o.sp==='rewind'?40:o.sp==='stop'?18:13):t==='heal'?6:[3.4,5,8][i],...o,d}));
// 레벨 50이 넘는 곳은 3차 직업에 맞춰 더 세다
for(const id in MON){const m=MON[id];if(m.lv>=52&&m.scale==null){m.hp*=m.boss?1.25:1.35;m.a*=1.12}}

// ---------- 고유 능력 ----------
let tstop=0,combo3={n:0,t:-9},ghosts=[],hist3=[],hT=0,rollUsed=-9;
const J3=()=>S.job;
function passive3(r,s){blessPas(r,s);petPas(r,s);luckPas(r,s);soulPas(r,s);const j=s.job,x=r.ex;if(!JOBS[j].t3)return r;
 if(j==='bloodlord')r.atk=Math.round(r.atk*(1+.6*(1-Math.max(0,Math.min(1,s.hp/r.mhp)))));
 if(j==='skyhunter'){x.aspd+=.25;x.move=(x.move||0)+.2}
 if(j==='mugeuk'&&S===s&&S.t-combo3.t<3)x.aspd+=.02*combo3.n;
 if(j==='legend'){const w=EQ[s.eq.w]?.wt;if(w==='sword')r.def=Math.round(r.def*1.3);if(w==='staff'){r.mag=Math.round(r.mag*1.25);r.mmp=Math.round(r.mmp*1.25)}if(w==='dagger')r.crit=Math.min(85,r.crit+20);if(w==='bow')x.pen=Math.min(.85,(x.pen||0)+.25);if(w==='glove')x.aspd+=.3;if(w==='spear')x.burnc=(x.burnc||0)+.2;if(!w||w==='stick'){r.atk=Math.round(r.atk*1.25);r.mag=Math.round(r.mag*1.25)}}
 return r}
const LEGW={sword:'방어력 +30%',staff:'마법력과 MP +25%',dagger:'치명타 +20%',bow:'방어 관통 +25%',glove:'공격 속도 +30%',spear:'때릴 때 화상 확률 +20%',stick:'공격력과 마법력 +25%'};
const mul3=(e,k)=>(k?.j==='holy'&&undead(e)?1.4:1)*(k?.bone?1+k.bone*Math.min(20,soulN()):1)*(S.job==='farseer'?1+Math.min(.6,.08*pd(e)):S.job==='glacier'&&(e.stun>0||e.ph==='grog')?1.4:S.job==='mugeuk'&&S.t-combo3.t<3?1+.02*combo3.n:1);
const crit3=()=>{if(S.job==='executor'&&S.t-rollT<1.6&&rollUsed!==rollT){rollUsed=rollT;return true}return false};
function hit3(e,d,cr,k){if(d>0&&!e.dummy)giGain();hardHit(e,d);if(k?.sip&&BONE()&&d>0&&!e.dummy&&Math.random()<k.sip)dropSoul(e.id,e.px+rnd(-.5,.5),e.py+rnd(-.3,.5));if(T3?.k==='hits'&&T3.st&&e.id==='stone3'){T3.left--;dirty=1}
 if(S.job==='mugeuk'){combo3.n=S.t-combo3.t<3?Math.min(20,combo3.n+1):1;combo3.t=S.t}
 if(S.job==='stormlord'&&cr&&d>0){const o=mobs.filter(m=>m!==e&&m.hp>0&&Math.hypot(m.px-e.px,m.py-e.py)<4.5&&seeMob(e,m)).sort((a,b)=>Math.hypot(a.px-e.px,a.py-e.py)-Math.hypot(b.px-e.px,b.py-e.py))[0];if(o){parts.push({zap:1,x:e.px*T+8,y:e.py*T+2,x2:o.px*T+8,y2:o.py*T+2,l:.28,m:.28});hurtMob(o,Math.max(1,Math.round(d*.5)),'')}}}
function kill3(e){kill4(e);if(S.job==='inferno'&&e.burn>0){const st=stats();parts.push({ring:1,big:2.6*T,x:e.px*T+8,y:e.py*T+8,l:.35,m:.35,c:'#ff8a3d'});burst(e.px*T+8,e.py*T+4,30,'#ff8a3d');for(const m of[...mobs])if(m!==e&&m.hp>0&&!m.dummy&&Math.hypot(m.px-e.px,m.py-e.py)<=2.6&&seeMob(e,m))later(.12,()=>{if(m.hp>0){m.burn=Math.max(m.burn,4);hurtMob(m,dmg(st.mag,m.def,1.6),'')}})}
 kill5(e)}
function fire3(k,t){if(k.cl||!k.p)return;if(k.raise&&BONE())raise(k.raise);if(k.sip)for(const o of loot)if(o.so&&Math.hypot(o.x-hpx-8,o.y-hpy-8)<8*T)o.pull=1;
 if(S.job==='kaleido'&&Math.random()<.25)later(.22,()=>{const q=t.hp>0?t:nearest(rangeOf(k));if(q){burst(q.px*T+8,q.py*T,12,'#c8a0e8');hitWith({...k,p:k.p*.55,cl:1},q,stats())}});
 if(S.job==='dragonking'&&k.mp)later(.3,()=>{const st=stats(),X=t.px,Y=t.py;parts.push({ring:1,big:2.3*T,x:X*T+8,y:Y*T+8,l:.35,m:.35,c:'#ff6f3d'});burst(X*T+8,Y*T+4,26,'#ffb545');for(const m of[...mobs])if(m.hp>0&&Math.hypot(m.px-X,m.py-Y)-reachOf(m)<=2.3&&clear(X,Y,m.px,m.py)){if(!m.boss&&Math.random()<.4)m.burn=5;hurtMob(m,dmg(Math.max(st.atk,st.mag),m.def,.8),'')}})}
function heal3(v){if(S.job!=='archangel')return;parts.push({ring:1,big:4.2*T,x:hpx+8,y:hpy+8,l:.45,m:.45,c:'#fff1b8'});for(const m of[...mobs])if(m.hp>0&&pd(m)-reachOf(m)<=4.2&&seeHero(m))hurtMob(m,Math.max(1,Math.round(v*.7)),'')}
// 쓰러지는 순간 시간을 되돌린다
function save3(){if(S.job!=='chrono'||S.t-(S.rew??-999)<180)return false;S.rew=S.t;const t=stats();S.hp=Math.round(t.mhp*.6);inv=2.5;hpo=0;shots=[];aoe=[];tstop=2.5;sfx('lv');shake=.4;parts.push({ring:1,big:90,x:hpx+8,y:hpy+8,l:.8,m:.8,c:'#8fe3f2'});burst(hpx+8,hpy,60,'#8fe3f2');toast('시간이 거꾸로 흘렀다! 쓰러지기 전으로 돌아왔다');dirty=1;return true}
function special3(k){const u=k.dur||1,no=t=>{S.mp=Math.min(stats().mmp,S.mp+cost(k));cds[k.id]=0;sfx('bad');dirty=1;toastOnce(t)};
 if(k.sp==='recall')return recall(k)?(save(),sfx('mag')):no('다시 흡수할 혼이 없다');
 if(k.sp==='blast'){const r=blast(k);return r?no(r==='far'?'자폭병을 보낼 적이 가까이 없다':`보낼 ${soulW()}${LORD()?'가':'이'} 없다. 적을 쓰러뜨리고 혼을 먹자`):0}
 if(k.sp==='raise'){if(!raise(outMax(),Math.min(4,u),Math.min(3,Math.sqrt(k.b.rs/3)),1,{n:callOf('n'),f:callOf('f')})){S.mp=Math.min(stats().mmp,S.mp+cost(k));cds[k.id]=0;sfx('bad');dirty=1;return toastOnce(noMp?'마나가 모자라 불러낼 수 없다':minions.length>=outMax()?'더는 불러낼 수 없다':S.souls.length?'정해 둔 수에 맞는 혼이 없다. 기술 탭에서 불러낼 수를 바꾸자':'먹은 혼이 없다. 적을 쓰러뜨리고 파란 혼을 먹자')}save();if(noMp)toastOnce('마나가 모자라 일부만 나왔다');sfx('mag');shake=.12;parts.push({ring:1,big:34,x:hpx+8,y:hpy+8,l:.45,m:.45,c:'#6fb8ff'});dirty=1;return}if(k.sp==='stop'){tstop=Math.min(9,k.b.ts*Math.min(1.8,u));shots=[];sfx('mag');parts.push({ring:1,big:150,x:hpx+8,y:hpy+8,l:.6,m:.6,c:'#8fe3f2'});toastOnce('시간이 멈췄다!')}
 else{const t=stats(),v=Math.max(...hist3,S.hp,t.mhp*.3*k.b.rw);S.hp=Math.min(t.mhp,Math.round(v));for(const c in cds)if(c!==k.id&&c!=='pot')cds[c]=0;hpo=0;sfx('heal');parts.push({ring:1,big:70,x:hpx+8,y:hpy+8,l:.6,m:.6,c:'#ffd166'});burst(hpx+8,hpy,30,'#8fe3f2')}
 if(combat>0)train(SKILLS.find(q=>q.id===k.id),needOf(k)/8);dirty=1}

// ---------- 신전과 시험장 ----------
NPCS.echo={n:'희미한 목소리',look:{hair:'#bfe8ff',skin:'#e6f6ff',top:'#8fd8ff',robe:1,long:1,hat:'halo',belt:'#dff1f7'},talk:['…아직은 때가 아니다.']};
MAPDEF.temple={w:23,h:27,fill:'#',seed:1701,p:{n:'잊힌 신전',floor:'ice',wall:'wcave',bgm:'cave',cave:1,dark:.35,amb:'snow'},make(M){M.rect(4,4,15,15,'_');M.rect(10,19,3,8,'_');for(const x of[6,16])for(const y of[7,11,15])M.obj('pillar',x,y);M.exits=[10,11,12].map(x=>({x,y:26,to:'snow',tx:36,ty:2,d:'down'}));M.npcs=[['echo',11,6,'down']]}};
MAPDEF.t3arena={w:27,h:25,fill:'#',seed:1709,p:{n:'거울의 제단',floor:'ice',wall:'wcave',bgm:'boss',cave:1,dark:.2,amb:'snow'},make(M){M.blob(13,12.5,11,9.6,'_');M.exits=[];M.start=[13,18]}};
{const D=MAPDEF.snow,f=D.make;D.make=function(M){f.call(this,M);M.rect(36,0,2,6,',');M.exits.push(...[36,37].map(x=>({x,y:0,to:'temple',tx:11,ty:24,d:'up',flag:'temple'})))}}
SIGN.snow='서쪽: 안개 늪. 동쪽: 태양 사막. 북동쪽: (글씨가 지워져 읽을 수 없다)';
// 히든 직업을 부르는 곳: [맵, x, y, 꿈속의 말]
const CALL3={abyss:['d8',0,0,'용의 뼈가 묻힌 곳에서 죽은 것들이 왕을 부른다'],titan:['snow',31,12,'얼어붙은 물가에서 누군가 끝없이 주먹을 내지른다'],hero:['dojo',11,9,'처음 막대기를 휘두르던 그곳이 떠오른다'],saint:['desert',23,10,'모래 위에 남은 기둥들 사이로 빛이 내려온다'],dragoon:['dcave',0,0,'용의 피가 끓는다. 그가 기다리고 있다']};
const up3=(j=S.job)=>Object.keys(JOBS).find(k=>JOBS[k].t3===j),can3=()=>S.lv>=50&&!!up3(),hid3=()=>!!JOBS[S.job].hid;
const master3=id=>can3()&&!hid3()&&MASTER[id]?.base===S.path[1];
function hint3(){if(!can3())return'';return hid3()?`<em>부르는 소리</em><span>${CALL3[S.job]?.[3]||''}</span>`:S.flags.temple?'<em>3차 전직</em><span>얼어붙은 설원 북동쪽, 잊힌 신전</span>':'<em>3차 전직</em><span>스승이 부르고 있다</span>'}
// 그 직업이 찾아왔을 때만 목소리가 나타난다
function ents3(){const c=CALL3[S.job];if(!c||!can3()||c[0]!==M.id||M.id==='dcave')return;let[,x,y]=c;if(M.dun){const z=M.zones[2];x=z.x+4;y=z.y+3}let best=null,bd=1e9;for(let b=1;b<M.h-1;b++)for(let a=1;a<M.w-1;a++){const q=Math.hypot(a-x,b-y);if(q>=bd||wall(a,b)||M.exits.some(e=>Math.abs(e.x-a)+Math.abs(e.y-b)<2)||M.ents.some(e=>e.x===a&&e.y===b))continue;let n=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if((i||j)&&!wall(a+i,b+j))n++;if(n<7)continue;bd=q;best=[a,b]}
 if(best)M.ents.push({id:'echo',x:best[0],y:best[1],px:best[0],py:best[1],dir:'down',home:best,t:9e9})}

// ---------- 시험 ----------
Object.assign(MON,{
 shadow:{n:'나의 그림자',lv:50,scale:4,boss:1,elite:1,hp:25,a:3.2,d:1.5,s:1.3,big:['그림자',1.8],drop:[]},
 arden3:{n:'용왕 아르덴',of:'dragon',col:'#e0a93a',lv:50,scale:5,boss:1,elite:1,hp:30,a:3.4,d:1.6,s:1.2,big:['용왕의 숨결',1.8],drop:[]},
 wraith3:{n:'이름 잃은 망령',of:'ghost',col:'#6a3fb0',lv:50,scale:1,elite:1,hp:4.4,a:2,d:1.2,s:1.3,drop:[]},
 stone3:{n:'만년 바위',of:'crystal',col:'#8f9fb0',lv:50,dummy:1,elite:1,hp:20,a:0,d:1,s:0,drop:[]},
 past1:{n:'기억 속의 고블린 두목',of:'chief',col:'#8fd8ff',lv:50,scale:3,boss:1,elite:1,hp:11,a:2.8,d:1.3,s:1,big:['기억',1.8],drop:[]},
 past2:{n:'기억 속의 수정 골렘',of:'crystal',col:'#8fd8ff',lv:50,scale:3,boss:1,elite:1,hp:12,a:2.8,d:1.4,s:.8,big:['기억',1.8],drop:[]},
 past3:{n:'기억 속의 파수장',of:'ember',col:'#8fd8ff',big2:1,lv:50,scale:4,boss:1,elite:1,hp:14,a:3,d:1.4,s:1.1,big:['기억',1.8],drop:[]}});
SEQ.past1=SEQ.chief;SEQ.past2=SEQ.crystal;SEQ.past3=SEQ.ember;SEQ.arden3=[['west','in','run','out','stop','cross','roll','east'],['diag','out','roll','in','east','stop','out','run','west']];SEQ.shadow=[[],[]];
function shadowSeq(j){let h=0;for(const c of j)h=(h*31+c.charCodeAt(0))|0;const r=rng(9001+Math.abs(h)%5000),K=Object.keys(MOVES),mk1=n=>{const o=[];while(o.length<n){const k=K[r()*K.length|0];if(!o.slice(-2).includes(k))o.push(k)}return o};return[mk1(7),mk1(8)]}
let T3=null;// {k 종류, st 시작했나, t 남은 시간, left 남은 수, ret 돌아갈 곳}
const KIND3={titan:'hits',abyss:'waves',hero:'rush',saint:'light',dragoon:'arden'};
const voice=async(...l)=>{for(const t of l)await say(T3?.who||'echo',t)};
function text3(){if(!T3)return'';const s=Math.max(0,Math.ceil(T3.t));return{boss:'<em>그림자의 시험</em><span>나 자신을 이기기</span>',arden:'<em>용왕의 시험</em><span>아르덴의 진짜 모습을 이기기</span>',hits:`<em>만 번의 주먹</em><span>바위 때리기. 남은 횟수 ${Math.max(0,T3.left)}</span><span>남은 시간 ${s}초</span>`,waves:`<em>왕의 자격</em><span>망령 굴복시키기. 남은 망령 ${mobs.length+T3.left}</span><span>남은 시간 ${s}초</span>`,rush:`<em>지나온 길</em><span>기억 속의 적 이기기 (${Math.min(3,T3.n||1)}/3)</span>`,light:`<em>빛의 길</em><span>빛에서 벗어나지 않고 버티기</span><span>${s}초만 더!</span>`}[T3.k]}
function clear3(){mode='talk';held=[];path=[];tgt=null;heldAtk=false;shots=[];aoe=[];tstop=0}
async function start3(k,who){const ret=[S.map,S.x,S.y,S.dir];$('#fade').classList.add('on');await sleep(240);S.ret3=ret;enter('t3arena',13,18,'up');T3={k,who,st:0,t:9e9,left:0,ret,n:1};hud();$('#fade').classList.remove('on');clear3();const t=stats();S.hp=t.mhp;S.mp=t.mmp;
 await voice(...{boss:['거울 앞에 서라. 마지막 적은 언제나 자기 자신이다.'],arden:['나의 기사여. 이번에는 사람의 모습으로 상대하지 않겠다.','용왕의 자리를 원한다면, 나를 넘어서라!'],hits:['이 바위는 만 년 동안 누구의 주먹에도 깨지지 않았다.','시간 안에 부숴 보아라. 하늘이 무너져도 주먹을 멈추지 마라.'],waves:['이름을 잃은 것들이 몰려온다. 굴복시켜라. 그러면 너를 왕이라 부를 것이다.'],rush:['네가 지나온 길을 다시 걸어 보아라.','처음에 외웠던 것들을… 아직 기억하고 있느냐?'],light:['빛은 한곳에 머물지 않는다. 빛을 따라 걸어라.','빛 밖의 어둠이 너를 삼킬 것이다.']}[k]);
 if(!T3)return;T3.st=1;const put=(id,x,y)=>{const m=makeMob(id,x,y,null);mobs.push(m);return m},boss=id=>{const m=put(id,13,9);if(S.x===13&&S.y===9)S.y=12;aggro(m,0);bossStart(m)};
 if(k==='boss'){SEQ.shadow=shadowSeq(S.job);boss('shadow')}if(k==='arden')boss('arden3');if(k==='rush')boss('past1');
 if(k==='hits'){put('stone3',13,11);T3.left=225;T3.t=60;T3.next=2}if(k==='waves'){T3.left=26;T3.t=100;T3.wave=0;wave3()}if(k==='light'){T3.t=55;T3.lx=13;T3.ly=15;T3.gx=13;T3.gy=9;T3.next=2;T3.out=0}
 T3.src=makeMob('arden3',13,4,null);T3.src.dummy=1;mode='map';dirty=1}
function wave3(){const n=Math.min(T3.left,4+T3.wave);T3.wave++;for(let i=0;i<n;i++)for(let k=0;k<40;k++){const x=4+Math.random()*19|0,y=5+Math.random()*14|0;if(wall(x,y)||Math.hypot(x-S.x,y-S.y)<3.5||mobs.some(m=>m.x===x&&m.y===y))continue;const m=makeMob('wraith3',x,y,null);mobs.push(m);aggro(m,0);burst(x*T+8,y*T+8,16,'#8f5fe0');T3.left--;break}}
const free3=()=>{for(let k=0;k<60;k++){const x=6+Math.random()*15,y=6+Math.random()*12;if(!wall(Math.round(x),Math.round(y))&&Math.hypot(x-T3.lx,y-T3.ly)>4)return[x,y]}return[13,12]};
function rain3(dt,every,n,p,d){T3.next-=dt;if(T3.next>0)return;T3.next=every;const hit=(x,y,r)=>aoe.push({x,y,r,t:0,d,p,e:T3.src});hit(hpx/T,hpy/T,1.2);for(let i=0;i<n;i++)hit(4+Math.random()*19,4+Math.random()*16,1.1+Math.random()*.8)}
function tick3(dt){boneTick(dt);specTick(dt);palTick(dt);blessTick(dt);hardTick(dt);if(tstop>0)tstop-=dt;hT-=dt;if(hT<=0){hT=.5;hist3.push(S.hp);if(hist3.length>12)hist3.shift()}
 for(const g of[...ghosts]){g.t-=dt;g.a+=dt*2;if(g.t<=0||S.job!=='doomking'){ghosts.splice(ghosts.indexOf(g),1);continue}if((g.c-=dt)<=0){g.c=.9;const e=mobs.filter(m=>m.hp>0&&!m.dummy&&(m.ag||pd(m)<3)&&pd(m)<5.5).sort((a,b)=>pd(a)-pd(b))[0];if(e){const st=stats();parts.push({orb:1,x:hpx+8+Math.cos(g.a)*18,y:hpy-4+Math.sin(g.a)*8,e,l:.18,m:.18,c:'#b58be0'});later(.18,()=>{if(e.hp>0)hurtMob(e,dmg(Math.max(st.atk,st.mag),e.def,.8),'')})}}}
 if(!T3||!T3.st)return;const o=Math.ceil(T3.t);T3.t-=dt;if(Math.ceil(T3.t)!==o)dirty=1;const k=T3.k;
 if(k==='boss'){const m=mobs.find(m=>m.id==='shadow');if(!m)return void win3();if(m.ph==='chase'&&(T3.cs=(T3.cs??1)-dt)<=0){T3.cs=1.25;const L=skills().filter(q=>q.p),q=pickOf(L.length?L:[basic()]);float(m.px*T+8,m.py*T-46,evo(q).n,'b');sfx('mag');aoe.push({x:hpx/T,y:hpy/T,r:q.all?2.1:1.3,t:0,d:.75,p:q.all?1:1.25,e:m})}}
 if(k==='arden'&&!mobs.some(m=>m.boss))return void win3();
 if(k==='rush'&&!mobs.some(m=>m.boss)){if(T3.n>=3)return void win3();T3.n++;const t=stats();S.hp=Math.min(t.mhp,S.hp+Math.round(t.mhp*.35));S.mp=t.mmp;sfx('heal');toast(['','','광산의 울음소리가 들린다','성소의 불길이 타오른다'][T3.n]);const m=makeMob('past'+T3.n,13,9,null);mobs.push(m);aggro(m,0);bossStart(m)}
 if(k==='waves'){if(!mobs.length){if(T3.left>0)wave3();else return void win3()}if(T3.t<=0)return void fail3()}
 if(k==='hits'){if(T3.left<=0){const m=mobs[0];if(m){burst(m.px*T+8,m.py*T,70,'#c9d6e6');shake=.6;sfx('slam')}return void win3()}if(T3.t<=0)return void fail3();rain3(dt,1.5,2,1,.95)}
 if(k==='light'){const u=1-T3.t/55,dx=T3.gx-T3.lx,dy=T3.gy-T3.ly,q=Math.hypot(dx,dy),v=(1.5+u*1.5)*dt;if(q<v)[T3.gx,T3.gy]=free3();else{T3.lx+=dx/q*v;T3.ly+=dy/q*v}
  if(Math.hypot(hpx/T-T3.lx,hpy/T-T3.ly)>2.5){if((T3.out+=dt)>=.5){T3.out=0;const st=stats(),d=Math.round(st.mhp*.07);S.hp=Math.max(0,S.hp-d);heroFl=.15;float(hpx+8,hpy-8,d,'b');sfx('hurt');dirty=1;if(S.hp<=0)return void lose()}}else T3.out=0;if(T3.t<=0)return void win3();rain3(dt,1.6-.5*u,2,1.1,1.05)}}
function draw3(ox,oy){if(tstop>0){cx.fillStyle=`rgba(90,170,230,${Math.min(.22,tstop*.2)})`;cx.fillRect(0,0,VW,VH)}
 for(const g of ghosts){const x=hpx+8+Math.cos(g.a)*18-ox|0,y=hpy-4+Math.sin(g.a)*8-oy|0;cx.fillStyle=OUT;cx.fillRect(x-4,y-4,8,9);cx.fillStyle='#b58be0';cx.fillRect(x-3,y-3,6,7);cx.fillStyle='#fff';cx.fillRect(x-2,y-1,1,2);cx.fillRect(x+1,y-1,1,2)}}
// 빛의 길은 바닥에 그린다
function floor3(ox,oy){if(T3?.k!=='light'||!T3.st)return;const X=T3.lx*T+8-ox,Y=T3.ly*T+8-oy,out=Math.hypot(hpx/T-T3.lx,hpy/T-T3.ly)>2.5;cx.fillStyle=`rgba(255,241,184,${.3+.06*Math.sin(time*6)})`;cx.beginPath();cx.arc(X,Y,2.7*T,0,7);cx.fill();cx.strokeStyle=out?'#ff5a4a':'#ffd166';cx.lineWidth=2;cx.beginPath();cx.arc(X,Y,2.7*T,0,7);cx.stroke()}
const home3=async()=>{const r=S.ret3||['village',17,18,'down'];delete S.ret3;await go(r[0],r[1],r[2],r[3])};
async function fail3(){if(!T3)return;clear3();mobs=[];timers=[];const who=T3.who;T3=null;sfx('bad');await say(who||'echo','시간이 다했다. 아직은 때가 아니구나. 다시 찾아오너라.');await home3();hud()}
async function win3(){if(!T3)return;const who=T3.who,k=T3.k;T3.st=0;clear3();mobs=[];const t=stats();S.hp=t.mhp;S.mp=t.mmp;hpo=0;sfx('lv');
 await voice({boss:'그림자가 고개를 숙이고 네 안으로 스며든다. 이제 너를 막을 것은 없다.',arden:'하하하! 훌륭하다. 이제 네가 용들의 왕이다.',hits:'만 년의 바위가 무너졌다. 네 주먹에는 이제 끝이 없다.',waves:'이름 잃은 것들이 무릎을 꿇는다. 왕이시여.',rush:'지나온 모든 길이 너를 만들었다. 사람들은 너를 전설이라 부를 것이다.',light:'빛이 너를 따라왔구나. 등 뒤를 보아라. 날개가 돋아 있다.'}[k]);
 const js=[up3(),...(S.flags.clock?['chrono']:[])];let sel=null;T3=null;
 while(true){sel=null;await waitPanel(r=>panel('3차 전직','','<small class="dim">한번 정하면 되돌릴 수 없어요. 지금까지의 기술은 모두 남아요.</small>'+js.map(j=>`<div class="it"><canvas data-j="${j}"></canvas><div><b>${JOBS[j].n}</b> ${JOBS[j].hid?'<small class="gd">히든 직업</small>':''}<br><small>${JOBS[j].d}</small><br><small class="gd">고유 능력: ${JOBS[j].ps}</small><br>${SKILLS.filter(k=>k.j===j).map(k=>`<small><span class="gd">${k.n}</span> Lv.${k.lv}, ${k.d}</small>`).join('<br>')}</div><button data-a="${j}">선택</button></div>`).join(''),a=>{sel=a;closePanel()},r));if(sel)break;if(await say(null,'아무것도 고르지 않으면 시험을 처음부터 다시 치러야 한다. 정말 그만둘까?',['다시 고른다','그만둔다'])===1)break}
 if(!sel)return void await home3();
 $('#fade').classList.add('on');await sleep(450);S.path.push(sel);S.job=sel;['str','int','vit','agi'].forEach((a,i)=>S.st[a]+=JOBS[sel].grow[i]*6);buff=null;ghosts=[];hist3=[];fillBar();const z=stats();S.hp=z.mhp;S.mp=z.mmp;$('#fade').classList.remove('on');shake=.6;for(const c of['#ffd166','#8fd8ff','#fff7e6'])burst(hpx+8,hpy,60,c);sfx('lv');toast(`3차 직업 ${JOBS[sel].n}(으)로 전직했습니다!`);toast('고유 능력: '+JOBS[sel].ps);const n=SKILLS.filter(k=>k.j===sel&&k.lv<=S.lv);n.forEach(k=>toast('새 기술: '+k.n));if(n.some(k=>!S.bar.includes(k.id)))toast('메뉴의 단축키 탭에서 새 기술을 넣어 보세요');hud();await sleep(900);await home3();save();hud()}
const ASK3={boss:'네 그림자와 싸우겠느냐? 지면 모든 것을 잃는다.',hits:'만 년의 바위에 주먹을 겨루겠느냐? 지면 모든 것을 잃는다.',waves:'죽은 것들의 왕이 되겠느냐? 지면 모든 것을 잃는다.',rush:'지나온 길을 다시 걷겠느냐? 지면 모든 것을 잃는다.',light:'빛의 길을 걷겠느냐? 지면 모든 것을 잃는다.'};
async function echoTalk(){if(!can3())return void await say('echo',JOBS[S.job].t3?'그대의 길은 이미 끝에 닿았다. 이제 그대가 길이다.':'…아직은 때가 아니다.');const k=hid3()?KIND3[S.job]:'boss';if(hid3()&&M.id==='temple')return void await say('echo','그대를 부르는 곳은 여기가 아니다.');
 await say('echo',hid3()?'드디어 왔구나. 오래 기다렸다.':'스승의 가르침을 모두 삼킨 자여. 여기까지 잘 왔다.');if(await say('echo',ASK3[k],['시험을 받는다','준비하고 오겠다']))return;await start3(k,'echo')}
async function arden3Talk(){await say('arden','돌아왔구나, 나의 기사여. 이제 그 눈은 기사의 눈이 아니구나.');if(await say('arden','용왕의 자리에 도전하겠느냐? 지면 모든 것을 잃는다.',['도전한다','준비하고 오겠다']))return;await start3('arden','arden')}
async function masterSend(id){await say(id,'이제 내가 더 가르칠 것은 없다. 너는 이미 나를 넘어섰어.');await say(id,S.flags.temple?'설원 북동쪽 끝, 잊힌 신전으로 가거라. 거기서 마지막 적을 만나게 될 거다.':'얼어붙은 설원 북동쪽 끝에 잊힌 신전이 있다. 눈보라를 뚫는 법을 알려주마. 거기서 네 마지막 적을 만나거라.');if(!S.flags.temple){S.flags.temple=1;sfx('chest');toast('잊힌 신전으로 가는 길이 열렸다');hud();save()}}
