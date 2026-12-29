// 네크로맨서(옛 심연의 군주)와 그림자 군주. 쓰러뜨린 적의 혼을 흡수해 두었다가, 그 몬스터 모습의 혼으로 꺼내 같이 싸운다. 저장이 깨지지 않게 안쪽 이름(abyss, doomking)은 그대로 쓴다
const mixIn=(a,b)=>Object.defineProperties(a,Object.getOwnPropertyDescriptors(b));
// 품는 혼은 레벨이 오를수록 늘어난다. 혼 해방의 숙련도가 1 오를 때마다 저장 +10. 꺼내는 수에는 한계가 없다 (OUTTOP은 게임이 느려지지 않게 하는 안전선)
// outCap은 위력의 기준. 많이 나와도 하나하나는 약해지지 않는다
const OUTTOP=1000;
const heroLv=()=>typeof S==='undefined'||!S?10:S.lv,legUp=()=>typeof S==='undefined'||!S?0:skl('legion')-1,soulCap=(j,l)=>5*(15+Math.floor(l/2)+(j==='doomking'?20:0)+legUp()*2),outCap=(j,l)=>Math.min(60,5+Math.floor(l/6)+(j==='doomking'?8:0)+legUp());
const soulPs=j=>`적을 쓰러뜨리면 파란 혼이 떨어지고, 다가가면 먹는다. 레벨과 혼 해방의 숙련도가 오를수록 많이 품는다 (지금 ${soulCap(j,heroLv())}). 품고 있는 혼은 마나가 되는 만큼 모두 불러낼 수 있다. 품은 혼 하나마다 공격력과 마법력 +2% (최대 +40%)`;
BASIC.soul={id:'b_soul',n:'혼불',t:'best',p:.9,mp:0,fx:'dark',rng:4};
mixIn(JOBS.abyss,{n:'네크로맨서',look:{top:'#26302c',robe:1,hat:'hood',hatc:'#1a2420',cape:'#5fb07a',belt:'#e6e0d0'},d:'쓰러뜨린 적의 혼을 먹고, 그 혼을 불러내 싸운다.',get ps(){return soulPs('abyss')}});
mixIn(JOBS.doomking,{n:'그림자 군주',look:{top:'#120e1c',robe:1,hat:'crown',hatc:'#8a6fe0',cape:'#3a2a70',belt:'#6fb8ff'},d:'그가 삼킨 혼은 모두 그의 그림자가 된다.',get ps(){return '그림자가 1.25배 강함. 그림자는 쓰러져도 마나를 써서 계속 되살아난다 (최대 MP의 4%, 던전 몬스터 6%, 보스 10%). 한 싸움에서 거듭 되살아날수록 25%씩 더 든다. 마나가 모자라면 영영 사라진다. 레벨 80, 그림자 해방 숙련도 20이 되면 검은 심장을 얻는다. '+soulPs('doomking')}});
{const k=id=>SKILLS.find(k=>k.id===id),set=(id,o)=>{const q=k(id);for(const x of['p','all','st','vs','chain','drain'])if(!(x in o))delete q[x];mixIn(q,o)};
set('soul',{n:'영혼 흡수',t:'buff',sp:'recall',b:{rc:2},mp:3,free:1,cd:4,d:'불러낸 혼을 모두 다시 흡수한다. 다친 혼도 다음에 부르면 멀쩡하다. 주위에 떨어진 파란 혼도 끌어오고, 흡수한 혼 하나마다 HP를 1% 회복한다 (최대 30%)'});
set('legion',{n:'혼 해방',t:'buff',lv:10,sp:'raise',b:{rs:3},mp:7,cd:3,get d(){return `품고 있는 혼을 마나가 되는 만큼 모두 불러낸다. 근거리와 원거리를 한 번에 몇씩 부를지는 바로 아래 칸에서 정한다. 불러낸 혼은 쓰러질 때까지 곁에서 싸운다. 숙련도가 1 오를 때마다 품을 수 있는 혼이 열씩 늘고 위력도 오른다. 아무리 많이 나와도 하나하나는 약해지지 않는다. 살아 있을 때의 특성(원거리, 근거리, 독, 흡혈)도 그대로 쓴다. 잡을 때의 레벨과 강함을 그대로 물려받는다. 강한 적의 혼일수록 강하지만, 부를 때 하나마다 마나가 더 든다. 마나가 모자라면 되는 만큼만 나온다. 혼이 준 대미지로 숙련도가 오른다`}});
set('end',{n:'혼 폭발',t:'best',sp:'blast',p:2.5,all:1,st:['poison',.5],cd:10,d:'가진 혼 가운데 가장 약한 열을 자폭병으로 보낸다. 적에게 달려가 크게 터지고, 자주 중독시킨다. 터진 혼은 영영 사라지지만 나머지는 그대로 남는다'});
set('doomk0',{n:'망령 사슬',t:'best',p:3.1,chain:6,d:'망령이 최대 6번 옮겨 붙는다'});
set('doomk1',{n:'명계의 문',t:'best',p:3.2,all:1,st:['poison',.7],raise:2,d:'적 전체. 자주 중독. 품은 혼 둘이 함께 뛰쳐나온다'});
set('doomk2',{n:'혼의 행진',t:'best',p:4.2,all:1,rad:1.4,bone:.04,d:'넓은 범위. 품은 혼 하나마다 위력 4% 증가 (최대 1.8배)'})}
Object.assign(SA,{legion:['soul','#8fc8ff','#1f3a6a','rise'],b_soul:['flame','#6fb8ff','#1f3a6a','thrust'],soul:['hand','#b58be0','#1f1a30','rise'],end:['burstx','#6fb8ff','#3a2440','fall'],doomk1:['gate','#7fe08a','#0f1a14','pop'],doomk2:['skull','#7fe08a','#2a1a3a','fall']});
// 그림자 군주가 되면 모든 기술 이름이 그림자로 바뀐다
const LORD=()=>typeof S!=='undefined'&&S?.job==='doomking',soulW=()=>LORD()?'그림자':'혼';
for(const[id,b]of Object.entries({soul:'그림자 흡수',legion:'그림자 해방',end:'그림자 폭발'})){const q=SKILLS.find(k=>k.id===id),a=q.n;Object.defineProperty(q,'n',{get:()=>LORD()?b:a,enumerable:true,configurable:true})}
for(const[id,b]of Object.entries({doomk0:'그림자 사슬',doomk1:'그림자 문',doomk2:'그림자 행진'}))SKILLS.find(k=>k.id===id).n=b;
Object.defineProperty(BASIC.soul,'n',{get:()=>LORD()?'그림자 불꽃':'혼불',enumerable:true});
SKILLS.find(k=>k.id==='doomk0').d='그림자가 최대 6번 옮겨 붙는다';
// ---------- 혼 ----------
// S.souls: 흡수해 둔 혼(몬스터 이름표). minions: 밖으로 나와 싸우는 혼
let minions=[];const BONE=()=>S.job==='abyss'||S.job==='doomking',soulMax=()=>soulCap(S.job,S.lv),outMax=()=>OUTTOP,soulN=()=>BONE()?(S.souls||[]).length:0;
// 레벨을 물려받은 혼의 이름표: "icewisp@67.23" = 67레벨, 기준보다 23 높음. MON에 보이지 않게 등록해 두어 다른 곳에서는 보통 몬스터처럼 쓴다
const soulBase=id=>id.replace(/@[\d.]+/,'');
function regSoul(key){if(MON[key]||typeof key!=='string'||!key.includes('@'))return key;const[b,t]=key.split('@'),[lv,g]=t.split('.').map(Number),o=MON[b];if(!o)return key;Object.defineProperty(MON,key,{enumerable:false,configurable:true,writable:true,value:{...o,n:gapName(g||0,Math.max(1,lv-(g||0)))+o.n,lv,gap:g||0,scale:undefined,fixed:1}});return key}
function soulKey(e){const b=soulId(e.id),lv=e.lv||MON[b].lv,g=e.dl||0;return!MON[b]||lv===MON[b].lv&&!g?b:regSoul(`${b}@${lv}.${g}`)}
const regAll=s=>{for(const i of[...(s.souls||[]),...(s.out||[]).map(o=>o[0]),...Object.values(s.cmd||{}).map(c=>c?.id),s.beast?.id])if(i)regSoul(i)};
const gapPow=id=>1.03**(MON[id]?.gap||0);
const soulSpr=id0=>(()=>{const id=soulBase(id0);const c=LORD()?'sh':'so';return chars[c+id]||(chars[c+id]=recolor(monSprite(id),LORD()?'#4a3f9a':'#9fd0ff',1))})(),soulId=id=>id.startsWith('tw')?MON[id].of:id;
// 검은 심장: 그림자 군주가 충분히 강해지면 가슴에서 뛰기 시작한다. 끼면 최대 MP가 100000. 재생 비용과 전투 중 회복은 원래 MP(mmp0)를 기준으로 한다
addEq('blackheart',{n:'검은 심장',slot:'c',str:60,int:60,vit:60,price:0,f:{amp:.1},d:'최대 MP +100000. 그림자들이 이 고동에 맞춰 걷는다'});
const HEART={lv:80,sk:20},HEARTMP=1e5;
let heartT=0;function heartTick(dt){if(!LORD()||S.flags.heart||(heartT-=dt)>0)return;heartT=1;if(combat>0||S.lv<HEART.lv||skl('legion')<HEART.sk||mode!=='map'||ui.length)return;S.flags.heart=1;addGear('blackheart');shake=.8;sfx('lv');for(const c of['#120e1c','#4a3f9a','#8a6fe0'])burst(hpx+8,hpy,60,c);parts.push({ring:1,big:120,x:hpx+8,y:hpy+8,l:.9,m:.9,c:'#8a6fe0'});save();lock(async()=>{await say(null,'쿵… 쿵… 가슴 속에서 무언가 뛰기 시작했다. 네 심장이 아니다.');await say(null,'모든 그림자가 한꺼번에 무릎을 꿇는다. 손안에 검은 심장이 놓여 있다.');toast('검은 심장을 얻었다! 장비 탭에서 끼면 최대 MP가 100000 늘어난다')})()}
const soulPas=(r,s)=>{if(s.eq?.c==='blackheart'){r.mmp0=r.mmp;r.mmp+=HEARTMP}if(s.job!=='abyss'&&s.job!=='doomking')return;const m=1+.02*Math.min(20,(s.souls||[]).length);r.atk=Math.round(r.atk*m);r.mag=Math.round(r.mag*m)};
// 적의 몸에서 혼이 빠져나와 빨려 들어온다
function sip(id,x,y,back){const L=S.souls=S.souls||[];for(let i=0;i<(parts.length>300?1:7);i++)parts.push({orb:1,x:x*T+8+rnd(-7,7),y:y*T+rnd(-6,8),e:{get px(){return hpx/T},get py(){return hpy/T}},l:.3+i*.05,m:.3+i*.05,c:i%2?'#6fb8ff':'#dcefff'});L.push(soulId(id));dirty=1;/* 가득 찼을 때 새로 먹으면 가장 약한 혼 하나가 빠진다. 되돌아온 혼(back)은 자리가 없어도 품는다 */if(!back&&L.length>soulMax()){let w=0;for(let i=1;i<L.length;i++)if(soulLv(L[i])<soulLv(L[w]))w=i;L.splice(w,1)}}
// 강한 순서: 보스, 던전 몬스터, 레벨. 레벨이 높은 몬스터의 혼일수록 공격과 체력도 세다
const soulLv=id=>(MON[id]?.lv||1)+(MON[id]?.boss?200:MON[id]?.elite?60:0)+(MON[id]?.gap||0)*2,soulGrow=id=>(.9+Math.min(200,MON[id]?.lv||1)/200)*gapPow(id);
// 쓰러진 자리에 파란 혼이 떠 있다. 다가가야 먹는다
// hm: 그림자가 잡은 적의 혼은 어디서든 나에게 날아온다
function dropSoul(id,x,y,hm){if(loot.filter(o=>o.so).length>40){if(hm)eatSoul({so:soulId(id),x:hpx,y:hpy});return}loot.push({pull:hm?1:0,hm,so:soulId(id),x:x*T+8,y:y*T+8,vx:0,vy:0,z:0,t:0})}
function soulStep(o,dt){o.t+=dt;if(o.t>40){loot.splice(loot.indexOf(o),1);return}if(o.t<.5)return;const dx=hpx+8-o.x,dy=hpy+8-o.y,d=Math.hypot(dx,dy);if(d<11){loot.splice(loot.indexOf(o),1);take(o)}else if(d<26||o.pull){const v=o.hm?420:o.pull?210:110;o.x+=dx/d*Math.min(d,v*dt);o.y+=dy/d*Math.min(d,v*dt)}}
// 저장에 자리가 있으면 그냥 저장으로 들어간다. 저장이 가득 차 있으면, 가진 것 중 가장 약한 혼(저장, 소환 모두)과 새 혼을 견주어 새 혼이 더 셀 때만 바꾼다
let tkT=-9;
function eatSoul(o){const id=o.so,X=(o.x-8)/T,Y=(o.y-8)/T;if(id.startsWith('pal:'))return eatPal(id.slice(4),X,Y);sfx('ok');dirty=1;
 if(soulN()<soulMax()){sip(id,X,Y);return float(hpx+8,hpy-16,`Lv.${MON[id].lv} ${MON[id].n}의 혼`,'h')}
 const L=S.souls;let w=0;for(let i=1;i<L.length;i++)if(soulLv(L[i])<soulLv(L[w]))w=i;const m=rankFile().reduce((a,b)=>!a||soulLv(b.id)<soulLv(a.id)?b:a,null),out=m&&soulLv(m.id)<soulLv(L[w]),old=out?m.id:L[w];
 if(soulLv(id)<=soulLv(old)){burst(o.x,o.y,10,'#6fb8ff');return float(hpx+8,hpy-16,'가진 것보다 약한 혼','n')}
 if(out){const{x,y,t,k}=m;minions.splice(minions.indexOf(m),1);const q=putSoul(id,t,k);q.x=x;q.y=y;burst(x*T+8,y*T+6,26,LORD()?'#8a6fe0':'#6fb8ff')}else{L.splice(w,1);sip(id,X,Y)}
 float(hpx+8,hpy-16,`${MON[id].n}의 혼`,'h');if(time-tkT>1.5){tkT=time;toast(`더 센 ${LORD()?'그림자로':'혼으로'} 바뀌었다: ${MON[old].n} → ${MON[id].n}`)}}
