// 게임 데이터: 여기 숫자와 글만 바꿔도 게임이 달라집니다.
const STAT={str:'힘',int:'지능',vit:'체력',agi:'민첩'};
const JOBS={
 novice:{n:'모험가',grow:[1,1,1,1],hp:1,mp:1,look:{top:'#4fa7a0'},d:'막대기 하나로 시작하는 새내기'},
 warrior:{n:'검사',from:'novice',grow:[3,0,2,1],hp:1.2,mp:.8,wt:'sword',look:{top:'#c8503f',hat:'helm',hatc:'#a9b9c9'},d:'막고 받아치는 검의 달인. 튼튼하다.'},
 mage:{n:'마법사',from:'novice',grow:[0,3,1,1],hp:1,mp:1.35,wt:'staff',look:{top:'#5a55a8',robe:1,hat:'wiz'},d:'화상과 빙결을 건 뒤 번개로 터뜨린다.'},
 rogue:{n:'도적',from:'novice',grow:[2,0,1,3],hp:1.05,mp:1,wt:'dagger',look:{top:'#4b6b57',hat:'hood',hatc:'#3f5c4b'},d:'독을 바르고, 독이 퍼진 적을 끝장낸다.'},
 archer:{n:'궁수',from:'novice',grow:[3,0,1,2],hp:1.05,mp:1,wt:'bow',look:{top:'#7aa84f',hat:'band',hatc:'#e0a93a',cape:'#8a5a3a'},d:'표적을 찍어 두고 큰 한 발을 꽂는다.'},
 paladin:{n:'성기사',from:'warrior',grow:[3,1,4,1],hp:1.35,mp:1,wt:'sword',look:{top:'#e8e2d4',hat:'helm',hatc:'#ffd166',cape:'#3f7fb0'},d:'빛의 검과 방패. 쓰러지지 않는다.'},
 berserker:{n:'광전사',from:'warrior',grow:[5,0,2,2],hp:1.2,mp:.8,wt:'sword',look:{top:'#6d2230',hat:'band',hatc:'#ff6f59',cape:'#3a2a35'},d:'체력을 태워 압도적인 한 방을 날린다.'},
 pyro:{n:'화염술사',from:'mage',grow:[0,5,1,2],hp:1.02,mp:1.35,wt:'staff',look:{top:'#c8402f',robe:1,hat:'wiz',cape:'#7a2230'},d:'화상을 입힌 뒤 폭발시킨다.'},
 cryo:{n:'빙결사',from:'mage',grow:[0,4,2,2],hp:1.05,mp:1.35,wt:'staff',look:{top:'#7fc4e0',robe:1,hat:'wiz',cape:'#dff1f7'},d:'얼린 적을 산산조각 낸다.'},
 storm:{n:'뇌전술사',from:'mage',grow:[0,5,1,3],hp:1.02,mp:1.35,wt:'staff',look:{top:'#e0b52f',robe:1,hat:'wiz',hatc:'#3a3f7a',cape:'#3a3f7a'},d:'번개가 적에서 적으로 끝없이 번진다. 기절도 노린다.'},
 assassin:{n:'암살자',from:'rogue',grow:[4,0,1,4],hp:1.05,mp:1,wt:'dagger',look:{top:'#33304a',hat:'hood',hatc:'#2a2840',cape:'#7a2f5a'},d:'반드시 급소를 찌르는 그림자.'},
 phantom:{n:'환영도적',from:'rogue',grow:[3,1,2,4],hp:1.12,mp:1.15,wt:'dagger',look:{top:'#7a4fb0',hat:'hood',hatc:'#55387d',cape:'#c8a0e8'},d:'분신으로 피하고 여럿을 동시에 벤다.'},
 ranger:{n:'바람궁수',from:'archer',grow:[3,1,2,4],hp:1.12,mp:1.15,wt:'bow',look:{top:'#3f9f83',hat:'hood',hatc:'#5fd0a5',cape:'#dff1e0'},d:'화살비로 무리를 쓸어버린다.'},
 sniper:{n:'저격수',from:'archer',grow:[5,0,1,2],hp:1.08,mp:1,wt:'bow',look:{top:'#4a4458',hat:'band',hatc:'#c8503f',cape:'#6b4a2e'},d:'단 한 발. 표적은 살아남지 못한다.'},
 fist:{n:'권사',hid:1,from:'novice',grow:[4,0,2,2],hp:1.25,mp:.9,wt:'glove',look:{top:'#f0e2c0',hat:'band',hatc:'#c8503f',belt:'#1d1a2b'},d:'끝까지 주먹을 믿은 자만의 길.'},
 titan:{n:'투신',hid:1,from:'fist',grow:[6,0,3,3],hp:1.38,mp:1,wt:'glove',look:{top:'#1f5b63',hat:'band',hatc:'#ffd166',cape:'#e0a93a'},d:'기를 모아 산을 부수는 주먹.'},
 abyss:{n:'심연의 군주',hid:1,grow:[4,4,2,2],hp:1.12,mp:1.25,look:{top:'#2a2440',robe:1,hat:'hood',hatc:'#1f1a30',cape:'#6b3fa0'},d:'쓰러뜨린 것들의 힘을 빼앗는다.'},
 hero:{n:'무명의 영웅',hid:1,from:'novice',grow:[3,3,2,2],hp:1.2,mp:1.4,wt:'stick',look:{top:'#3f8f6a',cape:'#ffd166',hat:'band',hatc:'#a5dc82'},d:'끝까지 이름 없는 모험가로 남은 자. 막대기 하나로 모든 직업의 기술을 쓰고, 모든 기술이 가장 높은 숙련도를 함께 쓴다.'},
 saint:{n:'성자',hid:1,grow:[3,3,4,1],hp:1.25,mp:1.3,look:{top:'#fff7e6',robe:1,hat:'halo',cape:'#ffd166'},d:'모두를 도운 이에게 내려온 빛.'}};
