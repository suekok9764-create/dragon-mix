// ======================= 12: 전투 생동감 (Claude, 2026-12-02) =======================
// 숨쉬는 대기 동작 · 달려드는 공격 · 속성색 궤적 · 크게 튀는 피해 숫자 · 늦게 줄어드는 체력바
// 시전자 머리 위 스킬 이름 · 필살기 컷인(화면 어둡게 + 흔들림) · 쓰러질 때 연출
(function(){
const AC12=(typeof AC!=='undefined'&&AC)||{};
const col=u=>AC12[u&&u.sp&&u.sp.a]||'#ffffff';
const spd=()=>Math.max(1,(typeof S!=='undefined'&&S&&S.speed)||1);
const field=()=>document.getElementById('field');
const unitEl=u=>u&&document.getElementById(u.id);
const add=(f,html,ms)=>{const d=document.createElement('div');d.innerHTML=html;const n=d.firstElementChild;f.appendChild(n);setTimeout(()=>n.remove(),ms/spd()+60);return n};
let CUR=null,CURS=null;

// 속도에 맞춰 연출 길이 줄이기
const setBs=()=>{const f=field();if(f)f.style.setProperty('--bs',(1/spd()).toFixed(3))};

// ---- 대기 동작: 숨쉬듯 위아래로 (유닛마다 박자 다르게) ----
const idle=()=>{const f=field();if(!f)return;setBs();f.querySelectorAll(':scope>div[id^="u"] .body>img').forEach((im,i)=>{if(im.dataset.i12)return;im.dataset.i12=1;im.classList.add('idle12');im.style.animationDelay=(-(i*0.37)%2.4).toFixed(2)+'s'})};
if(typeof post7==='function')post7('battle',()=>{setTimeout(idle,60);setTimeout(idle,600)});

// ---- 행동: 시전자 강조 + 달려들기 ----
const _act=window.act;window.act=act=function(u){
 CUR=u;CURS=null;
 const el=unitEl(u);if(el){el.classList.remove('turn12');void el.offsetWidth;el.classList.add('turn12');setTimeout(()=>el.classList.remove('turn12'),520/spd())}
 try{return _act.apply(this,arguments)}finally{CUR=null;CURS=null;idle()}};

// ---- 스킬 이름: 시전자 머리 위 · 필살기는 컷인 ----
window.showName=showName=function(u,n,ult){const f=field();if(!f)return;CURS={n,ult};const c=col(u);
 const x=u.px!=null?u.px:(u.side==='a'?380:900),y=Math.max(70,(u.py!=null?u.py:200)-34);
 const e=add(f,`<div class="sk12 ${ult?'ult':''}" style="left:${x}px;top:${y}px;--c:${c}"><i></i><b>${esc(n)}</b></div>`,1100);
 if(ult)cutIn(u,n,c)};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
function cutIn(u,n,c){const f=field();if(!f)return;const g=document.getElementById('game');
 const src=(unitEl(u)&&unitEl(u).querySelector('.body>img')||{}).src||'';const L=u.side==='a';
 add(f,`<div class="ci12 ${L?'l':'r'}" style="--c:${c}"><div class="ci12b"></div>${src?`<img src="${src}" alt="">`:''}<div class="ci12t"><small>필살기</small><b>${esc(n)}</b></div></div>`,900);
 f.classList.remove('shk12');void f.offsetWidth;f.classList.add('shk12')}

// ---- 맞을 때: 공격자에서 대상까지 속성색 궤적 ----
const _imp=window.impact;window.impact=impact=function(t,b,crit,weak){
 const f=field();const u=CUR;
 if(f&&u&&u!==t&&u.px!=null&&t.px!=null&&u.side!==t.side){
  const ue=unitEl(u),te=unitEl(t);const ub=ue&&ue.querySelector('.body'),tb=te&&te.querySelector('.body');
  const x1=u.px,y1=u.py+(ub?ub.offsetTop+ub.offsetHeight*.5:80),x2=t.px,y2=t.py+(tb?tb.offsetTop+tb.offsetHeight*.5:80);
  const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),ang=Math.atan2(dy,dx)*180/Math.PI;const c=col(u);const big=!!(CURS);
  add(f,`<div class="tr12 ${big?'big':''}" style="left:${x1}px;top:${y1}px;width:${len}px;--a:${ang}deg;--c:${c}"></div>`,380);
  add(f,`<div class="hb12" style="left:${x2}px;top:${y2}px;--c:${c}"></div>`,420)}
 return _imp.apply(this,arguments)};

// ---- 피해 숫자: 더 크게, 튀어 오르게, 겹치지 않게 ----
const lanes=new WeakMap();
const _ft=window.floatTxt;window.floatTxt=floatTxt=function(u,t,c,big){const f=field();const before=f?f.lastElementChild:null;_ft.apply(this,arguments);if(!f)return;const e=f.lastElementChild;if(!e||e===before||!e.classList.contains('float'))return;
 const now=performance.now();let L=lanes.get(u)||{t:0,k:0};L.k=now-L.t<450/spd()?(L.k+1)%4:0;L.t=now;lanes.set(u,L);
 const sz=parseFloat(e.style.fontSize)||20;e.style.fontSize=Math.round(sz*1.4)+'px';e.style.top=(parseFloat(e.style.top)-L.k*30)+'px';e.style.left=(u.px!=null?u.px+(L.k%2?24:-24):parseFloat(e.style.left))+'px';
 e.classList.add('f12');if(big)e.classList.add('big12');if(/^\+/.test(t))e.classList.add('heal12')};

// ---- 체력바: 흰 잔상이 늦게 따라 줄어듦 ----
const _rh=window.refreshHp;window.refreshHp=refreshHp=function(u){_rh.apply(this,arguments);const el=unitEl(u);if(!el)return;const b=el.querySelector('.hpb');if(!b)return;
 let lag=b.parentElement.querySelector('.lag12');if(!lag){b.parentElement.style.position='relative';lag=document.createElement('div');lag.className='lag12';b.parentElement.insertBefore(lag,b);b.style.position='relative'}
 const p=Math.max(0,u.hp/u.max*100);const cur=parseFloat(lag.style.width);if(isNaN(cur)||p>cur){lag.style.transition='none';lag.style.width=p+'%'}else{lag.style.transition=`width ${0.45/spd()}s ease-in ${0.32/spd()}s`;lag.style.width=p+'%'}};

// ---- 쓰러질 때 ----
const _dr=window.dmgRaw;window.dmgRaw=dmgRaw=function(t,dmg){const was=t.alive;const r=_dr.apply(this,arguments);
 if(was&&!t.alive){const el=unitEl(t);const f=field();if(el){el.classList.add('die12')}
  if(f&&t.px!=null){const b=el&&el.querySelector('.body');const y=t.py+(b?b.offsetTop+b.offsetHeight*.55:80);add(f,`<div class="ko12" style="left:${t.px}px;top:${y}px;--c:${col(t)}"></div>`,700)}}
 return r};
// ---- 수동 전투: 차례인 드래곤 빛나게 ----
setInterval(()=>{if(typeof SCENE==='undefined'||SCENE!=='battle'||typeof B==='undefined'||!B)return;const w=B.wait11;document.querySelectorAll('#field .wait12').forEach(e=>{if(!w||e.id!==w.id)e.classList.remove('wait12')});if(w){const e=unitEl(w);e&&e.classList.add('wait12')}},150);
})();