function soulDraw(o,ox,oy){if(o.t>34&&(o.t*6|0)%2)return;const g=Math.min(1,o.t/.5),X=Math.round(o.x-ox),Y=Math.round(o.y-oy-7*g+Math.sin(time*3+o.x)*2),big=MON[o.so]?.boss?1.5:1,R=15*big,z=cx.createRadialGradient(X,Y,1,X,Y,R);z.addColorStop(0,'#6fb8ff');z.addColorStop(1,'#3a7bff00');cx.globalAlpha=.75*g;cx.fillStyle=z;cx.fillRect(X-R,Y-R,R*2,R*2);cx.globalAlpha=g;
 const p=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(Math.round(X+x*big),Math.round(Y+y*big),Math.ceil(w*big),Math.ceil(h*big))},f=(time*7+o.x|0)%2;p(-4,-3,8,7,'#17305f');p(-3,-5,6,10,'#17305f');p(f?-1:0,-9,2,4,'#17305f');p(-3,-2,6,5,'#4a9bff');p(-2,-4,4,8,'#4a9bff');p(f?0:-1,-7,1,3,'#8ccaff');p(-1,-2,3,4,'#c9e8ff');p(-2,-1,1,2,'#17305f');p(1,-1,1,2,'#17305f');cx.globalAlpha=1}