// 무기별 기본 공격. 이것도 쓸수록 강해진다
const BASIC={stick:{id:'b_stick',n:'막대기 휘두르기',t:'phys',p:1,mp:0,fx:'slash'},none:{id:'punch',n:'주먹',t:'phys',p:1,mp:0,fx:'punch'},glove:{id:'punch',n:'주먹',t:'phys',p:1,mp:0,fx:'punch'},sword:{id:'b_sword',n:'베기',t:'phys',p:1,mp:0,fx:'slash'},staff:{id:'b_staff',n:'마력탄',t:'mag',p:.95,mp:0,fx:'dark'},dagger:{id:'b_dagger',n:'찌르기',t:'phys',p:.8,mp:0,fx:'slash'},bow:{id:'b_bow',n:'활쏘기',t:'phys',p:1,mp:0,fx:'arrow'}};
// 스승: 직업마다 다른 사람을 찾아가야 한다
const MASTER={mSword:{base:'warrior',next:['paladin','berserker']},hHero:{hid:1,base:'hero',next:[]},sage:{base:'mage',next:['pyro','cryo','storm']},mRogue:{base:'rogue',next:['assassin','phantom']},mBow:{base:'archer',next:['ranger','sniper']},hFist:{hid:1,base:'fist',next:['titan']},hAbyss:{hid:1,next:['abyss']},granny:{hid:1,next:['saint']}};
// 숙련도(상한 없음): 그 기술로 실제로 깎은 체력만큼 쌓인다
const EVLV=10,skNeed=n=>Math.round((4+6*n+1.5*n*n)*(5+n*2)),skPow=n=>1+.07*(n-1);
// t: phys/mag/best(공격력과 마법력 중 높은 쪽)/heal/buff, p 위력, all 전체, hits 연타, st [상태,확률], vs [상태,배율], drain 흡혈, cost 체력 소모
const SKILLS=[
 // w: 그 무기를 들었을 때만. 모험가 기술은 전직하면 사라진다
 {id:'bonk',j:'novice',w:'stick',lv:1,n:'힘껏 휘두르기',mp:4,t:'phys',p:1.7,fx:'slash',d:'막대기를 크게 휘두른다'},
 {id:'spin',j:'novice',w:'stick',lv:4,n:'빙글 돌려치기',mp:7,t:'phys',p:1.35,all:1,self:1,fx:'slash',d:'자기 주위의 적을 모두 때린다'},
 {id:'jab',j:'novice',w:'none',lv:1,n:'정권 지르기',mp:4,t:'phys',p:1.6,fx:'punch',d:'허리를 실어 지른다'},
 {id:'combo',j:'novice',w:'none',lv:2,n:'원투',mp:5,t:'phys',p:.95,hits:2,fx:'punch',d:'두 번 때린다'},
 {id:'guts',j:'novice',lv:8,n:'근성',mp:8,t:'buff',b:{atk:1.4,def:1.4},fx:'fire',d:'10초 동안 공격과 방어 상승'},
 {id:'smash',j:'novice',w:'stick',lv:11,n:'머리 깨기',mp:9,t:'phys',p:2.6,fx:'slash',st:['stun',.35],d:'가끔 기절'},
 {id:'cleave',j:'warrior',lv:3,n:'가르기',mp:5,t:'phys',p:2.1,fx:'slash',d:'강한 베기'},
 {id:'whirl',j:'warrior',lv:5,n:'회전베기',mp:9,t:'phys',p:1.35,all:1,fx:'slash',d:'적 전체를 벤다'},
 {id:'counter',j:'warrior',lv:7,n:'받아치기',mp:6,t:'buff',b:{def:1.6,counter:1.1},fx:'holy',d:'10초 방어 상승, 맞으면 반격'},
 {id:'fire',j:'mage',lv:3,n:'화염구',mp:6,t:'mag',p:1.95,fx:'fire',st:['burn',.4],d:'가끔 화상'},
 {id:'bliz',j:'mage',lv:5,n:'눈보라',mp:11,t:'mag',p:1.5,all:1,self:1,fx:'ice',st:['stun',.25],d:'자기 주위에 눈보라. 가끔 빙결'},
 {id:'bolt',j:'mage',lv:7,n:'번개 사슬',mp:10,t:'mag',p:1.9,chain:4,fx:'bolt',vs:['burn',1.4],d:'번개가 옆의 적으로 최대 4번 번진다. 화상 적에게 1.4배'},
 {id:'venom',j:'rogue',lv:3,n:'독칼',mp:5,t:'phys',p:1.5,fx:'dark',st:['poison',.9],d:'높은 확률로 중독'},
 {id:'stab',j:'rogue',lv:5,n:'상처 후비기',mp:7,t:'phys',p:.8,hits:3,fx:'slash',vs:['poison',1.4],d:'3연타. 중독된 적에게 1.4배'},
 {id:'steal',j:'rogue',lv:7,n:'슬쩍하기',mp:5,t:'phys',p:1.5,steal:1,fx:'slash',d:'때리면서 골드를 훔친다'},
 {id:'mark',j:'archer',lv:3,n:'표적 화살',mp:5,t:'phys',p:1.4,fx:'arrow',st:['mark',1],d:'10초 동안 받는 피해 +30%'},
 {id:'twin',j:'archer',lv:5,n:'연속 사격',mp:7,t:'phys',p:1.15,hits:2,fx:'arrow',d:'두 발을 쏜다'},
 {id:'pierce',j:'archer',lv:7,n:'관통 화살',mp:10,t:'phys',p:1.5,all:1,line:1,fx:'arrow',d:'일직선으로 날아가며 닿는 적을 모두 꿰뚫는다. 벽에 막힌다'},
 {id:'smite',j:'paladin',lv:10,n:'성검',mp:10,t:'phys',p:2.7,drain:.18,fx:'holy',d:'벤 만큼 일부 회복'},
 {id:'judg',j:'paladin',lv:12,n:'빛의 파도',mp:16,t:'phys',p:2,all:1,fx:'holy',d:'적 전체'},
 {id:'aegis',j:'paladin',lv:14,n:'천상의 방패',mp:12,t:'buff',b:{def:2.4,counter:1.5},fx:'holy',d:'10초 방어 급상승과 반격'},
 {id:'blood',j:'berserker',lv:10,n:'피의 일격',mp:6,t:'phys',p:3.4,cost:.08,fx:'slash',d:'체력 8%를 태운 한 방'},
 {id:'rage',j:'berserker',lv:12,n:'광폭화',mp:10,t:'buff',b:{atk:1.75,def:.85},fx:'fire',d:'10초 공격 폭증, 방어 감소'},
 {id:'carnage',j:'berserker',lv:14,n:'대학살',mp:16,t:'phys',p:2.5,all:1,cost:.1,fx:'slash',d:'적 전체. 체력 10% 소모'},
 {id:'inferno',j:'pyro',lv:10,n:'업화',mp:14,t:'mag',p:2.7,fx:'fire',st:['burn',.9],d:'거의 확실한 화상'},
 {id:'meteor',j:'pyro',lv:12,n:'유성 낙하',mp:22,t:'mag',p:2.2,all:1,fx:'fire',st:['burn',.3],d:'적 전체. 가끔 화상'},
 {id:'boom',j:'pyro',lv:14,n:'연쇄 폭발',mp:18,t:'mag',p:2.4,fx:'fire',vs:['burn',1.7],d:'화상 입은 적에게 1.7배'},
 {id:'lance',j:'cryo',lv:10,n:'얼음창',mp:13,t:'mag',p:2.5,fx:'ice',st:['stun',.35],d:'가끔 빙결'},
 {id:'zero',j:'cryo',lv:12,n:'절대영도',mp:22,t:'mag',p:1.85,all:1,fx:'ice',st:['stun',.4],d:'적 전체. 자주 빙결'},
 {id:'shatter',j:'cryo',lv:14,n:'산산조각',mp:16,t:'mag',p:2.7,fx:'ice',vs:['stun',1.8],d:'얼어붙은 적에게 1.8배'},
 {id:'thunder',j:'storm',lv:10,n:'낙뢰',mp:13,t:'mag',p:2.7,fx:'bolt',st:['stun',.35],d:'하늘에서 벼락을 떨어뜨린다. 가끔 기절'},
 {id:'tempest',j:'storm',lv:12,n:'뇌우',mp:20,t:'mag',p:2,all:1,self:1,fx:'bolt',st:['stun',.25],d:'자기 주위에 번개 폭풍. 가끔 기절'},
 {id:'surge',j:'storm',lv:14,n:'천둥 폭주',mp:22,t:'mag',p:2.3,chain:8,fx:'bolt',vs:['stun',1.5],d:'번개가 최대 8번 번진다. 기절한 적에게 1.5배'},
 {id:'vital',j:'assassin',lv:10,n:'급소 찌르기',mp:11,t:'phys',p:1.75,crit:1,fx:'slash',d:'반드시 치명타'},
 {id:'dance',j:'assassin',lv:12,n:'그림자 난무',mp:17,t:'phys',p:.72,hits:6,fx:'dark',d:'여섯 번 벤다'},
 {id:'exec',j:'assassin',lv:14,n:'숨통 끊기',mp:14,t:'phys',p:2.4,fx:'dark',vs:['poison',1.7],d:'중독된 적에게 1.7배'},
 {id:'mirror',j:'phantom',lv:10,n:'분신술',mp:9,t:'buff',b:{eva:50,atk:1.2},fx:'dark',d:'10초 회피와 공격 상승'},
 {id:'mirage',j:'phantom',lv:10,n:'환영 난도',mp:13,t:'phys',p:1.8,all:1,fx:'dark',st:['poison',.4],d:'적 전체. 가끔 중독'},
 {id:'heist',j:'phantom',lv:13,n:'그림자 절도',mp:12,t:'phys',p:2.7,steal:3,drain:.15,fx:'dark',d:'골드와 체력을 함께 훔친다'},
 {id:'rain',j:'ranger',lv:10,n:'화살비',mp:14,t:'phys',p:1.9,all:1,fx:'arrow',d:'적 전체'},
 {id:'gale',j:'ranger',lv:12,n:'질풍 사격',mp:15,t:'phys',p:.78,hits:5,fx:'arrow',d:'다섯 발을 쏜다'},
 {id:'wind',j:'ranger',lv:14,n:'바람의 가호',mp:11,t:'buff',b:{eva:35,atk:1.45},fx:'heal',d:'10초 회피와 공격 상승'},
 {id:'head',j:'sniper',lv:10,n:'급소 저격',mp:13,t:'phys',p:2.4,fx:'arrow',vs:['mark',1.4],d:'표적에게 1.4배 추가'},
 {id:'aim',j:'sniper',lv:12,n:'숨 고르기',mp:7,t:'buff',b:{focus:2.3},fx:'holy',d:'다음 공격 피해 2.3배'},
 {id:'rail',j:'sniper',lv:14,n:'일점 관통',mp:20,t:'phys',p:2.6,crit:1,line:.5,fx:'arrow',d:'반드시 치명타. 뒤에 있는 적까지 꿰뚫어 절반의 피해를 준다'},
 {id:'uppr',j:'fist',lv:3,n:'승천권',mp:6,t:'phys',p:2.2,fx:'punch',st:['stun',.25],d:'가끔 기절'},
 {id:'ki',j:'fist',lv:5,n:'기 모으기',mp:4,t:'buff',b:{focus:2.4},fx:'fire',d:'다음 공격 피해 2.4배'},
 {id:'quake',j:'fist',lv:7,n:'지진 밟기',mp:10,t:'phys',p:1.55,all:1,fx:'punch',d:'적 전체'},
 {id:'hund',j:'titan',lv:10,n:'백열권',mp:14,t:'phys',p:.56,hits:8,fx:'punch',d:'여덟 번 때린다'},
 {id:'wave',j:'titan',lv:12,n:'장풍',mp:16,t:'phys',p:2.2,all:1,fx:'holy',d:'적 전체'},
 {id:'mount',j:'titan',lv:14,n:'태산 부수기',mp:18,t:'phys',p:3.8,cost:.05,fx:'punch',d:'모든 것을 실은 일격'},
 {id:'soul',j:'abyss',lv:10,n:'영혼 흡수',mp:11,t:'best',p:2.6,drain:.3,fx:'dark',d:'피해의 30% 회복'},
 {id:'legion',j:'abyss',lv:12,n:'망자의 군단',mp:19,t:'best',p:2.2,all:1,fx:'dark',st:['poison',.5],d:'적 전체. 자주 중독'},
 {id:'end',j:'abyss',lv:14,n:'종말',mp:24,t:'best',p:3.3,fx:'dark',vs:['poison',1.4],d:'중독된 적에게 1.4배'},
 {id:'world',j:'hero',lv:15,n:'세계수 강타',mp:12,t:'best',p:3,fx:'heal',st:['stun',.3],d:'가끔 기절'},
 {id:'star',j:'hero',lv:15,n:'별똥별 휘두르기',mp:16,t:'best',p:2.2,all:1,self:1,fx:'holy',d:'자기 주위의 적 전체'},
 {id:'shout',j:'hero',lv:15,n:'용기의 외침',mp:12,t:'buff',b:{atk:1.5,def:1.5,eva:15},fx:'holy',d:'10초 동안 공격, 방어, 회피 상승'},
 {id:'sprout',j:'hero',lv:15,n:'새싹의 축복',mp:14,t:'heal',p:2.2,fx:'heal',d:'체력 회복'},
 {id:'every',j:'hero',lv:16,n:'만상 연격',mp:18,t:'best',p:.62,hits:7,fx:'slash',d:'일곱 번 때린다'},
 {id:'sky',j:'hero',lv:17,n:'하늘 가르기',mp:24,t:'best',p:2.6,chain:5,fx:'bolt',d:'벼락이 옆의 적으로 최대 5번 번진다'},
 {id:'gheal',j:'saint',lv:10,n:'기적',mp:13,t:'heal',p:3,fx:'heal',d:'체력 크게 회복'},
 {id:'ray',j:'saint',lv:10,n:'심판의 빛',mp:17,t:'best',p:2.1,all:1,fx:'holy',d:'적 전체'},
 {id:'spear',j:'saint',lv:13,n:'천벌의 창',mp:18,t:'best',p:3.1,drain:.15,fx:'holy',st:['stun',.3],d:'일부 회복. 가끔 기절'}];
