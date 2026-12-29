// ================= 무명의 영웅: 세상의 모든 기술 =================
// 혼을 품어야 하는 기술 셋(영혼 흡수, 혼 해방, 혼 폭발)만 빼고 전부 쓴다. 기술 레벨은 가장 높은 것 하나를 모두가 함께 쓴다
const HEROA=(s=S)=>!!s&&(s.job==='hero'||s.job==='legend');
const heroHas=k=>!['raise','recall','blast'].includes(k.sp);
const skBest=()=>{let m=1;for(const i in S.sk)if(S.sk[i].l>m)m=S.sk[i].l;return m};
const skO=id=>{const o=S.sk[id]||(S.sk[id]={l:1,x:0});if(HEROA())o.l=skBest();return o};
const skAll=()=>HEROA()?[basic()]:[basic(),...skills()];
// 숙련도 막대도 하나를 같이 채운다. S.hx 는 다음 레벨까지 찬 비율
function heroTrain(k,am){const nd=needOf(k),l=skBest();S.hx=(S.hx||0)+Math.min(am,nd/((4+.5*l**1.65)*Math.max(1,k.hits||1)))/nd;if(S.hx>=1){S.hx=0;skO(k.id).l=l+1;sfx('up');toast(`모든 기술 숙련도 Lv.${l+1}! ${isTier(l+1)?'기술 탭에서 진화를 고르세요':'위력 상승'}`);dirty=1}}
const HGRP=[['on','키에 넣은 기술',[]],['hero','영웅',['novice','hero','legend']],['warrior','검사',['warrior','paladin','berserker','guardian','bloodlord']],['mage','마법사',['mage','pyro','cryo','storm','inferno','glacier','stormlord']],['rogue','도적',['rogue','assassin','phantom','executor','kaleido']],['archer','궁수',['archer','ranger','sniper','skyhunter','farseer']],['fist','권사',['fist','titan','mugeuk']],['light','빛',['saint','archangel','holy']],['dragon','용',['dragoon','dragonking']],['dark','어둠과 시간',['abyss','doomking','chrono','black']]];
let hgr='hero';
const heroIn=k=>{if(!HEROA())return true;if(hgr==='on')return S.bar.includes(k.id);const g=HGRP.find(g=>g[0]===hgr);return g[2].includes(k.j)};
const heroTabs=()=>HEROA()?`<div class="tabs" style="flex-wrap:wrap;margin:8px 0">${HGRP.map(g=>`<button data-a="hg:${g[0]}" class="${g[0]===hgr?'on':''}">${g[1]}</button>`).join('')}</div>`:'';
const evoLeft=()=>{let n=0;const t=Math.floor((skBest()-10)/5)+1;if(t>0)for(const k of[basic(),...skills()])n+=Math.max(0,t-evoOpenT(k));return n};
const heroHead=()=>{if(!HEROA())return'';const n=evoLeft();return`<div class="it"><div><b class="gd">모든 기술 Lv.${skBest()}</b><br><small>세상의 모든 기술을 쓰고, 어떤 기술을 써도 숙련도가 함께 올라요. 배우는 레벨이 되면 저절로 쓸 수 있어요. 혼을 품어야 하는 세 가지만 빠져요.</small>${bar('xp',S.hx||0,1)}</div>${n?`<button data-a="hev">남은 진화 ${n}개<br><small>무작위로 고르기</small></button>`:''}</div>`};
function heroEvo(){for(const k of[basic(),...skills()])for(let i=0;i<200;i++){const t=evoNext(k);if(t<0)break;evoSet(k.id,t,Math.random()*2|0)}sfx('lv');toast('모든 기술이 진화했다!');save()}
// 혼이 있어야 되는 부분은 영웅에게 보여주지 않는다
const dOf=k=>HEROA()&&(k.raise||k.bone)?k.d.replace(/\s*품은 (혼|그림자).*$/,''):k.d;