// 불러낸 혼은 시간이 아니라 체력이 다하면 사라진다. t는 체력 배수(진화), k는 위력 배수(진화)
const soulHp=m=>Math.round(stats().mhp*1.3*soulGrow(m.id)*(m.t||1)*(MON[m.id].boss?2.2:MON[m.id].elite?1.4:1)*(m.cm?cmPow(m.cm.l)*1.3:1));
function putSoul(id,t,k,q=1){let X=hpx/T,Y=hpy/T;for(let i=0;i<12;i++){const a=hpx/T+rnd(-1.6,1.6),b=hpy/T+rnd(-1.6,1.6);if(!wall(Math.round(a),Math.round(b))){X=a;Y=b;break}}const m={id,k,t,q,x:X,y:Y,c:rnd(.2,.6),f:0,l:1,w:0,o:Math.random()*6.3,up:.4,iv:0,sh:0};minions.push(m);if(minions.length<80||Math.random()<.06)burst(X*T+8,Y*T+8,16,'#6fb8ff');return m}
// 한 번에 불러낼 수. 근거리와 원거리를 따로 정한다. 정하지 않은 쪽(null)은 부를 수 있는 만큼 모두
const isFarS=id=>!!MON[id]?.far,callOf=f=>S.call?.[f]??null;
function setCall(f,v){const c=S.call=S.call||{};if(v==='max')delete c[f];else if(v==='zero')c[f]=0;else{const o=callOf(f),all=[...(S.souls||[]),...rankFile().map(m=>m.id)].filter(i=>isFarS(i)===(f==='f')).length;if(o==null&&+v>0)return;const n=(o??all)+ +v;c[f]=clamp(n,0,OUTTOP)}sfx('ok');save()}
const callUI=()=>`<div class="it" style="border:2px solid var(--gold)"><div><b class="gd">한 번에 불러낼 ${soulW()} 수</b><br><small>${LORD()?'그림자':'혼'} 해방을 쓸 때마다 이만큼씩, 강한 것부터 나와요. 다시 쓰면 그만큼 더 나와요. 저장된 것까지 모두 부를 수 있어요. 센 ${LORD()?'그림자':'혼'}일수록 마나가 많이 들어요. <span class="gd">지금 부르면 MP 약 ${cnt(callMp())}</span></small>${[['n','근거리'],['f','원거리']].map(([f,n])=>`<div class="row" style="margin-top:8px"><span>${n} <small>품은 것 ${(S.souls||[]).filter(i=>isFarS(i)===(f==='f')).length}, 나온 것 ${rankFile().filter(m=>isFarS(m.id)===(f==='f')).length}</small></span><b class="gd">${callOf(f)??'모두'}</b></div><div class="cn">${[['zero','모두 빼기'],['-10','-10'],['-1','-1'],['1','+1'],['10','+10'],['max','모두']].map(([v,t])=>`<button data-a="sn:${f}:${v}">${t}</button>`).join('')}</div>`).join('')}<button data-a="hunt" class="${S.auto?'on':''}" style="margin-top:10px;width:100%">자동 사냥 ${S.auto?'켜짐':'꺼짐'} (H 키)<br><small>가장 센 넷은 곁에 남고, 나머지는 잔몹을 잡으러 가요. 보스와 싸울 때는 모두 돌아와요.</small></button></div></div>`;
// 소환할 때 드는 마나: 레벨이 높고 능력치가 센 혼일수록 많이 든다. 혼 해방의 MP 할인(숙련도 10, 진화)도 함께 받는다
let noMp=0;const callF=()=>{const k=evo(SKILLS.find(q=>q.id==='legion'));return(skl('legion')>=EVLV?.7:1)*(k.mpk||1)};
const soulMp=(id,f=callF())=>Math.max(1,Math.round((2+(MON[id].lv||1)*.3)*gapPow(id)*(MON[id].boss?2.5:MON[id].elite?1.4:1)*f));
// 지금 부르면 들 마나를 어림한다
function callMp(){const f=callF(),L=[...(S.souls||[])].filter(i=>MON[i]).sort((a,b)=>soulLv(b)-soulLv(a)),q={n:callOf('n')??1e9,f:callOf('f')??1e9};let free=outMax()-minions.length,m=0;for(const i of L){const t=isFarS(i)?'f':'n';if(free<=0)break;if(q[t]<=0)continue;q[t]--;free--;m+=soulMp(i,f)}return m}
// q가 있으면 근거리 q.n, 원거리 q.f 마리까지만 부른다
function raise(n,t=1,k=1,swap,q){const L=S.souls=(S.souls||[]).filter(i=>MON[i]);L.sort((a,b)=>soulLv(a)-soulLv(b));let k0=0;noMp=0;const F0=callF(),pay=id=>{const c=soulMp(id,F0);if(S.mp<c){noMp=1;return false}return true};const got={n:0,f:0};let left={n:1e9,f:1e9};const ty=i=>isFarS(i)?'f':'n',next=()=>{for(let i=L.length-1;i>=0;i--)if(left[ty(L[i])]>0&&pay(L[i]))return i;return-1},split=q&&(q.n!=null||q.f!=null);let free=Math.max(0,Math.min(n,outMax()-minions.length));
 // 정한 수를 먼저 채우고, '최대'인 쪽이 남은 자리를 갖는다. 둘을 더해 자리가 모자라면 비율대로 줄인다
 if(split&&free){const hv=f=>L.filter(i=>ty(i)===f).length,w={n:q.n==null?null:Math.min(q.n,hv('n')),f:q.f==null?null:Math.min(q.f,hv('f'))};if(w.n==null){w.f=Math.min(w.f,free);w.n=free-w.f}else if(w.f==null){w.n=Math.min(w.n,free);w.f=free-w.n}else if(w.n+w.f>free){const a=Math.round(free*w.n/(w.n+w.f));w.n=a;w.f=free-a}left=w}
 for(let i;free>0&&(i=next())>=0;free--){const id=L.splice(i,1)[0];left[ty(id)]--;got[ty(id)]++;S.mp-=soulMp(id,F0);putSoul(id,t,k);k0++}
 if(split)left={n:(q.n??1e9)-got.n,f:(q.f??1e9)-got.f};
 // 자리가 없으면 품고 있는 더 강한 혼이 약한 혼과 교대한다. 수를 따로 정했으면 근거리는 근거리끼리, 원거리는 원거리끼리
 if(swap&&minions.length>=outMax())for(const f of split?['n','f']:[null])for(let i=k0;i<n&&L.length;i++){let j=L.length-1;if(f)while(j>=0&&ty(L[j])!==f)j--;if(j<0||f&&left[f]<=0)break;const w=rankFile().filter(m=>!f||ty(m.id)===f).sort((a,b)=>soulLv(a.id)-soulLv(b.id))[0];if(!w||soulLv(L[j])<=soulLv(w.id)||!pay(L[j]))break;S.mp-=soulMp(L[j],F0);minions.splice(minions.indexOf(w),1);const id=L.splice(j,1)[0];putSoul(id,t,k);if(f)left[f]--;L.push(w.id);L.sort((a,b)=>soulLv(a)-soulLv(b));k0++}
 if(swap)for(const m of minions){m.t=Math.max(m.t,t);m.k=k}
 dirty=1;return k0}