// 능력치는 레벨에서 자동 계산하고 배율만 적는다
// heavy: 쿵쿵 걷고 양팔로 내려찍는다
// calm: 먼저 덤비지 않음, eye: 알아채는 걸음 수(기본 5), link: 맞으면 동료도 덤빔, far: 멀리서 쏘는 공격의 색
const MON={
 dummy:{n:'훈련용 통나무',lv:1,hp:1,a:0,d:6,s:0,calm:1,dummy:1,drop:[]},
 slime:{n:'슬라임',lv:1,hp:.9,a:.85,d:.8,s:.6,drop:[['jelly',.75]]},
 rabbit:{n:'뿔토끼',lv:2,hp:.85,a:1,d:.8,s:1.3,drop:[['horn',.6],['potion',.12]]},
 shroom:{n:'독버섯',lv:4,hp:1.1,a:.9,d:1.1,s:.5,poison:.3,drop:[['cap',.7]]},
 wolf:{n:'잿빛 늑대',eye:7,lv:6,hp:1,a:1.1,d:.9,s:1.4,link:1,drop:[['pelt',.6]]},
 goblin:{n:'고블린',eye:7,lv:7,hp:1.05,a:1.05,d:1,s:1,link:1,drop:[['charm',.55],['potion',.2],['ore',.1]]},
 wisp:{n:'도깨비불',eye:7,lv:8,hp:.8,a:1.1,d:.7,s:.9,far:'#7fd6e8',drop:[['ember',.65],['ether',.2]]},
 bat:{n:'동굴박쥐',lv:10,hp:.8,a:1,d:.8,s:1.6,drain:.5,drop:[['wing',.6],['potion',.15]]},
 skeleton:{n:'해골 병사',lv:11,hp:1.05,a:1.1,d:1.1,s:.9,drop:[['bone',.6],['ore',.35]]},
 golem:{n:'바위 골렘',lv:12,hp:1.4,a:1.1,d:1.5,s:.4,calm:1,heavy:1,drop:[['ore',.7],['core',.45]]},
 imp:{n:'불꽃 임프',lv:15,hp:1,a:1.05,d:.95,s:1.1,poison:.2,far:'#ff9a3d',drop:[['cinder',.6],['ether',.25],['hpotion',.15]]},
 chief:{n:'고블린 두목',lv:8,boss:1,hp:4.8,a:1.15,d:1.1,s:.9,big:['내려찍기',1.7],drop:[['ring',1]]},
 crystal:{n:'수정 골렘',lv:13,boss:1,heavy:1,hp:6,a:1.2,d:1.3,s:.6,big:['수정 폭발',1.7],drop:[['amulet',1]]},
 dragon:{n:'잿불룡 바르칸',lv:17,boss:1,hp:8.5,a:1.2,d:1.2,s:1.1,big:['잿불 숨결',1.8],poison:.2,drop:[['scale',1]]}};
