// 멀리서 쏘는 몬스터. 사냥터와 던전마다 원거리와 근거리가 섞여 나온다 (z.fr = 원거리 비율, 기본 절반)
// [사냥터, id, 이름, 능력치를 물려받을 몬스터, 겉모습, 색, 쏘는 것의 색, 무기(bow, orb), 더할 것]. far가 없으면 원거리만 있던 곳에 넣는 근거리 몬스터
const RNGM=[
 ['field','sprout','씨앗 새싹','slime','mandra','#9fd85a','#d8f08a',0,{lv:2}],
 ['forest','garcher','고블린 궁수','goblin','goblin','#c89a4a','#fff7e6','bow'],
 ['mine','sarcher','해골 궁수','skeleton','skeleton','#b8b0a0','#fff7e6','bow'],
 ['mine','cavewisp','갱도 도깨비불','bat','wisp','#e0c060','#ffe08a',0],
 ['sanctum','ehound','재의 사냥개','imp','wolf','#c8583a',0,0,{poison:0,link:1}],
 ['swamp','spitter','독침 두꺼비','toad','toad','#c0d050','#b8f05a',0],
 ['swamp','bogwitch','늪 주술사','mud','goblin','#5a8f6a','#8fe07a','orb'],
 ['snow','farcher','서리 궁수','frostwolf','skeleton','#a9d8f0','#dff6ff','bow',{link:0}],
 ['desert','dpriest','모래 주술사','mummy','mummy','#c8a050','#ffd166','orb'],
 ['maze','marcher','길 잃은 궁수','minoS','skeleton','#8f86a8','#fff7e6','bow'],
 ['garden','thorn','가시 만드라고라','mandra','mandra','#d86f9a','#8fe07a',0],
 ['dcave','darcher','용혈 궁수','dguard','skeleton','#e08a4a','#ffb545','bow'],
 ['throne','ashbow','재의 사수','ashguard','skeleton','#7a5a62','#ff8a3d','bow'],
 ['x1','x1d','잿빛 궁수','x1a','skeleton','#c86a4a','#ff8a3d','bow'],
 ['x3','x3d','포자 사수','x3b','shroom','#8fae3f','#b8f05a',0],
 ['x4','x4d','심해 주술사','x4a','goblin','#3f8fa0','#7fe0f0','orb'],
 ['x5','x5d','거울 궁수','x5b','skeleton','#c8b8f0','#dff6ff','bow'],
 ['x6','x6d','전장의 명사수','x6c','goblin','#d0503a','#ff8a8a','bow'],
 ['x6','x6e','피의 주술사','x6a','mummy','#a02f3f','#ff4a5a','orb'],
 ['x8','x8d','밤의 궁수','x8a','skeleton','#5f5aa8','#a08aff','bow'],
 ['x9','x9d','태엽 사수','x9a','skeleton','#c8a850','#ffe08a','bow'],
 ['d1','d1c','점액 포병','d1a','slime','#5fc0a0','#b8f0d0',0],
 ['d2','d2c','왕릉 궁수','d2b','skeleton','#9f8ad0','#e0d0ff','bow'],
 ['d3','d3c','달그림자 불꽃','d3a','wisp','#8f8ad8','#cfd8ff',0,{link:0}],
 ['d5','d5c','핏빛 주술사','d5a','goblin','#a02f4a','#ff5a6a','orb'],
 ['d6','d6c','심장 사수','d6b','skeleton','#c86a3a','#ff9a3d','bow'],
 ['d9','d9c','사원 주술사','d9a','goblin','#3f8f8a','#7fe0d0','orb'],
 ['d10','d10c','썩은 포자꾼','d10b','shroom','#9f8f3a','#c8e05a',0],
 ['d12','d12c','왕궁 궁수','d12a','skeleton','#b8d8f0','#dff6ff','bow'],
 ['d13','d13c','파라오의 사제','d13a','mummy','#e0b83a','#ffe08a','orb'],
 ['d14','d14c','종말의 기사','d14b','skeleton','#5a4f6a',0,0]];
const ARM={},RADD={};
for(const[mp,id,n,base,of,col,far,arm,x]of RNGM){const b=MON[base],m=MON[id]={...b,n,of,col,far,heavy:0,calm:0,eye:Math.max(b.eye||5,far?7:5),...x};if(far){m.hp*=.75;m.s=Math.max(.7,b.s*.9);m.drain=0}if(arm)ARM[id]=[arm,far];
 if(ESS[base])ESS[id]={...ESS[base],c:col};(RADD[mp]=RADD[mp]||[]).push(id)}
for(const mp in MAPDEF){const D=MAPDEF[mp],f=D.make;D.make=function(M){f.call(this,M);if(!M.zones?.length||mp==='tower')return;const add=RADD[mp]||[],all=[...new Set([...M.zones.flatMap(z=>z.t),...add])],F=all.filter(i=>MON[i].far),N=all.filter(i=>!MON[i].far);if(!F.length||!N.length)return;
 for(const z of M.zones){const own=z.t.filter(i=>MON[i].far),nr=z.t.filter(i=>!MON[i].far);z.fa=[...new Set([...own,...add.filter(i=>MON[i].far)])];if(!z.fa.length)z.fa=F;z.ne=nr.length?nr:N;z.fr=mp==='field'?.34:.5;z.t=[...new Set([...z.t,...z.fa,...z.ne])]}}}
// 그 자리에 모자란 쪽을 골라 낸다
const pickMob=z=>{if(!z.fa)return pickOf(z.t);const l=mobs.filter(m=>m.z===z&&m.hp>0),f=l.filter(m=>MON[m.id].far).length;return pickOf(f<Math.round((l.length+1)*z.fr+(Math.random()-.5)*.02)?z.fa:z.ne)};
// 손에 든 활과 지팡이를 그려 넣는다
{const ms=monSprite;monSprite=key=>{key=soulBase(key);const[i0,f0]=key.split(':'),a=f0?null:ARM[i0],k='arm'+key;if(!a)return ms(key);if(chars[k])return chars[k];const s=ms(key+':nw'),c=mk(s.width,s.height),g=c.getContext('2d'),z=s.width/32,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(x*z,y*z,w*z,h*z)};g.drawImage(s,0,0);
 if(a[0]==='bow'){for(const[x,y,w,h]of[[4,7,4,4],[2,9,4,5],[1,12,4,10],[2,20,4,5],[4,23,4,4]])R(x,y,w,h,OUT);for(const[x,y]of[[5,8],[6,8],[4,9],[3,10],[3,11],[2,13],[2,14],[2,15],[2,16],[2,17],[2,18],[2,19],[2,20],[3,21],[3,22],[4,23],[5,24],[6,24]])R(x,y,2,1,'#c8854a');R(7,9,1,15,'#a8967e');R(0,16,10,1,'#c98a4e');R(0,15,2,3,a[1])}
 else{R(3,9,4,20,OUT);R(4,10,2,18,'#8a5a3a');R(1,3,8,8,OUT);R(2,4,6,6,a[1]);R(3,5,2,2,'#ffffff')}
 return chars[k]=c}}
