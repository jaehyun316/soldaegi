// ================= 군단장 =================
// S.cmd[자리] = {id 몬스터, n 이름, l 레벨, x 경험치, kl 처치}. 자리마다 한 명. 저장과 소환 수에 들어가지 않고 늘 나와 있으며, 쓰러져도 잠시 뒤 마나 없이 일어난다
const CMR={
 g:{n:'근위대장',c:'#ffd166',d:b=>`내가 받는 피해 ${b}% 감소 (보스 패턴 제외). 자동 사냥 때 곁에 남는 ${soulW()}가 넷에서 열둘로 늘어난다`,b:l=>Math.min(40,15+l)},
 n:{n:'돌격대장',c:'#ff7d66',d:b=>`근거리 ${soulW()}의 위력 +${b}%. 자동 사냥 때 앞장서서 나간다`,b:l=>Math.min(100,20+2*l)},
 f:{n:'사격대장',c:'#8ccaff',d:b=>`원거리 ${soulW()}의 위력 +${b}%. 자동 사냥 때 앞장서서 나간다`,b:l=>Math.min(100,20+2*l)}};
const CMDOWN=8,CM=()=>S.cmd||(S.cmd={}),cmNeed=l=>Math.round(14*l**1.4),cmPow=l=>2.2+.12*(l-1),rankFile=()=>minions.filter(m=>!m.cm);
const cmOut=r=>minions.find(m=>m.cm&&m.cr===r),cmBon=r=>{const c=S.cmd?.[r],m=c&&cmOut(r);return m&&!(m.dn>0)?CMR[r].b(c.l):0};
const cmK=()=>{const k=evo(SKILLS.find(q=>q.id==='legion'));return Math.min(3,Math.sqrt((k.b?.rs||3)/3))};
// 늘 곁에 있게 한다
let cmT=0;function cmTick(dt){if((cmT-=dt)>0)return;cmT=.4;if(!S.cmd)return;const C=CM();for(const m of[...minions])if(m.cm&&C[m.cr]!==m.cm)minions.splice(minions.indexOf(m),1);
 for(const r in CMR)if(C[r]&&MON[C[r].id]&&!cmOut(r)){const m=putSoul(C[r].id,1,cmK());m.cm=C[r];m.cr=r;labels()}}
// 그림자가 적을 쓰러뜨릴 때마다 모든 군단장이 배우고, 직접 쓰러뜨린 군단장은 세 배로 배운다
function cmXp(e){if(!S.cmd||!BONE())return;const L=MON[e.id],v=(L.boss?25:L.elite?2:1)*(mobLv(L)<S.lv*.5?.3:1);for(const r in CMR){const c=S.cmd[r];if(!c)continue;const me=e.bsm?.cm===c;if(me)c.kl=(c.kl||0)+1;c.x+=v*(me?3:1);let u=0;while(c.x>=cmNeed(c.l)){c.x-=cmNeed(c.l);c.l++;u=1}if(u){const m=cmOut(r);sfx('up');toast(`${CMR[r].n} ${c.n} Lv.${c.l}!`);if(m){burst(m.x*T+8,m.y*T+4,26,CMR[r].c);parts.push({ring:1,big:24,x:m.x*T+8,y:m.y*T+8,l:.5,m:.5,c:CMR[r].c})}}}dirty=1}
// 임명과 해임
function cmStock(){const c={};for(const i of[...(S.souls||[]),...rankFile().map(m=>m.id)])if(MON[i])c[i]=(c[i]||0)+1;return Object.entries(c).sort((a,b)=>soulLv(b[0])-soulLv(a[0]))}
let cmPick=null,cmSel={},cmFire=null;
function cmBody(){const C=CM(),st=cmStock(),w=soulW(),hurt=combat>0;let h=`<small class="dim">${w} 하나를 골라 이름을 붙이고 부대를 맡겨요. 군단장은 저장과 소환 수에 들어가지 않고 늘 곁에 나와 있어요. 자폭병으로 뽑히지 않고, 쓰러져도 ${CMDOWN}초 뒤 마나 없이 일어나요. ${w}들이 적을 쓰러뜨리면 레벨이 올라요.</small>`;
 for(const r in CMR){const R=CMR[r],c=C[r];if(c){const m=cmOut(r);h+=`<div class="it" style="border:2px solid ${R.c}"><canvas data-m="${c.id}" style="width:64px;height:64px;object-fit:contain"></canvas><div><div class="row"><b style="color:${R.c}">${R.n}</b><b class="gd">Lv.${c.l}</b></div><b>${esc(c.n)}</b> <small>${MON[c.id].n}, ${isFarS(c.id)?'원거리':'근거리'}</small><br><small>${R.d(R.b(c.l))}<br>보통 ${w}보다 ${cmPow(c.l).toFixed(1)}배 강함, 직접 쓰러뜨린 적 ${cnt(c.kl||0)}${m?.dn>0?'<br><span class="dn">쓰러져 있어요. 곧 다시 일어나요</span>':''}</small>${bar('xp',c.x,cmNeed(c.l))}<small>다음 레벨까지 ${cnt(Math.ceil(cmNeed(c.l)-c.x))}</small></div><button data-a="cm:fire:${r}">${cmFire===r?'<span class="dn">정말 해임<br><small>레벨이 사라져요</small></span>':'해임'}</button></div>`;continue}
  h+=`<div class="it"><div><div class="row"><b style="color:${R.c}">${R.n}</b><small class="dim">비어 있음</small></div><small>${R.d(R.b(1))}</small></div><button data-a="cm:open:${r}" ${st.length?'':'disabled'}>${cmPick===r?'닫기':'임명하기'}</button></div>`;
  if(cmPick===r){const L=st.filter(([i])=>r==='g'||isFarS(i)===(r==='f')),v=L.some(([i])=>i===cmSel[r])?cmSel[r]:cmSel[r]=L[0]?.[0];h+=L.length?`<div class="it"><canvas data-m="${v}" style="width:64px;height:64px;object-fit:contain"></canvas><div><select id="cmS" aria-label="군단장이 될 ${w}" style="font:inherit;max-width:100%;padding:8px;background:#0b262d;color:inherit;border:2px solid #3f7f8f">${L.map(([i,n])=>`<option value="${i}" ${i===v?'selected':''}>${MON[i].n}${MON[i].boss?' (보스)':''} Lv.${MON[i].lv}, ${n}마리</option>`).join('')}</select><br><input id="cmN" maxlength="8" placeholder="이름 (8자까지)" aria-label="군단장 이름" style="font:inherit;width:100%;box-sizing:border-box;padding:8px;margin-top:6px;background:#0b262d;color:inherit;border:2px solid #3f7f8f"></div><button data-a="cm:make:${r}">임명</button></div>`:`<p class="dim">맡길 수 있는 ${r==='f'?'원거리':'근거리'} ${w}${LORD()?'가':'이'} 없어요.</p>`}}
 return h}