// q는 남은 체력 비율
// 그림자 군주의 그림자는 마나가 남아 있는 한 다시 일어선다
const reCost=m=>Math.max(1,Math.round((stats().mmp0||stats().mmp)*(MON[m.id].boss?.1:MON[m.id].elite?.06:.04)*(1+.25*(m.rv||0))));
function reform(m){if(m.cm){m.q=1;m.dn=CMDOWN;m.f=0;burst(m.x*T+8,m.y*T+8,24,CMR[m.cr].c);if(m.hu&&Math.hypot(m.x-hpx/T,m.y-hpy/T)>10){m.x=hpx/T;m.y=hpy/T}return true}if(!LORD())return false;const c=reCost(m);if(S.mp<c){toastOnce('마나가 모자라 그림자가 사라졌다');return false}S.mp-=c;m.rv=(m.rv||0)+1;m.q=1;m.dn=1.6;m.f=0;burst(m.x*T+8,m.y*T+8,18,'#8a6fe0');float(m.x*T+8,m.y*T-4,'마나 -'+c,'n');dirty=1;return true}
function hurtSoul(m,e,p,fr){if(m.bst)return hurtBeast(m,e,p,fr);if(m.pal)return hurtPal(m,e,p,fr);if(m.iv>0||m.up>0||m.dn>0||!minions.includes(m))return;const h=soulHp(m),d=fr?h*fr:Math.min(h*.24,dmg(e.atk,stats().def,p));m.iv=.35;m.lh=time;m.q-=d/h;m.sh=.12;float(m.x*T+8,m.y*T-10,Math.round(d),'n');if(m.q<=0&&reform(m))return;if(m.q<=0){minions.splice(minions.indexOf(m),1);burst(m.x*T+8,m.y*T+6,22,'#6fb8ff');parts.push({ring:1,big:12,x:m.x*T+8,y:m.y*T+8,l:.3,m:.3,c:'#6fb8ff'});dirty=1}}
function soulAoe(a){for(const m of[...allies()]){const X=m.x,Y=m.y;if(a.rect?X>a.rect[0]-.4&&X<a.rect[0]+a.rect[2]-.6&&Y>a.rect[1]-.4&&Y<a.rect[1]+a.rect[3]-.6:Math.hypot(X-a.x,Y-a.y)<=a.r&&clear(a.x,a.y,X,Y))hurtSoul(m,a.e,a.p)}}
function soulShot(s){const m=allies().find(m=>!(m.dn>0)&&Math.hypot(s.x-m.x*T-8,s.y-m.y*T-4)<8);if(!m)return false;hurtSoul(m,s.e,1);burst(s.x,s.y,8,s.c);return true}
// 적은 곁에 있는 혼을 먼저 노린다. 열에 하나는 혼을 무시하고 나를 노린다
// 보스의 m.tm은 패턴 시계라서 혼 표적은 m.gt에 따로 둔다
function foeTarget(m,dt){const al=allies();if(m.wind>0){if(!m.wtm)return null;if(al.includes(m.wtm)&&!(m.wtm.dn>0))return m.wtm;m.wind=0;m.wtm=null;m.cd=.4}if(!al.length){m.tgT=0;return m.gt=null}
 if((m.tgT=(m.tgT??0)-dt)<=0||(m.gt&&(!al.includes(m.gt)||m.gt.dn>0||!clear(m.px,m.py,m.gt.x,m.gt.y)))){m.tgT=rnd(1.5,3);const D=q=>Math.hypot(q.x-m.px,q.y-m.py)-(q.pal&&CMP[q.pal].kind==='tank'?2.5:0);m.gt=pd(m)<9&&Math.random()<(minions.length?.1:.45)?null:al.filter(q=>!(q.dn>0)&&D(q)<7).sort((a,b)=>D(a)-D(b)).find(q=>clear(m.px,m.py,q.x,q.y))||null}return m.gt}
