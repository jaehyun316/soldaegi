// 드워프 마을 모루골: 강화가 실패할 확률이 절반인 대장간이 있다
MAPDEF.dwarf={w:40,h:32,fill:'#',seed:2011,p:{n:'드워프 마을 모루골',floor:'ash',wall:'wforge',bgm:'dwarf',cave:1,dark:.26,amb:'ember',path:'stone'},make(M){
 M.rect(3,4,34,24,'_');M.blob(20,16,17.5,12.5,'_');M.rect(18,27,4,4,'_');
 M.rect(4,16,32,3,'p');M.rect(18,11,4,20,'p');M.rect(13,13,14,8,'p');
 // 용암 물길과 다리
 M.rect(10,5,2,23,'l');M.rect(28,5,2,23,'l');M.rect(10,16,2,3,'b');M.rect(28,16,2,3,'b');
 M.house(15,5,10,6,'#7a3f2a','smith','in_dsmith','삼백년 용광로');M.house(4,10,5,5,'#6a5a3a','chief','in_dchief','촌장 집');M.house(31,10,5,5,'#8a4a2a','inn','in_dinn','여관 끓는 솥');
 M.rect(6,15,1,1,'p');M.rect(33,15,1,1,'p');M.rect(20,11,1,2,'p');
 M.obj('goods',4,22,2,1);M.obj('goods',7,22,2,1);M.obj('counter',5,24,3,1);M.npcs=[['dore',6,23,'down']];
 M.obj('anvil',14,14);M.obj('anvil',25,14);M.obj('ingot',13,12);M.obj('ingot',26,12);M.obj('coal',31,22,2,1);M.obj('coal',34,22,2,1);M.obj('grind',32,24);M.obj('armor',14,20);M.obj('armor',25,20);M.obj('trough',33,26,2,1);M.obj('barrel',5,8);M.obj('barrel',35,8);M.obj('barrel',30,20);M.obj('barrel',9,20);M.obj('fountain',19,15,2,2);M.portal={x:24,y:17};M.obj('sign',22,25);
 for(const[x,y]of[[4,5],[8,6],[31,6],[35,5],[13,25],[26,25],[6,27],[35,27]])if(M.at(x,y)==='_')M.obj('crysO',x,y);
 M.npcs.push(['dw0',16,17,'right'],['dw1',23,19,'left'],['dw2',7,18,'right'],['dw3',32,18,'left'],['dw4',14,22,'up'],['dw5',26,22,'down'],['dw6',19,23,'up'],['dw0',34,20,'left'],['dw3',14,9,'right'],['dw6',26,9,'left']);
 M.exits=M.exits.concat([19,20].map(x=>({x,y:30,to:'mine',tx:17,ty:28,d:'up'})));M.rect(18,30,1,1,'#');M.rect(21,30,1,1,'#');M.rect(18,31,4,1,'#')}};
{const D=MAPDEF.mine,f=D.make;D.make=function(M){f.call(this,M);M.rect(16,26,3,3,'_');M.set(17,29,'S');M.exits.push({x:17,y:29,to:'dwarf',tx:19,ty:29,d:'up'})}}
room('in_dsmith','삼백년 용광로','soot','wforge',['dwarf',20,11],M=>{M.norug=1;M.dwarf=1;M.glow=[104,40];M.obj('bigforge',5,2,3,1);M.obj('bellows',4,2);M.obj('bellows',8,2);M.obj('coal',2,2,2,1);M.obj('coal',9,2,2,1);M.obj('armor',11,2);M.obj('armor',1,2);M.obj('anvil',4,4);M.obj('anvil',8,4);M.obj('ingot',1,7);M.obj('ingot',2,7);M.obj('ingot',11,7);M.obj('grind',11,5);M.obj('trough',1,5,2,1);M.obj('sword1',10,7);M.npcs=[['dsmith',6,4,'down'],['dw1',9,5,'left']]});
room('in_dchief','촌장 집','stone','wforge',['dwarf',6,15],M=>{M.obj('hearth',6,2,2,1);M.obj('shelf',2,2,2,1);M.obj('armor',9,2);M.obj('sword1',10,2);M.obj('armor',11,2);M.obj('table',2,5,2,1);M.obj('barrel',11,7);M.obj('barrel',11,6);M.obj('ingot',1,7);M.npcs=[['dchief',5,4,'down']]});
room('in_dinn','여관 끓는 솥','wood','wforge',['dwarf',33,15],M=>{M.obj('counter',2,4,3,1);M.obj('barrel',2,2);M.obj('barrel',3,2);M.obj('barrel',4,2);for(const x of[7,9,11])M.obj('bed',x,2,1,2);M.obj('table',9,6,2,1);M.obj('barrel',1,7);M.obj('hearth',5,2,2,1);M.npcs=[['dinn',3,3,'down'],['dw4',8,6,'right'],['dw5',11,5,'down']]});
PORTALS.push('dwarf');
SIGN.dwarf='드워프 마을 모루골. 위쪽: 삼백년 용광로. 이곳 대장간에서는 강화가 실패할 확률이 절반이고, 장비의 등급도 올릴 수 있다. 왼쪽 아래: 광석 가게.';
{const L=(h,b,t,o={})=>({hair:h,beard:b,skin:'#e0b08a',top:t,short:1,...o});
Object.assign(NPCS,{
 dsmith:{n:'대장장이 불망치 그론',role:'smith',look:L('#c8503f','#c8503f','#4a3a34',{belt:'#ffd166',hat:'band',hatc:'#2f2a34'}),talk:['']},
 dchief:{n:'촌장 봉식',look:L('#dfe4ee','#dfe4ee','#6a2f2a',{hat:'crown',hatc:'#ffb545',cape:'#8a4a2a'}),talk:['모루골 촌장 봉식일세. 환영하네, 키다리! 머리 조심하게. 천장이 낮아.','우리 용광로의 불은 삼백 년 동안 한 번도 꺼진 적이 없지. 그래서 쇠가 말을 잘 들어.','그론은 말이 없지만 망치는 거짓말을 안 해. 강화는 녀석한테 맡기게.','달봉이랑 봉달이? 어릴 때 셋이 같이 놀았지. 봉자 돌림이라고 다들 형제인 줄 알더군.','위쪽 광산이 시끄럽더군. 수정 골렘 녀석, 또 천장을 두드리는 게지.']},
 dinn:{n:'여관 주인 솥뚜껑 헬가',role:'inn',look:L('#e0a93a',undefined,'#8a4a2a',{long:1,belt:'#fff1d6'}),talk:['국물 한 그릇이면 부러진 뼈도 붙지!']},
 dore:{n:'광석 가게 곡괭이 보리',shopk:'o',look:L('#8a5a3a','#8a5a3a','#5a6a7a',{hat:'helm',hatc:'#8d99b3'}),talk:['']}});
[['광부','#5a4a3a','#5a4a3a','#5f6f4a',{hat:'helm',hatc:'#c9a04a'},['오늘은 철광석이 잘 나왔어. 보리네 가게로 다 넘겼지.','곡괭이질 백 년이면 돌 소리만 듣고도 속을 알아.']],
 ['견습 대장장이','#e0a93a','#e0a93a','#4a3a34',{},['스승님은 하루에 만 번 두드리라고 하셨어요. 전 아직 팔천 번이에요.','+30부터는 숨도 참고 두드려야 해요.']],
 ['보석 세공사','#b9a0f0','#8a70c8','#5a3a7a',{belt:'#7fe0f0'},['반짝이는 건 다 좋아. 태양석은 특히 더.']],
 ['경비 드워프','#8a5a3a','#8a5a3a','#6f7a92',{hat:'helm',hatc:'#6f7a92'},['용암에 빠지면 약도 없다. 다리로만 다녀라.']],
 ['맥주 나르는 드워프','#c98a50','#c98a50','#8a6a3a',{},['보리차야, 보리차. …정말이라니까?']],
 ['늙은 드워프','#dfe4ee','#dfe4ee','#5a5a6a',{},['내가 젊을 땐 +99짜리 도끼도 봤지. 두 번 보진 못했지만.','강화가 아까우면 욕심을 줄여. 드워프도 못 지키는 말이지만.']],
 ['드워프 아이','#c8503f',undefined,'#4a7a6a',{tiny:1},['난 벌써 수염이 세 가닥이나 났어!','키다리다! 진짜 키다리야!']]]
 .forEach(([n,h,b,t,o,tk],i)=>NPCS['dw'+i]={n,wander:1,look:L(h,b,t,o),talk:tk})}