function cmClick(a){const[,c,r]=a.split(':'),C=CM();if(c!=='fire')cmFire=null;if(c==='open')cmPick=cmPick===r?null:r;
 if(c==='make'&&!C[r]){const id=cmSel[r],n=($('#cmN')?.value||'').trim().slice(0,8)||MON[id].n.split(' ').pop().slice(0,8),j=(S.souls||[]).indexOf(id);if(j>=0)S.souls.splice(j,1);else{const m=rankFile().find(m=>m.id===id);if(!m)return;minions.splice(minions.indexOf(m),1)}C[r]={id,n,l:1,x:0,kl:0};cmPick=null;cmT=0;cmTick(1);const m=cmOut(r);sfx('lv');if(m){m.x=hpx/T+(S.dir==='left'?-1.2:1.2);m.y=hpy/T;if(solid(Math.round(m.x),Math.round(m.y)))m.x=hpx/T;burst(m.x*T+8,m.y*T+4,50,CMR[r].c)}toast(`${MON[id].n}, 이제 너는 ${CMR[r].n} ${n}이다!`);save()}
 if(c==='fire'&&C[r]){if(cmFire!==r){cmFire=r;return}cmFire=null;const o=C[r];delete C[r];cmT=0;cmTick(1);(S.souls=S.souls||[]).push(o.id);toast(`${o.n}이(가) ${soulW()}의 무리로 돌아갔다`);labels();save()}}
// 글자를 넣는 동안 게임 단축키가 먹지 않게 한다
function cmWire(){const s=$('#cmS'),n=$('#cmN');if(s){s.onkeydown=k=>{if(k.key!=='Escape')k.stopPropagation()};s.onchange=()=>{const v=n?.value||'';cmSel[cmPick]=s.value;menu('legion');const q=$('#cmN');if(q)q.value=v}}if(n)n.onkeydown=k=>{k.stopPropagation();if(k.key==='Enter')$('#pn [data-a^="cm:make"]')?.click();if(k.key==='Escape')closePanel()}}
// 머리 위 왕관
function cmCrown(m,X,Y){const c=CMR[m.cr].c,x=Math.round(X),y=Math.round(Y+Math.sin(time*3+m.o)*.8),R=(a,b,w,h,q)=>{cx.fillStyle=q;cx.fillRect(x+a,y+b,w,h)};R(-6,-6,12,8,OUT);R(-5,-1,10,2,c);R(-5,-5,2,4,c);R(-1,-5,2,4,c);R(3,-5,2,4,c);R(-5,1,10,1,OUT);R(-1,-1,2,1,'#fff7e6')}
