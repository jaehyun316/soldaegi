// ================= 분수 =================
PETS.drop={n:'물방울 정령',w:0,c:'#7fd0f0',d:'동전 일흔일곱 닢의 약속',f:{loot:.12,hpr:.003,mpr:.3},art:({E,R,P},D)=>{P([[8,0],[13,9],[3,9]],'#7fd0f0');E(8,10,5.5,5,'#7fd0f0');E(6,8,1.5,2,'#dff8ff');R(5,10,1,2,D);R(10,10,1,2,D);R(7,13,2,1,D);R(3,5,1,1,'#fff');R(13,4,1,1,'#fff')}};
const fnCost=()=>30+S.lv*15,luckOn=(s=S)=>s&&(s.luck||0)>s.t;
function luckPas(r,s){if(luckOn(s)){r.goldup+=.5;r.ex.loot=(r.ex.loot||0)+.5}}
const FORT=['북쪽에서 온 사람에게 친절할 것.','오늘 만나는 첫 슬라임은 전생의 친구였다.','급한 구르기는 벽에 닿는다.','달봉이의 웃음에는 이자가 붙는다.','보스 앞에서는 욕심이 가장 무서운 패턴이다.','물약은 남길 때보다 마실 때 값지다.','잃어버린 양말 한 짝은 사막에 있다.','강화는 새벽에 해도 똑같다.','고양이는 네 비밀을 알고 있다.','통나무도 가끔은 쉬고 싶다.','오늘은 왼쪽이 좋다. 보스 앞에서는 빼고.','네가 외운 것은 아무도 훔쳐 가지 못한다.'];
const fnO=()=>{const o=M.objs.find(o=>o.k==='fountain');return o?[(o.x+o.w/2)*T,(o.y+o.h/2)*T]:[hpx+8,hpy]};
function splash(n=26,c='#a9e4ef'){const[x,y]=fnO();for(let i=0;i<n;i++)parts.push({x:x+rnd(-10,10),y:y+rnd(-4,4),vx:rnd(-40,40),vy:rnd(-110,-40),g:220,l:rnd(.4,.8),c:pickOf([c,'#dff8ff','#6fb8d8']),s:pickOf([1,2,2])})}
async function fnToss(){const c=fnCost();if(S.gold<c)return say(null,`동전 주머니가 가볍다. ${c}G는 있어야 소원이라고 부를 만하다.`);S.gold-=c;const n=S.fn=(S.fn||0)+1;hud();sfx('coin');const[x,y]=fnO();parts.push({arrow:0,x:hpx+8,y:hpy,vx:(x-hpx-8)*2,vy:-90,g:260,l:.5,c:'#ffd166',s:3});await sleep(420);splash();
 if(n===10)return say(null,'퐁당. 물이 잠깐 사람 얼굴처럼 일렁였다. 「열 번이나… 너, 끈질기구나.」');
 if(n===33){addItem('feather');sfx('lv');return say(null,'퐁당. 물속에서 붉은 깃털 하나가 젖지도 않은 채 떠올랐다. 불사조의 깃털을 얻었다! 「목숨은 소원으로 살 수 없지만, 하나쯤은 빌려줄게.」')}
 if(n===76)return say(null,'퐁당. 물이 숨을 멈춘 것처럼 고요해졌다.');
 if(n===77){S.pets=S.pets||{};S.pets.drop={l:1,x:0};if(!S.pet)S.pet='drop';sfx('lv');splash(80);return say(null,'물기둥이 솟더니 작은 물방울 하나가 어깨에 내려앉았다. 「일흔일곱 닢, 다 셌어. 이제 네가 내 분수야.」 물방울 정령이 펫이 되었다! (메뉴의 펫 탭)')}
 const r=Math.random();
 if(r<.3)return say(null,`퐁당. 물결이 글자를 그렸다. 「${pickOf(FORT)}」`);
 if(r<.48){S.luck=S.t+300;sfx('up');splash(40,'#ffd166');return say(null,'물이 금빛으로 반짝였다! 5분 동안 골드와 물건이 50% 더 잘 나온다.')}
 if(r<.6){const g=c*3;S.gold+=g;sfx('coin');return say(null,`분수가 재채기를 했다. 동전이 쏟아져 나왔다! +${g}G`)}
 if(r<.72){const i=S.lv>=40?'xpotion':S.lv>=15?'hpotion':'potion';addItem(i,2);sfx('ok');return say(null,`개구리가 튀어나와 병 두 개를 내밀고 도로 뛰어들었다. ${ITEMS[i].n} 두 개를 얻었다!`)}
 if(r<.82){const t=stats();S.hp=t.mhp;S.mp=t.mmp;sfx('heal');return say(null,'시원한 물안개가 몸을 감쌌다. 체력과 MP가 가득 찼다!')}
 if(r<.93){S.hp=Math.max(1,Math.round(S.hp*.6));splash(60);sfx('hurt');return say(null,'동전이 튕겨 나와 이마에 맞았다. 물벼락까지 맞았다. 소원은 공손하게 빌자.')}
 if(r<.97){const L=Object.keys(ESS).filter(i=>MON[i]&&!MON[i].boss&&S.kills[i]);if(L.length){const i=pickOf(L);S.ess[i]=(S.ess[i]||0)+1;sfx('lv');return say(null,`물 밑에서 무언가 빛났다. ${MON[i].n}의 정수를 건졌다!`)}}
 if(r>=.992){addItem('egg');sfx('lv');return say(null,'동그란 것이 떠올랐다. 신비한 알이다!')}return say(null,'퐁당. 아무 일도 일어나지 않았다. 그래도 기분은 조금 좋아졌다.')}