// 초반 사냥터 난이도: [몬스터들, 체력 배율, 공격 배율]. 경험치는 원래 값 그대로
for(const[l,h,a]of[[['slime','rabbit','shroom'],1.45,1.4],[['wolf','goblin','wisp'],1.4,1.35],[['bat','skeleton','golem'],1.2,1.2],[['chief'],3.4,1.15],[['crystal'],2.6,1],[['dragon'],1.7,1]])for(const i of l){const m=MON[i];m.xp=m.hp;m.hp*=h;m.a*=a}
// 경험치는 레벨에 더해 체력과 공격 배율이 높을수록(쎌수록) 많이 준다
// 전체 난이도: 모든 몬스터의 체력과 공격력에 곱한다
const HARD={hp:1.3,atk:1.25};
// 능력치 배율 [체력, 공격, 방어]. 경험치 계산에는 넣지 않는다.
// 레벨 1에서 1배, 레벨 10에서 2배. 레벨 20부터는 체력과 공격이 점점 가파르게 뛴다 (보통 몬스터 레벨 110이면 체력 20배, 공격 6.6배)
const PWR=(m,L)=>{if(m.dummy||m.fair)return[1,1,1];const u=Math.max(0,L-20);if(m.boss)return[1.5*(1+(u/60)**1.5),1.5*(1+u/320),1.5];const b=1+Math.min(1,Math.max(0,(L-1)/9));return[b*(1+(u/30)**2),b*(1+(u/45)**1.2)*(m.elite?1:1+Math.min(.5,u/150)),b]};
// 광산부터는 몬스터가 주인공을 따라 강해져서, 아무리 레벨이 높아도 약한 사냥터가 없다. 들판과 숲, 탑과 시험은 정해진 레벨 그대로다
const mobLv=m=>{const s=typeof S!=='undefined'&&S?S.lv:1;return m.scale!=null?Math.max(m.lv,s+m.scale):m.lv>=11&&!m.fixed&&!m.fair&&!m.dummy?Math.max(m.lv,s-(m.elite&&!m.boss?0:3)):m.lv};
// scale이 있으면 주인공 레벨을 따라 강해진다
const monStat=m=>{const L=mobLv(m),P=PWR(m,L);return{hp:Math.round((14+10*L+1.3*L*L)*m.hp*HARD.hp*P[0]),atk:(8+4.3*L)*m.a*HARD.atk*P[1],def:(4+3*L)*m.d*P[2],spd:(5+1.6*L)*m.s,exp:Math.round((8+6*L+.5*L*L)*(m.boss?(m.elite?30:12):1.3*Math.max(.8,m.hp*m.a)**.6)),gold:Math.round((3+2*L)*(m.boss?8:1))}};
const ITEMS={
 potion:{n:'물약',use:{hp:70},price:25,d:'체력 70 회복'},
 hpotion:{n:'고급 물약',use:{hp:220},price:90,d:'체력 220 회복'},
 ether:{n:'마나 물약',use:{mp:45},price:40,d:'MP 45 회복'},
 stone:{n:'귀환석',warp:1,price:40,d:'태초마을로 돌아간다'},
 jelly:{n:'말랑 젤리',sell:6,d:'슬라임이 떨어뜨린다',c:'#5fd0a5'},
 horn:{n:'토끼 뿔',sell:9,d:'뿔토끼가 떨어뜨린다',c:'#ffd166'},
 charm:{n:'고블린 부적',sell:22,d:'고블린이 떨어뜨린다',c:'#7fae4c'},
 ember:{n:'푸른 불씨',sell:24,d:'도깨비불이 떨어뜨린다',c:'#7fd6e8'},
 wing:{n:'박쥐 날개',sell:28,d:'동굴박쥐가 떨어뜨린다',c:'#7d6196'},
 bone:{n:'하얀 뼛조각',sell:30,d:'해골 병사가 떨어뜨린다',c:'#ece3cf'},
 core:{n:'골렘의 핵',sell:60,d:'바위 골렘이 떨어뜨린다',c:'#ff8bd0'},
 cinder:{n:'불씨 결정',sell:55,d:'불꽃 임프가 떨어뜨린다',c:'#ff6f3d'},
 cap:{n:'버섯갓',sell:14,d:'독버섯이 떨어뜨린다',c:'#c0457e'},
 pelt:{n:'늑대 모피',sell:20,d:'늑대가 떨어뜨린다',c:'#8d99b3'},
 ore:{n:'철광석',sell:28,d:'장비 강화에 쓰인다',c:'#a49a92'}};