SONGS_ADD.dwarf={b:.21,l:[50,0,57,0,53,0,57,0,50,0,57,0,60,58,57,0,48,0,55,0,52,0,55,0,48,0,55,0,58,57,55,0,50,0,57,0,53,0,57,0,62,0,60,0,58,0,57,0,55,0,53,0,52,0,49,0,50,0,0,0,50,0,0,0],c:[38,38,36,36,38,34,33,38]};
// ================= 등급 올리기 =================
// 드워프 용광로에서만 된다. 장비의 등급을 한 단계씩 올린다. 실패해도 장비는 그대로고, 다음 성공률이 5%씩 오른다
const GUP={rate:[100,80,50,25],gold:[1,2,4,9],mat:[5,10,20,35],ore:[3,6,12,25],eff:[0,.85,1.05,1.35,1.75]};
const grOf=id=>EQ[id].gr??0,grCan=id=>{const e=EQ[id];return id!=='stick'&&id!=='blackheart'&&!e.leg&&!e.set&&(e.made||!e.f&&e.slot!=='c')&&grOf(id)<4};
function grCost(id){const g=grOf(id),L=gearLv(id),m=Object.keys(MATS).filter(i=>i!=='ore'&&i!=='soot'&&(!HMAT.has(i)||S.mats?.[i])).sort((a,b)=>Math.abs(MATS[a][0]-L)-Math.abs(MATS[b][0]-L))[0];return{g,gold:Math.round((500+L*150)*GUP.gold[g]/10)*10,mat:L>=80&&g>=2?'soot':m,n:L>=80&&g>=2?Math.round(GUP.mat[g]/3):GUP.mat[g],ore:GUP.ore[g],rate:Math.min(100,GUP.rate[g]+5*(S.gp?.[id]||0))}}
// 등급이 오르면: 기본 능력이 등급 차이만큼 커지고, 붙은 효과가 세지고, 새 효과가 하나 붙는다
function grUp(id){const e=EQ[id],g=grOf(id),q=GRADES[g+1][2]/GRADES[g][2];let nid=id,o=e;
 if(!e.made){o={...e,made:1,gr:0,lv:gearLv(id)};delete o.tier;nid='u'+(S.mk=(S.mk||0)+1);S.made=S.made||{};S.made[nid]=o;addEq(nid,o);addGear(nid);if(S.up[id]){S.up[nid]=S.up[id]}if(--S.bag[id]<=0){delete S.bag[id];delete S.up[id]}for(const s in S.eq)if(S.eq[s]===id)S.eq[s]=nid}
 for(const k of['atk','mag','def','str','int','vit','agi'])if(o[k])o[k]=Math.max(o[k]+1,Math.round(o[k]*q));
 const f=o.f={...(o.f||{})},r=GUP.eff[g]?GUP.eff[g+1]/GUP.eff[g]:1;for(const k in f)f[k]=k==='am'||k==='hp'||k==='crit'?Math.round(f[k]*r):+(f[k]*r).toFixed(k==='hpr'?4:3);
 const L=o.lv||1,k=pickOf(Object.keys(FXV).concat('am','hp').filter(k=>!f[k])),z=(.75+Math.random()*.5)*GUP.eff[g+1]*(1+L/160);if(k)f[k]=k==='am'?Math.max(1,Math.round((2+L*.45)*z)):k==='hp'?Math.round((10+L*5)*z):k==='crit'?Math.max(1,Math.round(FXV[k]*z)):+(FXV[k]*z).toFixed(k==='hpr'?4:3);
 o.gr=g+1;o.price=Math.round((o.price||100)*1.5);let n=o.n.replace(/^\[[^\]]*\] /,'');for(const p of UNIN.concat(LEGN))if(n.startsWith(p+' '))n=n.slice(p.length+1);o.n=`[${GRADES[g+1][0]}] `+(g+1===4?pickOf(LEGN)+' ':g+1===3?pickOf(UNIN)+' ':'')+n;if(S.gp){delete S.gp[id];delete S.gp[nid]}return[nid,k]}