// 보스의 패턴은 위험한 칸에 서 있는 혼도 쓸어버린다
function soulZone(b,k,dd){if(k.act)return;for(const m of[...allies()]){/* 나와 바짝 붙어 있는 동료는 나와 같은 자리로 친다 */const c=(m.pal||m.bst)&&Math.hypot(m.x-hpx/T,m.y-hpy/T)<1;if(!k.hit((c?hpx/T:m.x)-b.px,(c?hpy/T:m.y)-b.py)||!clear(b.px,b.py,m.x,m.y))continue;if(dd&&!b.show){if(m.pal)killPal(m);else if(m.bst)hurtBeast(m,b,1,9);else{m.iv=0;hurtSoul(m,b,1,9)}}else hurtSoul(m,b,1,m.pal||m.bst?b.show?.25:.5:.3)}}
function soulFight(m,e,D,still,dt){const d=Math.hypot(e.x-m.px,e.y-m.py)-reachOf(m);
 if(m.wind>0){m.wind-=dt;if(m.wind<=0){m.wtm=null;m.cd=clamp(1.75-D.s*.35,.9,1.7);m.hitT=D.heavy?.38:wpOf(m.id)?WHIT:.2;if(D.heavy);else if(D.far){const a=Math.atan2(e.y-m.py,e.x-m.px);shots.push({x:m.px*T+8,y:m.py*T+4,vx:Math.cos(a)*82,vy:Math.sin(a)*82,l:1.6,e:m,c:D.far})}else if(d<=2.1&&clear(m.px,m.py,e.x,e.y))hurtSoul(e,m,1)}return}
 if(d<=(D.far?5:1.7)){if(e.x!==m.px)m.dir=e.x>m.px?'right':'left';if(m.cd<=0){m.wtm=e;m.wind=D.heavy?.75:.45;m.aa=Math.atan2(e.y-m.py,e.x-m.px);if(D.heavy)aoe.push({x:m.px+Math.cos(m.aa)*.5,y:m.py+Math.sin(m.aa)*.5,r:m.boss?2:1.35,t:0,d:.75,p:1.15,e:m,melee:1})}return}
 if(still)stepTo(m,Math.round(e.x),Math.round(e.y))}
