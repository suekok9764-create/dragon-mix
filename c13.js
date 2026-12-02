// ======================= 13: 턴제 정리 · 속도 완화 · 마루 형제 · 손조작 전투 (Claude, 2026-12-02) =======================
(function(){
if(typeof DR==='undefined')return;
// ---------------------------------------------------------------------------------------------
// 1) 스킬 쿨타임을 턴으로 다시 설계 (초를 그대로 바꾸지 않고 슬롯·세기에 맞춰)
//    스킬/스킬1: 2턴(원래 3초 이상·강한 것 3턴) · 스킬2: 3~4턴 · 필살기: 4~6턴
//    처음 쓸 수 있는 때: 스킬 1번째 턴 · 스킬2 1번째 턴 · 필살기 (쿨−2)번째 턴
// ---------------------------------------------------------------------------------------------
const secOf=k=>parseFloat(k[3])||0;
const strong=t=>{const m=t.match(/(물공|마공)\s*(\d+)%/);const v=m?+m[2]:0;return (/적 전체/.test(t)&&v>=150)||v>=280};
function cdTurn(k){const s=secOf(k),t=k[2]||'';
 if(k[0]==='필살기')return s<=8?4:s<=12?5:6;
 if(k[0]==='스킬 2')return Math.min(4,(s>=5?4:3)+(strong(t)&&s<5?1:0));
 return Math.min(3,(s>=3?3:2)+(strong(t)&&s<3?1:0))}
const firstTurn=(k,cd)=>k[0]==='필살기'?Math.max(2,cd-2):k[0]==='스킬 2'?1:0;
// 글 속 "초"를 턴으로 (의미에 맞게)
const durT=(n,ctrl)=>{const t=n<=2?1:n<=4?2:n<=7?3:4;return ctrl?Math.min(2,t):t};
const everyT=n=>Math.max(2,Math.round(n/1.5));
function conv(str){if(!str||typeof str!=='string'||!/초/.test(str))return str;
 return str
  .replace(/(\d+(?:\.\d+)?)초마다/g,(_,n)=>`자신의 ${everyT(+n)}턴마다`)
  .replace(/(쿨(?:타임)?\s*[−-])\s*(\d+(?:\.\d+)?)초/g,(_,a,n)=>`${a}${+n>=4?2:1}턴`)
  .replace(/(\d+(?:\.\d+)?)초\s*뒤/g,(_,n)=>`${Math.max(1,Math.round(+n/1.5))}턴 뒤`)
  .replace(/(\d+(?:\.\d+)?)초에 걸쳐/g,(_,n)=>`${durT(+n)}턴에 걸쳐`)
  .replace(/(\d+(?:\.\d+)?)초에\s*(\d+)번/g,(_,n,c)=>`${durT(+n)}턴에 ${c}번`)
  .replace(/(기절|수면|침묵|행동 지연|빙결)\s*(\d+(?:\.\d+)?)초/g,(_,w,n)=>`${w} ${durT(+n,1)}턴`)
  .replace(/(\d+(?:\.\d+)?)초\s*(기절|수면|침묵|행동 지연|빙결)/g,(_,n,w)=>`${durT(+n,1)}턴 ${w}`)
  .replace(/(\d+(?:\.\d+)?)초간/g,(_,n)=>`${durT(+n)}턴간`)
  .replace(/(\d+(?:\.\d+)?)초/g,(_,n)=>`${durT(+n)}턴`)}
window.conv13=conv;
const MARU=new Set();
for(const sp of DR){
 sp.skT=sp.sk.map(k=>k[0]==='기본 공격'?0:cdTurn(k));
 sp.sk.forEach((k,i)=>{if(k[0]!=='기본 공격'){k[3]=sp.skT[i]+'턴'}k[2]=conv(k[2]);if(k[0]==='기본 공격')k[3]=conv(k[3])});
 if(sp.p)sp.p[1]=conv(sp.p[1]);if(sp.ld)sp.ld[1]=conv(sp.ld[1]);
 if(sp.t==='4성 영웅+'&&/마루$/.test(sp.n)&&/마루 형제/.test(sp.ds||'')){sp.mr=1;MARU.add(sp.id)}
}
// 마루 형제 공통 패시브 설명 (패시브 글 뒤에)
const MRTXT='【마루 형제의 유대】 파티에 마루 형제 2마리: 형제 전 능력치 +10% · 3마리: +15%, 형제가 스킬을 쓰면 다른 형제가 따라 공격(60%) · 4마리: +22%, 형제 스킬 쿨타임 −1턴, 형제가 쓰러지면 남은 형제 공격 +15%';
for(const sp of DR)if(sp.mr&&sp.p&&!sp.p[1].includes('마루 형제의 유대'))sp.p[1]+=' '+MRTXT;

// parseSkill: 기절은 "기절 N턴"에서 읽기
const _ps=parseSkill;window.parseSkill=parseSkill=function(k,sp){const s=_ps.apply(this,arguments);const e=s.text||'';const m=e.match(/기절\s*(\d+)턴|(\d+)턴\s*기절/);s.stunT=m?+(m[1]||m[2]):(s.stun?1:0);s.stun=s.stunT;return s};
// 유닛 만들 때 턴 쿨타임 미리 넣기
const _mk=mkUnit;window.mkUnit=mkUnit=function(sid,lv,side,d,boss){const u=_mk.apply(this,arguments);const sp=byId[sid];
 u.skills.forEach(s=>{if(s.slot==='기본 공격')return;const i=sp.sk.findIndex(k=>k[1]===s.name);const cd=(i>=0&&sp.skT[i])||2;s.cdT=Math.max(1,cd-((u.cdr||0)>=.2&&cd>=4?1:0));s.lt=firstTurn(sp.sk[i]||['스킬'],cd)});
 u.stT={};return u};

// ---------------------------------------------------------------------------------------------
// 2) 상태이상도 턴으로: 자기 차례가 올 때 줄어듦
//    기절 N턴(차례를 건너뜀) · 화상 2턴(차례마다 최대 체력 5%) · 중독 3턴(4%) · 감속 2턴(속도 −30%)
// ---------------------------------------------------------------------------------------------
const STN={stun:['기절','#fab005'],burn:['화상','#ff6b6b'],poison:['중독','#9775fa'],slow:['감속','#4dabf7']};
const STD={burn:2,poison:3,slow:2};
const _sa=window.stApply;window.stApply=stApply=function(u,t,k,dur,basic,chance){const had={...t.st};_sa.apply(this,arguments);
 if(t.st[k]!==undefined&&t.st[k]!==had[k]){const n=k==='stun'?Math.max(1,Math.round(+dur||1)):STD[k]||2;const T=t.stT||(t.stT={});T[k]=Math.max(T[k]||0,Math.max(1,Math.round(n*(1-(t.stDur||0)))));
  if(k==='slow')t.st.slow=1e9;else delete t.st[k];refreshSt(t)}};
window.refreshSt=refreshSt=function(u){const el=document.getElementById(u.id);if(!el)return;const box=el.querySelector('.stt');if(!box)return;const T=u.stT||{};
 box.innerHTML=Object.keys(T).filter(k=>T[k]>0).map(k=>`<span class="st13" style="background:${STN[k]?STN[k][1]:'#888'}">${STN[k]?STN[k][0]:k}<b>${T[k]}</b></span>`).join('')};
// 차례 시작 처리: 지속 피해 → 기절이면 건너뜀 · 턴 줄이기. true면 이번 차례 행동 못함
function turnStart(u){const T=u.stT||(u.stT={});let skip=false;
 if(T.burn>0&&u.alive){dmgRaw(u,u.max*.05,'#ff922b');T.burn--}
 if(T.poison>0&&u.alive){dmgRaw(u,u.max*.04,'#b197fc');T.poison--}
 if(!u.alive)skip=true;
 else if(T.stun>0){T.stun--;skip=true;floatTxt(u,'기절','#fab005',true)}
 if(T.slow>0){T.slow--;if(T.slow<=0)delete u.st.slow}
 for(const k in T)if(T[k]<=0)delete T[k];refreshSt(u);return skip}

// ---------------------------------------------------------------------------------------------
// 3) 속도 차이 줄이기: 행동 간격 = 1.9 × 400 ÷ (400 + 속도)  (예전 2.4 × 200 ÷ (200 + 속도))
//    속도 150이면 예전과 같고, 빠른 쪽과 느린 쪽 차이가 1.7배 → 1.4배 정도로
// ---------------------------------------------------------------------------------------------
const gap=u=>1.9*400/(400+u.s[5]);
const _st=window.step;window.step=step=function(dt){if(typeof B==='undefined'||!B||B.over)return _st.apply(this,arguments);
 if(B.turn13){const u=B.turn13;if(!u.alive||!man()){B.turn13=null;panel(null);if(u.alive&&!man()){u._go13=true;act(u)}}else dt=0}
 const all=[...B.allies,...B.enemies];const pre=all.map(u=>u.next);const r=_st.call(this,dt);
 all.forEach((u,i)=>{if(u.next>pre[i]+1e-6)u.next=gap(u)});return r};

// ---------------------------------------------------------------------------------------------
// 4) 마루 형제의 유대 (전투 시작 때)
// ---------------------------------------------------------------------------------------------
const _al=window.applyLeader;window.applyLeader=applyLeader=function(){const r=_al.apply(this,arguments);try{maru()}catch(e){}return r};
function maru(){if(!B||!B.allies)return;const bro=B.allies.filter(u=>u.sp.mr);const n=bro.length;B.mr13=n;if(n<2)return;
 const k=n>=4?.22:n===3?.15:.10;bro.forEach(u=>{u.s=u.s.map((v,i)=>v*(1+k));u.max*=1+k;u.hp=u.max;if(n>=4)u.skills.forEach(s=>{if(s.cdT)s.cdT=Math.max(1,s.cdT-1);if(s.lt)s.lt=Math.max(0,s.lt-1)})})}
const isBro=u=>u&&u.side==='a'&&u.sp.mr&&(B.mr13||0)>=2;
function broFollow(u){if((B.mr13||0)<3)return;const mates=B.allies.filter(x=>x!==u&&x.alive&&x.sp.mr);const foes=B.enemies.filter(x=>x.alive);if(!mates.length||!foes.length)return;
 const m=mates[Math.floor(Math.random()*mates.length)],t=foes.sort((a,b)=>a.hp-b.hp)[0];floatTxt(m,'형제 협공!','#ffd76a',true);
 setTimeout(()=>{if(!t.alive||!m.alive||B.over)return;const el=document.getElementById(m.id);const b=el&&el.querySelector('.body');if(b){b.classList.remove('lunge-r');void b.offsetWidth;b.classList.add('lunge-r')}
  if(typeof hitOnce==='function')hitOnce(m,t,m.skills[0],.6,'협공 ')},260/Math.max(1,S.speed||1))}
function broFall(t){if(!B||(B.mr13||0)<4||!t.sp.mr||t.side!=='a'||t._mrFell)return;t._mrFell=1;B.allies.filter(x=>x.alive&&x.sp.mr).forEach(x=>{x.s[1]*=1.15;x.s[3]*=1.15;floatTxt(x,'형제의 분노! 공격 +15%','#ff8787',true)})}
const _dr=window.dmgRaw;window.dmgRaw=dmgRaw=function(t){const was=t.alive;const r=_dr.apply(this,arguments);if(was&&!t.alive)broFall(t);return r};

// ---------------------------------------------------------------------------------------------
// 5) 손조작 전투 (자동 스킬 OFF) — 서머너즈 워처럼
//    내 드래곤 차례마다 멈춤 · 오른쪽에 그 드래곤 스킬과 패시브 · 스킬 한 번 = 고르기, 빠르게 두 번 = 설명
//    상대(회복이면 아군)를 누르면 그 대상에게 사용 · 말풍선은 아무 곳이나 누르면 닫힘
// ---------------------------------------------------------------------------------------------
const man=()=>S.askill===false;
window.man13=man;
const nb=u=>u.skills.filter(s=>s.slot!=='기본 공격');
const readyIn=s=>Math.max(0,(s.lt||0)-1);            // 이번 차례 기준 남은 턴 (0이면 지금 사용 가능)
let SEL=null,LASTTAP={k:null,t:0};
const _act=window.act;window.act=act=function(u){
 if(!B||!u||B.over)return _act.apply(this,arguments);
 if(!u._go13){ if(turnStart(u))return; }            // 차례 시작 (기절이면 여기서 끝)
 if(u.side==='a'&&man()&&!u._go13&&u.alive){B.turn13=u;SEL={u,s:u.skills[0]};panel(u);return}
 const go=u._go13;u._go13=false;
 // 고른 대상만 맞도록 (단일 대상 스킬)
 let hidden=[];const s=u.forced||null;
 if(go&&u.tgt13&&u.tgt13.alive){const sk=s||u.skills[0];if(!sk.all&&!sk.two&&!sk.heal){hidden=(u.side==='a'?B.enemies:B.allies).filter(x=>x!==u.tgt13&&x.alive);hidden.forEach(x=>x.alive=false)}}
 let r;try{r=_act.apply(this,arguments)}finally{hidden.forEach(x=>{x.alive=true});u.tgt13=null}
 if(window._usedSk13===u){window._usedSk13=null;if(isBro(u))broFollow(u)}
 return r};
// 스킬 이름이 뜨면 = 스킬을 쓴 것
const _sn=window.showName;window.showName=showName=function(u){window._usedSk13=u;return _sn.apply(this,arguments)};

function doTurn(u,s,t){if(!B||B.turn13!==u)return;B.turn13=null;panel(null);
 if(s&&s.slot!=='기본 공격'){u.forced=s;u.queued=null}else{u.forced=null;u.skip11=true}
 u.tgt13=t||null;u._go13=true;act(u);if(typeof updSkillbar==='function')updSkillbar()}
window.doTurn13=doTurn;

function esc13(s){return String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]))}
function iconOf(u,s){const ix=u.sp.sk.findIndex(k=>k[1]===s.name);const art=ix>=0&&typeof skArt==='function'?skArt(u.sp.id,'k'+ix,72):'';return art||`<b class="ski13">${esc13(s.name.slice(0,2))}</b>`}
function panel(u){document.querySelectorAll('.mp13,.tgm13').forEach(x=>x.remove());document.querySelectorAll('#field .me13').forEach(x=>x.classList.remove('me13'));
 const g=document.getElementById('game');if(!g)return;g.classList.toggle('man13',!!(B&&man()));
 if(!u){marks(null);return}
 const el=document.getElementById(u.id);if(el)el.classList.add('me13');
 const ix=k=>u.sp.sk.findIndex(x=>x[1]===k.name);
 const p=document.createElement('div');p.className='mp13';
 p.innerHTML=`${u.sp.p?`<button class="sk13 ps" data-p="1">${typeof skBadge==='function'?skBadge(u.sp.id,'p',40,'linear-gradient(135deg,#d0bfff,#7048e8)'):'<b class="ski13">P</b>'}<span>패시브</span></button>`:''}${u.skills.map((s,j)=>{const w=readyIn(s),basic=s.slot==='기본 공격';const ok=basic||w===0;return `<button class="sk13 ${basic?'b':''} ${s.slot==='필살기'?'u':''} ${ok?'':'cd'} ${SEL&&SEL.s===s?'on':''}" data-j="${j}">${iconOf(u,s)}<span>${basic?'기본':s.slot==='필살기'?'필살기':'스킬'}</span>${ok?'':`<em>${w}<small>턴</small></em>`}</button>`}).join('')}`;
 g.appendChild(p);
 p.querySelectorAll('.sk13').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();
  if(b.dataset.p){bubble(b,`<b>패시브 · ${esc13(u.sp.p[0])}</b><span>${esc13(u.sp.p[1])}</span>`);return}
  const s=u.skills[+b.dataset.j];const now=Date.now();const dbl=LASTTAP.k===s&&now-LASTTAP.t<330;LASTTAP={k:s,t:now};
  if(dbl){const k=u.sp.sk[ix(s)]||[s.slot,s.name,s.text,''];bubble(b,`<b>${esc13(s.name)}</b><small>${esc13(k[0])}${k[0]!=='기본 공격'?` · 쿨타임 ${esc13(k[3])}`:''}</small><span>${esc13(k[2])}${k[0]==='기본 공격'&&k[3]&&k[3]!=='—'?' · '+esc13(k[3]):''}</span>`);return}
  if(s.slot!=='기본 공격'&&readyIn(s)>0){clearTimeout(window._cdt13);window._cdt13=setTimeout(()=>{if(LASTTAP.t===now&&!document.querySelector('.bb13'))toast(`${readyIn(s)}턴 뒤에 쓸 수 있어요`)},340);return}
  SEL={u,s};p.querySelectorAll('.sk13').forEach(x=>x.classList.toggle('on',x===b));marks(u)}));
 marks(u)}