// 바닥의 동전을 건지면 들킬 때마다 더 센 놈이 나온다
async function fnGrab(){const k=S.fgr||0;if(S.t-(S.fgT??-999)<45)return say(null,'물이 아직 흙탕물이라 바닥이 보이지 않는다.');S.fgT=S.t;S.fgr=k+1;splash(16);if(Math.random()<Math.min(.8,.2+k*.12)){S.fgr=0;await say(null,'동전을 움켜쥔 순간, 물속에서 차가운 손이 손목을 붙잡았다! 「내 거야.」');
  const L=Object.keys(MON).filter(i=>{const m=MON[i];return ESS[i]&&!m.boss&&!m.of?.startsWith?.('tw')&&!i.includes('@')&&!m.hz}),want=S.lv+2+Math.min(6,k),d=i=>Math.abs((MON[i].lv||1)-want),b=Math.min(...L.map(d)),id=pickOf(L.filter(i=>d(i)<=b+1));splash(70);shake=.4;let n=0;for(let q=0;q<80&&n<1+Math.min(2,k);q++){const x=S.x+Math.round(rnd(-3,3)),y=S.y+Math.round(rnd(-3,3));if((x===S.x&&y===S.y)||wall(x,y)||!route(x,y)||mobs.some(m=>m.x===x&&m.y===y))continue;const m=makeMob(id,x,y,null);m.alert=.8;m.fnt=1;mobs.push(m);aggro(m,0);m.cd=1.2;n++}return}
 const g=Math.round(fnCost()*rnd(1,2.2)*(1+k*.35));S.gold+=g;sfx('coin');return say(null,`남의 소원을 몇 개 건졌다. +${g}G ${k>=2?'물이 부글거리기 시작했다…':k?'누가 보고 있는 것 같다.':'조금 찔린다.'}`)}
// 금도끼 은도끼
async function fnAxe(){const w=S.eq.w,e=EQ[w];if(!e)return say(null,'빠뜨릴 무기가 없다. 맨손을 담가 봤지만 시원하기만 하다.');if(S.t-(S.axT??-9999)<900)return say(null,'분수의 주인은 지금 자리를 비웠다. (무기를 빠뜨리려면 조금 더 기다려야 한다)');S.axT=S.t;const u=S.up[w]||0,L=['번쩍이는 금 '+wn(e),'은은한 은 '+wn(e),'낡은 '+e.n],o=[0,1,2].sort(()=>Math.random()-.5);splash(40);await sleep(300);await say(null,`앗, 손이 미끄러졌다! ${e.n}이(가) 물속으로 가라앉았다. 물이 갈라지며 하얀 옷의 노인이 걸어 나왔다.`);
 const c=await say(null,'「네가 빠뜨린 것이 어느 것이냐?」',o.map(i=>L[i])),k=o[c]??2;
 if(k<2){S.up[w]=Math.max(0,u-(k?1:3));const g=Math.round(S.gold*.1);S.gold-=g;sfx('bad');splash(60);shake=.4;dirty=1;return say(null,`「거짓말쟁이로구나.」 노인은 지갑에서 ${g}G를 꺼내 가고, 물에 불은 무기를 던졌다.${u?` ${e.n}의 강화가 +${S.up[w]}(으)로 내려갔다.`:''}`)}
 S.axN=(S.axN||0)+1;sfx('lv');splash(60,'#ffe08a');dirty=1;if(u<15&&(S.axN===1||Math.random()<.5)){S.up[w]=u+1;return say(null,`「정직하구나. 내가 조금 손봐 두었다.」 ${e.n}이(가) +${u+1}이 되었다!`)}const g=fnCost()*8;S.gold+=g;return say(null,`「정직하구나. 금과 은은 녹여서 가져가라.」 무기를 돌려받고 ${g}G를 얻었다!`)}
const wn=e=>({sword:'검',staff:'지팡이',dagger:'단검',bow:'활',spear:'창',glove:'장갑',stick:'막대기'}[e.wt]||'무기');
const fountain=()=>lock(async()=>{if(combat>0||mobs.some(m=>m.fnt&&m.hp>0))return say(null,'지금은 분수를 볼 때가 아니다!');const c=await say(null,`맑은 물이 솟는 분수다. 바닥에 동전이 반짝인다.${luckOn()?' (행운이 함께하는 중)':''}`,[`동전 던지기 (${fnCost()}G)`,'바닥의 동전 건지기','무기를 씻는다','그만두기']);if(c===0)await fnToss();else if(c===1)await fnGrab();else if(c===2)await fnAxe()})();