// 불러낸 혼은 저장이 가득 차 있어도 모두 다시 품는다
function recall(k){const L=S.souls=S.souls||[],near=loot.filter(o=>o.so&&Math.hypot(o.x-hpx-8,o.y-hpy-8)<8*T*(k.dur||1));let n=0;for(const m of rankFile().sort((a,b)=>soulLv(b.id)-soulLv(a.id))){minions.splice(minions.indexOf(m),1);sip(m.id,m.x,m.y,1);n++}for(const o of near)o.pull=1;if(!n&&!near.length)return 0;
 if(n){const t=stats(),v=Math.round(t.mhp*Math.min(.3,.01*n*(k.b.rc-1)));if(v&&S.hp<t.mhp){S.hp=Math.min(t.mhp,S.hp+v);float(hpx+8,hpy-4,'+'+v,'h')}train(SKILLS.find(q=>q.id==='soul'),needOf(k)/12)}
 parts.push({ring:1,big:40,x:hpx+8,y:hpy+8,l:.4,m:.4,c:'#6fb8ff'});dirty=1;return 1}
const packSouls=()=>rankFile().map(m=>[m.id,+m.q.toFixed(2),m.t,+m.k.toFixed(2)]);
function unpackSouls(s){minions=(s.job==='abyss'||s.job==='doomking')&&Array.isArray(s.out)?s.out.filter(o=>MON[o[0]]&&o[1]>0).slice(0,OUTTOP).map(o=>({id:o[0],q:o[1],t:o[2]||1,k:o[3]||1,x:s.x,y:s.y,c:rnd(.2,.8),f:0,l:1,w:0,o:Math.random()*6.3,up:0,iv:0,sh:0})):[]}
// 업데이트 때 그림자가 사라지던 버그의 보상. 저장마다 한 번만: 지금까지 쓰러뜨린 기록으로 가장 센 것부터 다시 채운다
let fixN=0;function soulFix(){fixN=0;if(S.flags.soulfix)return;S.flags.soulfix=1;if(!BONE()||skl('legion')<10)return;const L=S.souls=(S.souls||[]).filter(i=>MON[i]),have={};for(const i of[...L,...minions.map(m=>m.id)])have[i]=(have[i]||0)+1;
 const no=new Set(['shadow','arden3','past1','past2','past3','wraith3','stone3','dummy']),room=soulMax()-L.length-minions.length;for(const i of Object.keys(S.kills).filter(i=>MON[i]&&!MON[i].dummy&&!no.has(i)&&!i.startsWith('tw')).sort((a,b)=>soulLv(b)-soulLv(a)))for(let k=(have[i]||0);k<S.kills[i]&&fixN<room;k++){L.push(i);fixN++}
 if(fixN)setTimeout(()=>toast(`사라졌던 ${soulW()} ${fixN}마리가 돌아왔다`),1200)}