// 고를 수 있는 대상 표시 (단일 공격: 상대 · 전체 공격: 상대 모두 · 회복/보호막: 아군)
function marks(u){document.querySelectorAll('#field .tg13').forEach(x=>x.classList.remove('tg13','all13'));if(!u||!SEL)return;const s=SEL.s;
 const L=(s.heal||(s.mult<=0))?B.allies.filter(x=>x.alive):B.enemies.filter(x=>x.alive);
 L.forEach(x=>{const e=document.getElementById(x.id);if(e){e.classList.add('tg13');if(s.all)e.classList.add('all13')}})}
// 전투 화면에서 대상 누르기
document.addEventListener('click',e=>{if(typeof B==='undefined'||!B||!B.turn13||SCENE!=='battle')return;const el=e.target.closest&&e.target.closest('#field>div[id^="u"]');if(!el||!el.classList.contains('tg13'))return;
 const all=[...B.allies,...B.enemies];const t=all.find(x=>x.id===el.id);if(!t)return;e.stopPropagation();doTurn(B.turn13,SEL&&SEL.s,t.side!==B.turn13.side?t:null)},true);

// 말풍선 (아무 곳이나 누르면 닫힘 · 닫는 그 터치는 다른 동작을 하지 않음)
function bubble(anchor,html){document.querySelectorAll('.bb13').forEach(x=>x.remove());const g=document.getElementById('game');const r=box10(anchor);
 const p=document.createElement('div');p.className='bb13';p.innerHTML=html;g.appendChild(p);
 const GW=g.offsetWidth||1280,GH=g.offsetHeight||720;const pw=p.offsetWidth,ph=p.offsetHeight;
 const R0=box10(anchor.closest('.mp13')||anchor);let x=R0.l-pw-14,y=r.t+r.h/2-ph/2,side='l';if(x<8){x=r.r+14;side='r'}if(x+pw>GW-8){x=Math.max(8,Math.min(GW-pw-8,r.l+r.w/2-pw/2));y=r.b+12;side='b';if(y+ph>GH-8){y=r.t-ph-12;side='t'}}
 y=Math.max(8,Math.min(GH-ph-8,y));if(side==='l'){const R=box10(anchor.closest('.mp13')||anchor);p.style.left='auto';p.style.right=(GW-(R.l-14))+'px'}else p.style.left=x+'px';p.style.top=y+'px';p.dataset.s=side;
 setTimeout(()=>{const off=ev=>{p.remove();document.removeEventListener('pointerdown',off,true);ev.stopPropagation();ev.preventDefault();const swallow=c=>{c.stopPropagation();c.preventDefault();document.removeEventListener('click',swallow,true)};document.addEventListener('click',swallow,true);setTimeout(()=>document.removeEventListener('click',swallow,true),400)};document.addEventListener('pointerdown',off,true)},0)}
