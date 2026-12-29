// ================= 몬스터의 레벨과 이름표 =================
// 같은 종류라도 레벨이 제각각이다. dl = 그 사냥터의 기준 레벨보다 몇이나 높은가. 높을수록 드물고, 훨씬 단단하고 아프고, 경험치를 더 준다
const LVGAP=L=>Math.min(30,2+Math.floor(L*.45));
function rollGap(L){const M1=LVGAP(L),r=Math.random(),q=Math.random();return Math.round(M1*(r<.5?q*.1:r<.76?.1+q*.15:r<.91?.25+q*.2:r<.98?.45+q*.27:.72+q*.28))}
const gapMul=d=>({hp:1.1**d,atk:1.05**d,def:1.03**d,xp:1.07**d,gold:1.05**d});
// 이름 앞에 붙는 말: 가장 높을 수 있는 폭에서 얼마나 위인가
const gapName=(d,L)=>{const u=d/LVGAP(L);return d<3?'':u>=.72?'재앙의 ':u>=.45?'광폭한 ':u>=.25?'사나운 ':''};
function setGap(m,d,L){m.lv=L+d;m.dl=d;if(!d)return m;const g=gapMul(d);m.hp=m.mhp=Math.round(m.mhp*g.hp);m.atk=Math.round(m.atk*g.atk);m.def=Math.round(m.def*g.def);m.gold=Math.round(m.gold*g.gold);m.xm=g.xp;m.pre=gapName(d,L);return m}
// 나보다 얼마나 높은지에 따라 색이 달라진다
const lvCol=d=>d>=15?'#d8b4ff':d>=6?'#a5d8ff':d>=-8?'#ffffff':'#c3ccd6';
let NMP=[];
function mobNames(ox,oy){const box=$('#mnm');let i=0;if(mode!=='title')for(const m of mobs){if(m.hp<=0||m.dummy||!m.lv)continue;const X=(m.px*T+8-ox)*SC,by=m.py*T+15-oy;if(X<-60||X>innerWidth+60||by<0||by>VH+40)continue;if(i>=60)break;let e=NMP[i];if(!e){e=NMP[i]=document.createElement('div');e.innerHTML='<b></b> <span></span>';box.append(e)}i++;
  const t='Lv.'+m.lv,n=(m.pre||'')+MON[m.id].n,c=lvCol(m.lv-S.lv);if(e._t!==t){e._t=t;e.firstChild.textContent=t}if(e._n!==n){e._n=n;e.lastChild.textContent=n}if(e._c!==c){e._c=c;e.firstChild.style.color=c;e.lastChild.style.color=m.lv-S.lv>=15?c:''}
  const k=mobK(m),h=m.boss?Math.max(innerWidth<620?150/SC:24,by-monSprite(m.id).height*k)-(m.ph==='grog'?14:8):by-30*k-(['poison','burn','mark','stun'].some(q=>m[q]>0)?12:7);if(e.hidden)e.hidden=false;e.style.transform=`translate(-50%,-100%) translate(${X|0}px,${h*SC|0}px)`}
 for(let j=i;j<NMP.length;j++)if(!NMP[j].hidden)NMP[j].hidden=true}
// 레벨이 높을수록 몸집도 크다
const mobK=m=>m.boss?1:1+Math.min(.4,(m.dl||0)*.014);