const moveSouls=(x,y)=>{for(const b of bombs)if(BONE())S.souls.push(b.id);bombs=[];if(!BONE())minions=[];for(const m of minions){m.x=x;m.y=y;m.stuck=0;m.iv=1}};
const kill5=e=>{beastXp(e);if(BONE()&&!e.dummy){const by=time-(e.bs??-9)<4;dropSoul(soulKey(e),e.px,e.py,by);if(by)cmXp(e)}};
// 강한 적의 혼일수록 강하다: 보스의 혼은 2.5배, 던전 몬스터의 혼은 1.4배
// 여럿이 나오는 만큼 하나하나는 조금씩 약해진다
const bonePow=m=>1.15*soulGrow(m.id)*(m.k||1)*Math.min(1,(3/outCap(S.job,S.lv))**.75)*skPow(skl('legion'))*(S.job==='doomking'?1.25:1)*(MON[m.id].boss?2.5:MON[m.id].elite?1.4:1)*(m.cm?cmPow(m.cm.l):1)*(1+cmBon(isFarS(m.id)?'f':'n')/100);
let capLv=null;
let head=0,svT=8;function boneTick(dt){if(BONE()&&(svT-=dt)<=0){svT=8;save()}heartTick(dt);/* 처음 꼈을 때 한 번은 마나를 가득 채운다 */if(S.eq.c==='blackheart'&&!S.flags.heartF){S.flags.heartF=1;S.mp=stats().mmp;dirty=1}cmTick(dt);huntTick(dt);bombTick(dt);if(BONE()){const b=soulMax(),q=capLv;if(q&&q[0]===S.job&&q[2]===S&&b>q[1])toast(`품는 ${soulW()} ${q[1]} → ${b}`);if(!q||q[0]!==S.job||q[1]!==b||q[2]!==S)capLv=[S.job,b,S]}else capLv=null;if(!minions.length)return;{/* 몸을 돌려도 대열은 천천히 따라 돈다 */const[a,b]=DIR[S.dir],q=Math.atan2(b,a),z=Math.atan2(Math.sin(q-head),Math.cos(q-head));head+=z*Math.min(1,dt*5)}if(!BONE()){minions=[];return}const hx=hpx/T,hy=hpy/T,go=(m,X,Y,v)=>{const q=Math.hypot(X-m.x,Y-m.y);if(q<.05)return;const sx=(X-m.x)/q*Math.min(q,v*dt),sy=(Y-m.y)/q*Math.min(q,v*dt),ok=(a,b)=>!wall(Math.round(a),Math.round(b));if(Math.abs(sx)>.002)m.l=sx<0?1:0;m.w+=dt*9;let mv=0;if(ok(m.x+sx,m.y)){m.x+=sx;mv+=Math.abs(sx)}if(ok(m.x,m.y+sy)){m.y+=sy;mv+=Math.abs(sy)}m.stuck=mv<v*dt*.2?(m.stuck||0)+dt:0};
 rowIdx();for(const m of[...minions]){if(m.iv>0)m.iv-=dt;if(m.sh>0)m.sh-=dt;const calm=combat<=0&&time-(m.lh??-9)>5;if(calm)m.rv=0;if(calm&&m.q<1)m.q=Math.min(1,m.q+dt*.04);if(m.up>0){m.up-=dt;continue}if(m.dn>0){m.dn-=dt;if(m.dn<=0){m.iv=.8;m.up=.4;burst(m.x*T+8,m.y*T+6,20,'#8a6fe0');parts.push({ring:1,big:14,x:m.x*T+8,y:m.y*T+10,l:.3,m:.3,c:'#8a6fe0'})}continue}if(m.f>0)m.f-=dt;
  if(!m.hu&&(Math.hypot(m.x-hx,m.y-hy)>8||m.stuck>.9)){m.x=hx;m.y=hy;m.stuck=0}
  // 살아 있을 때의 특성을 그대로 쓴다: 원거리, 묵직한 범위 공격, 독, 흡혈, 빠르기
  const D=MON[m.id],far=!!D.far,V=3.6+Math.min(2.2,D.s*1.1),e=m.hu?m.ht.e.hp>0?m.ht.e:null:mobs.filter(q=>q.hp>0&&!q.dummy&&(q.ag||pd(q)<4)&&pd(q)<7).sort((a,b)=>Math.hypot(a.px-m.x,a.py-m.y)-Math.hypot(b.px-m.x,b.py-m.y)).find(q=>clear(m.x,m.y,q.px,q.py)||seeHero(q));m.c-=dt;if(m.hu&&!e)continue;
  if(!e){/* 싸움이 없을 때: 내가 보는 쪽 앞에 근거리, 등 뒤에 원거리 */const[rk,a]=rowOf(m,far,head+(far?3.1416:0),far?1.1:1.25),R=1.35+rk*.6,X=hx+Math.cos(a)*R,Y=hy+Math.sin(a)*R*.85,o=!solid(Math.round(X),Math.round(Y))&&clear(hx,hy,X,Y);go(m,o?X:hx+Math.cos(m.o)*.5,o?Y:hy+Math.sin(m.o)*.4,Math.hypot(X-m.x,Y-m.y)>1.5?V+1.5:V);continue}
  // 근거리는 앞줄에서 적을 막아서고, 원거리는 그 뒤, 내 쪽에 줄지어 선다
  const d=Math.hypot(e.px-m.x,e.py-m.y)-reachOf(e),ax=Math.atan2(hy-e.py,hx-e.px),[ring,sa]=rowOf(m,far,ax,far?.85:1.75),sr=(far?3.7+ring*.5:1.4+ring*.85)+reachOf(e)*.7;let[tx,ty]=[e.px+Math.cos(sa)*sr,e.py+Math.sin(sa)*sr*.9];
  // 좁은 길이라 뒷줄이 벽에 걸리면 내 곁으로 붙는다
  if(solid(Math.round(tx),Math.round(ty))||!clear(e.px,e.py,tx,ty))[tx,ty]=far&&seeHero(e)?[hx+Math.cos(m.o)*.6,hy+Math.sin(m.o)*.5]:slotAt(e,sa,sr*.6,.9);
  if(m.hu)huntMove(m,e,far,V,go,dt);else if(Math.hypot(tx-m.x,ty-m.y)>.25)go(m,tx,ty,d>2?V+.8:3);
  if(d<=(far?6:2.1+(m.hu?0:ring)*1.05)&&m.c<=0&&clear(m.x,m.y,e.px,e.py)){m.c=D.heavy?1.8:1.1;m.aa=Math.atan2(e.py-m.y,e.px-m.x);m.f=wpOf(m.id)?.36:.25;m.l=e.px<m.x?1:0;const fl=far?.1+d*.05:.12;if(far)parts.push(wpOf(m.id)?.k==='bow'?{arrow:1,x:m.x*T+8,y:m.y*T+2,e,l:fl,m:fl}:{orb:1,x:m.x*T+8,y:m.y*T+2,e,l:fl,m:fl,c:D.far});
   later(fl,()=>{if(mode!=='map')return;const s=stats(),leg=SKILLS.find(k=>k.id==='legion'),strike=(q,p)=>{if(q.hp<=0)return;if(!q.gt&&!(q.wind>0)&&Math.random()<.5){q.gt=m;q.tgT=2}const h0=q.hp;q.bs=time;q.bsm=m;hurtMob(q,dmg(Math.max(s.atk,s.mag),q.def,bonePow(m)*p),'');const got=h0-Math.max(0,q.hp);train(leg,got*.5);if(D.poison&&q.hp>0&&Math.random()<Math.max(.2,D.poison)*(q.boss?.5:1)){if(!(q.poison>0))float(q.px*T+8,q.py*T-22,'중독','n');q.poison=Math.max(q.poison||0,4)}if(D.drain&&got>0)m.q=Math.min(1,m.q+.12)};
    if(D.heavy){const X=e.px,Y=e.py;parts.push({ring:1,big:1.5*T,x:X*T+8,y:Y*T+10,l:.25,m:.25,c:LORD()?'#8a6fe0':'#6fb8ff'});for(const q of mobs.filter(q=>q.hp>0&&!q.dummy&&(q===e||q.ag)&&Math.hypot(q.px-X,q.py-Y)-reachOf(q)<=1.5&&clear(X,Y,q.px,q.py)))strike(q,q===e?1.6:.9)}else strike(e,1)})}}}