window.bubble13=bubble;

// ---------------------------------------------------------------------------------------------
// 6) 리더 스킬: 왼쪽 위 작은 왕관 · 조건부면 효과 받는 드래곤 얼굴 · 누르면 말풍선 / 얼굴 누르면 그 드래곤 반짝
// ---------------------------------------------------------------------------------------------
function leaderUi(){if(SCENE!=='battle'||typeof B==='undefined'||!B||!B.allies)return;const g=document.getElementById('game');if(!g||g.querySelector('.ld13'))return;
 const L=B.allies[0];if(!L||!L.sp.ld)return;const sp=L.sp;let eff=[];try{eff=ldParse(sp)}catch(e){}
 const cond=eff.some(e=>e.who&&(e.who.a||e.who.r)||e.grp);
 const who=cond?B.allies.filter(u=>eff.some(e=>{if(e.grp)return u.sp[e.grp];if(e.who.a)return u.sp.a===e.who.a;if(e.who.r)return u.sp.r===e.who.r;return true})):[];
 const d=document.createElement('div');d.className='ld13';
 d.innerHTML=`<button class="ldc13" aria-label="리더 스킬"><img src="img/ui7/i_crown.webp" alt=""></button>${who.map(u=>`<button class="ldf13" data-id="${u.id}"><img src="${faceImg(u.sp.id)}" alt=""></button>`).join('')}${B.mr13>=2?`<span class="mr13">마루 형제 ×${B.mr13}</span>`:''}`;
 g.appendChild(d);
 d.querySelector('.ldc13').onclick=e=>{e.stopPropagation();bubble(e.currentTarget,`<b>👑 리더 스킬 · ${esc13(sp.ld[0])}</b><span>${esc13(sp.ld[1])}</span>${cond?`<small>얼굴이 보이는 드래곤만 효과를 받아요</small>`:''}`)};
 d.querySelectorAll('.ldf13').forEach(b=>b.onclick=e=>{e.stopPropagation();const u=B.allies.find(x=>x.id===b.dataset.id);const el=u&&document.getElementById(u.id);if(!el)return;el.classList.remove('hl13');void el.offsetWidth;el.classList.add('hl13');floatTxt(u,u.sp.n,'#ffd76a',true);setTimeout(()=>el.classList.remove('hl13'),1400)});
 const m=d.querySelector('.mr13');if(m)m.onclick=e=>{e.stopPropagation();bubble(m,`<b>마루 형제의 유대 · ${B.mr13}마리</b><span>${esc13(MRTXT.replace('【마루 형제의 유대】 ',''))}</span>`)};}