// 정수: 몬스터가 낮은 확률(p)로 남긴다. 레벨 2마다 한 칸, 같은 정수를 여러 개 낄 수 있다
// am 공격력과 마법력, critd 치명타 피해, 나머지 비율 값은 0.01 = 1%
const ESS={
 slime:{p:.04,c:'#5fd0a5',f:{hp:15}},rabbit:{p:.04,c:'#e9d6bd',f:{agi:2}},shroom:{p:.04,c:'#c0457e',f:{def:4}},
 wolf:{p:.035,c:'#8d99b3',f:{am:6}},goblin:{p:.035,c:'#7fae4c',f:{am:4,gold:.08}},wisp:{p:.035,c:'#7fd6e8',f:{mp:18,agi:2}},
 bat:{p:.03,c:'#7d6196',f:{drain:.012,agi:2}},skeleton:{p:.03,c:'#ece3cf',f:{am:7,crit:2}},golem:{p:.03,c:'#8c7f74',f:{def:10,hp:30}},
 imp:{p:.025,c:'#e8644c',f:{am:14,critd:.06}},
 chief:{p:.2,c:'#ffd166',f:{am:12,crit:3,gold:.15}},crystal:{p:.2,c:'#8fe3f2',f:{def:16,hp:90,mp:30}},dragon:{p:.2,c:'#ff6f3d',f:{amp:.1,hpp:.1,critd:.15}}};
const ESSN={hp:'최대 HP',mp:'최대 MP',am:'공격력·마법력',def:'방어력',agi:'민첩',crit:'치명타 확률',critd:'치명타 피해',drain:'흡혈',gold:'골드 획득',amp:'공격력·마법력',hpp:'최대 HP'};
Object.assign(ESSN,{dr:'받는 피해',move:'이동 속도',pres:'독 저항',aspd:'공격 속도',loot:'아이템 확률',mpr:'MP 회복량',hpr:'1초마다 HP 회복',eva:'회피',pen:'방어 관통',burnc:'때릴 때 화상 확률',poisonc:'때릴 때 중독 확률',freezec:'때릴 때 빙결 확률',thorn:'받은 피해 반사',bossd:'보스에게 주는 피해'});
const ESSFLAT=['hp','mp','am','def','agi'];
const essText=f=>Object.entries(f).filter(x=>x[1]).map(([k,v])=>`${ESSN[k]} ${k==='dr'?'-':'+'}${ESSFLAT.includes(k)?Math.round(v):k==='crit'?+v.toFixed(1)+'%':+(v*100).toFixed(1)+'%'}`).join(', ');
const EQ={};
const addEq=(id,o)=>{EQ[id]=o;o.id=id};
for(const[t,ns]of[['sword',['낡은 검','강철검','기사의 대검','용잡이 검']],['staff',['낡은 지팡이','참나무 지팡이','수정 지팡이','별빛 지팡이']],['dagger',['낡은 단검','사냥칼','밤그늘 단검','바람칼']],['bow',['낡은 활','사냥꾼의 활','뿔 장궁','폭풍 활']],['glove',['천 붕대','가죽 권갑','강철 권갑','천둥 권갑']]])
 ns.forEach((n,i)=>{const v=[5,14,27,42][i];addEq(t+i,{n,slot:'w',wt:t,atk:t==='staff'?Math.round(v*.4):v,mag:t==='staff'?v:0,agi:t==='dagger'?[1,3,5,8][i]:0,price:[60,260,850,2200][i],tier:i})});
