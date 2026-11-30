// ===== 설정집 컨텐츠 (메인 15장·난이도 · 시련 던전 · 탑 · 촉매/보주 · 각성 · 장터 · 가방 · 파티장 스킬) =====
const KST=()=>{const d=new Date(Date.now()+9*3600000);return d.toISOString().slice(0,10)};
const H2=()=>Math.floor((Date.now()+9*3600000)/7200000);
const WEEK=()=>Math.floor((Date.now()+9*3600000-4*86400000)/(7*86400000));
function seeded(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function initContent(){if(!S)return;S.items=S.items||{};S.cats=S.cats||[];S.orbs=S.orbs||[];S.diff=S.diff||0;S.sub=S.sub||{};S.towers=S.towers||{};S.etw=S.etw||{max:0,week:WEEK(),wf:0};S.attrd=S.attrd||0;
 S.daily=S.daily&&S.daily.day===KST()?S.daily:{day:KST(),coin:0,fix:{},ref:0};S.shop=S.shop||null;S.gacha=S.gacha||null;S.bank=S.bank||{};S.capMode=S.capMode||'ask';S.loss=S.loss||0;
 if(S.etw.week!==WEEK()){S.etw.week=WEEK();S.etw.wf=0}}
const IT=n=>(S.items[n]||0);const itAdd=(n,v)=>{S.items[n]=(S.items[n]||0)+v;if(S.items[n]<=0)delete S.items[n]};

// ---------- 메인 던전 15장 ----------
const TOK={'1성':'1성 일반','2성':'2성 고급','3성':'3성 희귀','4성':'4성 영웅','4성+':'4성 영웅+','전설':'5성 전설','전설+':'5성 전설+','신화':'6성 신화','신화+':'6성 신화+','5성':'5성 전설','6성':'6성 신화'};
const parseStars=s=>s.split('·').map(x=>{const m=x.match(/^(.+?)(\d+)$/);return [TOK[m[1]],+m[2]]});
const CHX=[[4,'휘파람 능선','바람','하늬마루',46,'3성60·4성40','coin:5,hour:10,nest:3,catbox:1'],[5,'비늘 채석장','바위','차돌마루',53,'3성30·4성70','coin:5,hour:10,nest:3,catbox:1'],[6,'번개 습지','전기','우레마루',60,'4성60·4성+40','coin:5,hour:10,nest:3,catbox:1'],
 [7,'폭우 수로','물+전기','5성 전설',67,'4성+50·전설50','coin:8,hour:15,nest:5,gnest:1'],[8,'갈대 바람길','풀+바람','5성 전설',74,'4성+30·전설70','coin:8,hour:15,nest:5,gnest:1'],[9,'용암 협곡','불+바위','5성 전설',81,'전설80·전설+20','coin:8,hour:15,nest:5,gnest:1'],
 [10,'뿌리 동굴','풀+바위','5성 전설+',88,'전설50·전설+50','coin:10,hour:20,nest:6,gnest:1,reag:3'],[11,'소용돌이 해협','물+바람','5성 전설+',95,'전설+70·신화30','coin:10,hour:20,nest:6,gnest:1,reag:3'],[12,'낙뢰 화산','불+전기','5성 전설+',102,'전설+50·신화50','coin:10,hour:20,nest:6,gnest:1,reag:3'],
 [13,'새벽 첨탑','빛+바람','6성 신화',109,'신화70·신화+30','coin:15,hour:30,nest:8,gnest:2'],[14,'가라앉은 도시','어둠+물','6성 신화',116,'신화50·신화+50','coin:15,hour:30,nest:8,gnest:2'],[15,'용의 요람','빛+어둠','6성 신화+',123,'신화+100','coin:15,hour:30,nest:8,gnest:2,scale:1']];
[25,32,39].forEach((l,i)=>{CH[i].lv=l;CH[i].fb='coin:3,hour:5,nest:2'});
const spPow=sp=>sp.l.reduce((a,b,i)=>a+(i?b:b/4),0)+sp.g.reduce((a,b,i)=>a+(i?b:b/4),0)*99;
CHX.forEach(([no,n,a,boss,lv,st,fb])=>{const at=a.split('+');let bn=boss;if(!byName[boss]){const L=DR.filter(d=>d.t===boss&&at.includes(d.a)).sort((x,y)=>spPow(y)-spPow(x));bn=(L[0]||DR.filter(d=>d.t===boss).sort((x,y)=>spPow(y)-spPow(x))[0]).n}
 CH.push({n,a:at,boss:bn,lv,stars:parseStars(st),fb})});
const MIDB={13:'섬광마루',14:'월식마루'};
const T_DIFF=[{n:'이지',lv:0,gold:1,bf:1,nest:.5,hour:1,pearl:2,ori:.5,cat:1,lab:1,cap:[0,3],c:'#69db7c'},{n:'노멀',lv:20,gold:1.5,bf:1.5,nest:1,hour:1.5,pearl:3,ori:1,cat:1.5,lab:12,cap:[1,4],c:'#4dabf7'},{n:'하드',lv:40,gold:2.2,bf:2,nest:1.5,hour:2,pearl:4,ori:1.5,cat:2,lab:25,cap:[2,5],c:'#ff922b'},{n:'헬',lv:70,gold:3.2,bf:3,nest:2.5,hour:3,pearl:6,ori:2.5,cat:3,lab:40,cap:[3,6],c:'#ff4d4f'}];
const DF=()=>S.diff||0;
const pkey=(c,k,d=DF())=>d?`${d}|${c}-${k}`:`${c}-${k}`;
function stageLv(c,k,d=DF()){if(c===1&&!d)return CH1LV[k-1];const b=CH[c-1].lv+T_DIFF[d].lv;return k===10?b:Math.round(b-12+(k-1)*12/9)}
function stageWaves(c,k){return k===10?1:(c===1&&k<=3&&!DF()?1:2)}
function stageGold(c,k,d=DF()){return Math.round((6+1.2*((c-1)*10+k))*T_DIFF[d].gold)}
function chPool(c){const ch=CH[c-1];return DR.filter(d=>ch.a.includes(d.a)&&ch.stars.some(s=>s[0]===d.t))}
function midBoss(c){if(MIDB[c])return byName[MIDB[c]];const L=chPool(c).sort((x,y)=>spPow(y)-spPow(x));return L[0]}
function stageEnemies(c,k){const ch=CH[c-1];if(k===10)return [{sid:byName[ch.boss].id,boss:true}];
 const pool=st=>{const L=DR.filter(d=>d.t===st&&ch.a.includes(d.a));return L.length?L:DR.filter(d=>d.t===st)};const n=c===1&&k<=2&&!DF()?2:3;const out=[];
 const elite=k===5&&B&&B.wave===B.waves&&B.waves>1;for(let i=0;i<n;i++){if(elite&&i===0){out.push({sid:midBoss(c).id,boss:'elite'});continue}out.push({sid:pick(pool(wpick(ch.stars))).id})}return out}
function stagePool(c,k){const ch=CH[c-1];if(k===10)return [byName[ch.boss]];const L=[...new Map(chPool(c).map(d=>[d.id,d])).values()];const o=(k*3)%Math.max(1,L.length);const r=[...L.slice(o),...L.slice(0,o)].slice(0,4);if(k===5){r[0]=midBoss(c)}return r}
const chOpenD=(c,d)=>{if(c>CH.length)return false;if(d>0&&!S.prog[pkey(c,10,d-1)])return false;return c===1||!!S.prog[pkey(c-1,10,d)]};
chOpen=c=>chOpenD(c,DF());
stOpen=(c,k)=>k===1?chOpen(c):!!S.prog[pkey(c,k-1)];
function openCh(c){if(!chOpen(c)){lockMsg(DF()&&!S.prog[pkey(c,10,DF()-1)]?`${T_DIFF[DF()-1].n} ${c}장 보스를 먼저 잡아요`:`${c-1}장 보스를 잡으면 열려요`);return}MAPCH=c;MAPPANEL=true;go('map',undefined,true)}

// ---------- 보상 ----------
const RW={gold:'골드',coin:'연구 코인',hour:'모래시계',nest:'둥지',gnest:'황금 둥지',reag:'안정 시약',scale:'태고의 비늘',catbox:'촉매 상자',ori:'오리하르콘 조각',hpiece:'모래시계 조각',ess:'각성의 정수',lure:'유인 향',orb:'환원 구슬'};
const ITN={reag:'안정 시약',scale:'태고의 비늘',catbox:'촉매 상자',ori:'오리하르콘 조각',hpiece:'모래시계 조각',ess:'각성의 정수',lure:'유인 향',orb:'환원 구슬'};
function parseRw(s){const o={};s.split(',').forEach(x=>{const [k,v]=x.split(':');o[k]=+v});return o}
function giveRw(o,mul=1){const got=[];for(const k in o){const v=Math.round(o[k]*mul);if(!v)continue;if(k==='gold'||k==='coin'||k==='hour'||k==='nest'||k==='gnest')S[k]+=v;else itAdd(ITN[k]||k,v);got.push(`${RW[k]||k} ${fmt(v)}`)}return got}
function hpieceNorm(){const p=IT('모래시계 조각');if(p>=10){const n=Math.floor(p/10);S.hour+=n;itAdd('모래시계 조각',-n*10);return n}return 0}

// ---------- 알 ----------
const STAR_GROUP={일반:['1성 일반'],고급:['2성 고급'],희귀:['3성 희귀'],영웅:['4성 영웅','4성 영웅+'],전설:['5성 전설','5성 전설+'],신화:['6성 신화','6성 신화+'],태초:['7성 태초']};
function giftEgg(stars,attrs,opt={}){let L=DR.filter(d=>stars.includes(d.t)&&(!attrs||attrs.includes(d.a)));if(!L.length)L=DR.filter(d=>stars.includes(d.t));const sp=pick(L);let e=makeEgg(sp.id,{from:'gift',...opt});
 if(opt.minComp!=null){for(let i=0;i<400&&G.indexOf(e.comp)<opt.minComp;i++)e=makeEgg(sp.id,{from:'gift',...opt});if(G.indexOf(e.comp)<opt.minComp){const k=1.09/Math.min(...e.r);e.r=e.r.map(r=>Math.min(1.3,r*k));e.comp=compGrade(sp,e.r);e.g=growthFrom(sp,e.r)}}
 S.eggs.push(e);return `${SN[sp.t]} ${sp.a} 알`}
const LD2=['빛','어둠'];

// ---------- 촉매 ----------
const CSET={불티:[2,'물공 +15%'],우레:[2,'마공 +15%'],차돌:[2,'물방 +15%'],너울:[2,'마방 +15%'],새순:[2,'체력 +15%'],그믐:[2,'치명 +12'],여명:[2,'저항 +20'],하늬:[4,'속도 +25%'],섬광:[4,'치명피해 +40'],월식:[4,'적중 +25'],맥동:[4,'공격 시 20% 추가 공격(50%)'],메아리:[4,'맞을 때 20% 반격'],흡혈:[4,'준 피해 12% 회복'],면역:[4,'시작 6초 상태이상 면역']};
const CDUN={c1:{n:'불꽃 공방',sets:[['불티',20],['우레',20],['그믐',20],['섬광',20],['맥동',20]],c:'#ff6b3c'},c2:{n:'바위 성채',sets:[['차돌',15],['너울',15],['새순',15],['여명',15],['메아리',20],['흡혈',20]],c:'#c8955a'},c3:{n:'그림자 회랑',sets:[['하늬',33.4],['월식',33.3],['면역',33.3]],c:'#9b6bff'}};
const CSLOT={1:['ATK'],2:['HP%','ATK%','DEF%','SPD'],3:['DEF'],4:['HP%','ATK%','DEF%','CR','CD'],5:['HP'],6:['HP%','ATK%','DEF%','HIT','RES']};
const CMAIN={'%':[4,30,40],ATK:[12,60,80],DEF:[8,38,50],HP:[50,260,350],SPD:[5,30,42],CR:[4,33,45],CD:[6,55,70],HIT:[5,45,60],RES:[5,45,60]};
const CSUB={'%':[4,8],ATK:[4,10],DEF:[3,8],HP:[30,60],SPD:[3,6],CR:[3,6],CD:[4,7],HIT:[4,8],RES:[4,8]};
const CNAME={'HP%':'체력%','ATK%':'공격%','DEF%':'방어%',HP:'체력',ATK:'공격',DEF:'방어',SPD:'속도',CR:'치명',CD:'치명피해',HIT:'적중',RES:'저항'};
const CRAR=['일반','희귀','영웅','전설'],CRC=['#adb5bd','#4dabf7','#b983ff','#ffb020'];
const CSF=[.4,.52,.64,.76,.88,1];const CRATE=[100,95,90,80,70,60,50,40,35,30,25,20,10,7,5];const CORI=[5,8,12];
const ckey=k=>k.endsWith('%')?'%':k;
function cMainVal(c){const t=CMAIN[ckey(c.main)],f=CSF[c.star-1],L=c.lv;const v=L<=12?t[0]+(t[1]-t[0])*L/12:t[1]+(t[2]-t[1])*(L-12)/3;return Math.round(v*f)}
function rollSub(c,ex){const keys=['HP%','ATK%','DEF%','HP','ATK','DEF','SPD','CR','CD','HIT','RES'].filter(k=>k!==c.main&&!ex.includes(k));const k=pick(keys);const r=CSUB[ckey(k)],f=CSF[c.star-1];return [k,Math.max(1,Math.round((r[0]+rnd()*(r[1]-r[0]))*f))]}
function newCat(star,rar,set,slot){slot=slot||1+Math.floor(rnd()*6);const c={id:'c'+Date.now().toString(36)+Math.floor(rnd()*1e6).toString(36),star,rar,slot,set,main:pick(CSLOT[slot]),subs:[],lv:0,on:null};
 for(let i=0;i<=rar;i++)c.subs.push(rollSub(c,c.subs.map(x=>x[0])));S.cats.push(c);return c}
const catName=c=>`${c.star}성 ${CRAR[c.rar]} ${c.set} ${c.slot}번`;
function catGold(c,L){const f=CSF[c.star-1]*CSF[c.star-1];return Math.round((L<12?508*Math.pow(L+1,1.35):7900)*f)}
function catSell(c){return Math.round(300*c.star*c.star*(1+c.rar)*(1+c.lv/5))}
function catBoxOpen(){if(IT('촉매 상자')<1)return;itAdd('촉매 상자',-1);const best=Math.max(1,...Object.keys(S.prog).filter(k=>!k.includes('|')).map(k=>+k.split('-')[0]));const star=Math.min(6,Math.max(2,Math.ceil(best/2.5)));const d=pick(Object.values(CDUN));const c=newCat(star,wpick([[0,40],[1,35],[2,22],[3,3]]),wpick(d.sets));save(true);toast(`촉매 상자: ${catName(c)}`);return c}
function catBonus(d){const on=S.cats.filter(c=>c.on===d.uid);const flat={HP:0,ATK:0,DEF:0,SPD:0},pct={HP:0,ATK:0,DEF:0},x={CR:0,CD:0,HIT:0,RES:0};
 const add=(k,v)=>{if(k.endsWith('%'))pct[k.slice(0,-1)]+=v;else if(k in flat)flat[k]+=v;else x[k]+=v};
 on.forEach(c=>{add(c.main,cMainVal(c));c.subs.forEach(([k,v])=>add(k,v))});
 const cnt={};on.forEach(c=>cnt[c.set]=(cnt[c.set]||0)+1);const sets={};const sp={물공:0,마공:0,물방:0,마방:0,체력:0,속도:0};
 for(const s in cnt){const [need]=CSET[s];const k=Math.floor(cnt[s]/need);if(!k)continue;sets[s]=need===2?k:1;
  if(s==='불티')sp.물공+=15*k;if(s==='우레')sp.마공+=15*k;if(s==='차돌')sp.물방+=15*k;if(s==='너울')sp.마방+=15*k;if(s==='새순')sp.체력+=15*k;if(s==='그믐')x.CR+=12*k;if(s==='여명')x.RES+=20*k;if(s==='하늬')sp.속도+=25;if(s==='섬광')x.CD+=40;if(s==='월식')x.HIT+=25}
 return {flat,pct,x,sets,sp,n:on.length}}

// ---------- 보주 ----------
const ORBG=['일반','희귀','영웅','전설'];
const ORBFX=[['shield','전투 시작 보호막 (체력 {v}%)',[8,12,18,25]],['first','첫 공격 피해 +{v}%',[20,35,50,80]],['cdr','스킬 재사용 −{v}%',[8,12,16,22]],['kill','적 처치 시 체력 {v}% 회복',[5,8,12,18]],['crit','치명 +{v}',[3,5,8,12]],['haste','속도 +{v}%',[5,8,12,18]]];
function newOrb(g){const fx=pick(ORBFX);const st=pick(ST);const o={id:'o'+Date.now().toString(36)+Math.floor(rnd()*1e6).toString(36),g,fx:fx[0],st,sv:[3,5,8,12][g],on:null};S.orbs.push(o);return o}
const orbFx=o=>ORBFX.find(f=>f[0]===o.fx);const orbTxt=o=>{const f=orbFx(o);return f[1].replace('{v}',f[2][o.g])+` · ${o.st} +${o.sv}%`};

// ---------- 능력치 통합 (각성 · 촉매 · 보주) ----------
const _growth0=window.growth,_stats0=window.stats;
window.growth=function(d){const g=_growth0(d);const aw=d.aw||0;return aw?g.map(v=>v*(1+.02*aw)):g};
window.stats=function(d,lv=d.lv){let s=_stats0(d,lv);if(!d.uid||lv!==d.lv)return s;if(d.awb)s=s.map((v,i)=>v+d.awb[i]);
 if(S.cats&&S.cats.length){const b=catBonus(d);if(b.n){const base=s.slice();const K=['HP','ATK','DEF','ATK','DEF','SPD'];s=s.map((v,i)=>{const k=K[i];let add=(b.flat[k]||0)+base[i]*(((b.pct[k]||0))+(b.sp[ST[i]]||0))/100;return v+add})}}
 const o=S.orbs&&S.orbs.find(o=>o.on===d.uid);if(o&&S.lab.lv>=22){const i=ST.indexOf(o.st);s=s.slice();s[i]*=1+o.sv/100}
 return s};
const HITRES=t=>{const n=SNUM(t);return n<=3?[0,0]:n===4?[0,5]:n===5?[5,10]:n===6?[10,15]:[15,20]};

// ---------- 전투 ----------
const _mkUnit0=window.mkUnit;
window.mkUnit=function(sid,lv,side,d,boss){const u=_mkUnit0(sid,lv,side,d,boss==='elite'?false:boss);const sp=byId[sid];
 if(boss==='elite'){u.s=u.s.map((v,i)=>i===0?v*2.6:i===5?v:v*1.12);u.hp=u.max=u.s[0];u.boss=false;u.elite=true}
 const hr=HITRES(sp.t);u.cr=10;u.cdm=SNUM(sp.t)===7?60:50;u.hit=hr[0]+(sp.r==='지원형'?5:0);u.res=hr[1]+(sp.r==='탱커형'?5:0);u.sets={};u.cdr=0;
 if(d&&d.uid){const b=catBonus(d);u.cr+=b.x.CR;u.cdm+=b.x.CD;u.hit+=b.x.HIT;u.res+=b.x.RES;u.sets=b.sets;
  const o=S.orbs.find(o=>o.on===d.uid);if(o&&S.lab.lv>=22){const v=orbFx(o)[2][o.g];if(o.fx==='shield')u.shield=u.max*v/100;if(o.fx==='first')u.firstHit=v/100;if(o.fx==='cdr')u.cdr=v/100;if(o.fx==='kill')u.killHeal=v/100;if(o.fx==='crit')u.cr+=v;if(o.fx==='haste')u.s[5]*=1+v/100}}
 return u};
function ldParse(sp){const out=[];const STN={'최대 체력':0,'체력':0,'물공':1,'물방':2,'마공':3,'마방':4,'속도':5,'공격':[1,3]};
 sp.ld[1].split(/\.\s*/).forEach(sen=>{const m=sen.match(/(파티 전체|(\S+) 속성 파티원|(탱커형|딜러형|지원형) 파티원)\s*((?:최대 체력|체력|물공|물방|마공|마방|속도)(?:·(?:물공|물방|마공|마방|속도))*)\s*\+(\d+)%/);
  if(m){const who=m[2]?{a:m[2]}:m[3]?{r:m[3]}:{};const idx=m[4].split('·').flatMap(x=>{const v=STN[x];return Array.isArray(v)?v:[v]});out.push({who,idx,v:+m[5]});
   const ex=sen.match(/(\S+) 속성은 \+(\d+)% 추가/);if(ex)out.push({who:{a:ex[1]},idx,v:+ex[2]});const ex2=sen.match(/(탱커형|딜러형|지원형) 파티원은 \+(\d+)% 추가/);if(ex2)out.push({who:{r:ex2[1]},idx,v:+ex2[2]});return}
  const last=out[out.length-1];const ea=sen.match(/^(\S+) 속성은 \+(\d+)% 추가/);if(ea&&last){out.push({who:{a:ea[1]},idx:last.idx,v:+ea[2]});return}const er=sen.match(/^(탱커형|딜러형|지원형) 파티원은 \+(\d+)% 추가/);if(er&&last){out.push({who:{r:er[1]},idx:last.idx,v:+er[2]});return}
  const g=sen.match(/(삼국지 장수|마루 형제) 2마리 이상이면 \+(\d+)% 추가/);if(g&&out.length){out.push({...out[out.length-1],v:+g[2],grp:g[1]==='삼국지 장수'?'sg':'mr'})}});return out}
const LDSP={D001:{undy:1},D002:{stunB:.10},D004:{regen:'물'},D006:{healUp:.2},D009:{stunB:.08},D010:{red:.10,redDark:.05},D011:{kill:.10},D020:{rush:5},D037:{healUp:.15,healLight:.05},D039:{stDur:.25},D062:{nullify:1}};
function applyLeader(){const L=B.allies[0];if(!L||!L.sp.ld)return;const sp=L.sp;B.leader={sp,fx:LDSP[sp.id]||{}};const eff=ldParse(sp);const party=B.allies;
 eff.forEach(e=>{if(e.grp){const n=party.filter(u=>u.sp[e.grp]).length;if(n<2)return}party.forEach(u=>{if(e.who.a&&u.sp.a!==e.who.a)return;if(e.who.r&&u.sp.r!==e.who.r)return;e.idx.forEach(i=>{u.s[i]*=1+e.v/100;if(i===0){u.max*=1+e.v/100;u.hp=u.max}})})});
 const fx=B.leader.fx;party.forEach(u=>{if(fx.undy)u.undy=1;if(fx.healUp)u.healUp=fx.healUp+(fx.healLight&&u.sp.a==='빛'?fx.healLight:0);if(fx.red)u.red=fx.red;if(fx.stDur)u.stDur=fx.stDur;if(fx.kill)u.killHeal=Math.max(u.killHeal||0,fx.kill);if(fx.stunB)u.stunB=fx.stunB;if(fx.rush){u.rush=1;u.s[1]*=1.15;u.s[3]*=1.15;u.s[5]*=1.15}});
 if(fx.nullify)B.nullify=1;if(fx.regen)B.regen=fx.regen;B.ldName=sp.ld[0];setTimeout(()=>{const f=$('#field');if(!f)return;const e=document.createElement('div');e.className='float out';e.style.cssText='left:290px;top:150px;font-size:22px;color:#ffe066;padding:4px 14px;border-radius:12px;background:#4a3a0fcc';e.textContent='👑 파티장 · '+sp.ld[0];f.appendChild(e);setTimeout(()=>e.remove(),1500)},300)}
function stApply(u,t,k,dur,basic,chance){if(t.immune&&B.t<6)return;let p=basic?chance:Math.max(.15,Math.min(.85,1+(u.hit-t.res)/100));if(rnd()>=p)return;t.st[k]=dur*(1-(t.stDur||0))}
function hitOnce(u,t,s,mult,tag){const atk=u.s[s.stat],def=t.s[s.stat===1?2:4];let dmg=atk*mult*(1-def/(def+100+3*u.lv));const a=aff(u.sp.a,t.sp.a);dmg*=a;
 const ev=Math.max(0,Math.min(.2,(t.s[5]-u.s[5])/Math.max(1,u.s[5])*.5));if(rnd()<ev){floatTxt(t,'회피','#9ec5ff');return 0}
 const crit=rnd()<u.cr/100;if(crit)dmg*=1+u.cdm/100;dmg*=.95+rnd()*.1;if(u.firstHit){dmg*=1+u.firstHit;u.firstHit=0}if(u.stunB&&t.st.stun)dmg*=1+u.stunB;
 if(t.red)dmg*=1-t.red-(B.leader&&B.leader.fx.redDark&&u.sp.a==='어둠'?B.leader.fx.redDark:0);
 if(t.shield){const k=Math.min(t.shield,dmg);t.shield-=k;dmg-=k}const was=t.alive;dmgRaw(t,dmg,a>1?'#ffe14d':a<1?'#c3c9e0':'#fff',(tag||'')+(a>1?'약점! ':''),crit,a>1);
 if(u.sets.흡혈&&dmg>0){const h=dmg*.12;u.hp=Math.min(u.max,u.hp+h);refreshHp(u)}
 if(was&&!t.alive&&u.killHeal){const h=u.max*u.killHeal;u.hp=Math.min(u.max,u.hp+h);floatTxt(u,'+'+fmt(h),'#5BE36B');refreshHp(u)}return dmg}
window.act=function(u){const foes=(u.side==='a'?B.enemies:B.allies).filter(x=>x.alive),friends=(u.side==='a'?B.allies:B.enemies).filter(x=>x.alive);if(!foes.length)return;
 let s=u.forced||u.skills.filter(s=>s.slot!=='기본 공격'&&s.left<=0).sort((a,b)=>b.cd-a.cd)[0]||u.skills[0];u.forced=null;
 if(s.slot!=='기본 공격'){s.left=s.cd*(1-(u.cdr||0));showName(u,s.name,s.slot==='필살기')}
 const el=document.getElementById(u.id);if(el){const b=el.querySelector('.body');b.classList.remove('lunge-r','lunge-l');void b.offsetWidth;b.classList.add(u.side==='a'?'lunge-r':'lunge-l')}
 if(s.heal){const t=friends.sort((a,b)=>a.hp/a.max-b.hp/b.max);const n=/전체/.test(s.text)?t:[t[0]];n.forEach(x=>{const h=Math.max(x.max*s.heal,u.s[3]*.6)*(1+(x.healUp||0));x.hp=Math.min(x.max,x.hp+h);floatTxt(x,'+'+fmt(h),'#5BE36B');refreshHp(x)});return}
 if(s.mult<=0){if(s.shield)friends.forEach(x=>x.shield+=u.s[3]*.5);floatTxt(u,s.name,'#ffe14d');return}
 const targets=s.all?foes:s.two?foes.sort(()=>rnd()-.5).slice(0,2):[foes.sort((a,b)=>a.hp-b.hp)[rnd()<.6?0:Math.floor(rnd()*foes.length)]];
 const basic=s.slot==='기본 공격';
 targets.forEach(t=>{const d=hitOnce(u,t,s,s.mult);if(!d)return;
  if(s.stun)stApply(u,t,'stun',s.stun,basic,s.chance);if(s.burn)stApply(u,t,'burn',3,basic,s.chance);if(s.poison)stApply(u,t,'poison',4,basic,s.chance);if(s.slow)stApply(u,t,'slow',3,basic,s.chance);refreshSt(t);
  if(u.sets.맥동&&t.alive&&rnd()<.2)hitOnce(u,t,s,s.mult*.5,'추가 ');
  if(t.sets&&t.sets.메아리&&t.alive&&u.alive&&rnd()<.2){const bs=t.skills[0];hitOnce(t,u,bs,bs.mult||1,'반격 ')}})};
const _dmgRaw0=window.dmgRaw;
window.dmgRaw=function(t,dmg,color,pre,crit,big){if(t.hp-dmg<=0&&t.alive){if(t.side==='a'&&B.nullify){B.nullify=0;floatTxt(t,'무효!','#ffe066',true);return}if(t.undy){t.undy=0;dmg=t.hp-1;floatTxt(t,'버텼다!','#ffe066',true)}}return _dmgRaw0(t,dmg,color,pre,crit,big)};
const _step0=window.step;
window.step=function(dt){if(B&&!B.over){if(B.regen){B.rg=(B.rg||0)+dt;if(B.rg>=10){B.rg=0;B.allies.filter(u=>u.alive&&u.sp.a===B.regen).forEach(u=>{u.hp=Math.min(u.max,u.hp+u.max*.03);refreshHp(u)})}}
 if(B.t>5&&!B.rushOff){B.rushOff=1;B.allies.forEach(u=>{if(u.rush){u.s[1]/=1.15;u.s[3]/=1.15;u.s[5]/=1.15}})}}return _step0(dt)};
function immuneInit(){[...B.allies,...B.enemies].forEach(u=>{if(u.sets&&u.sets.면역)u.immune=1})}

// ---------- 전투 시작 · 끝 ----------
// 밸런스 손잡이 (시뮬레이션으로 맞춘 값: B급 파티가 목표 레벨에서 60% 이기도록)
const NORMK=[1,1,1,1,1,1,1,1,1,1,.95,.9,.87,.85,.82],BOSSK=[1,.95,1.05,1.15,1.2,1.25,1.15,1.1,1.1,1.12,1.12,1.1,1,.95,.9];
const SUBK=[1.2,1.1,.93,.78,.65,.64,.63,.58,.55,.52];const etK=f=>f<=20?.85:Math.max(.6,.85-(f-20)*.009)*(f>60?1.1:1);
window.startBattle=function(c,k,auto){const party=S.party.map(byUid).filter(Boolean);if(!party.length){toast('파티가 비었어요');return}
 S.auto=auto;S.cur=`${c}장 ${k}스테이지`;S.curD=DF();const tripD=S.trip&&!S.party.includes(S.trip)&&S.lab.lv>=5?byUid(S.trip):null;
 B={c,k,d:DF(),emul:NORMK[c-1],bmul:BOSSK[c-1],wave:1,waves:stageWaves(c,k),t:0,party,trip:tripD,allies:party.map(d=>mkUnit(d.sid,d.lv,'a',d)),enemies:[],log:[],over:false};
 applyLeader();spawnWave();immuneInit();go('battle')};
function emulApply(L){L.forEach(u=>{const m=u.boss||u.elite?(B.bmul||B.emul||1):(B.emul||1);if(m!==1){u.s=u.s.map((v,i)=>i===5?v*Math.sqrt(m):v*m);u.hp=u.max=u.s[0]}})}
window.spawnWave=function(){if(B.def){B.enemies=B.def.waves[B.wave-1].map(e=>mkUnit(e.sid,e.lv,'e',null,e.boss));emulApply(B.enemies);return}B.enemies=stageEnemies(B.c,B.k).map(e=>mkUnit(e.sid,stageLv(B.c,B.k,B.d),'e',null,e.boss));emulApply(B.enemies)};
function startCustom(def,auto){let party=S.party.map(byUid).filter(Boolean);if(!party.length){lockMsg('파티에 드래곤을 넣어 주세요');return false}
 if(def.attr){const bad=party.filter(d=>byId[d.sid].a!==def.attr);if(bad.length){lockMsg(`${def.attr} 속성 드래곤만 들어갈 수 있어요<br>파티 편성에서 ${def.attr} 속성으로만 맞춰 주세요`);return false}}
 S.auto=auto;B={c:1,k:1,def,mode:def.mode,emul:def.emul||1,bmul:def.emul||1,wave:1,waves:def.waves.length,t:0,party,trip:null,allies:party.map(d=>mkUnit(d.sid,d.lv,'a',d)),enemies:[],log:[],over:false};
 applyLeader();spawnWave();immuneInit();go('battle');return true}
const _bhtml0=SCENES.battle.html;
SCENES.battle.html=function(){let h=_bhtml0();if(B.def){h=h.replace(/<div class="title out" style="font-size:20px">[\s\S]*?<span id="wv"/,`<div class="title out" style="font-size:20px">${B.def.title} <span id="wv"`).replace(/<div class="out" style="position:absolute;left:76px;top:46px;font-size:14px;color:#fff">[^<]*/,`<div class="out" style="position:absolute;left:76px;top:46px;font-size:14px;color:#fff">${B.def.sub||''} · `)}
 else if(B.d)h=h.replace('<div class="title out" style="font-size:20px">',`<div class="title out" style="font-size:20px"><span style="color:${T_DIFF[B.d].c}">[${T_DIFF[B.d].n}]</span> `);
 const bg=battleBg();if(bg)h=h.replace('<div style="position:absolute;inset:0;background:linear-gradient(180deg,#8fd3ff,#e6f7ff 55%,#9ad67a 56%,#3e9a3a)"></div>',`<div style="position:absolute;inset:0;background:${bg}"></div>`);return h};
function battleBg(){if(B.def&&B.def.moon)return 'url(img/moon_bg.webp) center/cover';if(B.def&&B.def.bg)return B.def.bg;if(B.def)return null;const a=CH[B.c-1].a[0];const m={풀:null,물:'linear-gradient(180deg,#9fd8ff,#e3f4ff 52%,#d8c79a 54%,#b9a26e)',불:'linear-gradient(180deg,#ff9a6b,#ffd0a3 50%,#8a4a32 54%,#4a2418)',바람:'linear-gradient(180deg,#8fd3ff,#eaf9ff 55%,#9fd66a 56%,#5e9e3a)',바위:'linear-gradient(180deg,#e9d6b0,#f6ead2 52%,#c9a77a 54%,#8a6a44)',전기:'linear-gradient(180deg,#6e88c9,#c9d6f2 52%,#6e8f5a 54%,#3a5a34)',빛:'linear-gradient(180deg,#ffd9a0,#fff4dc 52%,#e8d6b0 54%,#bca37a)',어둠:'linear-gradient(180deg,#2a3a6a,#5a6a9a 52%,#4a5a6a 54%,#26323a)'};return m[a]||null}
const _leave0=window.leaveBattle;
window.leaveBattle=function(){if(B&&B.def){S.auto=false;stopBattle();S.subRep=null;save();go(B.def.back,B.def.backArg);return}_leave0()};
let LURE=0;
window.endBattle=function(win){if(B.over)return;if(B.def)return customEnd(win);B.over=true;stopBattle();const D=T_DIFF[B.d||0];const key=pkey(B.c,B.k,B.d),first=win&&!S.prog[key];let html='';const n=(B.c-1)*10+B.k;
 if(win){S.loss=0;const gold=stageGold(B.c,B.k,B.d),exp=stageExp(B.c,B.k);S.gold+=gold;let got=[`골드 ${gold}`,`경험치 ${fmt(exp)}`];
  const res=[...B.party.map(d=>[d,1]),...(B.trip?[[B.trip,.6]]:[])].map(([d,mul])=>{const r0={lv:d.lv,p0:d.lv>=100?1:d.exp/needExp(d.lv),st:stats(d).map(Math.round)};const g=Math.round(exp*mul);if(d.lv<100){ensureAcc(d);const acc0=d.acc.slice();d.exp+=g;while(d.lv<100&&d.exp>=needExp(d.lv)){d.exp-=needExp(d.lv);levelUp(d)}if(d.lv>=100)d.exp=0;r0.acc0=acc0}return {d,trip:mul<1,g,...r0,lv1:d.lv,p1:d.lv>=100?1:d.exp/needExp(d.lv),st1:stats(d).map(Math.round)}});B.res=res;
  if(first){S.gold+=50*n;got.push(`첫 클리어 골드 ${fmt(50*n)}`);if(B.c<=3&&!B.d){S.nest+=1;S.hour+=2;got.push('둥지 1 · 모래시계 2')}labExp(20*n+(B.k===10?200*B.c:0))
   if(B.k===10){const fb=parseRw(CH[B.c-1].fb);if(fb.scale&&B.d<2)delete fb.scale;got.push('보스 첫 클리어 '+giveRw(fb,D.bf).join(' · '))}}
  if(rnd()<.005*D.nest*2){S.nest++;got.push('둥지 1')}if(rnd()<.01*D.hour){S.hour++;got.push('모래시계 1')}
  if(rnd()<.04){itAdd('진주',D.pearl);got.push(`진주 ${D.pearl}`)}if(B.c>=3&&rnd()<.004*D.ori){itAdd('오리하르콘 조각',1);got.push('오리하르콘 조각 1')}
  if(S.lab.lv>=15&&B.c>=4&&rnd()<.03*D.cat){const c=newCat(Math.min(6,Math.max(1,Math.ceil((B.c+B.d*3)/2.5))),wpick([[0,55],[1,32],[2,12],[3,1]]),wpick(pick(Object.values(CDUN)).sets));got.push(`촉매 ${catName(c)}`)}
  if(!S.prog[key]||B.t<S.prog[key])S.prog[key]=B.t;S.cnt.clear++;
  const maru=B.k===10&&byName[CH[B.c-1].boss].mr;let capP=B.k===10?(maru?.001:.01):(B.d>=2?.05:.03);if(LURE>0){capP*=2;LURE--}if(B.c===1&&B.k===1&&!B.d&&first)capP=1;
  const cap=false;
  html=`<div style="color:#ffe14d;font-size:34px;font-weight:900" class="pop">승리!</div><div style="margin:6px 0;color:#cfd6ff">${tclock(B.t)}</div><div class="rwlist">${rwChips(got)}</div>
<div style="display:flex;gap:10px;justify-content:center;margin:10px 0 4px">${B.res.map((x,i)=>resRow(x,i)).join('')}</div>`;
  if(cap){const ens=B.enemies;if(S.capMode==='all'||S.capMode==='cond'){const best=ens.slice().sort((a,b)=>STARS.indexOf(b.sp.t)-STARS.indexOf(a.sp.t))[0];if(S.capMode==='all'||SNUM(best.sp.t)>=4||LD2.includes(best.sp.a)){setTimeout(()=>tryCapture(best.sid,true),400);html+=`<div style="margin-top:6px;font-weight:900;color:#8ce99a">포획 기회! ${esc(best.sp.n)} 자동 포획 시도</div>`}}
   else html+=`<div style="margin-top:6px;font-weight:900;color:#8ce99a">포획 기회! 한 마리를 골라요</div><div style="display:flex;gap:8px;justify-content:center;margin-top:8px">${ens.map(u=>`<button class="glass" style="padding:6px;width:110px" onclick="tryCapture('${u.sid}')"><img src="${imgT(u.sid)}" style="width:90px;height:70px;object-fit:contain"><div style="font-size:14px;font-weight:900">${SN[u.sp.t]} ${esc(u.sp.n)}</div><div style="font-size:13px;color:#aab3d6">성공 ${capRate(u.sp)}%</div></button>`).join('')}</div>`}
 }else{S.loss=(S.loss||0)+1;html=`<div style="color:#ff8787;font-size:34px;font-weight:900">패배…</div><div style="margin:8px 0;color:#cfd6ff">드래곤을 키우거나 상성이 유리한 속성을 데려가 보자</div>`;
  if(S.auto&&S.loss>=3&&B.k>1){S.loss=0;html+=`<div style="color:#ffd43b;font-weight:900">3번 연속 졌어요 · 한 스테이지 아래로 자동 반복할게요</div>`;B.k--}}
 save(true);questCheck();setTimeout(()=>win&&animRes(),50);
 const nextK=win&&B.k<10&&!S.auto?B.k+1:B.k;const m=document.createElement('div');m.className='modal';m.id='endm';m.innerHTML=`<div class="glass pop scroll" style="padding:14px 22px;text-align:center;width:${win?1250:560}px;max-height:712px">${html}<div style="display:flex;gap:10px;justify-content:center;margin-top:16px"><button class="btn gray" onclick="closeModal();MAPPANEL=true;MAPCH=${B.c};go('map')">지도로</button><button class="btn gold" onclick="closeModal();startBattle(${B.c},${nextK},${S.auto})">${win&&B.k<10&&!S.auto?'다음 스테이지':'다시'}</button></div><div id="autoc" style="font-size:14px;color:#aab3d6;margin-top:8px"></div></div>`;$('#game').appendChild(m);
 const waitCap=html.includes('한 마리를 골라요');if(S.auto&&(win||S.loss>0)&&!waitCap){let t=3;const it=setInterval(()=>{const a=$('#autoc');if(!a||SCENE!=='battle'){clearInterval(it);return}a.textContent=`${t}초 뒤 자동 반복`;if(--t<0){clearInterval(it);closeModal();startBattle(B.c,B.k,true)}},700/S.speed+300)}};
capRate=function(sp){if(typeof sp==='string')sp={t:sp,a:''};const t=sp.t;const b={'1성 일반':100,'2성 고급':80,'3성 희귀':50,'4성 영웅':25,'4성 영웅+':12,'5성 전설':5,'5성 전설+':2,'6성 신화':1,'6성 신화+':1,'7성 태초':.5}[t]||5;return LD2.includes(sp.a)?b/5:b};
window.tryCapture=function(sid,auto){const sp=byId[sid];if(!auto)closeModal();const D=T_DIFF[(B&&B.d)||0];
 if(rnd()*100<capRate(sp)){const e=makeEgg(sid,{cap:D.cap[1],floor:ST.map(()=>D.cap[0]),center:.97,from:'capture',dur:0});
  const d={uid:'d'+Date.now().toString(36)+Math.floor(rnd()*1e4),sid,r:e.r,comp:e.comp,g:e.g,pers:e.pers,lv:1,exp:0,parents:null,born:Date.now()};S.dragons.push(d);S.cnt.capture++;save(true);toast(`${sp.n} 포획 성공! 자질 ${d.comp}`)}else toast('포획 실패… 도망갔어요');questCheck();if(!auto)go('map')};
window.offline=function(){capFix();initContent();if(S.started&&!S.tg1){S.tg1=1;S.hour+=100;S.nest+=50;save(true);setTimeout(()=>toast('테스트 선물: 모래시계 100 · 둥지 50'),1200)}
 const cap=S.lab.lv>=30?24:12;const gap=Math.min(cap*3600,(Date.now()-(S.last||Date.now()))/1000);if(S.started&&gap>300&&S.cur){const c=S.cur.match(/(\d+)장 (\d+)/);if(c){const g=Math.round(stageGold(+c[1],+c[2],S.curD||0)*(gap/25)*.6);S.gold+=g;setTimeout(()=>toast(`자리 비운 사이 ${Math.round(gap/60)}분 · 골드 +${fmt(g)} (60%)`),800)}}};
SCENES.map={html(){const done=c=>Array.from({length:10},(_,i)=>S.prog[pkey(c,i+1)]).filter(Boolean).length;
 const curC=[...Array(CH.length).keys()].map(i=>i+1).filter(c=>chOpen(c)&&done(c)<10)[0];
 const crest=(col,txt,cur)=>`<svg viewBox="0 0 70 80" width="66" height="76" class="wfl"><path d="M35 3 L64 12 V38 C64 58 50 70 35 77 C20 70 6 58 6 38 V12 Z" fill="#3a2412"/><path d="M35 7 L60 15 V38 C60 55 48 66 35 72 C22 66 10 55 10 38 V15 Z" fill="url(#g${txt})" stroke="#f3d27a" stroke-width="3"/><defs><linearGradient id="g${txt}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col[0]}"/><stop offset="1" stop-color="${col[1]}"/></linearGradient></defs><path d="M14 18 L35 11 L56 18" stroke="#fff6" stroke-width="2" fill="none"/><text x="35" y="49" text-anchor="middle" font-size="${String(txt).length>1?26:32}" font-weight="900" fill="#fff" stroke="#2a1608" stroke-width="4" paint-order="stroke">${txt}</text></svg>`;
 const spots=WORLD.map(([n,x,y,at],i)=>{const c=i+1,ready=c<=CH.length,op=ready&&chOpen(c),d=done(c),clr=op&&d>=10,cur=c===curC;const lv=`Lv.${stageLv(c,1)}~${stageLv(c,10)}`;
  if(!op)return `<button class="wfog" style="left:${x}px;top:${y-40}px" onclick="openCh(${c})"><div class="wscroll dim"><b>🔒 ${lv}</b></div></button>`;
  return `<button class="wpin ${cur?'cur':''}" style="left:${x}px;top:${y-70}px" onclick="openCh(${c})">${crest(clr?['#ffd76a','#b07800']:cur?['#ff6b5a','#8a1c12']:['#5cc8e8','#1d5f80'],clr?'★':c)}<div class="wscroll"><b>${lv}</b><span>${clr?'정복 완료':d+' / 10'}</span></div></button>`}).join('');
 let panel='';if(MAPPANEL){const c=MAPCH,ch=CH[c-1];
  panel=`<div class="glass slidein" style="position:absolute;right:16px;top:80px;bottom:14px;width:480px;padding:16px 16px 12px;display:flex;flex-direction:column;z-index:5">
<div style="display:flex;align-items:center;gap:10px"><b class="out" style="font-size:28px">${c}장 ${ch.n}</b><span style="font-size:16px;padding:2px 10px;border-radius:10px;background:${T_DIFF[DF()].c};color:#111;font-weight:900">${T_DIFF[DF()].n}</span><button class="btn gray" style="margin-left:auto;padding:6px 14px;font-size:20px" onclick="MAPPANEL=false;go('map',undefined,true)">✕</button></div>
<div style="font-size:15px;color:#d3f9d8;font-weight:800;margin:4px 0 10px">${ch.a.join('+')} 속성 지역 · ${ch.a.map(a=>Object.keys(AFF).filter(x=>(AFF[x][a]||0)>1)).flat().join('·')} 드래곤이 유리해요</div>
<div class="scroll" style="flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;padding-right:2px">${Array.from({length:10},(_,i)=>{const k=i+1,op=stOpen(c,k),dn=S.prog[pkey(c,k)],boss=k===10,mid=k===5;
   return `<div class="strow ${op?'':'lk'} ${boss?'boss':mid?'mid':''}"><div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:19px">${boss?'보스 · '+esc(ch.boss):mid?k+"스테이지 · 중간보스":k+"스테이지"}</b><span style="font-size:14px;color:#aab3d6;font-weight:800">Lv.${stageLv(c,k)}</span>${dn?`<span style="margin-left:auto;font-size:14px;color:#ffe14d;font-weight:900">✔ ${tclock(dn)}</span>`:''}</div>
<div style="display:flex;gap:6px;margin-top:6px">${stagePool(c,k).map(sp=>`<div class="eface" style="--t:${SC[sp.t]};background-image:url(${faceImg(sp.id)})${op?'':';filter:brightness(.35)'}"></div>`).join('')}</div></div>
${op?`<button class="btn ${dn?'':'gold'}" style="padding:12px 18px;font-size:18px;flex:none" onclick="PREP=[${c},${k}];go('prep')">${dn?'다시':'도전'}</button>`:`<button class="lockbtn" onclick="lockMsg('앞 스테이지를 먼저 깨 주세요')">🔒</button>`}</div>`}).join('')}</div></div>`}
 return `<div id="wmap" class="hscroll" style="position:absolute;inset:0"><div style="position:relative;width:2160px;height:720px;background:url(img/worldmap.webp) 0 0/2160px 720px">${spots}</div></div>
<button class="btn gray back" style="z-index:6" onclick="go('dungeon')">←</button><div class="title" style="z-index:6;font-size:26px;pointer-events:none;padding:4px 16px;border-radius:14px;background:#0b1230d9;box-shadow:0 0 0 2px #ffd43b88">메인 던전</div><div class="dfbar">${T_DIFF.map((t,i)=>`<button class="dfb ${DF()===i?'on':''} ${S.lab.lv<t.lab?'lk':''}" style="--c:${t.c}" onclick="setDiff(${i})">${S.lab.lv<t.lab?'🔒 ':''}${t.n}${S.lab.lv<t.lab?`<small>Lv.${t.lab}</small>`:''}</button>`).join('')}<button class="dfb cap" onclick="capModeOpen()">포획: ${({ask:'물어보기',all:'전부',cond:'4성↑·빛어둠만',none:'안 함'})[S.capMode||'ask']}</button></div>${panel}`},
 after(){const w=$('#wmap');if(!w)return;if(MAPSX==null){const c=Math.min(CH.length,[...Array(15).keys()].map(i=>i+1).filter(chOpen).pop()||1);MAPSX=Math.max(0,WORLD[c-1][1]-400)}w.scrollLeft=MAPSX;w.addEventListener('scroll',()=>{MAPSX=w.scrollLeft})}};
function setDiff(i){if(S.lab.lv<T_DIFF[i].lab){lockMsg(`${T_DIFF[i].n}은 연구소장 Lv.${T_DIFF[i].lab}에 열려요`);return}if(i>0&&!S.prog[pkey(1,10,i-1)]){lockMsg(`${T_DIFF[i-1].n} 1장 보스를 먼저 잡아요`);return}S.diff=i;MAPPANEL=false;save();go('map',undefined,true)}
function capModeOpen(){const o=['ask','all','cond','none'],L={ask:'물어보기 (직접 고르기)',all:'전부 자동 시도',cond:'4성 이상 · 빛어둠만 자동',none:'포획 안 함'};const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:420px;padding:22px"><b style="font-size:21px">포획 설정</b><div style="font-size:14px;color:#aab3d6;margin:4px 0 12px">승리 후 포획 기회가 오면 어떻게 할까요? (자동 반복 중에도 적용)</div>${o.map(k=>`<button class="btn ${S.capMode===k?'gold':'gray'}" style="width:100%;margin-top:8px" onclick="S.capMode='${k}';save();closeModal();go('map',undefined,true)">${L[k]}</button>`).join('')}</div>`;$('#game').appendChild(m)}

// ---------- 시련 던전 ----------
const SUBLV=[20,32,44,56,68,80,92,104,116,130];
const SUBG=[500,900,1500,2300,3300,4600,6200,8200,10500,13000],SUBN=[.2,.35,.5,.65,.8,1,1.2,1.4,1.7,2],SUBGN=[0,0,0,0,0,.2,.4,.6,.8,1],SUBHP=[[2,6],[3,7],[4,8],[5,10],[6,11],[7,13],[8,14],[9,16],[10,18],[12,20]],SUBH=[.5,.7,.9,1.1,1.3,1.5,1.8,2,2.2,2.5];
const SUBF=[[['일반',3]],[['일반',5]],[['고급',3]],[['고급',5]],[['희귀',3]],[['희귀',5]],[['영웅',2]],[['영웅',3]],[['영웅',4]],[['영웅',5],['전설',1,.1]]];
const CST=[['1성70·2성30',[70,25,5,0],1,.12,[2,1,1]],['1성40·2성60',[65,28,7,0],1,.14,[2,2,1]],['2성60·3성40',[58,30,11.7,.3],1,.16,[3,2,1]],['2성30·3성70',[52,32,15.5,.5],1,.18,[3,2,2]],['3성50·4성50',[45,34,20.2,.8],1,.5,[4,2,1]],['3성20·4성80',[40,35,24,1],1,.5,[4,2,2]],['4성50·5성50',[34,36,28.7,1.3],1,.5,[5,2,1]],['4성20·5성80',[28,37,33.4,1.6],1,.5,[5,3,1]],['5성70·6성30',[22,38,38.5,1.5],2,.2,[6,2,1]],['5성60·6성40',[15,38,45.5,1.5],2,.2,[6,3,1,1]]];
const catStarPick=s=>+wpick(s.split('·').map(x=>{const m=x.match(/(\d)성(\d+)/);return [m[1],+m[2]]}));
const SUBD=[{k:'gold',n:'골드 던전',lab:3,a:['전기','바위'],c:'#ffd43b',ic:'gold',d:'골드를 듬뿍 줘요 · 하루 수입의 주력'},{k:'exp',n:'경험치 던전',lab:5,a:['물','풀'],c:'#74c0fc',ic:'fish3',d:'보상이 물고기 · 먹여서 경험치'},{k:'nest',n:'둥지 던전',lab:8,a:['풀','바람'],c:'#8ce99a',ic:'nestc',d:'둥지 · 황금 둥지'},{k:'hour',n:'모래시계 던전',lab:10,a:['바람','물'],c:'#ffa94d',ic:'hour',d:'모래시계 조각 · 모래시계 (소탕 불가)'},
 {k:'c1',n:'불꽃 공방',lab:15,a:['불','전기'],c:'#ff6b3c',ic:'cat',d:'공격 세트 촉매 · 불티 우레 그믐 섬광 맥동'},{k:'c2',n:'바위 성채',lab:15,a:['바위','물'],c:'#c8955a',ic:'cat',d:'방어 세트 촉매 · 차돌 너울 새순 여명 메아리 흡혈'},{k:'c3',n:'그림자 회랑',lab:15,a:['어둠','바람'],c:'#9b6bff',ic:'cat',d:'특수 세트 촉매 · 하늬 월식 면역'},{k:'attrd',n:'속성 던전',lab:18,a:BASE6,c:'#63e6be',ic:'stone',d:'속성석 · 1~100층 (6장 이지 클리어)'}];
function lvStars(lv){return lv<30?[['1성 일반',60],['2성 고급',40]]:lv<45?[['2성 고급',50],['3성 희귀',50]]:lv<60?[['3성 희귀',50],['4성 영웅',50]]:lv<80?[['4성 영웅',60],['4성 영웅+',40]]:lv<100?[['4성 영웅+',40],['5성 전설',60]]:lv<118?[['5성 전설',60],['5성 전설+',40]]:lv<140?[['5성 전설+',50],['6성 신화',50]]:[['6성 신화',60],['6성 신화+',40]]}
function enemyPick(stars,attrs){const st=wpick(stars);let L=DR.filter(d=>d.t===st&&(!attrs||attrs.includes(d.a)));if(!L.length)L=DR.filter(d=>d.t===st&&BASE6.includes(d.a));return pick(L).id}
function wavesStd(lv,attrs,boss,n=3,nw=2){const st=lvStars(lv);const w=[];for(let i=0;i<nw;i++)w.push(Array.from({length:n},()=>({sid:enemyPick(st,attrs),lv})));if(boss){const bs=DR.filter(d=>d.t===st[st.length-1][0]&&(!attrs||attrs.includes(d.a))).sort((x,y)=>spPow(y)-spPow(x))[0]||byId[enemyPick(st,attrs)];w.push([{sid:bs.id,lv:lv+2,boss:'elite'},{sid:enemyPick(st,attrs),lv},{sid:enemyPick(st,attrs),lv}])}return w}
const subOpen=(sd,n)=>sd.k==='attrd'?(S.lab.lv>=18&&!!S.prog['6-10']):S.lab.lv>=sd.lab&&!!S.prog[`${n}-10`];
const frac=e=>Math.floor(e)+(rnd()<e%1?1:0);
function fishAdd(g,n){fishInit();S.fishInv[g]=(S.fishInv[g]||0)+n}
function subReward(sd,n,first){const i=n-1,got=[];
 if(sd.k==='gold'){S.gold+=SUBG[i];got.push(`골드 ${fmt(SUBG[i])}`)}
 if(sd.k==='nest'){const a=frac(SUBN[i]);if(a){S.nest+=a;got.push(`둥지 ${a}`)}if(rnd()<SUBGN[i]){S.gnest++;got.push('황금 둥지 1')}if(!got.length)got.push('이번엔 둥지가 없었어요')}
 if(sd.k==='hour'){const p=SUBHP[i][0]+Math.floor(rnd()*(SUBHP[i][1]-SUBHP[i][0]+1));itAdd('모래시계 조각',p);const h=frac(SUBH[i]);S.hour+=h;got.push(`모래시계 조각 ${p}`);if(h)got.push(`모래시계 ${h}`);const k=hpieceNorm();if(k)got.push(`(조각 10개 → 모래시계 ${k})`)}
 if(sd.k==='exp'){SUBF[i].forEach(([g,c,p])=>{if(p!=null){if(rnd()<p){fishAdd(g,c);got.push(`${g} 물고기 ${c}`)}}else{fishAdd(g,c);got.push(`${g} 물고기 ${c}`)}})}
 if(sd.k[0]==='c'&&CDUN[sd.k]){const t=CST[i];const cnt=t[2]+(rnd()<t[3]?1:0);for(let j=0;j<cnt;j++){const c=newCat(catStarPick(t[0]),wpick(t[1].map((p,r)=>[r,p])),wpick(CDUN[sd.k].sets));got.push(`<span style="color:${CRC[c.rar]}">${catName(c)}</span>`)}
  if(n>=5&&rnd()<.03&&S.lab.lv>=22){const o=newOrb(n>=9?2:n>=7?1:0);got.push(`보주 ${ORBG[o.g]}`)}
  if(first){const f=t[4];for(let j=0;j<f[2];j++){const c=newCat(f[0],f[1],f[3]?null:wpick(CDUN[sd.k].sets));if(f[3]){c.set=CDUN[sd.k].sets[0][0];setTimeout(()=>pickSet(c.id,sd.k),900)}got.push(`첫 클리어 <span style="color:${CRC[c.rar]}">${catName(c)}</span>`)}}}
 if(first&&!(sd.k[0]==='c'&&CDUN[sd.k])){S.coin+=1;got.push('첫 클리어 연구 코인 1')}
 return got}
function pickSet(cid,dk){const c=S.cats.find(x=>x.id===cid);if(!c)return;const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="glass pop" style="width:520px;padding:22px;text-align:center"><b style="font-size:22px">6성 전설 촉매 · 세트를 골라요</b><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px">${Object.keys(CSET).map(s=>`<button class="btn ${s===c.set?'gold':'gray'}" onclick="S.cats.find(x=>x.id==='${cid}').set='${s}';save(true);closeModal();toast('${s} 세트로 정했어요')">${s}<br><small>${CSET[s][0]}세트 · ${CSET[s][1]}</small></button>`).join('')}</div></div>`;$('#game').appendChild(m)}
function subRun(k,n,rep){const sd=SUBD.find(x=>x.k===k);if(!subOpen(sd,n)){lockMsg(sd.k==='attrd'?'연구소장 Lv.18 · 메인 6장 이지를 깨면 열려요':`메인 ${n}장 이지 보스를 잡으면 열려요`);return}
 const lv=sd.k==='attrd'?20+Math.round(n*1.1):SUBLV[n-1];const at=sd.k==='attrd'?[BASE6[(n-1)%6]]:sd.a;const key=sd.k==='attrd'?'attrd':`${k}-${n}`;
 if(rep!==undefined)S.subRep={k,n,left:rep};
 return startCustom({mode:'sub',k,n,title:`${sd.n} · ${sd.k==='attrd'?n+'층':n+'단계'}`,sub:`Lv.${lv} · ${at.join('+')} 적`,back:'resd',backArg:k,waves:wavesStd(lv,at,true),emul:sd.k==='attrd'?.76:SUBK[n-1],
  onWin(){let first;if(sd.k==='attrd'){first=n>S.attrd;if(first)S.attrd=n;labExp(Math.ceil(n/10)*3);return attrdReward(n,first)}first=!S.sub[key];S.sub[key]=Math.min(S.sub[key]||1e9,B.t);labExp(n*3);return subReward(sd,n,first)},
  again(){return subRun(k,n)}},S.auto)}
function attrdReward(f,first){const a=BASE6[(f-1)%6];const n=1+Math.floor(f/25);itAdd('속성석:'+a,n);const got=[`${a} 속성석 ${n}`];if(first&&f%10===0){const l=f%20===0?'어둠':'빛';itAdd('속성석:'+l,1);got.push(`첫 클리어 ${l} 속성석 1`)}if(first){S.gold+=200*f;got.push(`첫 클리어 골드 ${fmt(200*f)}`)}return got}
function sweep(k,n,times){const sd=SUBD.find(x=>x.k===k);if(k==='hour'){lockMsg('모래시계 던전은 소탕할 수 없어요');return}const key=`${k}-${n}`;if(!S.sub[key]){lockMsg('한 번 직접 깨야 소탕할 수 있어요');return}
 if(S.hour<times){lockMsg(`모래시계가 부족해요 (${times}개 필요)`);return}S.hour-=times;let all=[];for(let i=0;i<times;i++)all=all.concat(subReward(sd,n,false));labExp(n*3*times);save(true);
 const sum={};all.forEach(x=>{const m=String(x).match(/^(.*?) ([\d,]+)$/);if(m&&!x.includes('<')){sum[m[1]]=(sum[m[1]]||0)+ +m[2].replace(/,/g,'')}else sum[x]=(sum[x]||0)+1});
 const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};m.innerHTML=`<div class="glass pop" style="width:560px;padding:22px;text-align:center"><b style="font-size:24px;color:#ffe066">소탕 ${times}번 완료!</b><div style="font-size:14px;color:#aab3d6">모래시계 ${times}개 사용 (1개 = 1판)</div><div class="rwlist">${Object.entries(sum).map(([k,v])=>`<span>${k.includes('<')?k+(v>1?' ×'+v:''):k+' '+fmt(v)}</span>`).join('')}</div><button class="btn gold" onclick="closeModal();go('resd','${k}',true)">확인</button></div>`;$('#game').appendChild(m)}
function customEnd(win){B.over=true;stopBattle();const def=B.def;let got=[];if(win){got=def.onWin()||[];S.cnt.clear++}save(true);
 const rep=S.subRep;let next=false;if(win&&def.mode==='sub'&&rep&&rep.k===def.k&&rep.n===def.n&&rep.left!==0){next=true;if(rep.left>0)rep.left--}
 if(!win&&rep)S.subRep=null;
 const m=document.createElement('div');m.className='modal';m.id='endm';m.innerHTML=`<div class="glass pop" style="padding:20px 26px;text-align:center;width:600px">${win?`<div style="color:#ffe14d;font-size:34px;font-weight:900" class="pop">승리!</div><div style="color:#cfd6ff">${def.title} · ${tclock(B.t)}</div><div class="rwlist">${rwChips(got)}</div>`:`<div style="color:#ff8787;font-size:34px;font-weight:900">패배…</div><div style="color:#cfd6ff;margin:8px 0">${def.title} · 파티를 키우거나 상성을 맞춰 보자</div>`}
 <div style="display:flex;gap:10px;justify-content:center;margin-top:14px"><button class="btn gray" onclick="closeModal();S.subRep=null;go('${def.back}',${def.backArg?`'${def.backArg}'`:'undefined'})">나가기</button>${def.again?`<button class="btn gold" onclick="closeModal();B.def.again()">${win&&def.mode!=='sub'?'다음 층':'다시'}</button>`:''}</div><div id="autoc" style="font-size:14px;color:#aab3d6;margin-top:8px">${next?`반복 ${rep.left<0?'(순환)':`남은 ${rep.left}번`}`:''}</div></div>`;$('#game').appendChild(m);
 if(next){let t=2;const it=setInterval(()=>{const a=$('#autoc');if(!a||SCENE!=='battle'){clearInterval(it);return}a.textContent=`${t}초 뒤 다음 판 · 반복 ${rep.left<0?'순환':`남은 ${rep.left}번`}`;if(--t<0){clearInterval(it);closeModal();def.again()}},600/S.speed+300)}}
let SUBSEL='gold';
let stoneIco=(a,s=34)=>`<svg width="${s}" height="${s}" viewBox="0 0 40 40"><path d="M20 3 L35 14 L29 36 L11 36 L5 14Z" fill="${AC[a]||'#63e6be'}" stroke="#fff" stroke-width="2.5"/><path d="M20 3 L20 36 M5 14 L35 14" stroke="#ffffff88" stroke-width="1.5"/></svg>`;
let catIco=(c,s=40)=>`<svg width="${s}" height="${s}" viewBox="0 0 40 40"><path d="M20 2 L36 11 V29 L20 38 L4 29 V11Z" fill="${c}" stroke="#fff" stroke-width="2.5"/><circle cx="20" cy="20" r="7" fill="#fff8"/></svg>`;
function sdIco(sd,s=56){if(sd.ic==='cat')return catIco(sd.c,s);if(sd.ic==='stone')return stoneIco('바람',s);return `<img src="${UI(sd.ic)}" style="width:${s}px;height:${s}px;object-fit:contain">`}
function subPreview(sd,n){const i=n-1;if(sd.k==='gold')return `골드 ${fmt(SUBG[i])}`;if(sd.k==='nest')return `둥지 약 ${SUBN[i]}개${SUBGN[i]?` · 황금 둥지 ${SUBGN[i]*100}%`:''}`;if(sd.k==='hour')return `조각 ${SUBHP[i].join('~')} · 모래시계 약 ${SUBH[i]}`;if(sd.k==='exp')return SUBF[i].map(([g,c,p])=>`${g} ${c}${p?` (${p*100}%)`:''}`).join(' + ')+' 물고기';
 const t=CST[i];return `${t[0].replace(/(\d)성/g,'$1★')} 촉매 ${t[2]}${t[3]<1?`+${Math.round(t[3]*100)}%`:''}개`}
SCENES.resd={html(sel){if(sel)SUBSEL=sel;const lv=S.lab.lv;const sd=SUBD.find(x=>x.k===SUBSEL);
 const tiles=SUBD.map(x=>{const op=lv>=x.lab;return `<button class="sdtile ${x.k===SUBSEL?'on':''} ${op?'':'lk'}" style="--c:${x.c}" onclick="${op?`go('resd','${x.k}',true)`:`lockMsg('연구소장 Lv.${x.lab}에 개방됩니다')`}">${sdIco(x,46)}<div><b>${x.n}</b><span>${op?x.d:'🔒 Lv.'+x.lab+' 개방'}</span></div></button>`}).join('');
 let rows='';if(sd.k==='attrd'){const top=Math.min(100,S.attrd+1);rows=Array.from({length:top},(_,i)=>top-i).map(f=>{const a=BASE6[(f-1)%6];const done=f<=S.attrd;return `<div class="strow ${f%10===0?'mid':''}"><div style="flex:1">${stoneIco(a,26)} <b style="font-size:19px">${f}층</b> <span style="color:#aab3d6;font-size:14px">Lv.${20+Math.round(f*1.1)} · ${a} 적</span><div style="font-size:14px;color:#ffe28a;margin-top:3px">${a} 속성석 ${1+Math.floor(f/25)}${f%10===0&&!done?` · 첫 클리어 ${f%20===0?'어둠':'빛'} 속성석`:''}</div></div>${done?'<span style="color:#ffe14d;font-weight:900">✔</span>':''}<button class="btn ${done?'':'gold'}" onclick="${subOpen(sd,1)?`subRun('attrd',${f})`:`lockMsg('연구소장 Lv.18 · 메인 6장 이지를 깨면 열려요')`}">${done?'다시':'도전'}</button>${done?`<button class="btn green" onclick="repAsk('attrd',${f})">반복</button>`:''}</div>`}).join('')}
 else rows=Array.from({length:10},(_,i)=>i+1).map(n=>{const op=subOpen(sd,n),key=`${sd.k}-${n}`,dn=S.sub[key];return `<div class="strow ${op?'':'lk'}"><div style="flex:1;min-width:0"><div><b style="font-size:19px">${n}단계</b> <span style="color:#aab3d6;font-size:14px">Lv.${SUBLV[n-1]}</span>${dn?` <span style="color:#ffe14d;font-size:14px">✔ ${tclock(dn)}</span>`:''}</div><div style="font-size:14px;color:#ffe28a;margin-top:3px">${subPreview(sd,n)}</div></div>
${op?`<button class="btn ${dn?'':'gold'}" onclick="subRun('${sd.k}',${n})">${dn?'다시':'도전'}</button>${dn?`<button class="btn green" onclick="repAsk('${sd.k}',${n})">반복</button>${sd.k!=='hour'?`<button class="btn gray" onclick="sweepAsk('${sd.k}',${n})">소탕</button>`:''}`:''}`:`<button class="lockbtn" onclick="lockMsg('메인 ${n}장 이지 보스를 잡으면 열려요')">🔒 ${n}장</button>`}</div>`}).join('');
 return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 30% 20%,${sd.c}44,#160d12 60%,#07060c)"></div><div class="labgrid" style="opacity:.5"></div>
<button class="btn gray back" onclick="go('dungeon')">←</button><div class="title out">시련 던전</div><div class="out" style="position:absolute;left:220px;top:28px;font-size:16px;color:#cfd6ff">단계 n = 메인 n장 이지 클리어 · 소탕은 모래시계 1개 = 1판</div>
<div class="sdgrid">${tiles}</div>
<div class="glass" style="position:absolute;left:600px;right:18px;top:80px;bottom:14px;padding:14px 16px;display:flex;flex-direction:column"><div style="display:flex;align-items:center;gap:12px">${sdIco(sd,54)}<div><b class="out" style="font-size:28px">${sd.n}</b><div style="font-size:15px;color:#cfd6ff">${sd.d}</div></div></div>
${S.subRep?`<div style="margin-top:6px;font-size:14px;color:#8ce99a">반복 중: ${SUBD.find(x=>x.k===S.subRep.k).n} ${S.subRep.n}${S.subRep.k==='attrd'?'층':'단계'} · ${S.subRep.left<0?'순환':`남은 ${S.subRep.left}번`} <button class="btn gray" style="padding:2px 10px;font-size:13px" onclick="S.subRep=null;go('resd',undefined,true)">멈춤</button></div>`:''}
<div class="scroll" style="flex:1;min-height:0;margin-top:10px;display:flex;flex-direction:column;gap:8px">${rows}</div></div>`}};
function repAsk(k,n){const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};m.innerHTML=`<div class="glass pop" style="width:420px;padding:22px;text-align:center"><b style="font-size:21px">반복 횟수</b><div style="font-size:14px;color:#aab3d6;margin:4px 0 12px">이기면 자동으로 다음 판 · 지면 멈춰요 · 창을 닫으면 서브 던전은 멈춰요</div><div style="display:flex;gap:8px;justify-content:center">${[[5,'5번'],[10,'10번'],[20,'20번'],[-1,'순환']].map(([v,t])=>`<button class="btn gold" onclick="closeModal();subRun('${k}',${n},${v<0?-1:v-1})">${t}</button>`).join('')}</div></div>`;$('#game').appendChild(m)}
function sweepAsk(k,n){const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};m.innerHTML=`<div class="glass pop" style="width:440px;padding:22px;text-align:center"><b style="font-size:21px">소탕</b><div style="font-size:14px;color:#aab3d6;margin:4px 0 12px">전투 없이 바로 보상 · 모래시계 1개 = 1판 (보유 ${S.hour})</div><div style="display:flex;gap:8px;justify-content:center">${[1,5,10,30].map(v=>`<button class="btn ${S.hour>=v?'gold':'gray'}" onclick="closeModal();sweep('${k}',${n},${v})">${v}번</button>`).join('')}</div></div>`;$('#game').appendChild(m)}

// ---------- 속성 탑 · 끝없는 탑 ----------
const ATTR8=['불','물','풀','바람','바위','전기','빛','어둠'];let ATSEL='불';
const towerLv=f=>30+Math.round(f*2.4);
function towerRw(a,f){const o={gold:800+f*300};if(f%5===0)o.coin=2;const t=[];if(f%10===0)t.push(LD2.includes(a)?[`${a} 속성석`,1]:[`${a} 속성석`,3]);if(f===30)o.gnest=1;return {o,t,egg:f===50}}
function towerRwTxt(a,f){const r=towerRw(a,f);return [`골드 ${fmt(r.o.gold)}`,...(r.o.coin?[`코인 ${r.o.coin}`]:[]),...r.t.map(([n,v])=>`${n} ${v}`),...(r.o.gnest?['황금 둥지 1']:[]),...(r.egg?[`${a} 전설알 확정`]:[])].join(' · ')}
function towerRun(a){if(S.lab.lv<25){lockMsg('속성 탑은 연구소장 Lv.25에 열려요');return}const f=(S.towers[a]||0)+1;if(f>50){lockMsg('이미 50층을 정복했어요!');return}const lv=towerLv(f);
 const foes=LD2.includes(a)?(f>25?[a==='빛'?'어둠':'빛',...BASE6]:BASE6):BASE6;const w=wavesStd(lv,foes,f%10===0);
 return startCustom({mode:'tower',k:a,attr:a,title:`${a} 속성 탑 · ${f}층`,sub:`Lv.${lv}`,back:'atower',backArg:a,waves:w,emul:.68,bg:'linear-gradient(180deg,#7fc8ff,#e8f6ff 52%,#c9d6e8 54%,#8aa0bf)',
  onWin(){const r=towerRw(a,f);S.towers[a]=f;const got=[...giveRw(r.o)];r.t.forEach(([n,v])=>{itAdd('속성석:'+a,v);got.push(`${n} ${v}`)});if(r.egg){got.push(giftEgg(STAR_GROUP.전설,[a],{}))}labExp(30+f*3);return got},again(){return towerRun(a)}},false)}
SCENES.atower={html(sel){if(sel)ATSEL=sel;const a=ATSEL,f=(S.towers[a]||0);
 return `<img src="img/dg_attr.webp" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.55) saturate(1.1)"><div style="position:absolute;inset:0;background:linear-gradient(90deg,#0b1230ee 0,#0b123099 45%,transparent)"></div>
<button class="btn gray back" onclick="go('dungeon')">←</button><div class="title out">속성 탑</div><div class="out" style="position:absolute;left:200px;top:28px;font-size:16px;color:#cfd6ff">탑과 같은 속성의 드래곤만 입장 · 층마다 처음 깰 때만 보상</div>
<div style="position:absolute;left:24px;top:82px;display:flex;gap:8px">${ATTR8.map(x=>`<button class="atb ${x===a?'on':''}" style="--c:${AC[x]}" onclick="go('atower','${x}',true)">${ai(x,30)}<b>${x}</b><span>${S.towers[x]||0}/50</span></button>`).join('')}</div>
<div class="glass" style="position:absolute;left:24px;top:170px;width:560px;bottom:20px;padding:16px 18px;display:flex;flex-direction:column">
<div style="display:flex;align-items:center;gap:12px">${ai(a,46)}<div><b class="out" style="font-size:30px">${a} 속성 탑</b><div style="color:#cfd6ff">정복 ${f} / 50층</div></div></div>
<div class="tladder scroll">${Array.from({length:Math.min(50,f+6)},(_,i)=>Math.min(50,f+6)-i).filter(x=>x>=Math.max(1,f-3)).map(x=>`<div class="tfl ${x===f+1?'next':x<=f?'done':''} ${x%10===0?'ms':''}"><b>${x}층</b><span>Lv.${towerLv(x)}</span><em>${towerRwTxt(a,x)}</em>${x<=f?'<i>✔</i>':''}</div>`).join('')}</div>
${f<50?`<button class="btn gold" style="font-size:24px;padding:14px;margin-top:10px" onclick="towerRun('${a}')">⚔ ${f+1}층 도전</button>`:'<div style="text-align:center;font-size:22px;color:#ffe066;margin-top:10px">👑 정복 완료!</div>'}</div>`}};
const etLv=f=>10+Math.round(f*1.4);
function etRw(f){const o={gold:300+f*150};if(f%5===0){o.coin=1;o.hour=3}const x=[];if(f%10===0){o.ori=10;x.push(`보주 ${ORBG[f<=30?0:f<=60?1:f<=90?2:3]}`)}if(f===100)x.push('빛·어둠 신화알 (고르기)');return {o,x}}
function etowerRun(){if(S.lab.lv<30){lockMsg('끝없는 탑은 연구소장 Lv.30에 열려요');return}initContent();const f=S.etw.wf+1;const lv=etLv(f);const st=lvStars(lv);const w=[Array.from({length:f%10===0?3:4},()=>({sid:enemyPick(st,null),lv}))];if(f%10===0){const b=DR.filter(d=>d.t===st[st.length-1][0]).sort((x,y)=>spPow(y)-spPow(x))[f/10%5];w[0].unshift({sid:b.id,lv:lv+3,boss:'elite'})}
 return startCustom({mode:'etower',k:'et',title:`끝없는 탑 · ${f}층`,sub:`Lv.${lv} · 이번 주 기록 ${S.etw.wf}층`,back:'etower',waves:w,emul:etK(f),bg:'linear-gradient(180deg,#b9a3ff,#e8e0ff 52%,#a99ac9 54%,#5f4f8a)',
  onWin(){S.etw.wf=f;const got=[`이번 주 ${f}층 돌파`];if(f>S.etw.max){S.etw.max=f;labExp(100);const r=etRw(f);got.push(...giveRw(r.o));if(f%10===0){const o=newOrb(f<=30?0:f<=60?1:f<=90?2:3);got.push(`보주 ${ORBG[o.g]} (${orbTxt(o)})`)}if(f===100)setTimeout(()=>ldMythPick(),900)}else got.push('(이미 받은 층이라 보상은 없어요)');pushProfile();return got},again(){return etowerRun()}},false)}
function ldMythPick(){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="glass pop" style="width:460px;padding:24px;text-align:center"><b style="font-size:24px;color:#ffe066">끝없는 탑 100층 정복!</b><div style="margin:8px 0 14px;color:#cfd6ff">신화알 속성을 골라요</div><div style="display:flex;gap:12px;justify-content:center">${LD2.map(a=>`<button class="btn gold" onclick="closeModal();toast(giftEgg(STAR_GROUP.신화,['${a}'],{})+' 받았어요');save(true)">${ai(a,26)} ${a} 신화알</button>`).join('')}</div></div>`;$('#game').appendChild(m)}
let ETRANK=null;
SCENES.etower={html(){initContent();const f=S.etw.wf;const nextDays=(()=>{const now=Date.now()+9*3600000-4*86400000;const left=7*86400000-now%(7*86400000);return Math.ceil(left/3600000)})();
 return `<img src="img/dg_tower.webp" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.55)"><div style="position:absolute;inset:0;background:linear-gradient(90deg,#0b1230ee,#0b123088 55%,transparent)"></div>
<button class="btn gray back" onclick="go('dungeon')">←</button><div class="title out">끝없는 탑</div><div class="out" style="position:absolute;left:220px;top:28px;font-size:16px;color:#cfd6ff">매주 월요일 1층부터 · 보상은 처음 오른 층만 · 주간 순위</div>
<div class="glass" style="position:absolute;left:24px;top:82px;width:540px;bottom:20px;padding:16px 18px;display:flex;flex-direction:column">
<div style="display:flex;gap:10px"><div class="etbox"><span>이번 주</span><b>${f}층</b></div><div class="etbox"><span>최고 기록</span><b>${S.etw.max}층</b></div><div class="etbox"><span>초기화까지</span><b>${Math.floor(nextDays/24)}일 ${nextDays%24}시간</b></div></div>
<div class="tladder scroll" style="margin-top:10px">${Array.from({length:8},(_,i)=>f+8-i).filter(x=>x>=1).map(x=>{const r=etRw(x);const paid=x<=S.etw.max;return `<div class="tfl ${x===f+1?'next':x<=f?'done':''} ${x%10===0?'ms':''}"><b>${x}층</b><span>Lv.${etLv(x)}</span><em>${paid?'<span style="color:#868e96">보상 받음</span>':[`골드 ${fmt(r.o.gold)}`,...(r.o.coin?['코인 1 · 모래시계 3']:[]),...(r.o.ori?['오리하르콘 10']:[]),...r.x].join(' · ')}</em>${x<=f?'<i>✔</i>':''}</div>`}).join('')}</div>
<button class="btn gold" style="font-size:24px;padding:14px;margin-top:10px" onclick="etowerRun()">⚔ ${f+1}층 도전</button></div>
<div class="glass" style="position:absolute;left:584px;top:82px;width:330px;bottom:20px;padding:14px 16px;display:flex;flex-direction:column"><b style="font-size:21px">🏆 이번 주 순위</b><div id="etrank" class="scroll" style="flex:1;margin-top:8px;display:flex;flex-direction:column;gap:6px"><div style="color:#aab3d6">불러오는 중…</div></div></div>`},
 async after(){const el=$('#etrank');if(!el)return;let rows=[];try{if(DB){const snap=await DB.collection('profiles').get();const docs=[];snap.forEach?snap.forEach(d=>docs.push({id:d.id,...d.data()})):(snap.docs||[]).forEach(d=>docs.push({id:d.id,...d.data()}));const names=USER?await USER.profiles(docs.map(d=>d.id)):{};
  rows=docs.filter(d=>d.etwk===WEEK()&&d.etw>0).map(d=>({n:(names[d.id]&&names[d.id].name)||'연구원',f:d.etw,me:d.id===MYID}))}}catch(e){}
  if(!rows.some(r=>r.me)&&S.etw.wf)rows.push({n:'나',f:S.etw.wf,me:true});rows.sort((a,b)=>b.f-a.f);const e2=$('#etrank');if(e2)e2.innerHTML=rows.length?rows.map((r,i)=>`<div class="rkrow ${r.me?'me':''}"><b>${i+1}</b><span>${esc(r.n)}</span><em>${r.f}층</em></div>`).join(''):'<div style="color:#aab3d6">아직 이번 주 기록이 없어요</div>'}};
DGN[0].d='1~15장 · 이지~헬 · 스테이지를 깨고 드래곤을 포획해요';DGN[2].go="go('etower')";DGN[3].go="go('atower')";DGN[3].d='8속성 × 50층 · 탑과 같은 속성 드래곤만 입장';

// ---------- 촉매 탭 · 보주 ----------
let CATSL=1;
function catChip(c,sm){return `<div class="cchip" style="--r:${CRC[c.rar]}">${catIco(CRC[c.rar],sm?28:34)}<div><b>${c.star}★ ${c.set} <span style="color:#ffe066">+${c.lv}</span></b><span>${CNAME[c.main]} ${cMainVal(c)}${c.main.endsWith('%')?'%':''}</span></div></div>`}
function catDesc(c){return `<div class="cdesc" style="--r:${CRC[c.rar]}"><div style="display:flex;align-items:center;gap:8px">${catIco(CRC[c.rar],42)}<div><b style="font-size:18px">${catName(c)} <span style="color:#ffe066">+${c.lv}</span></b><div style="font-size:13px;color:#aab3d6">${CSET[c.set][0]}세트 · ${CSET[c.set][1]}</div></div></div><div style="margin-top:6px;font-size:17px;color:#ffe28a">${CNAME[c.main]} +${cMainVal(c)}${c.main.endsWith('%')?'%':''}</div>${c.subs.map(([k,v])=>`<div style="font-size:15px;color:#e7ebff">· ${CNAME[k]} +${v}${k.endsWith('%')?'%':''}</div>`).join('')}</div>`}
function catTab(d){const open=S.lab.lv>=15;const on=S.cats.filter(c=>c.on===d.uid);const cx=150,cy=150,R1=98;const orb=S.orbs.find(o=>o.on===d.uid);const b=catBonus(d);
 const slot=i=>{const a=-90+(i-1)*60,rad=a*Math.PI/180,x=cx+Math.cos(rad)*R1,y=cy+Math.sin(rad)*R1;const c=on.find(c=>c.slot===i);const sel=CATSL===i;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})" onclick="CATSL=${i};go('detail','${d.uid}',true)" style="cursor:pointer"><path d="M0,-44 L38,-22 L38,22 L0,44 L-38,22 L-38,-22Z" fill="${c?CRC[c.rar]+'55':'#2e1d10'}" stroke="${sel?'#ffe066':'#d9a441'}" stroke-width="${sel?5:3}"/>${c?`<text y="-6" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">${c.set}</text><text y="14" text-anchor="middle" font-size="14" fill="#ffe066">${c.star}★ +${c.lv}</text>`:`<text y="6" text-anchor="middle" font-size="20" fill="#f1d79a">${i}</text>`}</g>`};
 const inv=S.cats.filter(c=>c.slot===CATSL&&c.on!==d.uid).sort((a,b)=>b.star-a.star||b.rar-a.rar||b.lv-a.lv);const cur=on.find(c=>c.slot===CATSL);
 const setTxt=Object.entries(b.sets).map(([s,k])=>`<span class="setchip">${s}${k>1?' ×'+k:''} · ${CSET[s][1]}</span>`).join('')||'<span style="color:#aab3d6">세트 효과 없음 (같은 세트 2개/4개)</span>';
 if(!open)return `<div style="padding:30px;text-align:center;color:#cfd6ff;font-size:18px">🔒 촉매는 연구소장 Lv.15에 열려요<br><small>촉매 던전 · 메인 4장 이후 드롭 · 상점 · 뽑기에서 얻어요</small></div>`;
 return `<div style="display:flex;gap:14px"><div style="width:300px;flex:none"><svg viewBox="0 0 300 300" width="300" height="300"><circle cx="${cx}" cy="${cy}" r="146" fill="#1a120b" stroke="#8a6a3a" stroke-width="4"/>${[1,2,3,4,5,6].map(slot).join('')}<g onclick="orbOpen('${d.uid}')" style="cursor:pointer"><circle cx="${cx}" cy="${cy}" r="38" fill="${orb?['#adb5bd','#4dabf7','#b983ff','#ffb020'][orb.g]:'#2a1d0f'}" stroke="#d9a441" stroke-width="4"/><text x="${cx}" y="${cy+6}" text-anchor="middle" font-size="16" fill="#fff">${S.lab.lv<22?'🔒 보주':orb?ORBG[orb.g]:'보주 +'}</text></g></svg></div>
<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px"><div class="cbox"><b style="color:#ffe28a">세트 효과</b><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">${setTxt}</div></div>
<div class="cbox" style="font-size:14px;line-height:1.6">치명 ${10+b.x.CR}% · 치명피해 ${50+b.x.CD}% · 적중 +${b.x.HIT} · 저항 +${b.x.RES}${orb?`<br><span style="color:#d0bfff">보주: ${orbTxt(orb)}</span>`:''}</div>
<div class="cbox"><b style="color:#ffe28a">${CATSL}번 칸</b> <span style="font-size:13px;color:#aab3d6">${CSLOT[CATSL].map(k=>CNAME[k]).join(' / ')}</span>${cur?catDesc(cur)+`<div style="display:flex;gap:6px;margin-top:6px"><button class="btn gold" onclick="catEnhOpen('${cur.id}')">강화</button><button class="btn gray" onclick="catOff('${cur.id}')">빼기</button></div>`:'<div style="color:#aab3d6;margin-top:4px">비어 있어요 · 아래에서 골라 끼워요</div>'}</div></div></div>
<div style="margin-top:10px;font-weight:900">가진 ${CATSL}번 촉매 ${inv.length}개</div><div class="clist">${inv.map(c=>`<div class="citem">${catChip(c,1)}<div style="font-size:12px;color:#aab3d6">${c.subs.map(([k,v])=>CNAME[k]+'+'+v).join(' ')}${c.on?' · 다른 드래곤 장착':''}</div><button class="btn green" onclick="catOn('${c.id}','${d.uid}')">끼우기</button></div>`).join('')||'<div style="color:#aab3d6">이 칸에 맞는 촉매가 없어요</div>'}</div>`}
function catOn(cid,uid){const c=S.cats.find(x=>x.id===cid);S.cats.filter(x=>x.on===uid&&x.slot===c.slot).forEach(x=>x.on=null);c.on=uid;save(true);go('detail',uid,true)}
function catOff(cid){const c=S.cats.find(x=>x.id===cid);const uid=c.on;c.on=null;save(true);go('detail',uid,true)}
function catEnhOpen(cid){const c=S.cats.find(x=>x.id===cid);if(!c)return;const L=c.lv;const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 const max=L>=15,lock15=L>=12&&S.lab.lv<35;const cost=catGold(c,L),ori=L>=12?CORI[L-12]:0;
 m.innerHTML=`<div class="glass pop" style="width:460px;padding:22px">${catDesc(c)}<div style="margin:12px 0;font-size:17px">${max?'최대 강화예요':lock15?'+13 이상은 연구소장 Lv.35 (촉매 15강)':`+${L} → +${L+1} · 성공 <b style="color:#8ce99a">${CRATE[L]}%</b><br>골드 ${fmt(cost)} (보유 ${fmt(S.gold)})${ori?` · 오리하르콘 조각 ${ori} (보유 ${IT('오리하르콘 조각')})`:''}<br><small style="color:#aab3d6">실패해도 촉매는 그대로 · 3·6·9·12·15강마다 부가 능력치</small>`}</div>
 <div style="display:flex;gap:8px"><button class="btn gray" style="flex:1" onclick="closeModal()">닫기</button>${max||lock15?'':`<button class="btn gold" style="flex:2" onclick="catEnh('${cid}')">강화!</button>`}<button class="btn red" onclick="closeModal();catSellAsk('${cid}')">팔기</button></div></div>`;$('#game').appendChild(m)}
function catEnh(cid){const c=S.cats.find(x=>x.id===cid);const L=c.lv;const cost=catGold(c,L),ori=L>=12?CORI[L-12]:0;if(S.gold<cost){lockMsg('골드가 부족해요');return}if(IT('오리하르콘 조각')<ori){lockMsg('오리하르콘 조각이 부족해요');return}
 S.gold-=cost;if(ori)itAdd('오리하르콘 조각',-ori);closeModal();if(rnd()*100<CRATE[L]){c.lv++;let ex='';if(c.lv%3===0){if(c.subs.length<4){const s=rollSub(c,c.subs.map(x=>x[0]));c.subs.push(s);ex=` · 새 부가 ${CNAME[s[0]]} +${s[1]}`}else{const s=pick(c.subs);const r=CSUB[ckey(s[0])];const add=Math.max(1,Math.round((r[0]+rnd()*(r[1]-r[0]))*CSF[c.star-1]));s[1]+=add;ex=` · ${CNAME[s[0]]} +${add}`}}toast(`강화 성공! +${c.lv}${ex}`)}else toast(`강화 실패… (+${L} 그대로)`);save(true);if(SCENE==='detail'&&c.on)go('detail',c.on,true);else if(SCENE==='bag')go('bag',undefined,true);catEnhOpen(cid)}
function catSellAsk(cid){const c=S.cats.find(x=>x.id===cid);confirmBox(`${catName(c)} +${c.lv}<br>골드 ${fmt(catSell(c))}에 팔까요?`,()=>{const uid=c.on;S.cats=S.cats.filter(x=>x.id!==cid);S.gold+=catSell(c);save(true);toast('팔았어요');if(SCENE==='detail'&&uid)go('detail',uid,true);else go(SCENE,undefined,true)})}
function orbOpen(uid){if(S.lab.lv<22){lockMsg('보주는 연구소장 Lv.22에 열려요');return}const cur=S.orbs.find(o=>o.on===uid);const L=S.orbs.filter(o=>o.on!==uid).sort((a,b)=>b.g-a.g);const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:560px;padding:22px"><div style="display:flex;align-items:center"><b style="font-size:22px">보주</b><button class="btn gray" style="margin-left:auto" onclick="closeModal()">닫기</button></div><div style="font-size:14px;color:#aab3d6">특수 효과 1 + 능력치 1 · 끝없는 탑 10층마다 · 촉매 던전 5단계↑에서 얻어요</div>
 ${cur?`<div class="cbox" style="margin-top:10px"><b style="color:${['#adb5bd','#4dabf7','#b983ff','#ffb020'][cur.g]}">${ORBG[cur.g]} 보주 (장착 중)</b><div>${orbTxt(cur)}</div><button class="btn gray" style="margin-top:6px" onclick="S.orbs.find(o=>o.id==='${cur.id}').on=null;save(true);closeModal();go('detail','${uid}',true)">빼기</button></div>`:''}
 <div class="scroll" style="max-height:360px;margin-top:10px;display:flex;flex-direction:column;gap:6px">${L.map(o=>`<div class="citem"><b style="color:${['#adb5bd','#4dabf7','#b983ff','#ffb020'][o.g]};width:60px">${ORBG[o.g]}</b><span style="flex:1">${orbTxt(o)}${o.on?' · 다른 드래곤':''}</span><button class="btn green" onclick="S.orbs.filter(x=>x.on==='${uid}').forEach(x=>x.on=null);S.orbs.find(x=>x.id==='${o.id}').on='${uid}';save(true);closeModal();go('detail','${uid}',true)">끼우기</button></div>`).join('')||'<div style="color:#aab3d6">가진 보주가 없어요</div>'}</div></div>`;$('#game').appendChild(m)}

// ---------- 각성 ----------
const AWMAX=t=>{const n=SNUM(t);return n<=3?0:n===4?3:5};
const AWCOST={'4성 영웅':[300000,20],'4성 영웅+':[400000,25],'5성 전설':[600000,30],'5성 전설+':[800000,35],'6성 신화':[1200000,40],'6성 신화+':[1600000,50],'7성 태초':[3000000,80]};
const AWSAME={F:[30,40],E:[30,40],D:[30,40],C:[30,40],B:[25,35],A:[20,30],S:[12,20],'S+':[8,15]};
const AWRR={A:{C:5,B:20,A:40,S:25,'S+':8,SS:2},S:{B:8,A:25,S:35,'S+':22,SS:8,'SS+':2},'S+':{B:3,A:12,S:30,'S+':30,SS:17,'SS+':6,SSS:2},SS:{A:8,S:24,'S+':30,SS:22,'SS+':10,SSS:5}};
const REAGC={1:[3,8,15],2:[3,8,15],3:[3,8,15],4:[5,12,25],5:[8,20,40],6:[10,25,50],7:[15,38,75]};
let AWP=[];
function awakenOpen(uid){const d=byUid(uid);const sp=byId[d.sid];const max=AWMAX(sp.t),aw=d.aw||0;const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 const c=AWCOST[sp.t]||[0,0];const ok=S.lab.lv>=35&&d.lv>=100&&aw<max;const gi=G.indexOf(d.g),ci=G.indexOf(d.comp);const same=AWSAME[d.g];const ember=Math.min(3,IT('돌파의 불씨'));const rc=AWP.length?REAGC[SNUM(sp.t)][AWP.length-1]*2:0;
 const prom=d.g==='SS'?'최대 등급 (SS)':ci>gi?`종합 자질 ${d.comp} > 성장 ${d.g} → <b style="color:#8ce99a">확정 승급</b>`:ci===gi&&same?`같은 등급 · 승급 확률 <b style="color:#ffe066">${same[0]+ember*10}%</b>${ember?` (불씨 ${ember}개 +${ember*10}%p)`:''}`:'종합 자질이 낮아 승급 없음';
 m.innerHTML=`<div class="glass pop" style="width:620px;padding:22px"><div style="display:flex;align-items:center"><b style="font-size:24px">✨ 각성 · ${esc(sp.n)}</b><button class="btn gray" style="margin-left:auto" onclick="closeModal()">닫기</button></div>
 <div style="font-size:15px;color:#cfd6ff;line-height:1.7;margin-top:8px">각성 ${aw} / ${max} · Lv.100 → Lv.1로 돌아가요<br>· 성장 +2% (누적) · 직전 Lv.100 능력치의 3% 영구 보너스 · 성격 유지<br>· Lv.1 능력치는 새 성장 등급 확률표로 다시 뽑아요 (안정 시약으로 지킬 수 있어요)</div>
 <div class="cbox" style="margin-top:10px">승급: ${prom}</div>
 <div class="cbox" style="margin-top:8px"><b>각성용 안정 시약</b> <span style="font-size:13px;color:#aab3d6">고른 능력치는 지금 등급 아래로 안 떨어져요 · 최대 3개</span><div style="display:flex;gap:6px;margin-top:6px">${ST.map((n,i)=>`<button class="chip ${AWP.includes(i)?'on':''}" style="color:${AWP.includes(i)?'#111':STC[n]}" onclick="AWP=AWP.includes(${i})?AWP.filter(x=>x!==${i}):AWP.length<3?[...AWP,${i}]:AWP;closeModal();awakenOpen('${uid}')">${n} ${statGrade(d.r[i])}</button>`).join('')}</div><div style="font-size:14px;margin-top:4px">안정 시약 ${rc}개 필요 (보유 ${IT('안정 시약')})</div></div>
 <div style="margin-top:12px;font-size:17px">비용: 골드 <b>${fmt(c[0])}</b> (보유 ${fmt(S.gold)}) · 각성의 정수 <b>${c[1]}</b> (보유 ${IT('각성의 정수')})</div>
 <button class="btn gold" style="width:100%;margin-top:12px;font-size:22px" ${ok?'':'disabled'} onclick="doAwaken('${uid}')">${S.lab.lv<35?'연구소장 Lv.35에 열려요':max===0?'1~3성은 각성할 수 없어요':aw>=max?'최대 각성':d.lv<100?'Lv.100이 되어야 해요':'각성하기'}</button></div>`;$('#game').appendChild(m)}
function doAwaken(uid){const d=byUid(uid);const sp=byId[d.sid];const c=AWCOST[sp.t];const rc=AWP.length?REAGC[SNUM(sp.t)][AWP.length-1]*2:0;
 if(S.gold<c[0]||IT('각성의 정수')<c[1]||IT('안정 시약')<rc){lockMsg('재료가 부족해요');return}S.gold-=c[0];itAdd('각성의 정수',-c[1]);if(rc)itAdd('안정 시약',-rc);
 const st100=_stats0(d,d.lv);d.awb=(d.awb||[0,0,0,0,0,0]).map((v,i)=>v+st100[i]*.03);d.aw=(d.aw||0)+1;
 const gi=G.indexOf(d.g),ci=G.indexOf(d.comp);let msg='';const ember=Math.min(3,IT('돌파의 불씨'));
 if(d.g!=='SS'){if(ci>gi){d.g=G[Math.min(8,gi+1)];msg=`성장 등급 승급! → ${d.g}`}else if(ci===gi&&AWSAME[d.g]){const p=AWSAME[d.g][0]+ember*10;if(ember)itAdd('돌파의 불씨',-ember);if(rnd()*100<p){d.g=G[gi+1];msg=`승급 성공! → ${d.g}`}else{itAdd('돌파의 불씨',1);msg='승급 실패… 돌파의 불씨 1개를 얻었어요'}}}
 const tab=AWRR[d.g];const old=d.r.slice();d.r=d.r.map((r,i)=>{let ni;if(tab){const gk=wpick(Object.entries(tab));ni=G.indexOf(gk)}else ni=Math.max(0,Math.min(10,G.indexOf(statGrade(r))+Math.round(rnd()*2-1)));const b=PER_BAND[ni];let nr=b[0]+rnd()*(b[1]-b[0]);if(AWP.includes(i)&&nr<old[i])nr=old[i];return Math.min(1.3,nr)});
 d.comp=compGrade(sp,d.r);labExp(1000);d.lv=1;d.exp=0;d.acc=null;d.accLv=-1;ensureAcc(d);AWP=[];save(true);closeModal();toast(`각성 ${d.aw}단계 완료! ${msg}`);go('detail',uid,true)}
function essGive(d){const t=byId[d.sid].t;const e={'4성 영웅':1,'4성 영웅+':2,'5성 전설':4,'5성 전설+':6,'6성 신화':10,'6성 신화+':15}[t]||0;if(e)itAdd('각성의 정수',e);if(SNUM(t)===6){itAdd('비늘 조각',1);if(IT('비늘 조각')>=10){itAdd('비늘 조각',-10);itAdd('태고의 비늘',1)}}S.cats.filter(c=>c.on===d.uid).forEach(c=>c.on=null);S.orbs.filter(o=>o.on===d.uid).forEach(o=>o.on=null);return e}
const relGold=t=>({'1성 일반':50,'2성 고급':120,'3성 희귀':300,'4성 영웅':1000,'4성 영웅+':1500,'5성 전설':4000,'5성 전설+':6000,'6성 신화':15000,'6성 신화+':25000,'7성 태초':50000})[t]||4000;

// ---------- 믹스 확장 (5~6성 · 태고의 비늘 · 안정 시약 · 속성석) ----------
const MIX56={'5x5':[50,20,25,5,0],'5x5+':[40,25,27.5,7.5,0],'5+x5+':[30,30,30,10,0],'5x6':[20,30,40,10,.05],'5+x6':[15,25,45,15,.05],'5x6+':[14,25,45,16,.05],'5+x6+':[10,20,50,20,.1],'6x6':[0,20,55,25,1],'6x6+':[0,13,55,32,2.5],'6+x6+':[0,7,53,40,5]};
const S56={'5성 전설':'5','5성 전설+':'5+','6성 신화':'6','6성 신화+':'6+'};const STAR56=['5성 전설','5성 전설+','6성 신화','6성 신화+','7성 태초'];
let MIXOPT={reag:[],stone:null,sn:0,scale:false};
window.mixInfo=function(){const A=byUid(MIXP.a),Bd=byUid(MIXP.b);if(!A||!Bd)return null;const ta=byId[A.sid].t,tb=byId[Bd.sid].t;
 if(A.uid===Bd.uid)return {err:'서로 다른 두 마리를 골라 주세요'};const lo=(ta in SCODE)&&(tb in SCODE),hi=(ta in S56)&&(tb in S56);
 if(!lo&&!hi)return {err:'1~4성끼리, 5~6성끼리만 섞을 수 있어요<br>7성 태초는 믹스 결과로만 나와요'};
 if(mixLeft(A)<=0)return {err:`${esc(byId[A.sid].n)}${josa(byId[A.sid].n)} 첫 부모 횟수를 다 썼어요<br>${mixNext(A)}<br>두 번째 부모로는 계속 쓸 수 있어요`};
 const ra=STARS.indexOf(ta),rb=STARS.indexOf(tb);const [l,h]=ra<=rb?[ta,tb]:[tb,ta];let row,key,stars,p7=0;
 if(lo){key=SCODE[l]+'x'+SCODE[h];row=MIX[key].slice();stars=MIXSTAR}else{key=S56[l]+'x'+S56[h];const r=MIX56[key];p7=r[4];row=r.slice(0,4);if((FREE7||MIXOPT.scale)&&p7){if(key.includes('5'))row[0]=Math.max(0,row[0]-p7);else row[3]-=p7;row.push(p7)}else row.push(0);stars=STAR56}
 const hs=STARS[Math.max(ra,rb)];const nest=lo?NEST[hs]:SNUM(hs)===5?5:8;const aa=byId[A.sid].a,ab=byId[Bd.sid].a;
 let attr={};const LD=x=>x==='빛'||x==='어둠';
 if(LD(aa)){const ld=LD(ab)?3:1;if(LD(ab)&&aa!==ab){attr[aa]=ld*.7;attr[ab]=ld*.3}else attr[aa]=ld;if(LD(ab))BASE6.forEach(x=>attr[x]=(100-ld)/6);else{attr[ab]=(100-ld)*.5;BASE6.filter(x=>x!==ab).forEach(x=>attr[x]=(100-ld)*.1)}}
 else{attr[aa]=50;BASE6.filter(x=>x!==aa).forEach(x=>attr[x]=10)}
 const so=MIXOPT.stone,sn=Math.min(MIXOPT.sn,IT('속성석:'+so));if(so&&sn>0&&attr[so]>0){const add=LD(so)?.2*sn:3*sn;const others=BASE6.filter(x=>x!==so&&attr[x]>0);const tot=others.reduce((a,x)=>a+attr[x],0);const take=Math.min(add,tot);others.forEach(x=>attr[x]-=take*attr[x]/tot);attr[so]+=take}
 const reagCost=MIXOPT.reag.length?REAGC[SNUM(hs)][MIXOPT.reag.length-1]:0;
 return {row,key,nest,attr,stars,hi,p7,reagCost,sn:so&&attr[so]>0?sn:0}};
function mixCanPay(info){if(info.reagCost>IT('안정 시약')){lockMsg(`안정 시약이 부족해요 (${info.reagCost}개)`);return false}if(!FREE7&&MIXOPT.scale&&info.p7&&IT('태고의 비늘')<1){lockMsg('태고의 비늘이 없어요');return false}return true}
function mixPay(info){if(info.reagCost)itAdd('안정 시약',-info.reagCost);if(info.sn)itAdd('속성석:'+MIXOPT.stone,-info.sn);if(!FREE7&&MIXOPT.scale&&info.p7)itAdd('태고의 비늘',-1)}
function mixOptOpen(){const info=mixInfo();const stones=Object.keys(S.items).filter(k=>k.startsWith('속성석:')&&S.items[k]>0).map(k=>k.slice(4));const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:620px;padding:22px"><div style="display:flex;align-items:center"><b style="font-size:22px">믹스 재료</b><button class="btn gray" style="margin-left:auto" onclick="closeModal();go('mix',undefined,true)">완료</button></div>
 <div class="cbox" style="margin-top:10px"><b>🧪 안정 시약</b> <span style="font-size:13px;color:#aab3d6">고른 능력치 바닥 +2단계 · 최대 3개 · 보유 ${IT('안정 시약')}</span><div style="display:flex;gap:6px;margin-top:6px">${ST.map((n,i)=>`<button class="chip ${MIXOPT.reag.includes(i)?'on':''}" style="color:${MIXOPT.reag.includes(i)?'#111':STC[n]}" onclick="MIXOPT.reag=MIXOPT.reag.includes(${i})?MIXOPT.reag.filter(x=>x!==${i}):MIXOPT.reag.length<3?[...MIXOPT.reag,${i}]:MIXOPT.reag;closeModal();mixOptOpen()">${n}</button>`).join('')}</div><div style="font-size:14px;margin-top:4px">필요 ${info&&!info.err?info.reagCost:'-'}개</div></div>
 <div class="cbox" style="margin-top:8px"><b>💎 속성석</b> <span style="font-size:13px;color:#aab3d6">기본 속성석 1개당 그 속성 +3%p · 빛·어둠 속성석 +0.2%p (빛·어둠이 나올 수 있을 때만) · 최대 5개</span><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button class="chip ${!MIXOPT.stone?'on':''}" onclick="MIXOPT.stone=null;MIXOPT.sn=0;closeModal();mixOptOpen()">안 넣기</button>${stones.map(a=>`<button class="chip ${MIXOPT.stone===a?'on':''}" onclick="MIXOPT.stone='${a}';MIXOPT.sn=Math.min(5,Math.max(1,MIXOPT.sn),IT('속성석:${a}'));closeModal();mixOptOpen()">${stoneIco(a,18)} ${a} ×${IT('속성석:'+a)}</button>`).join('')||'<span style="color:#aab3d6">가진 속성석이 없어요 (속성 던전·상점)</span>'}</div>
 ${MIXOPT.stone?`<div style="display:flex;gap:6px;align-items:center;margin-top:6px">개수 ${[1,2,3,4,5].map(n=>`<button class="chip ${MIXOPT.sn===n?'on':''}" ${n>IT('속성석:'+MIXOPT.stone)?'disabled':''} onclick="MIXOPT.sn=${n};closeModal();mixOptOpen()">${n}</button>`).join('')}</div>`:''}</div>
 ${FREE7&&info&&info.hi&&info.p7?'<div class="cbox" style="margin-top:8px;color:#7df5d6;font-weight:900">🐉 이벤트: 지금은 태고의 비늘 없이도 7성 태초 확률이 적용돼요!</div>':''}<div class="cbox" style="margin-top:8px;${FREE7?'display:none;':''}${info&&info.hi&&info.p7?'':'opacity:.5'}"><b>🐉 태고의 비늘</b> <span style="font-size:13px;color:#aab3d6">5~6성 조합에 넣으면 7성 태초 확률이 생겨요 · 보유 ${IT('태고의 비늘')}</span><div style="margin-top:6px"><button class="chip ${MIXOPT.scale?'on':''}" ${info&&info.hi&&info.p7?'':'disabled'} onclick="MIXOPT.scale=!MIXOPT.scale;closeModal();mixOptOpen()">${MIXOPT.scale?'넣음':'안 넣음'}</button> ${info&&info.hi?`7성 확률 ${info.p7||0}%`:'(5~6성끼리 섞을 때만)'}</div></div></div>`;$('#game').appendChild(m)}
const _mixHtml0=SCENES.mix.html;SCENES.mix.html=function(){let h=_mixHtml0();if(!MIXOK())return h;const info=mixInfo();const chips=[MIXOPT.reag.length?`🧪 시약 ${MIXOPT.reag.map(i=>ST[i]).join('·')}`:'',MIXOPT.stone&&MIXOPT.sn?`💎 ${MIXOPT.stone} ×${MIXOPT.sn}`:'',MIXOPT.scale&&info&&info.p7?'🐉 비늘':''].filter(Boolean);
 return h.replace('<div style="display:flex;gap:10px"><button class="btn" style="padding:14px 20px;font-size:18px"',`<div style="display:flex;gap:10px"><button class="btn green" style="padding:14px 16px;font-size:17px" onclick="mixOptOpen()">재료${chips.length?' '+chips.length:''}</button><button class="btn" style="padding:14px 20px;font-size:18px"`)+(chips.length?`<div class="mixchips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:'')};

// ---------- 장터 : 상점 · 뽑기 · 은행 · 코인 · 판매 ----------
const randCatTxt=(s0,s1)=>{const c=newCat(s0+Math.floor(rnd()*(s1-s0+1)),wpick([[0,55],[1,32],[2,12],[3,1]]),wpick(pick(Object.values(CDUN)).sets));return catName(c)};
const SHOPP=[['모래시계 조각 ×5',17.03,6000,()=>{itAdd('모래시계 조각',5);hpieceNorm();return '모래시계 조각 5'}],['모래시계 ×3',10,12000,()=>{S.hour+=3;return '모래시계 3'}],['모래시계 ×10',3,38000,()=>{S.hour+=10;return '모래시계 10'}],['둥지 ×1',10,8000,()=>{S.nest+=1;return '둥지 1'}],['둥지 ×3',5,22000,()=>{S.nest+=3;return '둥지 3'}],
 ['물고기 일반~희귀',10,3000,()=>{const g=wpick([['일반',60],['고급',30],['희귀',10]]);fishAdd(g,3);return `${g} 물고기 3`}],['물고기 영웅~전설',3,30000,()=>{const g=wpick([['영웅',80],['전설',20]]);fishAdd(g,1);return `${g} 물고기 1`}],['촉매 1~4성',8,10000,()=>randCatTxt(1,4)],['촉매 5~6성',4,60000,()=>randCatTxt(5,6)],
 ['기본 속성석 ×3',6,15000,()=>{const a=pick(BASE6);itAdd('속성석:'+a,3);return `${a} 속성석 3`}],['2성 랜덤 알',6,10000,()=>giftEgg(['2성 고급'],BASE6)],['오리하르콘 조각 ×5',4,40000,()=>{itAdd('오리하르콘 조각',5);return '오리하르콘 조각 5'}],['3성 랜덤 알',3,30000,()=>giftEgg(['3성 희귀'],BASE6)],['안정 시약 ×3',3,70000,()=>{itAdd('안정 시약',3);return '안정 시약 3'}],
 ['유인 향',3,15000,()=>{itAdd('유인 향',1);return '유인 향 1'}],['각성의 정수 ×5',2,100000,()=>{itAdd('각성의 정수',5);return '각성의 정수 5'}],['황금 둥지',1.5,250000,()=>{S.gnest++;return '황금 둥지 1'}],['6속성 영웅알',.5,200000,()=>giftEgg(STAR_GROUP.영웅,BASE6)],['빛·어둠 속성석 ×1',.5,300000,()=>{const a=pick(LD2);itAdd('속성석:'+a,1);return `${a} 속성석 1`}],
 ['환원 구슬',.3,800000,()=>{itAdd('환원 구슬',1);return '환원 구슬 1'}],['빛·어둠 일반알',.1,300000,()=>giftEgg(['1성 일반'],LD2)],['빛·어둠 영웅알',.05,2000000,()=>giftEgg(STAR_GROUP.영웅,LD2)],['6속성 전설알',.02,1500000,()=>giftEgg(STAR_GROUP.전설,BASE6)]];
const SHOPFIX=[['안정 시약',10,20000,()=>{itAdd('안정 시약',1);return '안정 시약 1'}],['모래시계',20,3000,()=>{S.hour++;return '모래시계 1'}]];
const REFP=n=>n<5?10000:n<10?20000:50000;
function shopRoll(){S.shop={blk:H2(),slots:Array.from({length:10},()=>({i:SHOPP.indexOf(wpick(SHOPP.map(x=>[x,x[1]]))),b:0}))}}
function shopSync(){initContent();if(!S.shop||S.shop.blk!==H2())shopRoll()}
function shopBuy(j){const sl=S.shop.slots[j];if(sl.b)return;const it=SHOPP[sl.i];if(S.gold<it[2]){lockMsg('골드가 부족해요');return}S.gold-=it[2];sl.b=1;const t=it[3]();save(true);toast(`${t} 샀어요`);go('market','shop',true)}
function fixBuy(j){const it=SHOPFIX[j];const n=S.daily.fix[j]||0;if(n>=it[1]){lockMsg('오늘 구매 한도를 다 채웠어요');return}if(S.gold<it[2]){lockMsg('골드가 부족해요');return}S.gold-=it[2];S.daily.fix[j]=n+1;it[3]();save(true);go('market','shop',true)}
function shopRef(){if(S.daily.ref>=20){lockMsg('오늘 직접 갱신은 20번까지예요');return}const p=REFP(S.daily.ref);if(S.gold<p){lockMsg('골드가 부족해요');return}S.gold-=p;S.daily.ref++;shopRoll();save(true);go('market','shop',true)}
// 뽑기 상자
const GLEG=[['4성+ S급 확정알',2,()=>giftEgg(['4성 영웅+'],BASE6,{minComp:6})],['태고의 비늘',3,()=>{itAdd('태고의 비늘',1);return '태고의 비늘 1'}],['5성 랜덤알 (B 이상)',3,()=>giftEgg(['5성 전설'],BASE6,{minComp:4})],['5성+ 랜덤알',2,()=>giftEgg(['5성 전설+'],BASE6)],['6성 랜덤알',1,()=>giftEgg(['6성 신화'],BASE6)],['황금 둥지 5',1,()=>{S.gnest+=5;return '황금 둥지 5'}],['빛·어둠 영웅알',1,()=>giftEgg(STAR_GROUP.영웅,LD2)],['아쉬운 보상',2,()=>{S.gold+=50000;S.hour+=20;return '골드 5만 · 모래시계 20'}]];
const GNOR=[[()=>{S.gold+=2000;return '골드 2,000'},35],[()=>{itAdd('모래시계 조각',3);hpieceNorm();return '모래시계 조각 3'},30],[()=>{itAdd('진주',2);return '진주 2'},20],[()=>{fishAdd('일반',3);return '일반 물고기 3'},15]];
const GRAR=[[()=>{S.hour+=3;return '모래시계 3'},25],[()=>{S.nest+=1;return '둥지 1'},25],[()=>giftEgg(['2성 고급'],BASE6),15],[()=>giftEgg(['3성 희귀'],BASE6),10],[()=>randCatTxt(1,4),15],[()=>{itAdd('안정 시약',1);return '안정 시약 1'},10]];
const GHERO=[[[1,10],55],[[11,30],27],[[31,60],11],[[61,100],5],[[101,149],1],[[150,150],1]];
function gachaNew(){S.gacha={left:{일반:150,희귀:90,영웅:45,전설:15},leg:GLEG.flatMap(x=>Array(x[1]).fill(x[0])),lock:0,frag:(S.gacha&&S.gacha.frag)||0,reset:(S.gacha&&S.gacha.reset)||0,log:[]}}
function gachaSync(){initContent();if(!S.gacha)gachaNew();if(S.gacha.lock&&Date.now()>=S.gacha.lock)gachaNew()}
function gachaPull(n){gachaSync();const g=S.gacha;if(S.lab.lv<10){lockMsg('뽑기 상자는 연구소장 Lv.10에 열려요');return}if(g.lock){lockMsg('상자가 비어 잠겼어요 · 새 상자까지 기다려요');return}if(S.coin<n){lockMsg(`연구 코인이 부족해요 (${n}개)`);return}
 const out=[];for(let i=0;i<n&&!g.lock;i++){S.coin--;g.frag++;const tier=wpick(Object.entries(g.left).filter(x=>x[1]>0));g.left[tier]--;let txt;
  if(tier==='일반')txt=wpick(GNOR)();else if(tier==='희귀')txt=wpick(GRAR)();else if(tier==='영웅'){const r=wpick(GHERO);const v=r[0]+Math.floor(rnd()*(r[1]-r[0]+1));S.hour+=v;txt=`모래시계 상자 · 모래시계 ${v}`}
  else{const j=Math.floor(rnd()*g.leg.length);const nm=g.leg.splice(j,1)[0];txt=GLEG.find(x=>x[0]===nm)[2]();txt=`${nm} → ${txt}`;if(!g.leg.length){g.lock=Date.now()+6*3600000}}
  out.push([tier,txt])}save(true);gachaShow(out)}
function gachaShow(out){const C={일반:'#adb5bd',희귀:'#4dabf7',영웅:'#b983ff',전설:'#ffb020'};const m=document.createElement('div');m.className='modal';
 m.innerHTML=`<div class="glass pop" style="width:${out.length>1?1100:420}px;padding:22px;text-align:center"><b style="font-size:24px">뽑기 결과</b><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px">${out.map(([t,x],i)=>{const hid=t==='영웅'||t==='전설';return `<div class="gcard ${hid?'hid':''}" style="--c:${C[t]}" onclick="this.classList.remove('hid')"><div class="gf"><b>${t}</b><span>${x}</span></div><div class="gb">?<small>눌러서 뒤집기</small></div></div>`}).join('')}</div><button class="btn gold" style="margin-top:16px" onclick="document.querySelectorAll('.gcard.hid').forEach(e=>e.classList.remove('hid'));closeModal();go('market','gacha',true)">확인</button></div>`;$('#game').appendChild(m)}
function gachaReset(){gachaSync();const g=S.gacha;if(Date.now()-(g.reset||0)<3600000){lockMsg('수동 초기화는 1시간에 1번이에요');return}confirmBox('남은 카드가 모두 사라지고 새 상자가 와요. 초기화할까요?',()=>{const fr=g.frag;gachaNew();S.gacha.frag=fr;S.gacha.reset=Date.now();save(true);go('market','gacha',true)})}
function fragTrade(){if(S.gacha.frag<500){lockMsg('코인 조각 500개가 필요해요');return}S.gacha.frag-=500;const t=giftEgg(STAR_GROUP.신화,BASE6);save(true);toast(t+' 받았어요!');go('market','gacha',true)}
// 은행
const STOCKS=[['연구소 채권','안정형',.012,3000],['둥지 협동조합','안정형',.018,5000],['안개 항만','보통형',.04,2000],['믹스 바이오','보통형',.05,8000],['드래곤 광산','고위험형',.10,1500],['태고 탐사대','고위험형',.12,4000]];
const TICK=1200000,EPOCH=Math.floor(Date.UTC(2026,10,27)/TICK);let BANKC=null;
function bankPath(){const now=Math.floor(Date.now()/TICK);if(BANKC&&BANKC.t===now)return BANKC;const N=Math.max(1,now-EPOCH);const P=STOCKS.map(()=>[]),NEWS=[];
 STOCKS.forEach(([n,ty,sig,base],i)=>{let p=base,news=0,nd=0;for(let t=0;t<=N;t++){const r=seeded((EPOCH+t)*7919+i*104729);if(!nd&&r()<.012){nd=3+Math.floor(r()*4);news=(r()<.5?-1:1)*sig*.7;if(t>N-6)NEWS.push([i,news>0,EPOCH+t])}const z=(r()+r()+r()-1.5)*2;let drift=-.06*Math.log(p/base);if(nd){drift+=news;nd--}p=Math.max(base*.2,p*Math.exp(sig*z*.55+drift));if(t>N-72)P[i].push(Math.round(p))}});
 BANKC={t:now,P,NEWS};return BANKC}
const stockNow=i=>{const P=bankPath().P[i];return P[P.length-1]};
const bankLimit=i=>Math.floor(S.lab.lv*30000/STOCKS[i][3]);
let BQ={};function bankTrade(i,buy){const q=Math.max(1,BQ[i]||1);const p=stockNow(i);const h=S.bank[i]||{q:0,c:0};
 if(buy){if(h.q+q>bankLimit(i)){lockMsg(`보유 한도 ${bankLimit(i)}주 (연구소장 레벨 비례)`);return}const cost=Math.ceil(p*q*1.01);if(S.gold<cost){lockMsg('골드가 부족해요');return}S.gold-=cost;h.c+=cost;h.q+=q}
 else{if(h.q<q){lockMsg('가진 주식보다 많이 팔 수 없어요');return}const get=Math.floor(p*q*.99);h.c=h.c*(h.q-q)/h.q;h.q-=q;S.gold+=get}
 S.bank[i]=h;save(true);go('market','bank',true)}
function spark(P,c){const mn=Math.min(...P),mx=Math.max(...P);const W=200,H=50;return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><polyline fill="none" stroke="${c}" stroke-width="2.5" points="${P.map((v,i)=>`${(i/(P.length-1)*W).toFixed(1)},${(H-4-(v-mn)/(mx-mn||1)*(H-8)).toFixed(1)}`).join(' ')}"/></svg>`}
// 코인 · 판매
const COINT=[[1,10,2000],[11,20,5000],[21,30,12000],[31,60,25000],[61,100,39000]];const coinPrice=n=>COINT.find(t=>n>=t[0]&&n<=t[1])[2];
function coinBuy(k){initContent();let cost=0,n=S.daily.coin;for(let i=0;i<k;i++){if(n+i>=100)break;cost+=coinPrice(n+i+1)}const got=Math.min(k,100-n);if(!got){lockMsg('오늘은 100개까지 샀어요');return}if(S.gold<cost){lockMsg(`골드가 부족해요 (${fmt(cost)})`);return}S.gold-=cost;S.coin+=got;S.daily.coin+=got;save(true);toast(`연구 코인 ${got}개 샀어요`);go('market','coin',true)}
const SELLP={진주:100,큰진주:800,흑진주:5000};
function sellAll(k){const n=IT(k);if(!n)return;S.gold+=n*SELLP[k];itAdd(k,-n);save(true);toast(`${k} ${n}개 · 골드 +${fmt(n*SELLP[k])}`);go(SCENE,SCENE==='market'?'sell':undefined,true)}
let MKTAB='shop';
SCENES.market={html(tab){if(tab)MKTAB=tab;initContent();shopSync();gachaSync();const T=[['shop','상점','shop'],['gacha','뽑기 상자','gacha'],['bank','은행','bank'],['coin','연구 코인','coinbuy'],['sell','판매','sell']];let body='';
 if(MKTAB==='shop'){const left=7200000-((Date.now()+9*3600000)%7200000);
  body=`<div style="display:flex;gap:10px;margin-bottom:10px">${SHOPFIX.map((x,j)=>`<div class="shopfix"><b>${x[0]}</b><span>오늘 ${S.daily.fix[j]||0}/${x[1]}</span><button class="btn gold" onclick="fixBuy(${j})">${fmt(x[2])}</button></div>`).join('')}<div style="margin-left:auto;text-align:right;font-size:14px;color:#cfd6ff">무료 갱신까지 ${Math.floor(left/3600000)}시간 ${Math.floor(left%3600000/60000)}분<br><button class="btn green" style="margin-top:4px" onclick="shopRef()">지금 갱신 ${fmt(REFP(S.daily.ref))} (${S.daily.ref}/20)</button></div></div>
<div class="shopgrid">${S.shop.slots.map((sl,j)=>{const it=SHOPP[sl.i];const rare=it[1]<=1;return `<div class="shopit ${sl.b?'sold':''} ${rare?'rare':''}">${rwIcon(it[0],56)}<b>${it[0]}</b><span>${fmt(it[2])} 골드</span><button class="btn ${sl.b?'gray':'gold'}" ${sl.b?'disabled':''} onclick="shopBuy(${j})">${sl.b?'구매 완료':'사기'}</button></div>`}).join('')}</div>`}
 if(MKTAB==='gacha'){const g=S.gacha;const tot=Object.values(g.left).reduce((a,b)=>a+b,0);
  body=S.lab.lv<10?'<div class="lockbig">🔒 뽑기 상자는 연구소장 Lv.10에 열려요</div>':`<div style="display:flex;gap:14px"><div style="flex:1"><div class="cbox"><b style="font-size:19px">나만의 상자 · 남은 카드 ${tot} / 300</b><div style="display:flex;gap:8px;margin-top:8px">${[['일반','#adb5bd'],['희귀','#4dabf7'],['영웅','#b983ff'],['전설','#ffb020']].map(([k,c])=>`<div class="gleft" style="--c:${c}"><b>${k}</b><span>${g.left[k]}</span></div>`).join('')}</div>
<div style="font-size:14px;color:#cfd6ff;margin-top:8px">전설 남은 것: ${[...new Set(g.leg)].map(n=>`${n} ×${g.leg.filter(x=>x===n).length}`).join(' · ')||'없음'}</div>${g.lock?`<div style="color:#ff8787;margin-top:6px">상자 잠김 · 새 상자까지 ${tleft(g.lock-Date.now())}</div>`:''}</div>
<div style="display:flex;gap:10px;margin-top:12px"><button class="btn gold" style="flex:1;font-size:22px" onclick="gachaPull(1)">1번 뽑기 · 코인 1</button><button class="btn gold" style="flex:1;font-size:22px" onclick="gachaPull(10)">10번 뽑기 · 코인 10</button></div><div style="font-size:14px;color:#aab3d6;margin-top:6px">보유 코인 ${S.coin} · 영웅 이상은 카드를 직접 뒤집어요 · 전설 15장을 다 뽑으면 6시간 잠금</div></div>
<div style="width:280px" class="cbox"><b>코인 조각 ${g.frag} / 500</b><div style="height:10px;border-radius:5px;background:#0008;margin:6px 0;overflow:hidden"><div style="width:${Math.min(100,g.frag/5)}%;height:100%;background:#ffd43b"></div></div><button class="btn ${g.frag>=500?'gold':'gray'}" style="width:100%" onclick="fragTrade()">랜덤 신화알 교환</button><button class="btn gray" style="width:100%;margin-top:10px" onclick="gachaReset()">상자 수동 초기화 (1시간 1번)</button></div></div>`}
 if(MKTAB==='bank'){const bp=bankPath();const left=TICK-Date.now()%TICK;let val=0;
  body=`<div style="font-size:14px;color:#cfd6ff;margin-bottom:8px">20분마다 시세가 바뀌어요 (친구 모두 같은 시세) · 수수료 1% · 상장폐지 없음 · 다음 갱신 ${Math.floor(left/60000)}분 ${Math.floor(left%60000/1000)}초${bp.NEWS.length?` · <span style="color:#ffd43b">📰 ${bp.NEWS.map(([i,up])=>`${STOCKS[i][0]} ${up?'호재':'악재'}`).join(', ')}</span>`:''}</div><div class="bankgrid">${STOCKS.map((s,i)=>{const P=bp.P[i];const p=P[P.length-1],p0=P[Math.max(0,P.length-4)];const ch=(p-p0)/p0*100;const h=S.bank[i]||{q:0,c:0};val+=h.q*p;const pl=h.q?(h.q*p*.99-h.c):0;
   return `<div class="stock"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:18px">${s[0]}</b><span class="sty">${s[1]}</span><span style="margin-left:auto;font-size:20px">${fmt(p)}</span><span style="color:${ch>=0?'#ff6b6b':'#4dabf7'};font-size:14px">${ch>=0?'▲':'▼'}${Math.abs(ch).toFixed(1)}%</span></div>${spark(P,ch>=0?'#ff6b6b':'#4dabf7')}
<div style="font-size:13px;color:#cfd6ff">보유 ${h.q}/${bankLimit(i)}주${h.q?` · 평가 ${fmt(h.q*p)} · <span style="color:${pl>=0?'#ff6b6b':'#4dabf7'}">${pl>=0?'+':''}${fmt(pl)}</span>`:''}</div><div style="display:flex;gap:4px;margin-top:4px;align-items:center">${[1,10,100].map(q=>`<button class="chip ${(BQ[i]||1)===q?'on':''}" onclick="BQ[${i}]=${q};go('market','bank',true)">${q}주</button>`).join('')}<button class="btn red" style="margin-left:auto;padding:5px 12px" onclick="bankTrade(${i},1)">사기</button><button class="btn" style="padding:5px 12px;background:#1c7ed6" onclick="bankTrade(${i},0)">팔기</button></div></div>`}).join('')}</div>`}
 if(MKTAB==='coin'){const n=S.daily.coin;body=`<div class="cbox" style="font-size:16px;line-height:1.8">오늘 산 연구 코인 <b style="color:#ffd43b">${n} / 100</b> · 다음 1개 가격 <b>${n<100?fmt(coinPrice(n+1)):'-'}</b> 골드<br><span style="font-size:14px;color:#aab3d6">1~10번째 2천 · 11~20번째 5천 · 21~30번째 1.2만 · 31~60번째 2.5만 · 61~100번째 3.9만 (100개 다 사면 250만)</span></div><div style="display:flex;gap:10px;margin-top:14px">${[1,10,30].map(k=>`<button class="btn gold" style="flex:1;font-size:20px" onclick="coinBuy(${k})">${k}개 사기</button>`).join('')}</div>`}
 if(MKTAB==='sell'){body=`<div class="shopgrid">${Object.keys(SELLP).map(k=>`<div class="shopit">${itIco(k,54)}<b>${k} ×${IT(k)}</b><span>개당 ${fmt(SELLP[k])} 골드</span><button class="btn gold" ${IT(k)?'':'disabled'} onclick="sellAll('${k}')">모두 팔기 (+${fmt(IT(k)*SELLP[k])})</button></div>`).join('')}</div><div style="font-size:14px;color:#aab3d6;margin-top:10px">물고기는 팔 수 없어요 (경험치용) · 촉매는 가방에서 팔아요</div>`}
 return `<div style="position:absolute;inset:0;background:linear-gradient(#1a100866,#1a1008aa),url(img/bg_market.webp) center/cover"></div><div class="labgrid" style="opacity:.3"></div>
<button class="btn gray back" onclick="go('main')">←</button><div class="title out">장터</div><div style="position:absolute;right:16px;top:14px;display:flex;gap:8px"><span class="rpill"><img src="${UI('gold')}">${fmt(S.gold)}</span><span class="rpill" style="color:#9ec5ff">🪙 코인 ${S.coin}</span><span class="rpill"><img src="${UI('hour')}">${S.hour}</span></div>
<div style="position:absolute;left:24px;top:80px;display:flex;gap:8px">${T.map(([k,t,ic])=>`<button class="tab lg ${MKTAB===k?'on':''}" style="font-size:19px;padding:10px 20px;display:flex;align-items:center;gap:6px" onclick="go('market','${k}',true)"><img src="${UI(ic)}" style="width:30px;height:30px;object-fit:contain">${t}</button>`).join('')}</div>
<div class="glass scroll" style="position:absolute;left:24px;right:24px;top:140px;bottom:18px;padding:16px 18px">${body}</div>`},
 after(){clearInterval(window._mkt);window._mkt=setInterval(()=>{if(SCENE!=='market'){clearInterval(window._mkt);return}if(MKTAB==='bank'&&!document.querySelector('.modal'))go('market','bank',true)},30000)}};

// ---------- 가방 ----------
let BAGTAB='egg',BAGSL=0;
const MATS=['오리하르콘 조각','모래시계 조각','태고의 비늘','비늘 조각','각성의 정수','돌파의 불씨','안정 시약','진주','큰진주','흑진주'];
function useLure(){if(IT('유인 향')<1)return;itAdd('유인 향',-1);LURE+=10;save(true);toast('유인 향 사용! 다음 메인 승리 10번 동안 포획 기회 2배');go('bag',undefined,true)}
function useOrbRe(){if(IT('환원 구슬')<1){lockMsg('환원 구슬이 없어요');return}const L=S.cats.filter(c=>c.lv>0).sort((a,b)=>b.lv-a.lv);const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:600px;padding:22px"><b style="font-size:22px">환원 구슬</b><div style="font-size:14px;color:#aab3d6;margin:4px 0 10px">촉매 하나를 +0으로 되돌리고 강화에 쓴 골드(기본 비용)를 돌려받아요 · 부가 능력치도 다시 뽑아요</div><div class="scroll" style="max-height:380px;display:flex;flex-direction:column;gap:6px">${L.map(c=>`<div class="citem">${catChip(c,1)}<span style="flex:1"></span><button class="btn gold" onclick="orbRe('${c.id}')">되돌리기</button></div>`).join('')||'<div style="color:#aab3d6">강화한 촉매가 없어요</div>'}</div></div>`;$('#game').appendChild(m)}
function orbRe(cid){const c=S.cats.find(x=>x.id===cid);let g=0;for(let L=0;L<c.lv;L++)g+=catGold(c,L);itAdd('환원 구슬',-1);c.lv=0;c.subs=[];for(let i=0;i<=c.rar;i++)c.subs.push(rollSub(c,c.subs.map(x=>x[0])));S.gold+=g;save(true);closeModal();toast(`+0으로 되돌리고 골드 ${fmt(g)} 돌려받았어요`);go('bag',undefined,true)}
function catBulkSell(){const L=S.cats.filter(c=>!c.on&&c.rar<=1&&c.lv===0);if(!L.length){lockMsg('팔 일반·희귀 촉매(+0, 미장착)가 없어요');return}const g=L.reduce((a,c)=>a+catSell(c),0);confirmBox(`일반·희귀 촉매 ${L.length}개 (+0, 미장착)<br>골드 ${fmt(g)}에 팔까요?`,()=>{const ids=new Set(L.map(c=>c.id));S.cats=S.cats.filter(c=>!ids.has(c.id));S.gold+=g;save(true);go('bag',undefined,true)})}
SCENES.bag={html(){initContent();fishInit();const T=[['egg','알'],['cat','촉매'],['fish','물고기'],['mat','재료'],['use','소모품']];let body='';
 if(BAGTAB==='egg'){const E=S.eggs.filter(e=>!S.slots.some(x=>x&&x.eid===e.eid));body=`<div style="display:flex;align-items:center;margin-bottom:10px"><b>보관 중인 알 ${E.length}개</b><button class="btn gold" style="margin-left:auto" onclick="fillAll();go('hatch')">부화소에 모두 넣기</button></div><div class="bggrid">${E.map(e=>{const sp=byId[e.sid];return `<div class="bgit" style="--c:${SC[sp.t]}">${eggSvg(sp,'',.7)}<b>${SN[sp.t]} ${SL(sp.t)}</b><span>${tleft(e.dur*60000)}${e.pers?' · 성격 ?':''}</span></div>`}).join('')||'<div style="color:#aab3d6">보관 중인 알이 없어요</div>'}</div>`}
 if(BAGTAB==='cat'){const L=S.cats.filter(c=>!BAGSL||c.slot===BAGSL).sort((a,b)=>b.star-a.star||b.rar-a.rar||b.lv-a.lv);body=S.lab.lv<15?'<div class="lockbig">🔒 촉매는 연구소장 Lv.15에 열려요</div>':`<div style="display:flex;gap:6px;align-items:center;margin-bottom:10px">${[0,1,2,3,4,5,6].map(i=>`<button class="chip ${BAGSL===i?'on':''}" onclick="BAGSL=${i};go('bag',undefined,true)">${i?i+'번':'전체'}</button>`).join('')}<span style="margin-left:10px">${S.cats.length}개</span><button class="btn red" style="margin-left:auto" onclick="catBulkSell()">일반·희귀 일괄 판매</button></div>
<div class="bggrid">${L.map(c=>`<div class="bgit cat" style="--c:${CRC[c.rar]}" onclick="catEnhOpen('${c.id}')">${catChip(c)}<span style="font-size:12px">${c.subs.map(([k,v])=>CNAME[k]+'+'+v).join(' ')}</span>${c.on?`<em>${esc(byId[byUid(c.on)?.sid]?.n||'')} 장착</em>`:''}</div>`).join('')||'<div style="color:#aab3d6">촉매가 없어요</div>'}</div>`}
 if(BAGTAB==='fish')body=`<div class="bggrid">${FG.map(g=>`<div class="bgit" style="--c:${FGC[g]}">${fishIco(g,64)}<b style="color:${FGC[g]}">${g} ×${S.fishInv[g]||0}</b><span>1마리 경험치 +${fmt(FEXP[g])}</span>${S.fishInv[g]?`<button class="btn green" onclick="feedPick('${g}')">먹이기</button>`:''}</div>`).join('')}</div><div style="font-size:14px;color:#aab3d6;margin-top:10px">물고기는 팔 수 없어요 · 낚시터 · 경험치 던전 · 상점에서 얻어요</div>`;
 if(BAGTAB==='mat'){const st=Object.keys(S.items).filter(k=>k.startsWith('속성석:')&&S.items[k]>0);body=`<div class="bggrid">${MATS.map(k=>`<div class="bgit">${itIco(k,54)}<b>${k}</b><span>×${fmt(IT(k))}</span>${SELLP[k]&&IT(k)?`<button class="btn gold" onclick="sellAll('${k}')">모두 팔기</button>`:''}</div>`).join('')}${st.map(k=>`<div class="bgit">${stoneIco(k.slice(4),50)}<b>${k.slice(4)} 속성석</b><span>×${IT(k)}</span></div>`).join('')}</div><div style="font-size:14px;color:#aab3d6;margin-top:10px">모래시계 조각 10개는 자동으로 모래시계 1개가 돼요 · 비늘 조각 10개 = 태고의 비늘 1개</div>`}
 if(BAGTAB==='use')body=`<div class="bggrid"><div class="bgit"><img src="${UI('hour')}" style="width:54px"><b>모래시계 ×${S.hour}</b><span>부화 20분 · 서브 던전 소탕 1판</span></div><div class="bgit"><img src="${UI('nestc')}" style="width:54px"><b>둥지 ×${S.nest}</b><span>믹스 재료</span></div><div class="bgit"><img src="${UI('gnest')}" style="width:54px"><b>황금 둥지 ×${S.gnest}</b><span>믹스 자질 ↑</span></div>
<div class="bgit">${catIco('#d9a441',54)}<b>촉매 상자 ×${IT('촉매 상자')}</b><span>랜덤 촉매 1개</span>${IT('촉매 상자')?`<button class="btn gold" onclick="catBoxOpen();go('bag',undefined,true)">열기</button>`:''}</div><div class="bgit"><span style="font-size:44px">🌿</span><b>유인 향 ×${IT('유인 향')}</b><span>메인 승리 10번 포획 기회 2배${LURE?` (남은 ${LURE})`:''}</span>${IT('유인 향')?`<button class="btn gold" onclick="useLure()">쓰기</button>`:''}</div><div class="bgit"><span style="font-size:44px">🔮</span><b>환원 구슬 ×${IT('환원 구슬')}</b><span>촉매 강화 되돌리기 + 골드 환급</span>${IT('환원 구슬')?`<button class="btn gold" onclick="useOrbRe()">쓰기</button>`:''}</div><div class="bgit"><span style="font-size:44px">🔵</span><b>보주 ×${S.orbs.length}</b><span>드래곤 상세 · 촉매 탭 가운데</span></div></div>`;
 return `<div style="position:absolute;inset:0;background:linear-gradient(#0b0f2466,#0b0f24aa),url(img/bg_bag.webp) center/cover"></div><button class="btn gray back" onclick="go('main')">←</button><div class="title out">가방</div>
<div style="position:absolute;left:24px;top:80px;display:flex;gap:8px">${T.map(([k,t])=>`<button class="tab lg ${BAGTAB===k?'on':''}" style="font-size:19px;padding:10px 22px" onclick="BAGTAB='${k}';go('bag',undefined,true)">${t}</button>`).join('')}</div>
<div class="glass scroll" style="position:absolute;left:24px;right:24px;top:140px;bottom:18px;padding:16px 18px">${body}</div>`}};

// ---------- 연결 ----------
const _go0=window.go;window.go=function(n,a,q){if(S&&S.started)initContent();return _go0(n,a,q)};

// ================= 최종 수정 =================
// ---------- 믹스: 부모 바꾸기 · 예상 등급 · 종별 확률 ----------
function mixSwap(){[MIXP.a,MIXP.b]=[MIXP.b,MIXP.a];MIXPRED=null;go('mix',undefined,true)}
let MIXPRED=null;
function mixPredict(info){const A=byUid(MIXP.a),Bd=byUid(MIXP.b);const gn=!!($('#gn')&&$('#gn').checked);const key=[MIXP.a,MIXP.b,JSON.stringify(MIXOPT),gn,info.row.join()].join('|');if(MIXPRED&&MIXPRED.key===key)return MIXPRED;
 const N=1500;const per=ST.map(()=>G.map(()=>0)),comp=G.map(()=>0),grow=G.map(()=>0);const sp_=info.stars;
 const floor=ST.map((_,i)=>{const avg=Math.round((G.indexOf(statGrade(A.r[i]))+G.indexOf(statGrade(Bd.r[i])))/2);const f=Math.max(0,Math.min(5,avg-3));return MIXOPT.reag.includes(i)?Math.min(6,f+2):f});
 const pools={};for(let n=0;n<N;n++){const st=wpick(info.row.map((p,i)=>[sp_[i],p]));const at=wpick(Object.entries(info.attr));const k=st+at;let P=pools[k];if(!P){P=DR.filter(d=>d.t===st&&d.a===at);if(!P.length)P=DR.filter(d=>d.t===st&&BASE6.includes(d.a));pools[k]=P}const sp=P[Math.floor(rnd()*P.length)];
  const r=ST.map((_,i)=>rollStat(floor[i],10,gn?1.04:1,tierW(sp.t)));r.forEach((x,i)=>per[i][G.indexOf(statGrade(x))]++);comp[G.indexOf(compGrade(sp,r))]++;grow[G.indexOf(growthFrom(sp,r))]++}
 MIXPRED={key,per:per.map(a=>a.map(x=>x/N*100)),comp:comp.map(x=>x/N*100),grow:grow.map(x=>x/N*100),floor};return MIXPRED}
function gbar(dist,h=30){return `<div class="gbar" style="height:${h}px">${dist.map((p,i)=>p>=.5?`<div style="flex:${p};background:${GC[G[i]]==='rb'?'linear-gradient(90deg,#ff5f6d,#3fa7ff)':GC[G[i]]}" title="${G[i]} ${p.toFixed(1)}%">${p>=6?`<b>${G[i]}</b><span>${p.toFixed(0)}%</span>`:''}</div>`:'').join('')}</div>`}
function mixPanel(info){const A=byUid(MIXP.a),Bd=byUid(MIXP.b);const tabs=[['prob','⭐ 별·속성'],['stat','📊 예상 등급'],['sp','🐉 종별 확률']];let body='';
 if(MIXTAB==='stat'){const P=mixPredict(info);const top=a=>{const i=a.indexOf(Math.max(...a));return [G[i],a[i]]};const aUp=a=>a.slice(5).reduce((x,y)=>x+y,0);
  body=`<div style="display:flex;gap:8px;align-items:center"><b style="width:76px;font-size:14px">종합 자질</b>${gbar(P.comp,22)}</div><div style="display:flex;gap:8px;align-items:center;margin-top:4px"><b style="width:76px;font-size:14px">성장 등급</b>${gbar(P.grow,22)}</div>
<table class="mxt" style="width:100%;border-collapse:collapse;text-align:center;font-size:13px;margin-top:4px"><tr style="color:#ffe28a"><td style="text-align:left">능력치</td><td>첫 부모</td><td>두 번째</td><td>알 최소</td><td>가장 많이</td><td>A 이상</td></tr>${ST.map((n,i)=>{const [g,p]=top(P.per[i]);return `<tr style="height:19px;border-top:1px solid #ffffff12"><td style="text-align:left;color:${STC[n]}">${n}</td><td>${gr(statGrade(A.r[i]),20)}</td><td>${gr(statGrade(Bd.r[i]),20)}</td><td>${gr(G[P.floor[i]],20)}${MIXOPT.reag.includes(i)?'🧪':''}</td><td>${gr(g,20)} ${p.toFixed(0)}%</td><td style="color:${aUp(P.per[i])>=30?'#ffd43b':'#e7ebff'}">${aUp(P.per[i]).toFixed(0)}%</td></tr>`}).join('')}</table>`}
 else if(MIXTAB==='sp'){const L=[];info.row.forEach((p,i)=>{if(!p)return;const st=info.stars[i];Object.entries(info.attr).forEach(([a,q])=>{if(q<=0)return;let P=DR.filter(d=>d.t===st&&d.a===a);if(!P.length)return;P.forEach(sp=>L.push([sp,p*q/100/P.length]))})});L.sort((x,y)=>y[1]-x[1]);
  body=`<div class="spgrid">${L.slice(0,40).map(([sp,p])=>{const own=!!S.dex[sp.id];return `<div class="spc" style="--t:${SC[sp.t]}" title="${esc(sp.n)}"><div class="spf" style="background-image:url(${faceImg(sp.id)});${own?'':'filter:brightness(0) opacity(.75)'}"></div><b>${p>=1?p.toFixed(1):p.toFixed(2)}%</b><span>${own?esc(sp.n):'???'}</span></div>`}).join('')}</div><div style="font-size:12px;color:#aab3d6;margin-top:4px">도감에 등록한 종만 이름과 색이 보여요 · 높은 확률 순 ${Math.min(40,L.length)}종</div>`}
 else body=`<div style="display:flex;gap:6px">${info.row.map((p,i)=>{const T=info.stars[i];return p?`<div style="flex:1;min-width:0;overflow:hidden;border-radius:12px;padding:6px 4px;background:linear-gradient(180deg,${SC[T]}55,${SC[T]}22);box-shadow:inset 0 0 0 2px ${SC[T]};text-align:center"><div style="font-size:14px;font-weight:900;color:#fff;-webkit-text-stroke:.6px #000;paint-order:stroke fill;white-space:nowrap">${SN[T]} ${SL(T)}</div><b style="font-size:22px;color:#fff;-webkit-text-stroke:1px #000;paint-order:stroke fill">${+p.toFixed(2)}%</b></div>`:''}).join('')}${!FREE7&&info.hi&&info.p7&&!(MIXOPT.scale&&IT('태고의 비늘')>0)?`<div style="flex:1;min-width:0;overflow:hidden;border-radius:12px;padding:6px 4px;background:linear-gradient(180deg,#7df5d644,#7df5d611);box-shadow:inset 0 0 0 2px #7df5d6;text-align:center;opacity:.9"><div style="font-size:13px;font-weight:900;color:#7df5d6">★7 태초</div><b style="font-size:20px;color:#fff;-webkit-text-stroke:1px #000;paint-order:stroke fill">${+info.p7}%</b><div style="font-size:11px;color:#7df5d6;font-weight:900">태고의 비늘 필요</div></div>`:''}</div>
<div style="margin:10px 0 6px;font-weight:900">🔮 속성 확률</div><div style="display:flex;gap:6px;flex-wrap:wrap">${Object.entries(info.attr).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(([a,p])=>`<div style="display:flex;align-items:center;gap:5px;padding:4px 10px 4px 4px;border-radius:20px;background:${AC[a]}${p>=30?'55':'22'};box-shadow:inset 0 0 0 2px ${AC[a]}${p>=30?'':'88'}">${ai(a,24)}<b style="font-size:${p>=30?20:17}px">${+p.toFixed(1)}%</b></div>`).join('')}</div>`;
 return `<div style="display:flex;gap:6px;margin-bottom:8px">${tabs.map(([k,t])=>`<button class="tab ${MIXTAB===k?'on':''}" style="font-size:17px;padding:8px 16px" onclick="MIXTAB='${k}';go('mix',undefined,true)">${t}</button>`).join('')}<button class="mxtbl" onclick="mixTable()">📋 확률표</button></div><div class="mxbody">${body}</div>`}
{const _mh=SCENES.mix.html;SCENES.mix.html=function(){let h=_mh();if(!MIXOK())return h;const info=mixInfo();
 if(info&&!info.err){const a=h.indexOf('<div class="glass" style="position:absolute;left:350px;right:350px;top:318px;height:272px;');if(a>=0){const st=h.indexOf('>',a)+1;const end=h.indexOf('</div>\n<div style="position:absolute;left:356px;right:356px;bottom:14px',st);if(end>0)h=h.slice(0,st)+mixPanel(info)+h.slice(end)}}
 if(MIXP.a&&MIXP.b)h+=`<button class="mixswap" onclick="mixSwap()">⇄ 부모 바꾸기</button>`;return h}}

// ---------- 가방 (가진 것만 · 정사각형) ----------
function bagTile(icon,name,cnt,on,col){return `<button class="bsq" style="--c:${col||'#ffffff55'}" onclick="${on||''}">${icon}<b>${name}</b><span>${cnt}</span></button>`}
function itemPop(k){const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};const n=IT(k);const DESC={'오리하르콘 조각':'촉매 +13 이상 강화 재료','모래시계 조각':'10개가 모이면 모래시계 1개','태고의 비늘':'5~6성 믹스에 넣으면 7성 태초 확률','비늘 조각':'10개 = 태고의 비늘 1개 (6성 놓아주기)','각성의 정수':'각성 재료 (4성 이상 놓아주기)','돌파의 불씨':'각성 승급 실패 시 · 다음 각성 +10%p','안정 시약':'믹스·각성 때 능력치 바닥 올리기','진주':'팔면 100골드','큰진주':'팔면 800골드','흑진주':'그물 강화 재료 · 팔면 5,000골드','촉매 상자':'열면 랜덤 촉매','유인 향':'메인 승리 10번 포획 기회 2배','환원 구슬':'촉매 강화를 되돌리고 골드 환급'};
 const act=SELLP[k]?`<button class="btn gold" onclick="closeModal();sellAll('${k}')">모두 팔기 (+${fmt(n*SELLP[k])})</button>`:k==='촉매 상자'?`<button class="btn gold" onclick="closeModal();catBoxOpen();go('bag',undefined,true)">열기</button>`:k==='유인 향'?`<button class="btn gold" onclick="closeModal();useLure()">쓰기</button>`:k==='환원 구슬'?`<button class="btn gold" onclick="closeModal();useOrbRe()">쓰기</button>`:'';
 m.innerHTML=`<div class="glass pop" style="width:380px;padding:22px;text-align:center">${k.startsWith('속성석:')?stoneIco(k.slice(4),80):itIco(k,80)}<div style="font-size:22px;margin-top:6px">${k.startsWith('속성석:')?k.slice(4)+' 속성석':k} ×${fmt(n)}</div><div style="color:#aab3d6;margin:6px 0 14px">${k.startsWith('속성석:')?'믹스 속성 확률을 올려요':DESC[k]||''}</div><div style="display:flex;gap:8px;justify-content:center"><button class="btn gray" onclick="closeModal()">닫기</button>${act}</div></div>`;$('#game').appendChild(m)}
function eggPop(eid){const e=S.eggs.find(x=>x.eid===eid);const sp=byId[e.sid];const m=document.createElement('div');m.className='modal';m.onclick=ev=>{if(ev.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:420px;padding:22px;text-align:center"><div style="display:flex;justify-content:center">${eggSvg(sp,'',1.2)}</div><div style="font-size:22px">${SN[sp.t]} ${SL(sp.t)} 알</div><div style="color:#aab3d6;margin:4px 0 14px">부화 ${e.dur?tleft(e.dur*60000):'바로'} · 자질과 성격은 부화하면 공개</div><div style="display:flex;gap:8px;justify-content:center"><button class="btn gray" onclick="closeModal()">닫기</button><button class="btn gold" onclick="closeModal();putEgg('${eid}')">부화소에 넣기</button>${S.lab.lv>=20?`<button class="btn green" onclick="closeModal();giftPick('${eid}')">친구에게 선물</button>`:''}</div></div>`;$('#game').appendChild(m)}
SCENES.bag.html=function(){initContent();fishInit();const T=[['egg','알'],['cat','촉매'],['fish','물고기'],['mat','재료'],['use','소모품']];let tiles=[],head='';
 if(BAGTAB==='egg'){const E=S.eggs.filter(e=>!S.slots.some(x=>x&&x.eid===e.eid));head=E.length?`<button class="btn gold" onclick="fillAll();go('hatch')">부화소에 모두 넣기</button>`:'';tiles=E.map(e=>{const sp=byId[e.sid];return bagTile(eggSvg(sp,'',.62),`${SN[sp.t]} ${SL(sp.t)}`,e.dur?tleft(e.dur*60000):'바로 부화',`eggPop('${e.eid}')`,SC[sp.t])})}
 if(BAGTAB==='cat'){if(S.lab.lv<15)return bagWrap(T,'<div class="lockbig">🔒 촉매는 연구소장 Lv.15에 열려요</div>');const L=S.cats.filter(c=>!BAGSL||c.slot===BAGSL).sort((a,b)=>b.star-a.star||b.rar-a.rar||b.lv-a.lv);head=`${[0,1,2,3,4,5,6].map(i=>`<button class="chip ${BAGSL===i?'on':''}" onclick="BAGSL=${i};go('bag',undefined,true)">${i?i+'번':'전체'}</button>`).join('')}${S.cats.length?`<button class="btn red" onclick="catBulkSell()">일반·희귀 일괄 판매</button>`:''}`;
  tiles=L.map(c=>bagTile(catIco(CRC[c.rar],54),`${c.star}★ ${c.set} ${c.slot}번`,`+${c.lv}${c.on?' · 장착':''}`,`catEnhOpen('${c.id}')`,CRC[c.rar]))}
 if(BAGTAB==='fish')tiles=FG.filter(g=>S.fishInv[g]>0).map(g=>bagTile(fishIco(g,64),`${g} 물고기`,`×${S.fishInv[g]}`,`feedPick('${g}')`,FGC[g]));
 if(BAGTAB==='mat'){tiles=[...MATS.filter(k=>IT(k)>0).map(k=>bagTile(itIco(k,60),k,`×${fmt(IT(k))}`,`itemPop('${k}')`)),...Object.keys(S.items).filter(k=>k.startsWith('속성석:')&&S.items[k]>0).map(k=>bagTile(stoneIco(k.slice(4),56),k.slice(4)+' 속성석',`×${IT(k)}`,`itemPop('${k}')`,AC[k.slice(4)]))]}
 if(BAGTAB==='use'){tiles=[['미끼',S.bait||0,AI('bait',60),"go('market','shop')"],['모래시계',S.hour,`<img src="${UI('hour')}" style="width:60px">`,''],['둥지',S.nest,`<img src="${UI('nestc')}" style="width:60px">`,''],['황금 둥지',S.gnest,`<img src="${UI('gnest')}" style="width:60px">`,''],['촉매 상자',IT('촉매 상자'),AI('catbox',60),"itemPop('촉매 상자')"],['유인 향',IT('유인 향'),AI('lure',60),"itemPop('유인 향')"],['환원 구슬',IT('환원 구슬'),AI('rorb',60),"itemPop('환원 구슬')"],['보주',S.orbs.length,AI('orb2',60),'']].filter(x=>x[1]>0).map(([n,c,ic,on])=>bagTile(ic,n,`×${fmt(c)}`,on))}
 return bagWrap(T,`${head?`<div class="baghead">${head}</div>`:''}${tiles.length?`<div class="bsgrid">${tiles.join('')}</div>`:'<div class="lockbig" style="font-size:18px">가진 게 없어요</div>'}`)};
function bagWrap(T,body){return `<div style="position:absolute;inset:0;background:linear-gradient(#0b0f2466,#0b0f24aa),url(img/bg_bag.webp) center/cover"></div><button class="btn gray back" onclick="go('main')">←</button><div class="title out">가방</div>
<div style="position:absolute;left:24px;top:80px;display:flex;gap:8px">${T.map(([k,t])=>`<button class="tab lg ${BAGTAB===k?'on':''}" style="font-size:19px;padding:10px 22px" onclick="BAGTAB='${k}';go('bag',undefined,true)">${t}</button>`).join('')}</div>
<div class="glass scroll" style="position:absolute;left:24px;right:24px;top:140px;bottom:18px;padding:16px 18px">${body}</div>`}

// ---------- 자동 사냥 (다른 화면에서도 계속) ----------
function huntBest(){const L=Object.keys(S.prog).map(k=>{const m=k.match(/^(?:(\d)\|)?(\d+)-(\d+)$/);return m?{d:+(m[1]||0),c:+m[2],k:+m[3]}:null}).filter(Boolean);L.sort((a,b)=>(b.d-a.d)||(b.c-a.c)||(b.k-a.k));return L[0]}
function huntRunSec(h){const sp=S.lab.lv>=15?3:S.lab.lv>=5?2:1;return 25*3/sp}
function huntOne(){const h=S.hunt;const party=S.party.map(byUid).filter(Boolean);if(!party.length)return null;const D=T_DIFF[h.d];const gold=stageGold(h.c,h.k,h.d),exp=stageExp(h.c,h.k);S.gold+=gold;const ups=[];
 const trip=S.trip&&!S.party.includes(S.trip)&&S.lab.lv>=5?byUid(S.trip):null;[...party.map(d=>[d,1]),...(trip?[[trip,.6]]:[])].forEach(([d,m])=>{if(d.lv>=100)return;ensureAcc(d);const l0=d.lv;d.exp+=Math.round(exp*m);while(d.lv<100&&d.exp>=needExp(d.lv)){d.exp-=needExp(d.lv);levelUp(d)}if(d.lv>=100)d.exp=0;if(d.lv>l0)ups.push(`${byId[d.sid].n} Lv.${d.lv}`)});
 if(rnd()<.005*D.nest*2)S.nest++;if(rnd()<.01*D.hour)S.hour++;if(rnd()<.04)itAdd('진주',D.pearl);if(h.c>=3&&rnd()<.004*D.ori)itAdd('오리하르콘 조각',1);if(S.lab.lv>=15&&h.c>=4&&rnd()<.03*D.cat)newCat(Math.min(6,Math.max(1,Math.ceil((h.c+h.d*3)/2.5))),wpick([[0,55],[1,32],[2,12],[3,1]]),wpick(pick(Object.values(CDUN)).sets));
 h.n++;h.g+=gold;S.cnt.clear++;labExp(2);return ups}
function huntTick(){if(!S||!S.started||!S.hunt||!S.hunt.on)return;if(SCENE==='battle')return;const h=S.hunt;h.acc=(h.acc||0)+1;const need=huntRunSec(h);let ups=[];while(h.acc>=need){h.acc-=need;const u=huntOne();if(!u){h.on=false;toast('파티가 비어서 자동 사냥을 멈췄어요');break}ups=ups.concat(u)}
 if(ups.length){toast('레벨업! '+ups.slice(0,3).join(' · '));dirty=true}const el=$('#mhunt');if(el)el.innerHTML=huntChip();if(h.n%10===0)save()}
function huntChip(){const h=S.hunt;if(!h||!h.on)return AI('auto',26)+'<b>자동 사냥</b><span>꺼짐 · 눌러서 켜기</span>';const p=Math.min(100,(h.acc||0)/huntRunSec(h)*100);return `${AI('auto',26)}<b>${T_DIFF[h.d].n} ${h.c}장 ${h.k}${h.k===10?' 보스':''}</b><span>${h.n}판 · 골드 +${fmt(h.g)}</span><i style="width:${p}%"></i>`}
function huntOpen(){const b=huntBest();const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};const h=S.hunt||{};
 const opts=b?[b]:[];if(b){const L=Object.keys(S.prog).map(k=>{const x=k.match(/^(?:(\d)\|)?(\d+)-(\d+)$/);return x?{d:+(x[1]||0),c:+x[2],k:+x[3]}:null}).filter(Boolean).sort((a,c)=>(c.d-a.d)||(c.c-a.c)||(c.k-a.k));L.slice(1,6).forEach(x=>opts.push(x))}
 m.innerHTML=`<div class="glass pop" style="width:520px;padding:22px"><div style="display:flex;align-items:center"><b style="font-size:23px">⚔ 자동 사냥</b><button class="btn gray" style="margin-left:auto" onclick="closeModal()">닫기</button></div>
 <div style="font-size:14px;color:#cfd6ff;margin:6px 0 12px;line-height:1.6">직접 깬 스테이지를 다른 화면에 가 있어도 계속 돌아요 · 한 판 25초 (×3 기준, ×2는 37초, ×1은 75초)<br>골드 · 경험치 · 드롭이 쌓여요 (포획은 직접 싸울 때만) · 창을 닫으면 오프라인 60%</div>
 ${opts.length?opts.map(o=>{const on=h.on&&h.c===o.c&&h.k===o.k&&h.d===o.d;return `<div class="strow" style="margin-top:6px"><div style="flex:1"><b style="color:${T_DIFF[o.d].c}">[${T_DIFF[o.d].n}]</b> <b>${o.c}장 ${CH[o.c-1].n} · ${o.k===10?'보스':o.k+'스테이지'}</b><div style="font-size:13px;color:#aab3d6">한 판 약 ${Math.round(huntRunSec(o))}초 · 골드 ${stageGold(o.c,o.k,o.d)} · 경험치 ${fmt(stageExp(o.c,o.k))}</div></div><button class="btn ${on?'gray':'gold'}" onclick="huntSet(${o.c},${o.k},${o.d},${on?0:1})">${on?'끄기':'켜기'}</button></div>`}).join(''):'<div style="color:#aab3d6">먼저 메인 던전 스테이지를 한 번 깨 주세요</div>'}
 ${h.on?`<button class="btn" style="width:100%;margin-top:12px" onclick="closeModal();S.diff=${h.d};startBattle(${h.c},${h.k},true)">전투 화면으로 보기</button>`:''}</div>`;$('#game').appendChild(m)}
function huntSet(c,k,d,on){S.hunt={on:!!on,c,k,d,n:0,g:0,acc:0};S.cur=`${c}장 ${k}스테이지`;S.curD=d;save(true);closeModal();go(SCENE,undefined,true);toast(on?`자동 사냥 시작 · ${c}장 ${k}`:'자동 사냥을 껐어요')}
setInterval(huntTick,1000);
{const _main=SCENES.main.html;SCENES.main.html=function(){let h=_main();if(!S.started)return h;h=h.replace(/\$\{S\.auto&&S\.cur[^`]*`/,'');h=h.replace(/<div class="glass" style="position:absolute;right:16px;top:74px;padding:6px 12px;font-size:15px;font-weight:800;z-index:6">● 자동 전투 중[^<]*<\/div>/,'');
 const mail=mailCount();return h+`<button id="mhunt" class="mhunt ${S.hunt&&S.hunt.on?'on':''}" onclick="huntOpen()">${huntChip()}</button><button class="mmail" onclick="mailOpen()">${AI('mail',34)}우편${mail?`<i>${mail}</i>`:''}</button>`}}

// ---------- 상점: 미끼 · 어망 확장 ----------
const NETUP=[[150,50000],[200,150000],[250,400000],[300,1000000]];
function baitBuy(n){const c=n*20;if(S.gold<c){lockMsg('골드가 부족해요');return}S.gold-=c;S.bait=(S.bait||0)+n;save(true);toast(`미끼 ${fmt(n)}개 샀어요`);go(SCENE,SCENE==='market'?'shop':undefined,true)}
function netUp(){fishInit();const cap=netCap();const nx=NETUP.find(x=>x[0]>cap);if(!nx){lockMsg('어망이 최대(300칸)예요');return}if(S.gold<nx[1]){lockMsg(`골드가 부족해요 (${fmt(nx[1])})`);return}S.gold-=nx[1];S.fish.cap=nx[0];save(true);toast(`어망 ${nx[0]}칸으로 늘렸어요`);go(SCENE,SCENE==='market'?'shop':undefined,true)}
{const _mk=SCENES.market.html;SCENES.market.html=function(t){let h=_mk(t);if(MKTAB!=='shop')return h;fishInit();const nx=NETUP.find(x=>x[0]>netCap());
 return h.replace('<div style="display:flex;gap:10px;margin-bottom:10px">',`<div class="baitrow"><span style="font-size:40px">🪱</span><div><b style="font-size:19px">미끼</b><div style="font-size:13px;color:#cfd6ff">언제나 개당 20골드 · 수량 제한 없음 · 한 번 걸릴 때 1개 · 보유 <b style="color:#ffe066">${fmt(S.bait||0)}</b></div></div>${[100,1000,5000].map(n=>`<button class="btn gold" onclick="baitBuy(${n})">${fmt(n)}개 · ${fmt(n*20)}</button>`).join('')}<div style="margin-left:auto;text-align:right"><b>어망 ${netCap()}칸</b><br>${nx?`<button class="btn green" onclick="netUp()">+50칸 · ${fmt(nx[1])}</button>`:'<span style="color:#ffe066">최대</span>'}</div></div><div style="display:flex;gap:10px;margin-bottom:10px">`)}}

// ---------- 부화소 신속 인큐베이터 (Lv35, 10칸 추가) ----------
{const _hh=SCENES.hatch.html;SCENES.hatch.html=function(){if(S.lab.lv>=35&&S.slots.length<15){while(S.slots.length<15)S.slots.push(null)}let h=_hh();if(S.slots.length>5){h=h.split('class="glass" style="flex:1;height:210px;').join('class="glass" style="width:148px;flex:none;height:190px;padding:6px;gap:2px;transform-origin:top;').replace('<div style="position:absolute;left:20px;right:20px;top:80px;display:flex;gap:12px">','<div class="htray">').replace('<div class="glass" style="position:absolute;left:20px;right:20px;top:310px;bottom:20px;padding:14px 16px">','<div class="glass" style="position:absolute;left:20px;right:20px;top:400px;bottom:14px;padding:12px 16px">').replace('max-height:310px','max-height:240px')}return h}}

// ---------- 해금 레벨 ----------
{const _ob=window.openBulk;window.openBulk=function(){if(S.lab.lv<8){lockMsg('일괄 놓아주기는 연구소장 Lv.8에 열려요');return}return _ob()}}
{const _go1=window.go;window.go=function(n,a,q){if(n==='friends'&&S&&S.started&&S.lab.lv<20){lockMsg('친구는 연구소장 Lv.20에 열려요');return}return _go1(n,a,q)}}

// ---------- 우편 ----------
let MAILDB=[],FRNAMES={};
const frName=id=>(FRNAMES[id]&&FRNAMES[id].name)||'친구';
function mailCount(){return (S.mail||[]).length+MAILDB.length}
async function mailFetch(){if(typeof DB==='undefined'||!DB||!MYID)return;try{const snap=await DB.collection('mail').where('to','==',MYID).get();const L=[];snap.forEach?snap.forEach(d=>L.push({id:d.id,...d.data()})):(snap.docs||[]).forEach(d=>L.push({id:d.id,...d.data()}));MAILDB=L;
 const ids=[...new Set(L.map(m=>m.from))].filter(x=>!FRNAMES[x]);if(ids.length&&USER){Object.assign(FRNAMES,await USER.profiles(ids))}if(SCENE==='main'){const b=$('.mmail');if(b)b.innerHTML=`${AI('mail',34)}우편${mailCount()?`<i>${mailCount()}</i>`:''}`}}catch(e){console.warn('mail',e)}}
setInterval(mailFetch,60000);setTimeout(mailFetch,4000);
function sysMail(title,rw){S.mail=S.mail||[];S.mail.push({id:'m'+Date.now().toString(36)+Math.floor(rnd()*1e4),t:Date.now(),title,rw})}
function mailOpen(){const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};const L=[...(S.mail||[]).map(x=>({...x,loc:1})),...MAILDB];
 m.innerHTML=`<div class="glass pop" style="width:640px;padding:22px"><div style="display:flex;align-items:center"><b style="font-size:24px">${AI('mail',30)} 우편함</b>${L.length>1?`<button class="btn gold" style="margin-left:auto" onclick="mailAll()">모두 받기</button>`:''}<button class="btn gray" style="margin-left:${L.length>1?'8px':'auto'}" onclick="closeModal()">닫기</button></div>
 <div class="scroll" style="max-height:480px;margin-top:12px;display:flex;flex-direction:column;gap:8px">${L.map(x=>{const t=x.loc?x.title:x.kind==='coop'?`${esc(frName(x.from))}님과 협동 믹스한 알`:`${esc(frName(x.from))}님이 보낸 알 선물`;const sub=x.loc?Object.entries(x.rw||{}).map(([k,v])=>`${RW[k]||k} ${fmt(v)}`).join(' · '):x.egg&&byId[x.egg.sid]?`${SN[byId[x.egg.sid].t]} ${SL(byId[x.egg.sid].t)} 알`:'';return `<div class="citem" style="padding:10px 12px"><span style="font-size:28px">${x.loc?'🎁':'🥚'}</span><div style="flex:1"><b>${t}</b><div style="font-size:14px;color:#ffe28a">${sub}</div></div><button class="btn gold" onclick="mailGet('${x.id}',${x.loc?1:0})">받기</button></div>`}).join('')||'<div style="color:#aab3d6;text-align:center;padding:30px">우편이 없어요</div>'}</div></div>`;$('#game').appendChild(m)}
async function mailGet(id,loc,quiet){if(loc){const x=S.mail.find(m=>m.id===id);if(!x)return;giveRw(x.rw||{});S.mail=S.mail.filter(m=>m.id!==id)}else{const x=MAILDB.find(m=>m.id===id);if(!x)return;MAILDB=MAILDB.filter(m=>m.id!==id);try{await DB.doc('mail/'+id).delete()}catch(e){}if(x.egg){const e={...x.egg,eid:'e'+Date.now().toString(36)+Math.floor(rnd()*1e6).toString(36),from:'gift'};S.eggs.push(e)}}
 save(true);if(!quiet){closeModal();toast('받았어요!');mailOpen();if(SCENE==='main')go('main',undefined,true)}}
async function mailAll(){const L=[...(S.mail||[]).map(x=>[x.id,1]),...MAILDB.map(x=>[x.id,0])];for(const [id,l] of L)await mailGet(id,l,true);closeModal();toast(`${L.length}개 받았어요`);go(SCENE,undefined,true)}
async function sendMail(to,kind,egg){if(typeof DB==='undefined'||!DB||!MYID){lockMsg('로그인한 상태에서만 보낼 수 있어요');return false}try{await DB.doc('mail/m'+Date.now().toString(36)+Math.floor(rnd()*1e6).toString(36)).set({to,from:MYID,kind,egg,t:Date.now()});return true}catch(e){console.warn(e);lockMsg('보내지 못했어요');return false}}

// ---------- 친구: 알 선물 · 대전 · 협동 믹스 ----------
async function friendsLoad(){if(typeof FRIENDS!=='undefined'&&FRIENDS&&FRIENDS.length)return FRIENDS;if(!DB)return [];try{const snap=await DB.collection('profiles').get();const docs=[];snap.forEach?snap.forEach(d=>docs.push({id:d.id,...d.data()})):(snap.docs||[]).forEach(d=>docs.push({id:d.id,...d.data()}));FRIENDS=docs;if(USER)Object.assign(FRNAMES,await USER.profiles(docs.map(d=>d.id)));return docs}catch(e){return []}}
async function giftPick(eid){if(S.lab.lv<20){lockMsg('친구 기능은 연구소장 Lv.20에 열려요');return}const F=(await friendsLoad()).filter(f=>f.id!==MYID);const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:460px;padding:22px"><b style="font-size:22px">누구에게 선물할까요?</b><div style="font-size:14px;color:#aab3d6;margin:4px 0 10px">알은 친구 우편함으로 가요 · 보내면 되돌릴 수 없어요</div>${F.map(f=>`<button class="btn" style="width:100%;margin-top:6px" onclick="giftSend('${eid}','${f.id}')">${esc(frName(f.id))} · Lv.${f.lab||1}</button>`).join('')||'<div style="color:#aab3d6">보낼 친구가 없어요</div>'}</div>`;$('#game').appendChild(m)}
async function giftSend(eid,to){const e=S.eggs.find(x=>x.eid===eid);if(!e)return;closeModal();if(await sendMail(to,'egg',e)){S.eggs=S.eggs.filter(x=>x.eid!==eid);save(true);toast(`${frName(to)}님에게 알을 보냈어요`);go(SCENE,undefined,true)}}
async function friendBattle(fid){const F=await friendsLoad();const f=F.find(x=>x.id===fid);if(!f||!(f.best||[]).length){lockMsg('친구의 편성을 불러오지 못했어요');return}
 const w=[f.best.map(b=>({sid:b.sid,lv:b.lv,d:{sid:b.sid,r:b.r||[1,1,1,1,1,1],g:b.g,comp:b.comp,pers:b.pers,lv:b.lv,aw:b.aw||0,awb:b.awb}}))];
 startCustom({mode:'pvp',k:fid,title:`친구 대전 · ${esc(frName(fid))}`,sub:`최강 편성 ${fmt(f.pw||0)}`,back:'friends',waves:w,emul:1/ENEMY_MULT,bg:'linear-gradient(180deg,#2f6b4a,#a8e6c1 52%,#6c9a6a 54%,#2a4a2a)',
  onWin(){S.daily.pvp=S.daily.pvp||{};if(!S.daily.pvp[fid]){S.daily.pvp[fid]=1;S.coin+=1;return [`${frName(fid)}님 편성에 승리!`,'오늘 첫 승리 · 연구 코인 1']}return [`${frName(fid)}님 편성에 승리!`]}},false)}
{const _sw=window.spawnWave;window.spawnWave=function(){if(B.def&&B.def.waves[B.wave-1].some(e=>e.d)){B.enemies=B.def.waves[B.wave-1].map(e=>mkUnit(e.sid,e.lv,'e',e.d||null,e.boss));emulApply(B.enemies);return}return _sw()}}
let COOPF=null;
async function coopStart(fid){if(S.lab.lv<20){lockMsg('협동 믹스는 연구소장 Lv.20에 열려요');return}initContent();if((S.daily.coop||0)>=10){lockMsg('협동 믹스는 하루 10번까지예요');return}const F=await friendsLoad();const f=F.find(x=>x.id===fid);if(!f)return;
 const A=byUid(MIXP.a);const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:720px;padding:22px"><div style="display:flex;align-items:center"><b style="font-size:22px">협동 믹스 · ${esc(frName(fid))}</b><button class="btn gray" style="margin-left:auto" onclick="closeModal()">닫기</button></div><div style="font-size:14px;color:#cfd6ff;margin:6px 0 10px">내 첫 부모 + 친구 드래곤(두 번째 부모) · 둥지는 내가 내요 · <b style="color:#8ce99a">둘 다 알을 받아요</b> (따로 뽑아요) · 오늘 ${S.daily.coop||0}/10</div>
 <div style="margin-bottom:8px">첫 부모: ${A?`<b>${esc(byId[A.sid].n)}</b> (${SN[byId[A.sid].t]})`:'<span style="color:#ff8787">믹스 연구소에서 첫 부모를 먼저 골라 주세요</span>'}</div>
 <div style="display:flex;gap:10px">${(f.best||[]).map((b,i)=>{const sp=byId[b.sid];if(!sp)return '';return `<button class="glass" style="flex:1;padding:8px;text-align:center" ${A?`onclick="coopMix('${fid}',${i})"`:''}><img src="${imgT(sp.id)}" style="width:120px;height:90px;object-fit:contain"><div><b>${esc(sp.n)}</b></div><div style="font-size:13px">${SN[sp.t]} · 성장 ${b.g}</div></button>`}).join('')}</div></div>`;$('#game').appendChild(m)}
async function coopMix(fid,i){const F=await friendsLoad();const f=F.find(x=>x.id===fid);const b=f.best[i];const tmp={uid:'__coop',sid:b.sid,r:b.r||[1,1,1,1,1,1],g:b.g,comp:b.comp,pers:b.pers,lv:b.lv,exp:0,tmp:1};S.dragons.push(tmp);const ob=MIXP.b;MIXP.b='__coop';
 const info=mixInfo();if(!info||info.err){S.dragons=S.dragons.filter(d=>d!==tmp);MIXP.b=ob;closeModal();lockMsg(info?info.err:'믹스할 수 없어요');return}if(S.nest<info.nest){S.dragons=S.dragons.filter(d=>d!==tmp);MIXP.b=ob;lockMsg('둥지가 부족해요');return}
 const e1=doMix(true);const keep={nest:S.nest,gnest:S.gnest,items:JSON.stringify(S.items)};const A=byUid(MIXP.a);const mc=A.mc,mt=A.mt,cm=S.cnt.mix;const e2=doMix(true);S.nest=keep.nest;S.gnest=keep.gnest;S.items=JSON.parse(keep.items);A.mc=mc;A.mt=mt;S.cnt.mix=cm;
 S.eggs=S.eggs.filter(e=>e!==e2);S.dragons=S.dragons.filter(d=>d!==tmp);MIXP.b=ob;closeModal();S.daily.coop=(S.daily.coop||0)+1;save(true);
 const ok=e2?await sendMail(fid,'coop',e2):false;toast(e1?`협동 믹스 완료! ${SN[byId[e1.sid].t]} 알을 받았어요${ok?` · ${frName(fid)}님에게도 알이 갔어요`:''}`:'믹스 실패');go(SCENE,undefined,true)}

// ---------- 레이드 (Lv30) ----------
const RAIDHP=8e5;function raidBoss(){const L=DR.filter(d=>d.t==='6성 신화+').sort((a,b)=>a.id<b.id?-1:1);return L[WEEK()%L.length]}
let RAIDD=null;
async function raidLoad(){RAIDD={rows:[],tot:0};try{if(DB){const snap=await DB.collection('raid').where('wk','==',WEEK()).get();const L=[];snap.forEach?snap.forEach(d=>L.push(d.data())):(snap.docs||[]).forEach(d=>L.push(d.data()));const ids=L.map(x=>x.uid).filter(x=>!FRNAMES[x]);if(ids.length&&USER)Object.assign(FRNAMES,await USER.profiles(ids));RAIDD.rows=L.sort((a,b)=>b.dmg-a.dmg);RAIDD.tot=L.reduce((a,x)=>a+x.dmg,0)}}catch(e){console.warn(e)}
 const mine=RAIDD.rows.find(r=>r.uid===MYID);if(!mine&&S.raid&&S.raid.wk===WEEK()){RAIDD.rows.push({uid:MYID,dmg:S.raid.dmg});RAIDD.tot+=S.raid.dmg}return RAIDD}
function raidRun(){if(S.lab.lv<30){lockMsg('레이드는 연구소장 Lv.30에 열려요');return}initContent();if((S.daily.raid||0)>=3){lockMsg('레이드 도전은 하루 3번이에요');return}const bs=raidBoss();
 startCustom({mode:'raid',k:'raid',title:`주간 레이드 · ${bs.n}`,sub:'60초 동안 최대한 많이',back:'raid',waves:[[{sid:bs.id,lv:120,boss:true}]],emul:1,limit:60,always:true,raidHp:40,bg:'linear-gradient(180deg,#3a1030,#8a3a5a 52%,#4a2030 54%,#1a0a14)',
  onWin(){const u=B.enemies[0];const dmg=Math.round(u.max-u.hp);S.daily.raid=(S.daily.raid||0)+1;if(!S.raid||S.raid.wk!==WEEK())S.raid={wk:WEEK(),dmg:0,n:0,claim:0};S.raid.dmg+=dmg;S.raid.n++;labExp(300);const g=Math.min(30000,Math.round(dmg*1.5));S.gold+=g;S.coin+=1;
   if(DB&&MYID){DB.doc('raid/'+WEEK()+'_'+MYID).set({uid:MYID,wk:WEEK(),dmg:S.raid.dmg,n:S.raid.n,t:Date.now()}).catch(()=>{})}return [`피해 ${fmt(dmg)}`,`골드 ${fmt(g)}`,'연구 코인 1',`이번 주 내 누적 ${fmt(S.raid.dmg)}`]},again(){return raidRun()}},false)}
{const _st=window.step;window.step=function(dt){const r=_st(dt);if(B&&!B.over&&B.def&&B.def.limit&&B.t>=B.def.limit)customEnd(true);return r}}
{const _ce=customEnd;customEnd=function(win){if(B.def&&B.def.always)win=true;return _ce(win)}}
{const _ea=emulApply;emulApply=function(L){_ea(L);if(B.def&&B.def.raidHp)L.forEach(u=>{u.max*=B.def.raidHp;u.hp=u.max;u.s[0]=u.max})}}
function raidClaim(){if(!RAIDD||RAIDD.tot<RAIDHP){lockMsg('아직 보스를 쓰러뜨리지 못했어요');return}if(!S.raid||S.raid.wk!==WEEK()||!S.raid.dmg){lockMsg('이번 주에 참여해야 받을 수 있어요');return}if(S.raid.claim){lockMsg('이미 받았어요');return}S.raid.claim=1;S.gnest+=1;S.coin+=10;save(true);toast('레이드 토벌 보상: 황금 둥지 1 · 연구 코인 10');go('raid',undefined,true)}
SCENES.raid={html(){initContent();const bs=raidBoss();const R=RAIDD||{rows:[],tot:0};const p=Math.min(100,R.tot/RAIDHP*100);
 return `<div style="position:absolute;inset:0;background:linear-gradient(#1a0a1466,#1a0a14aa),url(img/bg_raid.webp) center/cover"></div><button class="btn gray back" onclick="go('dungeon')">←</button><div class="title out">주간 레이드</div><div class="out" style="position:absolute;left:220px;top:28px;font-size:16px;color:#ffd6e7">친구들과 함께 한 주 동안 보스 체력을 깎아요 · 하루 3번 · 한 번 60초</div>
<img src="${imgT(bs.id)}" class="breath" style="position:absolute;left:60px;top:110px;${isz(bs,330,520,430)};filter:drop-shadow(0 0 30px #ff5a8a)">
<div class="glass" style="position:absolute;right:24px;top:84px;width:600px;bottom:20px;padding:16px 18px;display:flex;flex-direction:column"><b class="out" style="font-size:28px">${esc(bs.n)} <span style="font-size:16px">${SN[bs.t]} · Lv.120</span></b>
<div style="margin-top:8px;height:22px;border-radius:11px;background:#000a;overflow:hidden"><div style="width:${100-p}%;height:100%;background:linear-gradient(90deg,#ff4d6d,#ff9a3c)"></div></div><div style="font-size:14px;color:#cfd6ff;margin-top:4px">남은 체력 ${fmt(Math.max(0,RAIDHP-R.tot))} / ${fmt(RAIDHP)}${R.tot>=RAIDHP?' · <b style="color:#ffe066">토벌 성공!</b>':''}</div>
<div style="display:flex;gap:8px;margin-top:10px"><button class="btn gold" style="flex:2;font-size:22px" onclick="raidRun()">⚔ 도전 (${3-(S.daily.raid||0)}/3)</button><button class="btn green" style="flex:1" onclick="raidClaim()">토벌 보상</button></div>
<div style="font-size:13px;color:#aab3d6;margin-top:6px">도전마다 골드(피해×1.5, 최대 3만) · 연구 코인 1 · 토벌되면 참여자 모두 황금 둥지 1 · 코인 10</div>
<b style="margin-top:12px">이번 주 피해 순위</b><div class="scroll" style="flex:1;margin-top:6px;display:flex;flex-direction:column;gap:6px">${R.rows.map((r,i)=>`<div class="rkrow ${r.uid===MYID?'me':''}"><b>${i+1}</b><span>${r.uid===MYID?'나':esc(frName(r.uid))}</span><em>${fmt(r.dmg)}</em></div>`).join('')||'<div style="color:#aab3d6">아직 아무도 도전하지 않았어요</div>'}</div></div>`},
 async after(){if(!RAIDD||RAIDD.at!==WEEK()+'|'+Math.floor(Date.now()/30000)){await raidLoad();RAIDD.at=WEEK()+'|'+Math.floor(Date.now()/30000);if(SCENE==='raid')go('raid',undefined,true)}}};
{const _dh=SCENES.dungeon.html;SCENES.dungeon.html=function(){return _dh()+`<button class="raidbtn ${S.lab.lv>=30?'':'lk'}" onclick="${S.lab.lv>=30?"go('raid')":"lockMsg('레이드는 연구소장 Lv.30에 열려요')"}">${AI('raid',30)} 주간 레이드${S.lab.lv>=30?'':' · Lv.30'}</button>`}}
{const _ic=initContent;initContent=function(){_ic();if(S&&S.bait==null)S.bait=300;if(S&&!S.mail)S.mail=[]}}

Object.assign(FICO,{'안정 시약':'🧪','각성의 정수':'✨','돌파의 불씨':'🔥','비늘 조각':'🐉','촉매 상자':'📦','유인 향':'🌿','환원 구슬':'🔮'});

// ================= 최종 수정 2 =================
// ---------- 아이콘 ----------
const SVGI={
 '안정 시약':'<path d="M24 6h16v6l-2 2v10l14 22a6 6 0 0 1-5 9H17a6 6 0 0 1-5-9l14-22V14l-2-2z" fill="#bfe9ff" stroke="#1b2a4a" stroke-width="3"/><path d="M15 44h34l3 5a3 3 0 0 1-3 4H15a3 3 0 0 1-3-4z" fill="#4dc3ff"/><rect x="23" y="3" width="18" height="7" rx="2" fill="#b07a4a" stroke="#1b2a4a" stroke-width="3"/>',
 '각성의 정수':'<path d="M32 4C22 20 14 30 14 40a18 18 0 0 0 36 0C50 30 42 20 32 4z" fill="#b983ff" stroke="#1b2a4a" stroke-width="3"/><path d="M26 30c-4 6-5 10-4 14" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>',
 '돌파의 불씨':'<rect x="14" y="10" width="36" height="46" rx="8" fill="#7ad7d0" stroke="#1b2a4a" stroke-width="3"/><path d="M32 18c6 8 10 12 10 19a10 10 0 0 1-20 0c0-5 3-7 5-11 1 3 3 4 5 4 0-4-1-7 0-12z" fill="#ff9f43" stroke="#1b2a4a" stroke-width="2.5"/>',
 '비늘 조각':'<path d="M32 6 54 26 44 56 20 56 10 26z" fill="url(#rb)" stroke="#1b2a4a" stroke-width="3"/><path d="M32 6 30 30 44 56" stroke="#1b2a4a" stroke-width="2" fill="none"/><defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9fd0"/><stop offset=".5" stop-color="#9fe8ff"/><stop offset="1" stop-color="#c8a0ff"/></linearGradient></defs>',
 '환원 구슬':'<circle cx="32" cy="28" r="20" fill="#d6f4ff" stroke="#1b2a4a" stroke-width="3"/><path d="M22 28a10 10 0 0 1 18-6M42 28a10 10 0 0 1-18 6" stroke="#4dabf7" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M16 52h32l-4-8H20z" fill="#5fc9bd" stroke="#1b2a4a" stroke-width="3"/>',
 '유인 향':'<path d="M18 36h28l-4 18H22z" fill="#c8955a" stroke="#1b2a4a" stroke-width="3"/><path d="M26 32c-4-6 4-8 0-14M34 32c-4-6 4-8 0-14M42 30c-3-5 3-7 0-11" stroke="#69db7c" stroke-width="3" fill="none" stroke-linecap="round"/>',
 '촉매 상자':'<rect x="8" y="24" width="48" height="30" rx="5" fill="#2fa59a" stroke="#1b2a4a" stroke-width="3"/><path d="M6 24h52l-5-12H11z" fill="#4fd1c5" stroke="#1b2a4a" stroke-width="3"/><path d="M32 30l7 4v8l-7 4-7-4v-8z" fill="#ffd43b" stroke="#1b2a4a" stroke-width="2.5"/>',
 '미끼':'<rect x="12" y="28" width="40" height="26" rx="6" fill="#b07a4a" stroke="#1b2a4a" stroke-width="3"/><path d="M18 30c2-10 10-6 12-14 2 8 8 4 8 14" stroke="#ff8fab" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12 38h40" stroke="#1b2a4a" stroke-width="2"/>',
 '연구 코인':'<circle cx="32" cy="32" r="24" fill="#3aa0ff" stroke="#1b2a4a" stroke-width="3"/><circle cx="32" cy="32" r="17" fill="none" stroke="#ffd43b" stroke-width="3"/><path d="M32 20l4 8 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1z" fill="#fff"/>',
 '세트 촉매 묶음':'<path d="M22 8 38 17v18L22 44 6 35V17z" fill="#ff8a6a" stroke="#1b2a4a" stroke-width="3"/><path d="M42 20 58 29v18L42 56 26 47V29z" fill="#b983ff" stroke="#1b2a4a" stroke-width="3"/>',
 '경험치':'<circle cx="32" cy="32" r="24" fill="#7df5d6" stroke="#1b2a4a" stroke-width="3"/><text x="32" y="40" text-anchor="middle" font-size="20" font-weight="900" fill="#1b2a4a">EXP</text>'};
let svgI=(k,sz)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 64 64" style="vertical-align:middle;filter:drop-shadow(0 2px 2px #0007)">${SVGI[k]}</svg>`;
const _itIco0=itIco;itIco=function(nm,sz){if(FIMG[nm])return _itIco0(nm,sz);if(SVGI[nm])return svgI(nm,sz);if(nm.startsWith('세트 촉매 묶음'))return svgI('세트 촉매 묶음',sz);if(nm.startsWith('속성석:'))return stoneIco(nm.slice(4),sz);return svgI('촉매 상자',sz)};
function rwIcon(label,sz=24){const L=String(label);const m=[['황금 둥지',()=>`<img src="${UI('gnest')}" style="width:${sz}px">`],['둥지',()=>`<img src="${UI('nestc')}" style="width:${sz}px">`],['모래시계 조각',()=>itIco('모래시계 조각',sz)],['모래시계',()=>`<img src="${UI('hour')}" style="width:${sz}px">`],['골드',()=>`<img src="${UI('gold')}" style="width:${sz}px">`],['경험치',()=>svgI('경험치',sz)],['연구 코인',()=>svgI('연구 코인',sz)],['코인',()=>svgI('연구 코인',sz)],['흑진주',()=>itIco('흑진주',sz)],['큰진주',()=>itIco('큰진주',sz)],['진주',()=>itIco('진주',sz)],['오리하르콘',()=>itIco('오리하르콘 조각',sz)],['비늘 조각',()=>svgI('비늘 조각',sz)],['비늘',()=>itIco('태고의 비늘',sz)],['정수',()=>svgI('각성의 정수',sz)],['시약',()=>svgI('안정 시약',sz)],['불씨',()=>svgI('돌파의 불씨',sz)],['미끼',()=>svgI('미끼',sz)],['물고기',()=>fishIco((FG.find(g=>L.includes(g))||'일반'),sz)],['속성석',()=>stoneIco((ATTR8.find(a=>L.includes(a))||'바람'),sz)],['촉매 상자',()=>svgI('촉매 상자',sz)],['촉매',()=>catIco('#ffb020',sz)],['보주',()=>`<svg width="${sz}" height="${sz}" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#b983ff" stroke="#fff" stroke-width="3"/></svg>`],['알',()=>`<svg width="${sz}" height="${sz}" viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="13" ry="16" fill="#ffe7c7" stroke="#1b2a4a" stroke-width="3"/></svg>`]];for(const [k,f] of m)if(L.includes(k))return f();return ''}
const rwChips=list=>list.map(x=>{const t=String(x).replace(/<[^>]+>/g,'');const ic=rwIcon(t);return `<span class="rwc">${ic}${String(x)}</span>`}).join('');

// ---------- 시련 던전 6장 카드 ----------
const SDCARD={gold:'sd_gold',exp:'sd_exp',nest:'sd_nest',hour:'sd_hour',cat:'sd_cat',attrd:'sd_attrd'};let RESDV='grid';
const SDG=[{k:'gold',n:'골드 던전',lab:3},{k:'exp',n:'경험치 던전',lab:5},{k:'nest',n:'둥지 던전',lab:8},{k:'hour',n:'모래시계 던전',lab:10},{k:'cat',n:'촉매 던전',lab:15},{k:'attrd',n:'속성 던전',lab:18}];
function sdCardOpen(k){const g=SDG.find(x=>x.k===k);if(S.lab.lv<g.lab){lockMsg(`연구소장 Lv.${g.lab}에 개방됩니다`);return}if(k==='attrd'&&!S.prog['6-10']){lockMsg('메인 6장 이지를 깨면 열려요');return}RESDV='list';go('resd',k==='cat'?(SUBSEL[0]==='c'?SUBSEL:'c1'):k,true)}
{const _rs=SCENES.resd.html;SCENES.resd.html=function(sel){if(sel){SUBSEL=sel;RESDV='list'}if(RESDV==='grid'){return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#14304a,#0b1424)"></div><button class="btn gray back" onclick="go('dungeon')">←</button><div class="title out">시련 던전</div>
<div class="out" style="position:absolute;left:220px;top:28px;font-size:16px;color:#cfd6ff">단계 n = 메인 n장 이지 클리어 · 파티 전투력이 입장 기준 이상이어야 해요</div>
<div class="sdcg">${SDG.map(g=>{const op=S.lab.lv>=g.lab&&(g.k!=='attrd'||!!S.prog['6-10']);return `<button class="sdc ${op?'':'lk'}" onclick="sdCardOpen('${g.k}')"><img src="${UI(SDCARD[g.k])}"><div class="sdcb"><b>${g.n}</b>${op?'<em>입장 ›</em>':`<span>🔒 Lv.${g.lab} 개방${g.k==='attrd'?'<br>메인 6장 클리어':''}</span>`}</div></button>`}).join('')}</div>`}
 let h=_rs();h=h.replace(/<div class="sdgrid">[\s\S]*?<\/div>\n<div class="glass" style="position:absolute;left:600px;right:18px;top:80px;bottom:14px;/,`<div class="sdside"><img src="${sdSideImg()}"><div class="sdcb"><b>${SUBSEL[0]==='c'&&SUBSEL!=='attrd'?'촉매 던전':SUBD.find(x=>x.k===SUBSEL).n}</b></div>${SUBSEL[0]==='c'&&SUBSEL!=='attrd'?`<div class="cdtabs">${['c1','c2','c3'].map(c=>`<button class="${SUBSEL===c?'on':''}" style="--c:${CDUN[c].c}" onclick="go('resd','${c}',true)">${CDUN[c].n}</button>`).join('')}</div>`:''}<div class="ppw">내 파티 전투력 <b>${fmt(partyPow())}</b></div></div>\n<div class="glass" style="position:absolute;left:460px;right:18px;top:80px;bottom:14px;`);
 h=h.replace(`<button class="btn gray back" onclick="go('dungeon')">←</button><div class="title out">시련 던전</div>`,`<button class="btn gray back" onclick="RESDV='grid';go('resd',undefined,true)">←</button><div class="title out">시련 던전</div>`);return h}}

// ---------- 전투력 기준 ----------
const partyPow=()=>Math.round(S.party.map(byUid).filter(Boolean).reduce((a,d)=>a+power(stats(d)),0));
const recPow=T=>Math.round(22.2*Math.pow(Math.max(5,T),1.221)/50)*50;const entPow=r=>Math.round(r*.77/50)*50;
const SUBREC=[1300,1600,2000,2400,2700,3200,3600,4000,4400,4900];
function powReq(kind,n){const r=kind==='sub'?SUBREC[n-1]:kind==='attrd'?recPow(18+.82*n):kind==='tower'?recPow(20+1.6*n):kind==='etower'?recPow(10+.9*n):0;return [r,entPow(r)]}
function powLine(kind,n){const [r,e]=powReq(kind,n);const p=partyPow();return `<span class="pwl ${p<e?'no':p<r?'mid':'ok'}">권장 ${fmt(r)} · 입장 ${fmt(e)}</span>`}
function powGate(kind,n){const [r,e]=powReq(kind,n);const p=partyPow();if(p<e){lockMsg(`파티 전투력이 부족해요<br>입장 ${fmt(e)} 이상 필요 (지금 ${fmt(p)})`);return false}return true}
{const _sr=subRun;subRun=function(k,n,rep){if(!powGate(k==='attrd'?'attrd':'sub',n))return;return _sr(k,n,rep)}}
{const _tr=towerRun;towerRun=function(a){const f=(S.towers[a]||0)+1;if(f<=50&&S.lab.lv>=25&&!powGate('tower',f))return;return _tr(a)}}
{const _er=etowerRun;etowerRun=function(){initContent();if(S.lab.lv>=30&&!powGate('etower',S.etw.wf+1))return;return _er()}}
{const _rs2=SCENES.resd.html;SCENES.resd.html=function(sel){let h=_rs2(sel);return h.replace(/<b style="font-size:19px">(\d+)단계<\/b>/g,(m,n)=>m+' '+powLine('sub',+n)).replace(/<b style="font-size:19px">(\d+)층<\/b>/g,(m,n)=>m+' '+powLine('attrd',+n))}}
{const _at=SCENES.atower.html;SCENES.atower.html=function(sel){let h=_at(sel);const f=(S.towers[ATSEL]||0)+1;return h.replace(/⚔ (\d+)층 도전<\/button>/,(m)=>m+`<div style="text-align:center;margin-top:6px">${powLine('tower',f)} <span style="font-size:14px;color:#cfd6ff">내 파티 ${fmt(partyPow())}</span></div>`)}}
{const _et=SCENES.etower.html;SCENES.etower.html=function(){let h=_et();const f=S.etw.wf+1;return h.replace(/⚔ (\d+)층 도전<\/button>/,(m)=>m+`<div style="text-align:center;margin-top:6px">${powLine('etower',f)} <span style="font-size:14px;color:#cfd6ff">내 파티 ${fmt(partyPow())}</span></div>`)}}
function mainRec(c,k){const L=stageLv(c,k);const d=DF();if(k===10){const t=c<=6?.88:.88-.1*(c-6)/9;return recPow(L*t)}return recPow(L*(c<=10?.8:.78))}
function mainDrops(c,k){const d=DF(),D=T_DIFF[d];const first=!S.prog[pkey(c,k)];const L=[['골드',stageGold(c,k)],['경험치',fmt(stageExp(c,k))],['둥지',''],['모래시계',''],['진주','']];if(c>=3)L.push(['오리하르콘','']);if(c>=4&&S.lab.lv>=15)L.push(['촉매',''])
 return `<div class="drops">${L.map(([n,v])=>`<span title="${n}">${rwIcon(n,22)}${v?`<b>${v}</b>`:''}</span>`).join('')}${first?`<span class="fc">첫 클리어 ${rwIcon('골드',18)}${fmt(50*((c-1)*10+k))}${c<=3&&!d?` ${rwIcon('둥지',18)}1 ${rwIcon('모래시계',18)}2`:''}${k===10?' + 보스 보상':''}</span>`:''}</div>`}
{const _mp=SCENES.map.html;SCENES.map.html=function(){let h=_mp();if(!MAPPANEL)return h;const c=MAPCH;return h.replace(/<span style="font-size:14px;color:#aab3d6;font-weight:800">Lv\.(\d+)<\/span>/g,(m,lv)=>m).replace(/(<div class="strow[^"]*">)([\s\S]*?)(<div style="display:flex;gap:6px;margin-top:6px">)/g,(m,a,b,c2)=>{const km=b.match(/(\d+)스테이지|보스/);return m}).replace(/<div style="display:flex;gap:6px;margin-top:6px">/g,(()=>{let k=0;return m=>{k++;return `<div style="display:flex;align-items:center;gap:8px;margin:4px 0 2px"><span class="pwl ${partyPow()<mainRec(c,k)?'mid':'ok'}">권장 전투력 ${fmt(mainRec(c,k))}</span></div>${mainDrops(c,k)}`+m}})())}}

// ---------- 연구소장 레벨업 보상 ----------
const LABSP={5:{fish:['고급',10],coin:3},15:{set:2},20:{bait:1000,coin:5},25:{reag:3,stone:3},30:{gnest:1,coin:10},35:{ess:20},40:{scale:1,gnest:1},45:{set:4,reag:5},55:{ess:30,ember:1},60:{gnest:2,ldstone:1},65:{set:5,ori:30},70:{ess:40,reag:10},75:{scale:1,gnest:2},80:{orb:1,ori:50},85:{ess:50,ember:2},90:{scale:1,ldstone:2},95:{gnest:3,reag:15}};
const LABEGG={10:['4성 영웅',[3,4]],50:['4성 영웅+',[2,5]],100:['5성 전설+',[3,6]]};
function ldEgg(star,[g0,g1]){const L=DR.filter(d=>d.t===star&&LD2.includes(d.a));const sp=pick(L);let e;for(let i=0;i<600;i++){e=makeEgg(sp.id,{from:'gift'});const gi=G.indexOf(e.g);if(gi>=g0&&gi<=g1)break}
 const gi=G.indexOf(e.g);if(gi<g0||gi>g1){const tg=gi<g0?g0:g1;for(let i=0;i<2000;i++){const r=ST.map(()=>rollStat(tg,tg,1,null));if(G.indexOf(growthFrom(sp,r))===tg){e.r=r;e.comp=compGrade(sp,r);e.g=growthFrom(sp,r);break}}}e.once=1;return e}
function labReward(lv){const rw={},items=[];let egg=null;const half=lv<=10;rw.nest=half?5:10;rw.hour=half?10:20;if(lv%5===0){rw.nest+=20;rw.hour+=50}if(lv>=41){rw.coin=(rw.coin||0)+5;rw.ori=5}
 const sp=LABSP[lv];if(sp){if(sp.coin)rw.coin=(rw.coin||0)+sp.coin;if(sp.gnest)rw.gnest=sp.gnest;if(sp.reag)rw.reag=sp.reag;if(sp.ess)rw.ess=sp.ess;if(sp.scale)rw.scale=sp.scale;if(sp.ori)rw.ori=(rw.ori||0)+sp.ori;if(sp.orb)rw.orb=sp.orb;if(sp.ember)rw['돌파의 불씨']=sp.ember;if(sp.bait)rw.bait=sp.bait;if(sp.fish)rw['fish:'+sp.fish[0]]=sp.fish[1];if(sp.set)rw['세트 촉매 묶음:'+sp.set]=1;if(sp.stone)rw.stone=sp.stone;if(sp.ldstone)rw.ldstone=sp.ldstone}
 if(LABEGG[lv])egg=ldEgg(LABEGG[lv][0],LABEGG[lv][1]);S.mail=S.mail||[];S.mail.push({id:'lv'+lv+'_'+Date.now().toString(36),t:Date.now(),title:`연구소장 Lv.${lv} 달성 보상`,rw,egg});setTimeout(()=>toast(`Lv.${lv} 보상이 우편함에 도착했어요`),600)}
// 우편 보상 확장 (미끼 · 물고기 · 세트 촉매 묶음 · 속성석 · 알)
{const _gr=giveRw;giveRw=function(o,mul=1){const o2={};const got=[];for(const k in o){const v=Math.round(o[k]*mul);if(!v)continue;if(k==='bait'){S.bait=(S.bait||0)+v;got.push(`미끼 ${fmt(v)}`)}else if(k.startsWith('fish:')){fishAdd(k.slice(5),v);got.push(`${k.slice(5)} 물고기 ${v}`)}else if(k.startsWith('세트 촉매 묶음:')){itAdd(k,v);got.push(`세트 촉매 묶음(${k.split(':')[1]}성) ${v}`)}else if(k==='stone'){const a=pick(BASE6);itAdd('속성석:'+a,v);got.push(`${a} 속성석 ${v}`)}else if(k==='ldstone'){const a=pick(LD2);itAdd('속성석:'+a,v);got.push(`${a} 속성석 ${v}`)}else o2[k]=o[k]}return got.concat(_gr(o2,mul))}}
Object.assign(RW,{ess:'각성의 정수',ori:'오리하르콘 조각',orb:'환원 구슬',reag:'안정 시약',scale:'태고의 비늘',bait:'미끼'});
{const _mg=mailGet;mailGet=async function(id,loc,quiet){if(loc){const x=(S.mail||[]).find(m=>m.id===id);if(x&&x.egg){S.eggs.push({...x.egg,eid:'e'+Date.now().toString(36)+Math.floor(rnd()*1e6).toString(36)});x.egg=null;if(!quiet)toast('빛·어둠 알을 받았어요! (첫 부모 1회 한정)')}}return _mg(id,loc,quiet)}}
{const _mo=mailOpen;mailOpen=function(){_mo();const L=(S.mail||[]);document.querySelectorAll('.modal .citem').forEach((el,i)=>{const x=L[i];if(x&&x.egg){const sub=el.querySelector(':scope > div > div');if(sub)sub.innerHTML+=` · <b style="color:#ffe066">${SN[byId[x.egg.sid].t]} 빛·어둠 알</b>`}})}}
// 세트 촉매 묶음 열기
function setBundleOpen(k){const star=+k.split(':')[1];if(IT(k)<1)return;const two=Object.keys(CSET).filter(s=>CSET[s][0]===2),four=Object.keys(CSET).filter(s=>CSET[s][0]===4);let a=null,b=null;
 const m=document.createElement('div');m.className='modal';const draw=()=>{m.innerHTML=`<div class="glass pop" style="width:640px;padding:22px"><b style="font-size:22px">세트 촉매 묶음 · ${star}성 일반 2개</b><div style="font-size:14px;color:#aab3d6;margin:4px 0 10px">2세트용 1개와 4세트용 1개를 골라요 · 칸 번호는 랜덤</div>
 <b>2세트</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px">${two.map(s=>`<button class="chip ${a===s?'on':''}" data-a="${s}">${s} · ${CSET[s][1]}</button>`).join('')}</div>
 <b>4세트</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px">${four.map(s=>`<button class="chip ${b===s?'on':''}" data-b="${s}">${s} · ${CSET[s][1]}</button>`).join('')}</div>
 <div style="display:flex;gap:8px"><button class="btn gray" id="sbx">닫기</button><button class="btn gold" style="flex:1" id="sbo" ${a&&b?'':'disabled'}>받기</button></div></div>`;
  m.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{a=x.dataset.a;draw()});m.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{b=x.dataset.b;draw()});m.querySelector('#sbx').onclick=()=>m.remove();
  m.querySelector('#sbo').onclick=()=>{itAdd(k,-1);const c1=newCat(star,0,a),c2=newCat(star,0,b);save(true);m.remove();toast(`${catName(c1)} · ${catName(c2)} 받았어요`);go(SCENE,undefined,true)}};draw();$('#game').appendChild(m)}
{const _ip=itemPop;itemPop=function(k){if(k.startsWith('세트 촉매 묶음')){setBundleOpen(k);return}return _ip(k)}}
{const _bh=SCENES.bag.html;SCENES.bag.html=function(){let h=_bh();if(BAGTAB==='use'){const L=Object.keys(S.items).filter(k=>k.startsWith('세트 촉매 묶음')&&S.items[k]>0);if(L.length)h=h.replace('<div class="bsgrid">',`<div class="bsgrid">${L.map(k=>bagTile(svgI('세트 촉매 묶음',60),`세트 촉매 ${k.split(':')[1]}성`,`×${IT(k)}`,`itemPop('${k}')`,'#ffb020')).join('')}`).replace('<div class="lockbig" style="font-size:18px">가진 게 없어요</div>',`<div class="bsgrid">${L.map(k=>bagTile(svgI('세트 촉매 묶음',60),`세트 촉매 ${k.split(':')[1]}성`,`×${IT(k)}`,`itemPop('${k}')`,'#ffb020')).join('')}</div>`)}
 return h.replace(/<span style="font-size:48px">🪱<\/span>/,svgI('미끼',60)).replace(/<span style="font-size:48px">🌿<\/span>/,svgI('유인 향',60)).replace(/<span style="font-size:48px">🔮<\/span>/,svgI('환원 구슬',60)).replace(/<span style="font-size:48px">🔵<\/span>/,`<svg width="60" height="60" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#b983ff" stroke="#fff" stroke-width="3"/></svg>`)}}
// 첫 부모 1회 한정
{const _mc=mixCap;mixCap=function(d){return d.once?1:_mc(d)}}
{const _ms=mixSync;mixSync=function(d){if(d.once){if(d.mc==null)d.mc=1;d.mt=Date.now();return}return _ms(d)}}
{const _dc=dcard;dcard=function(d,on){let h=_dc(d,on);if(d.once)h=h.replace('<div class="in"','<div class="oncebadge">'+AI('once',18)+'1회</div><div class="in"');return h}}
{const _dt=SCENES.detail.html;SCENES.detail.html=function(uid){let h=_dt(uid);const d=byUid(uid);if(d&&d.once)h=h.replace('<div class="sweep"></div>','<div class="sweep"></div><div class="oncebadge big">'+AI('once',26)+' 첫 부모 1회 한정 · '+(d.mc===0?'사용함':'남음 1')+'</div>');return h}}
const rwLabel=k=>k.startsWith('fish:')?k.slice(5)+' 물고기':k.startsWith('세트 촉매 묶음:')?`세트 촉매 묶음 ${k.split(':')[1]}성`:k==='stone'?'기본 속성석':k==='ldstone'?'빛·어둠 속성석':RW[k]||k;
{const _mo2=mailOpen;mailOpen=function(){_mo2();const L=(S.mail||[]);document.querySelectorAll('.modal .citem').forEach((el,i)=>{const x=L[i];if(x&&x.rw){const sub=el.querySelector(':scope > div > div');if(sub)sub.innerHTML=rwChips(Object.entries(x.rw).map(([k,v])=>`${rwLabel(k)} ${fmt(v)}`))+(x.egg?` <b style="color:#ffe066">+ ${SN[byId[x.egg.sid].t]} 빛·어둠 알</b>`:'')}})}}
// 이미 오른 레벨 보상 한 번에 (기존 플레이어)
{const _ic2=initContent;initContent=function(){_ic2();if(!S||!S.started)return;if(S.labRw==null){S.labRw=1}if(S.lab.lv>S.labRw){const from=S.labRw+1,to=S.lab.lv;S.labRw=to;const sum={};let eggs=[];const keep=S.mail.length;for(let lv=from;lv<=to;lv++){labReward(lv)}const add=S.mail.splice(keep);add.forEach(m=>{for(const k in m.rw)sum[k]=(sum[k]||0)+m.rw[k];if(m.egg)eggs.push(m.egg)});
 S.mail.push({id:'lvsum'+Date.now().toString(36),t:Date.now(),title:`연구소장 Lv.${from}~${to} 지난 보상`,rw:sum,egg:eggs[0]||null});eggs.slice(1).forEach((e,i)=>S.mail.push({id:'lvegg'+i+Date.now().toString(36),t:Date.now(),title:'연구소장 레벨 보상 알',rw:{},egg:e}));save(true)}}}
{const _lr=labReward;labReward=function(lv){if(S.labRw!=null&&lv>S.labRw)S.labRw=lv;return _lr(lv)}}

// ================= 새 그림 연결 =================
function AI(k,sz){return UIP[k]?`<img class="aico" src="${UIP[k]}" style="width:${sz}px;height:${sz}px">`:''}
const SVG2AI={'안정 시약':'reag','각성의 정수':'ess','돌파의 불씨':'spark','비늘 조각':'scalep','환원 구슬':'rorb','유인 향':'lure','촉매 상자':'catbox','미끼':'bait','연구 코인':'coin','코인 조각':'coinp'};
{const _s=svgI;svgI=(k,sz)=>SVG2AI[k]&&UIP[SVG2AI[k]]?AI(SVG2AI[k],sz):_s(k,sz)}
{const _st=stoneIco;stoneIco=(a,s=34)=>UIP['st_'+a]?AI('st_'+a,s):_st(a,s)}
{const _ci=catIco;catIco=(c,s=40)=>UIP.catplate?`<img class="aico" src="${UIP.catplate}" style="width:${s}px;height:${s}px;filter:drop-shadow(0 0 ${Math.max(2,s/10)}px ${c}) drop-shadow(0 0 2px ${c})">`:_ci(c,s)}
function eggKey(L){return /빛|어둠|암/.test(L)?'egg5':/6성|신화|5성|전설/.test(L)?'egg4':/4성|영웅/.test(L)?'egg3':/3성|희귀/.test(L)?'egg2':/2성|고급/.test(L)?'egg1':'egg0'}
function orbKey(L){return /전설/.test(L)?'orb3':/영웅/.test(L)?'orb2':/희귀/.test(L)?'orb1':'orb0'}
{const _rw=rwIcon;rwIcon=function(label,sz=24){const L=String(label);if(L.includes('코인 조각'))return AI('coinp',sz);if(L.includes('보주'))return AI(orbKey(L),sz);if(/알($|\s|\(|·|×|\d)/.test(L)&&!L.includes('알림'))return AI(eggKey(L),sz);return _rw(label,sz)}}
function sdSideImg(){const m={c1:'img/bg_cfire.webp',c2:'img/bg_crock.webp',c3:'img/bg_cshadow.webp'};return m[SUBSEL]||UI(SDCARD[SUBSEL[0]==='c'&&SUBSEL!=='attrd'?'cat':SUBSEL])}
const BTI=[0,0,1,2,0,3,1,2,0,1,4];
const btBg=(c,i)=>`url(img/bt/c${Math.max(1,Math.min(15,c))}.webp) ${i*25}% 0/500% 100% no-repeat`;
{const _bb=battleBg;battleBg=function(){const d=B.def;if(!d)return btBg(B.c,BTI[B.k]||0);
 const fl=+((String(d.title||'').match(/(\d+)층/)||[])[1]||1);
 if(d.mode==='raid')return 'url(img/bg_raid.webp) center/cover';
 if(d.mode==='sub'){const m={c1:'bg_cfire',c2:'bg_crock',c3:'bg_cshadow'};if(m[d.k])return `url(img/${m[d.k]}.webp) center/cover`;
  if(d.k==='attrd')return btBg(((fl-1)%15)+1,4);return btBg(((d.n||1)-1)%15+1,(d.n||1)%3)}
 if(d.mode==='tower'||d.mode==='etower')return btBg(((fl-1)%15)+1,fl%10===0?4:fl%5===0?3:fl%3);
 if(d.mode==='pvp')return btBg(1,2);return _bb()}}

// ================= 9가지 추가 =================
// 1) 일일 퀘스트
const DQ=[['mix','믹스 3번',3],['hatch','알 5개 부화',5],['stage','스테이지 50판 (자동 사냥 포함)',50],['net','어망 수확 2번',2],['ref','상점 직접 갱신 1번',1]];
function dqSync(){S.cnt.stage=S.cnt.stage||0;S.cnt.net=S.cnt.net||0;S.cnt.ref=S.cnt.ref||0;const day=KST();if(!S.dq||S.dq.day!==day)S.dq={day,base:{mix:S.cnt.mix||0,hatch:S.cnt.hatch||0,stage:S.cnt.stage,net:S.cnt.net,ref:S.cnt.ref},got:{}};return S.dq}
function dqProg(k){const q=dqSync();return Math.max(0,(S.cnt[k]||0)-(q.base[k]||0))}
function dqDone(){return DQ.filter(([k,,n])=>dqProg(k)>=n).length}
function dqReady(){const q=dqSync();return DQ.filter(([k,,n])=>dqProg(k)>=n&&!q.got[k]).length}
function dqGet(k){const q=dqSync();if(k==='all'){let c=0;DQ.forEach(([kk,,n])=>{if(dqProg(kk)>=n&&!q.got[kk]){q.got[kk]=1;c++}});if(!c)return;S.coin+=c;toast(`연구 코인 ${c}개를 받았어요`)}else{const it=DQ.find(x=>x[0]===k);if(dqProg(k)<it[2]||q.got[k])return;q.got[k]=1;S.coin+=1;toast('연구 코인 1개를 받았어요')}save(true);closeModal();dqOpen();if(SCENE==='main')go('main')}
function dqOpen(){const q=dqSync();const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:600px;padding:22px"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:24px">📅 일일 퀘스트</b><span style="color:#aab3d6;font-size:14px">매일 0시 초기화 · 하나에 연구 코인 1 (모두 5)</span><button class="btn gray" style="margin-left:auto" onclick="closeModal()">닫기</button></div>
 ${DQ.map(([k,t,n])=>{const p=Math.min(n,dqProg(k)),ok=p>=n,got=q.got[k];return `<div class="dqrow ${got?'got':''}"><div style="flex:1"><b>${t}</b><div class="dqbar"><i style="width:${p/n*100}%"></i></div></div><span class="dqn">${p} / ${n}</span>${got?'<span class="dqok">받음</span>':`<button class="btn ${ok?'gold':'gray'}" ${ok?'':'disabled'} onclick="dqGet('${k}')">${AI('coin',22)} 1</button>`}</div>`}).join('')}
 <button class="btn gold" style="width:100%;margin-top:12px;font-size:19px" ${dqReady()?'':'disabled'} onclick="dqGet('all')">모두 받기</button></div>`;$('#game').appendChild(m)}
{const _eb=window.endBattle;window.endBattle=function(win){if(B&&!B.over&&!B.def){dqSync();S.cnt.stage++}return _eb(win)}}
{const _ho=huntOne;huntOne=function(){const r=_ho();if(r!==null){dqSync();S.cnt.stage++}return r}}
{const _fh=fishHarvest;window.fishHarvest=function(){dqSync();fishSync();const n=S.fish.n;const r=_fh.apply(this,arguments);if(n&&!S.fish.n)S.cnt.net++;return r}}
{const _sr=shopRef;window.shopRef=function(){dqSync();const b=S.daily.ref;const r=_sr();if(S.daily.ref>b)S.cnt.ref++;return r}}

// 6) 메인 파티 연출 + 가이드 손가락
const QPOS={hatch:[318,152],map:[700,118],dungeon:[700,118],mix:[1120,150],list:[1440,244]};
function partyFx(d){const sp=byId[d.sid];const c=AC[sp.a],sc=SC[sp.t],n=SNUM(sp.t)+(sp.t.includes('+')?1:0);
 return `<div class="pfx-pill" style="--c:${c}"></div><div class="pfx-circ" style="--c:${c}"><i></i></div>${Array.from({length:n},(_,i)=>`<b class="pfx-pt" style="--c:${sc};left:${15+((i*37)%70)}%;animation-delay:${(i*.37)%2.2}s;animation-duration:${1.8+(i%3)*.5}s"></b>`).join('')}`}
{const _m2=SCENES.main.html;SCENES.main.html=function(){let h=_m2();if(!S.started)return h;
 h=h.replace(/<button class="pdr" onclick="go\('detail','([^']+)'\)"([^>]*)>/g,(m,uid)=>{const d=byUid(uid);return d?m+partyFx(d):m});
 const q=QUESTS[S.quest];if(q){const t=(TUTMAP[S.quest]||['main'])[0];const p=QPOS[t];
  if(p)h=h.replace('background:url(img/mainbg.webp) 0 0/2160px 720px">',m=>m+`<div class="gfinger" style="left:${p[0]}px;top:${p[1]}px">👆</div>`)}
 else{const r=dqReady(),dn=dqDone();h+=`<button onclick="dqOpen()" class="mguide"><span style="font-size:40px;width:58px;text-align:center">📅</span><div><div style="font-size:13px;color:#ffe28a;font-weight:800">일일 퀘스트 ${dn}/5</div><div style="font-weight:900;font-size:15px">${r?`받을 보상 ${r}개!`:dn>=5?'오늘 다 했어요':DQ.find(([k,,n])=>dqProg(k)<n)[1]}</div><div style="font-size:13px;color:#8ce99a">보상 · 연구 코인 (하루 5)</div></div>${r?'<i class="dqdot"></i>':''}</button>`}
 return h}}

// 2) 상세 능력치 보강 + 잠금
function noCatStats(d){const keep=S.cats;S.cats=(S.cats||[]).filter(c=>c.on!==d.uid);const s=stats(d);S.cats=keep;return s}
{const _dt2=SCENES.detail.html;SCENES.detail.html=function(uid){let h=_dt2(uid);const d=byUid(uid);if(!d)return h;
 h=h.replace(/<button class="btn red" style="flex:\.8;font-size:17px" onclick="release\('[^']+'\)">놓아주기<\/button>/,m=>`<button class="btn ${d.lock?'gold':'gray'}" style="flex:.9;font-size:15px;white-space:nowrap;padding-left:8px;padding-right:8px" onclick="toggleLock('${uid}')">${d.lock?'🔒 잠김':'🔓 잠금'}</button>`+(d.lock?'':m));
 if(DTAB==='stat'){const st=stats(d),nc=noCatStats(d),s100=stats(d,100).map((v,i)=>v+(d.awb?d.awb[i]:0));const u=mkUnit(d.sid,d.lv,'a',d);
  const strip=`<div class="dxtra"><div class="dxrow"><b style="color:#ffe28a">Lv.100 예상</b>${ST.map((n,i)=>`<span><em style="color:${STC[n]}">${n}</em>${fmt(Math.round(s100[i]))}</span>`).join('')}</div>
<div class="dxrow"><b style="color:#8ce99a">촉매·보주 더한 값</b>${ST.map((n,i)=>{const v=Math.round(st[i]-nc[i]);return `<span><em style="color:${STC[n]}">${n}</em><i style="color:${v>0?'#69db7c':'#ffffff55'}">${v>0?'+'+fmt(v):'-'}</i></span>`}).join('')}</div>
<div class="dxrow"><b style="color:#cfd6ff">전투 보조</b><span><em>치명</em>${Math.round(u.cr)}%</span><span><em>치명 피해</em>+${Math.round(u.cdm)}%</span><span><em>효과 적중</em>${Math.round(u.hit)}%</span><span><em>효과 저항</em>${Math.round(u.res)}%</span>${(d.ex||[]).some(Boolean)?`<span><em style="color:#c77dff">EX</em>${ST.filter((_,i)=>d.ex[i]).join('·')}</span>`:''}</div></div>`;
  h=h.replace('</table>','</table>'+strip)}
 return h}}
function toggleLock(uid){const d=byUid(uid);d.lock=!d.lock;save(true);toast(d.lock?'잠갔어요 · 놓아주기와 일괄 놓아주기에서 빠져요':'잠금을 풀었어요');go('detail',uid,true)}
{const _rl=release;window.release=function(uid){const d=byUid(uid);if(d&&d.lock){lockMsg('잠긴 드래곤은 놓아줄 수 없어요');return}return _rl(uid)}}

// 7) EX 등급 · 각성한 SS 드래곤만, 능력치마다 1%
GC.EX='#7b2cbf';
// EX는 종합 자질 전용 (능력치별 자질은 SSS까지)
{const _aw=doAwaken;window.doAwaken=function(uid){const d=byUid(uid);const wasSS=d&&d.g==='SS';const aw0=d&&d.aw;_aw(uid);const d2=byUid(uid);if(!d2||d2.aw===aw0||!wasSS)return;let got=[];d2.ex=d2.ex||[0,0,0,0,0,0];
 d2.r=d2.r.map((r,i)=>{if(!d2.ex[i]&&rnd()<.01){d2.ex[i]=1;got.push(ST[i]);return 1.34}return d2.ex[i]?Math.max(r,1.34):r});if(got.length){d2.comp=compGrade(byId[d2.sid],d2.r);save(true);toast(`✦ EX 자질 각성! ${got.join('·')}`);go('detail',uid,true)}}}

// 3) 스테이지 정보
function stageOdds(c,k){const ch=CH[c-1];if(k===10){const b=byName[ch.boss];return [[b,100]]}const out=new Map();const tot=ch.stars.reduce((a,b)=>a+b[1],0);
 ch.stars.forEach(([st,w])=>{let L=DR.filter(d=>d.t===st&&ch.a.includes(d.a));if(!L.length)L=DR.filter(d=>d.t===st);L.forEach(d=>out.set(d,(out.get(d)||0)+w/tot/L.length*100))});
 return [...out.entries()].sort((a,b)=>b[1]-a[1])}
function stInfo(c,k){const d=DF(),D=T_DIFF[d];const L=stageOdds(c,k);const maru=k===10&&byName[CH[c-1].boss].mr;const cp=k===10?(maru?.1:1):(d>=2?5:3);const key=pkey(c,k);const best=(S.best&&S.best[key])||S.prog[key];
 const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:720px;padding:22px"><div style="display:flex;align-items:center;gap:10px"><b style="font-size:23px">${c}장 ${k===10?'보스':k+'스테이지'} · ${D.n}</b><span style="color:#aab3d6">Lv.${stageLv(c,k)}</span><button class="btn gray" style="margin-left:auto" onclick="closeModal()">닫기</button></div>
 <div style="display:flex;gap:10px;margin:10px 0;flex-wrap:wrap"><span class="ichip">포획 기회 ${cp}%${typeof LURE!=='undefined'&&LURE>0?' (유인 향 ×2)':''}</span><span class="ichip">야생 자질 ${G[D.cap[0]]} ~ ${G[D.cap[1]]}</span><span class="ichip">최고 기록 ${best?(+best).toFixed(1)+'초':'없음'}</span>${k===5?'<span class="ichip" style="color:#ffb020">마지막 웨이브 정예 중간보스</span>':''}</div>
 <div class="scroll" style="max-height:440px"><div class="oddgrid">${L.map(([sp,p])=>`<div class="odd"><img src="${faceImg(sp.id)}"><div><b>${esc(sp.n)}</b><small>${SN[sp.t]} ${sp.a}</small></div><span class="op">${p<1?p.toFixed(2):p.toFixed(1)}%</span><span class="oc">포획 ${capRate(sp)}%</span></div>`).join('')}</div></div>
 <div style="font-size:13px;color:#aab3d6;margin-top:8px">등장 % = 한 자리에 그 드래곤이 나올 확률 · 포획 % = 포획 기회가 왔을 때 성공 확률</div></div>`;$('#game').appendChild(m)}
{const _mp2=SCENES.map.html;SCENES.map.html=function(){let h=_mp2();if(!MAPPANEL)return h;let k=0;const c=MAPCH;return h.replace(/<span class="pwl /g,m=>{k++;return `<button class="ibtn" onclick="event.stopPropagation();stInfo(${c},${k})">ⓘ 정보</button>`+m})}}
{const _eb2=window.endBattle;window.endBattle=function(win){if(B&&!B.over&&!B.def&&win){S.best=S.best||{};const key=pkey(B.c,B.k,B.d);S.best[key]=Math.min(S.best[key]||1e9,B.t)}return _eb2(win)}}

// 4) 전투 · 행동 순서 바 + 상태 남은 초
const STN2={stun:['기절','#fab005'],burn:['화상','#ff6b6b'],poison:['중독','#9775fa'],slow:['감속','#4dabf7']};
window.refreshSt=function(u){const el=document.getElementById(u.id);if(!el)return;const t=el.querySelector('.stt');if(!t)return;t.innerHTML=Object.keys(u.st).filter(k=>STN2[k]).map(k=>`<span class="stb" style="background:${STN2[k][1]}">${STN2[k][0]} ${Math.ceil(u.st[k])}</span>`).join('')};
function aoDraw(){const el=document.getElementById('aobar');if(!el||!B)return;const all=[...B.allies,...B.enemies].filter(u=>u.alive);
 const L=all.map(u=>({u,t:u.st.stun?u.next+u.st.stun:u.next/(u.st.slow?.7:1)})).sort((a,b)=>a.t-b.t).slice(0,8);
 el.innerHTML='<span class="aol">다음 행동</span>'+L.map((x,i)=>`<div class="aou ${x.u.side==='a'?'al':'en'} ${i===0?'now':''}"><img src="${faceImg(x.u.sp.id)}"></div>`).join('')}
{const _st2=window.step;window.step=function(dt){const r=_st2(dt);if(B&&!B.over){B.aoT=(B.aoT||0)+dt;if(B.aoT>=.25){B.aoT=0;aoDraw();[...B.allies,...B.enemies].forEach(u=>{if(u.alive&&Object.keys(u.st).length)refreshSt(u)})}}return r}}
{const _bh=SCENES.battle.html;SCENES.battle.html=function(){return _bh()+'<div id="aobar"></div>'}}

// 5) 도감 · 점프 바 + 카드 기울기
function dexJump(id){const e=document.getElementById(id);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})}
{const _dx=SCENES.dex.html;SCENES.dex.html=function(o){let h=_dx(o);const secs=STARS.slice().reverse().filter(t=>h.includes(`id="sec${t[0]}${t.includes('+')?'p':''}"`));
 return h+`<div class="djump">${secs.map(t=>`<button style="--c:${SC[t]}" onclick="dexJump('sec${t[0]}${t.includes('+')?'p':''}')">${t[0]}${t.includes('+')?'+':''}</button>`).join('')}</div>`}}
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.grid5 .dcard.big');document.querySelectorAll('.dcard.tilt').forEach(x=>{if(x!==c){x.classList.remove('tilt');x.style.transform=''}});if(!c)return;const r=c.getBoundingClientRect();const px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;c.classList.add('tilt');c.style.transform=`perspective(500px) rotateY(${(px-.5)*18}deg) rotateX(${(.5-py)*18}deg) scale(1.04)`;c.style.setProperty('--sx',(px*100)+'%');c.style.setProperty('--sy',(py*100)+'%')});

// 9) 부화소 · 칸마다 모래시계 정하기 + 일괄 창
const HG={};const HGM=20*60000;
function hgNeed(i){const x=S.slots[i];if(!x)return 0;return Math.ceil(Math.max(0,x.start+x.dur*60000-Date.now())/HGM)}
function hgPick(i,left){const need=Math.ceil(left/HGM);const n=Math.min(HG[i]||1,need,Math.max(1,S.hour));HG[i]=n;
 return `<div class="hgp"><button onclick="hgAdj(${i},-1)">−</button><b id="hgn${i}">${n}</b><button onclick="hgAdj(${i},1)">+</button><button class="mx" onclick="hgAdj(${i},999)">최대</button><button class="go" onclick="hgUse(${i})">${UI?`<img src="${UI('hour')}">`:''}쓰기</button></div><div class="hgt" id="hgt${i}">${hgTxt(i,n)}</div>`}
function hgTxt(i,n){const x=S.slots[i];const left=Math.max(0,x.start+x.dur*60000-Date.now()-n*HGM);return left<=0?'<span style="color:#8ce99a">바로 부화!</span>':`남는 시간 ${tleft(left)}`}
function hgAdj(i,dv){const need=hgNeed(i);const n=Math.max(1,Math.min(need,S.hour,(HG[i]||1)+dv));HG[i]=n;const b=$('#hgn'+i),t=$('#hgt'+i);if(b)b.textContent=n;if(t)t.innerHTML=hgTxt(i,n)}
function hgUse(i){const n=Math.min(HG[i]||1,hgNeed(i),S.hour);if(n<=0){toast(S.hour?'기다리는 알이 없어요':'모래시계가 없어요');return}S.hour-=n;S.slots[i].start-=n*HGM;HG[i]=1;save();go('hatch');toast(`모래시계 ${n}개를 썼어요`)}
window.hourAll=function(){const W=S.slots.map((x,i)=>({i,n:hgNeed(i)})).filter(o=>o.n>0).sort((a,b)=>a.n-b.n);if(!W.length){toast('기다리는 알이 없어요');return}const need=W.reduce((a,o)=>a+o.n,0),M=S.hour;
 let body;if(M>=need)body=`<div class="hgbig">모두 부화하려면 <b>${need}개</b> 필요 · 보유 ${M}개</div><div style="color:#8ce99a;margin-top:6px">${need}개를 쓰면 알 ${W.length}개가 바로 부화해요</div>`;
 else{let left=M,k=0,rest=0;for(const o of W){if(left>=o.n){left-=o.n;k++}else{rest=o;break}}const nxt=W[k];const rem=nxt?(nxt.n-left)*HGM:0;
  body=`<div class="hgbig">모두 부화하려면 <b>${need}개</b> 필요 · 보유 <b style="color:#ff8787">${M}개</b></div><div style="margin-top:8px;color:#cfd6ff;line-height:1.6">빨리 끝나는 알부터 채우면<br><b style="color:#8ce99a">${M}개 쓰면 알 ${k}개 부화</b>${nxt?` · 다음 알은 ${left}개 들어가서 약 ${tleft(rem)} 남아요`:''}</div>`}
 const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:520px;padding:24px;text-align:center"><b style="font-size:23px">${UI?`<img src="${UI('hour')}" style="width:30px;vertical-align:middle">`:''} 모래시계 일괄</b><div style="margin-top:12px">${body}</div>
 <div style="display:flex;gap:10px;margin-top:18px"><button class="btn gray" style="flex:1" onclick="closeModal()">직접 정하기</button><button class="btn gold" style="flex:1.4;font-size:19px" ${M?'':'disabled'} onclick="hgAll()">${Math.min(M,need)}개 쓰기</button></div></div>`;$('#game').appendChild(m)};
function hgAll(){const W=S.slots.map((x,i)=>({i,n:hgNeed(i)})).filter(o=>o.n>0).sort((a,b)=>a.n-b.n);let used=0;for(const o of W){const k=Math.min(o.n,S.hour);if(!k)break;S.hour-=k;used+=k;S.slots[o.i].start-=k*HGM}closeModal();save();go('hatch');toast(`모래시계 ${used}개를 썼어요`)}

// 8) 믹스 게이지 5칸
const _dm0=window.doMix;
function gPlan(e,info){const stars=info.stars||MIXSTAR,row=info.row;const sp=byId[e.sid];let ri=stars.indexOf(sp.t);if(ri<0)ri=stars.length-1;let mi=0;row.forEach((p,i)=>{if(p>row[mi])mi=i});
 const P=x=>row.reduce((a,p,i)=>a+(i>=x?p:0),0);const tot=P(0)||1;const cond=(a,b)=>{const pb=P(b);return pb>0?P(a)/pb*100:0};
 const ch=[100,100,P(mi)/tot*100,cond(mi+1,mi),cond(mi+2,mi+1),cond(mi+3,mi+2)];const g=ri<mi?2:Math.min(5,3+ri-mi);const gold=ri-mi>=3||SNUM(sp.t)===7;return {sp,g,gold,ch}}
function gHtml(pl,small){return `<div class="gbox ${small?'sm':''}"><div class="gegg"><img class="geimg" src="${UIP.egg0||''}"><div class="ghint"></div></div><div class="ggs">${[0,1,2,3,4].map(i=>`<div class="gg"><div class="gf"></div>${small?'':`<small>${i<2?'':Math.round(pl.ch[i])+'%'}</small>`}</div>`).join('')}</div><div class="gres"></div></div>`}
function gReveal(box,pl,e,hint){const sp=pl.sp;const eg=box.querySelector('.gegg');box.classList.add('done');if(pl.gold)box.classList.add('gold');
 eg.innerHTML=eggSvg(sp,'pop',box.classList.contains('sm')?.8:1.25);box.querySelector('.gres').innerHTML=`<b>${SN[sp.t]} ${SL(sp.t)} 알</b>${e.pers?'<span class="pq">성격 ?</span>':''}`}
function gRun(box,pl,e,speed,T){const gs=[...box.querySelectorAll('.gg')];let t=0;const at=(ms,f)=>T.push(setTimeout(f,ms));
 for(let n=0;n<pl.g;n++){const d=(n<3?500:800)*speed;const gi=n;at(t,()=>{const f=gs[gi].querySelector('.gf');f.style.transition=`width ${d}ms ${gi>=3?'cubic-bezier(.5,0,.9,.6)':'linear'}`;f.style.width='100%';if(gi>=3)box.classList.add('tense')});t+=d;at(t,()=>{gs[gi].classList.add('ok')});t+=80*speed}
 if(pl.g<5){const gi=pl.g;const to=80+Math.random()*15;at(t,()=>{const f=gs[gi].querySelector('.gf');f.style.transition=`width ${700*speed}ms cubic-bezier(.2,.8,.4,1)`;f.style.width=to+'%'});t+=760*speed;at(t,()=>{gs[gi].classList.add('fail');const f=gs[gi].querySelector('.gf');f.style.transition=`width ${300*speed}ms ease-in`;f.style.width='0%'});t+=380*speed}
 if(pl.gold){at(t,()=>box.classList.add('burst'));t+=700*speed}
 at(t,()=>{box.classList.remove('tense');box.classList.add('glow');const h=box.querySelector('.ghint');const a=pl.sp.a;h.className='ghint '+(a==='빛'?'hl':a==='어둠'?'hd':'hb');h.style.setProperty('--c',AC[a])});t+=600*speed;
 at(t,()=>gReveal(box,pl,e,true));return t}
function mixGauge(eggs,info,multi){const pls=eggs.map(e=>gPlan(e,info));const m=document.createElement('div');m.className='modal';m.style.background='rgba(3,4,12,.88)';const T=[];
 m.innerHTML=`<div class="glass pop gwrap ${multi?'multi':''}"><div style="color:#ffe28a;font-weight:900;font-size:20px;margin-bottom:10px">${multi?`믹스 ${eggs.length}번`:'믹스 중…'}</div><div class="grow">${pls.map(p=>gHtml(p,multi)).join('')}</div>
 <div class="gbtns"><button class="btn gray gskip">건너뛰기 ▶▶</button></div></div>`;$('#game').appendChild(m);
 const boxes=[...m.querySelectorAll('.gbox')];let end=0;boxes.forEach((b,i)=>{end=Math.max(end,gRun(b,pls[i],eggs[i],multi?.45:1,T))});
 const fin=()=>{T.forEach(clearTimeout);boxes.forEach((b,i)=>{if(!b.classList.contains('done')){b.querySelectorAll('.gg').forEach((g,n)=>{const f=g.querySelector('.gf');f.style.transition='none';f.style.width=n<pls[i].g?'100%':'0%';if(n<pls[i].g)g.classList.add('ok')});gReveal(b,pls[i],eggs[i],false)}});
  const e=eggs[0];m.querySelector('.gbtns').innerHTML=multi?`<button class="btn gray" onclick="closeModal();go('mix')">닫기</button><button class="btn gold" onclick="closeModal();fillAll();go('hatch')">부화소에 모두 넣기</button>`:`<div style="color:#aab3d6;font-size:15px;width:100%;margin-bottom:8px">부화 시간 ${tleft(e.dur*60000)} · 자질은 부화할 때 공개</div><button class="btn gray" onclick="closeModal();go('mix')">닫기</button><button class="btn" onclick="closeModal();doMix()">같은 부모로 한 번 더</button><button class="btn gold" onclick="closeModal();go('hatch')">부화소로</button>`};
 m.querySelector('.gskip').onclick=fin;T.push(setTimeout(fin,end+250))}
window.doMix=function(quiet){if(quiet)return _dm0(true);const info=mixInfo();const e=_dm0(true);if(!e)return;save(true);questCheck();mixGauge([e],info,false)};
window.mixMany=function(n){const info=mixInfo();if(!info||info.err)return;const res=[];for(let k=0;k<n&&S.nest>=info.nest&&mixLeft(byUid(MIXP.a))>0;k++){const e=_dm0(true);if(!e)break;res.push(e)}closeModal();save(true);questCheck();if(res.length)mixGauge(res,info,true)};

// ================= 원화 2탄 (49~114) =================
// 배경 스프라이트: bg2a = 49~56, bg2b = 57~64 (4×2)
const BG2={nest:0,dex:1,hatch:2,mix:3,friend:4,prof:5,atower:6,etower:7};
const A8I={불:0,물:1,풀:2,바람:3,바위:4,전기:5,빛:6,어둠:7};
function bg2(sheet,i,dim=.35){return `linear-gradient(rgba(8,12,32,${dim}),rgba(8,12,32,${dim+.2})),url(img/${sheet}.webp) ${(i%4)*100/3}% ${Math.floor(i/4)*100}%/400% 200% no-repeat`}
function sceneBg(h,i,dim){return h.replace(/^<div style="position:absolute;inset:0;background:[^"]*"/,`<div style="position:absolute;inset:0;background:${bg2('bg2a',i,dim)}"`)}
[['list','nest'],['dex','dex'],['hatch','hatch'],['mix','mix'],['mixpick','mix'],['friends','friend']].forEach(([sc,k])=>{if(!SCENES[sc])return;const _h=SCENES[sc].html;SCENES[sc].html=function(){return sceneBg(_h.apply(this,arguments),BG2[k])}});
{const _a=SCENES.atower.html;SCENES.atower.html=function(){return _a.apply(this,arguments).replace(/<img src="img\/dg_attr\.webp"[^>]*>/,`<div style="position:absolute;inset:0;background:${bg2('bg2a',6,.1)}"></div>`)}}
{const _e=SCENES.etower.html;SCENES.etower.html=function(){return _e.apply(this,arguments).replace(/<img src="img\/dg_tower\.webp"[^>]*>/,`<div style="position:absolute;inset:0;background:${bg2('bg2a',7,.1)}"></div>`)}}
{const _bb3=battleBg;battleBg=function(){const d=B.def;if(d&&d.mode==='tower'&&A8I[d.attr]!=null){const i=A8I[d.attr];return `url(img/bg2b.webp) ${(i%4)*100/3}% ${Math.floor(i/4)*100}%/400% 200% no-repeat`}return _bb3()}}
{const _op=openProfile;window.openProfile=function(){_op.apply(this,arguments);const g=document.querySelector('#game .modal:last-child .glass');if(g){g.style.background=bg2('bg2a',5,.45);g.style.borderImageSlice='60';g.style.borderRadius='18px'}}}
{const _mo=mailOpen;window.mailOpen=function(){_mo.apply(this,arguments);const g=document.querySelector('#game .modal:last-child .glass');if(g){g.style.background=bg2('bg2a',4,.5);g.style.borderImageSlice='60';g.style.borderRadius='18px'}}}

// 등급 표시 65~76
const GCOL={F:'#b4bac6',E:'#b4bac6',D:'#b4bac6',C:'#a9e34b',B:'#ffffff',A:'#4dabf7',S:'#ff922b','S+':'#f783ac',SS:'#f783ac','SS+':'#ffd43b',SSS:'#ffd43b',EX:'#c9a7ff'};
gr=(g,s=24)=>{const im=UIP['gm_'+g];return `<span class="gm ${g==='EX'?'ex':''}" style="--s:${s}px;color:${GCOL[g]||'#fff'}">${im?`<img src="${im}">`:''}<b style="font-size:${Math.round(s*(g.length>2?.56:g.length>1?.68:.82))}px">${g}</b></span>`};
// EX는 각성 개체의 종합 자질 전용 · 각성한 SS 개체의 종합 자질에 EX 능력치가 있으면 EX
{const _cg=compGrade;window.compGrade=function(sp,r){const g=_cg(sp,r);return (r&&r.some(v=>v>1.305))?'EX':g}}

// 속성 문장 87~94
ai=(a,s=24)=>UIP['em_'+a]?`<img class="aem" src="${UIP['em_'+a]}" style="width:${s}px;height:${s}px">`:'';

// 카드 틀 77~86 · 둥지·도감
const STL={'1성 일반':'일반','2성 고급':'고급','3성 희귀':'희귀','4성 영웅':'영웅','4성 영웅+':'영웅+','5성 전설':'전설','5성 전설+':'전설+','6성 신화':'신화','6성 신화+':'신화+','7성 태초':'태초'};
function cardShell(sp,inner,on,extra=''){const t=sp.t;return `<div class="dcard big fcard ${SNUM(t)===7?'t7':''}" onclick="${on}" style="--sc:${SC[t]};--ac:${AC[sp.a]}" ${extra}><div class="fin">${inner}</div><img class="fframe" src="${UIP['cf_'+t]||''}"></div>`}
function cardStar(sp){return `<div class="fstar" style="color:${SC[sp.t]}">${ai(sp.a,22)}★${SNUM(sp.t)} ${STL[sp.t]||''}</div>`}
function cardArt(sp,dark){return `<div class="fart"><img src="${imgT(sp.id)}" decoding="async" loading="lazy" style="${dark?'filter:brightness(0) opacity(.35)':''}"></div>`}
dcard=function(d,on){const sp=byId[d.sid];const inP=S.party.includes(d.uid),trip=S.trip===d.uid;
 const inner=`${cardStar(sp)}<div class="fgr"><small>성장</small>${grw(d.g,30)}</div>${cardArt(sp)}
 <div class="fname"><b>${esc(sp.n)}</b><span>Lv.${d.lv}</span></div><div class="fline"></div><div class="fbot"><span class="fq">자질 ${gr(d.comp,22)}</span><span class="fpw"><small>전투력</small>${fmt(power(stats(d)))}</span></div>
 ${inP||trip||d.lock||d.once?`<div class="fbadges">${inP?'<i class="fb p">파티</i>':''}${trip?'<i class="fb t">견학</i>':''}${d.once?`<i class="fb o">${AI('once',14)}1회</i>`:''}${d.lock?`<img class="flock" src="${UIP.lock}">`:''}</div>`:''}`;
 return cardShell(sp,inner,on||`go('detail','${d.uid}')`)};
function dexCardH(sp,r,t,owner){const inner=`${cardStar(sp)}<div class="fgr"><small>성장</small>${grw(r.g,30)}</div>${cardArt(sp)}<div class="fname"><b>${esc(sp.n)}</b><span>Lv.${r.lv}</span></div><div class="fline"></div><div class="fbot"><span class="fq">자질 ${gr(r.comp||r.g,22)}</span><span class="fpw"><small>전투력</small>${fmt(r.pw)}</span></div>`;return cardShell(sp,inner,`dexCard('${sp.id}',${owner?'true':'false'})`)}
function dexCardU(sp,owner){const inner=`${cardStar(sp)}${cardArt(sp,true)}<div class="fname dim"><b>${esc(sp.n)}</b><span>미등록</span></div>`;return cardShell(sp,inner,`dexCard('${sp.id}',${owner?'true':'false'})`,'data-un="1"').replace('class="dcard big fcard','class="dcard big fcard un')}

// 화면 장식 95~98
partyFx=function(d){const sp=byId[d.sid];const c=AC[sp.a],sc=SC[sp.t],n=SNUM(sp.t)+(sp.t.includes('+')?1:0);
 return `<div class="pfx-pill" style="--c:${c}"></div><div class="pfx-circ" style="--c:${c}"><i></i></div>${Array.from({length:n},(_,i)=>`<b class="pfx-pt k${i%3}" style="--c:${sc};left:${15+((i*37)%70)}%;animation-delay:${(i*.37)%2.2}s;animation-duration:${1.8+(i%3)*.5}s"></b>`).join('')}`};
{const _m3=SCENES.main.html;SCENES.main.html=function(){return _m3.apply(this,arguments).replace(/<div class="gfinger"([^>]*)>👆<\/div>/,`<div class="gfinger"$1><img src="${UIP.finger}"></div>`).replace('<span style="font-size:40px;width:58px;text-align:center">📅</span>',`<img src="${UIP.daily}">`)}}
// 잠금 99·100 · 정보 101 · 일일 102 · 각성 103
{const _dt3=SCENES.detail.html;SCENES.detail.html=function(uid){let h=_dt3(uid);const d=byUid(uid);if(!d)return h;
 h=h.replace(/>(🔒 잠김|🔓 잠금)<\/button>/,`><img class="bico" src="${d.lock?UIP.lock:UIP.unlock}">${d.lock?'잠김':'잠금'}</button>`).replace('✨각성',`<img class="bico" src="${UIP.awaken}">각성`);return h}}
{const _mp3=SCENES.map.html;SCENES.map.html=function(){return _mp3.apply(this,arguments).split('ⓘ 정보').join(`<img src="${UIP.info}">정보`)}}

// 믹스 게이지 104~108
gHtml=function(pl,small){return `<div class="gbox ${small?'sm':''}"><div class="gegg"><img class="gstand" src="${UIP.g_stand}"><img class="geimg" src="${UIP.egg0||''}"><div class="ghint"></div></div><div class="ggs gfr">${[0,1,2,3,4].map(i=>`<div class="gg"><div class="gf k${i<3?1:i===3?2:3}"></div>${small?'':`<small>${i<2?'':Math.round(pl.ch[i])+'%'}</small>`}</div>`).join('')}</div><div class="gres"></div></div>`};
{const _gr=gRun;gRun=function(box,pl,e,speed,T){const t=_gr(box,pl,e,speed,T);if(pl.g<5){const gi=pl.g;const ms=(pl.g*620+760)*speed;T.push(setTimeout(()=>{const g=box.querySelectorAll('.gg')[gi];if(g&&!box.classList.contains('done'))g.insertAdjacentHTML('beforeend',`<img class="gsmoke" src="${UIP.g_smoke}">`)},ms))}return t}}

// 이미지 CSS (창·버튼·탭·막대·도장·장식)
(function(){const u=k=>`url("${UIP[k]}")`;const css=`
.btn{border:0;background:none !important;box-shadow:none !important;border-style:solid;border-image-source:${u('b_blue')};border-image-slice:44 90 44 90 fill;border-image-width:50% 26px;border-image-repeat:stretch;text-shadow:0 1px 2px #0008;min-height:40px}
.btn.gold{border-image-source:${u('b_gold')};text-shadow:none}.btn.gray{border-image-source:${u('b_gray')}}.btn.red{border-image-source:${u('b_red')}}
.btn.green{border-image-source:none;background:linear-gradient(180deg,#69db7c,#2f9e44) !important;box-shadow:0 4px 0 #1b6b2c !important}
.btn:active{transform:translateY(2px);filter:brightness(.92)}
.btn.back{border-image-source:none;background:${u('x_back')} center/contain no-repeat !important;width:52px;height:52px;font-size:0 !important;color:transparent}
.btn.xbtn{border-image-source:none;background:${u('x_close')} center/contain no-repeat !important;width:44px;height:44px;min-height:44px;padding:0 !important;font-size:0 !important;color:transparent;flex:none}
.tab{border:0;background:none;border-style:solid;border-image-source:${u('t_off')};border-image-slice:30 70 30 70 fill;border-image-width:50% 22px;color:#dfe5ff;min-height:38px}
.tab.on{background:none;border-image-source:${u('t_on')};color:#3a2300}
.modal .glass.pop{border-style:solid;border-image-source:${u('win')};border-image-slice:60 60 60 60 fill;border-image-width:30px;border-image-outset:8px;background-color:transparent;box-shadow:none;backdrop-filter:none}
.dqbar,.nbar{position:relative;height:14px !important;border-radius:7px;background:#0009;overflow:visible}.dqbar::after,.nbar::after{content:'';position:absolute;inset:-3px -4px;background:${u('bar')} center/100% 100% no-repeat;pointer-events:none}.dqbar i,.nbar i{border-radius:7px}
#stamp .slam{background:${u('stamp_bg')} center/140% no-repeat, #fff1 !important}
.pfx-circ i{border:0 !important;box-shadow:none !important;background:var(--c) !important;-webkit-mask:${u('fx_circle')} center/contain no-repeat;mask:${u('fx_circle')} center/contain no-repeat;filter:drop-shadow(0 0 6px var(--c))}
.pfx-circ i::after{display:none}
.pfx-pill{filter:none;border-radius:0;background:var(--c);-webkit-mask:${u('fx_pillar')} center/100% 100% no-repeat;mask:${u('fx_pillar')} center/100% 100% no-repeat;opacity:.75}
.pfx-pt{width:14px;height:14px;border-radius:0;box-shadow:none;background:var(--c);-webkit-mask:${u('fx_star')} center/contain no-repeat;mask:${u('fx_star')} center/contain no-repeat}
.pfx-pt.k1{-webkit-mask-image:${u('fx_dot')};mask-image:${u('fx_dot')}}.pfx-pt.k2{-webkit-mask-image:${u('fx_sq')};mask-image:${u('fx_sq')}}
.ggs.gfr{position:relative;gap:0;padding:0 2.2%;height:44px;align-items:center;background:${u('g_frame')} center/100% 100% no-repeat}.gbox.sm .ggs.gfr{height:26px}
.gfr .gg{height:56%;margin:0 .9%;background:transparent;box-shadow:none;border-radius:4px}.gfr .gg small{top:-22px}
.gfr .gf{border-radius:4px;background:${u('g_f1')} center/100% 100% no-repeat !important}.gfr .gf.k2{background-image:${u('g_f2')} !important}.gfr .gf.k3{background-image:${u('g_f3')} !important}
.gfr .gg.fail .gf{filter:grayscale(1) brightness(.7)}
.gsmoke{position:absolute;left:50%;top:50%;width:70px;transform:translate(-50%,-70%);animation:gsm .9s ease-out forwards;pointer-events:none}@keyframes gsm{from{opacity:1;transform:translate(-50%,-50%) scale(.5)}to{opacity:0;transform:translate(-50%,-110%) scale(1.3)}}
.gbox.burst::before{background:${u('g_burst')} center/contain no-repeat !important;border-radius:0}
.gstand{position:absolute;left:50%;bottom:-14px;width:150px;transform:translateX(-50%)}.gbox.sm .gstand{width:96px;bottom:-8px}.geimg{position:relative}
`;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st)})();
// '닫기' 머리 버튼은 둥근 X로 (텍스트는 그대로 두고 그림으로)
new MutationObserver(()=>{document.querySelectorAll('#game button.btn.gray:not(.xchk)').forEach(b=>{b.classList.add('xchk');if(b.textContent.trim()==='닫기'&&b.style.marginLeft==='auto'){b.classList.add('xbtn');b.setAttribute('aria-label','닫기')}})}).observe(document.getElementById('game')||document.body,{childList:true,subtree:true});

// ================= 유전자 주입 믹스 · 새 확률 (2026-11-29) =================
// 별 등급 확률 (1~4성 믹스) · 4성과 5성을 훨씬 귀하게
Object.assign(MIX,{'1x1':[10,80,10,0,0,0],'1x2':[0,65,35,0,0,0],'1x3':[0,45,55,0,0,0],'1x4':[0,30,65,5,0,0],'1x4+':[0,25,67,7,1,0],
'2x2':[0,10,89,1,0,0],'2x3':[0,0,98,2,0,0],'2x4':[0,0,85,14,1,0],'2x4+':[0,0,80,18,2,0],
'3x3':[0,0,96.495,3,0.5,0.005],'3x4':[0,0,76.99,20,3,0.01],'3x4+':[0,0,72.98,22,5,0.02],
'4x4':[0,0,0,94.95,5,0.05],'4x4+':[0,0,0,89.92,10,0.08],'4+x4+':[0,0,0,84.89,15,0.11]});
// 자질 확률 · 1~3성은 A가 최고, 4성 이상은 S가 사실상 최고 (평균 D 근처)
TW[1]=[15,20,25,22,13,5,0,0,0,0,0];
TW[4]=[12,18,23,22,14,7,3,.7,.25,.04,.01];TW[5]=TW[4].slice();TW[6]=TW[4].slice();
rollStat=function(minIdx=0,maxIdx=10,center=1,w){let cap=maxIdx;if(w){let c=0;w.forEach((x,i)=>{if(x>0)c=i});cap=Math.min(cap,c)}
 const arr=PER_BAND.map((b,i)=>[i,i<=cap?(w?w[i]:b[2]):0]);const i=Math.min(cap,Math.max(minIdx,wpick(arr)));const b=PER_BAND[i];
 let v=(b[0]+rnd()*(b[1]-b[0]))*center;if(cap<10)v=Math.min(v,PER_BAND[cap][1]-1e-4);return Math.min(1.3,v)};
// 칸마다 성공 확률 (최종 비율이 위 표와 같아지게 계산해 둔 값)
const GP={"1x1":[0.95,0.94672,0.87979,0.7978,0.15841],"1x2":[0.95,0.95,0.95,0.76366,0.53456],"1x3":[0.95,0.95,0.95,0.95,0.67526],"1x4":[0.90357,0.85016,0.76019,0.65444,0.13083],"1x4+":[0.95,0.66735,0.4669,0.09584,0.35249],"2x2":[0.92537,0.90877,0.87964,0.84304,0.01604],"2x3":[0.67888,0.60345,0.4903,0.37715,0.26401],"2x4":[0.60396,0.53878,0.44013,0.34041,0.20511],"2x4+":[0.66793,0.5915,0.47793,0.36562,0.2897],"3x3":[0.15625,0.15957,0.18325,0.26065,0.04198],"3x4":[0.38888,0.3557,0.30262,0.19116,0.0125],"3x4+":[0.41812,0.38184,0.32391,0.26913,0.01437],"4x4":[0.42872,0.3886,0.32558,0.25873,0.03563],"4x4+":[0.5087,0.46627,0.39801,0.32318,0.02622],"4+x4+":[0.5626,0.51971,0.44964,0.37111,0.02255],"5x5":[0.3741,0.50417,0.69666,0.90656,0.41975],"5x5+":[0.47883,0.54512,0.66143,0.80913,0.53689],"5+x5+":[0.58224,0.6036,0.64795,0.7173,0.61223],"5x6":[0.66128,0.66975,0.68981,0.72652,0.45053],"5x6|s":[0.48569,0.49556,0.5205,0.24672,0.01618],"5+x6":[0.6818,0.70384,0.74813,0.81459,0.51291],"5+x6|s":[0.51966,0.54606,0.60133,0.28983,0.01011],"5x6+":[0.69437,0.71251,0.74987,0.8078,0.53389],"5x6+|s":[0.53174,0.55249,0.5975,0.30327,0.00939],"5+x6+":[0.71791,0.74669,0.80144,0.87783,0.53032],"5+x6+|s":[0.56899,0.60232,0.66832,0.30762,0.01419],"6x6":[0.95,0.95,0.85951,0.64735,0.49786],"6x6|s":[0.73745,0.68809,0.60779,0.30449,0.10649],"6x6+":[0.95,0.95,0.93989,0.70472,0.53532],"6x6+|s":[0.80164,0.74394,0.65207,0.33328,0.1929],"6+x6+":[0.95,0.95,0.95,0.80869,0.57691],"6+x6+|s":[0.86954,0.80523,0.7056,0.35799,0.28271]};
window.gzRoll=function(info){const key=info.key+(info.hi&&(FREE7||MIXOPT.scale)&&info.p7?'|s':'');const p=GP[key];if(!p)return null;
 const stars=info.stars||MIXSTAR,nz=[];info.row.forEach((x,i)=>{if(x>0)nz.push(i)});const n=nz.length-1;let k=0;const steps=[];
 for(let i=0;i<(typeof GZT!=='undefined'?GZT:5);i++){if(k>=5){steps.push(null);continue}const ok=rnd()<p[k];steps.push({lv:k,ok});if(ok)k++}
 const idx=n<=0?nz[0]:(k<=5-n?nz[0]:nz[k-(5-n)]);return {p,k,steps,star:stars[idx]}};
// 주입 게이지: 직접 7번 눌러요 · 실패해도 남은 기회로 계속
function gzCell(i,lb){return `<div class="gg"><div class="gf k${i<3?1:i===3?2:3}"></div>${lb[i]?`<small class="gzlb">${lb[i]}</small>`:''}</div>`}
function gzLabels(info){const stars=info.stars||MIXSTAR,nz=[];info.row.forEach((x,i)=>{if(x>0)nz.push(i)});const n=nz.length-1;return [0,1,2,3,4].map(c=>{const L=c+1;return n>0&&L>5-n?SN[stars[nz[L-(5-n)]]]:''})}
mixGauge=function(eggs,info,multi){const m=document.createElement('div');m.className='modal gzm';m.style.background='rgba(3,4,12,.9)';
 const sm=multi&&eggs.length>1;const LB=info&&info.row?gzLabels(info):['','','','',''];
 m.innerHTML=`<div class="glass pop gwrap ${sm?'multi':''}"><div class="gztitle">💉 유전자 주입</div><div class="gzsub">${GZT}번 주입할 수 있어요 · 실패해도 남은 기회로 계속 채워요</div>
 <div class="grow">${eggs.map(()=>`<div class="gbox ${sm?'sm':''}"><div class="gegg"><img class="gstand" src="${UIP.g_stand||''}"><img class="geimg" src="${UIP.egg0||''}"><div class="ghint"></div><div class="gzpop"></div></div><div class="ggs gfr">${[0,1,2,3,4].map(i=>gzCell(i,LB)).join('')}</div><div class="gzp"></div><div class="gres"></div></div>`).join('')}</div>
 <div class="gztries">${Array.from({length:GZT},()=>'<i></i>').join('')}</div>
 <div class="gbtns"><button class="btn gold gzgo">💉 주입하기</button><button class="btn gray gzauto">자동 ▶▶</button></div></div>`;
 $('#game').appendChild(m);
 const boxes=[...m.querySelectorAll('.gbox')];const lv=eggs.map(()=>0);let t=0,busy=false,auto=null;
 const pc=(e,l)=>Math.round(e.gz.p[l]*1000)/10;
 const label=()=>boxes.forEach((b,j)=>{const e=eggs[j];const z=b.querySelector('.gzp');if(lv[j]>=5){z.innerHTML='<b class="gzfull">가득 찼어요!</b>';return}z.innerHTML=t>=GZT?'':`다음 칸 성공 확률 <b>${pc(e,lv[j])}%</b>`});
 const tries=()=>m.querySelectorAll('.gztries i').forEach((x,i)=>x.className=i<t?'used':'');
 label();tries();
 const press=()=>{if(busy||t>=GZT||m._hold)return;busy=true;const i=t;t++;tries();
  boxes.forEach((b,j)=>{const st=eggs[j].gz.steps[i];if(!st)return;const g=b.querySelectorAll('.gg')[st.lv];const f=g.querySelector('.gf');const pop=b.querySelector('.gzpop');
   if(st.ok){f.style.transition='width .32s cubic-bezier(.3,.9,.4,1)';f.style.width='100%';g.classList.add('ok');lv[j]=st.lv+1;pop.textContent='성공!';pop.className='gzpop ok';if(lv[j]>=4)b.classList.add('tense');if(lv[j]>=5){b.classList.add('gzburst');}}
   else{const to=35+Math.random()*55;f.style.transition='width .3s ease-out';f.style.width=to+'%';pop.textContent='실패…';pop.className='gzpop no';
    setTimeout(()=>{g.classList.add('fail');f.style.transition='width .25s ease-in';f.style.width='0%';setTimeout(()=>g.classList.remove('fail'),300)},330)}
   b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');if(window.gzFx)gzFx(m,b,st.ok,lv[j],sm)});
  setTimeout(()=>{busy=false;label();const allFull=lv.every(x=>x>=5);if(t>=GZT||allFull)finish()},multi?430:620)};
 const showBox=(j,quiet)=>{const b=boxes[j],e=eggs[j],sp=byId[e.sid];b.classList.remove('tense');b.classList.add('done');if(lv[j]>=5)b.classList.add('gold');b.querySelector('.gegg').innerHTML=eggSvg(sp,quiet?'':'pop',sm?.85:1.9);b.querySelector('.gzp').innerHTML='';b.querySelector('.gres').innerHTML=`<b class="gzres" style="--c:${SC[sp.t]}">${SN[sp.t]} ${SL(sp.t)}</b>${e.pers?'<span class="pq">성격 ?</span>':''}`;delete e.gz};
 const finish=()=>{if(auto)clearInterval(auto);m.querySelector('.gbtns').innerHTML='';m.querySelector('.gztries').style.visibility='hidden';
  boxes.forEach((b,j)=>{const sp=byId[eggs[j].sid];b.classList.remove('tense');b.classList.add('gzend');b.style.setProperty('--c',SC[sp.t])});
  const floor=info&&info.row?info.stars[info.row.findIndex(x=>x>0)]:null;
  const Q=[];eggs.forEach((e,j)=>{const pl=rvPlan(e,floor);if(pl)Q.push([j,pl])});
  const end=()=>{eggs.forEach(e=>{delete e.gz});save(true);const e=eggs[0];m.querySelector('.gbtns').innerHTML=sm?`<button class="btn gray" onclick="closeModal();go('mix')">닫기</button><button class="btn gold" onclick="closeModal();fillAll();go('hatch')">부화소에 모두 넣기</button>`:`<div style="color:#aab3d6;font-size:15px;width:100%;margin-bottom:8px">부화 시간 ${tleft(e.dur*60000)} · 자질은 부화할 때 공개</div><button class="btn gray" onclick="closeModal();go('mix')">닫기</button><button class="btn" onclick="closeModal();doMix()">같은 부모로 한 번 더</button><button class="btn gold" onclick="closeModal();go('hatch')">부화소로</button>`};
  setTimeout(()=>{eggs.forEach((e,j)=>{const q=Q.find(q=>q[0]===j);if(!q){showBox(j);return}const b=boxes[j];b.classList.add('rvwait');b.style.setProperty('--wc',SC[STARS[q[1].start]]);
    b.querySelector('.gres').innerHTML='<b class="rvhint">✨ 눌러서 확인!</b>';b.onclick=()=>{if(!b.classList.contains('rvwait'))return;b.classList.remove('rvwait');b.onclick=null;rvOne(m,eggs[j],q[1],()=>showBox(j),()=>showBox(j,true))}});
   setTimeout(end,300)},650)};
 if(eggs.some(e=>!e.gz)){eggs.forEach(e=>{if(!e.gz)e.gz={p:[1,1,1,1,1],k:0,steps:[null,null,null,null,null]}})}
 m.querySelector('.gzgo').onclick=press;m.querySelector('.gzauto').onclick=()=>{if(auto)return;press();auto=setInterval(()=>{if(t>=GZT){clearInterval(auto);return}press()},700)};
 if(multi){m.querySelector('.gbtns').innerHTML='<div style="color:#ffe28a;font-weight:900;font-size:17px">자동 주입 중… ▶▶</div>';setTimeout(()=>{press();auto=setInterval(()=>{if(t>=GZT){clearInterval(auto);return}press()},500)},500)}};
(function(){const st=document.createElement('style');st.textContent=`
.gztitle{color:#ffe28a;font-weight:900;font-size:26px;-webkit-text-stroke:1px #0008}
.gzsub{color:#cfd6ff;font-size:15px;margin:2px 0 12px}
.gzm .gbox{width:420px}.gzm .gbox.sm{width:200px}
.gzm .gegg{height:220px}.gzm .gbox.sm .gegg{height:120px}
.gzm .geimg{width:150px;height:150px}.gzm .gbox.sm .geimg{width:80px;height:80px}
.gzm .gg{height:26px}.gzm .gbox.sm .gg{height:14px}
.gzp{min-height:26px;margin-top:8px;font-size:18px;color:#fff;font-weight:800;text-shadow:0 0 3px #000,0 0 3px #000}
.gzp b{color:#ffe066;font-size:24px}.gbox.sm .gzp{font-size:13px}.gbox.sm .gzp b{font-size:16px}
.gzfull{color:#ffd43b !important}
.gzpop{position:absolute;left:50%;top:20%;transform:translate(-50%,0);font-size:30px;font-weight:900;opacity:0;pointer-events:none;z-index:5;text-shadow:0 0 4px #000,0 0 4px #000}
.gbox.sm .gzpop{font-size:18px}
.gzpop.ok{color:#8ce99a;animation:gzpop .6s ease-out}.gzpop.no{color:#ff8787;animation:gzpop .6s ease-out}
@keyframes gzpop{0%{opacity:0;transform:translate(-50%,10px) scale(.7)}25%{opacity:1;transform:translate(-50%,0) scale(1.15)}100%{opacity:0;transform:translate(-50%,-24px) scale(1)}}
.gbox.hit .geimg{animation:gzhit .35s}
@keyframes gzhit{0%,100%{transform:none}30%{transform:scale(1.12) rotate(-4deg)}60%{transform:scale(.96) rotate(3deg)}}
.gztries{display:flex;gap:10px;justify-content:center;margin-top:14px}
.gztries i{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d0f4ff,#4dabf7 60%,#1864ab);box-shadow:0 0 8px #4dabf7aa}
.gztries i.used{background:#343a40;box-shadow:none;opacity:.5}
.gzm .gzgo{font-size:24px;padding:14px 46px}
.gzm .gg small.gzlb{top:auto;bottom:-22px;font-size:14px;color:#ffe066;text-shadow:0 0 3px #000,0 0 3px #000}.gzm .gbox.sm .gg small.gzlb{font-size:11px;bottom:-16px}
.gzm .ggs{margin-bottom:18px}
`;document.head.appendChild(st)})();

// ================= 업데이트 2: 용혈 결정·강화 · 상세 4칸 · 레벨업 표시 · 그림 미리 불러오기 · 일시정지 =================
const OL='text-shadow:1px 1px 0 #000,-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000,0 0 3px #000;color:#fff';
const stdAt=(sp,i,L)=>sp.l[i]+(L-1)*sp.g[i];
function baseStats(d){ensureAcc(d);const sp=byId[d.sid];return ST.map((_,i)=>sp.l[i]*d.r[i]+d.acc[i])}
const topThr=sp=>LOWT(sp.t)?PER_BAND[5][0]:PER_BAND[6][0];
const topLG=sp=>LOWT(sp.t)?'A':'S';
function gradesNow(d){const sp=byId[d.sid],b=baseStats(d);return b.map((v,i)=>statGrade(v/stdAt(sp,i,d.lv)))}
const arrowOf=(now,prev)=>{if(!prev)return '';const a=G.indexOf(now),b=G.indexOf(prev);return a>b?'<b style="color:#ff6b6b">▲</b>':a<b?'<b style="color:#4dabf7">▼</b>':''};
const sgn=v=>v>0?`<span style="color:#8ce99a">+${v}</span>`:v<0?`<span style="color:#ff8787">${v}</span>`:'<span style="color:#cfd6ff">±0</span>';

// --- 용혈 결정 (놓아주기) ---
const BLOODT={'4성 영웅':[1,1,2],'4성 영웅+':[1,2,3],'5성 전설':[3,5,8],'5성 전설+':[3,5,8],'6성 신화':[6,10,16],'6성 신화+':[6,10,16],'7성 태초':[15,25,40]};
function bloodOf(d){const t=BLOODT[byId[d.sid].t];if(!t)return 0;const g=G.indexOf(d.comp);return t[g<=2?0:g<=4?1:2]}
let BLOODGOT=0;
{const _eg=essGive;essGive=function(d){const e=_eg(d);const b=bloodOf(d);if(b){itAdd('용혈 결정',b);BLOODGOT+=b;setTimeout(()=>{if(BLOODGOT){toast('용혈 결정 +'+BLOODGOT);BLOODGOT=0}},1200)}return e}}

// --- 강화 ---
const ENHC={4:5,5:10,6:15,7:20};
const ENHR=[[.5,30,'조금','😐'],[1,45,'보통','🙂'],[1.5,20,'많이!','😊'],[2,5,'대박!!','🤩']];
{const _stE=window.stats;window.stats=function(d,lv){let s=_stE(d,lv);if(d&&d.uid&&d.enh){const sp=byId[d.sid];s=s.map((v,i)=>v+d.enh[i]*sp.g[i])}return s}}
let ENHLAST=null;
function enhOpen(uid,res){const d=byUid(uid);if(!d)return;const sp=byId[d.sid];const n=SNUM(sp.t);if(n<4){lockMsg('강화는 4성부터 할 수 있어요');return}
 d.enh=d.enh||[0,0,0,0,0,0];d.enc=d.enc||[0,0,0,0,0,0];const tot=d.enc.reduce((a,b)=>a+b,0),cost=ENHC[n],have=IT('용혈 결정');const can=tot<12&&have>=cost;
 closeModal();const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:560px;padding:22px"><div style="display:flex;align-items:center"><b style="font-size:24px"><img src="${UI('hammer')}" style="width:40px;vertical-align:-10px"> 용혈 강화 <span style="color:#ffe066">${tot}/12</span></b><button class="btn gray" style="margin-left:auto" onclick="closeModal();go('detail','${uid}',true)">닫기</button></div>
 <div style="color:#cfd6ff;font-size:15px;margin:6px 0 12px">1번 강화하면 능력치 하나가 랜덤으로 <b>0.5~2레벨치</b> 올라요 · 한 능력치 최대 4번 · 성장 등급에는 영향 없어요</div>
 ${res?`<div class="enhres">${res}</div>`:''}
 <table style="width:100%;border-collapse:collapse;text-align:center;font-size:18px;${OL}"><tr style="font-size:14px;color:#ffe28a;text-shadow:none"><td style="text-align:left">능력치</td><td>강화로 오른 값</td><td>횟수</td></tr>
 ${ST.map((nm,i)=>`<tr style="height:38px;border-top:1px solid #ffffff14"><td style="text-align:left;color:${STC[nm]};font-weight:900">${nm}</td><td style="font-weight:900">${d.enh[i]?`<span style="color:#8ce99a">+${fmt(d.enh[i]*sp.g[i])}</span> <small style="color:#cfd6ff">(${d.enh[i]}레벨치)</small>`:'-'}</td><td>${[0,1,2,3].map(k=>`<i class="enhdot ${k<d.enc[i]?'on':''}"></i>`).join('')}</td></tr>`).join('')}</table>
 <div style="display:flex;align-items:center;gap:12px;margin-top:14px"><span style="font-size:16px"><img src="${UI('blood')}" style="width:28px;vertical-align:-8px"> 용혈 결정 <b style="color:${have>=cost?'#ffe066':'#ff8787'}">${have}</b> / 1번에 ${cost}개</span><button class="btn gold" style="margin-left:auto;font-size:20px;padding:10px 30px" ${can?'':'disabled'} onclick="enhDo('${uid}')">${tot>=12?'강화 완료':'강화하기'}</button></div>
 <div style="font-size:13px;color:#aab3d6;margin-top:8px">용혈 결정은 4성 이상을 놓아주면 나와요 · 별 등급과 종합 자질이 높을수록 많이</div></div>`;
 $('#game').appendChild(m)}
function enhDo(uid){const d=byUid(uid);const sp=byId[d.sid];const cost=ENHC[SNUM(sp.t)];if(IT('용혈 결정')<cost)return;const open=[0,1,2,3,4,5].filter(i=>d.enc[i]<4);if(!open.length)return;
 const i=pick(open);const r=wpick(ENHR.map(x=>[x,x[1]]));itAdd('용혈 결정',-cost);d.enh[i]+=r[0];d.enc[i]++;save(true);
 enhOpen(uid,`<span style="font-size:34px">${r[3]}</span><b style="color:${STC[ST[i]]};font-size:24px">${ST[i]}</b> <b style="font-size:24px">+${fmt(r[0]*sp.g[i])}</b> <span style="color:#ffe066;font-size:20px">${r[2]}</span> <small style="color:#cfd6ff">(${r[0]}레벨치)</small>`)}

// --- 상세 화면: 4칸 표 ---
let DETX=false;
{const _dt4=SCENES.detail.html;SCENES.detail.html=function(uid){let h=_dt4(uid);const d=byUid(uid);if(!d)return h;
 h=h.replace(/종합 자질[\s\S]*?<span style="margin-left:14px">전투력<\/span>/,()=>{const lt=liveTot(d);return `<div class="dhb"><small>종합<br>자질</small>${gr(lt,44)}${d.lv>1&&lt!==d.comp?`<em>부화 때 ${d.comp}</em>`:''}</div><div class="dhb"><small>성장<br>등급</small>${grw(d.g,44)}</div><span style="margin-left:14px">전투력</span>`});
 if(DTAB!=='stat')return h;
 const sp=byId[d.sid],LG=topLG(sp),thr=topThr(sp),b=baseStats(d),st=stats(d);const std=ST.map((_,i)=>stdAt(sp,i,d.lv)),sv=std.map(v=>v*thr);
 const row=(nm,col,now,extra,svv,g,ar,df,big)=>`<tr style="height:${big?46:40}px;border-top:${big?'2px solid #ffd43b66':'1px solid #ffffff18'};${big?'background:#ffd43b10':''}"><td style="text-align:left;color:${col};font-weight:900;font-size:19px">${nm}</td><td style="font-weight:900;font-size:22px">${now}${extra}</td><td style="font-size:19px">${svv}</td><td><div style="display:flex;align-items:center;justify-content:center;gap:6px">${gr(g,big?32:28)}${ar}<span style="font-size:17px;font-weight:900">${df}</span></div></td></tr>`;
 const rows=ST.map((nm,i)=>{const g=statGrade(b[i]/std[i]);const ex=Math.round(st[i]-b[i]);return row(nm+(persBonus(d.pers)[nm]?' <small style="color:#ffd43b">▲성격</small>':''),STC[nm],fmt(b[i]),ex?` <span style="color:#8ce99a;font-size:18px">+${fmt(ex)}</span>`:'',fmt(sv[i]),g,arrowOf(g,d.pg&&d.pg[i]),sgn(Math.round(b[i]-sv[i])),false)}).join('');
 const x=power(b)/power(std);let ck=0;while(ck<COMP.length&&x>=COMP[ck])ck++;const ct=power(std)*(LOWT(sp.t)?COMP[4]:COMP[5]);const tex=Math.round(power(st)-power(b));const tot=row('종합','#ffe28a',fmt(power(b)),tex?` <span style="color:#8ce99a;font-size:18px">+${fmt(tex)}</span>`:'',fmt(ct),G[ck],'',sgn(Math.round(power(b)-ct)),true);
 const nt=`<div style="display:flex;gap:8px;margin:0 0 6px"><button class="btn gray" style="flex:1;font-size:14px;min-height:34px;padding:4px 10px" onclick="DETX=!DETX;go('detail','${uid}',true)">${DETX?'자세히 접기 ▲':'자세히 보기 ▼'}</button>${SNUM(sp.t)>=4?`<button class="btn gold" style="flex:1;font-size:14px;min-height:34px;padding:4px 10px" onclick="enhOpen('${uid}')"><img src="${UI('hammer')}" style="width:24px;vertical-align:-6px"> 용혈 강화 ${(d.enc||[]).reduce((a,x)=>a+x,0)}/12</button>`:''}</div><table class="det4" style="width:100%;border-collapse:collapse;text-align:center;${OL}"><tr style="color:#ffe28a;font-size:15px;font-weight:800;height:30px;text-shadow:none"><td style="text-align:left">능력치</td><td>기본 <span style="color:#8ce99a">+보너스</span></td><td>${LG}급 기준</td><td>자질 · ${LG}급과 차이</td></tr>${rows}${tot}</table>
 
 <div style="font-size:13px;color:#aab3d6;margin-top:6px">${LG}급 기준 = 이 레벨에서 ${LG}급 드래곤이 가질 값 · 초록 +숫자는 촉매·각성·강화로 더해진 값 · ▲▼는 지난 레벨보다 등급이 오르거나 내린 것</div>${DETX?'<div style="height:10px"></div>':'<style>.dxtra{display:none}</style>'}`;
 h=h.replace(/<table style="width:100%;border-collapse:collapse;text-align:center"><tr style="color:#ffe28a;font-size:14px;font-weight:800;height:30px">[\s\S]*?<\/table>/,m=>nt+(DETX?m:''));
 if(!DETX)h=h.replace(/<div style="margin-top:8px;font-size:14px;color:#aab3d6;line-height:1\.5">성장치는[\s\S]*?<\/div>/,'');
 return h}}

// --- 레벨업 표시 ---
let LVQ={},LVT=null;
{const _lu=levelUp;levelUp=function(d){let pre=null;if(d&&d.uid){try{pre={lv:d.lv,b:baseStats(d),g:gradesNow(d)}}catch(e){}}_lu(d);if(!pre)return;d.pg=pre.g;if(!LVQ[d.uid])LVQ[d.uid]=pre;clearTimeout(LVT);LVT=setTimeout(lvShow,250)}}
function lvShow(){if(document.querySelector('#game .modal')){clearTimeout(LVT);LVT=setTimeout(lvShow,700);return}const ids=Object.keys(LVQ);const q=LVQ;LVQ={};document.querySelectorAll('.lvpan').forEach(x=>x.remove());
 ids.slice(-2).forEach((uid,k)=>{const d=byUid(uid);if(!d)return;const pre=q[uid];const sp=byId[d.sid],thr=topThr(sp),b=baseStats(d),g=gradesNow(d);
  const el=document.createElement('div');el.className='lvpan';el.style.top=(80+k*300)+'px';el.onclick=()=>el.remove();
  el.innerHTML=`<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><img src="${UI('lvup')}" style="width:30px"><b style="font-size:18px">${esc(sp.n)}</b><span style="color:#ffe066;font-weight:900;font-size:18px">Lv.${pre.lv} → ${d.lv}</span></div>
  <table style="width:100%;border-collapse:collapse;text-align:center;${OL}"><tr style="font-size:12px;color:#ffe28a;text-shadow:none"><td style="text-align:left">능력치</td><td>${topLG(sp)}급 기준</td><td>내 값</td><td>오른 값</td><td>등급</td></tr>
  ${ST.map((nm,i)=>{const sv=Math.round(stdAt(sp,i,d.lv)*thr),mv=Math.round(b[i]),gain=Math.round(b[i]-pre.b[i]);return `<tr style="height:30px;border-top:1px solid #ffffff18"><td style="text-align:left;color:${STC[nm]};font-weight:900">${nm}</td><td>${fmt(sv)}</td><td style="font-weight:900">${fmt(mv)}</td><td style="color:#8ce99a;font-weight:900">+${fmt(gain)}</td><td><div style="display:flex;align-items:center;justify-content:center;gap:3px">${gr(g[i],22)}${arrowOf(g[i],pre.g[i])}<span style="font-size:13px">${sgn(mv-sv)}</span>${mv>=sv&&Math.round(pre.b[i])<Math.round(stdAt(sp,i,pre.lv)*thr)?'<b class="brk">돌파!</b>':''}</div></td></tr>`}).join('')}</table>${(()=>{const L=ST.filter((nm,i)=>Math.round(b[i])>=Math.round(stdAt(sp,i,d.lv)*thr)&&Math.round(pre.b[i])<Math.round(stdAt(sp,i,pre.lv)*thr));return L.length?`<div class="brkb">⚡ ${L.join('·')} ${topLG(sp)}급 기준 돌파!</div>`:''})()}`;if(el.querySelector('.brkb'))el.classList.add('brkp');
  ($('#game')||document.body).appendChild(el);setTimeout(()=>el.classList.add('out'),5200);setTimeout(()=>el.remove(),5800)})}

// --- 그림 미리 불러 두기 ---
const PRE=[];function preImg(sid){if(!sid||!byId[sid])return;const im=new Image();im.src=img(sid);PRE.push(im);if(PRE.length>800)PRE.shift()}
{const _mk=makeEgg;makeEgg=function(){const e=_mk.apply(this,arguments);try{preImg(e.sid)}catch(x){}return e}}
setTimeout(()=>{try{if(S){(S.eggs||[]).forEach(e=>preImg(e.sid));(S.dragons||[]).forEach(d=>preImg(d.sid))}}catch(e){}},1500);

// --- 전투 일시정지 ---
{const _lvB=window.leaveBattle;window.leaveBattle=function(){if(!B||B.over||SCENE!=='battle'||document.querySelector('.pausem'))return _lvB();stopBattle();
 const m=document.createElement('div');m.className='modal pausem';m.innerHTML=`<div class="glass pop" style="width:380px;padding:26px;text-align:center"><img src="${UI('pause')}" style="width:72px"><br><b style="font-size:26px">일시정지</b><div style="color:#cfd6ff;margin:6px 0 18px">포기하면 이번 판 보상은 없어요</div>
 <button class="btn gold" style="width:100%;font-size:22px" onclick="this.closest('.modal').remove();runBattle()">▶ 계속하기</button><button class="btn red" style="width:100%;margin-top:10px;font-size:18px" onclick="this.closest('.modal').remove();window.leaveBattle._go()">포기하기</button></div>`;$('#game').appendChild(m)};window.leaveBattle._go=_lvB}

(function(){const st=document.createElement('style');st.textContent=`
.det4 td{padding:2px 4px}
.enhres{display:flex;align-items:center;justify-content:center;gap:10px;padding:10px;border-radius:14px;background:linear-gradient(90deg,#ffd43b22,#0b1230aa,#ffd43b22);margin-bottom:12px;animation:pop .35s;${OL}}
.enhdot{display:inline-block;width:14px;height:14px;border-radius:50%;margin:0 2px;background:#0008;box-shadow:inset 0 0 0 2px #ffffff40}.enhdot.on{background:radial-gradient(circle at 35% 30%,#ffe9a8,#f59f00);box-shadow:0 0 6px #ffd43b}
.lvpan{position:absolute;right:12px;width:360px;padding:12px 14px;border-radius:16px;background:linear-gradient(160deg,#1b2552f2,#0b1230f2);box-shadow:0 0 0 2px #ffd43b88,0 10px 30px #000a;z-index:60;animation:slidein .3s;transition:opacity .5s,transform .5s;font-size:15px}
.lvpan.out{opacity:0;transform:translateX(30px)}
`;document.head.appendChild(st)})();

// ================= 업데이트 3: 환영 퀘스트 · 튜토리얼 · 시작 배경 · 부화 자질 최고 S =================
// 부화 자질: 4성 이상도 최고 S (SS·SSS는 키우면서만)
TW[4]=[12,18,23,22,14,7,4,0,0,0,0];TW[5]=TW[4].slice();TW[6]=TW[4].slice();
function liveTot(d){const sp=byId[d.sid],b=baseStats(d),std=ST.map((_,i)=>stdAt(sp,i,d.lv));const x=power(b)/power(std);let k=0;while(k<COMP.length&&x>=COMP[k])k++;return G[k]}

// 튜토리얼 (1장 보스까지)
RN.lab='연구소장 경험치';RN.egg3='3성 랜덤 알';
QUESTS.length=0;QUESTS.push(
 ['알 하나 부화하기',s=>s.cnt.hatch>=1,{hour:5,lab:20},'부화소에 알을 넣고 기다려요. 모래시계를 쓰면 빨리 깰 수 있어요.'],
 ['남은 알 모두 부화하기',s=>s.cnt.hatch>=4||(s.cnt.hatch>=1&&!s.eggs.length),{nest:2,lab:20},'받은 알 4개를 모두 부화시켜 첫 파티를 꾸려요.'],
 ['1장 1스테이지 클리어',s=>!!s.prog['1-1'],{nest:2,lab:30},'던전 → 메인 던전에서 첫 전투를 해 봐요. 이기면 믹스 연구소가 열려요.'],
 ['첫 믹스 하기 (유전자 주입)',s=>s.cnt.mix>=1,{hour:5,lab:30},'믹스 연구소에서 두 드래곤을 고르고, 유전자 주입 버튼을 7번 눌러 알을 만들어요.'],
 ['믹스한 알 부화하기',s=>s.cnt.hatch>=5,{gnest:1,lab:30},'방금 만든 알을 부화시켜 어떤 드래곤이 나왔는지 확인해요.'],
 ['도감에 1마리 등록',s=>s.cnt.reg>=1,{coin:5,lab:40},'드래곤 상세 화면에서 도감 등록을 눌러요.'],
 ['1장 5스테이지 클리어',s=>!!s.prog['1-5'],{nest:3,lab:40},'메인 던전을 조금 더 나아가요.'],
 ['드래곤 1마리 Lv.5 만들기',s=>s.dragons.some(d=>d.lv>=5),{gold:3000,lab:40},'전투를 하거나 상세 화면의 경험치 주기로 키워요. 레벨이 오를 때 능력치 창을 확인해 봐요.'],
 ['1장 보스 새순마루 잡기',s=>!!s.prog['1-10'],{coin:10,gnest:1,lab:80,egg3:1},'1장의 마지막 보스예요. 이기면 튜토리얼 완료!']);
var TUTTITLE=["첫 드래곤을 깨워요", "첫 파티 꾸리기", "첫 전투 나가기", "유전자 주입 해 보기", "새로 만든 알 깨우기", "도감에 기록하기", "던전 더 깊이", "드래곤 키우기", "1장 보스 토벌"];
var TUTMAP=[['hatch'],['hatch'],['map'],['mix'],['hatch'],['list'],['map'],['list'],['map']];
questGo=function(){if(S.qready)return tutClaim();const t=(TUTMAP[S.quest]||['main'])[0];go(t)};
questCheck=function(){const q=QUESTS[S.quest];if(!q||S.qready)return;if(q[1](S)){S.qready=1;save();toast('튜토리얼 완료! 왼쪽 아래에서 보상을 받아요');if(SCENE==='main')go('main')}};
function tutEgg(){const a=wpick([...BASE6.map(x=>[x,16.5]),['빛',.5],['어둠',.5]]);let L=DR.filter(d=>d.t==='3성 희귀'&&d.a===a);if(!L.length)L=DR.filter(d=>d.t==='3성 희귀'&&BASE6.includes(d.a));const e=makeEgg(pick(L).id,{from:'gift'});S.eggs.push(e);return e}
const TUTIC={egg3:'egg0',lab:'labexp',gold:'gold',hour:'hour',nest:'nestc',gnest:'gnest',coin:'coin'};
const ICRAR={egg0:3,labexp:2,gold:0,hour:1,nestc:1,gnest:4,coin:2,blood:5,ess:4,reag:2,scale:6};
const ifr=(r,html)=>`<span class="ifr" style="--fr:url(${UI('ifr'+Math.max(0,Math.min(6,r|0)))})">${html}</span>`;
function rwCell(ic,label,num){return `<div class="tutrw">${ifr(ICRAR[ic]??1,`<img src="${UI(ic)}">`)}<span>${label}</span>${num!==''?`<em>×${num}</em>`:''}</div>`}
function rwBig(r){return Object.entries(r).map(([k,v])=>rwCell(TUTIC[k]||'gift',RN[k],k==='egg3'?v:fmt(v))).join('')}
const tutSec=(ic,label,html)=>`<div class="tutsec"><div class="tutsl">${ic} ${label}</div>${html}</div>`;
function tutWin(kick,title,body,btn,on,face){closeModal();const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="glass pop tutwin" style="position:relative"><button class="btn xbtn tutx" aria-label="닫기" onclick="this.closest('.modal').remove()">닫기</button><div class="tuthd"><span class="tutava"><img src="${UI(face||'dodam0')}"></span><div><small>${kick}</small><b>${title}</b></div></div>${body}<button class="btn gold tutbtn" id="tutok">${btn}</button></div>`;$('#game').appendChild(m);m.querySelector('#tutok').onclick=()=>{m.remove();on&&on()}}
function tutClaim(){const q=QUESTS[S.quest];if(!q)return;let egg=null;for(const [k,v] of Object.entries(q[2])){if(k==='lab')labExp(v);else if(k==='egg3')egg=tutEgg();else S[k]+=v}S.quest++;S.qready=0;save(true);
 const next=QUESTS[S.quest];const rw0={...q[2]};if(egg)delete rw0.egg3;const eg=egg?`<div class="tutrw"><div style="height:76px;display:flex;align-items:center">${eggSvg(byId[egg.sid],'pop',.85)}</div><span style="color:${SC[byId[egg.sid].t]}">${SN[byId[egg.sid].t]} ${byId[egg.sid].a} 알</span><em>×1</em></div>`:'';
 tutWin(next?`임무 ${S.quest}/${QUESTS.length} 완료!`:'튜토리얼 완료!',TUTTITLE[S.quest-1]||q[0],tutSec('✅','해낸 일',`<div class="tutgoal">${q[0]}</div>${next?'':'<div class="tutdesc">1장을 모두 마쳤어요. 이제부터는 매일 일일 퀘스트가 열려요.</div>'}`)+tutSec('🎁','받은 보상',`<div class="tutrws">${rwBig(rw0)}${eg}</div>`),next?'다음 임무 보기':'좋아요!',()=>{if(next)tutOffer();else go('main')},'dodam1')}
function tutOffer(){const q=QUESTS[S.quest];if(!q)return;if(q[1](S)){S.qready=1;save();return tutClaim()}tutWin(`연구소 조수 도담 · 임무 ${S.quest+1}/${QUESTS.length}`,TUTTITLE[S.quest]||q[0],tutSec('📋','할 일',`<div class="tutgoal">${q[0]}</div><div class="tutdesc">${q[3]||''}</div>`)+tutSec('🎁','보상',`<div class="tutrws">${rwBig(q[2])}</div>`),'수락하기',()=>{go((TUTMAP[S.quest]||['main'])[0])},'dodam3')}
// 시작 화면: 환영 퀘스트
startHtml=function(){return `<div style="position:absolute;inset:0;background:url(img/mainbg.webp) center/cover"></div><div style="position:absolute;inset:0;background:linear-gradient(#0003,#0008)"></div>
<div class="glass pop tutwin" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)"><div class="tuthd"><span class="tutava"><img src="${UI('dodam0')}"></span><div><small>연구소 조수 도담</small><b>드래곤 믹스 연구소에 오신 걸 환영해요!</b></div></div>
${tutSec('📋','할 일','<img class="tutbox" src="'+UI('egg_box')+'"><div class="tutgoal">협회에서 보낸 첫 알 받기</div><div class="tutdesc">새 연구소장님이 오신다고 협회에서 첫 알을 보내 왔어요. 알을 깨워서 우리 연구소의 첫 드래곤을 만나 봐요!</div>')}${tutSec('🎁','보상',`<div class="tutrws">${rwCell('egg0','2성 랜덤 알',1)}${rwCell('egg0','1성 랜덤 알',3)}</div>`)}
<button class="btn gold tutbtn" onclick="startGame(pick(BASE6))">수락하기</button></div>`};
{const _sg=startGame;startGame=function(a){_sg(a);setTimeout(()=>{if(QUESTS[S.quest])tutOffer()},500)}}
// 튜토리얼 상자 흔들기 · 완료 표시
{const _m3=SCENES.main.html;SCENES.main.html=function(){let h=_m3();if(!S.started)return h;const q=QUESTS[S.quest];if(q){h=h.replace('<button onclick="questGo()" class="mguide">',`<button onclick="questGo()" class="mguide tutq ${S.qready?'ready':''}">`).replace(/가이드 (\d+)\//,'튜토리얼 $1/');if(S.qready)h=h.replace(/<div style="font-size:13px;color:#8ce99a">보상 · /,'<div style="font-size:14px;color:#ffe066;font-weight:900">✔ 완료! 눌러서 보상 받기 · ')}return h}}
(function(){const st=document.createElement('style');st.textContent=`
.dfb.cap{display:none !important}
.dhb{display:flex;align-items:center;gap:6px;margin-right:10px;position:relative}.dhb small{font-size:13px;line-height:1.15;color:#ffe28a;text-align:right}.dhb em{position:absolute;left:0;right:0;bottom:-14px;font-style:normal;font-size:11px;color:#aab3d6;text-align:center;white-space:nowrap}
.tutwin{width:760px;padding:30px 36px;text-align:center}
.tuthd{display:flex;align-items:center;gap:18px;text-align:left}.tutava{width:96px;height:96px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#d3f9d8,#38d9a9);box-shadow:0 0 0 4px #ffd43b,0 4px 12px #0008;flex:none;overflow:hidden}.tutava img{width:78px;height:78px;object-fit:contain}
.tuthd small{color:#7df5d6;font-weight:900;font-size:18px}.tuthd b{display:block;font-size:32px;line-height:1.25}
.tutsub{color:#fff;font-size:23px;line-height:1.55;margin:18px 0 8px;text-align:left}
.tutsec{margin-top:16px;padding:12px 16px 14px;border-radius:18px;background:#0b1230b3;box-shadow:inset 0 0 0 2px #ffffff1a;text-align:left}
.tutsl{display:inline-block;padding:3px 14px;border-radius:12px;background:linear-gradient(90deg,#ffd43b,#f59f00);color:#2a1a00;font-weight:900;font-size:18px;margin-bottom:8px}
.tutgoal{font-size:27px;font-weight:900;color:#fff}
.tutdesc{font-size:20px;color:#cfd6ff;line-height:1.5;margin-top:4px}
.tutsec .tutrws{margin-top:2px}
.tutrwh{color:#ffe28a;font-weight:900;font-size:22px;margin-top:12px;text-align:left}
.tutrws{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;margin-top:10px}
.tutrw{display:flex;flex-direction:column;align-items:center;min-width:140px;padding:12px 10px;border-radius:18px;background:linear-gradient(160deg,#2a3670,#141b3d);box-shadow:inset 0 0 0 3px #ffd43b77}
.tutrw img{width:76px;height:76px;object-fit:contain}.tutrw span{font-size:19px;color:#e7ebff;font-weight:800;margin-top:4px}.tutrw em{font-style:normal;font-weight:900;font-size:28px;color:#ffe066}
.tutegg{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:12px;text-align:left;font-size:20px}
.tutbtn{margin-top:22px;font-size:30px;padding:16px 90px}
.mguide.tutq{animation:tutwig 3.2s ease-in-out infinite,tutglow 2.4s linear infinite}
.mguide.tutq.ready{animation:tutwig 1.4s ease-in-out infinite,tutgold 1s ease-in-out infinite alternate}
@keyframes tutwig{0%,78%,100%{transform:rotate(0)}82%{transform:rotate(-3deg) scale(1.04)}86%{transform:rotate(3deg) scale(1.04)}90%{transform:rotate(-2deg)}94%{transform:rotate(1deg)}}
@keyframes tutglow{0%{box-shadow:0 0 0 2px #4dabf7,0 0 14px #4dabf7}33%{box-shadow:0 0 0 2px #b983ff,0 0 14px #b983ff}66%{box-shadow:0 0 0 2px #63e6be,0 0 14px #63e6be}100%{box-shadow:0 0 0 2px #4dabf7,0 0 14px #4dabf7}}
@keyframes tutgold{from{box-shadow:0 0 0 3px #ffd43b,0 0 10px #ffb020}to{box-shadow:0 0 0 4px #fff3bf,0 0 26px #ffd43b}}
`;document.head.appendChild(st)})();

// ================= 부화소 배치 · 버튼은 아래 가운데, 보관함은 한 줄 가로 스크롤 =================
{const _hh2=SCENES.hatch.html;SCENES.hatch.html=function(){let h=_hh2.apply(this,arguments);
 h=h.replace('<div style="position:absolute;right:16px;top:14px;display:flex;gap:8px;align-items:center">','<div class="hbar">');
 h=h.replace(/top:310px;bottom:20px;padding:14px 16px/,'top:310px;bottom:86px;padding:12px 16px');
 h=h.replace(/top:310px;bottom:86px;padding:12px 16px/,'top:388px;bottom:84px;padding:10px 16px').replace(/flex:1;height:210px;/g,'flex:1;height:296px;')
  .replace(/<div style="width:84px;height:24px;border-radius:50%;background:#ffffff18"><\/div>/g,`<img src="${UI('nestc')}" style="width:120px;opacity:.55">`)
  .replace('<i class="ico" style="background:radial-gradient(circle at 35% 30%,#fff8,#ff9f43 55%,#ff9f4388)"></i>',`<img src="${UI('hour')}" style="width:30px;height:30px;vertical-align:-8px;margin-right:4px">`);
 h=h.replace('<div class="scroll" style="display:flex;flex-wrap:wrap;gap:10px;max-height:310px">','<div class="hstore">');
 return h}}
{const _ha=SCENES.hatch.after;SCENES.hatch.after=function(){const r=_ha&&_ha.apply(this,arguments);const el=document.querySelector('.hstore');if(el){el.scrollLeft=window._hsl||0;el.onscroll=()=>{window._hsl=el.scrollLeft}}return r}}
{const _go3=window.go;window.go=function(n,a,q){const el=document.querySelector('.hstore');if(el)window._hsl=el.scrollLeft;const r=_go3.apply(this,arguments);if(n==='hatch'){const e2=document.querySelector('.hstore');if(e2){e2.scrollLeft=window._hsl||0;e2.onscroll=()=>{window._hsl=e2.scrollLeft}}}return r}}
(function(){const st=document.createElement('style');st.textContent=`
.hbar{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:12px;align-items:center;z-index:5;white-space:nowrap}
.hbar .btn{font-size:19px !important;padding:10px 22px !important}
.hstore{display:flex;flex-wrap:nowrap;gap:10px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding-bottom:4px}
.hstore::-webkit-scrollbar{display:none}
.hstore>button{flex:none}
.tutx{position:absolute;top:14px;right:14px}
`;document.head.appendChild(st)})();
(function(){const st=document.createElement('style');st.textContent=`.hstore>button{width:150px !important;height:186px !important}.hstore>button>div:first-child{transform:scale(1.15);transform-origin:bottom center;margin-bottom:6px}`;document.head.appendChild(st)})();

// ================= 레이드 종류: 협동 레이드 · 흑월 토벌전 =================
let RAIDTAB='coop';
const MOONATTR=['불','물','풀','바람','바위','전기','빛','어둠'];
function moonAttr(){return MOONATTR[WEEK()%8]}
function moonBody(){const a=moonAttr();return DR.find(d=>d.t==='7성 태초'&&d.a===a)||DR.find(d=>d.t==='7성 태초')}
// 돌파 단계 (60초 동안 준 피해 · 이번 주 최고 기록)
const MOONT=[[300,'동',{blood:3,gold:20000}],[1000,'은',{blood:6,ess:2,gold:40000}],[2500,'금',{gnest:1,ess:4,blood:10}],[5000,'백금',{gnest:2,reag:5,blood:15,ess:6}],[10000,'흑월',{scale:1,blood:25,ess:8,gnest:3}]];
const MOONRWN={blood:'용혈 결정',gold:'골드',ess:'각성의 정수',gnest:'황금 둥지',reag:'안정 시약',scale:'태고의 비늘'};
function moonSync(){if(!S.moon||S.moon.wk!==WEEK())S.moon={wk:WEEK(),best:0,n:0,got:[]};return S.moon}
function moonGive(rw){const out=[];for(const [k,v] of Object.entries(rw)){if(k==='blood')itAdd('용혈 결정',v);else if(k==='ess')itAdd('각성의 정수',v);else if(k==='reag')itAdd('안정 시약',v);else if(k==='scale')itAdd('태고의 비늘',v);else S[k]+=v;out.push(`${MOONRWN[k]} ${fmt(v)}`)}return out}
function moonRun(){if(S.lab.lv<30){lockMsg('레이드는 연구소장 Lv.30에 열려요');return}initContent();if((S.daily.moon||0)>=3){lockMsg('흑월 토벌전은 하루 3번이에요');return}const bs=moonBody(),a=moonAttr();
 startCustom({mode:'raid',k:'moon',moon:1,title:'흑월 토벌전 · 흑월거신',sub:`이번 주 ${a} 속성 · 60초 동안 최대한 많이`,back:'raid',waves:[[{sid:bs.id,lv:150,boss:true}]],emul:1,limit:60,always:true,raidHp:400,bg:'url(img/moon_bg.webp) center/cover',
  onWin(){const u=B.enemies[0];const dmg=Math.round(u.max-u.hp);S.daily.moon=(S.daily.moon||0)+1;const M=moonSync();M.n++;const nb=dmg>M.best;if(nb)M.best=dmg;labExp(300);const got=[`피해 ${fmt(dmg)}`,nb?'이번 주 최고 기록!':`이번 주 최고 ${fmt(M.best)}`];
   MOONT.forEach((t,i)=>{if(M.best>=t[0]&&!M.got.includes(i)){M.got.push(i);got.push(`${t[1]} 돌파! `+moonGive(t[2]).join(' · '))}});save(true);return got},again(){return moonRun()}},false)}
{const _uh=unitHtml;unitHtml=function(u,p){let h=_uh(u,p);if(B&&B.def&&B.def.moon&&u.side!=='a'){h=h.replace(/<img src="[^"]*"/,`<img src="img/${u.hp<u.max*.999&&B.t>20?'moon2':'moon1'}.webp"`).split(esc(u.sp.n)).join('흑월거신')}return h}}
function moonHtml(){const M=moonSync(),bs=moonBody(),a=moonAttr();const nx=MOONT.find(t=>M.best<t[0]);
 return `<div style="position:absolute;inset:0;background:linear-gradient(#0b061899,#0b0618cc),url(img/moon_bg.webp) center/cover"></div>
 <div class="moonbob" style="position:absolute;left:20px;top:70px;width:600px;height:600px"><img src="img/moon1.webp" style="width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 30px #7c3aed99)"></div>
 <div class="out" style="position:absolute;left:60px;bottom:24px;font-size:15px;color:#d0bfff">별을 삼키는 재앙의 용 · 쓰러뜨릴 수 없어요<br>60초 동안 준 피해가 점수예요</div>
 <div class="glass" style="position:absolute;right:24px;top:84px;width:600px;bottom:20px;padding:16px 18px;display:flex;flex-direction:column">
 <b class="out" style="font-size:30px;color:#e5dbff">🌑 흑월거신 <span style="font-size:17px;color:#fff">이번 주 ${ai(a,22)} ${a} 속성</span></b>
 <div style="font-size:14px;color:#cfd6ff;margin-top:4px">매주 월요일에 속성이 바뀌어요 · ${a} 속성에 강한 드래곤으로 도전해 보세요</div>
 <div style="display:flex;gap:10px;align-items:center;margin-top:10px;font-size:18px">${M.got.length?`<img class="medal big" src="${UI('medal'+(Math.max(...M.got)))}">`:''}<span>이번 주 최고</span><b style="font-size:28px;color:#ffe066">${fmt(M.best)}</b>${nx?`<span style="color:#aab3d6;font-size:15px">다음 ${nx[1]} 돌파까지 ${fmt(nx[0]-M.best)}</span>`:'<span style="color:#d0bfff">모든 돌파 완료!</span>'}</div>
 <button class="btn gold" style="font-size:22px;margin-top:10px" onclick="moonRun()">⚔ 도전 (${3-(S.daily.moon||0)}/3)</button>
 <b style="margin-top:12px">돌파 보상 <span style="font-size:13px;color:#aab3d6;font-weight:600">· 주마다 새로 받아요</span></b>
 <div class="scroll" style="flex:1;margin-top:6px;display:flex;flex-direction:column;gap:6px">${MOONT.map((t,i)=>{const ok=M.got.includes(i);return `<div class="moonrow ${ok?'ok':''}"><b><img class="medal" src="${UI('medal'+i)}"> ${t[1]}</b><span>${fmt(t[0])} 이상</span><em>${Object.entries(t[2]).map(([k,v])=>`${MOONRWN[k]} ${fmt(v)}`).join(' · ')}</em>${ok?'<i>받음</i>':''}</div>`}).join('')}</div></div>`}
{const _rh=SCENES.raid.html;SCENES.raid.html=function(){const tabs=`<div class="rtabs"><button class="tab ${RAIDTAB==='coop'?'on':''}" onclick="RAIDTAB='coop';go('raid',undefined,true)">🤝 협동 레이드</button><button class="tab ${RAIDTAB==='moon'?'on':''}" onclick="RAIDTAB='moon';go('raid',undefined,true)"><img src="${UI('medal4')}" style="width:26px;vertical-align:-6px"> 흑월 토벌전</button></div>`;
 if(RAIDTAB==='moon')return moonHtml()+`<button class="btn gray back" onclick="go('dungeon')">←</button><div class="title out">레이드</div>`+tabs;
 return _rh().replace('<div class="title out">주간 레이드</div>','<div class="title out">레이드</div>').replace(/<div class="out" style="position:absolute;left:220px;top:28px;[^"]*">[^<]*<\/div>/,'')+tabs}}
{const _dh2=SCENES.dungeon.html;SCENES.dungeon.html=function(){return _dh2().replace(' 주간 레이드',' 레이드')}}
(function(){const st=document.createElement('style');st.textContent=`
.moonbob{animation:moonbob 4s ease-in-out infinite}@keyframes moonbob{50%{transform:translateY(-8px) scale(1.02)}}
.moonimg{filter:brightness(.28) saturate(1.6) drop-shadow(0 0 18px #9b5cff) drop-shadow(0 0 46px #4c1d95) !important}
.moonsky{position:absolute;inset:0;background-image:radial-gradient(#fff 1px,transparent 1.5px),radial-gradient(#d0bfff 1px,transparent 1.5px);background-size:90px 70px,130px 110px;background-position:10px 20px,50px 40px;opacity:.35}
.rtabs{position:absolute;left:230px;top:18px;display:flex;gap:8px;z-index:5}.rtabs .tab{font-size:17px;padding:8px 18px}
.moonrow{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:12px;background:#0b1230aa;position:relative}.moonrow b{width:84px;font-size:17px}.moonrow span{width:120px;color:#cfd6ff;font-size:14px}.moonrow em{flex:1;font-style:normal;font-size:14px;color:#ffe066}.moonrow.ok{opacity:.55}.moonrow i{font-style:normal;color:#8ce99a;font-weight:900}
`;document.head.appendChild(st)})();
{const _sa=stApply;stApply=function(u,t,k){if(B&&B.def&&B.def.moon&&t&&t.side!=='a'&&(k==='burn'||k==='poison'))return;return _sa.apply(this,arguments)}}

// ================= 3탄 그림 연결 =================
FIMG['용혈 결정']='blood';if(!MATS.includes('용혈 결정'))MATS.push('용혈 결정');
const RARN={'골드':0,'모래시계':1,'모래시계 조각':0,'둥지':1,'황금 둥지':4,'오리하르콘 조각':3,'태고의 비늘':6,'비늘 조각':4,'각성의 정수':4,'돌파의 불씨':3,'안정 시약':2,'진주':1,'큰진주':2,'흑진주':3,'용혈 결정':5,'촉매 상자':3,'연구 코인':2};
// 가방: 아이템마다 등급 틀
{const _bg3=SCENES.bag.html;SCENES.bag.html=function(){let h=_bg3.apply(this,arguments);h=h.replace(/<button class="bsq" style="([^"]*)" onclick="([^"]*)"/g,(m,st,on)=>{const nm=(on.match(/itemPop\('([^']+)'\)/)||[])[1];const r=nm?(RARN[nm]??1):1;return `<button class="bsq fr" style="${st};--fr:url(${UI('ifr'+r)})" onclick="${on}"`});return h.replace(/<div class="bgit">(<img[^>]*>|<span class="fimg[^"]*"[^>]*>[\s\S]*?<\/span>)<b>([^<×]*)/g,(m,ic,nm)=>`<div class="bgit">${ifr(RARN[nm.trim()]??1,ic)}<b>${nm}`)}}
// 메인: 튜토리얼 상자에 도담과 퀘스트 알림
{const _m4=SCENES.main.html;SCENES.main.html=function(){let h=_m4();if(!S.started)return h;if(QUESTS[S.quest])h=h.replace(/(<button onclick="questGo\(\)" class="mguide[^"]*">)<img src="[^"]*"/,`$1<img src="${UI(S.qready?'dodam1':'dodam3')}" class="mgava"`).replace(/(<button onclick="questGo\(\)" class="mguide[^"]*">)/,`$1<img src="${UI('q_bell')}" class="mgbell">`);return h}}
// 잠김 안내: 도담 걱정 얼굴
{const _lm=lockMsg;lockMsg=function(t){_lm(t);const e=document.querySelector('.lockmsg');if(e)e.insertAdjacentHTML('afterbegin',`<img class="lmava" src="${UI('dodam2')}">`)}}
// 전투 뒤로 버튼 = 일시정지
{const _bh3=SCENES.battle.html;SCENES.battle.html=function(){return _bh3().replace('<button class="btn gray back" onclick="leaveBattle()">←</button>',`<button class="pausebtn" onclick="leaveBattle()"><img src="${UI('pause')}"></button>`)}}
// 던전 화면 레이드 버튼에 입구 카드
{const _dh3=SCENES.dungeon.html;SCENES.dungeon.html=function(){return _dh3().replace(/(<button class="raidbtn[^"]*"[^>]*>)/,`$1<img src="img/moon_card.webp" class="raidcard">`)}}
(function(){const st=document.createElement('style');st.textContent=`
.tutwin.glass{background:url(${UI('rw_frame')}) center/100% 100% no-repeat !important;box-shadow:none !important;border:none !important;border-image:none !important;padding:142px 54px 44px !important}
.pausebtn{position:absolute;left:16px;top:12px;width:50px;height:50px;padding:0;border:0;background:none;z-index:6;cursor:pointer}.pausebtn img{width:100%;height:100%}
.bsq.fr{position:relative}.bsq.fr::after{content:'';position:absolute;inset:-3px;background:var(--fr) center/100% 100% no-repeat;pointer-events:none}
.tutwin .tutx{top:112px;right:44px}
.tutbox{float:right;width:120px;margin:-30px 0 0 10px}
.tutava{background:radial-gradient(circle at 35% 30%,#e6fcf5,#63e6be) !important}.tutava img{width:100% !important;height:100% !important;object-fit:cover !important;object-position:50% 20%;transform:scale(1.25)}
.ifr{position:relative;display:inline-flex;align-items:center;justify-content:center;width:86px;height:86px;flex:none}
.ifr::after{content:'';position:absolute;inset:0;background:var(--fr) center/100% 100% no-repeat;pointer-events:none}
.ifr>img,.ifr>span,.ifr>svg{max-width:68%;max-height:68%;width:68% !important;height:auto !important;object-fit:contain}
.bgit .ifr{width:74px;height:74px}
.tutrw img{width:auto;height:auto}
.medal{width:30px;vertical-align:-8px}.medal.big{width:54px;vertical-align:middle}
.moonrow b{width:96px !important;display:flex;align-items:center;gap:4px}
.mguide.tutq{background:url(${UI('q_frame')}) center/100% 100% no-repeat !important;box-shadow:none !important;width:330px !important;padding:10px 16px 10px 12px !important;border-radius:0 !important;overflow:visible}
.mguide.tutq .mgava{width:72px !important;height:72px !important;object-fit:cover;object-position:50% 18%;border-radius:50%;flex:none}
.mgbell{position:absolute;right:-14px;top:-18px;width:40px !important;height:40px !important;animation:bellring 2.2s ease-in-out infinite}
@keyframes bellring{0%,70%,100%{transform:rotate(0)}75%{transform:rotate(-14deg)}80%{transform:rotate(12deg)}85%{transform:rotate(-8deg)}90%{transform:rotate(5deg)}}
.lockmsg{display:flex;align-items:center;gap:10px}.lmava{width:56px;height:56px;object-fit:cover;object-position:50% 20%;border-radius:50%;background:#63e6be55;flex:none}
.lvpan{background:none !important;border:solid transparent;border-width:46px 20px 20px 20px;border-image:url(${UI('lv_frame')}) 150 60 60 60 fill / 46px 20px 20px 20px;box-shadow:none !important;padding:4px 6px !important}
.bpause{background-image:url(${UI('pause')}) !important;background-size:contain !important;background-repeat:no-repeat !important;background-position:center !important;color:transparent !important;font-size:0 !important}
.raidcard{width:38px;height:50px;object-fit:cover;border-radius:6px;vertical-align:middle;margin-right:6px;box-shadow:0 0 0 2px #fff6}
.moonbob{animation:moonbob 4s ease-in-out infinite}
`;document.head.appendChild(st)})();
{const _bb4=battleBg;battleBg=function(){if(B&&B.def&&B.def.moon)return 'url(img/moon_bg.webp) center/cover';return _bb4()}}

// ================= 부화소 새 화면 =================
SCENES.hatch.html=function(){if(S.lab.lv>=35&&S.slots.length<15){while(S.slots.length<15)S.slots.push(null)}const now=Date.now(),many=S.slots.length>5;
 const used=S.slots.filter(Boolean).length,rd=readyIdx().length;
 const pods=S.slots.map((x,i)=>{if(!x)return `<div class="pod empty"><div class="podglass"></div><img class="podnest" src="${UI('nestc')}"><b>빈 둥지</b><span style="white-space:nowrap">알을 눌러 넣어요</span></div>`;
  const e=S.eggs.find(q=>q.eid===x.eid)||x.egg;const sp=byId[e.sid];const tot=x.dur*60000,left=Math.max(0,x.start+tot-now),done=left<=0,pct=tot?Math.min(100,100-left/tot*100):100;
  return `<div class="pod ${done?'ready':''}" style="--sc:${SC[sp.t]}"><div class="podglass"></div><div class="podtag" style="background:${SC[sp.t]}">${SN[sp.t]} ${SL(sp.t)}</div>
   <div class="podegg">${eggSvg(sp,done?'shake':'',many?.9:1.15)}<img class="podstand" src="${UI('g_stand')}"></div>
   ${done?`<button class="btn gold podgo" onclick="hatchSlot(${i})">부화하기!</button>`:`<div class="podbar"><i style="width:${pct}%"></i></div><div class="podtime">${tleft(left)}${e.pers?' <span class="podpers">성격 ?</span>':''}</div>${hgPick(i,left)}`}</div>`}).join('');
 const store=S.eggs.filter(e=>!S.slots.some(x=>x&&x.eid===e.eid)).sort((x,y)=>STARS.indexOf(byId[y.sid].t)-STARS.indexOf(byId[x.sid].t));
 const tiles=store.map(e=>{const sp=byId[e.sid];return `<button class="etile" style="--sc:${SC[sp.t]}" onclick="putEgg('${e.eid}')">${eggSvg(sp,'',.62)}<b style="color:${SC[sp.t]}">${SN[sp.t]} ${SL(sp.t)}</b><span>${e.pers?'성격 ?':(e.dur?tleft(e.dur*60000):'바로 부화')}</span></button>`}).join('');
 return `<div style="position:absolute;inset:0;background:linear-gradient(rgba(8,12,32,.25),rgba(8,12,32,.55) 60%,rgba(6,8,22,.92)),url(img/bg2a.webp) 66.66666666666667% 0%/400% 200% no-repeat"></div>
<button class="btn gray back" onclick="go('main')">←</button><div class="title out">부화소</div><div class="hsub out">알을 둥지에 넣고 기다리면 드래곤이 깨어나요</div>
<div class="htop"><span class="hchip"><img src="${UI('nestc')}">둥지 <b>${used}/${S.slots.length}</b></span><span class="hchip"><img src="${UI('hour')}">모래시계 <b>${fmt(S.hour)}</b></span></div>
<div class="pods ${many?'many':''}">${pods}</div>
<div class="tray"><div class="traytab">보관함 <b>${store.length}</b></div><div class="hstore">${tiles||'<div class="trayempty">보관 중인 알이 없어요 · 믹스 연구소에서 알을 만들어 보자!</div>'}</div></div>
<div class="hacts"><button class="btn hb1" onclick="fillPick()"><img src="${UI('egg0')}">골라 넣기</button><button class="btn hb1" onclick="hourAll()"><img src="${UI('hour')}">모래시계 일괄</button><button class="btn gold hb2 ${rd?'on':''}" onclick="hatchAll()">일괄 부화${rd?` <em>${rd}</em>`:''}</button></div>`};
(function(){const st=document.createElement('style');st.textContent=`
.hsub{position:absolute;left:76px;top:46px;font-size:14px;color:#e7ebff}
.htop{position:absolute;right:18px;top:14px;display:flex;gap:10px}
.hchip{display:flex;align-items:center;gap:6px;padding:4px 14px 4px 6px;border-radius:20px;background:#0b1230d9;box-shadow:inset 0 0 0 2px #7df5d655;font-size:16px;color:#dfe4ff}.hchip img{width:32px;height:32px;object-fit:contain}.hchip b{color:#ffe066;font-size:19px}
.pods{position:absolute;left:18px;right:18px;top:76px;height:362px;display:flex;gap:12px}
.pods.many{overflow-x:auto;scrollbar-width:none}.pods.many::-webkit-scrollbar{display:none}.pods.many .pod{flex:none;width:208px}
.pod{position:relative;flex:1;border-radius:26px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:14px 10px 12px;gap:6px;overflow:hidden;
 background:radial-gradient(ellipse at 50% 78%,color-mix(in srgb,var(--sc,#7df5d6) 38%,transparent),transparent 62%),linear-gradient(180deg,#1b2a5acc,#0b1230ee);
 box-shadow:inset 0 0 0 3px color-mix(in srgb,var(--sc,#7df5d6) 70%,#ffffff22),0 8px 18px #0008}
.podglass{position:absolute;left:10%;right:10%;top:10px;height:46%;border-radius:999px 999px 30px 30px;background:linear-gradient(180deg,#ffffff2e,#ffffff05 70%);box-shadow:inset 0 0 0 2px #ffffff22;pointer-events:none}
.pod.empty{--sc:#7df5d6;background:linear-gradient(180deg,#14204acc,#0b1230e6);box-shadow:inset 0 0 0 3px #7df5d633;justify-content:center}
.pod.empty b{color:#cfd6ff;font-size:19px}.pod.empty span{color:#8b95c9;font-size:13px;text-align:center;padding:0 8px}.podnest{width:130px;opacity:.5;margin-top:40px}
.podtag{position:absolute;top:12px;left:50%;transform:translateX(-50%);padding:3px 14px;border-radius:12px;color:#14102a;font-weight:900;font-size:15px;white-space:nowrap;box-shadow:0 2px 6px #0007;z-index:2}
.podpers{display:inline-block;vertical-align:3px;padding:1px 8px;border-radius:10px;background:linear-gradient(135deg,#5c677d,#343a40);font-size:13px;font-weight:800;z-index:2}
.podegg{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;margin-bottom:0;padding-top:34px}.podegg>svg,.podegg>div,.podegg>img:first-child{position:relative;z-index:1}
.podstand{width:128px;margin-top:-52px;z-index:0}
.podbar{width:86%;height:12px;border-radius:7px;background:#000a;box-shadow:inset 0 0 0 2px #ffffff22;overflow:hidden}.podbar i{display:block;height:100%;border-radius:7px;background:linear-gradient(90deg,#63e6be,#ffe066)}
.podtime{font-size:19px;white-space:nowrap;font-weight:900;color:#fff;text-shadow:0 0 3px #000,0 0 3px #000}
.pod .hgp{transform:scale(.92)}
.pod.ready{animation:podglow 1.2s ease-in-out infinite alternate}
@keyframes podglow{from{box-shadow:inset 0 0 0 3px var(--sc),0 0 12px var(--sc)}to{box-shadow:inset 0 0 0 4px #fff,0 0 34px var(--sc)}}
.podgo{font-size:22px !important;padding:10px 26px !important;margin-bottom:6px}
.tray{position:absolute;left:18px;right:270px;top:470px;bottom:16px;border-radius:22px;background:linear-gradient(180deg,#152048f0,#0b1230f5);box-shadow:inset 0 0 0 2px #7df5d655,0 8px 18px #0009;padding:16px 14px 10px}
.traytab{position:absolute;left:18px;top:-20px;padding:4px 18px;border-radius:14px 14px 0 0;background:linear-gradient(180deg,#2bb6a0,#178a78);font-weight:900;font-size:17px;box-shadow:0 -2px 6px #0006}.traytab b{color:#ffe066;margin-left:4px}
.tray .hstore{height:100%;align-items:center;gap:10px}
.etile{flex:none;width:122px;height:188px;border:0;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:8px 6px;gap:2px;color:#fff;cursor:pointer;
 background:radial-gradient(ellipse at 50% 70%,color-mix(in srgb,var(--sc) 30%,transparent),transparent 65%),#0b1230;box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--sc) 60%,transparent)}
.etile:active{transform:scale(.95)}.etile b{font-size:15px}.etile span{font-size:12px;color:#aab3d6}
.trayempty{color:#aab3d6;font-size:16px;padding:20px}
.hacts{position:absolute;right:18px;top:458px;bottom:16px;width:236px;display:flex;flex-direction:column;gap:10px}
.hacts .btn{display:flex;align-items:center;justify-content:center;gap:8px}.hacts img{width:30px;height:30px;object-fit:contain}
.hb1{flex:1;font-size:18px !important}.hb2{flex:1.5;font-size:25px !important}.hb2 em{font-style:normal;background:#c92a2a;color:#fff;border-radius:12px;padding:0 9px;font-size:18px}
.hb2.on{animation:tutgold 1s ease-in-out infinite alternate}
`;document.head.appendChild(st)})();
// 메인 화면 겹침 정리
(function(){const st=document.createElement('style');st.textContent=`
.mguide.tutq ~ .mchat,.mchat{bottom:124px !important}
.mguide.tutq div{min-width:0}.mguide.tutq div div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:210px}
.mgbell{right:-10px !important;top:-14px !important;width:34px !important;height:34px !important}
.pedit{font-size:14px !important;padding:6px 18px !important;border-radius:16px !important;box-shadow:0 3px 0 #a86800,0 4px 10px #0007 !important}
.mib span{font-size:14px !important;padding:1px 7px !important}
`;document.head.appendChild(st)})();
// 메인 아래쪽 글씨 키우기 · 겹침 정리 2
(function(){const st=document.createElement('style');st.textContent=`
.mib img{width:72px !important;height:72px !important}
.mib span{font-size:16px !important;padding:2px 9px !important;margin-top:0 !important;position:relative;z-index:2}
.mchat{width:250px !important;bottom:128px !important}
.mguide.tutq{width:336px !important;padding:12px 16px 20px 12px !important}
.mguide.tutq div div:nth-child(1){font-size:15px !important}
.mguide.tutq div div:nth-child(2){font-size:20px !important;font-weight:900;margin-top:2px}
.mguide.tutq div div:nth-child(3){display:none !important}
`;document.head.appendChild(st)})();

// ================= 파티 편성 카드: 얼굴 가리지 않게 · 별 등급 틀 =================
const TFR=t=>{const i=STARS.indexOf(t);return 'ifr'+[0,1,2,3,3,4,4,5,5,6][Math.max(0,i)]};
{const _pp=SCENES.prep.html;SCENES.prep.html=function(){let h=_pp.apply(this,arguments);
 h=h.replace(/<div class="pslot( lead)? ?" data-pi="(\d)" data-uid="([^"]+)" style="--t:([^"]+)">/g,(m,ld,pi,uid,t)=>{const d=byUid(uid);if(!d)return m;const sp=byId[d.sid];return `<div class="pslot pc2${ld||''}" data-pi="${pi}" data-uid="${uid}" style="--t:${t};--fr:url(${UI(TFR(sp.t))})"><div class="pst">${sc(sp.t)}</div>`});
 h=h.replace(/<button class="pick( on)? ?" data-lp="([^"]+)" style="--t:([^"]+)"/g,(m,on,uid,t)=>{const d=byUid(uid);if(!d)return m;const sp=byId[d.sid];return `<button class="pick pc2${on||''}" data-lp="${uid}" style="--t:${t};--fr:url(${UI(TFR(sp.t))})"`});
 h=h.replace('grid-template-rows:repeat(2,1fr)','grid-template-rows:1fr');
 return h}}
(function(){const st=document.createElement('style');st.textContent=`
.pc2{background:radial-gradient(ellipse at 50% 35%,color-mix(in srgb,var(--t) 45%,#141a38),#0d1330 75%) !important;box-shadow:0 6px 14px #0009 !important;overflow:visible !important}
.pc2::after{content:'';position:absolute;inset:-5px;background:var(--fr) center/100% 100% no-repeat;pointer-events:none;z-index:4}
.pc2.lead,.pick.pc2.on{box-shadow:0 0 0 3px #ffd43b,0 0 18px #ffd43b !important}
.pslot.pc2{width:134px !important;height:184px !important;border-radius:14px}
.pick.pc2{width:150px;border-radius:14px}
.pick.pc2 .pnm{font-size:18px !important}.pick.pc2 .pgr .gm{--s:22px !important}.pick.pc2 .pgr .gm b{font-size:16px !important}.pick.pc2 .pgr small{font-size:12px !important}
.pc2 .pface{inset:8px 8px 66px 8px !important;border-radius:10px;background-position:50% 25% !important}
.pc2 .pnm{bottom:36px !important;height:28px !important;background:none !important;font-size:16px !important;color:#fff;text-shadow:0 0 3px #000,0 0 3px #000 !important;z-index:3}
.pc2 .pgr{left:8px !important;right:8px !important;top:auto !important;bottom:12px !important;height:24px;justify-content:center;gap:6px !important;z-index:6}
.pc2 .pgr>div{flex-direction:row !important;gap:3px;align-items:center;background:#0009 !important;border-radius:8px;padding:1px 5px 1px 3px !important}
.pc2 .pgr small{font-size:11px !important;margin:0 !important;order:-1;white-space:nowrap;writing-mode:horizontal-tb}
.pc2 .pgr .gm{--s:19px !important}.pc2 .pgr .gm b{font-size:14px !important}
.pc2 .pst{left:8px !important;top:8px !important;z-index:5}.pc2 .pst .sc{font-size:11px !important;padding:1px 6px !important}
.pc2 .plv2{bottom:68px !important;right:8px !important;z-index:5}
.pc2 .chk{z-index:6;right:6px;top:6px}
.pslot.pc2 .pst{left:8px}
.lcrown{z-index:7}
`;document.head.appendChild(st)})();

// 모래시계·둥지 무제한
const UNLIM=99999;function unlimFill(){if(typeof S!=='undefined'&&S&&S.started){if(S.hour<UNLIM)S.hour=UNLIM;if(S.nest<UNLIM)S.nest=UNLIM}}
setInterval(unlimFill,500);{const _gU=window.go;window.go=function(){unlimFill();return _gU.apply(this,arguments)}}

// 카드 별 등급 배지 크게
cardStar=function(sp){const c=SC[sp.t];return `<div class="fstar fst2" style="--c:${c}">${ai(sp.a,24)}<span class="fsn">★${SNUM(sp.t)}</span><span class="fsl">${STL[sp.t]||''}</span></div>`};
(function(){const st=document.createElement('style');st.textContent=`
.fstar.fst2{left:6px;top:6px;gap:3px;padding:2px 9px 2px 3px;border-radius:14px;background:linear-gradient(180deg,var(--c),color-mix(in srgb,var(--c) 55%,#000));box-shadow:0 0 0 2px #000a,0 2px 6px #000a;text-shadow:none;z-index:3}
.fst2 .fsn{font-size:26px;font-weight:900;color:#fff;-webkit-text-stroke:1px #000;paint-order:stroke fill;letter-spacing:-.5px}
.fst2 .fsl{font-size:18px;font-weight:900;color:#fff;-webkit-text-stroke:.8px #000;paint-order:stroke fill}`;document.head.appendChild(st)})();

// 부모 고르기: 남은 횟수순 정렬 · 선택 표시 · 자리 바꾸기
SCENES.mixpick.html=function(){const isA=MIXP.pickFor==='a';const mine=isA?MIXP.a:MIXP.b,other=isA?MIXP.b:MIXP.a;
 const sr=d=>STARS.indexOf(byId[d.sid].t);
 const L=[...S.dragons].filter(d=>byId[d.sid].t!=='7성 태초').sort((x,y)=>{if(isA){const lx=mixLeft(x)>0?1:0,ly=mixLeft(y)>0?1:0;if(lx!==ly)return ly-lx}return sr(y)-sr(x)||G.indexOf(y.comp||y.g)-G.indexOf(x.comp||x.g)||(y.lv||1)-(x.lv||1)});
 const tag=(txt,bg,col)=>`<div style="position:absolute;left:50%;top:-14px;transform:translateX(-50%);z-index:7;padding:3px 14px;border-radius:14px;font-size:19px;font-weight:900;color:${col||'#2a1a00'};background:${bg};border:2px solid #fff;box-shadow:0 2px 8px #000a;white-space:nowrap;pointer-events:none">${txt}</div>`;
 const ring=c=>`<div style="position:absolute;inset:-4px;border-radius:20px;border:4px solid ${c};box-shadow:0 0 18px ${c};z-index:6;pointer-events:none"></div>`;
 const cards=L.map(d=>{const l=mixLeft(d);let on=`MIXP.${MIXP.pickFor}='${d.uid}';go('mix')`,add='',dim=false;
  if(d.uid===other){on='mixSwap()';add=ring('#4dd4ff')+tag(isA?'두 번째 부모 ⇄':'첫 부모 ⇄','#4dd4ff')}
  else if(d.uid===mine){add=ring('#ffd43b')+tag(isA?'✔ 첫 부모':'✔ 두 번째 부모','#ffd43b')}
  if(isA){dim=!l;add+=`<div style="position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);z-index:7;padding:4px 16px;border-radius:14px;font-size:21px;font-weight:900;color:#fff;-webkit-text-stroke:.5px #000;background:${l?'#2b8a3e':'#868e96'};border:2px solid #fff8;box-shadow:0 2px 6px #0008;white-space:nowrap;pointer-events:none">${l?`남은 횟수 ${l}/${mixCap(d)}`:`⏳ ${mixNext(d).replace('충전 중 · ','')}`}</div>`}
  let h=dcard(d,on);return h.replace(/(<div class="dcard[^>]*>)/,m0=>(dim?m0.replace('style="','style="opacity:.5;'):m0)+add)}).join('');
 return sceneBg(`<div style="position:absolute;inset:0;background:#0a1430"></div><button class="btn gray back" onclick="go('mix')">←</button><div class="title out">${isA?'첫 부모':'두 번째 부모'} 고르기</div>
 <div class="scroll" style="position:absolute;left:10px;right:10px;top:84px;bottom:0;padding:18px 0 30px"><div class="grid5" style="row-gap:34px">${cards}</div></div>`,BG2.mix)};

// 5~7성 믹스 확률 하향 (2026-11-29)
Object.assign(MIX56,{"5x5": [85, 13.9, 1, 0.1, 0], "5x5+": [80, 18.35, 1.5, 0.15, 0], "5+x5+": [75, 22.8, 2, 0.2, 0], "5x6": [70, 25.6, 4, 0.4, 0.005], "5+x6": [65, 29.5, 5, 0.5, 0.005], "5x6+": [62, 32.4, 5, 0.6, 0.005], "5+x6+": [55, 37, 7, 1, 0.01], "6x6": [40, 35, 20, 5, 0.05], "6x6+": [30, 35, 27, 8, 0.1], "6+x6+": [20, 35, 33, 12, 0.2]});Object.assign(GP,{"5x5": [0.35392, 0.3008, 0.23105, 0.11173, 0.36386], "5x5+": [0.39674, 0.33878, 0.26195, 0.12073, 0.35289], "5+x5+": [0.43482, 0.37274, 0.28989, 0.12392, 0.34351], "5x6": [0.45901, 0.4032, 0.32328, 0.20367, 0.32826], "5x6|s": [0.23062, 0.20634, 0.12503, 0.15908, 0.05283], "5+x6": [0.4904, 0.4327, 0.34927, 0.21103, 0.31969], "5+x6|s": [0.25516, 0.22948, 0.13096, 0.15574, 0.04187], "5x6+": [0.52354, 0.45101, 0.35453, 0.19231, 0.37271], "5x6+|s": [0.26974, 0.24337, 0.12013, 0.18339, 0.03457], "5+x6+": [0.58156, 0.49037, 0.37956, 0.22219, 0.41579], "5+x6+|s": [0.30471, 0.27537, 0.14149, 0.20906, 0.04029], "6x6": [0.63444, 0.52632, 0.51284, 0.52025, 0.56123], "6x6|s": [0.38381, 0.34757, 0.34841, 0.2969, 0.03623], "6x6+": [0.66963, 0.58257, 0.58524, 0.5977, 0.58625], "6x6+|s": [0.43567, 0.40907, 0.41166, 0.31835, 0.04282], "6+x6+": [0.89948, 0.60084, 0.5989, 0.6058, 0.61199], "6+x6+|s": [0.51687, 0.46609, 0.44134, 0.34988, 0.05376]});
(function(){const st=document.createElement('style');st.textContent=`.etile>b{font-size:17px!important;font-weight:900;color:#fff!important;-webkit-text-stroke:.8px #000;paint-order:stroke fill;padding:1px 8px;border-radius:10px;background:color-mix(in srgb,var(--sc) 70%,#000)}`;document.head.appendChild(st)})();

// 새 버전 알림 (친구 화면이 옛날 버전으로 남지 않게)
(function(){let mine='2611301806';const chk=async()=>{try{const r=await fetch('version.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim();if(!mine){mine=v;return}
 if(v!==mine&&!document.getElementById('newver')){const b=document.createElement('div');b.id='newver';b.style.cssText='position:absolute;left:50%;top:64px;transform:translateX(-50%);z-index:99999;white-space:nowrap;padding:10px 18px;border-radius:16px;background:linear-gradient(180deg,#ffd43b,#f59f00);color:#2a1a00;font-weight:900;font-size:17px;box-shadow:0 4px 14px #000a;cursor:pointer';
  b.textContent='✨ 새 업데이트가 있어요 · 눌러서 적용';b.onclick=()=>{try{save(true)}catch(e){}setTimeout(()=>location.reload(),400)};window.NEWVER=b;(document.getElementById('game')||document.body).appendChild(b)}}catch(e){}};
 chk();setInterval(chk,3*60*1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()})})();

// 부화소 · 별 등급 골라서 넣기 / 바로 부화
let FSEL=null;
function fillStore(){return S.eggs.filter(e=>!S.slots.some(x=>x&&x.eid===e.eid))}
window.fillPick=function(){const st=fillStore();if(!st.length){toast('보관함에 알이 없어요');return}
 const cnt={};st.forEach(e=>{const t=byId[e.sid].t;cnt[t]=(cnt[t]||0)+1});const tiers=STARS.slice().reverse(),has=STARS.filter(t=>cnt[t]);
 if(!FSEL||!has.some(t=>FSEL.has(t)))FSEL=new Set(has);
 closeModal();const m=document.createElement('div');m.className='modal';m.style.background='rgba(3,4,12,.85)';m.onclick=e=>{if(e.target===m)m.remove()};
 const draw=()=>{const n=st.filter(e=>FSEL.has(byId[e.sid].t)).length,free=S.slots.filter(x=>!x).length;
  m.innerHTML=`<div class="glass pop" style="width:780px;padding:20px 24px;text-align:center"><div style="font-size:26px;font-weight:900;color:#ffe28a">🥚 어떤 알을 넣을까요?</div><div style="color:#cfd6ff;font-size:16px;margin:4px 0 16px">여러 개 골라도 돼요 · 높은 등급부터 들어가요</div>
  <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${tiers.map(t=>{const z=!cnt[t],on=!z&&FSEL.has(t);return `<button class="fsel" ${z?'disabled':''} data-t="${t}" style="width:132px;--c:${SC[t]};padding:10px 16px;border-radius:16px;font-size:20px;font-weight:900;color:#fff;-webkit-text-stroke:.6px #000;paint-order:stroke fill;border:3px solid ${on?'#fff':'#fff3'};background:${on?`linear-gradient(180deg,${SC[t]},color-mix(in srgb,${SC[t]} 55%,#000))`:'#ffffff10'};opacity:${z?.3:on?1:.6};cursor:${z?'default':'pointer'};font-size:18px;padding:8px 6px">${on?'✔ ':''}${SN[t]} ${STL[t]||''}<br><span style="font-size:15px">${cnt[t]||0}개</span></button>`}).join('')}</div>
  <div style="display:flex;gap:10px;justify-content:center;margin-top:12px"><button class="btn gray" style="font-size:15px;padding:6px 14px" data-all="1">전체 선택</button><button class="btn gray" style="font-size:15px;padding:6px 14px" data-all="0">전체 해제</button></div>
  <div style="color:#fff;font-size:17px;margin:16px 0 12px">고른 알 <b style="color:#ffe28a">${n}개</b> · 빈 둥지 <b style="color:#7df5d6">${free}칸</b></div>
  <div style="display:flex;gap:12px;justify-content:center"><button class="btn gray" onclick="closeModal()">닫기</button><button class="btn" ${n&&free?'':'disabled'} data-go="0">둥지에 넣기</button><button class="btn gold" ${n&&(free||readyIdx().length)?'':'disabled'} data-go="1">넣고 바로 부화</button></div></div>`;
  m.querySelectorAll('.fsel').forEach(b=>b.onclick=()=>{const t=b.dataset.t;FSEL.has(t)?FSEL.delete(t):FSEL.add(t);draw()});
  m.querySelectorAll('[data-all]').forEach(b=>b.onclick=()=>{FSEL=b.dataset.all==='1'?new Set(has):new Set();draw()});
  m.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>fillSel(b.dataset.go==='1'))};
 draw();$('#game').appendChild(m)};
window.fillSel=function(now){const sr=e=>STARS.indexOf(byId[e.sid].t);const L=fillStore().filter(e=>FSEL.has(byId[e.sid].t)).sort((a,b)=>sr(b)-sr(a)||a.dur-b.dur);let n=0;
 for(const e of L){const i=S.slots.indexOf(null);if(i<0)break;S.slots[i]={eid:e.eid,start:Date.now(),dur:e.dur};n++}
 closeModal();
 if(now){S.slots.forEach(x=>{if(!x)return;while(S.hour>0&&Date.now()<x.start+x.dur*60000){S.hour--;x.start-=20*60000}});save(true);if(readyIdx().length){go('hatch');hatchAll()}else{go('hatch');toast(n?`알 ${n}개를 넣었어요 · 모래시계가 부족해요`:'넣을 알이 없어요')}return}
 save();go('hatch');toast(n?`알 ${n}개를 둥지에 넣었어요`:(S.slots.includes(null)?'고른 등급의 알이 없어요':'빈 둥지가 없어요'))};

// 유전자 주입 7번 기회 · 확률표는 그대로 (2026-11-29)
const GZT=7;Object.assign(GP,{"1x1": [0.824508, 0.775888, 0.702147, 0.624404, 0.063408], "1x2": [0.871636, 0.772614, 0.624839, 0.478177, 0.332844], "1x3": [0.95, 0.88176, 0.729164, 0.572841, 0.411146], "1x4": [0.709205, 0.655763, 0.573609, 0.486441, 0.0515], "1x4+": [0.540778, 0.497583, 0.432103, 0.055537, 0.139474], "2x2": [0.779917, 0.75241, 0.708542, 0.659652, 0.006145], "2x3": [0.434517, 0.378736, 0.298972, 0.223597, 0.152287], "2x4": [0.418345, 0.369561, 0.297857, 0.227622, 0.076533], "2x4+": [0.465514, 0.409568, 0.328048, 0.249079, 0.111032], "3x3": [0.124367, 0.109208, 0.104612, 0.136803, 0.014515], "3x4": [0.276006, 0.250229, 0.210178, 0.101967, 0.004344], "3x4+": [0.298313, 0.270084, 0.226355, 0.145656, 0.005038], "4x4": [0.289533, 0.259036, 0.212857, 0.165939, 0.012605], "4x4+": [0.350767, 0.316899, 0.264743, 0.210423, 0.009384], "4+x4+": [0.393964, 0.358401, 0.303074, 0.244524, 0.008139], "5x5": [0.236773, 0.208111, 0.166466, 0.058677, 0.131636], "5x5+": [0.267974, 0.236186, 0.189766, 0.063793, 0.128093], "5+x5+": [0.295876, 0.261664, 0.21141, 0.065804, 0.125025], "5x6": [0.324854, 0.286139, 0.229693, 0.109615, 0.120256], "5+x6": [0.350128, 0.309216, 0.249288, 0.114156, 0.117409], "5x6+": [0.364896, 0.322725, 0.260961, 0.104233, 0.138351], "5+x6+": [0.401073, 0.354433, 0.286416, 0.12196, 0.156959], "6x6": [0.500704, 0.42902, 0.329161, 0.300507, 0.225365], "6x6+": [0.565372, 0.483053, 0.367661, 0.352872, 0.240504], "6+x6+": [0.636442, 0.546093, 0.417218, 0.375298, 0.263089], "5x6|s": [0.165369, 0.1472, 0.077447, 0.082499, 0.018145], "5+x6|s": [0.183776, 0.1644, 0.081346, 0.080873, 0.014374], "5x6+|s": [0.194729, 0.174856, 0.074611, 0.095554, 0.011884], "5+x6+|s": [0.221353, 0.199111, 0.08837, 0.109646, 0.013915], "6x6|s": [0.284512, 0.253916, 0.225398, 0.160765, 0.012743], "6x6+|s": [0.33243, 0.297814, 0.270441, 0.174445, 0.01517], "6+x6+|s": [0.390706, 0.352921, 0.294008, 0.194187, 0.019208]});

// ===== 퀄리티 패스 (2026-11-29) =====
// 주입 임팩트
window.gzFx=function(m,b,ok,l,sm){const eg=b.querySelector('.gegg');const col=ok?(l>=5?'#ffd43b':l>=4?'#ff922b':l>=3?'#b983ff':'#7df5d6'):'#ff4d4d';
 if(!sm){const fl=document.createElement('div');fl.className='gzflash';fl.style.setProperty('--c',col);m.appendChild(fl);setTimeout(()=>fl.remove(),500);
  const w=m.querySelector('.gwrap');w.classList.remove('shk','shk2');void w.offsetWidth;w.classList.add(ok&&l>=4?'shk2':'shk')}
 const n=sm?6:(ok?10+l*4:6);for(let i=0;i<n;i++){const sp=document.createElement('i');sp.className='gzsp';const a=Math.random()*Math.PI*2,d=(sm?40:80)+Math.random()*(sm?40:90)*(ok?1+l*.15:.6);
  sp.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d-20}px;--c:${col};--s:${(sm?5:8)+Math.random()*(sm?4:8)}px;animation-delay:${Math.random()*.06}s`;eg.appendChild(sp);setTimeout(()=>sp.remove(),900)}
 const ring=document.createElement('i');ring.className='gzring';ring.style.setProperty('--c',col);eg.appendChild(ring);setTimeout(()=>ring.remove(),700);
 const ei=b.querySelector('.geimg');if(ei){ei.classList.remove('gok','gno');void ei.offsetWidth;ei.classList.add(ok?'gok':'gno')}
 const pop=b.querySelector('.gzpop');if(pop){pop.textContent=ok?(l>=5?'완성!!':l>=4?'대성공!':'성공!'):'실패…';pop.className='gzpop';void pop.offsetWidth;pop.className='gzpop '+(ok?'ok':'no')}
 if(!sm){const n=m.querySelectorAll('.gztries i.used').length,T=m.querySelectorAll('.gztries i').length;let bn=m.querySelector('.gzban');if(!bn){bn=document.createElement('div');bn.className='gzban';m.appendChild(bn)}
  bn.innerHTML=`<small>${n}/${T}번째 주입</small><b>${ok?(l>=5?'완성!!':l>=4?'대성공!':'성공!'):'실패…'}</b>`;bn.className='gzban';void bn.offsetWidth;bn.className='gzban '+(ok?'ok':'no')+(ok&&l>=4?' big':'')}
 b.style.setProperty('--lvc',col);b.dataset.lv=l;
 try{if(navigator.vibrate)navigator.vibrate(ok?(l>=4?[30,40,60]:25):[60])}catch(e){}};
// 자질 도장 화려하게
{const _grQ=gr;gr=function(g,s){const c=g==='EX'?'gx':/^SS/.test(g)?'gss':/^S/.test(g)?'gs':g==='A'?'ga':'';return c?_grQ(g,s).replace('class="gm ','class="gm '+c+' '):_grQ(g,s)}}
// 일괄 부화 결과 크게
{const _haQ=hatchAll;hatchAll=function(){const r=_haQ.apply(this,arguments);const ms=document.querySelectorAll('#game .modal');const m=ms[ms.length-1];if(m&&m.textContent.includes('일괄 부화')){m.classList.add('hatres');const n=m.querySelectorAll('.pop').length;if(n<=5)m.classList.add('few');else if(n<=10)m.classList.add('mid')}return r}}
(function(){const st=document.createElement('style');st.textContent=`
/* 버튼 전체 크게 */
#game .btn{font-size:21px !important;padding:12px 26px !important;min-height:52px;border-radius:16px}
#game .btn.back{min-height:0;padding:6px 14px !important;font-size:24px !important}
#game .hacts .btn{min-height:64px;font-size:22px !important}
#game .hacts img{width:38px !important;height:38px !important}
/* 드래곤 카드 배경: 등급색으로 꽉 */
.fcard .fin{background:
 radial-gradient(ellipse 70% 55% at 50% 40%,color-mix(in srgb,var(--sc) 60%,transparent),transparent 70%),
 radial-gradient(ellipse 120% 50% at 50% 115%,color-mix(in srgb,var(--sc) 55%,transparent),transparent 70%),
 repeating-conic-gradient(from 0deg at 50% 40%,color-mix(in srgb,var(--sc) 14%,transparent) 0 6deg,transparent 6deg 18deg),
 linear-gradient(180deg,color-mix(in srgb,var(--sc) 55%,#1a1f40),color-mix(in srgb,var(--sc) 28%,#0e1230) 78%) !important;
 box-shadow:inset 0 0 34px color-mix(in srgb,var(--sc) 55%,transparent),inset 0 -40px 40px #0008}
.fcard .fin::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,#ffffff22 45%,transparent 60%);pointer-events:none}
.fcard .fname,.fcard .fbot{z-index:2}
.fcard .fbot{background:#0006;border-radius:10px;padding:2px 6px;left:10px;right:10px}
.fcard .fname b{-webkit-text-stroke:.6px #000;paint-order:stroke fill}
.fcard .fart img{filter:drop-shadow(0 0 14px color-mix(in srgb,var(--sc) 70%,transparent)) drop-shadow(0 8px 8px #000a) !important}
.fcard.un .fin{background:linear-gradient(180deg,#1f2440,#121630) !important;box-shadow:none}
/* 자질 도장 */
.gm{filter:drop-shadow(0 2px 3px #000c)}
.gm.ga{filter:drop-shadow(0 0 6px #4dabf7) drop-shadow(0 2px 3px #000c)}
.gm.gs{filter:drop-shadow(0 0 8px #ff922b) drop-shadow(0 2px 3px #000c);animation:gmPulse 1.6s ease-in-out infinite}
.gm.gss{animation:gmRain 2.4s linear infinite,gmPulse 1.2s ease-in-out infinite}
.gm.gx{animation:gmRain 1.6s linear infinite,gmPulse 1s ease-in-out infinite}
.gm.gs::after,.gm.gss::after,.gm.gx::after{content:'';position:absolute;inset:0;border-radius:4px;background:linear-gradient(110deg,transparent 35%,#fffc 50%,transparent 65%);background-size:300% 100%;mix-blend-mode:overlay;animation:gmShine 2.2s ease-in-out infinite;pointer-events:none}
.gm.gss::before,.gm.gx::before{content:'✦';position:absolute;right:-6px;top:-8px;font-size:calc(var(--s)*.5);color:#fff;text-shadow:0 0 6px #ffd43b;animation:gmTw 1.2s ease-in-out infinite;z-index:2}
.gm.gs b,.gm.gss b{-webkit-text-stroke:.6px #000;paint-order:stroke fill}
@keyframes gmPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes gmRain{0%{filter:drop-shadow(0 0 8px #ff6b6b) drop-shadow(0 2px 3px #000c)}25%{filter:drop-shadow(0 0 10px #ffd43b) drop-shadow(0 2px 3px #000c)}50%{filter:drop-shadow(0 0 10px #69db7c) drop-shadow(0 2px 3px #000c)}75%{filter:drop-shadow(0 0 10px #4dabf7) drop-shadow(0 2px 3px #000c)}100%{filter:drop-shadow(0 0 8px #ff6b6b) drop-shadow(0 2px 3px #000c)}}
@keyframes gmShine{0%{background-position:150% 0}60%,100%{background-position:-150% 0}}
@keyframes gmTw{0%,100%{opacity:.3;transform:scale(.6) rotate(0)}50%{opacity:1;transform:scale(1.2) rotate(45deg)}}
/* 주입 게이지 크게 + 임팩트 */
.gzm .gwrap:not(.multi){zoom:1.1}
.gzm .gwrap.multi{zoom:1.08}
.gzm .gztitle{font-size:30px}.gzm .gzsub{font-size:16px}
.gzm .gztries i{width:20px !important;height:20px !important;margin:0 4px}
.gzm .gbtns .btn{font-size:24px !important;padding:14px 34px !important}
.gzm .gzp{font-size:19px}.gzm .gzp b{font-size:24px}
.gzm .gzpop{font-size:34px !important;font-weight:900;-webkit-text-stroke:1.5px #000;paint-order:stroke fill}
.gzm .gbox[data-lv="4"] .gzp b,.gzm .gbox[data-lv="3"] .gzp b{color:#ff922b;animation:gmPulse .6s ease-in-out infinite;display:inline-block}
.gzm .gbox.tense .gegg{animation:gzBeat .7s ease-in-out infinite}
.gzm .gbox.tense{filter:drop-shadow(0 0 18px var(--lvc,#ff922b))}
@keyframes gzBeat{0%,100%{transform:scale(1)}15%{transform:scale(1.06)}30%{transform:scale(1)}45%{transform:scale(1.04)}}
.gzflash{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,var(--c),transparent 65%);opacity:0;animation:gzFl .45s ease-out;pointer-events:none;z-index:5;mix-blend-mode:screen}
@keyframes gzFl{0%{opacity:.75}100%{opacity:0}}
.gwrap.shk{animation:gzShk .28s}.gwrap.shk2{animation:gzShk2 .45s}
@keyframes gzShk{0%,100%{translate:0 0}25%{translate:-5px 2px}50%{translate:5px -2px}75%{translate:-3px 1px}}
@keyframes gzShk2{0%,100%{translate:0 0;scale:1}15%{translate:-9px 4px;scale:1.03}35%{translate:9px -4px}55%{translate:-6px 3px}75%{translate:4px -2px}}
.gegg{overflow:visible}
.gzsp{position:absolute;left:50%;top:55%;width:var(--s);height:var(--s);margin:calc(var(--s)/-2);border-radius:50%;background:radial-gradient(circle,#fff,var(--c) 60%,transparent 70%);box-shadow:0 0 10px var(--c);animation:gzSp .8s cubic-bezier(.2,.8,.3,1) forwards;pointer-events:none;z-index:4}
@keyframes gzSp{0%{transform:translate(0,0) scale(1.2);opacity:1}100%{transform:translate(var(--x),var(--y)) scale(.2);opacity:0}}
.gzring{position:absolute;left:50%;top:55%;width:40px;height:40px;margin:-20px;border-radius:50%;border:5px solid var(--c);box-shadow:0 0 20px var(--c);animation:gzRg .6s ease-out forwards;pointer-events:none;z-index:3}
@keyframes gzRg{0%{transform:scale(.3);opacity:1}100%{transform:scale(5);opacity:0}}
.geimg.gok{animation:geOk .45s cubic-bezier(.3,1.6,.5,1)}.geimg.gno{animation:geNo .4s}
@keyframes geOk{0%{transform:scale(1)}35%{transform:scale(1.22) translateY(-10px)}100%{transform:scale(1)}}
@keyframes geNo{0%,100%{transform:rotate(0)}20%{transform:rotate(-9deg)}40%{transform:rotate(8deg)}60%{transform:rotate(-5deg)}80%{transform:rotate(3deg)}}
/* 일괄 부화 결과 크게 */
.hatres.few>div{zoom:1.35}.hatres.mid>div{zoom:1.12}
.hatres .pop{transition:transform .2s}
`;document.head.appendChild(st)})();
(function(){const st=document.createElement('style');st.textContent=`
.mbar{left:270px !important;right:225px !important;gap:8px !important}
.mib img{width:88px !important;height:88px !important}
.mib span{font-size:19px !important;padding:2px 11px !important;-webkit-text-stroke:.5px #000}
.fcard .fq .gm{--s:28px !important}.fcard .fq .gm b{font-size:19px !important}.fcard .fq{font-size:14px;color:#fff}
.fcard .fgr .gm{--s:34px !important}.fcard .fgr .gm b{font-size:24px !important}
`;document.head.appendChild(st)})();

// 5성 이상 탄생 연출 (확대)
window.gzBig=function(m,e){const sp=byId[e.sid],c=SC[sp.t];m._hold=(m._hold||0)+1;
 const o=document.createElement('div');o.className='gzbig';o.style.setProperty('--c',c);
 o.innerHTML=`<div class="gzrays"></div><div class="gzbin"><div class="gzbt">${SNUM(sp.t)>=6?'🔥 대박!! 🔥':'✨ 대박! ✨'}</div><div class="gzbe">${eggSvg(sp,'pop',2.6)}</div><div class="gzbs">${SN[sp.t]} ${SL(sp.t)} 알 탄생!</div><div class="gzbh">눌러서 계속</div></div>`;
 for(let i=0;i<36;i++){const k=document.createElement('i');k.className='gzsp';const a=Math.random()*Math.PI*2,d=160+Math.random()*260;k.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--c:${i%3?c:'#fff'};--s:${8+Math.random()*12}px;left:50%;top:48%;animation-duration:1.2s;animation-delay:${Math.random()*.25}s`;o.appendChild(k)}
 const fl=document.createElement('div');fl.className='gzflash';fl.style.cssText='--c:#fff;z-index:40;animation-duration:.7s';m.appendChild(fl);setTimeout(()=>fl.remove(),800);
 try{if(navigator.vibrate)navigator.vibrate([80,60,160])}catch(x){}
 let gone=false;const close=()=>{if(gone)return;gone=true;o.classList.add('out');setTimeout(()=>{o.remove();m._hold--},300)};
 o.onclick=close;setTimeout(close,2600);m.appendChild(o)};
(function(){const st=document.createElement('style');st.textContent=`
.gbox.gzburst{box-shadow:0 0 0 4px #ffd43b,0 0 40px #ffb020;border-radius:18px;animation:gzBoxPop .5s cubic-bezier(.3,1.6,.5,1)}
@keyframes gzBoxPop{0%{transform:scale(1)}40%{transform:scale(1.15)}100%{transform:scale(1)}}
.gzbig{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 48%,color-mix(in srgb,var(--c) 55%,transparent),#000d 70%);animation:gzbIn .35s ease-out;cursor:pointer;overflow:hidden}
.gzbig.out{animation:gzbOut .3s ease-in forwards}
@keyframes gzbIn{0%{opacity:0}100%{opacity:1}}@keyframes gzbOut{to{opacity:0;transform:scale(1.1)}}
.gzrays{position:absolute;left:50%;top:48%;width:1600px;height:1600px;margin:-800px;background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--c) 45%,transparent) 0 8deg,transparent 8deg 20deg);animation:gzRot 8s linear infinite;mask:radial-gradient(circle,#000 10%,transparent 55%);-webkit-mask:radial-gradient(circle,#000 10%,transparent 55%)}
@keyframes gzRot{to{transform:rotate(360deg)}}
.gzbin{position:relative;text-align:center;animation:gzbZoom .6s cubic-bezier(.2,1.6,.4,1)}
@keyframes gzbZoom{0%{transform:scale(.2)}100%{transform:scale(1)}}
.gzbt{font-size:56px;font-weight:900;color:#fff;-webkit-text-stroke:2px #000;paint-order:stroke fill;text-shadow:0 0 24px var(--c);animation:gmPulse .8s ease-in-out infinite}
.gzbe{filter:drop-shadow(0 0 40px var(--c)) drop-shadow(0 0 80px var(--c));margin:4px 0;animation:gzBeat 1s ease-in-out infinite}
.gzbs{font-size:44px;font-weight:900;color:var(--c);-webkit-text-stroke:2px #000;paint-order:stroke fill;text-shadow:0 0 20px var(--c)}
.gzbh{margin-top:10px;font-size:18px;color:#fffa}
`;document.head.appendChild(st)})();

// 5성끼리 믹스: 5성+ 낮추고 5성 올림
Object.assign(MIX56,{"5x5": [92, 6.9, 1, 0.1, 0], "5x5+": [88, 10.35, 1.5, 0.15, 0], "5+x5+": [84, 13.8, 2, 0.2, 0]});Object.assign(GP,{"5x5": [0.184702, 0.160556, 0.126299, 0.122299, 0.13459], "5x5+": [0.21777, 0.189612, 0.149505, 0.117488, 0.131282], "5+x5+": [0.245625, 0.214364, 0.169605, 0.113463, 0.128496]});

// 5~6성 믹스: 5성+·6성 하향 (3)
Object.assign(MIX56,{"5x5": [95, 4.89, 0.1, 0.01, 0], "5x5+": [92.28, 7.5, 0.2, 0.02, 0], "5+x5+": [89.67, 10, 0.3, 0.03, 0], "5x6": [83.9, 15, 1, 0.1, 0.005], "5+x6": [80.57, 18, 1.3, 0.13, 0.005], "5x6+": [77.55, 21, 1.3, 0.15, 0.005], "5+x6+": [72.95, 25, 1.8, 0.25, 0.01], "6x6": [60, 25, 12, 3, 0.05], "6x6+": [54, 25, 16, 5, 0.1], "6+x6+": [50, 22, 20, 8, 0.2]});Object.assign(GP,{"5x5": [0.1511723, 0.1330594, 0.1066046, 0.0189001, 0.1424314], "5x5+": [0.1792633, 0.1578815, 0.1266326, 0.0237831, 0.1392032], "5+x5+": [0.2014416, 0.1776758, 0.1428533, 0.0260136, 0.1367216], "5x6": [0.2437019, 0.2145357, 0.1720266, 0.0540181, 0.1310812], "5x6|s": [0.111382, 0.0981838, 0.0371374, 0.0910174, 0.0742398], "5+x6": [0.2642461, 0.2330791, 0.1874944, 0.0568614, 0.1287664], "5+x6|s": [0.124919, 0.110438, 0.0393609, 0.0889821, 0.0569696], "5x6+": [0.2819941, 0.2489011, 0.2005214, 0.048532, 0.1459122], "5x6+|s": [0.1367122, 0.1212222, 0.0338031, 0.1008675, 0.0490788], "5+x6+": [0.3092203, 0.2719861, 0.2180917, 0.055438, 0.1698184], "5+x6+|s": [0.1545861, 0.1369144, 0.0390301, 0.1190415, 0.0577518], "6x6": [0.3671708, 0.3056285, 0.2955284, 0.3080783, 0.250686], "6x6|s": [0.1884133, 0.194826, 0.2221149, 0.1739986, 0.0223257], "6x6+": [0.3418017, 0.3437381, 0.3545928, 0.3865431, 0.2885207], "6x6+|s": [0.2030143, 0.2247156, 0.2812294, 0.2022098, 0.0257198], "6+x6+": [0.3277616, 0.3565058, 0.4166841, 0.5110813, 0.3325026], "6+x6+|s": [0.201379, 0.2614484, 0.3757186, 0.2358667, 0.0305543]});

// 5~7성 믹스: 5성+·6성·7성 극한 하향 (5)
Object.assign(MIX56,{"5x5": [98.95, 1, 0.05, 0, 0], "5x5+": [97.92, 2, 0.08, 0, 0], "5+x5+": [96.89, 3, 0.11, 0, 0], "5x6": [96.8, 3, 0.18, 0.02, 0.001], "5+x6": [95.75, 4, 0.22, 0.03, 0.001], "5x6+": [94.7, 5, 0.26, 0.04, 0.001], "5+x6+": [93.6, 6, 0.35, 0.05, 0.002], "6x6": [85, 10, 4.5, 0.5, 0.005], "6x6+": [80, 12, 7, 1, 0.01], "6+x6+": [73, 15, 10, 2, 0.02]});Object.assign(GP,{"5x5": [0.19207073, 0.16833408, 0.1339762, 0.1010151, 0.06875066], "5x5+": [0.23156697, 0.20351538, 0.16264633, 0.12313098, 0.05313843], "5+x5+": [0.25894456, 0.22806168, 0.18285469, 0.13888625, 0.04744082], "5x6": [0.12870602, 0.11234354, 0.08890974, 0.0565124, 0.15851972], "5x6|s": [0.04470307, 0.03925631, 0.03698656, 0.10620855, 0.07662724], "5+x6": [0.14394852, 0.1252199, 0.09863685, 0.05218667, 0.19070609], "5+x6|s": [0.05213608, 0.04576681, 0.03436403, 0.12657334, 0.05100356], "5x6+": [0.15735381, 0.13644092, 0.10700849, 0.04941663, 0.21178427], "5x6+|s": [0.05884871, 0.05165179, 0.03271314, 0.14017361, 0.03813116], "5+x6+": [0.169082, 0.14687821, 0.11548307, 0.05400787, 0.19542654], "5+x6+|s": [0.06538062, 0.05732219, 0.03600424, 0.1316103, 0.06048043], "6x6": [0.18138511, 0.19348738, 0.23286949, 0.32112463, 0.13370111], "6x6|s": [0.08718747, 0.11539905, 0.21986607, 0.08899026, 0.0145175], "6x6+": [0.19488964, 0.21963228, 0.28102164, 0.39104542, 0.160835], "6x6+|s": [0.09879993, 0.14588769, 0.27151613, 0.10840524, 0.01403726], "6+x6+": [0.22536907, 0.25413912, 0.31948539, 0.42870908, 0.20901581], "6+x6+|s": [0.12077363, 0.17633371, 0.30224972, 0.1428301, 0.01353332]});
(function(){const st=document.createElement('style');st.textContent=`
#game .btn[style*="flex:"]:not([style*="flex:none"]){padding-left:6px !important;padding-right:6px !important;font-size:17px !important;min-height:46px}
.dskl .skic,.dskl>*{filter:drop-shadow(0 2px 4px #000c)}
.dpers{position:relative;display:inline-flex;align-items:center;gap:8px;padding:6px 16px 6px 12px;border-radius:16px;background:var(--pb);border:2px solid #fff9;box-shadow:0 0 14px #0008,inset 0 1px 0 #fff6;overflow:hidden}
.dpers small{font-size:13px;font-weight:900;color:#fffc;background:#0005;padding:1px 7px;border-radius:8px}
.dpers b{font-size:24px;font-weight:900;color:#fff;-webkit-text-stroke:1px #000;paint-order:stroke fill}
.dpers i{font-style:normal;font-size:14px;font-weight:900;color:#fff;background:#0006;padding:1px 8px;border-radius:8px}
.dpers.pt-복합,.dpers.pt-삼중,.dpers.pt-유일{animation:gmPulse 1.8s ease-in-out infinite}
.dpers.pt-삼중{box-shadow:0 0 18px #b197fc}.dpers.pt-유일{box-shadow:0 0 22px #ffd43b;background-size:200% 100%;animation:gmPulse 1.4s ease-in-out infinite,dpRain 3s linear infinite}
@keyframes dpRain{to{background-position:200% 0}}
.dpers::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,#fff8 50%,transparent 65%);background-size:300% 100%;animation:gmShine 2.6s ease-in-out infinite;pointer-events:none}
.dpb{display:flex;gap:6px;flex-wrap:wrap}.dpb span{font-size:16px;font-weight:900;color:#fff;background:#ffd43b22;border:1px solid #ffd43b88;padding:3px 10px;border-radius:10px}.dpb b{color:#ffd43b;font-size:19px}
`;document.head.appendChild(st)})();

// 드래곤 카드에 성격 표시
{const _dcP=dcard;dcard=function(d,on){let h=_dcP(d,on);if(d&&d.pers){const t=persTier(d.pers);h=h.replace('<div class="fname">',`<div class="fpers pt-${t}" style="--pb:${PTC[t]}">${d.pers}${t!=='단일'?`<i>${t}</i>`:''}</div><div class="fname">`)}return h}}
(function(){const st=document.createElement('style');st.textContent=`
.fpers{position:absolute;left:10px;top:162px;z-index:3;display:flex;align-items:center;gap:4px;padding:2px 10px;border-radius:11px;background:var(--pb);border:1.5px solid #fffa;font-size:16px;font-weight:900;color:#fff;-webkit-text-stroke:.6px #000;paint-order:stroke fill;box-shadow:0 2px 6px #000a;overflow:hidden}
.fpers i{font-style:normal;font-size:11px;-webkit-text-stroke:0;background:#0006;padding:0 5px;border-radius:6px}
.fpers.pt-복합,.fpers.pt-삼중,.fpers.pt-유일{animation:gmPulse 1.8s ease-in-out infinite}
.fpers.pt-유일{background-size:200% 100%;animation:gmPulse 1.4s ease-in-out infinite,dpRain 3s linear infinite;box-shadow:0 0 12px #ffd43b}
.fpers.pt-삼중{box-shadow:0 0 12px #b197fc}
`;document.head.appendChild(st)})();
(function(){const st=document.createElement('style');st.textContent=`
/* UI 균형 패스 */
.tab{white-space:nowrap;flex:none}
#game .tab{font-size:18px;padding:3px 22px 11px !important;min-height:50px;line-height:1.15;display:inline-flex;align-items:center;justify-content:center;gap:5px;box-sizing:border-box}
.dpers{white-space:nowrap;flex:none}.dpb{flex:1;min-width:0}.dpb span{font-size:14px;padding:2px 7px}.dpb b{font-size:16px}
.dskl{top:136px !important}
#game .tab.lg{padding:3px 24px 11px !important;font-size:18px !important;min-height:46px}
.pod .hgp{transform:scale(1.25);margin:6px 0}
.podtag{font-size:17px !important;padding:4px 16px !important}
.podtime{font-size:22px !important}
.pod.empty span{font-size:15px !important}
.hstore>button{width:160px !important}
.mixchips span{font-size:16px}
`;document.head.appendChild(st)})();
// 아이폰 가벼운 모드: 무거운 필터·블렌드·무한 필터 애니메이션 끄기 (흰 화면 방지)
(function(){const st=document.createElement('style');st.textContent=`
.gm,.gm.ga,.gm.gs,.gm.gss,.gm.gx{filter:none !important;animation:none !important}
.gm.ga b{text-shadow:0 0 6px #4dabf7,0 1px 2px #000}
.gm.gs b{text-shadow:0 0 8px #ff922b,0 1px 2px #000}
.gm.gss b,.gm.gx b{text-shadow:0 0 8px #ffd43b,0 0 14px #ff6b6b,0 1px 2px #000}
.gm.gs::after,.gm.gss::after,.gm.gx::after{mix-blend-mode:normal !important;opacity:.55}
.fcard .gm::after,.fcard .gm::before{display:none !important}
.fcard .fart img{filter:drop-shadow(0 4px 6px #000a) !important}
.fcard .fin{box-shadow:inset 0 0 24px color-mix(in srgb,var(--sc) 45%,transparent) !important}
.fcard .fin::after{display:none}
.fpers,.fpers.pt-복합,.fpers.pt-삼중,.fpers.pt-유일{animation:none !important;box-shadow:0 2px 6px #000a !important}
.gzflash{mix-blend-mode:normal !important}
.gzm .gbox.tense{filter:none !important;box-shadow:0 0 18px var(--lvc,#ff922b);border-radius:18px}
.gzbe{filter:drop-shadow(0 0 30px var(--c)) !important}
.dpers::after{animation-duration:3.5s}
`;document.head.appendChild(st)})();
(function(){const st=document.createElement('style');st.textContent=`
@keyframes gzpop{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.25)}70%{opacity:1;transform:translate(-50%,-6px) scale(1)}100%{opacity:0;transform:translate(-50%,-16px) scale(.95)}}
.gzpop.ok,.gzpop.no{animation:gzpop .9s ease-out forwards !important}
.gzban{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);z-index:20;pointer-events:none;text-align:center;opacity:0;white-space:nowrap}
.gzban small{display:block;font-size:20px;font-weight:900;color:#fff;-webkit-text-stroke:1px #000;paint-order:stroke fill}
.gzban b{display:block;font-size:64px;font-weight:900;-webkit-text-stroke:2.5px #000;paint-order:stroke fill;line-height:1.05}
.gzban.ok b{color:#8ce99a;text-shadow:0 0 20px #69db7c}.gzban.no b{color:#ff8787;text-shadow:0 0 20px #ff4d4d}
.gzban.big b{font-size:80px;color:#ffd43b;text-shadow:0 0 26px #ff922b}
.gzban.ok,.gzban.no{animation:gzbanA .85s ease-out forwards}
@keyframes gzbanA{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}18%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}65%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-60%) scale(1)}}
.gzban.no{animation:gzbanN .8s ease-out forwards}
@keyframes gzbanN{0%{opacity:0;transform:translate(-50%,-50%) scale(1.3)}15%{opacity:1;transform:translate(-50%,-50%) scale(1) translateX(-8px)}25%{transform:translate(-50%,-50%) translateX(8px)}35%{transform:translate(-50%,-50%) translateX(-5px)}45%,70%{opacity:1;transform:translate(-50%,-50%)}100%{opacity:0;transform:translate(-50%,-40%)}}
.gzbig{display:block !important}
.gwrap:not(.multi) .gzpop{display:none !important}
.gzbin{position:absolute !important;left:50%;top:50%;transform:translate(-50%,-50%);width:100%;display:flex;flex-direction:column;align-items:center;animation:none !important}
.gzbin>*{animation-fill-mode:both}
.gzbe{display:flex !important;justify-content:center;width:100%}
.gzbt,.gzbs{width:100%;text-align:center}
.gzbig .gzbin .gzbe{animation:gzbZoom2 .6s cubic-bezier(.2,1.6,.4,1)}
@keyframes gzbZoom2{0%{transform:scale(.2)}100%{transform:scale(1)}}
`;document.head.appendChild(st)})();

// ===== 알 확인 연출: 눌러야 깨져요 · 승급/페이크 =====
function rvPlan(e,floor){const sp=byId[e.sid],t=sp.t,i=STARS.indexOf(t),f=floor?STARS.indexOf(floor):0;
 if(i<3)return null;
 if(t==='4성 영웅')return rnd()<.04?{start:3,ups:0,fake:true}:null;
 if(t==='4성 영웅+')return {start:3,ups:1,fake:false};
 if(t==='5성 전설'){if(f>=5)return rnd()<.05?{start:5,ups:0,fake:true}:null;return {start:5,ups:0,fake:rnd()<.05}}
 return {start:5,ups:i-5,fake:false}}
window.rvRun=function(m,Q,eggs,showBox,end){let qi=0;let o=null;
 const skip=()=>{if(o){o.remove();o=null}for(;qi<Q.length;qi++)showBox(Q[qi][0],true);end()};
 const next=()=>{if(qi>=Q.length){if(o){o.remove();o=null}end();return}const [j,pl]=Q[qi];const e=eggs[j],sp=byId[e.sid];let cur=pl.start,ups=pl.ups,fake=pl.fake,busy=false,cracked=false;
  if(!o){o=document.createElement('div');o.className='rvl';m.appendChild(o)}
  const T=()=>STARS[cur];
  o.innerHTML=`<button class="rvskip">건너뛰기 ▶▶</button><div class="rvrays"></div><div class="rvc"><div class="rvn">${Q.length>1?`${qi+1} / ${Q.length}`:''}</div><div class="rvegg"><img src="${UIP.egg0||''}"></div><div class="rvt">눌러서 깨기!</div><div class="rvs"></div></div>`;
  const set=()=>{o.style.setProperty('--c',SC[T()]);o.dataset.t=SNUM(T())};set();
  o.querySelector('.rvskip').onclick=ev=>{ev.stopPropagation();skip()};
  const eg=o.querySelector('.rvegg'),tx=o.querySelector('.rvt'),ss=o.querySelector('.rvs');
  const burst=(n,c)=>{for(let k=0;k<n;k++){const p=document.createElement('i');p.className='gzsp';const a=Math.random()*Math.PI*2,d=120+Math.random()*220;p.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--c:${k%3?c:'#fff'};--s:${8+Math.random()*10}px;left:50%;top:46%;animation-duration:1s`;o.appendChild(p);setTimeout(()=>p.remove(),1100)}};
  const flash=c=>{const f=document.createElement('div');f.className='gzflash';f.style.cssText=`--c:${c};z-index:5`;o.appendChild(f);setTimeout(()=>f.remove(),500)};
  const re=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};
  o.onclick=()=>{if(busy)return;
   if(cracked){qi++;next();return}
   busy=true;
   if(ups>0){ups--;cur++;re(eg,'rvup');flash(SC[T()]);setTimeout(()=>{set();burst(14+cur*3,SC[T()]);ss.innerHTML=`<b>등급 상승!</b>`;re(ss,'rvpop');tx.textContent=ups>0||fake?'한 번 더!':'눌러서 깨기!';if(cur>=7)re(o,'rvshk');busy=false},350);try{navigator.vibrate&&navigator.vibrate(50)}catch(x){}return}
   if(fake){fake=false;re(eg,'rvfake');o.classList.add('rvswell');ss.innerHTML='';tx.textContent='…!?';setTimeout(()=>{o.classList.remove('rvswell');ss.innerHTML='<b class="dim">피식…</b>';re(ss,'rvpop');tx.textContent='눌러서 깨기!';busy=false},1100);return}
   re(eg,'rvcrack');flash('#fff');if(cur>=7)re(o,'rvshk');try{navigator.vibrate&&navigator.vibrate(cur>=7?[80,50,160]:60)}catch(x){}
   setTimeout(()=>{eg.innerHTML=eggSvg(sp,'pop',2.4);burst(cur>=5?30:16,SC[sp.t]);tx.textContent='';ss.innerHTML=`<b class="rvfin" style="color:${SC[sp.t]}">${SN[sp.t]} ${SL(sp.t)} 알!</b>${SNUM(sp.t)>=6?'<em>🔥 대박!! 🔥</em>':SNUM(sp.t)>=5?'<em>✨ 대박! ✨</em>':''}`;re(ss,'rvpop');showBox(j);cracked=true;
    setTimeout(()=>{tx.textContent=qi+1<Q.length?'눌러서 다음 알':'눌러서 닫기';busy=false},500)},420)};
 };next()};
(function(){const st=document.createElement('style');st.textContent=`
.gbox.gzend .ggs,.gbox.gzend .gzp{transition:opacity .4s,transform .4s;transform:scaleX(.2);opacity:0;pointer-events:none}
.gbox.gzend .gegg{transition:transform .5s cubic-bezier(.3,1.5,.5,1);transform:scale(1.18)}
.gbox.sm.gzend .gegg{transform:scale(1.1)}
.gzres{display:inline-block;font-size:26px;font-weight:900;color:#fff;-webkit-text-stroke:1px #000;paint-order:stroke fill;padding:4px 14px;border-radius:14px;background:linear-gradient(180deg,var(--c),color-mix(in srgb,var(--c) 50%,#000));border:2px solid #fff9;box-shadow:0 0 14px color-mix(in srgb,var(--c) 70%,transparent)}
.gbox.sm .gzres{font-size:19px;padding:3px 10px}
.rvl{position:absolute;inset:0;z-index:30;cursor:pointer;overflow:hidden;background:radial-gradient(circle at 50% 46%,color-mix(in srgb,var(--c) 45%,transparent),transparent 62%),#05070ff4;transition:background .4s}
.rvskip{position:absolute;right:18px;top:16px;z-index:9;padding:8px 18px;border-radius:14px;border:2px solid #fff6;background:#0009;color:#fff;font-weight:900;font-size:18px}
.rvrays{position:absolute;left:50%;top:46%;width:1500px;height:1500px;margin:-750px;background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--c) 40%,transparent) 0 8deg,transparent 8deg 20deg);animation:gzRot 10s linear infinite;-webkit-mask:radial-gradient(circle,#000 8%,transparent 50%);mask:radial-gradient(circle,#000 8%,transparent 50%);opacity:.0;transition:opacity .4s}
.rvl[data-t="4"] .rvrays{opacity:.35}.rvl[data-t="5"] .rvrays{opacity:.8}.rvl[data-t="6"] .rvrays,.rvl[data-t="7"] .rvrays{opacity:1;animation-duration:5s}
.rvc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:100%;display:flex;flex-direction:column;align-items:center;text-align:center}
.rvn{font-size:18px;color:#fffa;font-weight:900;min-height:22px}
.rvegg{display:flex;justify-content:center;align-items:flex-end;height:270px;filter:drop-shadow(0 0 26px var(--c)) drop-shadow(0 0 50px var(--c));animation:rvWob 1.2s ease-in-out infinite}
.rvegg>img{width:190px;height:auto}
.rvegg.rvup{animation:rvUp .45s cubic-bezier(.3,1.6,.5,1)}
.rvegg.rvfake{animation:rvFake 1.1s ease-in-out}
.rvegg.rvcrack{animation:rvCrack .42s ease-in}
@keyframes rvWob{0%,100%{transform:rotate(0)}10%{transform:rotate(-5deg)}20%{transform:rotate(5deg)}30%{transform:rotate(0)}}
@keyframes rvUp{0%{transform:scale(1)}40%{transform:scale(1.25)}100%{transform:scale(1)}}
@keyframes rvFake{0%{transform:scale(1);filter:drop-shadow(0 0 26px var(--c))}55%{transform:scale(1.22);filter:drop-shadow(0 0 60px #fff) drop-shadow(0 0 90px #ffd43b)}75%{transform:scale(1.1)}100%{transform:scale(1);filter:drop-shadow(0 0 10px var(--c))}}
@keyframes rvCrack{0%{transform:scale(1) rotate(0)}30%{transform:scale(1.1) rotate(-8deg)}60%{transform:scale(1.15) rotate(8deg)}100%{transform:scale(1.4);opacity:.2}}
.rvl.rvswell{background:radial-gradient(circle at 50% 46%,#ffd43b88,transparent 66%),#05070ff4}
.rvl.rvshk{animation:gzShk2 .5s}
.rvt{margin-top:6px;font-size:26px;font-weight:900;color:#fff;-webkit-text-stroke:1px #000;paint-order:stroke fill;animation:gmPulse 1s ease-in-out infinite;min-height:34px}
.rvs{min-height:60px;margin-top:2px}
.rvs b{display:block;font-size:44px;font-weight:900;color:#ffd43b;-webkit-text-stroke:2px #000;paint-order:stroke fill;text-shadow:0 0 18px var(--c)}
.rvs b.dim{color:#aab3d6;text-shadow:none;font-size:36px}
.rvs b.rvfin{font-size:50px;text-shadow:0 0 22px currentColor}
.rvs em{display:block;font-style:normal;font-size:30px;font-weight:900;color:#fff;-webkit-text-stroke:1.5px #000;paint-order:stroke fill}
.rvs.rvpop{animation:gzbZoom2 .5s cubic-bezier(.2,1.6,.4,1)}
`;document.head.appendChild(st)})();

// 알 하나 가운데로 불러와 깨기 (눌렀을 때만) · 7성은 웅장하게
window.rvOne=function(m,e,pl,onCrack,onSkip){const sp=byId[e.sid];let cur=pl.start,ups=pl.ups,fake=pl.fake,busy=false,cracked=false;const seven=sp.t==='7성 태초';
 const o=document.createElement('div');o.className='rvl'+(seven?' rv7':'');m.appendChild(o);
 const T=()=>STARS[cur];
 o.innerHTML=`<button class="rvskip">건너뛰기 ▶▶</button><div class="rvrays"></div>${seven?'<div class="rv7p"></div>':''}<div class="rvc"><div class="rvn"></div><div class="rvegg"><img src="${UIP.egg0||''}"></div><div class="rvt">눌러서 깨기!</div><div class="rvs"></div></div>`;
 const set=()=>{o.style.setProperty('--c',SC[T()]);o.dataset.t=SNUM(T())};set();
 const close=()=>{o.classList.add('rvout');setTimeout(()=>o.remove(),280)};
 o.querySelector('.rvskip').onclick=ev=>{ev.stopPropagation();onSkip();close()};
 const eg=o.querySelector('.rvegg'),tx=o.querySelector('.rvt'),ss=o.querySelector('.rvs');
 const burst=(n,c,d0=120)=>{for(let k=0;k<n;k++){const p=document.createElement('i');p.className='gzsp';const a=Math.random()*Math.PI*2,d=d0+Math.random()*240;p.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--c:${k%3?c:'#fff'};--s:${8+Math.random()*12}px;left:50%;top:46%;animation-duration:1.1s`;o.appendChild(p);setTimeout(()=>p.remove(),1200)}};
 const flash=(c,ms=500)=>{const f=document.createElement('div');f.className='gzflash';f.style.cssText=`--c:${c};z-index:5;animation-duration:${ms}ms`;o.appendChild(f);setTimeout(()=>f.remove(),ms+50)};
 const re=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};
 const vib=v=>{try{navigator.vibrate&&navigator.vibrate(v)}catch(x){}};
 o.onclick=()=>{if(busy)return;if(cracked){close();return}busy=true;
  if(ups>0){ups--;cur++;re(eg,'rvup');flash(SC[T()]);if(seven&&cur>=7){re(o,'rvshk')}
   setTimeout(()=>{set();burst(14+cur*3,SC[T()]);ss.innerHTML=`<b>등급 상승!</b>`;re(ss,'rvpop');tx.textContent=ups>0||fake?'한 번 더!':'눌러서 깨기!';if(cur>=7)re(o,'rvshk');busy=false},350);vib(50);return}
  if(fake){fake=false;re(eg,'rvfake');o.classList.add('rvswell');ss.innerHTML='';tx.textContent='…!?';setTimeout(()=>{o.classList.remove('rvswell');ss.innerHTML='<b class="dim">피식…</b>';re(ss,'rvpop');tx.textContent='눌러서 깨기!';busy=false},1100);return}
  if(seven){o.classList.add('rv7go');tx.textContent='';ss.innerHTML='<b class="rv7w">…</b>';vib([60,80,60,80,200]);
   setTimeout(()=>{re(o,'rvshk');flash('#fff',1400);re(eg,'rvcrack')},900);
   setTimeout(()=>{eg.innerHTML=eggSvg(sp,'pop',2.6);burst(70,'#7df5d6',160);burst(30,'#ffd43b',100);ss.innerHTML=`<b class="rvfin rv7t">✦ 7성 태초 ✦</b><em>전설이 깨어났어요</em>`;re(ss,'rvpop');onCrack();cracked=true;setTimeout(()=>{tx.textContent='눌러서 닫기';busy=false},900)},1500);return}
  re(eg,'rvcrack');flash('#fff');if(cur>=7)re(o,'rvshk');vib(cur>=7?[80,50,160]:60);
  setTimeout(()=>{eg.innerHTML=eggSvg(sp,'pop',2.4);burst(cur>=5?30:16,SC[sp.t]);tx.textContent='';ss.innerHTML=`<b class="rvfin" style="color:${SC[sp.t]}">${SN[sp.t]} ${SL(sp.t)} 알!</b>${SNUM(sp.t)>=6?'<em>🔥 대박!! 🔥</em>':SNUM(sp.t)>=5?'<em>✨ 대박! ✨</em>':''}`;re(ss,'rvpop');onCrack();cracked=true;
   setTimeout(()=>{tx.textContent='눌러서 닫기';busy=false},500)},420)}};
{const _rp=rvPlan;rvPlan=function(e,floor){const pl=_rp(e,floor);if(!pl)return null;if(byId[e.sid].t==='7성 태초')return pl;return (pl.ups>0||pl.fake)?pl:null}}
(function(){const st=document.createElement('style');st.textContent=`
.gbox.rvwait{cursor:pointer;animation:rvBox 1.4s ease-in-out infinite}
.gbox.rvwait .gegg{position:relative}
.gbox.rvwait .gegg::after{content:'';position:absolute;inset:-10% 5%;border-radius:50%;background:radial-gradient(circle,#fff 0%,var(--wc) 35%,transparent 70%);opacity:.85;animation:rvCov 1.4s ease-in-out infinite;pointer-events:none}
@keyframes rvBox{0%,100%{box-shadow:0 0 0 3px var(--wc),0 0 18px var(--wc)}50%{box-shadow:0 0 0 3px #fff,0 0 34px var(--wc)}}
@keyframes rvCov{0%,100%{transform:scale(.92);opacity:.7}50%{transform:scale(1.06);opacity:1}}
.rvhint{font-size:20px;color:#fff;-webkit-text-stroke:1px #000;paint-order:stroke fill;animation:gmPulse 1s ease-in-out infinite;display:inline-block}
.gbox.sm .rvhint{font-size:16px}
.rvl.rvout{animation:gzbOut .28s ease-in forwards}
.rv7{background:radial-gradient(circle at 50% 46%,#7df5d655,transparent 60%),#020308f8}
.rv7 .rvrays{opacity:1 !important;animation-duration:3s;background:repeating-conic-gradient(from 0deg,#7df5d666 0 6deg,transparent 6deg 14deg,#ffd43b44 14deg 18deg,transparent 18deg 26deg)}
.rv7p{position:absolute;inset:0;background:linear-gradient(90deg,transparent 46%,#7df5d6aa 50%,transparent 54%),linear-gradient(90deg,transparent 20%,#7df5d633 22%,transparent 24%,transparent 76%,#7df5d633 78%,transparent 80%);animation:rv7P 1.6s ease-in-out infinite;pointer-events:none}
@keyframes rv7P{0%,100%{opacity:.5}50%{opacity:1}}
.rv7.rv7go .rvegg{animation:rv7Q .9s linear}
@keyframes rv7Q{0%{transform:translate(0,0)}10%{transform:translate(-4px,2px)}20%{transform:translate(4px,-2px)}30%{transform:translate(-6px,3px) scale(1.05)}50%{transform:translate(6px,-3px) scale(1.1)}70%{transform:translate(-8px,4px) scale(1.15)}90%{transform:translate(8px,-4px) scale(1.2)}100%{transform:scale(1.25)}}
.rv7w{font-size:60px !important;color:#7df5d6 !important}
.rv7t{font-size:62px !important;color:#7df5d6 !important;text-shadow:0 0 20px #7df5d6,0 0 40px #fff !important;letter-spacing:4px}
`;document.head.appendChild(st)})();

// 기록 옮기기 (2채널 ↔ 깃허브): 코드로 내보내고 가져오기
window.saveExport=function(){try{save(true)}catch(e){}const raw=JSON.stringify(S);const code='DMX1:'+btoa(unescape(encodeURIComponent(raw)));
 const m=document.createElement('div');m.className='modal';m.style.zIndex=130;m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:560px;padding:22px;text-align:center"><b style="font-size:24px;color:#ffe28a">📤 내 기록 내보내기</b><div style="color:#cfd6ff;margin:8px 0 12px;line-height:1.5">아래 코드를 복사해서, 옮길 곳의 <b>설정 → 기록 가져오기</b>에 붙여 넣으세요.<br>드래곤 ${S.dragons.length}마리 · 알 ${S.eggs.length}개</div>
 <textarea id="exta" readonly style="width:100%;height:110px;font-size:12px;border-radius:10px;padding:8px;word-break:break-all">${code}</textarea>
 <div id="exmsg" style="color:#8ce99a;min-height:22px;margin:6px 0"></div><div style="display:flex;gap:10px;justify-content:center"><button class="btn gray" onclick="this.closest('.modal').remove()">닫기</button><button class="btn gold" id="excp">코드 복사하기</button></div></div>`;
 (document.getElementById('game')||document.body).appendChild(m);const ta=m.querySelector('#exta');
 m.querySelector('#excp').onclick=async()=>{ta.focus();ta.select();ta.setSelectionRange(0,code.length);let ok=false;try{await navigator.clipboard.writeText(code);ok=true}catch(e){try{ok=document.execCommand('copy')}catch(x){}}m.querySelector('#exmsg').textContent=ok?'복사됐어요! 옮길 곳에서 붙여 넣으세요':'자동 복사가 막혔어요 · 코드 칸을 길게 눌러 전체 선택 후 복사해 주세요'}};
window.saveImport=function(){const m=document.createElement('div');m.className='modal';m.style.zIndex=130;m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:560px;padding:22px;text-align:center"><b style="font-size:24px;color:#ffe28a">📥 기록 가져오기</b><div style="color:#ffb3b3;margin:8px 0 12px;line-height:1.5"><b>지금 이 화면의 기록은 가져온 기록으로 바뀌어요.</b><br>내보내기에서 복사한 코드를 붙여 넣으세요.</div>
 <textarea id="imta" placeholder="복사한 코드나 링크를 여기에 붙여 넣기" style="width:100%;height:110px;font-size:12px;border-radius:10px;padding:8px;word-break:break-all"></textarea>
 <div id="immsg" style="color:#ff8787;min-height:22px;margin:6px 0"></div><div style="display:flex;gap:10px;justify-content:center"><button class="btn gray" onclick="this.closest('.modal').remove()">닫기</button><button class="btn gold" id="imgo">가져오기</button></div></div>`;
 (document.getElementById('game')||document.body).appendChild(m);const msg=t=>m.querySelector('#immsg').textContent=t;
 m.querySelector('#imgo').onclick=()=>{let c=(m.querySelector('#imta').value||'').trim().replace(/\s+/g,'');if(!c.startsWith('DMX1:'))return msg('코드가 맞지 않아요 (DMX1:로 시작해야 해요)');
  let ns;try{ns=JSON.parse(decodeURIComponent(escape(atob(c.slice(5)))))}catch(e){return msg('코드가 잘렸거나 깨졌어요 · 다시 복사해 주세요')}
  if(!ns||!Array.isArray(ns.dragons))return msg('기록을 읽을 수 없어요');
  if(!confirm(`드래곤 ${ns.dragons.length}마리 기록으로 바꿀까요?\n지금 화면의 기록은 사라져요.`))return;
  ns.last=Date.now();S=ns;try{localStorage.setItem('dml2',JSON.stringify(S))}catch(e){}dirty=true;
  (async()=>{try{if(window.pushSave)await pushSave()}catch(e){}document.querySelectorAll('.modal').forEach(x=>x.remove());try{offline()}catch(e){}go('main');toast('기록을 가져왔어요!')})()}};
window.addEventListener('load',()=>{const _o=window.openSettings;if(!_o)return;window.openSettings=function(){try{_o.apply(this,arguments)}catch(e){console.warn(e)}const g=document.querySelector('.modal:last-child .glass');if(g)g.insertAdjacentHTML('beforeend',`<div style="margin-top:12px;padding:12px;border-radius:12px;background:#0b1230aa"><b>기록 옮기기</b><div style="font-size:14px;color:#aab3d6;margin:4px 0 8px">다른 링크(2채널 ↔ 깃허브)로 드래곤을 옮길 때 써요</div><div style="display:flex;gap:8px"><button class="btn" style="flex:1" onclick="saveExport()">📤 내보내기</button><button class="btn gray" style="flex:1" onclick="saveImport()">📥 가져오기</button></div></div>`)}});

// ===== 깃허브로 옮기기 (2채널 → 깃허브 한 번에) =====
const GHURL='https://suekok9764-create.github.io/dragon-mix/';
const ONGH=/github\.io$/.test(location.hostname);
const b64u=u8=>{let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ub64=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function dmxPack(obj){const raw=new TextEncoder().encode(JSON.stringify(obj));if(typeof CompressionStream!=='undefined'){try{const cs=new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'));const u=new Uint8Array(await new Response(cs).arrayBuffer());return 'DMX2:'+b64u(u)}catch(e){}}return 'DMX3:'+b64u(raw)}
async function dmxUnpack(code){code=code.trim().replace(/\s+/g,'');{const i=code.indexOf('dmx=');if(i>=0){code=decodeURIComponent(code.slice(i+4).split('&')[0])}}if(code.startsWith('DMX1:'))return JSON.parse(decodeURIComponent(escape(atob(code.slice(5)))));
 if(code.startsWith('DMX3:'))return JSON.parse(new TextDecoder().decode(ub64(code.slice(5))));
 if(code.startsWith('DMX2:')){const ds=new Blob([ub64(code.slice(5))]).stream().pipeThrough(new DecompressionStream('deflate'));return JSON.parse(await new Response(ds).text())}throw new Error('bad')}
window.ghMove=async function(){try{save(true)}catch(e){}const code=await dmxPack(S);let nm='';try{nm=localStorage.getItem('dmname')||''}catch(e){}const link=GHURL+'#dmx='+code+(nm?'&nm='+encodeURIComponent(nm):'');
 const m=document.createElement('div');m.className='modal';m.style.zIndex=130;m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:620px;padding:22px 26px;text-align:left"><div style="text-align:center"><b style="font-size:26px;color:#ffe28a">🚚 깃허브로 기록 옮기기</b><div style="color:#cfd6ff;margin:4px 0 12px">드래곤 ${S.dragons.length}마리 · 알 ${S.eggs.length}개 · 레벨 ${S.lv||1}</div></div>
 <div class="ghstep"><i>1</i><div>아래 <b>깃허브 열기</b>를 누르면 기록을 들고 깃허브 게임이 열려요</div></div>
 <div class="ghstep"><i>2</i><div>초대 코드 창이 뜨면 코드가 이미 들어가 있어요 · <b>입장하기</b>만 누르세요</div></div>
 <div class="ghstep"><i>3</i><div>"2채널 기록이 도착했어요" 창이 뜨면 <b>가져오기</b>를 누르면 끝!</div></div>
 <div style="color:#aab3d6;font-size:14px;margin:8px 0 12px;text-align:center">이 2채널 기록은 지워지지 않고 그대로 남아요 · 앞으로는 깃허브 주소로 플레이하세요</div>
 <div style="display:flex;gap:10px;justify-content:center"><button class="btn gray" onclick="this.closest('.modal').remove()">닫기</button><button class="btn" id="ghcp">코드만 복사</button><a class="btn gold" id="ghgo" href="${link}" target="_blank" rel="noopener" style="text-decoration:none;color:#3a2600">🚀 깃허브 열기</a></div><div id="ghmsg" style="color:#8ce99a;min-height:20px;margin-top:8px;text-align:center;font-size:14px"></div></div>`;
 (document.getElementById('game')||document.body).appendChild(m);
 m.querySelector('#ghcp').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(code);ok=true}catch(e){}m.querySelector('#ghmsg').textContent=ok?'복사됐어요 · 깃허브에서 설정 → 가져오기에 붙여 넣으세요':'복사가 막혔어요 · 설정 → 내보내기를 써 주세요'}};
// 가져오기도 새 코드(DMX2/3) 읽게
{const _si=saveImport;window.saveImport=function(){_si();const m=[...document.querySelectorAll('.modal')].pop();const b=m&&m.querySelector('#imgo');if(!b)return;b.onclick=async()=>{const msg=t=>m.querySelector('#immsg').textContent=t;let ns;try{ns=await dmxUnpack(m.querySelector('#imta').value||'')}catch(e){return msg('코드가 맞지 않거나 잘렸어요 · 다시 복사해 주세요')}if(!ns||!Array.isArray(ns.dragons))return msg('기록을 읽을 수 없어요');if(!confirm(`드래곤 ${ns.dragons.length}마리 기록으로 바꿀까요?\n지금 화면의 기록은 사라져요.`))return;dmxApply(ns)}}}
async function dmxApply(ns){try{localStorage.removeItem('dmxPending')}catch(e){}ns.last=Date.now();S=ns;try{localStorage.setItem('dml2',JSON.stringify(S))}catch(e){}dirty=true;try{if(window.pushSave)await pushSave()}catch(e){}document.querySelectorAll('.modal').forEach(x=>x.remove());try{offline()}catch(e){}go('main');toast('기록을 가져왔어요! 🎉')}
// 깃허브에서: 링크로 들고 온 기록 받기 (로그인·클라우드 불러오기가 끝난 뒤)
(function(){let code=null;try{code=localStorage.getItem('dmxPending')}catch(e){}if(!code)return;
 let tries=0;const t=setInterval(async()=>{tries++;const ready=S&&!document.querySelector('.modal input')&&((typeof MYID!=='undefined'&&MYID)||tries>=10);if(!ready)return;clearInterval(t);
  let ns;try{ns=await dmxUnpack(code)}catch(e){toast('옮긴 기록을 읽지 못했어요 · 설정 → 가져오기로 해 주세요');return}
  const m=document.createElement('div');m.className='modal';m.style.zIndex=140;
  m.innerHTML=`<div class="glass pop" style="width:520px;padding:24px;text-align:center"><b style="font-size:26px;color:#ffe28a">📦 기록이 도착했어요!</b><div style="color:#cfd6ff;margin-top:4px">가져오기만 누르면 끝이에요</div><div style="color:#fff;font-size:19px;margin:12px 0">드래곤 <b style="color:#ffe28a">${ns.dragons.length}마리</b> · 알 ${ns.eggs.length}개 · 레벨 ${ns.lv||1}</div><div style="color:#ffb3b3;margin-bottom:14px">지금 이 화면의 기록(드래곤 ${S.dragons.length}마리)은 이 기록으로 바뀌어요</div><div style="display:flex;gap:10px;justify-content:center"><button class="btn gray" id="dmno">나중에</button><button class="btn gold" id="dmok">가져오기</button></div></div>`;
  (document.getElementById('game')||document.body).appendChild(m);m.querySelector('#dmno').onclick=()=>m.remove();m.querySelector('#dmok').onclick=()=>dmxApply(ns)},500)})();
// 설정에 버튼
window.addEventListener('load',()=>{const _o=window.openSettings;if(!_o)return;window.openSettings=function(){try{_o.apply(this,arguments)}catch(e){console.warn(e)}const g=document.querySelector('.modal:last-child .glass');if(!g)return;g.style.maxHeight='680px';g.style.overflowY='auto';
 g.insertAdjacentHTML(ONGH?'beforeend':'afterbegin',ONGH?'':`<div style="margin-bottom:12px;padding:14px;border-radius:14px;background:linear-gradient(135deg,#2b8a3e55,#1864ab55);border:2px solid #8ce99a88;text-align:center"><b style="font-size:20px">🚚 깃허브로 옮기기</b><div style="font-size:14px;color:#cfd6ff;margin:4px 0 10px">깃허브가 더 빠르고, 구글 계정에 안전하게 저장돼요</div><button class="btn gold" style="width:100%;font-size:20px" onclick="ghMove()">내 기록 들고 깃허브로 가기</button><a href="${GHURL}" target="_blank" rel="noopener" style="display:block;margin-top:8px;color:#8ce99a;font-size:14px">깃허브 게임 주소만 열기 ›</a></div>`)}});
(function(){const st=document.createElement('style');st.textContent=`.ghstep{display:flex;gap:12px;align-items:center;margin:8px 0;font-size:18px;color:#fff}.ghstep i{font-style:normal;flex:none;width:32px;height:32px;border-radius:50%;background:#ffd43b;color:#2a1a00;font-weight:900;display:flex;align-items:center;justify-content:center}`;document.head.appendChild(st)})();
(function(){const st=document.createElement('style');st.textContent=`
/* 메인 드래곤: 등급 오라 + 별·성격 */
.maura{position:absolute;left:50%;bottom:-8px;height:34px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--tc) 85%,transparent),color-mix(in srgb,var(--ac) 35%,transparent) 60%,transparent);pointer-events:none}
.maura.t4,.maura.t5,.maura.t6,.maura.t7{box-shadow:0 0 0 3px color-mix(in srgb,var(--tc) 70%,transparent),0 0 22px var(--tc)}
.maura.t5::after,.maura.t6::after,.maura.t7::after{content:'';position:absolute;left:10%;right:10%;bottom:40%;height:150px;background:linear-gradient(0deg,color-mix(in srgb,var(--tc) 45%,transparent),transparent);border-radius:50% 50% 0 0;animation:mauraUp 2.4s ease-in-out infinite;pointer-events:none}
@keyframes mauraUp{0%,100%{opacity:.35}50%{opacity:.75}}
.mtop{position:absolute;transform:translate(-50%,-100%);display:flex;gap:4px;align-items:center;white-space:nowrap;pointer-events:none;z-index:3}
.mst{font-size:14px;font-weight:900;color:#fff;-webkit-text-stroke:.6px #000;paint-order:stroke fill;padding:1px 8px;border-radius:9px;background:linear-gradient(180deg,var(--tc),color-mix(in srgb,var(--tc) 50%,#000));border:1.5px solid #fff9}
.mps{font-size:13px;font-weight:900;color:#fff;-webkit-text-stroke:.5px #000;paint-order:stroke fill;padding:1px 8px;border-radius:9px;background:var(--pb);border:1.5px solid #fff9}
.mps.pt-유일{box-shadow:0 0 10px #ffd43b}.mps.pt-삼중{box-shadow:0 0 8px #b197fc}
/* 상세 아래 버튼 줄 넘침 방지 */
#game .btn[style*="flex:"]:not([style*="flex:none"]){min-width:0 !important;font-size:15px !important;padding-left:3px !important;padding-right:3px !important;overflow:hidden;text-overflow:ellipsis}
`;document.head.appendChild(st)})();

// 쿠폰 (테스트용 선물)
const COUPONS={'JUNHO46':{name:'4~6성 실험 알 세트',give:()=>{const T=['4성 영웅','4성 영웅+','5성 전설','5성 전설+','6성 신화','6성 신화+'];const out=[];T.forEach(t=>{const P=DR.filter(d=>d.t===t);for(let k=0;k<2;k++){const sp=P[Math.floor(Math.random()*P.length)];S.eggs.push(makeEgg(sp.id));out.push(sp.t)}});return `알 ${out.length}개 (4성·4성+·5성·5성+·6성·6성+ 각 2개)`}}};
window.couponUse=function(){const m=document.createElement('div');m.className='modal';m.style.zIndex=130;m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:440px;padding:22px;text-align:center"><b style="font-size:24px;color:#ffe28a">🎁 쿠폰 입력</b><input id="cpin" placeholder="쿠폰 코드" autocapitalize="characters" style="width:100%;font-size:22px;padding:10px;border-radius:12px;border:0;margin:14px 0 6px;text-align:center;font-family:inherit"><div id="cpmsg" style="color:#ff8787;min-height:22px"></div><div style="display:flex;gap:10px;justify-content:center;margin-top:6px"><button class="btn gray" onclick="this.closest('.modal').remove()">닫기</button><button class="btn gold" id="cpgo">받기</button></div></div>`;
 (document.getElementById('game')||document.body).appendChild(m);
 m.querySelector('#cpgo').onclick=()=>{const c=(m.querySelector('#cpin').value||'').trim().toUpperCase();const cp=COUPONS[c];const msg=t=>m.querySelector('#cpmsg').textContent=t;if(!cp)return msg('없는 쿠폰이에요');S.cpn=S.cpn||{};if(S.cpn[c])return msg('이미 받은 쿠폰이에요');const r=cp.give();S.cpn[c]=Date.now();save(true);document.querySelectorAll('.modal').forEach(x=>x.remove());toast('🎁 '+r+' 받았어요! 부화소 보관함을 보세요');go('hatch')}};
window.addEventListener('load',()=>{const _o=window.openSettings;if(!_o)return;window.openSettings=function(){try{_o.apply(this,arguments)}catch(e){console.warn(e)}const g=document.querySelector('.modal:last-child .glass');if(g)g.insertAdjacentHTML('beforeend',`<button class="btn" style="width:100%;margin-top:10px" onclick="couponUse()">🎁 쿠폰 입력</button>`)}});

// 조합 확률표 (전체 화면)
window.mixTable=function(){const nm=t=>`${SN[t]} ${SL(t)}`;const pc=v=>v?(v>=1?+v.toFixed(2):+v.toFixed(3))+'%':'';
 const lab=k=>k.split('x').map(x=>'★'+x).join(' × ');
 const S1=['1성 일반','2성 고급','3성 희귀','4성 영웅','4성 영웅+','5성 전설'];const S2=['5성 전설','5성 전설+','6성 신화','6성 신화+','7성 태초'];
 const tbl=(title,sub,rows,stars)=>`<div class="mtb"><div class="mtbh"><b>${title}</b><span>${sub}</span></div><table><tr><th>부모 조합</th>${stars.map(t=>`<th style="--c:${SC[t]}"><i>${nm(t)}</i></th>`).join('')}</tr>${rows.map(([k,r])=>{const mx=Math.max(...r.slice(0,stars.length-(stars===S2?1:0)));return `<tr><td class="mk">${lab(k)}</td>${stars.map((t,i)=>{const v=r[i];return `<td class="${v?'':'z'} ${v===mx?'top':''}" style="--c:${SC[t]}">${v?`<b>${pc(v)}</b><u style="width:${Math.min(100,Math.max(4,Math.sqrt(v)*10))}%"></u>`:'·'}</td>`}).join('')}</tr>`}).join('')}</table></div>`;
 const m=document.createElement('div');m.className='modal mxfull';m.style.zIndex=150;
 m.innerHTML=`<button class="mxx" onclick="this.closest('.modal').remove()">✕</button><div class="mxin"><div class="mxt">📋 믹스 조합 확률표</div><div class="mxs">두 부모의 별 등급으로 정해져요 · 유전자 주입 7번을 어떻게 하든 최종 확률은 이 표 그대로예요</div>
 ${tbl('🥚 1~4성+ 믹스','1~4성끼리만 섞을 수 있어요',Object.entries(MIX),S1)}
 ${tbl('🐉 5~6성+ 믹스',(FREE7?'5~6성끼리만 섞을 수 있어요 · 🐉 지금은 태고의 비늘 없이도 7성 확률 적용 중':'5~6성끼리만 섞을 수 있어요 · 7성은 태고의 비늘을 넣을 때만'),Object.entries(MIX56),S2)}
 <div class="mxs" style="margin-top:6px">⏳ 첫 부모만 횟수가 줄어요 · 다 쓰면 5분 뒤 전부 회복 · 두 번째 부모는 횟수가 안 줄어요</div></div>`;
 (document.getElementById('game')||document.body).appendChild(m)};
(function(){const st=document.createElement('style');st.textContent=`
.mxbody{max-height:206px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding-right:4px}
.mxtbl{margin-left:auto;flex:none;padding:6px 12px;border-radius:12px;border:2px solid #ffe28a;background:#ffe28a22;color:#ffe28a;font-weight:900;font-size:15px}
.mxfull{background:#05070ff7 !important;display:block !important;overflow:hidden}
.mxx{position:absolute;right:18px;top:14px;z-index:3;width:54px;height:54px;border-radius:50%;border:3px solid #fff;background:#e03131;color:#fff;font-size:28px;font-weight:900;box-shadow:0 4px 12px #000a}
.mxin{position:absolute;inset:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:18px 90px 40px 40px}
.mxt{font-size:34px;font-weight:900;color:#ffe28a;-webkit-text-stroke:1px #000;paint-order:stroke fill}
.mxs{font-size:16px;color:#cfd6ff;margin:4px 0 14px}
.mtb{margin-bottom:22px;border-radius:18px;background:#0b1230;box-shadow:inset 0 0 0 2px #ffffff22;padding:14px 16px}
.mtbh{display:flex;align-items:baseline;gap:12px;margin-bottom:10px}.mtbh b{font-size:24px;color:#fff}.mtbh span{font-size:15px;color:#aab3d6}
.mtb table{width:100%;border-collapse:separate;border-spacing:4px;table-layout:fixed}
.mtb th{font-size:15px;padding:6px 2px}.mtb th i{font-style:normal;display:inline-block;padding:3px 10px;border-radius:10px;background:linear-gradient(180deg,var(--c),color-mix(in srgb,var(--c) 50%,#000));color:#fff;-webkit-text-stroke:.6px #000;paint-order:stroke fill;white-space:nowrap}
.mtb th:first-child{width:150px}
.mtb td{position:relative;text-align:center;padding:8px 2px;border-radius:10px;background:color-mix(in srgb,var(--c) 14%,#121a3c);font-size:18px;overflow:hidden}
.mtb td b{position:relative;z-index:1;color:#fff;font-weight:900}
.mtb td u{position:absolute;left:0;bottom:0;height:4px;background:var(--c);text-decoration:none}
.mtb td.z{background:#ffffff06;color:#ffffff33}
.mtb td.top{box-shadow:inset 0 0 0 2px var(--c)}
.mtb td.mk{background:#ffffff10;font-weight:900;color:#ffe28a;font-size:17px;white-space:nowrap}
.mtb tr:hover td{filter:brightness(1.15)}
`;document.head.appendChild(st)})();

// 전투 준비 중: 그림이 다 뜬 뒤에 전투 시작
{const _rbQ=runBattle;runBattle=function(){if(!B||B._ready||B.t>0)return _rbQ();B._ready=true;const g=document.getElementById('game');const o=document.createElement('div');o.className='bprep';o.innerHTML='<div class="bpin"><div class="bpsp"></div><b>⚔ 전투 준비 중…</b></div>';g.appendChild(o);
 const imgs=[...g.querySelectorAll('.scene img')].filter(i=>!i.complete);const t0=performance.now();const minMs=S.auto?400:900;
 const wait=Promise.race([Promise.all(imgs.map(i=>new Promise(r=>{i.addEventListener('load',r,{once:true});i.addEventListener('error',r,{once:true})}))),new Promise(r=>setTimeout(r,3000))]);
 wait.then(()=>{const left=Math.max(0,minMs-(performance.now()-t0));setTimeout(()=>{if(!B||SCENE!=='battle'){o.remove();return}o.querySelector('b').textContent='⚔ 전투 시작!';o.classList.add('go');setTimeout(()=>{o.remove();if(B&&SCENE==='battle'&&!B.over)_rbQ()},S.auto?350:600)},left)})}}
(function(){const st=document.createElement('style');st.textContent=`
.bprep{position:absolute;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,#0b1230aa,#000c 75%);pointer-events:all}
.bpin{display:flex;flex-direction:column;align-items:center;gap:14px}.bpin b{font-size:40px;font-weight:900;color:#fff;-webkit-text-stroke:1.5px #000;paint-order:stroke fill}
.bpsp{width:64px;height:64px;border-radius:50%;border:6px solid #ffffff33;border-top-color:#ffd43b;animation:gzRot .8s linear infinite}
.bprep.go{background:transparent;animation:gzbOut .6s ease-in forwards}.bprep.go .bpsp{display:none}.bprep.go b{font-size:64px;color:#ffd43b;animation:gzbZoom2 .4s cubic-bezier(.2,1.6,.4,1)}
.tbadge{display:inline-block;width:84px;text-align:center;font-size:13px;font-weight:900;color:#fff;-webkit-text-stroke:.6px #000;paint-order:stroke fill;padding:2px 0;border-radius:10px;background:linear-gradient(180deg,var(--c),color-mix(in srgb,var(--c) 50%,#000));border:1.5px solid #fff8;flex:none}
`;document.head.appendChild(st)})();

// 지금 어느 링크인지 표시 (깃허브 / 2채널)
(function(){const gh=/github\.io$/.test(location.hostname),loc=/^localhost$|^127\./.test(location.hostname);const b=document.createElement('div');b.id='chtag';b.className=gh?'gh':loc?'lc':'c2';b.textContent=gh?'🟢 깃허브':loc?'🧪 테스트':'🟣 2채널';
 const put=()=>{const g=document.getElementById('game');if(g&&!document.getElementById('chtag'))g.appendChild(b)};put();setInterval(put,1500);
 const st=document.createElement('style');st.textContent=`#chtag{position:absolute;left:6px;bottom:1px;z-index:9000;pointer-events:none;font-size:13px;font-weight:900;padding:1px 10px;border-radius:9px;color:#fff;-webkit-text-stroke:.4px #000;paint-order:stroke fill;opacity:.85}#chtag.gh{background:#2b8a3ecc}#chtag.c2{background:#7048e8cc}#chtag.lc{background:#495057cc}`;document.head.appendChild(st)})();

// 다른 브라우저/기기로 옮기기 링크 (깃허브에서도)
window.moveLink=async function(){try{save(true)}catch(e){}const code=await dmxPack(S);let nm='';try{nm=localStorage.getItem('dmname')||''}catch(e){}const link=GHURL+'#dmx='+code+(nm?'&nm='+encodeURIComponent(nm):'');
 const m=document.createElement('div');m.className='modal';m.style.zIndex=130;m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:640px;padding:22px 26px;text-align:left"><div style="text-align:center"><b style="font-size:26px;color:#ffe28a">📲 다른 브라우저로 기록 옮기기</b><div style="color:#cfd6ff;margin:4px 0 12px">지금 이 기록: 연구소장 Lv.${(S.lab&&S.lab.lv)||1} · 드래곤 ${S.dragons.length}마리</div></div>
 <div class="ghstep"><i>1</i><div>아래 <b>링크 복사</b>를 누르세요</div></div>
 <div class="ghstep"><i>2</i><div>옮길 브라우저(사파리 등)를 열고 <b>주소창에 붙여 넣고 이동</b></div></div>
 <div class="ghstep"><i>3</i><div>"📦 기록이 도착했어요" 창에서 <b>가져오기</b>를 누르면 끝!</div></div>
 <textarea id="mvta" readonly style="width:100%;height:60px;font-size:11px;border-radius:10px;padding:6px;margin-top:8px;word-break:break-all">${link}</textarea>
 <div id="mvmsg" style="color:#8ce99a;min-height:20px;margin:6px 0;text-align:center"></div><div style="display:flex;gap:10px;justify-content:center"><button class="btn gray" onclick="this.closest('.modal').remove()">닫기</button><button class="btn gold" id="mvcp">🔗 링크 복사</button></div></div>`;
 (document.getElementById('game')||document.body).appendChild(m);const ta=m.querySelector('#mvta');
 m.querySelector('#mvcp').onclick=async()=>{ta.focus();ta.select();ta.setSelectionRange(0,link.length);let ok=false;try{await navigator.clipboard.writeText(link);ok=true}catch(e){try{ok=document.execCommand('copy')}catch(x){}}m.querySelector('#mvmsg').textContent=ok?'복사됐어요! 옮길 브라우저 주소창에 붙여 넣으세요':'자동 복사가 막혔어요 · 위 칸을 길게 눌러 전체 선택 → 복사해 주세요'}};
window.addEventListener('load',()=>{const _o=window.openSettings;if(!_o)return;window.openSettings=function(){try{_o.apply(this,arguments)}catch(e){console.warn(e)}const g=document.querySelector('.modal:last-child .glass');if(g&&ONGH)g.insertAdjacentHTML('beforeend',`<button class="btn gold" style="width:100%;margin-top:10px" onclick="moveLink()">📲 다른 브라우저로 기록 옮기기</button>`)}});



// 화면 꽉 채우기: 실제로 보이는 영역(상태바·홈바 제외)을 재서 맞추고, 길쭉하면 가로 폭을 늘려요
(function(){window.GW=1280;
 const fit3=()=>{const w=document.getElementById('wrap'),g=document.getElementById('game');if(!w||!g)return;
  w.style.cssText='position:fixed;inset:0;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:calc(env(safe-area-inset-top) + 6px) 0 0 0';
  const cs=getComputedStyle(w);const W=w.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),H=w.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);if(W<50||H<50)return;
  const port=H>W*1.1&&(('ontouchstart' in window)||navigator.maxTouchPoints>0);const L=port?H:W,Sh=port?W:H;const gw=Math.max(1280,Math.min(1600,Math.floor(720*L/Sh)));GW=gw;const k=Math.min(L/gw,Sh/720);ROT=port;SCL=k;g.style.width=gw+'px';g.style.transform=port?`rotate(90deg) scale(${k})`:`scale(${k})`};
 fit3();addEventListener('resize',()=>{fit3();setTimeout(fit3,300)});addEventListener('orientationchange',()=>setTimeout(fit3,400));setTimeout(fit3,800);setTimeout(fit3,2000)})();
(function(){const st=document.createElement('style');st.textContent=`.fbg{width:100% !important;height:100% !important;object-fit:cover}`;document.head.appendChild(st)})();
(function(){const st=document.createElement('style');st.textContent=`#field{left:calc(50% - 640px) !important;right:auto !important;width:1280px}`;document.head.appendChild(st)})();

// 태고의 비늘 없이도 7성 확률 적용 (다시 켜려면 false)
var FREE7=true;

// ===== 한 계정은 한 곳에서만: 새로 켠 곳만 작동, 예전 곳은 종료 =====
(function(){if(!ONGH)return;const SID=Math.random().toString(36).slice(2)+Date.now().toString(36);window.KICKED=false;
 const _ps=pushSave;pushSave=async function(){if(window.KICKED)return;return _ps.apply(this,arguments)};
 // 기기 바꿀 때 덜 잃게 자주 저장
 setInterval(()=>{if(!window.KICKED&&dirty)pushSave()},15000);document.addEventListener('visibilitychange',()=>{if(document.hidden&&!window.KICKED&&dirty)pushSave()});
 let on=false;const t=setInterval(async()=>{if(on)return;if(typeof DB==='undefined'||!DB||typeof MYID==='undefined'||!MYID)return;on=true;clearInterval(t);
  const ref=DB.collection('data/users/'+MYID).doc('session');try{await ref.set({sid:SID,t:Date.now(),ua:navigator.userAgent.slice(0,80)})}catch(e){return}
  try{ref.onSnapshot(s=>{const d=s&&(s.data?s.data():s);if(d&&d.sid&&d.sid!==SID)kick()})}catch(e){}},1000);
 function kick(){if(window.KICKED)return;window.KICKED=true;try{stopBattle()}catch(e){}
  const m=document.createElement('div');m.style.cssText='position:fixed;inset:0;z-index:999999;background:#05070ff2;display:flex;align-items:center;justify-content:center;font-family:inherit';
  m.innerHTML='<div style="width:min(460px,86vw);padding:26px;border-radius:20px;background:#0b1230;border:3px solid #ffd43b;text-align:center;color:#fff"><div style="font-size:40px">⚠️</div><b style="font-size:24px;color:#ffe28a">다른 곳에서 로그인했어요</b><div style="color:#cfd6ff;margin:10px 0 18px;line-height:1.6;font-size:16px">같은 계정은 한 곳에서만 할 수 있어요.<br>방금 켠 곳에서 이어서 해 주세요.<br>이 화면은 종료돼요.</div><button id="kkok" style="width:100%;padding:14px;border:0;border-radius:14px;background:linear-gradient(180deg,#ffe066,#f59f00);color:#3a2300;font-size:20px;font-weight:900">확인</button></div>';
  document.body.appendChild(m);m.querySelector('#kkok').onclick=()=>{try{document.getElementById('wrap').remove()}catch(e){}m.innerHTML='<div style="text-align:center;color:#aab3d6;font-size:18px;line-height:1.7;padding:20px">게임이 종료됐어요.<br>이 창을 닫아 주세요.<br><span style="font-size:14px;color:#6b7399">여기서 다시 하고 싶으면 나중에 새로 열면 돼요<br>(그때는 다른 곳이 종료돼요)</span></div>'}}
})();
(function(){const st=document.createElement('style');st.textContent=`#game .scene>svg[width="1280"][height="720"]{display:none}`;document.head.appendChild(st)})();

// ===== 던전 입구: 시련 던전 카드 = 배경 + 또렷한 드래곤 누끼, 레이드 버튼에 보스 =====
{const _dga=dgArt;dgArt=function(i){if(i!==1)return _dga(i);const bgs=['bg_cfire','bg_crock','bg_cshadow'];const bg=bgs[new Date().getDay()%3];
 const pick=t=>DR.filter(d=>d.t===t);const s7=pick('7성 태초'),s6=pick('6성 신화+');const L=[s6[3]||s6[0],s7[0],s6[8]||s6[1],s7[5]||s7[1]].filter(Boolean);
 return `<img class="dgbg" src="img/${bg}.webp" style="object-position:50% 60%;filter:saturate(1.1) brightness(.9)"><div class="trd">${L.map((d,k)=>`<img src="${img(d.id)}" class="trd${k}" loading="lazy">`).join('')}</div>`}}
(function(){const st=document.createElement('style');st.textContent=`
.trd{position:absolute;inset:0;pointer-events:none}
.trd img{position:absolute;bottom:-4%;height:92%;object-fit:contain;filter:drop-shadow(0 8px 10px #000b) drop-shadow(0 0 2px #0008)}
.trd .trd0{left:2%;height:74%;bottom:2%}.trd .trd1{left:22%;height:100%;bottom:-8%;z-index:2}.trd .trd2{right:20%;height:80%;bottom:0}.trd .trd3{right:0%;height:96%;bottom:-6%;z-index:1;transform:scaleX(-1)}
.raidbtn{display:flex !important;align-items:center;gap:10px;padding:8px 18px 8px 92px !important;min-height:64px;top:30px !important;overflow:visible !important;font-size:20px !important;font-weight:900}
.raidbtn .raidcard{display:none}
.raidbtn .raidboss{position:absolute;left:-6px;bottom:-10px;width:96px;height:96px;object-fit:contain;filter:drop-shadow(0 4px 8px #000c) drop-shadow(0 0 10px #b197fc);pointer-events:none}
.raidbtn.lk .raidboss{filter:grayscale(.6) brightness(.7) drop-shadow(0 4px 8px #000c)}
`;document.head.appendChild(st)})();
{const _dh4=SCENES.dungeon.html;SCENES.dungeon.html=function(){return _dh4().replace(/(<button class="raidbtn[^"]*"[^>]*>)/,`$1<img src="img/moon1.webp" class="raidboss">`)}}

// ===== 어망 빠른 창 (메인 오른쪽 아래) =====
const ITD={쓰레기:'쓸모없어요 · 끌어올리면 버려져요',진주:'장터에서 팔면 골드가 돼요',큰진주:'장터에서 비싸게 팔려요','모래시계 조각':'모아서 모래시계를 만들어요','오리하르콘 조각':'강화 재료예요',흑진주:'그물 강화에 써요',모래시계:'알 부화 시간을 줄여요',둥지:'믹스할 때 써요','태고의 비늘':'7성 태초 확률을 열어요'};
{const _fi=fishInit;fishInit=function(){const neu=!S.fish;const F=_fi();if(neu)F.on=false;return F}}
{const _fsy=fishSync;fishSync=function(){const F=fishInit();if(F.on===false){F.t=Date.now();return []}return _fsy()}}
function netTake(){fishSync();const F=S.fish;if(!F.n)return null;let fs=0;const got={f:{},it:{}};for(const g in F.f){S.fishInv[g]=(S.fishInv[g]||0)+F.f[g];fs+=F.f[g];got.f[g]=F.f[g]}
 for(const nm in F.it){const v=F.it[nm];got.it[nm]=v;if(nm==='쓰레기'){}else if(nm==='모래시계')S.hour+=v;else if(nm==='둥지')S.nest+=v;else S.items[nm]=(S.items[nm]||0)+v}
 F.n=0;F.f={};F.it={};F.t=Date.now();F.seen=0;labExp(5);try{dqSync();S.cnt.net++}catch(e){}save(true);return got}
let NQ={tab:'net',sel:null};
window.netQuick=function(welcome){fishInit();fishSync();document.querySelectorAll('.nqm').forEach(x=>x.remove());const m=document.createElement('div');m.className='nqm';m.onclick=e=>{if(e.target===m)m.remove()};$('#game').appendChild(m);NQ.welcome=welcome;nqDraw()};
function nqDraw(){const m=document.querySelector('.nqm');if(!m)return;const F=S.fish,cap=netCap(),on=F.on!==false;const sec=catchSec(F.rod),el=(Date.now()-F.t)/1000;
 const inNet=[...FG.filter(g=>F.f[g]).map(g=>`<div class="nqt" style="--c:${FGC[g]}">${fishIco(g,46)}<b>${g}</b><i>×${F.f[g]}</i></div>`),...Object.keys(F.it).map(nm=>`<div class="nqt">${itIco(nm,42)}<b>${nm}</b><i>×${F.it[nm]}</i></div>`)].join('')||'<div class="nqe">그물이 비어 있어요</div>';
 const inv=FG.filter(g=>S.fishInv[g]>0);
 let body='';
 if(NQ.tab==='net')body=`<div class="nqs">${NQ.welcome&&F.n?`<div class="nqw">🎉 자리를 비운 사이 <b>${F.n}개</b> 낚였어요!</div>`:''}<div class="nqgrid">${inNet}</div>
  <div class="nqbar"><div><i style="width:${Math.min(100,F.n/cap*100)}%"></i></div><span>어망 ${F.n}/${cap} · 미끼 ${fmt(S.bait||0)} · ${!on?'그물을 내려놓으면 자동으로 낚여요':(S.bait||0)<=0?'⚠ 미끼가 없어요':F.n>=cap?'⚠ 어망이 가득 찼어요':`다음 물고기까지 ${Math.max(0,Math.ceil(sec-el))}초`}</span></div>
  <div class="nqbtns">${on?`<button class="btn gold" ${F.n?'':'disabled'} onclick="nqTake()">🪝 끌어올리기</button>`:`<button class="btn gold" onclick="nqDrop()">🎣 그물 내려놓기</button>`}<button class="btn" onclick="NQ.tab='inv';NQ.sel=null;nqDraw()">🐟 내 물고기 ${inv.reduce((a,g)=>a+S.fishInv[g],0)}</button><button class="btn gray" onclick="document.querySelector('.nqm').remove();go('fish')">⛵ 낚시터 이동하기</button></div></div>`;
 else if(NQ.tab==='inv'){const g=NQ.sel;body=`<div class="nqs"><div class="nqgrid">${FG.map(x=>`<div class="nqt ${S.fishInv[x]>0?'':'no'} ${g===x?'on':''}" style="--c:${FGC[x]}" onclick="${S.fishInv[x]>0?`NQ.sel='${x}';nqDraw()`:''}">${fishIco(x,46)}<b>${x}</b><i>×${S.fishInv[x]||0}</i></div>`).join('')}</div>
  ${g?`<div class="nqinfo">${fishIco(g,64)}<div><b style="color:${FGC[g]}">${g} 물고기</b><span>드래곤에게 먹이면 <b>경험치 +${fmt(FEXP[g])}</b> · 보유 ${S.fishInv[g]||0}마리</span></div><button class="btn gold" onclick="NQ.tab='feed';nqDraw()">사용하기 ›</button></div>`:`<div class="nqe">물고기를 누르면 설명이 나와요</div>`}
  <div class="nqbtns"><button class="btn gray" onclick="NQ.tab='net';nqDraw()">‹ 어망으로</button></div></div>`}
 else if(NQ.tab==='feed'){const g=NQ.sel;const ps=new Set(S.party);const L=[...S.dragons].filter(d=>d.lv<100).sort((a,b)=>(ps.has(b.uid)-ps.has(a.uid))||STARS.indexOf(byId[b.sid].t)-STARS.indexOf(byId[a.sid].t)||b.lv-a.lv);
  body=`<div class="nqs"><div class="nqinfo sm">${fishIco(g,40)}<div><b style="color:${FGC[g]}">${g} 물고기 · 남은 ${S.fishInv[g]||0}마리</b><span>드래곤을 누르면 1마리씩 먹여요 · 한 마리당 경험치 +${fmt(FEXP[g])}</span></div></div>
  <div class="nqdl scroll">${L.map(d=>{const sp=byId[d.sid];const p=Math.round(d.exp/needExp(d.lv)*100);return `<div class="nqd" id="nqd_${d.uid}" style="--t:${SC[sp.t]}" onclick="nqFeed('${d.uid}',1)"><div class="pface" style="background-image:url(${faceImg(sp.id)})"></div><div class="nqdi"><b>${esc(d.nick||sp.n)}</b><span>${SN[sp.t]} · Lv.<em>${d.lv}</em>${ps.has(d.uid)?' · 파티':''}</span><div class="fxb"><i style="width:${p}%"></i></div></div><button class="btn green" onclick="event.stopPropagation();nqFeed('${d.uid}',10)">×10</button></div>`}).join('')}</div>
  <div class="nqbtns"><button class="btn gray" onclick="NQ.tab='inv';nqDraw()">‹ 물고기로</button></div></div>`}
 m.innerHTML=`<div class="glass pop nqp"><button class="nqx" onclick="document.querySelector('.nqm').remove()">✕</button><div class="nqh"><img src="${UI('net')}"><b>${NQ.tab==='net'?'어망':NQ.tab==='inv'?'내 물고기':'물고기 먹이기'}</b></div>${body}</div>`}
function nqTake(){const got=netTake();if(!got){lockMsg('그물이 비어 있어요');return}NQ.welcome=false;const m=document.querySelector('.nqm .nqgrid');const L=[...Object.keys(got.f).map(g=>`${g} 물고기 ${got.f[g]}`),...Object.keys(got.it).map(n=>`${n} ${got.it[n]}`)];toast(`🪝 끌어올렸어요! ${L.join(' · ')}`);NQ.tab='inv';NQ.sel=FG.slice().reverse().find(g=>S.fishInv[g]>0)||null;nqDraw();const w=document.querySelector('.mnet b');if(w)w.textContent=`어망 0/${netCap()}`}
function nqDrop(){const F=fishInit();F.on=true;F.t=Date.now();save(true);toast('🎣 그물을 내려놓았어요 · 이제 자동으로 낚여요');nqDraw()}
function nqFeed(uid,cnt){const g=NQ.sel,d=byUid(uid);if(!d||!(S.fishInv[g]>0)){lockMsg('물고기가 없어요');return}let used=0;const l0=d.lv;ensureAcc(d);
 while(used<cnt&&S.fishInv[g]>0&&d.lv<100){S.fishInv[g]--;used++;d.exp+=FEXP[g];while(d.lv<100&&d.exp>=needExp(d.lv)){d.exp-=needExp(d.lv);levelUp(d)}}if(d.lv>=100)d.exp=0;save(true);
 const row=document.getElementById('nqd_'+uid);if(row){const i=row.querySelector('.fxb i');const em=row.querySelector('em');if(d.lv>l0){i.style.width='100%';setTimeout(()=>{i.style.transition='none';i.style.width='0%';void i.offsetWidth;i.style.transition='';i.style.width=Math.round(d.exp/needExp(d.lv)*100)+'%';if(em)em.textContent=d.lv},350);row.classList.remove('lvfx');void row.offsetWidth;row.classList.add('lvfx')}else i.style.width=Math.round(d.exp/needExp(d.lv)*100)+'%';
  const f=document.createElement('div');f.className='nqfl';f.textContent=`+${fmt(FEXP[g]*used)} EXP`;row.appendChild(f);setTimeout(()=>f.remove(),900)}
 const h=document.querySelector('.nqinfo.sm b');if(h)h.textContent=`${g} 물고기 · 남은 ${S.fishInv[g]||0}마리`;if(!(S.fishInv[g]>0)){setTimeout(()=>{NQ.tab='inv';NQ.sel=null;nqDraw()},900)}}
// 메인 어망 버튼 → 빠른 창
{const _mh=SCENES.main.html;SCENES.main.html=function(){return _mh().replace(/(<button class="mnet[^"]*" )onclick="go\('fish'\)"/,`$1onclick="netQuick()"`)}}
// 돌아왔을 때 수확품 보여주기
(function(){let shown=false;const chk=()=>{if(!S||!S.started||!S.fish||SCENE!=='main'||document.querySelector('.modal,.nqm,.bprep'))return;fishSync();const F=S.fish;if(F.on!==false&&F.n>0&&F.n>(F.seen||0)){F.seen=F.n;netQuick(true)}};
 setTimeout(chk,2500);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(chk,800)})})();
(function(){const st=document.createElement('style');st.textContent=`
.nqm{position:absolute;inset:0;z-index:80;background:#0009;display:flex;align-items:center;justify-content:center}
.nqp{position:relative;width:780px;max-height:660px;overflow-y:auto;padding:20px 24px;display:flex;flex-direction:column}
.nqx{position:absolute;right:12px;top:10px;width:48px;height:48px;border-radius:50%;border:3px solid #fff;background:#e03131;color:#fff;font-size:24px;font-weight:900;z-index:2}
.nqh{display:flex;align-items:center;gap:10px;margin-bottom:10px}.nqh img{width:44px}.nqh b{font-size:30px !important;color:#ffe28a;-webkit-text-stroke:1px #000;paint-order:stroke fill}
.nqs{display:flex;flex-direction:column;gap:12px;min-height:0}
.nqw{text-align:center;font-size:20px;color:#fff;padding:8px;border-radius:12px;background:#2b8a3e66}
.nqgrid{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.nqt{width:84px;padding:6px 2px;border-radius:14px;background:color-mix(in srgb,var(--c,#868e96) 22%,#0b1230);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--c,#868e96) 60%,transparent);display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer}
.nqt b{font-size:15px;color:#fff}.nqt i{font-style:normal;font-size:18px;font-weight:900;color:#ffe28a}.nqt.no{opacity:.35;cursor:default}.nqt.on{box-shadow:inset 0 0 0 3px #fff,0 0 14px var(--c)}
.nqe{text-align:center;color:#aab3d6;font-size:18px;padding:18px}
.nqbar>div{height:12px;border-radius:6px;background:#0006;overflow:hidden}.nqbar i{display:block;height:100%;background:linear-gradient(90deg,#4dabf7,#7df5d6)}.nqbar span{display:block;text-align:center;color:#cfd6ff;font-size:15px;margin-top:4px}
.nqbtns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.nqinfo{display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:14px;background:#ffffff0d}.nqinfo>div{flex:1;display:flex;flex-direction:column;gap:2px}.nqinfo b{font-size:22px}.nqinfo span{font-size:15px;color:#cfd6ff}.nqinfo.sm b{font-size:18px}
.nqdl{max-height:330px;overflow-y:auto;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-right:4px}
.nqd{position:relative;display:flex;align-items:center;gap:10px;padding:8px;border-radius:12px;background:#0b1230;box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--t) 60%,transparent);cursor:pointer}
.nqd .pface{width:52px;height:52px;border-radius:10px;background-size:cover;background-position:center;flex:none}
.nqdi{flex:1;min-width:0}.nqdi b{font-size:16px;display:block}.nqdi span{font-size:13px;color:#aab3d6}.nqdi em{font-style:normal;color:#ffe066;font-weight:900}
.nqdi .fxb{height:10px;border-radius:5px;background:#0008;overflow:hidden;margin-top:4px}.nqdi .fxb i{display:block;height:100%;background:linear-gradient(90deg,#69db7c,#ffe066);transition:width .35s}
.nqd .btn{font-size:15px !important;padding:6px 10px !important;min-height:0}
.nqd.lvfx{animation:nqLv .8s}@keyframes nqLv{0%{box-shadow:0 0 0 0 #ffe066}40%{box-shadow:0 0 0 4px #ffe066,0 0 24px #ffe066}100%{box-shadow:inset 0 0 0 2px var(--t)}}
.nqfl{position:absolute;right:70px;top:4px;color:#8ce99a;font-weight:900;font-size:16px;animation:nqF .9s ease-out forwards;pointer-events:none}@keyframes nqF{to{transform:translateY(-22px);opacity:0}}
.lvpan{z-index:95 !important}
`;document.head.appendChild(st)})();

// ===== 우편함 보기 쉽게 =====
const RWI={gold:'gold',coin:'coin',hour:'hour',nest:'nest',gnest:'gnest',reag:'reag',scale:'it_scale',catbox:'catbox',ori:'it_ori',hpiece:'it_hpiece',ess:'ess',lure:'lure',orb:'rorb',exp:'labexp'};
const agoT=t=>{const s=(Date.now()-(t||Date.now()))/1000;return s<60?'방금':s<3600?Math.floor(s/60)+'분 전':s<86400?Math.floor(s/3600)+'시간 전':Math.floor(s/86400)+'일 전'};
mailOpen=function(){closeModal();const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};const L=[...(S.mail||[]).map(x=>({...x,loc:1})),...MAILDB].sort((a,b)=>(b.t||0)-(a.t||0));
 const chip=(k,v)=>`<span class="mlc">${RWI[k]&&UIP[RWI[k]]?`<img src="${UIP[RWI[k]]}">`:'🎁'}<b>${RW[k]||k}</b><i>${fmt(v)}</i></span>`;
 m.innerHTML=`<div class="glass pop mlp"><button class="nqx" onclick="closeModal()">✕</button><div class="mlh">${AI('mail',44)}<b>우편함</b><span>${L.length?`받을 우편 <em>${L.length}</em>개`:''}</span></div>
 <div class="mll scroll">${L.map(x=>{const egg=!x.loc&&x.egg&&byId[x.egg.sid];const t=x.loc?x.title:x.kind==='coop'?`${esc(frName(x.from))}님과 협동 믹스한 알`:`${esc(frName(x.from))}님이 보낸 알 선물`;
  const rw=x.loc?Object.entries(x.rw||{}).map(([k,v])=>chip(k,v)).join(''):egg?`<span class="mlc" style="--c:${SC[egg.t]}">${eggSvg(egg,'',.35)}<b>${SN[egg.t]} ${SL(egg.t)} 알</b></span>`:'';
  return `<div class="mli"><div class="mlic">${x.loc?(x.egg?'🥚':'🎁'):'💌'}</div><div class="mlb"><div class="mlt"><b>${t}</b><small>${agoT(x.t)}</small></div><div class="mlr">${rw}${x.loc&&x.egg?'<span class="mlc">🥚<b>알 1개</b></span>':''}</div></div><button class="btn gold" onclick="mailGet('${x.id}',${x.loc?1:0})">받기</button></div>`}).join('')||`<div class="mle">${AI('mail',80)}<b>새 우편이 없어요</b><span>레벨업 보상·친구 선물이 여기로 와요</span></div>`}</div>
 ${L.length?`<div class="mlf"><button class="btn gold" onclick="mailAll()">📬 모두 받기 (${L.length})</button></div>`:''}</div>`;$('#game').appendChild(m)};
(function(){const st=document.createElement('style');st.textContent=`
.mlp{position:relative;width:760px;max-height:660px;padding:20px 24px;display:flex;flex-direction:column}
.mlh{display:flex;align-items:center;gap:10px;margin-bottom:12px}.mlh b{font-size:30px;color:#ffe28a;-webkit-text-stroke:1px #000;paint-order:stroke fill}.mlh span{font-size:17px;color:#cfd6ff;margin-left:6px}.mlh em{font-style:normal;color:#ff8787;font-weight:900;font-size:20px}
.mll{flex:1;min-height:0;max-height:470px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding-right:4px}
.mli{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:16px;background:linear-gradient(90deg,#1b2550,#121a3c);box-shadow:inset 0 0 0 2px #ffffff18}
.mlic{width:56px;height:56px;flex:none;border-radius:14px;background:#ffd43b22;display:flex;align-items:center;justify-content:center;font-size:32px}
.mlb{flex:1;min-width:0}.mlt{display:flex;align-items:baseline;gap:8px}.mlt b{font-size:19px;color:#fff}.mlt small{color:#8b93b8;font-size:13px}
.mlr{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.mlc{display:inline-flex;align-items:center;gap:4px;padding:3px 10px 3px 4px;border-radius:12px;background:#0007;box-shadow:inset 0 0 0 1.5px #ffe28a55}.mlc img{width:28px;height:28px;object-fit:contain}.mlc b{font-size:14px;color:#cfd6ff}.mlc i{font-style:normal;font-size:17px;font-weight:900;color:#ffe28a}
.mli .btn{font-size:19px !important;padding:10px 22px !important}
.mle{display:flex;flex-direction:column;align-items:center;gap:6px;padding:40px;color:#aab3d6}.mle b{font-size:22px;color:#fff}.mle .aico{opacity:.6}
.mlf{display:flex;justify-content:center;margin-top:12px}.mlf .btn{font-size:22px !important;padding:12px 40px !important}
`;document.head.appendChild(st)})();

// ===== 화면 짚어주는 안내 (처음 한 번씩 · 아무 데나 누르면 넘어감) =====
function gdPos(el){const g=document.getElementById('game');let x=0,y=0,e=el;while(e&&e!==g){x+=e.offsetLeft;y+=e.offsetTop;let p=e.offsetParent;let a=e.parentElement;while(a&&a!==p&&a!==g){x-=a.scrollLeft||0;y-=a.scrollTop||0;a=a.parentElement}if(p&&p!==g){x-=p.scrollLeft||0;y-=p.scrollTop||0}e=p}return {x,y,w:el.offsetWidth,h:el.offsetHeight}}
window.guide=function(key,steps,force){return new Promise(res=>{S.gd=S.gd||{};if(S.gd[key]&&!force){res();return}const Q=s=>!s.q?null:typeof s.q==='function'?s.q():document.querySelector(s.q);const L=steps.filter(s=>!s.q||Q(s));if(!L.length){res();return}
 let i=0;const g=document.getElementById('game');const o=document.createElement('div');o.className='gdo';g.appendChild(o);
 const draw=()=>{const s=L[i];const el=Q(s);let r=el?gdPos(el):null;if(r&&s.pad!==0){const p=s.pad||8;r={x:r.x-p,y:r.y-p,w:r.w+p*2,h:r.h+p*2}}
  const GWd=g.offsetWidth,GH=720;let bx,by,bw=470;if(r){const below=r.y+r.h+200<GH;by=below?r.y+r.h+16:Math.max(10,r.y-190);bx=Math.min(GWd-bw-16,Math.max(16,r.x+r.w/2-bw/2));if(!below&&r.y-190<10){by=Math.min(GH-200,r.y+r.h/2-90);bx=r.x+r.w+20+bw<GWd?r.x+r.w+20:Math.max(16,r.x-bw-20)}}else{bx=GWd/2-bw/2;by=GH/2-110}
  o.innerHTML=`${r?`<div class="gdh" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px"></div>`:'<div class="gdd"></div>'}<div class="gdb" style="left:${bx}px;top:${by}px;width:${bw}px"><img src="${UIP[s.face||'dodam3']||''}"><div><b>${s.t}</b><p>${s.x}</p><small>화면을 누르면 ${i+1<L.length?'다음':'끝'} · ${i+1}/${L.length}</small></div></div>`};
 o.onclick=e=>{e.stopPropagation();i++;if(i>=L.length){o.remove();S.gd[key]=1;try{save()}catch(x){}res();return}draw()};draw()})};
const GDS={
 mix:[{q:'.mixslot',t:'첫 번째 부모',x:'여기를 눌러 첫 부모를 골라요.<br>첫 부모는 <b>믹스 횟수가 줄어요</b>. 다 쓰면 <b>5분 뒤 전부 회복</b>돼요.',face:'dodam0'},
  {q:()=>document.querySelectorAll('.mixslot')[1],t:'두 번째 부모',x:'두 번째 부모는 <b>횟수가 안 줄어요</b>.<br>좋은 드래곤을 여기에 두면 계속 쓸 수 있어요.'},
  {q:'#game .scene .glass',t:'나올 알 확률',x:'두 부모의 <b>별 등급</b>으로 나올 알 등급이 정해져요.<br><b>📋 확률표</b>를 누르면 전체 표를 볼 수 있어요.'},
  {q:'.btn.gold',t:'믹스!',x:'누르면 <b>유전자 주입</b>이 시작돼요. 7번 기회로 게이지를 채워요.<br>몇 번 성공하든 <b>최종 확률은 표 그대로</b>예요.',face:'dodam1'}],
 hatch:[{q:'.tray',t:'알 보관함',x:'믹스로 만든 알이 여기 쌓여요.<br>알을 누르면 빈 둥지에 들어가요.'},
  {q:'.hacts .btn.hb1',t:'골라 넣기',x:'원하는 <b>별 등급만 골라</b> 둥지에 넣어요.<br>"넣고 바로 부화"로 한 번에 깰 수도 있어요.'},
  {q:()=>document.querySelectorAll('.hacts .btn.hb1')[1],t:'모래시계',x:'모래시계는 <b>부화 시간을 줄여요</b>.<br>둥지마다 − / + 로 개수를 정하고 "쓰기"를 눌러도 돼요.'},
  {q:'.hacts .btn.gold',t:'일괄 부화',x:'시간이 다 된 알을 <b>한 번에 깨요</b>. 자질은 깰 때 공개돼요!',face:'dodam1'}],
 battle:[{q:'#field',t:'전투는 자동이에요',x:'드래곤들이 알아서 싸워요. 위쪽 <b>다음 행동</b> 줄에서 순서를 볼 수 있어요.',pad:0},
  {q:'#skillbar',t:'스킬 · 필살기',x:'숫자가 0이 되면 쓸 수 있어요. <b>눌러서 원하는 때</b> 쓰면 더 강해요.'},
  {q:'#game .scene .btn.gold',t:'속도 · 반복',x:'<b>×2, ×3</b>으로 빠르게, <b>반복</b>을 켜면 같은 판을 계속 돌아요.',face:'dodam1'}],
 lvup:[{q:'.lvpan',t:'레벨업 능력치 보는 법',x:'<b>오른 값</b>(초록)만큼 능력치가 올랐어요.<br><b>S급 기준</b>보다 내 값이 높으면 그 능력치는 S급 이상으로 크고 있는 거예요.<br>오른쪽 <b>등급</b>이 지금 성장 등급이에요.',face:'dodam1'}],
 net:[{q:'.nqgrid',t:'어망',x:'그물에 걸린 물고기와 보물이 여기 보여요. 시간이 지나면 <b>자동으로 쌓여요</b>.'},
  {q:'.nqbtns .btn.gold',t:'끌어올리기 / 내려놓기',x:'처음엔 <b>그물 내려놓기</b>를 눌러 낚시를 시작해요.<br>쌓이면 <b>끌어올리기</b>로 가방에 넣어요.'},
  {q:'.nqbtns .btn:not(.gold):not(.gray)',t:'물고기 먹이기',x:'물고기를 드래곤에게 먹이면 <b>경험치</b>가 올라요. 높은 등급일수록 많이 줘요!',face:'dodam1'}],
 detail:[{q:'.dpers',t:'성격',x:'성격은 4성부터 생겨요. <b>보너스 능력치</b>가 붙어요. 복합·삼중·유일일수록 좋아요.'},
  {q:'#game .scene table',t:'능력치 표',x:'<b>S급 기준</b>과 내 값을 비교해요. 높을수록 좋은 개체예요.'}]};
{const _ga=SCENES.mix.after;SCENES.mix.after=function(){const r=_ga&&_ga.apply(this,arguments);setTimeout(()=>{if(SCENE==='mix'&&!document.querySelector('.modal'))guide('mix',GDS.mix)},600);return r}}
{const _ga=SCENES.hatch.after;SCENES.hatch.after=function(){const r=_ga&&_ga.apply(this,arguments);setTimeout(()=>{if(SCENE==='hatch'&&!document.querySelector('.modal'))guide('hatch',GDS.hatch)},600);return r}}
{const _ga=SCENES.detail.after;SCENES.detail.after=function(){const r=_ga&&_ga.apply(this,arguments);setTimeout(()=>{if(SCENE==='detail'&&!document.querySelector('.modal'))guide('detail',GDS.detail)},700);return r}}
{const _rbG=runBattle;runBattle=function(){if(B&&!B._gd&&B.t===0&&!(S.gd&&S.gd.battle)){B._gd=true;guide('battle',GDS.battle).then(()=>runBattle());return}return _rbG()}}
{const _nqd=nqDraw;nqDraw=function(){_nqd();if(!(S.gd&&S.gd.net)&&NQ.tab==='net')setTimeout(()=>guide('net',GDS.net),300)}}
{const _lvs=lvShow;lvShow=function(){_lvs();if(!(S.gd&&S.gd.lvup))setTimeout(()=>{if(document.querySelector('.lvpan'))guide('lvup',GDS.lvup)},500)}}
(function(){const st=document.createElement('style');st.textContent=`
.gdo{position:absolute;inset:0;z-index:200;cursor:pointer}
.gdh{position:absolute;border-radius:16px;box-shadow:0 0 0 4px #ffe066,0 0 0 9999px #000b,0 0 30px 6px #ffe066;animation:gdP 1.4s ease-in-out infinite;pointer-events:none}
.gdd{position:absolute;inset:0;background:#000b}
@keyframes gdP{0%,100%{box-shadow:0 0 0 4px #ffe066,0 0 0 9999px #000b,0 0 20px 4px #ffe066}50%{box-shadow:0 0 0 6px #fff,0 0 0 9999px #000b,0 0 40px 10px #ffe066}}
.gdb{position:absolute;display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:18px;background:linear-gradient(180deg,#1f2c5c,#121a3c);border:3px solid #ffe066;box-shadow:0 8px 24px #000c;animation:gzbZoom2 .35s cubic-bezier(.2,1.6,.4,1)}
.gdb img{width:86px;height:86px;object-fit:contain;flex:none;margin-top:-30px;filter:drop-shadow(0 4px 6px #000a)}
.gdb b{display:block;font-size:22px;color:#ffe066;-webkit-text-stroke:.8px #000;paint-order:stroke fill;margin-bottom:4px}
.gdb p{margin:0;font-size:17px;line-height:1.5;color:#fff}.gdb p b{display:inline;font-size:17px;color:#7df5d6;-webkit-text-stroke:0}
.gdb small{display:block;margin-top:8px;font-size:13px;color:#aab3d6;animation:gmPulse 1.2s ease-in-out infinite}
`;document.head.appendChild(st)})();

// 성장 등급: 자질 도장과 다르게 (위로 화살표 달린 둥근 배지)
const GWC={F:'#868e96',E:'#69db7c',D:'#38d9a9',C:'#4dabf7','C+':'#4dabf7',B:'#9775fa','B+':'#9775fa',A:'#ff922b','A+':'#ff922b',S:'#ffd43b','S+':'#ffd43b',SS:'#ff6b6b',SSS:'#f783ac',EX:'#7df5d6'};
window.grw=function(g,sz=28){g=g||'F';const c=GWC[g]||GWC[g.replace('+','')]||'#868e96';const hi=/^S/.test(g)||g==='EX';return `<span class="grw ${hi?'hi':''}" style="--s:${sz}px;--c:${c}"><i>▲</i><b>${g}</b></span>`};
(function(){const st=document.createElement('style');st.textContent=`
.grw{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;width:calc(var(--s)*1.15);height:calc(var(--s)*1.15);border-radius:50%;background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--c) 70%,#fff),var(--c) 55%,color-mix(in srgb,var(--c) 55%,#000));box-shadow:0 0 0 2px #fff,0 0 0 calc(var(--s)*.09 + 2px) color-mix(in srgb,var(--c) 60%,#000),0 2px 6px #000a;vertical-align:middle;margin:0 2px}
.grw b{font-size:calc(var(--s)*.6);font-weight:900;color:#fff;-webkit-text-stroke:calc(var(--s)*.035) #000;paint-order:stroke fill;line-height:1;letter-spacing:-1px}
.grw i{position:absolute;top:calc(var(--s)*-.42);left:50%;transform:translateX(-50%);font-style:normal;font-size:calc(var(--s)*.42);color:var(--c);-webkit-text-stroke:calc(var(--s)*.03) #000;paint-order:stroke fill;line-height:1}
.grw.hi{animation:gmPulse 1.6s ease-in-out infinite}.grw.hi b{text-shadow:0 0 6px #fff}
`;document.head.appendChild(st)})();
(function(){const st=document.createElement('style');st.textContent=`.brk{margin-left:4px;font-size:12px;color:#fff;background:linear-gradient(180deg,#ffd43b,#f76707);padding:1px 6px;border-radius:8px;animation:gmPulse .8s ease-in-out infinite;display:inline-block}
.brkb{margin-top:8px;text-align:center;font-size:18px;font-weight:900;color:#ffe066;-webkit-text-stroke:.8px #000;paint-order:stroke fill;padding:6px;border-radius:12px;background:linear-gradient(90deg,transparent,#f7670755,transparent);animation:gmPulse 1s ease-in-out infinite}
.lvpan.brkp{box-shadow:0 0 0 3px #ffd43b,0 0 30px #ff922b !important}`;document.head.appendChild(st)})();

// ===== 4탄 그림 입히기 (도장·배지·리본·창·버튼·탭·닫기·아이콘·도담이·던전 카드) =====
(function(){const P='img/ui4/';try{UIP.net=P+'i_net.webp';UIP.lvup=P+'i_lvup.webp';UIP.mail=P+'i_letter.webp'}catch(e){}
 if(typeof PTC!=='undefined')PTC['유일']='linear-gradient(135deg,#1fc8a6,#b8fff0,#1fc8a6)';
 const st=document.createElement('style');st.textContent=`
.gm.g4{width:calc(var(--s)*1.02);height:calc(var(--s)*1.12)}.gm.g4 img{object-fit:contain}.gm.g4 b{transform:translateY(-4%)}
.grw4{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;width:calc(var(--s)*1.12);height:calc(var(--s)*1.5);vertical-align:middle;margin:0 2px}
.grw4 img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2px 3px #000a)}
.grw4 b{position:relative;top:1%;font-size:calc(var(--s)*.56);font-weight:900;color:#fff;-webkit-text-stroke:calc(var(--s)*.04) #000;paint-order:stroke fill;line-height:1;letter-spacing:-1px}
.grw4.hi img{animation:gmPulse 1.6s ease-in-out infinite}.grw4.hi b{text-shadow:0 0 6px #fff}
.fst4{left:2px;top:2px;gap:2px;padding:0;background:none;box-shadow:none;z-index:3;display:flex;align-items:center}
.fst4 .fsr{display:inline-flex;align-items:center;gap:3px;height:50px;min-width:128px;padding:0 14px 0 40px;background:center/100% 100% no-repeat;filter:drop-shadow(0 2px 3px #000a)}
.fst4 .fsn{font-size:21px;font-weight:900;color:#fff;-webkit-text-stroke:1px #000;paint-order:stroke fill;letter-spacing:-.5px}
.fst4 .fsl{font-size:15px;font-weight:900;color:#fff;-webkit-text-stroke:.8px #000;paint-order:stroke fill}
.dpers{background:center/100% 100% no-repeat !important;border:0 !important;box-shadow:none !important;border-radius:0 !important;padding:18px 26px 12px 22px !important}
.dpers.pt-단일{background-image:url(${P}pp0.webp) !important}.dpers.pt-복합{background-image:url(${P}pp1.webp) !important}.dpers.pt-삼중{background-image:url(${P}pp2.webp) !important}.dpers.pt-유일{background-image:url(${P}pp3.webp) !important}
.fpers.pt-유일{box-shadow:0 0 12px #7df5d6}
.btn{border-image-source:url(${P}b_blue.webp);border-image-slice:64 100 64 100 fill}
.btn.gold{border-image-source:url(${P}b_gold.webp)}.btn.gray{border-image-source:url(${P}b_gray.webp)}.btn.red{border-image-source:url(${P}b_red.webp)}
.btn.green{border-image-source:url(${P}b_green.webp);background:none !important;box-shadow:none !important}
.btn.xbtn{background:url(${P}close.webp) center/contain no-repeat !important}
.tab{border-image-source:url(${P}tab1.webp);border-image-slice:60 100 40 100 fill}.tab.on{border-image-source:url(${P}tab0.webp)}
.modal .glass.pop{border-image-source:url(${P}frame.webp);border-image-slice:110 fill;border-image-width:40px;border-image-outset:12px}
.dqdot{background:url(${P}dot.webp) center/contain no-repeat;box-shadow:none;width:16px;height:16px}
.lvb4{position:relative;margin:-26px -10px 4px;height:74px;display:flex;align-items:center;justify-content:center}
.lvb4 img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.lvb4 b{position:relative;top:5px;font-size:22px;font-weight:900;color:#fff;-webkit-text-stroke:1px #000;paint-order:stroke fill}
.hring4{position:absolute;left:50%;top:40%;width:560px;height:560px;margin:-280px 0 0 -280px;pointer-events:none;animation:hr4 8s linear infinite,fadein .5s;opacity:.9}
@keyframes hr4{to{transform:rotate(360deg)}}
.bi4{width:30px;height:30px;object-fit:contain;vertical-align:middle;margin-right:4px}
.mlic img{width:48px;height:48px;object-fit:contain}
`;document.head.appendChild(st)})();
{const _g4=gr;const GF={F:'F',E:'E',D:'D',C:'C',B:'B',A:'A',S:'S','S+':'Sp',SS:'SS','SS+':'SSp',SSS:'SSS'};
 gr=function(g,s){let h=_g4(g,s);const k=GF[g];if(!k)return h;return h.replace(/<img [^>]*>/,'').replace('class="gm ','class="gm g4 ').replace('<b',`<img src="img/ui4/g_${k}.webp"><b`)}}
{const GWF={F:'F',E:'E',D:'D',C:'C','C+':'C',B:'B','B+':'B',A:'A','A+':'A',S:'S','S+':'Sp',SS:'SS',SSS:'SSS',EX:'EX'};
 window.grw=function(g,sz=28){g=g||'F';const k=GWF[g]||'F';const hi=/^S/.test(g)||g==='EX';return `<span class="grw4 ${hi?'hi':''}" style="--s:${sz}px"><img src="img/ui4/w_${k}.webp"><b>${g}</b></span>`}}
cardStar=function(sp){const i=Math.max(0,STARS.indexOf(sp.t));return `<div class="fstar fst4">${ai(sp.a,24)}<span class="fsr" style="background-image:url(img/ui4/st${i}.webp)"><span class="fsn">★${SNUM(sp.t)}</span><span class="fsl">${STL[sp.t]||''}</span></span></div>`};
{const _d4=dgArt;dgArt=function(i){if(i===2)return `<img class="dgbg" src="img/ui4/c_tower.webp">`;if(i===3)return `<img class="dgbg" src="img/ui4/c_attr.webp">`;let h=_d4(i);if(i===1)h=h.replace(/img\/bg_c[a-z]+\.webp/g,'img/ui4/c_trial.webp').replace(/UIP\.bg_c[a-z]+/g,'');return h}}
{const _lv4=lvShow;lvShow=function(){_lv4.apply(this,arguments);document.querySelectorAll('.lvpan:not(.l4)').forEach(p=>{p.classList.add('l4');p.insertAdjacentHTML('afterbegin','<div class="lvb4"><img src="img/ui4/lvban.webp"><b>레벨 업!</b></div>')})}}
{const _hs4=hatchShow;hatchShow=function(d){const r=_hs4.apply(this,arguments);let n=0;const iv=setInterval(()=>{const H=document.querySelector('#hs');if(++n>40||(!H&&n>4)){clearInterval(iv);return}if(H&&n>=5&&H.querySelector('img.pop')&&!H.querySelector('.hring4'))H.insertAdjacentHTML('afterbegin','<img class="hring4" src="img/ui4/hring.webp">')},250);return r}}
{const _nq4=nqDraw;nqDraw=function(){_nq4.apply(this,arguments);document.querySelectorAll('.nqbtns .btn').forEach(b=>{if(b.dataset.i4)return;b.dataset.i4=1;const t=b.innerHTML;const m=[['🪝','i_net'],['🎣','i_rod'],['🐟','i_potion']].find(x=>t.startsWith(x[0]));if(m)b.innerHTML=`<img class="bi4" src="img/ui4/${m[1]}.webp">`+t.slice(m[0].length)})}}
{const _ml4=mailOpen;mailOpen=function(){const r=_ml4.apply(this,arguments);document.querySelectorAll('.mlic').forEach(x=>{const t=x.textContent.trim();if(t==='🎁')x.innerHTML='<img src="img/ui4/i_gift.webp">';else if(t==='💌')x.innerHTML='<img src="img/ui4/i_letter.webp">'});const b=document.querySelector('.mlf .btn');if(b&&!b.querySelector('img'))b.insertAdjacentHTML('afterbegin','<img class="bi4" src="img/ui4/i_mailall.webp">');return r}}

// ===== 친절한 안내 (도담이 표정·말풍선·손가락·다음/건너뛰기·직접 눌러보기) =====
window.guide=function(key,steps,force){return new Promise(res=>{S.gd=S.gd||{};if((S.gd[key]&&!force)||document.querySelector('.gdo')){res();return}
 const Q=s=>!s.q?null:typeof s.q==='function'?s.q():document.querySelector(s.q);const L=steps.filter(s=>!s.q||Q(s));if(!L.length){res();return}
 S.gd[key]=1;try{save(true)}catch(x){}
 let i=0;const g=document.getElementById('game');const o=document.createElement('div');o.className='gdo';g.appendChild(o);
 const sc0=SCENE;const fin=()=>{o.remove();window.GDA=null;res();setTimeout(()=>window.qLead&&qLead(),200)};
 const draw=()=>{const s=L[i];const el=Q(s);let r=el?gdPos(el):null;if(r&&s.pad!==0){const p=s.pad||8;r={x:r.x-p,y:r.y-p,w:r.w+p*2,h:r.h+p*2}}
  const GWd=g.offsetWidth,GH=720,bw=600,bh=210;let bx,by;
  if(r){const below=r.y+r.h+bh+20<GH,above=r.y-bh-20>0;if(below){by=r.y+r.h+22}else if(above){by=r.y-bh-22}else{by=Math.max(10,Math.min(GH-bh-10,r.y+r.h/2-bh/2))}
   bx=Math.min(GWd-bw-16,Math.max(16,r.x+r.w/2-bw/2));if(!below&&!above){bx=r.x+r.w+30+bw<GWd?r.x+r.w+30:Math.max(16,r.x-bw-30)}}else{bx=GWd/2-bw/2;by=GH/2-bh/2}
  const tx=r?r.x+r.w/2:GWd/2;const left=tx<bx+bw/2;const face=s.face||(r?(left?'dd_l':'dd_r'):'dd_clap');const fsrc=face.startsWith('dd_')?`img/ui4/${face}.webp`:(UIP[face]||'');
  const dots=L.map((_,k)=>`<i class="${k===i?'on':k<i?'dn':''}"></i>`).join('');
  let fg='';if(r){const fy=by>r.y?r.y+r.h-6:r.y-64;fg=`<img class="gdfg ${by>r.y?'up':'dn'}" src="${UIP.finger||''}" style="left:${r.x+r.w/2-28}px;top:${fy}px">`}
  o.innerHTML=`${r?`<div class="gdh ${s.act?'act':''}" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px"></div>${fg}`:'<div class="gdd"></div>'}
<div class="gdb4 ${left?'fl':'fr'}" style="left:${bx}px;top:${by}px;width:${bw}px"><img class="gdface" src="${fsrc}"><div class="gdtx"><b>${s.t}</b><p>${s.x}</p>
<div class="gdft"><span class="gddots">${dots}</span><button class="gdskip">건너뛰기</button>${s.act?'<span class="gdhint">👆 반짝이는 곳을 눌러요</span>':`<button class="gdnext">${i+1<L.length?'다음 ▶':'알겠어요!'}</button>`}</div></div></div>`};
 o.onclick=e=>{e.stopPropagation();if(e.target.closest('.gdskip')){fin();return}const s=L[i];
  if(s.act){if(e.target.closest('.gdh')){const el=Q(s);fin();if(el)setTimeout(()=>el.click(),40)}else{const b=o.querySelector('.gdb4');if(b){b.classList.remove('shk');void b.offsetWidth;b.classList.add('shk')}}return}
  i++;if(i>=L.length){fin();return}draw()};window.GDA={o,draw,sc:sc0,drop:()=>{o.remove();window.GDA=null;res()}};draw()})};
{const _go4=go;go=function(){const r=_go4.apply(this,arguments);const A=window.GDA;if(A){if(SCENE===A.sc){document.getElementById('game').appendChild(A.o);try{A.draw()}catch(e){A.drop()}}else A.drop()}return r}}
window.gdWhen=function(key,steps,scene,delay){if(S.gd&&S.gd[key])return;let n=0;const t=()=>{if(S.gd&&S.gd[key])return;if(scene&&SCENE!==scene)return;if(document.querySelector('.modal')||document.querySelector('.tutbtn')||document.querySelector('.gdo')||document.querySelector('.lvpan')||document.querySelector('.lvov')){if(++n<240)setTimeout(t,500);return}guide(key,typeof steps==='function'?steps():steps)};setTimeout(t,delay||700)};
(function(){const st=document.createElement('style');st.textContent=`
.gdh{pointer-events:auto;border-radius:18px}.gdh.act{cursor:pointer;animation:gdP .9s ease-in-out infinite}
.gdfg{position:absolute;width:56px;height:56px;object-fit:contain;pointer-events:none;z-index:3;filter:drop-shadow(0 3px 4px #000a)}
.gdfg.up{animation:gdfU .8s ease-in-out infinite}.gdfg.dn{transform:rotate(180deg);animation:gdfD .8s ease-in-out infinite}
@keyframes gdfU{0%,100%{transform:translateY(8px)}50%{transform:translateY(22px)}}@keyframes gdfD{0%,100%{transform:rotate(180deg) translateY(8px)}50%{transform:rotate(180deg) translateY(22px)}}
.gdb4{position:absolute;display:flex;align-items:flex-end;gap:0;animation:gzbZoom2 .35s cubic-bezier(.2,1.6,.4,1)}
.gdb4.fl{flex-direction:row-reverse}
.gdface{width:150px;height:170px;object-fit:contain;flex:none;margin-bottom:-14px;filter:drop-shadow(0 6px 8px #000b);animation:gdbob 1.6s ease-in-out infinite;position:relative;z-index:2}
@keyframes gdbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.gdtx{flex:1;min-width:0;padding:16px 20px 14px;border-style:solid;border-image:url(img/ui4/bubble.webp) 60 70 80 70 fill / 26px 30px 34px 30px;min-height:150px;display:flex;flex-direction:column}
.gdtx>b{display:block;font-size:24px;color:#ffe066;-webkit-text-stroke:.8px #000;paint-order:stroke fill;margin-bottom:6px}
.gdtx p{margin:0;font-size:18px;line-height:1.55;color:#fff;flex:1}.gdtx p b{display:inline;color:#7df5d6;font-weight:900}
.gdft{display:flex;align-items:center;gap:10px;margin-top:10px}
.gddots{display:flex;gap:5px;flex:1}.gddots i{width:9px;height:9px;border-radius:50%;background:#ffffff33}.gddots i.on{background:#ffe066;box-shadow:0 0 6px #ffe066}.gddots i.dn{background:#ffe06688}
.gdskip{background:none;border:0;color:#aab3d6;font-size:14px;padding:6px 8px;text-decoration:underline;font-family:inherit}
.gdnext{border:0;font-family:inherit;font-size:18px;font-weight:900;color:#3a2300;padding:9px 22px;border-radius:14px;background:linear-gradient(180deg,#ffe066,#f59f00);box-shadow:0 4px 0 #b36b00;animation:gmPulse 1.2s ease-in-out infinite}
.gdhint{font-size:16px;font-weight:900;color:#ffe066;animation:gmPulse .9s ease-in-out infinite}
.gdb4.shk{animation:gdshk .4s}@keyframes gdshk{20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}
`;document.head.appendChild(st)})();
{const mib=k=>()=>[...document.querySelectorAll('.mib')].find(b=>b.getAttribute('onclick')===`go('${k}')`);
GDS.main=[{t:'어서 오세요, 연구소장님!',x:'저는 연구소 조수 <b>도담</b>이에요. 처음이라 낯설죠?<br>제가 하나씩 짚어 드릴게요. <b>다음</b>을 누르거나 화면 아무 데나 눌러도 넘어가요.',face:'dd_clap'},
 {t:'이 게임은 이렇게 놀아요',x:'① <b>믹스</b>로 두 드래곤을 섞어 알을 만들고<br>② <b>부화소</b>에서 알을 깨우고<br>③ <b>던전</b>에서 싸우며 키워요. 별이 더 높은 드래곤을 모으는 게 목표예요!',face:'dd_egg'},
 {q:mib('mix'),t:'믹스 연구소',x:'드래곤 두 마리를 섞어 <b>새 알</b>을 만드는 곳이에요.<br>별이 높은 부모끼리 섞을수록 좋은 알이 나와요.'},
 {q:mib('hatch'),t:'부화소',x:'알을 둥지에 넣으면 시간이 지나 깨어나요.<br>기다리기 싫으면 <b>모래시계</b>로 바로 깨울 수 있어요.'},
 {q:mib('list'),t:'드래곤 둥지',x:'모은 드래곤을 보는 곳이에요. 드래곤을 누르면 <b>능력치·성격·스킬</b>을 보고, 경험치를 줘서 키워요.'},
 {q:mib('dungeon'),t:'던전',x:'드래곤으로 싸워서 <b>골드·경험치·재료</b>를 얻어요. 처음엔 쉬운 단계부터 차근차근!'},
 {q:'.pedit',t:'파티 편성',x:'싸우러 나갈 드래곤 <b>4마리</b>를 고르는 곳이에요. 센 드래곤이 생기면 여기서 바꿔 주세요.'},
 {q:'.mnet',t:'어망',x:'가만히 있어도 물고기가 쌓여요. 눌러서 <b>끌어올리고</b>, 물고기를 드래곤에게 먹이면 <b>경험치</b>가 올라요.',face:'dd_fish'},
 {q:'.mmail',t:'우편',x:'보상이나 선물이 오면 여기로 와요. 숫자가 보이면 꼭 눌러서 받으세요!'},
 {q:'.mguide',t:'첫 임무부터 해 봐요!',x:'여기 <b>튜토리얼 임무</b>를 따라가면 하나씩 배울 수 있어요. 끝낼 때마다 보상도 줘요.',act:1}];
GDS.hatch=[{t:'부화소에 왔어요!',x:'협회에서 보낸 알이 도착했어요. 같이 깨워 봐요!',face:'dd_egg'},
 {q:'.tray',t:'알 보관함',x:'가진 알이 여기 모여 있어요. 알 아래 <b>별</b>이 알 등급이에요.<br>별이 높을수록 좋은 드래곤이 나와요.'},
 {q:'.etile',t:'알을 둥지에 넣기',x:'알을 누르면 빈 둥지에 쏙 들어가요. 직접 눌러 보세요!',act:1}];
GDS.hatch2=[{q:'.pod:not(.empty)',t:'둥지에 들어갔어요!',x:'알이 깨어나기까지 시간이 걸려요. 둥지에 <b>남은 시간</b>이 보여요.<br>다 되면 <b>깨우기</b> 버튼이 생겨요.',face:'dd_egg'},
 {q:()=>document.querySelectorAll('.hacts .btn.hb1')[1],t:'기다리기 싫다면',x:'<b>모래시계</b>를 쓰면 부화 시간을 확 줄여요.<br>둥지 여러 개를 한 번에 줄일 수도 있어요.'},
 {q:'.hacts .btn.gold',t:'한꺼번에 깨우기',x:'시간이 다 된 알은 <b>일괄 부화</b>로 한 번에 깨요.'},
 {q:'.podgo',t:'두근두근, 깨워 볼까요?',x:'깰 때 <b>자질 도장</b>이 쾅! 찍혀요. 어떤 드래곤이 나올까요?',face:'dd_wow',act:1}];
GDS.mix=[{t:'믹스 연구소예요',x:'두 드래곤을 섞어서 <b>새 알</b>을 만들어요. 순서대로 알려 드릴게요!',face:'dd_clap'},...GDS.mix];
GDS.list=[{q:'.fcard',t:'드래곤 카드 보는 법',x:'카드 하나에 중요한 게 다 들어 있어요. 하나씩 볼게요!'},
 {q:'.fcard .fst4',t:'별 등급',x:'왼쪽 위 리본이 <b>별 등급</b>이에요. 1성부터 7성까지 있고, <b>+</b>가 붙으면 같은 별에서 한 단계 위예요.'},
 {q:'.fcard .gm',t:'자질 도장',x:'방패 모양은 <b>자질</b>이에요. 태어날 때 정해지는 타고난 재능이고, F부터 SSS까지 있어요.'},
 {q:'.fcard .grw4',t:'성장 등급',x:'위 화살표가 달린 둥근 배지는 <b>성장 등급</b>이에요. 레벨업 할 때 능력치가 얼마나 잘 크는지 보여줘요.'},
 {q:'.fcard .fpers',t:'성격',x:'4성부터는 <b>성격</b>이 붙어요. 성격마다 더 잘 크는 능력치가 달라요.'},
 {q:'.filrow',t:'골라 보기 · 정렬',x:'위쪽 버튼으로 <b>별 등급·속성</b>만 골라 보거나 순서를 바꿀 수 있어요.'},
 {q:'.fcard',t:'자세히 보기',x:'드래곤을 누르면 상세 화면이 열려요. 눌러 보세요!',act:1}];
GDS.detail=[{q:'.dpers',t:'성격',x:'이 드래곤의 성격이에요. 옆에 붙은 <b>+%</b>만큼 그 능력치가 더 잘 커요.'},
 {q:'.dhb',t:'자질과 성장',x:'<b>종합 자질</b>은 타고난 재능, <b>성장 등급</b>은 지금까지 얼마나 잘 컸는지예요.'},
 {q:'#game .scene table',t:'능력치 표',x:'<b>S급 기준</b>과 내 값을 비교해요. 오른쪽 등급이 높을수록 좋은 개체예요.<br>숫자가 <b>+</b>면 기준보다 잘 큰 거예요!'},
 {q:'.dskl',t:'스킬',x:'드래곤마다 <b>기본기·스킬·필살기</b>가 달라요. 아이콘을 누르면 설명이 나와요.'},
 {q:'.dfeed',t:'경험치 주기',x:'경험치를 줘서 <b>레벨업</b> 시켜요. 레벨이 오르면 능력치가 쑥쑥 커요!',face:'dd_clap'}];
GDS.dungeon=[{q:'.dgc.big',t:'모험',x:'스테이지를 하나씩 깨며 나아가는 기본 던전이에요. <b>여기부터 시작</b>하세요!'},
 {q:'.dgc.wide',t:'시련 던전',x:'요일마다 열리는 던전이에요. 키우는 데 필요한 <b>재료</b>를 얻어요.'},
 {q:'.raidbtn',t:'레이드',x:'아주 센 보스를 잡는 곳이에요. 드래곤이 충분히 크면 도전해 보세요.'},
 {q:'.dgc.big',t:'출발!',x:'모험을 시작해 볼까요?',act:1}];
GDS.map=[{q:'.wpin.cur',t:'지역 고르기',x:'지금 갈 수 있는 지역이에요. 레벨이 오르면 다음 지역이 열려요.'},
 {q:'.dfb',t:'난이도',x:'처음엔 <b>이지</b>로 가요. 어려울수록 보상이 커지고, 레벨이 오르면 열려요.'},
 {q:'.wpin.cur',t:'들어가 봐요',x:'눌러서 스테이지를 골라요.',act:1}];
GDS.prep=[{q:'.pslot',t:'출전 칸',x:'여기 들어간 드래곤이 싸워요. 맨 앞 <b>왕관</b> 칸이 리더예요.'},
 {q:'.pick',t:'드래곤 넣고 빼기',x:'아래 드래곤을 눌러서 넣고 빼요. 전투력이 높은 드래곤부터 넣으면 쉬워요.'},
 {q:'.wavechips',t:'나오는 적',x:'이번 판에 나오는 적이에요. <b>속성 상성</b>을 보고 고르면 더 쉬워요.'},
 {q:'#game .scene .btn.gold',t:'전투 시작',x:'준비가 끝나면 눌러요!',face:'dd_clap'}];
for(const [sc,key,f] of [['main','main'],['list','list'],['dungeon','dungeon'],['map','map'],['prep','prep'],['mix','mix'],['detail','detail'],['hatch','hatch',()=>document.querySelector('.pod:not(.empty)')?'hatch2':'hatch']]){const SC0=SCENES[sc];if(!SC0)continue;const _a=SC0.after;SC0.after=function(){const r=_a&&_a.apply(this,arguments);const k=f?f():key;S.gd=S.gd||{};if(k==='hatch2')S.gd.hatch=1;gdWhen(k,()=>GDS[k],sc,800);return r}}
}
{const _os4=openSettings;openSettings=function(){_os4.apply(this,arguments);const g=document.querySelector('.modal:last-child .glass');if(g)g.insertAdjacentHTML('beforeend',`<button class="btn" style="width:100%;margin-top:10px" onclick="S.gd={};try{save()}catch(e){};closeModal();toast('안내를 처음부터 다시 보여 드려요');go('main')">❓ 안내 처음부터 다시 보기</button>`)}}

// ===== 임무(튜토리얼 퀘스트) 길잡이: 지금 할 일을 손가락으로 계속 짚어줘요 (막지 않음) =====
window.qLead=function(){document.querySelectorAll('.qlead').forEach(x=>x.remove());if(!S.started||document.querySelector('.gdo')||document.querySelector('.modal'))return;
 const qi=S.quest;if(qi==null||qi>=QUESTS.length)return;const $q=x=>document.querySelector(x);const btxt=t=>[...document.querySelectorAll('#game .scene button')].find(b=>b.textContent.includes(t));
 let el=null,tx='';const sc=SCENE;
 if(S.qready){if(sc==='main'){el=$q('.mguide');tx='임무 완료! 눌러서 보상 받아요'}}
 else if(sc==='main'){el=$q('.mguide');tx='여기를 누르면 할 일로 바로 가요'}
 else if([0,1,4].includes(qi)&&sc==='hatch'){if($q('.podgo')){el=$q('.podgo');tx='눌러서 알을 깨워요!'}else if($q('.pod:not(.empty)')&&!$q('.etile')){el=document.querySelectorAll('.hacts .btn.hb1')[1];tx='모래시계로 바로 깨워요'}else if($q('.etile')){el=$q('.etile');tx='알을 눌러 둥지에 넣어요'}}
 else if([2,6,8].includes(qi)){if(sc==='dungeon'){el=$q('.dgc.big');tx='메인 던전으로 가요'}else if(sc==='map'){el=$q('.wpin.cur');tx='지역을 눌러 스테이지를 골라요'}else if(sc==='prep'){el=$q('#game .scene .btn.gold');tx='전투 시작!'}}
 else if(qi===3&&sc==='mix'){const sl=document.querySelectorAll('.mixslot');const g=$q('#game .scene .btn.gold');if(sl[0]&&!sl[0].querySelector('img')){el=sl[0];tx='첫 번째 부모를 골라요'}else if(sl[1]&&!sl[1].querySelector('img')){el=sl[1];tx='두 번째 부모를 골라요'}else if(g&&sl[0]){el=g;tx='믹스! 눌러서 섞어요'}}
 else if(qi===5){if(sc==='list'){el=$q('.fcard');tx='드래곤을 눌러요'}else if(sc==='detail'){el=btxt('도감 등록');tx='도감에 등록해요'}}
 else if(qi===7){if(sc==='list'){el=$q('.fcard');tx='키울 드래곤을 눌러요'}else if(sc==='detail'){el=$q('.dfeed');tx='경험치를 줘서 Lv.5까지!'}}
 if(!el||!el.offsetWidth)return;const r=gdPos(el);const g=document.getElementById('game');const up=r.y>150;
 const d=document.createElement('div');d.className='qlead';d.innerHTML=`<div class="qlring" style="left:${r.x-6}px;top:${r.y-6}px;width:${r.w+12}px;height:${r.h+12}px"></div><img class="qlfg ${up?'dn':'up'}" src="${UIP.finger||''}" style="left:${r.x+r.w/2-26}px;top:${up?r.y-58:r.y+r.h+2}px"><div class="qltip" style="left:${Math.max(8,Math.min(g.offsetWidth-330,r.x+r.w/2-160))}px;top:${up?Math.max(4,r.y-110):r.y+r.h+58}px"><img src="img/ui4/dd_r.webp"><span>${tx}</span></div>`;g.appendChild(d)};
{const _go5=go;go=function(){const r=_go5.apply(this,arguments);setTimeout(()=>qLead(),350);return r}}
{const _cm5=closeModal;closeModal=function(){const r=_cm5.apply(this,arguments);setTimeout(()=>qLead(),250);return r}}
setInterval(()=>{if(!document.querySelector('.qlead')&&!document.querySelector('.modal')&&!document.querySelector('.gdo'))qLead()},1500);
(function(){const st=document.createElement('style');st.textContent=`
.qlead{position:absolute;inset:0;pointer-events:none;z-index:120}
.qlring{position:absolute;border-radius:16px;box-shadow:0 0 0 3px #ffe066,0 0 18px 4px #ffe066aa;animation:gmPulse 1s ease-in-out infinite}
.qlfg{position:absolute;width:52px;height:52px;object-fit:contain;filter:drop-shadow(0 3px 4px #000a)}
.qlfg.up{animation:gdfU .8s ease-in-out infinite}.qlfg.dn{transform:rotate(180deg);animation:gdfD .8s ease-in-out infinite}
.qltip{position:absolute;display:flex;align-items:center;gap:6px;padding:4px 14px 4px 4px;border-radius:24px;background:linear-gradient(180deg,#1f2c5cee,#121a3cee);border:2px solid #ffe066;box-shadow:0 4px 12px #000a;white-space:nowrap}
.qltip img{width:44px;height:48px;object-fit:contain;margin-top:-10px}.qltip span{font-size:17px;font-weight:900;color:#fff}
`;document.head.appendChild(st)})();

// ===== 친구 요청 묶음 (2026-11-30): 둥지 10칸 · 알 겹치기 · 알 판매 + 알 껍질 · 일괄 놓아주기 새로 · 쿠폰 · 고친 것들 =====
const SHELL={'1성 일반':1,'2성 고급':1,'3성 희귀':1,'4성 영웅':25,'4성 영웅+':25,'5성 전설':75,'5성 전설+':100,'6성 신화':250,'6성 신화+':300};
const SHELL_ONE=500,SHELL_MAXCH=3,SHELL_CAP=SHELL_ONE*SHELL_MAXCH+SHELL_ONE-1;
function shTot(){return (S.mixCh||0)*SHELL_ONE+(S.shell||0)}
function shAdd(v){S.shell=(S.shell||0)+v;S.mixCh=S.mixCh||0;while(S.shell>=SHELL_ONE&&S.mixCh<SHELL_MAXCH){S.shell-=SHELL_ONE;S.mixCh++}}
window.shUse=function(){if(!(S.mixCh>0)){toast(`알 껍질 ${SHELL_ONE}개를 모으면 믹스 횟수를 바로 채울 수 있어요`);return}
 confirmBox(`믹스 횟수 즉시 회복을 쓸까요?<br><span style="font-size:15px;color:#aab3d6">모든 드래곤의 첫 부모 횟수가 바로 다 차요 (남은 회복 ${S.mixCh}개)</span>`,()=>{S.mixCh--;(S.dragons||[]).forEach(d=>{try{mixSync(d);d.mc=mixCap(d);d.mlock=false;d.mt=Date.now()}catch(e){}});save(true);toast('믹스 횟수를 모두 채웠어요!');go(SCENE==='mixpick'?'mixpick':SCENE)})};
function shGauge(){const ch=S.mixCh||0,sh=S.shell||0;return `<button class="shg" onclick="shUse()" title="알 껍질"><span class="shl">알 껍질</span><span class="shbar"><i style="width:${ch>=SHELL_MAXCH?100*sh/(SHELL_ONE-1):100*sh/SHELL_ONE}%"></i></span><span class="shn">${sh}/${SHELL_ONE}</span><span class="shc">${[0,1,2].map(k=>`<i class="${k<ch?'on':''}"></i>`).join('')}</span>${ch?'<b><img src="img/ui6/mixfill.webp" style="height:18px;vertical-align:middle"> 즉시 회복</b>':''}</button>`}
{const _mx5=SCENES.mix.html;SCENES.mix.html=function(){return _mx5.apply(this,arguments)+shGauge()}}
// 둥지 10칸 + 알 겹치기
{const _hh5=SCENES.hatch.html;SCENES.hatch.html=function(){while(S.slots.length<10)S.slots.push(null);
 const all=S.eggs,inSlot=new Set(S.slots.filter(Boolean).map(x=>x.eid));const grp={};const keep=[];
 all.forEach(e=>{if(inSlot.has(e.eid)){keep.push(e);return}const k=e.sid+'|'+(e.pers?1:0);if(!grp[k]){grp[k]={e,n:0};keep.push(e)}else if((e.dur||0)<(grp[k].e.dur||0)){keep[keep.indexOf(grp[k].e)]=e;grp[k].e=e}grp[k].n++});
 const total=all.length-inSlot.size;S.eggs=keep;let h;try{h=_hh5.apply(this,arguments)}finally{S.eggs=all}
 Object.values(grp).forEach(({e,n})=>{if(n>1)h=h.replace(`onclick="putEgg('${e.eid}')">`,`onclick="putEgg('${e.eid}')"><i class="eggn">×${n}</i>`)});
 h=h.replace(/class="traytab">보관함 <b>\d+<\/b>/,`class="traytab">보관함 <b>${total}</b>`);
 h=h.replace('<button class="btn hb1" onclick="hourAll()">','<button class="btn hb1 red" onclick="eggSellPick()"><img class="bi4" src="img/ui6/shell.webp">알 판매</button><button class="btn hb1" onclick="hourAll()">');
 return h}}
// 알 판매 (등급 골라서 한 번에)
let ESEL=new Set();
window.eggSellPick=function(){const st=fillStore().filter(e=>SHELL[byId[e.sid].t]);if(!st.length){toast('팔 수 있는 알이 없어요 (7성 알은 팔 수 없어요)');return}
 const cnt={};st.forEach(e=>{const t=byId[e.sid].t;cnt[t]=(cnt[t]||0)+1});const tiers=STARS.filter(t=>SHELL[t]).reverse();ESEL=new Set([...ESEL].filter(t=>cnt[t]));
 closeModal();const m=document.createElement('div');m.className='modal';m.style.background='rgba(3,4,12,.85)';m.onclick=e=>{if(e.target===m)m.remove()};
 const draw=()=>{const L=st.filter(e=>ESEL.has(byId[e.sid].t));const sum=L.reduce((a,e)=>a+SHELL[byId[e.sid].t],0);const room=SHELL_CAP-shTot();
  m.innerHTML=`<div class="glass pop" style="width:800px;padding:20px 24px;text-align:center"><div style="font-size:26px;font-weight:900;color:#ffe28a"><img src="img/ui6/shells.webp" style="width:40px;vertical-align:middle"> 어떤 알을 팔까요?</div><div style="color:#cfd6ff;font-size:16px;margin:4px 0 14px">팔면 <b style="color:#ffe28a">알 껍질</b>이 쌓여요 · ${SHELL_ONE}개마다 믹스 횟수 즉시 회복 1개 (최대 ${SHELL_MAXCH}개) · 7성 알은 못 팔아요</div>
  <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${tiers.map(t=>{const z=!cnt[t],on=!z&&ESEL.has(t);return `<button class="fsel" ${z?'disabled':''} data-t="${t}" style="width:140px;padding:8px 6px;border-radius:16px;font-size:18px;font-weight:900;color:#fff;-webkit-text-stroke:.6px #000;paint-order:stroke fill;border:3px solid ${on?'#fff':'#fff3'};background:${on?`linear-gradient(180deg,${SC[t]},color-mix(in srgb,${SC[t]} 55%,#000))`:'#ffffff10'};opacity:${z?.3:on?1:.6}">${on?'✔ ':''}${SN[t]} ${STL[t]||''}<br><span style="font-size:14px">${cnt[t]||0}개 · 껍질 ${SHELL[t]}</span></button>`}).join('')}</div>
  <div style="margin:14px auto 4px;display:flex;justify-content:center">${shGauge()}</div>
  <div style="color:#fff;font-size:17px;margin:8px 0 12px">고른 알 <b style="color:#ffe28a">${fmt(L.length)}개</b> · 얻는 껍질 <b style="color:#7df5d6">+${fmt(Math.min(sum,Math.max(0,room)))}</b>${sum>room?` <span style="color:#ff8787">(껍질이 가득 차서 일부만 팔려요)</span>`:''}</div>
  <div style="display:flex;gap:12px;justify-content:center"><button class="btn gray" onclick="closeModal()">닫기</button><button class="btn red" ${L.length&&room>0?'':'disabled'} data-go="1">판매하기</button></div></div>`;
  m.querySelectorAll('.fsel').forEach(b=>b.onclick=()=>{const t=b.dataset.t;ESEL.has(t)?ESEL.delete(t):ESEL.add(t);draw()});
  const g=m.querySelector('[data-go]');if(g)g.onclick=()=>{const hi=[...ESEL].filter(t=>cnt[t]).sort((a,b)=>STARS.indexOf(b)-STARS.indexOf(a))[0];
   const go2=()=>eggSell(L);if(hi&&STARS.indexOf(hi)>=3)confirmBox(`<b style="color:${SC[hi]}">${SN[hi]} ${STL[hi]}</b> 알이 포함되어 있어요.<br>정말 판매하시겠습니까?`,go2);else go2()}};
 draw();$('#game').appendChild(m)};
function eggSell(L){const sr=e=>STARS.indexOf(byId[e.sid].t);L=L.slice().sort((a,b)=>sr(a)-sr(b));let n=0,got=0;const ids=new Set();
 for(const e of L){const v=SHELL[byId[e.sid].t];if(shTot()+v>SHELL_CAP)break;shAdd(v);got+=v;n++;ids.add(e.eid)}
 if(!n){toast('알 껍질이 가득 찼어요 · 믹스 즉시 회복을 먼저 써 주세요');return}
 S.eggs=S.eggs.filter(e=>!ids.has(e.eid));save(true);closeModal();toast(`알 ${fmt(n)}개를 팔고 껍질 ${fmt(got)}개 얻었어요${n<L.length?' · 껍질이 가득 차서 나머지는 남겨 뒀어요':''}`);go('hatch',null,true)}
// 일괄 놓아주기: 등급·속성 골라 체크 → 목록에서 하나씩 풀기 → 놓아주기
let BK={t:new Set(),a:new Set(),off:new Set()};
const ATTRS=['불','물','풀','바람','바위','전기','빛','어둠'];
function bkPool(){return S.dragons.filter(d=>!d.lock&&!S.party.includes(d.uid)&&!(S.dex[d.sid]&&S.dex[d.sid].uid===d.uid))}
function bkHit(){return bkPool().filter(d=>{const sp=byId[d.sid];return BK.t.has(sp.t)&&(!BK.a.size||BK.a.has(sp.a))})}
window.openBulk=function(){if(S.lab.lv<8){lockMsg('일괄 놓아주기는 연구소장 Lv.8에 열려요');return}closeModal();const m=document.createElement('div');m.className='modal';m.style.background='rgba(3,4,12,.88)';m.onclick=e=>{if(e.target===m)m.remove()};
 const draw=()=>{const pool=bkPool();const cnt={};pool.forEach(d=>{const t=byId[d.sid].t;cnt[t]=(cnt[t]||0)+1});const H=bkHit();const sel=H.filter(d=>!BK.off.has(d.uid));
  const gold=sel.reduce((a,d)=>a+relGold(byId[d.sid].t),0);const sr=d=>STARS.indexOf(byId[d.sid].t);H.sort((a,b)=>sr(b)-sr(a)||(b.lv||1)-(a.lv||1));
  m.innerHTML=`<div class="glass pop bk4"><div class="bkh"><b>일괄 놓아주기</b><span>파티·잠금·도감 대표는 빠져요</span><button class="btn gray xbtn" onclick="closeModal()">닫기</button></div>
  <div class="bkr"><em>등급</em>${STARS.slice().reverse().map(t=>`<button class="bkc ${BK.t.has(t)?'on':''}" ${cnt[t]?'':'disabled'} data-t="${t}" style="--c:${SC[t]}">${SN[t]} ${STL[t]}<small>${cnt[t]||0}</small></button>`).join('')}</div>
  <div class="bkr"><em>속성</em>${ATTRS.map(a=>`<button class="bkc ${BK.a.has(a)?'on':''}" data-a="${a}" style="--c:${AC[a]||'#888'}">${ai(a,18)}${a}</button>`).join('')}<small style="color:#aab3d6;margin-left:6px">안 고르면 모든 속성</small></div>
  <div class="bkl scroll">${H.map(d=>{const sp=byId[d.sid],off=BK.off.has(d.uid);return `<button class="bki ${off?'off':''}" data-u="${d.uid}" style="--c:${SC[sp.t]}"><i class="bkck">${off?'':'✔'}</i><img src="${imgT(sp.id)}"><b>${esc(sp.n)}</b><span>${SN[sp.t]} · Lv.${d.lv}</span></button>`}).join('')||'<div style="grid-column:1/-1;text-align:center;color:#aab3d6;padding:30px">위에서 등급을 골라 주세요 · 해당하는 드래곤이 모두 체크돼요</div>'}</div>
  <div class="bkf"><span>체크 <b>${sel.length}</b>마리 · 골드 <b>+${fmt(gold)}</b>${sel.some(d=>STARS.indexOf(byId[d.sid].t)>=3)?' · 각성의 정수도 받아요':''}</span><button class="btn gray" data-clr="1">체크 모두 다시</button><button class="btn red" ${sel.length?'':'disabled'} data-go="1">${sel.length}마리 놓아주기</button></div></div>`;
  m.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;BK.t.has(t)?BK.t.delete(t):BK.t.add(t);draw()});
  m.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;BK.a.has(a)?BK.a.delete(a):BK.a.add(a);draw()});
  m.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const u=b.dataset.u;BK.off.has(u)?BK.off.delete(u):BK.off.add(u);draw()});
  const c=m.querySelector('[data-clr]');if(c)c.onclick=()=>{BK.off.clear();draw()};
  const g=m.querySelector('[data-go]');if(g)g.onclick=()=>{const hi=sel.map(d=>byId[d.sid].t).sort((a,b)=>STARS.indexOf(b)-STARS.indexOf(a))[0];const doit=()=>{let gg=0;sel.forEach(d=>{gg+=relGold(byId[d.sid].t);essGive(d)});const ids=new Set(sel.map(d=>d.uid));S.dragons=S.dragons.filter(d=>!ids.has(d.uid));S.gold+=gg;BK.off.clear();save(true);closeModal();toast(`${sel.length}마리 놓아주고 골드 ${fmt(gg)} 받았어요`);go('list')};
   if(hi&&STARS.indexOf(hi)>=3)confirmBox(`<b style="color:${SC[hi]}">${SN[hi]} ${STL[hi]}</b> 드래곤이 포함되어 있어요.<br>정말 놓아주시겠습니까? 되돌릴 수 없어요.`,doit);else confirmBox(`${sel.length}마리를 놓아줄까요? 되돌릴 수 없어요.`,doit)}};
 draw();$('#game').appendChild(m)};
// 쿠폰: 빛·어둠 3성 랜덤 알 10개
COUPONS['LIGHTDARK10']={name:'빛·어둠 3성 랜덤 알 10개',give:()=>{const P=DR.filter(d=>d.t==='3성 희귀'&&(d.a==='빛'||d.a==='어둠'));for(let k=0;k<10;k++){const sp=P[Math.floor(Math.random()*P.length)];S.eggs.push(makeEgg(sp.id))}return '빛·어둠 3성 랜덤 알 10개'}};
// 도감 임무: 예전에 등록한 기록도 인정
try{const q=QUESTS.find(q=>q[0]==='도감에 1마리 등록');if(q)q[1]=s=>s.cnt.reg>=1||Object.keys(s.dex||{}).length>0}catch(e){}
// 스킬 아이콘 누르면 가운데 큰 창으로
window.skTip=function(sid,i){skPop(sid,i)};
// 던전 입구: 시련 던전 옆에 레이드 카드 (따로 떠 있던 버튼 대신)
{const _dg5=SCENES.dungeon.html;SCENES.dungeon.html=function(){let h=_dg5.apply(this,arguments);const m=h.match(/<button class="raidbtn[^"]*"[^>]*onclick="([^"]*)"[\s\S]*?<\/button>|<button class="raidbtn[^"]*" onclick="([^"]*)"[\s\S]*?<\/button>/);if(!m)return h;const oc=m[1]||m[2];const open=S.lab.lv>=30;
 h=h.replace(m[0],'').replace('grid-row:1;grid-column:2/4','grid-row:1;grid-column:2');
 const card=`<button onclick="${oc}" class="dgc sq ${open?'':'locked'}" style="grid-row:1;grid-column:3"><div class="dgart"><img class="dgbg" src="img/moon_card.webp"></div><div class="dgshade"></div><div class="dgtxt"><div class="dgtl"><b>레이드</b>${open?'':'<span class="dglock">🔒 Lv.30 개방</span>'}</div><span>아주 센 보스 흑월거신 · 매주 순위</span></div></button>`;
 return h.replace(/(grid-template-rows:1fr 1fr;gap:18px">)/,'$1'+card)}}
// 지도 안내: 위치가 어긋나는 지역 표시는 짚지 않고 말로만
GDS.map=[{t:'지역 고르기',x:'지도에서 <b>불이 켜진 지역</b>이 지금 갈 수 있는 곳이에요. 눌러서 스테이지를 골라요.<br>레벨이 오르면 다음 지역이 열려요.'},{q:'.dfb',t:'난이도',x:'처음엔 <b>이지</b>로 가요. 어려울수록 보상이 커지고, 레벨이 오르면 열려요.'}];
(function(){const st=document.createElement('style');st.textContent=`
.btn.back,.btn.gray.back,.btn.xbtn,.btn.gray.xbtn{border-image-source:none !important}
.btn.back{background:url(${UIP.x_back}) center/contain no-repeat !important}
.tab{border-image:none !important;border:0 !important;background:url(img/ui4/tab1.webp) center/100% 100% no-repeat !important;display:inline-flex;align-items:center;justify-content:center;padding:6px 20px !important;min-height:42px;font-weight:900;line-height:1}
.tab.on{background-image:url(img/ui4/tab0.webp) !important}
.dgc.big .dgshade{background:linear-gradient(0deg,#000d 0%,#000a 30%,#0004 55%,transparent 75%) !important}
.shg{position:absolute;right:16px;bottom:14px;z-index:20;display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:14px;background:#0b1230e6;border:2px solid #ffe28a66;font-family:inherit;color:#fff;cursor:pointer}
.modal .shg{position:relative;right:auto;bottom:auto}
.shg .shl{font-size:14px;font-weight:900;color:#ffe28a;white-space:nowrap}.shg .shbar{width:90px;height:8px;border-radius:4px;background:#ffffff22;overflow:hidden}.shg .shbar i{display:block;height:100%;background:linear-gradient(90deg,#ffe28a,#f59f00)}
.shg .shn{font-size:12px;color:#cfd6ff;min-width:58px}.shg .shc{display:flex;gap:3px}.shg .shc i{width:12px;height:12px;border-radius:50%;background:#ffffff22;box-shadow:inset 0 0 0 1.5px #ffe28a55}.shg .shc i.on{background:#7df5d6;box-shadow:0 0 6px #7df5d6}
.shg b{font-size:13px;color:#2a1a00;background:linear-gradient(180deg,#7df5d6,#20c997);padding:2px 8px;border-radius:8px;animation:gmPulse 1s ease-in-out infinite}
.eggn{position:absolute;right:6px;top:4px;z-index:3;font-style:normal;font-size:16px;font-weight:900;color:#fff;background:#000a;padding:0 7px;border-radius:9px;-webkit-text-stroke:0}
.etile{position:relative}
.bk4{width:1100px;max-width:96%;padding:18px 22px;display:flex;flex-direction:column;gap:10px}
.bkh{display:flex;align-items:center;gap:12px}.bkh b{font-size:26px;color:#ffe28a}.bkh span{color:#aab3d6;font-size:15px}.bkh .xbtn{margin-left:auto}
.bkr{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.bkr em{font-style:normal;font-weight:900;color:#cfd6ff;width:44px}
.bkc{display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border-radius:12px;border:2px solid #ffffff33;background:#ffffff10;color:#fff;font-family:inherit;font-size:16px;font-weight:900;cursor:pointer}
.bkc small{font-size:12px;color:#aab3d6;margin-left:2px}.bkc.on{background:color-mix(in srgb,var(--c) 70%,#000);border-color:#fff}.bkc:disabled{opacity:.3}
.bkl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;max-height:300px;overflow-y:auto;padding:4px}
.bki{position:relative;display:flex;flex-direction:column;align-items:center;padding:6px;border-radius:12px;border:2px solid var(--c);background:#0b1230;color:#fff;font-family:inherit;cursor:pointer}
.bki img{width:90px;height:70px;object-fit:contain}.bki b{font-size:15px}.bki span{font-size:12px;color:#aab3d6}
.bki .bkck{position:absolute;left:6px;top:6px;width:24px;height:24px;border-radius:6px;background:#20c997;color:#fff;font-style:normal;font-weight:900;display:flex;align-items:center;justify-content:center}
.bki.off{opacity:.4;border-color:#ffffff33}.bki.off .bkck{background:#0008;box-shadow:inset 0 0 0 2px #fff6}
.bkf{display:flex;align-items:center;gap:10px}.bkf span{flex:1;font-size:17px}.bkf b{color:#ffe28a}
`;document.head.appendChild(st)})();

// ===== 2026-11-30 밤: 선명하게(확대 대신 zoom) · 홈 화면 앱 아래 빈칸 · 시작 로딩 화면 · 쿠폰 · 골라 넣기 속성 =====
(function(){const fit4=()=>{const w=document.getElementById('wrap'),g=document.getElementById('game');if(!w||!g)return;
  const sa=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
  const vw=Math.max(document.documentElement.clientWidth,innerWidth),vh0=Math.max(document.documentElement.clientHeight,innerHeight,(window.visualViewport&&visualViewport.height)||0);
  const portRaw=vh0>vw*1.1;let FX={ext:0,top:22};try{Object.assign(FX,JSON.parse(localStorage.getItem('dmFit')||'{}'))}catch(e){}const vh=vh0+(+FX.ext||0);if(FX.ext>0){document.documentElement.style.height=vh+'px';document.body.style.height=vh+'px'}else{document.documentElement.style.height='';document.body.style.height=''}
  w.style.cssText=`position:fixed;left:0;top:0;width:${vw}px;height:${vh}px;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:calc(env(safe-area-inset-top) + ${+FX.top||0}px) 0 0 0`;
  const cs=getComputedStyle(w);const W=vw,H=vh-parseFloat(cs.paddingTop);if(W<50||H<50)return;
  const port=H>W*1.1&&(('ontouchstart' in window)||navigator.maxTouchPoints>0);const L=port?H:W,Sh=port?W:H;const gw=Math.max(1280,Math.min(1600,Math.floor(720*L/Sh)));GW=gw;const k=Math.min(L/gw,Sh/720);ROT=port;SCL=k;
  g.style.width=gw+'px';if('zoom' in g.style){g.style.zoom=k;g.style.transform=port?'rotate(90deg)':'none'}else{g.style.zoom='';g.style.transform=port?`rotate(90deg) scale(${k})`:`scale(${k})`}};
 window.fit3=fit4;fit4();addEventListener('resize',()=>{fit4();setTimeout(fit4,300)});addEventListener('orientationchange',()=>setTimeout(fit4,400));setTimeout(fit4,800);setTimeout(fit4,2000)})();
COUPONS['LDEGG10']={name:'빛·어둠 3성 랜덤 알 10개 (2탄)',give:()=>{const P=DR.filter(d=>d.t==='3성 희귀'&&(d.a==='빛'||d.a==='어둠'));for(let k=0;k<10;k++){const sp=P[Math.floor(Math.random()*P.length)];S.eggs.push(makeEgg(sp.id))}return '빛·어둠 3성 랜덤 알 10개'}};
// 골라 넣기: 속성도 고르기 (안 고르면 모든 속성)
let FATT=new Set();
{const _fs4=fillSel;window.fillSel=function(now){const o=window.fillStore;if(FATT.size)window.fillStore=()=>o().filter(e=>FATT.has(byId[e.sid].a));try{return _fs4(now)}finally{window.fillStore=o}}}
{const _fp4=fillPick;window.fillPick=function(){const o=window.fillStore;
 if(FATT.size&&!o().some(e=>FATT.has(byId[e.sid].a))){FATT.clear();toast('고른 속성의 알이 없어서 속성 고르기를 풀었어요')}
 if(FATT.size)window.fillStore=()=>o().filter(e=>FATT.has(byId[e.sid].a));try{_fp4()}finally{window.fillStore=o}
 const m=document.querySelector('#game .modal:last-child');if(!m||!m.querySelector('.fsel'))return;
 const cnt={};o().forEach(e=>{const a=byId[e.sid].a;cnt[a]=(cnt[a]||0)+1});
 const row=()=>`<div class="fattr"><em>속성</em>${ATTRS.map(a=>`<button class="bkc ${FATT.has(a)?'on':''}" ${cnt[a]?'':'disabled'} data-fa="${a}" style="--c:${AC[a]||'#888'}">${ai(a,18)}${a}<small>${cnt[a]||0}</small></button>`).join('')}<small style="color:#aab3d6">안 고르면 모든 속성</small></div>`;
 const inj=()=>{if(m.querySelector('.fattr'))return;const g=m.querySelector('.glass');const anchor=g&&g.children[1];if(!anchor)return;anchor.insertAdjacentHTML('afterend',row());m.querySelectorAll('[data-fa]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const a=b.dataset.fa;FATT.has(a)?FATT.delete(a):FATT.add(a);fillPick()})};
 inj();new MutationObserver(inj).observe(m,{childList:true,subtree:false});
 const gl=m.querySelector('.glass');if(gl)new MutationObserver(inj).observe(gl.parentNode,{childList:true})}}
(function(){const st=document.createElement('style');st.textContent=`.fattr{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;margin:0 0 12px}.fattr em{font-style:normal;font-weight:900;color:#cfd6ff;margin-right:4px}`;document.head.appendChild(st)})();
// 시작 로딩 화면 닫기 (최소 1.2초는 보여줘서 새로 켜진 걸 알 수 있게)
(function(){const done=()=>{const b=document.getElementById('boot');if(!b)return;const e=document.getElementById('bootbar'),tx=document.getElementById('boottx');if(e)e.style.width='100%';if(tx)tx.textContent='준비 완료!';const wait=Math.max(300,1200-(Date.now()-(window.BOOT0||0)));setTimeout(()=>{b.style.opacity='0';setTimeout(()=>b.remove(),550)},wait)};if(document.readyState==='complete')done();else addEventListener('load',done)})();

// 설정 · 화면 맞춤 (기기마다 직접 조절, 이 기기에만 저장)
window.fitAdj=function(){closeModal();const m=document.createElement('div');m.className='modal';m.style.zIndex=140;m.onclick=e=>{if(e.target===m)m.remove()};
 const get=()=>{let F={ext:0,top:22};try{Object.assign(F,JSON.parse(localStorage.getItem('dmFit')||'{}'))}catch(e){}return F};
 const set=F=>{localStorage.setItem('dmFit',JSON.stringify(F));fit3();draw()};
 const draw=()=>{const F=get();m.innerHTML=`<div class="glass pop" style="width:520px;padding:22px;text-align:center"><b style="font-size:24px;color:#ffe28a">📐 화면 맞춤</b><div style="color:#aab3d6;font-size:15px;margin:6px 0 16px">이 기기에만 저장돼요 · 바로 바뀌는 걸 보면서 맞춰 주세요</div>
 <div class="fxr"><span>시계 쪽 여백</span><button class="btn gray" data-k="top" data-d="-4">−</button><b>${F.top}</b><button class="btn gray" data-k="top" data-d="4">+</button></div>
 <div class="fxr"><span>반대쪽 끝까지 늘리기</span><button class="btn gray" data-k="ext" data-d="-10">−</button><b>${F.ext}</b><button class="btn gray" data-k="ext" data-d="10">+</button></div>
 <div style="color:#aab3d6;font-size:13px;margin:8px 0 14px">늘렸는데 끝이 잘리면 − 로 줄여 주세요</div>
 <div style="display:flex;gap:10px;justify-content:center"><button class="btn gray" data-reset="1">처음 값으로</button><button class="btn gold" onclick="closeModal()">다 됐어요</button></div></div>`;
 m.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const F=get();F[b.dataset.k]=Math.max(b.dataset.k==='top'?0:0,Math.min(b.dataset.k==='top'?120:300,(+F[b.dataset.k]||0)+(+b.dataset.d)));set(F)});
 m.querySelector('[data-reset]').onclick=()=>set({ext:0,top:22})};
 draw();$('#game').appendChild(m)};
{const _os6=openSettings;openSettings=function(){_os6.apply(this,arguments);const g=document.querySelector('.modal:last-child .glass');if(g)g.insertAdjacentHTML('beforeend',`<button class="btn" style="width:100%;margin-top:10px" onclick="fitAdj()">📐 화면 맞춤 (잘림·빈칸 조절)</button>`)}}
(function(){const st=document.createElement('style');st.textContent=`.fxr{display:flex;align-items:center;justify-content:center;gap:12px;margin:8px 0}.fxr span{width:200px;text-align:left;font-size:18px}.fxr b{width:60px;font-size:22px;color:#7df5d6}.fxr .btn{width:56px;font-size:24px !important;padding:4px 0 !important}`;document.head.appendChild(st)})();

{const _go7=go;go=function(){const r=_go7.apply(this,arguments);if(window.NEWVER&&!document.getElementById('newver'))document.getElementById('game').appendChild(window.NEWVER);return r}}
(function(){const st=document.createElement('style');st.textContent=`#newver{animation:nvP 1.2s ease-in-out infinite;font-size:20px !important;padding:12px 26px !important;border:3px solid #fff}@keyframes nvP{0%,100%{box-shadow:0 4px 14px #000a,0 0 0 0 #ffd43b99}50%{box-shadow:0 4px 14px #000a,0 0 0 10px #ffd43b00}}`;document.head.appendChild(st)})();

// ===== 2026-11-30 아침: 쿠폰 받은 알 창 · 부화소 보관함 등급/속성 거르기 · 버튼 잘림 · 믹스 부모 거르기 · 믹스 나가면 부모 비우기 =====
// 1) 쿠폰: 무엇을 받았는지 창 + 확인 / 부화소로 가기
window.couponUse=function(){const m=document.createElement('div');m.className='modal';m.style.zIndex=130;m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:440px;padding:22px;text-align:center"><b style="font-size:24px;color:#ffe28a">🎁 쿠폰 입력</b><input id="cpin" placeholder="쿠폰 코드" autocapitalize="characters" style="width:100%;font-size:22px;padding:10px;border-radius:12px;border:0;margin:14px 0 6px;text-align:center;font-family:inherit"><div id="cpmsg" style="color:#ff8787;min-height:22px"></div><div style="display:flex;gap:10px;justify-content:center;margin-top:6px"><button class="btn gray" onclick="this.closest('.modal').remove()">닫기</button><button class="btn gold" id="cpgo">받기</button></div></div>`;
 (document.getElementById('game')||document.body).appendChild(m);
 m.querySelector('#cpgo').onclick=()=>{const c=(m.querySelector('#cpin').value||'').trim().toUpperCase();const cp=COUPONS[c];const msg=t=>m.querySelector('#cpmsg').textContent=t;if(!cp)return msg('없는 쿠폰이에요');S.cpn=S.cpn||{};if(S.cpn[c])return msg('이미 받은 쿠폰이에요');
  const before=new Set(S.eggs.map(e=>e.eid));const r=cp.give();S.cpn[c]=Date.now();save(true);document.querySelectorAll('.modal').forEach(x=>x.remove());const got=S.eggs.filter(e=>!before.has(e.eid));cpShow(r,got)}};
function cpShow(r,got){const m=document.createElement('div');m.className='modal';m.style.zIndex=130;const sr=e=>STARS.indexOf(byId[e.sid].t);got.sort((a,b)=>sr(b)-sr(a));
 const tiles=got.map(e=>{const sp=byId[e.sid];return `<div class="cpe" style="--c:${SC[sp.t]}"><div class="cpi">${eggSvg(sp,'',.6)}</div><b>${SN[sp.t]} ${STL[sp.t]||''}</b><span>${ai(sp.a,16)}${sp.a}</span></div>`}).join('');
 m.innerHTML=`<div class="glass pop" style="width:900px;max-width:96%;padding:22px;text-align:center"><b style="font-size:26px;color:#ffe28a">🎁 쿠폰 보상을 받았어요!</b><div style="color:#cfd6ff;font-size:17px;margin:6px 0 14px">${esc(r||'')}${got.length?` · 알 ${got.length}개가 부화소 보관함에 들어갔어요`:''}</div>${got.length?`<div class="cpg">${tiles}</div>`:''}
 <div style="display:flex;gap:12px;justify-content:center;margin-top:16px"><button class="btn gray" onclick="closeModal()">확인</button>${got.length?`<button class="btn gold" onclick="closeModal();go('hatch')">🥚 부화소로 가기</button>`:''}</div></div>`;
 $('#game').appendChild(m)}
// 2) 부화소: 둥지 조금 위로, 버튼 안 잘리게, 보관함에서 등급·속성 눌러 거르기
let HF={t:new Set(),a:new Set()};
window.hfTog=function(k,v){HF[k].has(v)?HF[k].delete(v):HF[k].add(v);go('hatch',null,true)};
window.hfClr=function(){HF.t.clear();HF.a.clear();go('hatch',null,true)};
{const _hh6=SCENES.hatch.html;SCENES.hatch.html=function(){const inSlot=new Set(S.slots.filter(Boolean).map(x=>x.eid));const store=S.eggs.filter(e=>!inSlot.has(e.eid));
 const ct={},ca={};store.forEach(e=>{const sp=byId[e.sid];ct[sp.t]=(ct[sp.t]||0)+1;ca[sp.a]=(ca[sp.a]||0)+1});
 [...HF.t].forEach(t=>{if(!ct[t])HF.t.delete(t)});[...HF.a].forEach(a=>{if(!ca[a])HF.a.delete(a)});
 const all=S.eggs;const pass=e=>inSlot.has(e.eid)||((!HF.t.size||HF.t.has(byId[e.sid].t))&&(!HF.a.size||HF.a.has(byId[e.sid].a)));
 S.eggs=all.filter(pass);let h;try{h=_hh6.apply(this,arguments)}finally{S.eggs=all}
 const chips=`<div class="hfrow">${STARS.slice().reverse().filter(t=>ct[t]).map(t=>`<button class="hfc ${HF.t.has(t)?'on':''}" style="--c:${SC[t]}" onclick="hfTog('t','${t}')">${SN[t]}<small>${ct[t]}</small></button>`).join('')}<i class="hfsep"></i>${ATTRS.filter(a=>ca[a]).map(a=>`<button class="hfc ${HF.a.has(a)?'on':''}" style="--c:${AC[a]||'#888'}" onclick="hfTog('a','${a}')">${ai(a,16)}<small>${ca[a]}</small></button>`).join('')}${HF.t.size||HF.a.size?'<button class="hfc clr" onclick="hfClr()">✕ 모두 보기</button>':''}</div>`;
 return h.replace(/(<div class="tray"[^>]*>)/,'$1'+chips)}}
// 4) 믹스 부모 고르기: 등급·속성 거르기
let MPF={t:new Set(),a:new Set()};
window.mpTog=function(k,v){MPF[k].has(v)?MPF[k].delete(v):MPF[k].add(v);go('mixpick')};
window.mpClr=function(){MPF.t.clear();MPF.a.clear();go('mixpick')};
{const _mp6=SCENES.mixpick.html;SCENES.mixpick.html=function(){const all=S.dragons;const keep=new Set([MIXP.a,MIXP.b].filter(Boolean));const base=all.filter(d=>byId[d.sid].t!=='7성 태초');
 const ct={},ca={};base.forEach(d=>{const sp=byId[d.sid];ct[sp.t]=(ct[sp.t]||0)+1;ca[sp.a]=(ca[sp.a]||0)+1});
 S.dragons=all.filter(d=>keep.has(d.uid)||((!MPF.t.size||MPF.t.has(byId[d.sid].t))&&(!MPF.a.size||MPF.a.has(byId[d.sid].a))));let h;try{h=_mp6.apply(this,arguments)}finally{S.dragons=all}
 const chips=`<div class="hfrow mpf">${STARS.slice().reverse().filter(t=>ct[t]).map(t=>`<button class="hfc ${MPF.t.has(t)?'on':''}" style="--c:${SC[t]}" onclick="mpTog('t','${t}')">${SN[t]}<small>${ct[t]}</small></button>`).join('')}<i class="hfsep"></i>${ATTRS.filter(a=>ca[a]).map(a=>`<button class="hfc ${MPF.a.has(a)?'on':''}" style="--c:${AC[a]||'#888'}" onclick="mpTog('a','${a}')">${ai(a,16)}<small>${ca[a]}</small></button>`).join('')}${MPF.t.size||MPF.a.size?'<button class="hfc clr" onclick="mpClr()">✕ 모두 보기</button>':''}</div>`;
 return h+chips}}
// 5) 믹스 화면을 나가면 골라둔 부모 비우기
{const _go8=go;go=function(sc){if(sc!=='mix'&&sc!=='mixpick'&&(SCENE==='mix'||SCENE==='mixpick')){MIXP.a=null;MIXP.b=null;MIXP.pickFor=null}return _go8.apply(this,arguments)}}
(function(){const st=document.createElement('style');st.textContent=`
.pods{top:62px !important;height:300px !important}.pods>*{max-height:300px}
.tray{top:378px !important;padding-top:50px !important}
.hacts{top:378px !important;gap:8px !important}.hacts .btn{min-height:54px !important;font-size:20px !important;padding:4px 10px !important}.hacts img{width:32px !important;height:32px !important}
.hfrow{position:absolute;left:110px;right:12px;top:10px;display:flex;gap:6px;align-items:center;overflow-x:auto;white-space:nowrap;scrollbar-width:none;z-index:3}
.hfrow::-webkit-scrollbar{display:none}
.hfrow.mpf{left:300px;right:16px;top:12px;z-index:30}
.hfc{flex:none;display:inline-flex;align-items:center;gap:3px;height:32px;padding:0 10px;border-radius:10px;border:2px solid #ffffff30;background:#0b1230d8;color:#fff;font-family:inherit;font-size:15px;font-weight:900;cursor:pointer}
.hfc small{font-size:11px;color:#aab3d6}.hfc.on{background:color-mix(in srgb,var(--c) 70%,#000);border-color:#fff}.hfc.on small{color:#fff}
.hfc.clr{background:#5c1f1f;border-color:#ff878799}.hfsep{flex:none;width:2px;height:22px;background:#ffffff30;margin:0 2px}
.cpg{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-height:330px;overflow-y:auto}
.cpe{width:130px;padding:8px 4px;border-radius:14px;background:#0b1230;border:2px solid var(--c);display:flex;flex-direction:column;align-items:center;gap:2px}
.cpe .cpi{width:80px;height:90px;display:flex;align-items:center;justify-content:center}.cpe .cpi svg,.cpe .cpi img{max-width:80px;max-height:90px}
.cpe b{font-size:15px;color:#fff}.cpe span{font-size:13px;color:#cfd6ff;display:flex;align-items:center;gap:3px}
`;document.head.appendChild(st)})();

// ===== 6탄 그림 (190~198): 금속 등급 글자 · 금속 별 · 등급 이름판 · 속성 문장 · 창 · 버튼 · 탭 · 닫기/뒤로 · 말풍선 · 아이템틀 · 알 껍질 =====
(function(){const P='img/ui6/';
 try{for(let i=0;i<7;i++)UIP['ifr'+i]=P+'ifr'+i+'.webp';UIP.x_back=P+'back.webp';UIP.x_close=P+'close.webp'}catch(e){}
 const AF={'불':'fire','물':'water','풀':'grass','바람':'wind','바위':'rock','전기':'elec','빛':'light','어둠':'dark'};
 ai=(a,s=24)=>AF[a]?`<img class="aem" src="${P}at_${AF[a]}.webp" style="width:${s}px;height:${s}px;object-fit:contain;vertical-align:middle">`:'';
 const LF={F:'F',E:'E',D:'D',C:'C','C+':'C',B:'B','B+':'B',A:'A','A+':'A',S:'S','S+':'Sp',SS:'SS','SS+':'SSp',SSS:'SSS',EX:'EX'};
 window.gLetter=(g,s)=>`<span class="glt" style="--s:${s}px"><img src="${P}L_${LF[g]||'F'}.webp" alt="${g}"></span>`;
 const _g6=gr;gr=function(g,s){if(!LF[g])return _g6(g,s);return gLetter(g,Math.round((s||28)*1.15))};
 window.grw=function(g,sz=28){g=g||'F';return `<span class="glt gw" style="--s:${Math.round(sz*1.15)}px"><img src="${P}L_${LF[g]||'F'}.webp" alt="${g}"><i>▲</i></span>`};
 window.starRow=(t,s=18)=>{const n=SNUM(t),plus=t.includes('+'),i7=t.startsWith('7');const src=k=>i7?P+'star5.webp':(STARS.indexOf(t)>=7?P+'star3.webp':(plus&&k===n-1?P+'star1.webp':P+'star0.webp'));return Array.from({length:n},(_,k)=>`<img src="${src(k)}" style="width:${s}px;height:${s}px">`).join('')};
 cardStar=function(sp){const i=Math.max(0,STARS.indexOf(sp.t));return `<div class="fstar fst6">${ai(sp.a,26)}<span class="fsp" style="background-image:url(${P}plate${i}.webp)"><span class="fss">${starRow(sp.t,16)}</span><span class="fsl">${STL[sp.t]||''}</span></span></div>`};
 const st=document.createElement('style');st.textContent=`
.glt{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;height:var(--s);min-width:calc(var(--s)*.9);vertical-align:middle}
.glt img{height:100%;width:auto;max-width:calc(var(--s)*2.2);object-fit:contain;filter:drop-shadow(0 2px 3px #000c)}
.glt.gw i{position:absolute;right:-4px;top:-4px;font-style:normal;font-size:calc(var(--s)*.32);color:#7df5d6;text-shadow:0 0 4px #000,0 0 6px #7df5d6}
.fst6{left:4px;top:4px;gap:4px;padding:0;background:none;box-shadow:none;z-index:3;display:flex;align-items:center}
.fst6 .fsp{display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 14px 0 26px;background:center/100% 100% no-repeat;filter:drop-shadow(0 2px 3px #000a)}
.fst6 .fss{display:inline-flex;gap:0}.fst6 .fsl{font-size:16px;font-weight:900;color:#fff;-webkit-text-stroke:.8px #000;paint-order:stroke fill;white-space:nowrap}
.btn{border-image-source:url(${P}b_navy.webp) !important;border-image-slice:60 80 60 80 fill !important}
.btn.gold{border-image-source:url(${P}b_gold.webp) !important;color:#2a1a00 !important;-webkit-text-stroke:0 !important;text-shadow:0 1px 0 #fff6 !important}
.btn.green{border-image-source:url(${P}b_teal.webp) !important}.btn.red{border-image-source:url(${P}b_red.webp) !important}
.btn.gray{border-image-source:url(${P}b_taboff.webp) !important;border-image-slice:44 80 44 80 fill !important}
.btn.back,.btn.gray.back,.btn.xbtn,.btn.gray.xbtn{border-image-source:none !important;border-image:none !important}
.btn.back{background:url(${P}back.webp) center/contain no-repeat !important}.btn.xbtn{background:url(${P}close.webp) center/contain no-repeat !important}
.tab{background-image:url(${P}b_taboff.webp) !important}.tab.on{background-image:url(${P}b_tabon.webp) !important;color:#2a1a00 !important;-webkit-text-stroke:0 !important;text-shadow:none !important}
.modal .glass.pop{border-image-source:url(${P}win.webp) !important;border-image-slice:40 fill !important;border-image-width:22px !important;border-image-outset:6px !important}
.gdtx{border-image:url(${P}bubble.webp) 40 50 60 50 fill / 20px 26px 30px 26px !important}
.shg .shl::before{content:'';display:inline-block;width:26px;height:24px;margin-right:4px;vertical-align:middle;background:url(${P}shell.webp) center/contain no-repeat}
`;document.head.appendChild(st)})();
// 알 껍질 아이콘 글자 대신 그림으로
{const _sg=window.shUse;}
// ===== 글씨 전체 키우기: 22px보다 작은 글씨를 1.15배(최소 14px) =====
(function(){const RATE=1.15,MIN=14,MAX=22;let tm=0;
 const run=()=>{tm=0;const g=document.getElementById('game');if(!g)return;const L=g.querySelectorAll('*:not([data-fb])');const todo=[];
  for(const e of L){e.dataset.fb=1;if(e.tagName==='svg'||e.closest('svg'))continue;let t=false;for(const n of e.childNodes){if(n.nodeType===3&&n.textContent.trim()){t=true;break}}if(!t)continue;const fs=parseFloat(getComputedStyle(e).fontSize);if(fs&&fs<MAX)todo.push([e,fs])}
  for(const [e,fs] of todo)e.style.fontSize=Math.round(Math.max(MIN,fs*RATE)*10)/10+'px'};
 const kick=()=>{if(typeof SCENE!=='undefined'&&SCENE==='battle'){if(!tm)tm=setTimeout(run,60)}else run()};
 const start=()=>{const g=document.getElementById('game');if(!g){setTimeout(start,300);return}new MutationObserver(kick).observe(g,{childList:true,subtree:true});kick()};start()})();
try{GDS.list=GDS.list.map(s=>s.q==='.fcard .fst4'?{...s,q:'.fcard .fst6'}:s.q==='.fcard .gm'?{...s,q:'.fcard .glt:not(.gw)',x:'금속 글자가 <b>자질</b>이에요. 태어날 때 정해지는 타고난 재능이고, F부터 SSS까지 있어요.'}:s.q==='.fcard .grw4'?{...s,q:'.fcard .glt.gw',x:'작은 ▲가 붙은 글자는 <b>성장 등급</b>이에요. 레벨업 할 때 능력치가 얼마나 잘 크는지 보여줘요.'}:s)}catch(e){}
(function(){const st=document.createElement('style');st.textContent=`.fcard .glt.gw,.dcard .glt.gw{--s:30px !important}.fcard .glt:not(.gw),.dcard .glt:not(.gw){--s:26px !important}`;document.head.appendChild(st)})();

// ======================= 2026-11-30 대개편 1: 능력치 규칙 · 성장률 · 드래곤 상세 =======================
// 성장률: B급(종 표준) 성장치를 100%로
const AURA_ORDER=['강인한','예리한','굳건한','영리한','의연한','날렵한','매서운','영악한','저돌적인','기민한','용맹한','치밀한','끈질긴','차분한','빈틈없는','침착한','온화한','우직한','폭력적인','소심한','담대한','거침없는','초연한'];
const auraN=p=>{const i=AURA_ORDER.indexOf(p);return i<0?null:`img/aura/n${i}.webp`},auraD=p=>{const i=AURA_ORDER.indexOf(p);return i<0?null:`img/aura/d${i}.webp`};
window.gInfo=function(d){const sp=byId[d.sid];ensureAcc(d);const lv=d.lv||1;const exp=growth(d);const m=lv>1?d.acc.map(a=>a/(lv-1)):exp.slice();const base=baseStats(d);
 const thr=topThr(sp);const sval=ST.map((_,i)=>stdAt(sp,i,lv)*thr);const pct=m.map((v,i)=>v/sp.g[i]*100);
 const pbx=persBonus(d.pers);const noP=ST.map((s,i)=>exp[i]-sp.g[i]*(pbx[s]||0)/100*(1+.02*(d.aw||0)));const req=m.map((v,i)=>d.r[i]*(1+(v/noP[i]-1)/2));const born=ST.map((_,i)=>statGrade(d.r[i]));const now=req.map(v=>statGrade(v));
 const s5=a=>a.slice(1).reduce((p,q)=>p+q,0);
 return {sp,lv,exp,m,base,sval,pct,born,now,hpPct:pct[0],fivePct:s5(m)/s5(sp.g)*100,hpNow:now[0],fiveNow:statGrade(s5(req)/5),req,noP,fiveBase:s5(base),fiveS:s5(sval),expFive:s5(exp),mFive:s5(m)}};
// 레벨업: 정수로 오르기 (소수점만큼 확률 · 한 칸 위/아래 각 4% · 운은 기대치의 ±7% 안에서 멈춤)
{const _lu9=levelUp;levelUp=function(d){if(!d||!d.uid)return _lu9.apply(this,arguments);ensureAcc(d);const a0=d.acc.slice(),lv0=d.lv;const r=_lu9.apply(this,arguments);if(d.lv!==lv0+1)return r;
 const e=growth(d);d.acc=a0.map((a,i)=>{const g=e[i],fl=Math.floor(g),f=g-fl;let A=fl>=1?.04:0,Bp=.04,C=f+A-2*Bp;if(C<0){Bp=Math.max(0,(f+A)/2);C=f+A-2*Bp}let L=1-A-Bp-C;if(L<0){C+=L;L=0}
  const luck=lv0>1?a/(g*(lv0-1)):1;let v;const x=Math.random();
  if(luck>=1.07)v=fl;else if(luck<=0.93)v=Math.ceil(g);else v=x<A?fl-1:x<A+L?fl:x<A+L+C?fl+1:fl+2;return a+Math.max(0,v)});d.accLv=d.lv;return r}}
// --- 드래곤 상세 ---
let DEGG=false;
window.persPop=function(uid){const d=byUid(uid);if(!d||!d.pers)return;const sp=byId[d.sid],pb=persBonus(d.pers),P=PERS.find(q=>q[0]===d.pers);const sG=i=>sp.g[i]*GM.S*(1+(topThr(sp)-1)/2),bG=i=>sp.g[i]*GM[d.g]*(1+(d.r[i]-1)/2);
 const rows=ST.map((s,i)=>{if(!pb[s])return '';const add=sp.g[i]*pb[s]/100;return `<tr><td style="color:${STC[s]}">${s}</td><td>${sG(i).toFixed(2)}</td><td>${bG(i).toFixed(2)}</td><td style="color:${STC[s]}">+${add.toFixed(2)} <small>(+${pb[s]}%)</small></td><td><b>${(bG(i)+add).toFixed(2)}</b></td></tr>`}).join('');
 const m=document.createElement('div');m.className='modal';m.onclick=()=>m.remove();
 m.innerHTML=`<div class="glass pop pp4"><button class="btn xbtn" onclick="closeModal()"></button><div class="pph" style="--aura:url(${auraN(d.pers)})"><b>${d.pers}</b><span>${P?P[1]:''} 성격</span></div><div class="ppx">${ST.filter(s=>pb[s]).join('·')}이(가) 레벨마다 더 잘 커요</div>
 <table class="pt4"><tr><th></th><th>S급 성장치</th><th>내 기본 성장치<small>자질로 정해진 값</small></th><th>성격 보너스</th><th>최종 성장치</th></tr>${rows}</table></div>`;$('#game').appendChild(m)};
function statPanel(d){const I=gInfo(d),sp=I.sp,pb=persBonus(d.pers);const big=v=>Math.round(v);const df=(v,s)=>{const x=Math.round(v-s);return `<i class="${x>=0?'up':'dn'}">(${x>=0?'+':''}${x})</i>`};
 const bar=(p,c)=>{const w=Math.max(4,Math.min(100,(p-60)/(130-60)*100));const mark=(100-60)/(130-60)*100;return `<span class="sb4"><i style="width:${w}%;background:${c}${p>100?`;box-shadow:0 0 10px ${c}`:''}"></i><em style="left:${mark}%"></em></span>`};
 const rows=ST.map((s,i)=>{const up=G.indexOf(I.now[i])>G.indexOf(I.born[i]),dn=G.indexOf(I.now[i])<G.indexOf(I.born[i]);return `<div class="sr4"><b style="color:${STC[s]}">${s}</b><span class="v">${big(I.base[i])} ${df(I.base[i],I.sval[i])}</span>${bar(I.pct[i],STC[s])}<span class="p ${I.pct[i]>=100?'hi':''}" style="${I.pct[i]>=100?`color:${STC[s]}`:''}">${Math.round(I.pct[i])}%</span><span class="pb">${pb[s]?`<i style="color:${STC[s]}">성격 +${pb[s]}%</i>`:''}</span><span class="g">${gLetter(I.now[i],30)}${up?'<i class="up">▲</i>':dn?'<i class="dn">▼</i>':''}</span></div>`}).join('');
 const tot=`<div class="sr4 tot"><b>종합</b><span class="v">${big(I.base[0])} ${df(I.base[0],I.sval[0])} / ${big(I.fiveBase)} ${df(I.fiveBase,I.fiveS)}</span>${bar(I.fivePct,'linear-gradient(90deg,#f59f00,#ffe066)')}<span class="p hi" style="color:#ffe066">${Math.round(I.fivePct)}%</span><span class="pb"><i>체력 ${Math.round(I.hpPct)}%</i></span><span class="g">${gLetter(I.hpNow,34)}<em>/</em>${gLetter(I.fiveNow,40)}</span></div>`;
 return `<div class="sp4"><div class="sh4"><span></span><span>능력치 <small>(S급과 차이)</small></span><span>성장률 <small>B급 = 100%</small></span><span></span><span>지금 등급</span></div>${rows}${tot}
 <div class="sf4">레벨마다 · 체력 <b>${I.m[0].toFixed(1)}</b> · 다섯 합 <b>${I.mFive.toFixed(1)}</b> <small>(기준 ${I.expFive.toFixed(1)})</small> 씩 크는 중</div></div>`}
function gradeTable(d){const I=gInfo(d),sp=I.sp;const Gs=G.filter(g=>GM[g]!==undefined).slice().reverse();const ratio5=I.mFive/(sp.g.slice(1).reduce((a,b)=>a+b,0)),eratio=I.expFive/(sp.g.slice(1).reduce((a,b)=>a+b,0));
 const row=(lab,vals,cls)=>`<tr class="${cls||''}"><td>${lab}</td>${vals.map((v,i)=>`<td>${v}</td>`).join('')}</tr>`;let out=[],putN=false,putE=false;
 const nowRow=row('▶ 지금 내 성장치',I.m.map((v,i)=>{const e=I.exp[i];return `${v.toFixed(2)}${v>e*1.005?'<i class="up">▲</i>':v<e*.995?'<i class="dn">▼</i>':''}`}),'me now');
 const expRow=row('▷ 타고난 성장치',I.exp.map(v=>v.toFixed(2)),'me');
 const thr=g=>{const k=G.indexOf(g);return PER_BAND[k]?PER_BAND[k][0]:1.3};const gv=(g,i)=>sp.g[i]*GM[d.g]*(1+(thr(g)-1)/2)+(I.exp[i]-I.noP[i]);const r5=I.req.slice(1).reduce((a,b)=>a+b,0)/5,e5=d.r.slice(1).reduce((a,b)=>a+b,0)/5;
 for(const g of G.slice().reverse()){if(!putN&&r5>=thr(g)){out.push(nowRow);putN=true}if(!putE&&e5>=thr(g)){out.push(expRow);putE=true}out.push(row(gLetter(g,26),ST.map((_,i)=>gv(g,i).toFixed(2))))}
 if(!putN)out.push(nowRow);if(!putE)out.push(expRow);
 return `<div class="gt4"><div class="gtx">이 드래곤이 자질 등급별로 레벨마다 크는 양이에요 · 내 드래곤이 어디쯤인지 끼워 보여줘요</div><table><tr><th>등급</th>${ST.map(s=>`<th style="color:${STC[s]}">${s}</th>`).join('')}</tr>${out.join('')}</table></div>`}
window.statBig=function(uid){const d=byUid(uid);if(!d)return;const I=gInfo(d),sp=I.sp,pb=persBonus(d.pers);const bG=i=>sp.g[i]*GM[d.g]*(1+(d.r[i]-1)/2);const sG=i=>sp.g[i]*GM.S*(1+(topThr(sp)-1)/2);
 const ups=ST.filter((s,i)=>G.indexOf(I.now[i])>G.indexOf(I.born[i]));const low=ST.map((s,i)=>[s,I.base[i]-I.sval[i]]).sort((a,b)=>a[1]-b[1])[0];
 const sum=`${d.pers&&ST.some(s=>pb[s])?`${d.pers} 성격으로 ${ST.filter(s=>pb[s]).join('·')} 성장 +` :''}${ups.length?` · ${ups.join('·')}이(가) 자질보다 올랐어요 ▲`:''} · 종합 성장률 <b>${Math.round(I.fivePct)}%</b> · ${low[0]}이(가) S급보다 제일 모자라요 (${Math.round(low[1])})`;
 const rows=ST.map((s,i)=>{const up=G.indexOf(I.now[i])>G.indexOf(I.born[i]),dn=G.indexOf(I.now[i])<G.indexOf(I.born[i]);return `<tr><td style="color:${STC[s]}">${s}</td><td>${Math.round(I.base[i])} <i class="${I.base[i]>=I.sval[i]?'up':'dn'}">(${Math.round(I.base[i]-I.sval[i])>=0?'+':''}${Math.round(I.base[i]-I.sval[i])})</i></td><td>${bG(i).toFixed(2)}</td><td style="color:${STC[s]}">${pb[s]?'+'+pb[s]+'%':''}</td><td>${I.m[i].toFixed(2)} <small>/ ${sG(i).toFixed(2)}</small></td><td style="${I.pct[i]>=100?`color:${STC[s]}`:''}"><b>${Math.round(I.pct[i])}%</b></td><td>${gLetter(I.born[i],26)}<span class="ar">→</span>${gLetter(I.now[i],30)}${up?'<i class="up">▲</i>':dn?'<i class="dn">▼</i>':''}</td></tr>`}).join('');
 const m=document.createElement('div');m.className='modal sbm';m.onclick=()=>m.remove();
 m.innerHTML=`<div class="sbw"><button class="btn xbtn" onclick="closeModal()"></button><div class="sbt"><img src="${imgT(sp.id)}"><b>${esc(sp.n)}</b><span>Lv.${d.lv}</span></div><div class="sbs">${sum.replace(/^ · /,'')}</div>
 <table class="sbtb"><tr><th></th><th>능력치<small>(S급과 차이)</small></th><th>타고난 성장<small>자질로 정해진 값</small></th><th>성격</th><th>실제 성장 / S급<small>레벨업으로 실제 오른 평균</small></th><th>성장률<small>B급 = 100%</small></th><th>자질 → 지금</th></tr>${rows}</table>
 <div class="sbg"><span>종합 자질</span>${gLetter(d.comp||'F',54)}<span class="ar">→</span><span>지금 성장 등급</span>${gLetter(I.hpNow,46)}<em>/</em>${gLetter(I.fiveNow,58)}<b>${Math.round(I.fivePct)}%</b></div></div>`;$('#game').appendChild(m)};
window.moreMenu=function(uid){const d=byUid(uid);if(!d)return;const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop mm4"><b>더보기</b><button class="btn" onclick="closeModal();MIXP.a='${uid}';go('mix')">믹스 첫 부모로</button><button class="btn" onclick="closeModal();toggleTrip('${uid}')">견학 ${S.trip===uid?'끄기':'보내기'}</button><button class="btn" onclick="closeModal();registerDex('${uid}')">도감 기록 바꾸기</button><button class="btn red" onclick="closeModal();release('${uid}')">놓아주기</button><button class="btn gray" onclick="closeModal()">닫기</button></div>`;$('#game').appendChild(m)};
window.setMain=function(uid){S.main=uid;save();toast('대표 파트너로 정했어요');go('detail',uid,true)};
{const _dt9=SCENES.detail.html;SCENES.detail.html=function(uid){let h=_dt9.apply(this,arguments);const d=byUid(uid);if(!d)return h;const sp=byId[d.sid];
 if(!S.dex[d.sid]){S.dex[d.sid]={uid,lv:d.lv,g:d.g,comp:d.comp,pers:d.pers,pw:Math.round(power(stats(d))),r:d.r,t:Date.now()};S.cnt.reg=(S.cnt.reg||0)+1}
 const T=document.createElement('template');T.innerHTML=h;const R=T.content;const I=gInfo(d);
 R.querySelectorAll('.tab').forEach(b=>{if(b.textContent.trim()==='성장표')b.textContent='등급표'});
 const sc=R.querySelector('.glass .scroll');
 if(sc&&DTAB==='stat')sc.innerHTML=statPanel(d);
 if(sc&&DTAB==='grow')sc.innerHTML=gradeTable(d);
 // 위 등급 머리: 종합 자질 / 지금 성장 등급 / 성장률
 const dhb=R.querySelectorAll('.dhb');if(dhb.length){const p=dhb[0].parentNode;const pw=p.querySelector('b');const pwv=pw?pw.textContent:'';p.innerHTML=`<div class="hd4"><span><small>종합 자질</small>${gLetter(d.comp||'F',40)}</span><span><small>지금 성장 등급</small>${gLetter(I.hpNow,32)}<em>/</em>${gLetter(I.fiveNow,40)}</span><span><small>성장률</small><b class="pc">${Math.round(I.fivePct)}%</b></span><span><small>전투력</small><b class="pw">${pwv}</b></span></div>`}
 // 왼쪽 카드: 큰 '성장 등급' 네모 → 성장률
 R.querySelectorAll('div.out').forEach(x=>{if(x.textContent.trim()==='성장 등급'){const box=x.parentNode;box.innerHTML=`<div class="gb4"><b>${Math.round(I.fivePct)}%</b><span>성장률</span></div>`;box.removeAttribute('style');box.className='gbw4'}});
 // 성격 이름표 → 오라
 const dp=R.querySelector('.dpers');if(dp&&d.pers){const n=document.createElement('button');n.className='dpers4';n.setAttribute('onclick',`event.stopPropagation();persPop('${uid}')`);n.style.setProperty('--aura',`url(${auraN(d.pers)})`);const P=PERS.find(q=>q[0]===d.pers);n.innerHTML=`<i class="sh"></i><small>성격</small><b>${d.pers}</b><em>${P?P[1]:''} ›</em>`;dp.replaceWith(n)}
 // 드래곤 그림: 성격 오라 + 알 보기 + 잠금/대표
 const im=R.querySelector('img.breath');if(im){const box=im.parentNode;box.classList.add('dimg4');if(DEGG){im.outerHTML=`<div class="degg4">${eggSvg(sp,'',1.25)}</div>`}else if(d.pers&&auraD(d.pers)){box.insertAdjacentHTML('afterbegin',`<img class="daura4" src="${auraD(d.pers)}">`)}
  box.insertAdjacentHTML('beforeend',`<button class="egb4" onclick="event.stopPropagation();DEGG=!DEGG;go('detail','${uid}',true)">${DEGG?'🐉 드래곤':'🥚 알 보기'}</button><button class="lkb4 ${d.lock?'on':''}" onclick="event.stopPropagation();toggleLock('${uid}')">${d.lock?'🔒':'🔓'}</button>`)}
 const nm=R.querySelector('b.out');if(nm&&nm.parentNode)nm.insertAdjacentHTML('afterend',`<button class="stb4 ${S.main===uid?'on':''}" onclick="event.stopPropagation();setMain('${uid}')" title="대표 파트너">${S.main===uid?'★':'☆'}</button>`);
 // 아래 버튼 정리
 const rb=[...R.querySelectorAll('button')].find(b=>(b.getAttribute('onclick')||'').startsWith('registerDex('));if(rb){const row=rb.parentNode;const aw=[...row.querySelectorAll('button')].find(b=>(b.getAttribute('onclick')||'').startsWith('awakenOpen('));row.className='bb4';row.removeAttribute('style');
  row.innerHTML=`<button class="btn gold" onclick="statBig('${uid}')">📊 능력치 상세 보기</button>${aw?aw.outerHTML:''}<button class="btn" onclick="moreMenu('${uid}')">⋯ 더보기</button>`}
 return T.innerHTML}}
(function(){const st=document.createElement('style');st.textContent=`
.sp4{display:flex;flex-direction:column;gap:4px;padding:2px 4px}
.sh4,.sr4{display:grid;grid-template-columns:62px 150px 1fr 62px 96px 92px;align-items:center;gap:8px;white-space:nowrap}
.sh4{font-size:14px;color:#aab3d6;padding:0 4px}.sh4 small{font-size:11px;color:#7f8ab3}
.sr4{background:#ffffff08;border-radius:10px;padding:3px 6px;min-height:40px}.sr4>b{font-size:19px;text-align:center}
.sr4 .v{font-size:19px;font-weight:900;text-align:center}.sr4 .v i{font-style:normal;font-size:14px}
i.up{color:#69db7c;font-style:normal}i.dn{color:#ff8787;font-style:normal}
.sb4{position:relative;height:14px;border-radius:7px;background:#ffffff14;box-shadow:inset 0 0 0 1px #ffffff22;overflow:visible}
.sb4 i{position:absolute;left:0;top:0;bottom:0;border-radius:7px}.sb4 em{position:absolute;top:-4px;bottom:-4px;width:2px;background:#fff;box-shadow:0 0 4px #fff;border-radius:1px}
.sr4 .p{font-size:20px;font-weight:900;text-align:center;color:#cfd6ff}.sr4 .p.hi{text-shadow:0 0 8px currentColor}
.sr4 .pb{font-size:13px;text-align:center}.sr4 .pb i{font-style:normal;font-weight:900}
.sr4 .g{display:flex;align-items:center;justify-content:center;gap:2px}.sr4 .g i{font-size:16px}.sr4 .g em{font-style:normal;color:#aab3d6;font-size:22px;margin:0 2px}
.sr4.tot{background:linear-gradient(90deg,#3b2a0a,#1b1530);box-shadow:inset 0 0 0 2px #ffd43b66;min-height:50px;margin-top:2px}.sr4.tot>b{color:#ffe066}.sr4.tot .v{font-size:17px}
.sf4{text-align:center;font-size:16px;color:#cfd6ff;margin-top:4px;white-space:nowrap}.sf4 b{color:#ffe066;font-size:18px}
.gt4{padding:2px 4px}.gtx{text-align:center;color:#aab3d6;font-size:14px;margin-bottom:4px}
.gt4 table{width:100%;border-collapse:collapse;text-align:center;font-size:16px}.gt4 th{font-size:15px;padding:3px}.gt4 td{padding:2px 4px;border-bottom:1px solid #ffffff10}
.gt4 tr.me td{background:#1f3a5a;font-weight:900;color:#fff}.gt4 tr.me.now td{background:#2b5a2b}.gt4 tr.me td:first-child{white-space:nowrap;font-size:14px}
.hd4{display:flex;align-items:flex-end;justify-content:space-around;gap:10px;width:100%}
.hd4>span{display:flex;align-items:center;gap:4px;flex-direction:row}.hd4 small{font-size:13px;color:#aab3d6;writing-mode:horizontal-tb;margin-right:4px}.hd4 em{font-style:normal;color:#aab3d6;font-size:22px}
.hd4 .pc{font-size:30px;color:#ffe066;text-shadow:0 0 10px #f59f00}.hd4 .pw{font-size:28px;color:#ffe066}
.gbw4{position:absolute;right:14px;top:10px;z-index:4}.gb4{display:flex;flex-direction:column;align-items:center;padding:6px 12px;border-radius:14px;background:#0b1230d8;box-shadow:inset 0 0 0 2px #ffd43b88}
.gb4 b{font-size:32px;color:#ffe066;line-height:1;text-shadow:0 0 10px #f59f00}.gb4 span{font-size:13px;color:#cfd6ff}
.dpers4{position:relative;display:inline-flex;align-items:center;gap:8px;padding:8px 26px;border:0;cursor:pointer;font-family:inherit;color:#fff;background:var(--aura) center/100% 100% no-repeat;filter:drop-shadow(0 2px 4px #000a)}
.dpers4 small{font-size:13px;color:#e9ecff}.dpers4 b{font-size:24px;-webkit-text-stroke:1px #000;paint-order:stroke fill}.dpers4 em{font-style:normal;font-size:13px;color:#fff;background:#0007;padding:1px 8px;border-radius:8px}
.dpers4 .sh{position:absolute;inset:0;pointer-events:none;-webkit-mask:var(--aura) center/100% 100% no-repeat;mask:var(--aura) center/100% 100% no-repeat;background:linear-gradient(110deg,transparent 30%,#ffffffcc 50%,transparent 70%) -200% 0/200% 100% no-repeat;animation:pshine 2.6s ease-in-out infinite}
@keyframes pshine{0%{background-position:-200% 0}60%,100%{background-position:200% 0}}
.dimg4{position:relative}.daura4{position:absolute;left:50%;bottom:-6%;width:92%;transform:translateX(-50%);z-index:0;pointer-events:none;opacity:.95}.dimg4 img.breath{position:relative;z-index:1}
.degg4{display:flex;align-items:center;justify-content:center;height:100%}
.egb4,.lkb4{position:absolute;z-index:5;border:0;font-family:inherit;font-weight:900;cursor:pointer;color:#fff;background:#0b1230e0;box-shadow:inset 0 0 0 2px #ffffff44;border-radius:12px}
.egb4{left:6px;bottom:6px;font-size:15px;padding:6px 10px}.lkb4{right:6px;bottom:6px;font-size:20px;padding:4px 8px}.lkb4.on{box-shadow:inset 0 0 0 2px #ffd43b}
.stb4{border:0;background:none;font-size:26px;color:#aab3d6;cursor:pointer;padding:0 4px;line-height:1}.stb4.on{color:#ffd43b;text-shadow:0 0 8px #f59f00}
.bb4{display:flex;gap:10px;justify-content:center;padding:6px 0 0}.bb4 .btn{flex:1;min-height:52px;font-size:19px !important;white-space:nowrap}
.mm4{width:420px;padding:18px;display:flex;flex-direction:column;gap:10px;text-align:center}.mm4>b{font-size:22px;color:#ffe066}.mm4 .btn{min-height:50px;font-size:19px !important}
.pp4{width:760px;max-width:95%;padding:20px 24px;text-align:center;position:relative}.pp4 .xbtn{position:absolute;right:10px;top:10px;width:44px;height:44px}
.pph{display:inline-flex;align-items:center;gap:10px;padding:10px 44px;background:var(--aura) center/100% 100% no-repeat}.pph b{font-size:30px;-webkit-text-stroke:1px #000;paint-order:stroke fill}.pph span{font-size:15px;color:#fff;background:#0007;padding:2px 10px;border-radius:8px}
.ppx{font-size:18px;color:#cfd6ff;margin:8px 0 12px}
.pt4{width:100%;border-collapse:collapse;font-size:19px;text-align:center}.pt4 th{font-size:15px;color:#aab3d6;padding:4px}.pt4 th small{display:block;font-size:11px}.pt4 td{padding:7px 4px;border-top:1px solid #ffffff14}.pt4 td b{font-size:22px;color:#ffe066}
.sbm{background:rgba(3,4,12,.94) !important}.sbw{position:absolute;inset:16px 24px;display:flex;flex-direction:column;gap:10px;padding:16px 24px;border-radius:20px;background:#0e1736;box-shadow:inset 0 0 0 2px #ffd43b66,0 10px 30px #000}
.sbw .xbtn{position:absolute;right:12px;top:12px;width:48px;height:48px}
.sbt{display:flex;align-items:center;justify-content:center;gap:12px}.sbt img{width:56px;height:56px;object-fit:contain}.sbt b{font-size:26px}.sbt span{font-size:18px;color:#cfd6ff}
.sbs{text-align:center;font-size:18px;color:#e9ecff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sbs b{color:#ffe066}
.sbtb{width:100%;border-collapse:collapse;text-align:center;font-size:21px}.sbtb th{font-size:15px;color:#aab3d6;padding:4px;white-space:nowrap}.sbtb th small{display:block;font-size:11px;color:#7f8ab3}
.sbtb td{padding:6px;border-top:1px solid #ffffff14;white-space:nowrap}.sbtb td i{font-style:normal;font-size:16px}.sbtb td small{font-size:15px;color:#aab3d6}.sbtb .ar{color:#aab3d6;margin:0 4px}
.sbg{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:auto}.sbg span{font-size:16px;color:#aab3d6}.sbg em{font-style:normal;font-size:30px;color:#aab3d6}.sbg b{font-size:40px;color:#ffe066;text-shadow:0 0 12px #f59f00;margin-left:12px}.sbg .ar{font-size:26px}
`;document.head.appendChild(st)})();

// ======================= 대개편 2: 레벨업 창 · 먹이기 =======================
window.lvShow=function(){if(document.querySelector('#game .modal')){clearTimeout(LVT);LVT=setTimeout(lvShow,700);return}const ids=Object.keys(LVQ);const q=LVQ;LVQ={};if(!ids.length)return;document.querySelectorAll('.lvov').forEach(x=>x.remove());
 const cards=ids.slice(-3).map(uid=>{const d=byUid(uid);if(!d)return '';const pre=q[uid],sp=byId[d.sid],b=baseStats(d),n=d.lv-pre.lv;if(n<=0)return '';const e=growth(d).map(v=>v*n);
  const gain=b.map((v,i)=>Math.round(v)-Math.round(pre.b[i]));const g5=gain.slice(1).reduce((a,c)=>a+c,0),e5=e.slice(1).reduce((a,c)=>a+c,0);const diff=Math.round(g5-e5);
  const lines=ST.map((s,i)=>{const hi=gain[i]>e[i]+.5;return `<div class="lvl ${hi?'hi':''}" style="--c:${STC[s]}"><b>${s}</b><span>${Math.round(pre.b[i])} → ${Math.round(b[i])}</span><em>+${gain[i]}</em></div>`}).join('');
  return `<div class="lvc" style="--t:${SC[sp.t]}"><div class="lvh"><img src="${imgT(sp.id)}"><div><div class="lvs">${starRow(sp.t,16)}<span>${STL[sp.t]||''}</span></div><b>${esc(sp.n)}</b><span class="lvn">Lv.${pre.lv} → <i>${d.lv}</i></span></div></div>${lines}
  <div class="lvf">체력 <b>+${gain[0]}</b> · 다섯 합 <b>+${g5}</b> <small>(기준 +${Math.round(e5)})</small></div><div class="lvm ${diff>0?'up':diff<0?'dn':''}">${diff>0?`기준보다 +${diff} 더 컸어요!`:diff<0?`기준보다 ${diff}`:'기준만큼 컸어요'}</div></div>`}).join('');
 if(!cards)return;const ov=document.createElement('div');ov.className='lvov';ov.innerHTML=`<div class="lvt">LEVEL UP!</div><div class="lvrow">${cards}</div><div class="lvx">아무 데나 눌러서 닫기</div>`;ov.onclick=()=>ov.remove();$('#game').appendChild(ov);setTimeout(()=>ov.remove(),6000)};
// 먹이기: +1 / +5 / 최대 레벨 · 꾹 누르면 계속
function fishPlan(d,lv){let ex=d.exp,L=d.lv;const inv={...S.fishInv};const use={};for(const g of FG){while(L<lv&&L<100&&inv[g]>0){inv[g]--;use[g]=(use[g]||0)+1;ex+=FEXP[g];while(L<100&&ex>=needExp(L)){ex-=needExp(L);L++}}}return {use,to:L}}
window.feedLv=function(uid,add){const d=byUid(uid);if(!d)return;const target=add==='max'?100:Math.min(100,d.lv+add);const p=fishPlan(d,target);const n=Object.values(p.use).reduce((a,b)=>a+b,0);if(!n){toast('먹일 물고기가 없어요');return}
 const l0=d.lv;for(const g of FG){let k=p.use[g]||0;while(k-->0&&d.lv<target){S.fishInv[g]--;d.exp+=FEXP[g];while(d.lv<100&&d.exp>=needExp(d.lv)){d.exp-=needExp(d.lv);levelUp(d)}}}if(d.lv>=100)d.exp=0;save(true);closeModal();toast(`물고기 ${n}마리 · Lv.${l0} → ${d.lv}`);if(SCENE==='detail')go('detail',uid,true)};
let FHOLD=null;
window.feedHold=function(ev,uid,g){ev.preventDefault();const d=byUid(uid);if(!d)return;let n=0;const one=()=>{if(!(S.fishInv[g]>0)||d.lv>=100){stop();return}S.fishInv[g]--;n++;d.exp+=FEXP[g];while(d.lv<100&&d.exp>=needExp(d.lv)){d.exp-=needExp(d.lv);levelUp(d)}const c=ev.target.closest('.ffc');if(c){const s=c.querySelector('span');if(s)s.textContent='보유 '+(S.fishInv[g]||0)}const h=document.querySelector('.fph span');if(h)h.textContent=`Lv.${d.lv} · 다음 레벨까지 ${fmt(needExp(d.lv)-d.exp)}`};
 const stop=()=>{clearInterval(FHOLD);FHOLD=null;document.removeEventListener('pointerup',stop);document.removeEventListener('pointercancel',stop);if(n){save(true);toast(`${g} 물고기 ${n}마리 먹였어요`)}};one();FHOLD=setInterval(one,140);document.addEventListener('pointerup',stop);document.addEventListener('pointercancel',stop)};
{const _ff=feedFor;feedFor=function(uid){_ff.apply(this,arguments);const d=byUid(uid);const m=document.querySelector('#game .modal:last-child .fpick');if(!m||!d||d.lv>=100)return;
 const opt=a=>{const p=fishPlan(d,a==='max'?100:Math.min(100,d.lv+a));const n=Object.values(p.use).reduce((x,y)=>x+y,0);return `<button class="btn ${a==='max'?'gold':''}" ${n?'':'disabled'} onclick="feedLv('${uid}',${a==='max'?"'max'":a})">${a==='max'?'최대로':'+'+a+' 레벨'}<small>${n?`물고기 ${n}마리 → Lv.${p.to}`:'물고기 부족'}</small></button>`};
 m.querySelector('.fph').insertAdjacentHTML('afterend',`<div class="flv">${opt(1)}${opt(5)}${opt('max')}</div><div class="fhint">물고기 칸의 버튼을 꾹 누르고 있으면 계속 먹여요</div>`);
 m.querySelectorAll('.ffc').forEach(c=>{const g=c.querySelector('b')&&c.querySelector('b').textContent;const w=c.querySelector('div');if(!w||!g||!(S.fishInv[g]>0))return;w.innerHTML=`<button class="btn gold fhb" onpointerdown="feedHold(event,'${uid}','${g}')" oncontextmenu="return false">꾹 먹이기</button>`})}}
(function(){const st=document.createElement('style');st.textContent=`
#game,#game *{-webkit-touch-callout:none}#game img{-webkit-user-drag:none}
.lvov{position:absolute;inset:0;z-index:150;background:rgba(3,4,12,.78);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;animation:fadein .25s}
.lvt{font-size:46px;font-weight:900;color:#ffe066;letter-spacing:2px;-webkit-text-stroke:2px #5a3a00;paint-order:stroke fill;text-shadow:0 0 18px #f59f00}
.lvrow{display:flex;gap:16px}.lvx{font-size:14px;color:#aab3d6}
.lvc{width:330px;padding:14px 16px;border-radius:18px;background:#0e1736;box-shadow:inset 0 0 0 2px var(--t),0 8px 24px #000a;display:flex;flex-direction:column;gap:5px;animation:gzbZoom2 .35s cubic-bezier(.2,1.6,.4,1)}
.lvh{display:flex;align-items:center;gap:10px;margin-bottom:4px}.lvh img{width:78px;height:78px;object-fit:contain;border-radius:12px;background:#ffffff0c}
.lvh b{display:block;font-size:22px}.lvs{display:flex;align-items:center;gap:4px}.lvs span{font-size:14px;color:#cfd6ff;margin-left:4px}.lvn{font-size:17px;color:#cfd6ff}.lvn i{font-style:normal;color:#ffe066;font-size:22px;font-weight:900}
.lvl{display:grid;grid-template-columns:52px 1fr 54px;align-items:center;font-size:18px;padding:2px 8px;border-radius:8px;white-space:nowrap}.lvl b{color:var(--c)}.lvl span{text-align:center;color:#e9ecff}.lvl em{font-style:normal;font-weight:900;text-align:right;color:#cfd6ff}
.lvl.hi{background:color-mix(in srgb,var(--c) 22%,transparent);box-shadow:inset 0 0 0 1px var(--c)}.lvl.hi em{color:var(--c);text-shadow:0 0 8px var(--c)}
.lvf{text-align:center;font-size:19px;margin-top:6px;white-space:nowrap}.lvf b{color:#ffe066;font-size:22px}.lvf small{color:#aab3d6;font-size:15px}
.lvm{text-align:center;font-size:17px;font-weight:900;color:#aab3d6}.lvm.up{color:#69db7c;text-shadow:0 0 8px #2b8a3e}.lvm.dn{color:#868e96}
.flv{display:flex;gap:10px;margin:10px 0 4px}.flv .btn{flex:1;min-height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:20px !important;line-height:1.2}.flv .btn small{font-size:13px;opacity:.9}
.fpick .fph b{white-space:nowrap}.fpick .fph span{white-space:nowrap}.fpick .fph br,.fpick .fph small{display:none}.fhint{text-align:center;font-size:14px;color:#aab3d6;margin-bottom:6px}.fhb{width:100%;min-height:46px;font-size:16px !important;touch-action:none;user-select:none}
`;document.head.appendChild(st)})();

// ======================= 대개편 3: 전투 결과 창 (VICTORY · 보상 아이콘 · 홈/다시/다음) =======================
{const _eb9=endBattle;endBattle=function(win){const bc=B&&B.c,bk=B&&B.k,bd=B&&B.d;const r=_eb9.apply(this,arguments);setTimeout(()=>{const m=document.getElementById('endm');if(!m||m.dataset.v9)return;m.dataset.v9=1;const g=m.querySelector('.glass');if(!g)return;
 const title=[...g.children].find(x=>/승리!|패배/.test(x.textContent));const info=title&&title.nextElementSibling;
 if(title&&win){title.outerHTML=`<div class="vic9"><div class="vst">★ ★ ★</div><b>VICTORY</b><span>${bc}-${bk} 클리어</span></div>`}
 else if(title){title.outerHTML=`<div class="vic9 lose"><b>DEFEAT</b><span>드래곤을 키우거나 상성이 유리한 속성을 데려가 보자</span></div>`}
 if(win&&info){const t=info.textContent;const parts=t.split('·').map(x=>x.trim()).filter(Boolean);const ic=x=>/골드/.test(x)?UIP.gold:/경험치/.test(x)?'img/ui4/i_potion.webp':/둥지/.test(x)?UIP.nest:/모래시계/.test(x)?UIP.hour:/알/.test(x)?UIP.egg0:'img/ui4/i_gift.webp';
  const chips=parts.slice(1).map(x=>{const mm=x.match(/^(.*?)\s*([\d,]+)$/);return `<div class="rw9"><img src="${ic(x)}"><b>${mm?mm[2]:''}</b><span>${mm?mm[1]:x}</span></div>`}).join('');info.outerHTML=`<div class="rwr9"><em>${parts[0]||''}</em>${chips}</div>`}
 const bt=g.querySelector('button.btn.gray[onclick*="go(\'map\')"]');const row=bt&&bt.parentNode;if(row){const nx=win&&bk<10;row.className='vb9';row.removeAttribute('style');
  row.innerHTML=`<button class="btn gray" onclick="closeModal();go('main')">🏠 홈으로</button><button class="btn" onclick="closeModal();MAPPANEL=true;MAPCH=${bc};go('map')">🗺 지도</button><button class="btn ${nx?'':'gold'}" onclick="closeModal();startBattle(${bc},${bk},${S.auto})">↻ 다시 도전</button>${nx?`<button class="btn gold" onclick="closeModal();startBattle(${bc},${bk+1},${S.auto})">다음 스테이지 ▶</button>`:''}`}},30);return r}}
(function(){const st=document.createElement('style');st.textContent=`
.vic9{display:flex;flex-direction:column;align-items:center;gap:2px;margin-bottom:6px}.vic9 b{font-size:58px;letter-spacing:4px;color:#ffe066;-webkit-text-stroke:2px #5a3a00;paint-order:stroke fill;text-shadow:0 0 24px #f59f00;animation:gzbZoom2 .45s cubic-bezier(.2,1.6,.4,1)}
.vic9 .vst{font-size:30px;color:#ffd43b;letter-spacing:10px;text-shadow:0 0 12px #f59f00}.vic9 span{font-size:18px;color:#cfd6ff}
.vic9.lose b{color:#ff8787;-webkit-text-stroke:2px #4a0a0a;text-shadow:0 0 18px #c92a2a}
.rwr9{display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;margin:6px 0 10px}.rwr9 em{font-style:normal;color:#aab3d6;font-size:16px;margin-right:6px}
.rw9{display:flex;flex-direction:column;align-items:center;width:104px;padding:8px 4px;border-radius:14px;background:#0b1230;box-shadow:inset 0 0 0 2px #ffd43b55}
.rw9 img{width:52px;height:52px;object-fit:contain}.rw9 b{font-size:20px;color:#ffe066}.rw9 span{font-size:14px;color:#cfd6ff;white-space:nowrap}
.vb9{display:flex;gap:12px;justify-content:center;margin-top:14px}.vb9 .btn{min-width:170px;min-height:56px;font-size:20px !important}
`;document.head.appendChild(st)})();

// ======================= 대개편 4: 둥지 성장률 배지 · 간편 보기 · 도감 · 우편 · 메인 단상 =======================
{const _dc9=dcard;dcard=function(d){const h=_dc9.apply(this,arguments);let p;try{p=Math.round(gInfo(d).fivePct)}catch(e){return h}return h.replace(/(<div class="dcard[^>]*>)/,`$1<div class="gpb9 ${p>=100?'hi':''}">${p}%</div>`)}}
let LCOMP=false,LCS='pct';
{const _ls9=SCENES.list.html;SCENES.list.html=function(){let h=_ls9.apply(this,arguments);
 h=h.replace('<button class="btn red" style="padding:10px 16px;font-size:16px;margin-left:6px" onclick="openBulk()">',`<button class="tab lg ${LCOMP?'on':''}" style="font-size:17px;padding:9px 16px" onclick="LCOMP=!LCOMP;go('list')">${LCOMP?'▦ 카드 보기':'☰ 간편 보기'}</button><button class="btn red" style="padding:10px 16px;font-size:16px;margin-left:6px" onclick="openBulk()">`);
 if(!LCOMP)return h;const ids=[...new Set([...h.matchAll(/go\('detail','([^']+)'\)/g)].map(x=>x[1]))];let L=ids.map(byUid).filter(Boolean).map(d=>({d,I:gInfo(d)}));
 if(LCS==='pct')L.sort((a,b)=>b.I.fivePct-a.I.fivePct);else if(LCS==='lv')L.sort((a,b)=>b.d.lv-a.d.lv);
 const hd=(k,t)=>`<button class="lch ${LCS===k?'on':''}" onclick="LCS='${k}';go('list')">${t}${LCS===k?' ▼':''}</button>`;
 const rows=L.map(({d,I})=>{const sp=byId[d.sid];return `<button class="lcr" onclick="go('detail','${d.uid}')"><img src="${imgT(sp.id)}"><span class="n"><b>${esc(sp.n)}</b><small>${starRow(sp.t,13)} ${STL[sp.t]||''}${d.pers?` · ${d.pers}`:''}</small></span><span class="lv">Lv.${d.lv}</span><span class="g">${gLetter(d.comp||'F',30)}</span><span class="g">${gLetter(I.fiveNow,30)}</span><span class="p ${I.fivePct>=100?'hi':''}">${Math.round(I.fivePct)}%</span></button>`}).join('');
 return h+`<div class="lc9"><div class="lchd"><span></span><span>드래곤</span>${hd('lv','레벨')}<span>자질</span><span>지금</span>${hd('pct','성장률')}</div><div class="lcb scroll">${rows||'<div class="lce">조건에 맞는 드래곤이 없어요</div>'}</div></div>`}}
// 도감: 없는 드래곤은 실루엣
(function(){const st=document.createElement('style');st.textContent=`
.gpb9{position:absolute;right:8px;top:58px;z-index:6;padding:1px 8px;border-radius:9px;background:#0b1230dd;color:#cfd6ff;font-size:15px;font-weight:900;box-shadow:inset 0 0 0 1px #ffffff33}.gpb9.hi{color:#ffe066;box-shadow:inset 0 0 0 1.5px #ffd43b;text-shadow:0 0 6px #f59f00}
.lc9{position:absolute;left:18px;right:18px;top:118px;bottom:10px;z-index:8;display:flex;flex-direction:column;border-radius:18px;background:#0c1431f2;box-shadow:inset 0 0 0 2px #ffd43b55}
.lchd,.lcr{display:grid;grid-template-columns:76px 1fr 90px 90px 90px 110px;align-items:center;gap:8px;padding:0 14px}
.lchd{height:40px;font-size:16px;color:#aab3d6;text-align:center;border-bottom:1px solid #ffffff1a}.lch{border:0;background:none;color:#aab3d6;font-family:inherit;font-size:16px;font-weight:900}.lch.on{color:#ffe066}
.lcb{flex:1;overflow-y:auto}.lcr{width:100%;height:68px;border:0;border-bottom:1px solid #ffffff10;background:none;color:#fff;font-family:inherit;cursor:pointer;text-align:center}
.lcr img{width:60px;height:60px;object-fit:contain}.lcr .n{text-align:left;display:flex;flex-direction:column;gap:2px;white-space:nowrap;overflow:hidden}.lcr .n b{font-size:20px}.lcr .n small{font-size:13px;color:#cfd6ff;display:flex;align-items:center;gap:1px}
.lcr .lv{font-size:19px;font-weight:900}.lcr .g{display:flex;justify-content:center}.lcr .p{font-size:22px;font-weight:900;color:#cfd6ff}.lcr .p.hi{color:#ffe066;text-shadow:0 0 8px #f59f00}.lce{text-align:center;color:#aab3d6;padding:40px}
`;document.head.appendChild(st)})();
{const _mn9=SCENES.main.html;SCENES.main.html=function(){let h=_mn9.apply(this,arguments);return h.replace(/(class="pdr[^"]*" style="position:absolute;left:\d+px;top:)374px;transform:translate\(-50%,-100%\)/,'$1384px;transform:translate(-50%,-100%) scale(.8);transform-origin:50% 100%').replace(/(class="pdr[^"]*" style="position:absolute;left:\d+px;top:)520px;/g,'$1548px;')}}
// 도감: 실루엣 · 알 보기 · Lv.1 막대 비교
let DXEGG=false;
{const _dxc=dexCard;dexCard=function(sid,friend,keep){const sp=byId[sid];const r0=(friend?DEXOF.dex:S.dex)[sid];const un=!r0;const rr=r0&&r0.r||ST.map(()=>1);
 closeModal();const m=document.createElement('div');m.className='modal';m.style.background='rgba(3,4,12,.9)';m.onclick=e=>{if(e.target===m)m.remove()};
 const my=ST.map((_,i)=>sp.l[i]*rr[i]),bs=sp.l.slice();const mx=Math.max(...my.slice(1),...bs.slice(1));const s5=a=>a.slice(1).reduce((x,y)=>x+y,0);
 const row=(s,i)=>`<div class="dxr"><b style="color:${STC[s]}">${s}</b><span class="dxb"><i style="width:${Math.min(100,my[i]/(i?mx:Math.max(my[0],bs[0]))*100)}%;background:${STC[s]}"></i><em style="left:${Math.min(100,bs[i]/(i?mx:Math.max(my[0],bs[0]))*100)}%"></em></span><span class="v">${Math.round(my[i])}</span><span class="v s">${Math.round(bs[i])}</span><span class="v g">${sp.g[i].toFixed(2)}</span></div>`;
 m.innerHTML=`<div class="glass pop dx9"><button class="btn xbtn" onclick="closeModal()"></button>
 <div class="dxl"><div class="dxi ${un?'un':''}">${DXEGG?eggSvg(sp,'',1.3):`<img src="${img(sp.id)}">`}</div><button class="egb4 dxe" onclick="event.stopPropagation();DXEGG=!DXEGG;dexCard('${sid}',${friend?'true':'false'})">${DXEGG?'🐉 드래곤':'🥚 알 보기'}</button>
  <div class="dxn">${ai(sp.a,26)}<b>${un?'???':esc(sp.n)}</b></div><div class="dxs">${starRow(sp.t,18)}<span>${STL[sp.t]||''}</span></div><div class="dxst ${un?'':'on'}">${un?'미등록':'등록 완료'}</div></div>
 <div class="dxp"><div class="dxt">Lv.1 능력치 <small>${un?'평균 개체 기준':'내 대표 개체'} · 흰 선 = B급 기준</small></div>
  <div class="dxr hd"><span></span><span></span><span>${un?'평균':'내 것'}</span><span>B급</span><span>레벨당 성장<small>B급</small></span></div>${ST.map(row).join('')}
  <div class="dxr tot"><b>종합</b><span class="v w">체력 ${Math.round(my[0])} / 다섯 합 ${Math.round(s5(my))}</span><span class="v s">${Math.round(bs[0])} / ${Math.round(s5(bs))}</span><span class="v g">${s5(sp.g).toFixed(1)}</span></div>
  ${un?'':`<div class="dxf">${r0.comp?`자질 ${gLetter(r0.comp,30)}`:''}${r0.pers?`<span class="dxpp" style="--aura:url(${auraN(r0.pers)})">${r0.pers}</span>`:''}<span>최고 기록 Lv.${r0.lv} · 전투력 ${fmt(r0.pw||0)}</span></div>`}
  <button class="btn" onclick="event.stopPropagation();(${_dxc.name?'':''}window._dxOld)('${sid}',${friend?'true':'false'})">📖 스킬 · 이야기 보기</button></div></div>`;$('#game').appendChild(m)};window._dxOld=_dxc}
(function(){const st=document.createElement('style');st.textContent=`
.mlr .mlc{display:inline-flex !important;flex-direction:column;align-items:center;justify-content:center;width:98px;min-height:86px;padding:6px 4px !important;border-radius:12px !important;background:#0b1230 !important;box-shadow:inset 0 0 0 1.5px #ffd43b55 !important;font-size:14px !important;gap:2px}
.mlr .mlc img{width:46px !important;height:46px !important;object-fit:contain}.mlr .mlc b{font-size:16px !important;white-space:nowrap;color:#ffe066}
.fcard.un .fart img,.fcard.un img.fimg,.fcard.un .fart{filter:brightness(0) drop-shadow(0 0 1.5px #9aa3c8) drop-shadow(0 0 1px #9aa3c8) !important;opacity:.85}
.fcard .fname.dim{justify-content:center !important;text-align:center !important}
.dx9{width:1100px;max-width:96%;display:flex;gap:20px;padding:20px 24px;position:relative}.dx9 .xbtn{position:absolute;right:10px;top:10px;width:46px;height:46px}
.dxl{width:340px;display:flex;flex-direction:column;align-items:center;gap:8px;position:relative}.dxi{width:320px;height:300px;display:flex;align-items:center;justify-content:center;border-radius:18px;background:radial-gradient(circle,#ffffff12,transparent 70%)}
.dxi img{max-width:100%;max-height:100%;object-fit:contain}.dxi.un img,.dxi.un svg{filter:brightness(0) drop-shadow(0 0 2px #9aa3c8)}.dxe{left:8px;top:258px;bottom:auto}
.dxn{display:flex;align-items:center;gap:6px}.dxn b{font-size:26px}.dxs{display:flex;align-items:center;gap:2px}.dxs span{margin-left:6px;font-size:16px;color:#cfd6ff}
.dxst{padding:4px 18px;border-radius:12px;background:#ffffff14;color:#aab3d6;font-size:16px;font-weight:900;text-align:center}.dxst.on{background:#2b8a3e;color:#fff}
.dxp{flex:1;display:flex;flex-direction:column;gap:6px;justify-content:center}.dxt{text-align:center;font-size:22px;font-weight:900;color:#ffe066}.dxt small{display:block;font-size:14px;color:#aab3d6;font-weight:400}
.dxr{display:grid;grid-template-columns:60px 1fr 70px 70px 100px;align-items:center;gap:10px;font-size:19px;white-space:nowrap}.dxr>b{text-align:center}
.dxr.hd{font-size:14px;color:#aab3d6;text-align:center}.dxr.hd small{display:block;font-size:11px}
.dxb{position:relative;height:14px;border-radius:7px;background:#ffffff14}.dxb i{position:absolute;left:0;top:0;bottom:0;border-radius:7px}.dxb em{position:absolute;top:-4px;bottom:-4px;width:2px;background:#fff;box-shadow:0 0 4px #fff}
.dxr .v{text-align:center;font-weight:900}.dxr .v.s{color:#aab3d6}.dxr .v.g{color:#cfd6ff}
.dxr.tot{grid-template-columns:60px 1fr 140px 100px;background:linear-gradient(90deg,#3b2a0a,#1b1530);box-shadow:inset 0 0 0 2px #ffd43b66;border-radius:10px;padding:6px 0;margin-top:4px}.dxr.tot>b{color:#ffe066}.dxr.tot .w{color:#ffe066}
.dxf{display:flex;align-items:center;justify-content:center;gap:14px;font-size:17px;color:#cfd6ff;margin-top:4px}.dxpp{padding:6px 24px;background:var(--aura) center/100% 100% no-repeat;font-weight:900;color:#fff;-webkit-text-stroke:.6px #000;paint-order:stroke fill}
.dxp>.btn{align-self:center;min-width:240px;min-height:50px;font-size:18px !important;margin-top:4px}
`;document.head.appendChild(st)})();
// 일괄 부화 임팩트: 5성↑ 번쩍, 6성↑ 화면 흔들림, 맨 위 '이번 최고'
{const _ha9=hatchAll;hatchAll=function(){const r=_ha9.apply(this,arguments);const ms=document.querySelectorAll('#game .modal');const m=ms[ms.length-1];if(!m||!m.textContent.includes('일괄 부화'))return r;
 let best=null,bi=-1;m.querySelectorAll('.pop').forEach(t=>{const im=t.querySelector('img[src*="D"]');const id=im&&(im.getAttribute('src').match(/D\d+/)||[])[0];const sp=id&&byId[id];if(!sp)return;const k=STARS.indexOf(sp.t);if(k>=5)t.classList.add('ht5');if(k>=7)t.classList.add('ht6');if(k>=9)t.classList.add('ht7');t.style.setProperty('--tc',SC[sp.t]);if(k>bi){bi=k;best=sp}});
 if(best&&bi>=3){const hd=m.querySelector('.out');if(hd)hd.insertAdjacentHTML('afterend',`<div class="hbest" style="--tc:${SC[best.t]}">이번 최고 <span>${starRow(best.t,20)}</span><b>${STL[best.t]||''} ${esc(best.n)}</b></div>`)}
 if(bi>=7)setTimeout(()=>{m.classList.add('shk9');setTimeout(()=>m.classList.remove('shk9'),600)},900);return r}}
(function(){const st=document.createElement('style');st.textContent=`
.ht5{position:relative}.ht5::after{content:'';position:absolute;inset:-6px;border-radius:22px;box-shadow:0 0 22px 6px var(--tc);animation:ht5p 1.4s ease-in-out infinite;pointer-events:none}
@keyframes ht5p{0%,100%{opacity:.5}50%{opacity:1}}
.ht6{transform-origin:center;animation:ht6z .6s cubic-bezier(.2,1.6,.4,1) both}.ht6::before{content:'';position:absolute;left:50%;top:50%;width:340px;height:340px;margin:-170px 0 0 -170px;background:conic-gradient(from 0deg,transparent,var(--tc),transparent 20%,var(--tc),transparent 40%,var(--tc),transparent 60%,var(--tc),transparent 80%);opacity:.45;border-radius:50%;animation:hr4 6s linear infinite;z-index:-1;pointer-events:none}
@keyframes ht6z{0%{transform:scale(.6)}60%{transform:scale(1.12)}100%{transform:scale(1)}}
.ht7::after{box-shadow:0 0 40px 14px #7df5d6}
.hbest{display:inline-flex;align-items:center;gap:10px;margin:0 auto 14px;padding:8px 26px;border-radius:16px;background:#0b1230;box-shadow:inset 0 0 0 2px var(--tc),0 0 18px var(--tc);font-size:18px;color:#cfd6ff}.hbest b{font-size:24px;color:#fff}.hbest span{display:inline-flex}
.shk9{animation:shk9 .5s}@keyframes shk9{20%{transform:translate(-8px,4px)}40%{transform:translate(8px,-4px)}60%{transform:translate(-6px,2px)}80%{transform:translate(4px,-2px)}}
`;document.head.appendChild(st)})();
(function(){const st=document.createElement('style');st.textContent=`.dgc.wide .dgtl b,.dgc.sq .dgtl b{font-size:34px !important;white-space:nowrap}.dgc.wide .dgtxt>span,.dgc.sq .dgtxt>span{font-size:15px !important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dgc.wide .dgtxt,.dgc.sq .dgtxt{left:16px;right:12px}`;document.head.appendChild(st)})();

/* ===== 리더 스킬 표시 · 공명 · 전투 하단 UI 확대 ===== */
(function(){
const st=document.createElement('style');st.textContent=`
#skillbar{zoom:1.38;bottom:4px!important}
.ldl9{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:10px;white-space:nowrap;max-width:920px;padding:6px 18px 6px 8px;border-radius:999px;background:linear-gradient(180deg,#2a1d05ee,#120c02ee);border:2px solid #ffd43b;box-shadow:0 0 14px #ffd43b66;z-index:30;cursor:pointer}
.ldl9 .lk{flex:none;display:flex;align-items:center;gap:4px;padding:3px 12px;border-radius:999px;background:linear-gradient(180deg,#ffe066,#f08c00);color:#3a2200;font-weight:900;font-size:17px}
.ldl9 .ln{flex:none;color:#ffe066;font-weight:900;font-size:18px}
.ldl9 .ld{overflow:hidden;text-overflow:ellipsis;color:#fff;font-size:16px;font-weight:700}
.ldl9.pp{position:relative;left:auto;transform:none;display:inline-flex;vertical-align:middle;margin-left:14px;padding:2px 14px 2px 4px;gap:8px}.ldl9.pp .lk{font-size:14px;padding:2px 10px}.ldl9.pp .ln{font-size:16px}.ldl9.pp .ld{display:none}
.ldb9{position:absolute;z-index:6;padding:2px 8px;border-radius:999px;background:linear-gradient(180deg,#ffe066,#f08c00);color:#3a2200;font-weight:900;font-size:14px;border:2px solid #fff6;white-space:nowrap;box-shadow:0 0 10px #ffd43b}
.rsr9{position:absolute;left:50%;bottom:-6px;width:150px;height:34px;transform:translateX(-50%);border-radius:50%;border:3px solid #ffd43b;box-shadow:0 0 14px #ffd43b,inset 0 0 12px #ffd43b88;animation:rs9 1.6s ease-in-out infinite;pointer-events:none}
.rsr9.lead{border-color:#fff3b0;width:170px;height:40px}
@keyframes rs9{0%,100%{opacity:.35;transform:translateX(-50%) scale(.9)}50%{opacity:1;transform:translateX(-50%) scale(1.06)}}
.rsp9{box-shadow:0 0 0 3px #ffd43b,0 0 14px #ffd43b!important;animation:rsg9 1.6s ease-in-out infinite}
@keyframes rsg9{0%,100%{filter:brightness(1)}50%{filter:brightness(1.25)}}
.pslot.rs9{animation:rsd9 1.6s ease-in-out infinite}@keyframes rsd9{0%,100%{filter:drop-shadow(0 0 3px #ffd43b)}50%{filter:drop-shadow(0 0 12px #ffd43b) brightness(1.12)}}
.rst9{position:absolute;left:50%;bottom:-12px;transform:translateX(-50%);padding:1px 10px;border-radius:999px;background:#ffd43b;color:#3a2200;font-weight:900;font-size:13px;white-space:nowrap;z-index:5}
.bm9{position:absolute;inset:0;pointer-events:none;z-index:4;overflow:visible}
.bm9 line{stroke:#ffe066;stroke-width:5;stroke-linecap:round;filter:drop-shadow(0 0 6px #ffd43b);stroke-dasharray:14 10;animation:bm9 .5s linear infinite}
@keyframes bm9{to{stroke-dashoffset:-24}}
`;document.head.appendChild(st);

window.ldRecv=function(sps){const L=sps[0];if(!L||!L.ld)return sps.map(()=>false);const eff=ldParse(L);const fx=(typeof LDSP!=='undefined'&&LDSP[L.id])||{};const anyFx=Object.keys(fx).length>0;
 return sps.map(sp=>{if(!sp)return false;if(anyFx)return true;return eff.some(e=>{if(e.grp&&sps.filter(s=>s&&s[e.grp]).length<2)return false;if(e.who.a&&sp.a!==e.who.a)return false;if(e.who.r&&sp.r!==e.who.r)return false;return true})})};
function ldBanner(sp,cls){const el=document.createElement('div');el.className='ldl9 '+(cls||'');el.innerHTML=`<span class="lk">👑 리더 스킬</span><span class="ln">${esc(sp.ld[0])}</span><span class="ld">${esc(sp.ld[1])}</span>`;el.onclick=e=>{e.stopPropagation();skPopLd(sp)};return el}
window.skPopLd=function(sp){document.querySelectorAll('.ldm9').forEach(x=>x.remove());const m=document.createElement('div');m.className='modal ldm9';m.onclick=()=>m.remove();m.innerHTML=`<div class="box" style="max-width:720px;text-align:center;padding:24px 28px"><div style="font-size:24px;font-weight:900;color:#ffe066">👑 리더 스킬 · ${esc(sp.ld[0])}</div><div style="font-size:19px;margin-top:12px;line-height:1.5">${esc(sp.ld[1])}</div><div style="font-size:15px;color:#aab3d6;margin-top:12px">빛나는 테두리 = 이 효과를 받는 드래곤 (공명)</div></div>`;document.getElementById('game').appendChild(m)};

function deco(){const g=document.getElementById('game');if(!g)return;
 /* 준비 화면 */
 const lead=g.querySelector('.pslot.lead');
 if(lead){const slots=[...g.querySelectorAll('.pslot[data-pi]')].sort((a,b)=>a.dataset.pi-b.dataset.pi);const sps=slots.map(s=>{const d=s.dataset.uid&&S.dragons.find(x=>x.uid==s.dataset.uid);return d?byId[d.sid]:null});
  const key=sps.map(s=>s?s.id:'-').join(',');if(g.dataset.ldk!==key){g.dataset.ldk=key;g.querySelectorAll('.ldl9,.rst9').forEach(x=>x.remove());slots.forEach(s=>s.classList.remove('rs9'));
   const L=sps[0];if(L&&L.ld){const rv=ldRecv(sps);slots.forEach((s,i)=>{if(rv[i]){s.classList.add('rs9');if(i>0){const t=document.createElement('div');t.className='rst9';t.textContent='공명';s.style.position=s.style.position||'relative';s.appendChild(t)}}});
    const row=[...g.querySelectorAll('b,div')].find(x=>/^\s*우리 파티/.test(x.textContent)&&x.textContent.length<30);if(row)row.appendChild(ldBanner(L,'pp'))}}}
 else if(g.dataset.ldk)delete g.dataset.ldk;
 /* 전투 화면 */
 const bar=document.getElementById('skillbar');if(!bar||typeof B==='undefined'||!B.allies||!B.allies[0])return;const L=B.allies[0];if(!L.sp.ld)return;
 if(!g.querySelector('.ldl9')){const b=ldBanner(L.sp);b.style.top='96px';g.appendChild(b)}
 if(!B._rv)B._rv=ldRecv(B.allies.map(u=>u.sp));
 B.allies.forEach((u,i)=>{const el=document.getElementById(u.id);if(!el)return;const body=el.querySelector('.body');
  if(i===0&&!el.querySelector('.ldb9')){const t=document.createElement('div');t.className='ldb9';t.textContent='👑 리더';t.style.cssText='left:50%;top:-26px;transform:translateX(-50%)';el.style.overflow='visible';el.insertBefore(t,el.firstChild)}
  if(B._rv[i]&&body&&!body.querySelector('.rsr9')){const r=document.createElement('div');r.className='rsr9'+(i===0?' lead':'');body.insertBefore(r,body.firstChild)}
  const grp=bar.children[i];const face=grp&&grp.firstElementChild;if(face&&B._rv[i]&&!face.classList.contains('rsp9')){face.classList.add('rsp9');face.style.position='relative';if(i===0){const t=document.createElement('div');t.className='ldb9';t.textContent='👑';t.style.cssText='left:-8px;top:-10px;font-size:13px;padding:0 5px';face.appendChild(t)}}});
 if(!B._bm){B._bm=1;const le=document.getElementById(L.id);if(le&&le.parentNode){const P=le.parentNode;const pos=e=>[parseFloat(e.style.left)||0,(parseFloat(e.style.top)||0)+100];const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','bm9');const [lx,ly]=pos(le);
  B.allies.forEach((u,i)=>{if(i===0||!B._rv[i])return;const e=document.getElementById(u.id);if(!e)return;const [x,y]=pos(e);const ln=document.createElementNS('http://www.w3.org/2000/svg','line');ln.setAttribute('x1',lx);ln.setAttribute('y1',ly);ln.setAttribute('x2',x);ln.setAttribute('y2',y);svg.appendChild(ln)});
  if(svg.childNodes.length){P.appendChild(svg);svg.animate([{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.7},{opacity:0}],{duration:2600,fill:'forwards'});setTimeout(()=>svg.remove(),2700)}}}
}
setInterval(deco,350);
})();
