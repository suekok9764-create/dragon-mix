// ======================= 17: 알 서리 (야생 어미를 이기고 둥지에서 알 하나를 가져옴) (Claude, 2026-12-03) =======================
// · 던전 입구 위 "알 서리" (연구소장 Lv.12) · 8속성 둥지 · 쉬움/보통(Lv.18)/어려움(Lv.25) · 빛·어둠 둥지는 Lv.30, 주 1회씩
// · 하루 3번 (보통 둥지 공용) · 이기면 알 3개 중 1개를 골라 가져감 · 알마다 별 등급 확률이 따로
// · 메인 던전에서 이기면 가끔 "야생 둥지 발견" → 하루 횟수 안 쓰고 한 번 더 (24시간 뒤 사라짐)
// · 오늘의 둥지: 날마다 한 속성 · 5성 이상 확률 2배
(function(){
const NEST=[['불','D068'],['물','D074'],['풀','D080'],['바람','D086'],['바위','D092'],['전기','D098'],['빛','D104'],['어둠','D109']];
const TIERS=['3성 희귀','4성 영웅','4성 영웅+','5성 전설','5성 전설+','6성 신화'];
const TL=['3성','4성','4성+','5성','5성+','6성'];
const DIFF={
 쉬움:{lv:12,mlv:28,odds:[85,10,4.5,.5,0,0],waves:2,c:'#5BE36B'},
 보통:{lv:18,mlv:55,odds:[60,25,12,2.7,.25,.05],waves:3,c:'#4dabf7'},
 어려움:{lv:25,mlv:85,odds:[35,35,22,6,1.5,.5],waves:3,c:'#ff8a5a',enrage:1},
 빛어둠:{lv:30,mlv:90,odds:[45,35,15,4,.9,.1],waves:3,c:'#c9a7ff',enrage:1}};
const LD=a=>a==='빛'||a==='어둠';
const X='img/ui4/close.webp';
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const week=()=>{const d=new Date();const t=new Date(d.getFullYear(),d.getMonth(),d.getDate());t.setDate(t.getDate()-((t.getDay()+6)%7));return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()};
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const todayNest=()=>NEST[hash(today())%6][0];
function SD(){S.seori=S.seori||{};const z=S.seori;if(z.day!==today()){z.day=today();z.used=0}if(z.wk!==week()){z.wk=week();z.wl={}}z.wl=z.wl||{};if(z.found&&z.found.until<Date.now())z.found=null;return z}
const left=()=>Math.max(0,3-SD().used);
const lv=()=>S.lab.lv;
const dkey=(a,d)=>LD(a)?'빛어둠':d;
function oddsOf(a,d){const o=DIFF[dkey(a,d)].odds.slice();if(a===todayNest()){for(let i=3;i<6;i++)o[i]*=2;const add=o.slice(3).reduce((x,y)=>x+y,0)-DIFF[dkey(a,d)].odds.slice(3).reduce((x,y)=>x+y,0);o[0]=Math.max(0,o[0]-add)}return o}
const pctTxt=v=>v>=1?(Math.round(v*10)/10)+'%':v>=.1?(Math.round(v*100)/100)+'%':(Math.round(v*1000)/1000)+'%';
const pool=(a,t)=>DR.filter(s=>s.a===a&&s.t===t);
function rollEgg(a,d){const o=oddsOf(a,d);const tot=o.reduce((x,y)=>x+y,0);let r=Math.random()*tot,i=0;for(;i<o.length;i++){r-=o[i];if(r<0)break}i=Math.min(i,5);
 let p=pool(a,TIERS[i]);while(!p.length&&i>0)p=pool(a,TIERS[--i]);const sp=p[Math.floor(Math.random()*p.length)];
 return makeEgg(sp.id,{from:'seori',dur:hatchMin(sp)})}
const repEgg=(a,i)=>{const p=pool(a,TIERS[i]);const sp=p[0];return sp?EGGIMG[EGGMAP[sp.id]]:''};
const mother=a=>byId[NEST.find(n=>n[0]===a)[1]];
function waves(a,d,mlv){const k=dkey(a,d);const W=DIFF[k].waves;const pk=(t,n,l)=>{const p=pool(a,t);return Array.from({length:n},()=>({sid:p[Math.floor(Math.random()*p.length)].id,lv:l}))};
 const m=[{sid:mother(a).id,lv:mlv,boss:true}];
 return W===2?[pk('3성 희귀',3,mlv-6),m]:[pk('3성 희귀',3,mlv-8),pk('4성 영웅',2,mlv-4),m]}
const comp=(a,d)=>DIFF[dkey(a,d)].waves===2?'2웨이브 · 새끼 → 어미':'3웨이브 · 새끼 → 지킴이 → 어미';
const rec=(a,d,mlv)=>typeof recPow==='function'?recPow(mlv||DIFF[dkey(a,d)].mlv):0;
const myPow=()=>typeof partyPow==='function'?partyPow():0;

// ---------- 입구 ----------
let SEL={a:null,d:'쉬움'};
SCENES.seori={html(){const z=SD();if(!SEL.a)SEL.a=todayNest();if(LD(SEL.a)&&lv()<30)SEL.a=todayNest();
 if(!LD(SEL.a)&&lv()<DIFF[SEL.d].lv)SEL.d='쉬움';
 const card=([a,id])=>{const sp=byId[id];const lk=LD(a)&&lv()<30;const used=LD(a)&&z.wl[a];return `<button class="sn17 ${SEL.a===a?'on':''} ${lk||used?'lk':''}" style="--c:${AC[a]}" onclick="seoriSel('${a}')">
  ${LD(a)?`<i class="wk17">${used?'이번 주 끝':'주 1회'}</i>`:''}${a===todayNest()?'<i class="td17">오늘의 둥지</i>':''}
  <span class="sa17"><img src="${imgT(id)}" alt=""></span><b>${ai(a,26)}${a} 둥지</b><small>${lk?`${lockArt()} ${levelArt(30)} 개방`:'어미 '+esc(sp.n)}</small></button>`};
 const a=SEL.a,m=mother(a),k=dkey(a,SEL.d),D=DIFF[k];const o=oddsOf(a,SEL.d);const r=rec(a,SEL.d),p=myPow();
 const tabs=LD(a)?`<button class="dt17 on" style="--c:${D.c}">어려움 · 주 1회</button>`:['쉬움','보통','어려움'].map(d=>{const L=lv()<DIFF[d].lv;return `<button class="dt17 ${SEL.d===d?'on':''} ${L?'lk':''}" style="--c:${DIFF[d].c}" onclick="${L?`lockMsg('연구소장 Lv.${DIFF[d].lv}에 열려요')`:`seoriDiff('${d}')`}">${L?lockArt()+' ':''}${d}</button>`}).join('');
 const can=left()>0&&!(LD(a)&&(lv()<30||z.wl[a]));
 const f=z.found;
 return `<div class="sbg17"></div>
 <div class="shd17"><b>알 서리</b><span>야생 어미를 이기고 둥지에서 알 하나를 가져와요</span>
  <span class="left17">오늘 남은 서리 <b>${left()} / 3</b></span><button class="x17" onclick="go('dungeon')" aria-label="닫기"><img src="${X}" alt=""></button></div>
 <div class="sg17">${NEST.map(card).join('')}</div>
 <div class="sp17" style="--c:${AC[a]}">
  <div class="sm17"><img src="${imgT(m.id)}" alt=""><div><b>${ai(a,28)}${a} 둥지</b><small>어미 ${esc(m.n)} · Lv.${D.mlv}</small></div></div>
  <div class="tabs17">${tabs}</div>
  <b class="ot17">알 3개 중 1개를 골라요 · 알마다 확률</b>
  <div class="odds17">${TL.map((t,i)=>`<span class="od17 ${o[i]?'':'z'}" style="--c:${SC[TIERS[i]]}"><img src="${repEgg(a,i)}" alt=""><b>${t}</b><em>${o[i]?pctTxt(o[i]):'-'}</em></span>`).join('')}</div>
  ${a===todayNest()?'<div class="tdn17">오늘의 둥지 · 5성 이상 확률 2배!</div>':''}
  <div class="row17"><span>구성</span><b>${comp(a,SEL.d)}</b></div>
  ${D.enrage?'<div class="enn17">어미가 체력 절반 아래로 내려가면 분노해요 (공격 1.3배)</div>':''}
  <div class="row17"><span>추천 전투력</span><b>${fmt(r)} <i class="${p>=r?'ok':'no'}">/ 우리 ${fmt(p)}</i></b></div>
  ${f?`<button class="fnd17" onclick="seoriFoundGo()">${ai(f.a,24)} 발견한 ${f.a} 둥지 · 횟수 안 씀 ›</button>`:''}
  <button class="btn gold go17" ${can?'':'disabled'} onclick="seoriGo()">${left()?(LD(a)&&z.wl[a]?'이번 주는 끝났어요':'서리하러 가기'):'오늘은 끝났어요'}</button>
 </div>`},after(){}};
window.seoriSel=a=>{if(LD(a)&&lv()<30){lockMsg('빛·어둠 둥지는 연구소장 Lv.30에 열려요');return}SEL.a=a;go('seori',undefined,true)};
window.seoriDiff=d=>{SEL.d=d;go('seori',undefined,true)};
function run(a,d,mlv,found){const k=dkey(a,d);const m=mother(a);
 const def={mode:'seori',title:`${a} 둥지 · ${LD(a)?'어려움':d}`,sub:`어미 ${m.n}`,waves:waves(a,d,mlv),back:'seori',bg:'linear-gradient(#0008,#0008),url(img/bg_raid.webp) center/cover',
  seori:{a,d,found,enrage:DIFF[k].enrage},onWin(){return []}};
 if(typeof startCustom==='function')startCustom(def,false)}
window.seoriGo=()=>{const z=SD();const a=SEL.a;if(!left()){lockMsg('오늘 서리는 끝났어요 · 내일 다시 3번');return}if(LD(a)&&z.wl[a]){lockMsg('이번 주 '+a+' 둥지는 끝났어요');return}run(a,SEL.d,DIFF[dkey(a,SEL.d)].mlv,false)};
window.seoriFoundGo=()=>{const f=SD().found;if(!f){go('seori',undefined,true);return}closeModal();run(f.a,f.d,f.mlv,true)};

// ---------- 끝: 이기면 알 고르기 ----------
const _ce=window.customEnd||customEnd;
window.customEnd=customEnd=function(win){if(!B||!B.def||B.def.mode!=='seori')return _ce.apply(this,arguments);
 if(!win)return _ce.apply(this,arguments);
 B.over=true;stopBattle();const o=B.def.seori;const z=SD();
 if(o.found)z.found=null;else{z.used++;if(LD(o.a))z.wl[o.a]=1}
 z.pick={a:o.a,d:o.d,eggs:[0,1,2].map(()=>rollEgg(o.a,o.d))};S.cnt.clear++;save(true);
 setTimeout(()=>go('seoriPick'),RMs()?0:600)};
const RMs=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// 어려움: 어미가 반피 아래면 분노 (공격 1.3배)
const _dr=window.dmgRaw;window.dmgRaw=dmgRaw=function(t){const r=_dr.apply(this,arguments);
 try{if(B&&B.def&&B.def.mode==='seori'&&B.def.seori.enrage&&t&&t.boss&&t.alive&&!t.enr17&&t.hp<t.max/2){t.enr17=1;t.s=t.s.map((v,i)=>i===1||i===3?v*1.3:v);floatTxt(t,'분노!','#ff5a5a',true);const el=document.getElementById(t.id);el&&el.classList.add('enr17')}}catch(e){}
 return r};

// ---------- 알 고르기 ----------
let PK=-1;
SCENES.seoriPick={html(){const z=SD();const p=z.pick;if(!p)return `<div class="sbg17"></div><div class="pk17e"><b>고를 알이 없어요</b><button class="btn gold" onclick="go('seori')">알 서리로</button></div>`;
 const m=mother(p.a);
 return `<div class="sbg17 pk"></div>
 <div class="pkh17">${ai(p.a,34)}<b>${p.a} 둥지 · ${LD(p.a)?'어려움':p.d}</b><span>어미 ${esc(m.n)}를 이겼어요</span></div>
 <div class="zz17"><b>Z z</b><img src="${imgT(m.id)}" alt=""></div>
 <div class="plat17"></div>
 <div class="eggs17">${p.eggs.map((e,i)=>{const sp=byId[e.sid];return `<button class="pe17 ${PK===i?'on':''}" style="--c:${SC[sp.t]}" onclick="seoriPk(${i})"><span class="pei17"><img src="${EGGIMG[EGGMAP[sp.id]]}" alt=""></span><b style="color:${SC[sp.t]}">${sp.t.replace(' ',' ')}</b><span>${esc(sp.n)}</span></button>`}).join('')}</div>
 <div class="pkb17"><span>${PK<0?'알을 하나 골라요':'이 알을 가져갈까요?'}</span><button class="btn ${PK<0?'gray':'gold'} take17" ${PK<0?'disabled':''} onclick="seoriTake()">이 알 가져가기</button></div>`},after(){}};
window.seoriPk=i=>{PK=i;go('seoriPick',undefined,true)};
window.seoriTake=()=>{const z=SD();const p=z.pick;if(!p||PK<0)return;const e=p.eggs[PK];S.eggs.push(e);z.pick=null;PK=-1;S.cnt.seori=(S.cnt.seori||0)+1;save(true);
 const sp=byId[e.sid];toast(`${SN[sp.t]} ${sp.n} 알을 가져왔어요 · 부화소 보관함`);go('seori')};

// ---------- 던전 입구에 버튼 ----------
const _dh=SCENES.dungeon.html;SCENES.dungeon.html=function(){const h=_dh.apply(this,arguments);if(!S||!S.started)return h;const op=lv()>=12;const z=SD();
 return h+`<button class="sbtn17 ${op?'':'lk'}" onclick="${op?"go('seori')":"lockMsg('알 서리는 연구소장 Lv.12에 열려요')"}"><img src="${repEgg(todayNest(),3)}" alt=""><b>알 서리</b><span>${op?`오늘 ${left()}/3${z.found?' · 발견 1':''}`:`${lockArt()} ${levelArt(12)}`}</span></button>`};

// ---------- 메인 던전 승리 → 가끔 야생 둥지 발견 ----------
const _eb=window.endBattle;window.endBattle=function(win){const main=B&&!B.def&&!B.over;const lured=typeof LURE!=='undefined'&&LURE>0;const r=_eb.apply(this,arguments);
 try{if(main&&win){const z=SD();if(!z.found&&Math.random()<(B.k===10?.12:.04)*(lured?2:1)){const a=CH[B.c-1].a[0];const d=B.c<=5?'쉬움':B.c<=10?'보통':'어려움';const mlv=Math.max(10,(typeof stageLv==='function'?stageLv(B.c,B.k,B.d):30)+3);
   z.found={a,d,mlv,c:B.c,until:Date.now()+864e5};save(true);setTimeout(()=>foundPop(z.found),S.auto?0:900)}}}catch(e){console.warn(e)}
 return r};
function foundPop(f){if(!f||SCENE!=='battle')return;const m=mother(f.a);document.querySelectorAll('.fd17m').forEach(x=>x.remove());
 const md=document.createElement('div');md.className='modal fd17m';md.innerHTML=`<div class="fd17">
 <b class="fh17">야생 둥지 발견!</b><span class="fs17">${f.c}장 ${esc(CH[f.c-1].n)} 근처에서 ${f.a} 둥지를 찾았어요</span>
 <div class="fa17"><span class="ff17"></span><img class="fm17" src="${img(m.id)}" alt=""><img class="fe17" src="${repEgg(f.a,1)}" alt=""></div>
 <b class="fn17">${ai(f.a,30)} 어미 ${esc(m.n)} · Lv.${f.mlv}</b>
 <span class="fx17">오늘 서리 횟수를 쓰지 않아요 · 24시간 뒤에 사라져요</span>
 <div class="fb17"><button class="btn" onclick="this.closest('.modal').remove()">나중에</button><button class="btn gold" onclick="this.closest('.modal').remove();closeModal();stopBattle&&stopBattle();seoriFoundGo()">지금 서리하기</button></div></div>`;
 if(S.auto){toast(`야생 ${f.a} 둥지 발견! · 던전 입구 알 서리에서 24시간 안에`);return}
 document.getElementById('game').appendChild(md)}
if(typeof DGN!=='undefined'&&DGN[0])DGN[0].d='1~15장 · 이지~헬 · 이기면 가끔 야생 둥지를 찾아요';
// 포획이 없어졌으니 유인 향은 야생 둥지 발견 2배로
window.useLure=useLure=function(){if(IT('유인 향')<1)return;itAdd('유인 향',-1);LURE+=10;save(true);toast('유인 향 사용! 다음 메인 승리 10번 동안 야생 둥지 발견 2배');go('bag',undefined,true)};
const fixTxt=root=>{if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/포획/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/포획 기회 ?2배/g,'야생 둥지 발견 2배').replace(/포획 기회 [\d.]+%/g,'야생 둥지 발견 4%').replace(/드래곤을 포획해요/g,'야생 둥지를 찾아요')}};
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(x=>{if(x.nodeType===1&&/포획/.test(x.textContent))fixTxt(x)})}).observe(document.getElementById('game')||document.body,{childList:true,subtree:true});
window.SEORI17={NEST,DIFF,oddsOf,todayNest};
})();