['여행자의 옷','가죽 갑옷','사슬 갑옷','미늘 갑옷'].forEach((n,i)=>addEq('armor'+i,{n,slot:'a',def:[3,9,18,29][i],price:[50,240,800,2000][i],tier:i}));
addEq('stick',{n:'막대기',slot:'w',wt:'stick',atk:4,price:20,d:'길에서 주운 튼튼한 막대기'});
addEq('stick1',{n:'쇠심 박은 막대기',slot:'w',wt:'stick',atk:13,price:240,tier:1});
addEq('stick2',{n:'흑단 막대기',slot:'w',wt:'stick',atk:27,price:800,tier:2});
addEq('stickW',{n:'세계수의 막대기',slot:'w',wt:'stick',atk:42,mag:42,agi:4,price:5000});
// 4~6단계: 새 사냥터에 가면 상점에 들어온다
for(const[t,n]of[['sword','검'],['staff','지팡이'],['dagger','단검'],['bow','활'],['glove','권갑'],['stick','막대기']])['늪그늘','서리심장','태양왕의'].forEach((p,i)=>{const v=[68,115,190][i];addEq(t+(4+i),{n:p+' '+n,slot:'w',wt:t,atk:t==='staff'?Math.round(v*.4):v,mag:t==='staff'||t==='stick'?v:0,agi:t==='dagger'?[12,20,32][i]:0,price:[7000,20000,60000][i],tier:4+i})});
['늪그늘 갑옷','서리심장 갑옷','태양왕의 갑옷'].forEach((n,i)=>addEq('armor'+(4+i),{n,slot:'a',def:[48,80,130][i],price:[6500,18000,55000][i],tier:4+i}));
addEq('ribbon',{n:'고양이 방울',slot:'c',agi:6,price:200,d:'민첩 +6'});
addEq('ring',{n:'두목의 반지',slot:'c',str:6,int:6,price:400,d:'힘과 지능 +6'});
addEq('amulet',{n:'수정 목걸이',slot:'c',vit:10,int:4,price:800,d:'체력 +10, 지능 +4'});
addEq('scale',{n:'잿불 비늘',slot:'c',str:15,int:15,vit:10,agi:8,price:3000,d:'모든 능력 크게 상승'});
const WT={stick:'막대기',sword:'검',staff:'지팡이',dagger:'단검',bow:'활',glove:'권갑'};
// 퀘스트: kill는 수락 후 처치 수, item은 가져가면 건넨다
const QUESTS=[
 {id:'m1',main:1,npc:'chief',n:'마을의 첫 부탁',goal:{k:'kill',id:'slime',c:3},where:'동쪽 초록 들판',ask:'새 모험가로구먼! 동쪽 들판에 슬라임이 불어나 밭을 망치고 있다네. 세 마리만 잡아주겠나?',done:'고맙네, 고마워! 싹수가 보이는구먼. 약소하지만 받아두게.',r:{exp:30,gold:80,items:{potion:3}}},
 {id:'m2',main:1,npc:'chief',need:'m1',n:'나의 길',goal:{k:'job'},where:'대장간, 여관, 사냥꾼 오두막의 스승',ask:'이제 자네의 길을 정할 때일세. 레벨 3이 되면 스승을 찾아가게. 검사는 대장간, 도적은 여관, 궁수는 들판의 사냥꾼 오두막일세. 물론 서두를 건 없네. 끝까지 길을 정하지 않은 괴짜도 있었으니.',done:'오오, 눈빛이 달라졌구먼! 이제 진짜 모험가일세.',r:{exp:60,gold:120,items:{hpotion:2,ether:2}}},
 {id:'m3',main:1,npc:'chief',need:'m1',n:'숲을 막은 두목',goal:{k:'boss',id:'chief'},where:'속삭이는 숲 동북쪽',ask:'들판 북쪽 숲에서 고블린 두목이 광산 길을 막고 있네. 마탑도시로 가는 길까지 막혀버렸어. 꽤 강하니 레벨 7쯤 되어서 가는 게 좋을 걸세.',done:'두목을 쓰러뜨렸다고! 이제 숲 동쪽의 마탑도시로도, 북쪽 광산으로도 갈 수 있겠어. 마탑도시에는 마법사 스승이 산다네.',r:{exp:250,gold:350,items:{hpotion:3}}},
 {id:'m4',main:1,npc:'chief',need:'m3',n:'광산의 울음소리',goal:{k:'boss',id:'crystal'},where:'버려진 광산 깊은 곳',ask:'광산 깊은 곳에서 밤마다 울음소리가 난다네. 레벨 10이 되면 자네 스승에게 두 번째 전직을 받고 들어가 보게.',done:'수정 골렘이 지키고 있었다니… 그 아래에 더 큰 무언가가 있다는 뜻이로군.',r:{exp:700,gold:900,items:{hpotion:5,ether:4}}},
 {id:'m5',main:1,npc:'chief',need:'m4',n:'잿불룡 바르칸',goal:{k:'boss',id:'dragon'},where:'잿불 성소',ask:'전설 속 잿불룡이 깨어났네. 녀석이 날아오르면 마을은 잿더미가 될 거야. 레벨 15는 되어야 맞설 수 있을 걸세. 부탁하네, 우리의 영웅.',done:'해냈구먼… 정말로 해냈어! 이 마을은 영원히 자네 이름을 기억할 걸세.',r:{exp:1500,gold:3000,items:{feather:1}}},
 {id:'s1',npc:'herb',need:'m1',n:'약초꾼의 솥',goal:{k:'item',id:'cap',c:4},where:'들판 동쪽의 독버섯이 떨어뜨려요',ask:'물약을 끓이는데 버섯갓이 다 떨어졌어요. 들판 동쪽 독버섯에게서 네 개만 구해줄래요?',done:'딱 좋은 버섯이에요! 갓 끓인 물약을 가져가요.',r:{exp:90,gold:90,items:{hpotion:2,ether:3}}},
 {id:'s2',npc:'inn',need:'m1',n:'겨울 이불 만들기',goal:{k:'item',id:'pelt',c:5},where:'속삭이는 숲의 늑대가 떨어뜨려요',ask:'겨울 손님용 이불을 만들 건데 늑대 모피 다섯 장이 필요해요. 보답으로 여관은 평생 공짜!',done:'포근하겠다! 약속대로 이제 여관은 언제나 공짜예요.',r:{exp:220,gold:200}},
 {id:'s3',npc:'kid',need:'m1',n:'나비를 찾아줘',goal:{k:'flag',id:'cat'},where:'속삭이는 숲 동남쪽',ask:'우리 고양이 나비가 숲으로 들어갔어… 주황색이고 엄청 귀여워. 찾아줄 수 있어?',done:'나비야! 고마워, 진짜 고마워! 이거 나비가 쓰던 방울인데 줄게.',r:{exp:180,gold:50,eq:'ribbon'}},
 {id:'s4',npc:'smith',need:'m3',n:'대장장이의 재료',goal:{k:'item',id:'ore',c:6},where:'광산의 골렘과 해골이 떨어뜨려요',ask:'제대로 된 갑옷을 만들고 싶은데 철광석이 모자라. 여섯 개 가져오면 사슬 갑옷을 주지.',done:'좋은 광석이군. 자, 약속한 갑옷이다. 튼튼할 거야.',r:{exp:450,gold:100,eq:'armor2'}},
 {id:'s5',npc:'herb',n:'말랑말랑 연고',goal:{k:'item',id:'jelly',c:5},where:'들판 서쪽의 슬라임이 떨어뜨려요',ask:'상처에 바르는 연고를 만들려는데 말랑 젤리가 다섯 개 필요해요. 슬라임이 자주 떨어뜨리더라고요.',done:'와, 탱글탱글해! 물약이랑 바꿔요.',r:{exp:35,gold:40,items:{potion:4}}},
 {id:'s6',npc:'shop',need:'m1',n:'뿔 장신구 주문',goal:{k:'item',id:'horn',c:5},where:'초록 들판의 뿔토끼가 떨어뜨려요',ask:'도시에서 뿔 장신구 주문이 들어왔는데 재료가 없네요! 토끼 뿔 다섯 개만 구해주시면 후하게 쳐드리죠.',done:'품질 최고! 여기 약속한 값입니다.',r:{exp:70,gold:220}},
 {id:'s7',npc:'guard',need:'m1',n:'도둑맞은 증거',goal:{k:'item',id:'charm',c:6},where:'속삭이는 숲의 고블린이 떨어뜨려요',ask:'고블린들이 여행자를 습격하고 있어. 놈들의 부적 여섯 개를 가져오면 토벌 증거로 삼을게.',done:'이 정도면 충분해! 마을이 한결 안전해지겠어.',r:{exp:260,gold:260,items:{hpotion:2}}},
 {id:'s8',npc:'sage',need:'m3',n:'꺼지지 않는 등불',goal:{k:'item',id:'ember',c:4},where:'속삭이는 숲의 도깨비불이 떨어뜨려요',ask:'마탑의 등불이 꺼져가는구나. 도깨비불의 푸른 불씨 네 개를 모아주겠니?',done:'아름다운 빛이야. 이건 답례란다.',r:{exp:280,gold:150,items:{ether:6}}},
 {id:'s9',npc:'granny',need:'m3',n:'할머니의 비밀 연고',goal:{k:'item',id:'wing',c:5},where:'광산의 동굴박쥐가 떨어뜨려요',ask:'무릎이 시큰거려서 말이다… 박쥐 날개 다섯 장이면 특효약을 만들 수 있단다.',done:'아이고 고맙다! 벌써 다 나은 것 같구나.',r:{exp:420,gold:300,items:{hpotion:4}}},
 {id:'s10',npc:'herb',need:'m3',n:'하얀 가루의 비밀',goal:{k:'item',id:'bone',c:6},where:'광산의 해골 병사가 떨어뜨려요',ask:'조금 무섭지만… 해골 병사의 뼛조각을 갈면 최고의 비료가 돼요. 여섯 개 부탁해요!',done:'꽃밭이 엄청 예뻐질 거예요!',r:{exp:480,gold:350,items:{ether:4}}},
 {id:'s11',npc:'smith',need:'m4',n:'명품의 조건',goal:{k:'item',id:'core',c:4},where:'광산의 바위 골렘이 떨어뜨려요',ask:'평생의 역작을 만들 때가 왔다. 골렘의 핵 네 개를 가져와라.',done:'이 열기, 완벽하군! 네 몫의 갑옷이다.',r:{exp:900,gold:400,eq:'armor3'}},
 {id:'s13',npc:'student',need:'m3',n:'기말 시험 재료',goal:{k:'item',id:'cap',c:6},where:'초록 들판의 독버섯이 떨어뜨려요',ask:'내일이 물약 시험인데 버섯갓을 하나도 못 구했어요! 여섯 개만 구해주시면 제가 만든 마나 물약을 다 드릴게요.',done:'살았다! 이제 낙제는 면하겠어요.',r:{exp:240,gold:80,items:{ether:8}}},
 {id:'s14',npc:'scholar',need:'m3',n:'살아 있는 돌',goal:{k:'item',id:'core',c:3},where:'광산의 바위 골렘이 떨어뜨려요',ask:'골렘은 어떻게 움직이는가! 그 답은 핵에 있네. 연구용으로 세 개만 구해주게.',done:'이 맥동을 보게! 논문이 세 편은 나오겠어.',r:{exp:650,gold:500,items:{hpotion:3}}},
 {id:'s15',npc:'student',need:'m5',n:'해독제 과제',goal:{k:'item',id:'toxin',c:8},where:'안개 늪의 몬스터가 떨어뜨려요',ask:'이번 과제는 해독제예요! 안개 늪에서 독주머니 여덟 개만 구해주실 수 있어요?',done:'만점이에요! 이건 졸업 선물로 받은 물약이에요.',r:{exp:9000,gold:3000,items:{xpotion:4}}},
 {id:'s18',npc:'scholar',need:'m4',n:'미궁의 비밀',goal:{k:'item',id:'relic',c:8},where:'망각의 미궁 몬스터가 떨어뜨려요',ask:'도시 남쪽 미궁은 누가, 왜 만들었을까? 미궁의 조각 여덟 개만 모이면 수수께끼가 풀릴 것 같네.',done:'이럴 수가… 미궁 자체가 살아 있었군! 귀한 연구 자료야.',r:{exp:26000,gold:9000,items:{xpotion:4,xether:4}}},
 {id:'s16',npc:'scholar',need:'m5',n:'녹지 않는 얼음',goal:{k:'item',id:'frost',c:8},where:'얼어붙은 설원의 몬스터가 떨어뜨려요',ask:'설원의 서리 결정은 불 속에서도 녹지 않는다더군. 여덟 개만 구해주게나.',done:'정말로 녹지 않는군! 놀라워!',r:{exp:22000,gold:7000,items:{xether:5}}},
 {id:'s17',npc:'watch',need:'m5',n:'사막의 보석',goal:{k:'item',id:'gem',c:10},where:'태양 사막의 몬스터가 떨어뜨려요',ask:'마탑 결계에 쓸 보석이 필요하다. 태양 사막에서 열 개를 모아 와라.',done:'훌륭하다. 이걸로 결계는 백 년은 버틸 거다.',r:{exp:60000,gold:16000,items:{xpotion:8}}},
 {id:'s12',npc:'chief',need:'m4',n:'용의 숨결을 막아라',goal:{k:'item',id:'cinder',c:5},where:'잿불 성소의 임프가 떨어뜨려요',ask:'불씨 결정으로 마을에 불막이 부적을 만들 걸세. 임프에게서 다섯 개를 모아주게.',done:'이제 마을은 안심이야. 자네는 용만 생각하게.',r:{exp:1100,gold:900,items:{hpotion:5}}}];