function gradeBody(){const l=Object.keys(S.bag).filter(grCan);return`<small class="dim">장비의 등급을 한 단계 올려요. 능력이 커지고, 붙은 효과가 세지고, 새 효과가 하나 더 붙어요. <span class="up">실패해도 장비는 그대로</span>이고, 실패할 때마다 그 장비의 다음 성공률이 5%씩 올라요. 강화 수치는 그대로 남아요. 전설 장비, 세트 장비, 특별한 장신구는 안 돼요.</small>`+(l.sort((a,b)=>Object.values(S.eq).includes(b)-Object.values(S.eq).includes(a)||gearLv(b)-gearLv(a)).map(id=>{const c=grCost(id),ok=S.gold>=c.gold&&(S.items[c.mat]||0)>=c.n&&(S.items.ore||0)>=c.ore,col=(a,b)=>`<span class="${a>=b?'up':'dn'}">`;return`<div class="it"><div>${eqHtml(id)} ${Object.values(S.eq).includes(id)?'<small class="up">착용 중</small>':''}<br><small>${eqDesc(EQ[id])}</small><br><small>${GRADES[c.g][0]} → <b style="color:${GRADES[c.g+1][1]}">${GRADES[c.g+1][0]}</b>, 성공률 ${c.rate}%. ${col(S.items[c.mat]||0,c.n)}${ITEMS[c.mat].n} ${c.n}개</span> (${S.items[c.mat]||0}), ${col(S.items.ore||0,c.ore)}철광석 ${c.ore}개</span></small></div><button data-a="q:${id}" ${ok?'':'disabled'}>올리기<br><small>${cnt(c.gold)}G</small></button></div>`}).join('')||'<p class="dim">등급을 올릴 수 있는 장비가 없어요.</p>')}
function gradeClick(id){if(!S.bag[id]||!grCan(id))return;const c=grCost(id);if(S.gold<c.gold||(S.items[c.mat]||0)<c.n||(S.items.ore||0)<c.ore)return;S.gold-=c.gold;addItem(c.mat,-c.n);addItem('ore',-c.ore);
 if(Math.random()*100<c.rate){const[n,k]=grUp(id),g=EQ[n].gr;sfx(g>=3?'lv':'up');shake=g>=3?.5:.15;toast(`${GRADES[g][0]} 등급이 되었다! ${EQ[n].n}`);if(k)toast('새 효과: '+essText({[k]:EQ[n].f[k]}))}else{(S.gp=S.gp||{})[id]=(S.gp[id]||0)+1;sfx('bad');toast('불꽃이 사그라들었다. 장비는 무사하다. 다음엔 5% 더 잘될 것이다')}save();hud()}