setInterval(()=>{try{leaderUi();if(typeof B!=='undefined'&&B&&SCENE==='battle'){const g=document.getElementById('game');g&&g.classList.toggle('man13',man());if(B.turn13&&!document.querySelector('.mp13'))panel(B.turn13)}else{const g=document.getElementById('game');g&&g.classList.remove('man13')}}catch(e){}},300);
// 자동/손조작 바꾸면 바로 반영
if(typeof post7==='function')post7('battle',()=>{document.querySelectorAll('.ld13').forEach(x=>x.remove());setTimeout(leaderUi,50);if(B&&B.turn13)setTimeout(()=>panel(B.turn13),60)});
})();
// ---------- 믹스 5~6성: 6성+ × 6성+ 태초 0.1% 기준으로 전체 정리 (12-02) ----------
// 태초 ÷3 · 6성+ ×0.75 · 6성 ×0.9 (6성 부모 조합) → 줄어든 만큼 5성+로
if(typeof MIX56!=='undefined')Object.assign(MIX56,{"5x5":[30,25,35,9.7,0.3,0,0],"5x5+":[25,24,39,11.42,0.5,0.08,0],"5+x5":[20,22,43,14.08,0.7,0.22,0],"5+x5+":[15,20,46.7,16.2,1.5,0.6,0],"5x6":[0,25,54.992,17.455,1.8,0.75,0.003],"5x6+":[0,15,61.477,19.685,2.7,1.13,0.008],"5+x6":[0,16,62.285,18.56,2.25,0.9,0.005],"5+x6+":[0,12,60.962,21.925,3.6,1.5,0.013],"6x5":[0,15,63.288,18.558,2.25,0.9,0.004],"6x5+":[0,13,61.777,20.795,3.15,1.27,0.008],"6x6":[0,10,57.925,24.4,5.4,2.25,0.025],"6x6+":[0,6,57.88,25.88,7.2,3,0.04],"6+x5":[0,5,69.37,20.85,3.42,1.35,0.01],"6+x5+":[0,4,67.147,23.065,4.05,1.72,0.018],"6+x6":[0,2,59.35,27.12,8.1,3.38,0.05],"6+x6+":[0,0,56.7,28.8,9.9,4.5,0.1]});