const NPCS={
 chief:{n:'촌장 달봉',look:{hair:'#d9d4cc',top:'#7a5a8a',robe:1,beard:'#ece6dc'},talk:['태초마을에 온 걸 환영하네. 이 마을은 바람과 모험가가 쉬어 가는 곳이지.','촌장집 앞은 언제나 열려 있네. 힘들면 들르게.']},
 inn:{n:'여관 주인 소담',look:{hair:'#8a4b32',top:'#d5806a',apron:1,hat:'bun',long:1},talk:['푹 쉬면 뭐든 이겨낼 수 있어요.']},
 shop:{n:'상인 두루',look:{hair:'#3a3450',top:'#e0a93a',hat:'band',hatc:'#c8503f'},talk:['없는 것 빼고 다 있습니다!']},
 smith:{n:'대장장이 무쇠',look:{hair:'#4a3228',top:'#5b6478',beard:'#4a3228',skin:'#d9a47c',apron:1},talk:['장비는 주인을 닮는 법이지.']},
 sage:{n:'마법사 스승 이음',look:{hair:'#eae6f2',top:'#3f7f7a',robe:1,long:1,hat:'wiz',hatc:'#2f6460'},talk:['길은 하나가 아니란다.']},
 mSword:{n:'검사 스승 강우',look:{hair:'#5b3a2a',top:'#8c2f39',beard:'#5b3a2a',cape:'#d9c9b0'},talk:['검은 마음을 비추는 거울이다.']},
 mRogue:{n:'도적 스승 그믐',look:{hair:'#2a2840',top:'#33304a',hat:'hood',hatc:'#4b3d58'},talk:['쉿. 여기서 날 봤다고 말하지 마.']},
 mBow:{n:'궁수 스승 해솔',look:{hair:'#c97a3a',top:'#5f8a3f',long:1,hat:'band',hatc:'#c8503f',cape:'#3f5c4b'},talk:['바람을 읽으면 화살은 저절로 맞아.']},
 hFist:{n:'이름 없는 노인',look:{hair:'#ece6dc',top:'#a8764a',beard:'#ece6dc',hat:'band',hatc:'#1d1a2b'},talk:['무기에 기대는 자에게는 해줄 말이 없네.','막대기를 내려놓고 맨주먹으로 싸워본 적이 있는가?']},
 hAbyss:{n:'검은 두건',look:{hair:'#1d1a2b',top:'#1f1a30',robe:1,hat:'hood',hatc:'#2a2440',skin:'#b9a9c9'},talk:['…아직 네 그림자가 옅다.']},
 hHero:{n:'훈련장 교관 백운',look:{hair:'#7a8794',top:'#4b4a5e',beard:'#7a8794',hat:'band',hatc:'#a5dc82'},talk:['통나무는 거짓말을 하지 않지. 때린 만큼 는다.','훈련장에서는 MP가 빨리 차오른다. 마음껏 써 봐.']},
 cinn:{n:'여관 주인 별하',role:'inn',look:{hair:'#5a4a8a',top:'#7fc4e0',apron:1,long:1},talk:['별빛 여관에 어서 오세요.']},
 cshop:{n:'마도구 상인 루미',role:'shop',look:{hair:'#d9d4f0',top:'#7a4fb0',hat:'wiz',hatc:'#55387d'},talk:['마탑 인증 상품이에요!']},
 student:{n:'견습 마법사 노을',look:{hair:'#c8605f',top:'#5a55a8',robe:1,long:1},wander:1,talk:['번개 마법은 적이 모여 있을수록 강해요.','마탑에서는 다른 직업이던 사람도 마법사로 다시 시작할 수 있대요!']},
 scholar:{n:'학자 가람',look:{hair:'#8a8594',top:'#3f7f7a',robe:1,beard:'#8a8594'},talk:['기술의 숙련에는 끝이 없다네. 이론상 무한히 강해지지.']},
 watch:{n:'마탑 경비 도담',look:{hair:'#3a3450',top:'#5a55a8',hat:'helm',hatc:'#b58be0'},talk:['마탑도시에 온 것을 환영한다. 가운데 높은 탑에 마법사 스승이 계신다.']},
 herb:{n:'약초꾼 새봄',look:{hair:'#5f8a4a',top:'#e8d9a8',long:1,hat:'bun'},talk:['독버섯은 물리면 아픈 게 아니라 닿기만 해도 아파요.','체력이 줄면 물약부터! 중독은 전투가 끝나면 사라져요.']},
 kid:{n:'꼬마 도토리',look:{hair:'#c97a3a',top:'#6cc3da'},talk:['나도 크면 모험가가 될 거야!','속삭이는 숲 서쪽 끝에 용이 사는 동굴이 있대! 진짜일까?','마을 서쪽 훈련장에 가봤어? 통나무를 때리면 기술이 늘어!','옛날에 레벨 15까지 직업 없이 버틴 사람이 있었대. 교관님이 그 얘기를 자주 해.']},
 granny:{n:'할머니 순이',look:{hair:'#cfc8d6',top:'#a8627a',long:1,hat:'bun',robe:1},wander:1,talk:['숲에는 상처를 씻어주는 샘이 있단다. 서쪽 깊은 곳이야.','마을 사람들 부탁을 여섯 번은 들어준 모험가라면, 내가 특별한 걸 보여주련만. 호호.','숲 서쪽 샘가에 주먹만 쓰는 이상한 노인이 산다더구나.']},
 guard:{n:'경비병 한솔',look:{hair:'#3a3450',top:'#6f7a92',hat:'helm',hatc:'#8d99b3'},talk:['광산 서북쪽 막다른 방에서 검은 두건을 봤다는 소문이 있어. 해골을 많이 잡은 사람만 찾는다나.','이 길로 쭉 가면 초록 들판이야. 들판 서쪽은 슬라임, 동쪽은 독버섯이 나와.','보스는 늘 정해진 순서로 공격한다더군. 첫 한 바퀴를 잘 보고 순서를 외워. 전부 피하면 보스가 지친다!','늑대나 고블린은 하나를 건드리면 옆의 동료까지 몰려오니 조심해.']}};