// 설 자리가 벽이거나 벽 너머면 적 쪽으로 당겨 선다. 좁은 길에서 벽에 끼지 않는다
const slotAt=(e,a,r,f)=>{for(let i=0;i<4;i++,r*=.6){const x=e.px+Math.cos(a)*r,y=e.py+Math.sin(a)*r*f;if(!solid(Math.round(x),Math.round(y))&&clear(e.px,e.py,x,y))return[x,y]}return[e.px+Math.cos(a)*.4,e.py+Math.sin(a)*.4]};
// 줄과 각도: 한 줄에 고르게 벌려 선다. 뒷줄일수록 자리가 많다
let rowN=[0,0];const rowIdx=()=>{rowN=[0,0];for(const m of minions)if(!m.hu){const f=isFarS(m.id)?1:0;m.ri=rowN[f]++}};
const rowOf=(m,far,ax,w)=>{let i=m.ri||0,n=rowN[far?1:0],k=0,c=far?7:8;while(i>=c){i-=c;n-=c;k++;c+=far?3:6}const z=Math.min(c,n);k=Math.min(k,4);return[k,ax+(z<2?0:(i/(z-1)-.5)*2)*w*Math.min(1,z/5)+(k%2?w/c*.8:0)]};
const boneDraw=(m,ox,oy)=>{const X=m.x*T+8-ox,Y=m.y*T+15-oy,s=soulSpr(m.id),k=m.cm?1.3:1,h=3+Math.sin(time*4+m.o)*2+(m.f>0&&!wpOf(m.id)?Math.sin(m.f/.25*3.14)*5:0);if(X<-40||X>VW+40||Y<-10||Y>VH+50)return;if(m.dn>0){const w=9+Math.sin(time*6+m.o)*1.5,u=Math.max(0,1-m.dn/1.6);cx.save();cx.fillStyle='#120e1c';cx.globalAlpha=.8;cx.beginPath();cx.ellipse(X,Y,w,3.5,0,0,6.3);cx.fill();cx.fillStyle='#4a3f9a';for(let i=0;i<5;i++){const h=(2+6*u)*(1+Math.sin(time*9+i*2+m.o)*.5);cx.fillRect(Math.round(X-7+i*3),Math.round(Y-h),2,Math.ceil(h))}cx.restore();return}const a=(m.sh>0||m.cm?1:minions.length>18?.55:minions.length>4?.7:.85)*(m.up>0?1-m.up/.4:1);shadow(X,Y,8);cx.save();cx.globalAlpha=a;const wp=m.f>0?wpOf(m.id):null;cx.translate(Math.round(X+(m.f>0&&!wp?(m.l?-4:4):0)),Math.round(Y-h));if(!m.l)cx.scale(-1,1);const w=Math.round(s.width*k),H=Math.round(s.height*k);if(wp){const u=1-m.f/.36;cx.scale(k,k);cx.translate(0,-2);drawArmed(wp,q=>soulSpr(m.id+q),u<.33?.4+.6*u/.33:null,u<.33?null:(u-.33)/.67,aimOf(m.aa||0),1)}else cx.drawImage(s,-w/2|0,-H,w,H);cx.restore();if(m.cm)cmCrown(m,X,Y-H-h-(m.q<.995?6:1));if(m.q<.995){const Z=Math.round(X)-7,V=Math.round(Y-H-h)-4;cx.fillStyle='#17305f';cx.fillRect(Z,V,14,3);cx.fillStyle=m.q<.35?'#ff7d66':'#8ccaff';cx.fillRect(Z+1,V+1,Math.max(1,Math.round(12*m.q)),1)}};
// 품고 있는 혼은 작은 불빛으로 주위를 돈다
function soulOrbs(ox,oy){const n=Math.min(16,soulN());for(let i=0;i<n;i++){const a=time*1.6+i*6.283/n,x=Math.round(hpx+8+Math.cos(a)*15-ox),y=Math.round(hpy+2+Math.sin(a)*6-oy);cx.fillStyle='#17305f';cx.fillRect(x-2,y-2,4,4);cx.fillStyle=i%2?'#6fb8ff':'#dcefff';cx.fillRect(x-1,y-1,2,2)}}
