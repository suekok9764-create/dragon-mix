// ======================= 15: 전투 연출 · 믹스 반응 · 상성표 (Claude, 2026-12-03) =======================
// 1) 행동하는 드래곤 강조(원 대신 화살표) · 적이 노리는 대상도 화살표
// 2) 체력바: 우리 팀 초록 · 적 빨강 (금테)
// 3) 드래곤 그림 조금 크게
// 4) 상태 아이콘(화상·기절 등) + 묻힌 속성 표시
// 5) 믹스 반응: 스킬로 맞은 적에 속성이 묻고, 다른 짝 속성으로 때리면 반응이 터짐
// 6) 상성표 창 (전투 화면 위 "상성" 버튼)
(function(){
if(typeof IMGM!=='undefined'){IMGM.D001=[560,550,164629];IMGM.D002=[560,559,198005]}
const EL15={불:'fire',물:'water',풀:'grass',바람:'wind',바위:'rock',전기:'elec',빛:'light',어둠:'dark'};
const elImg=a=>`img/elements/${EL15[a]||'all'}.webp`;
const spd=()=>Math.max(1,(typeof S!=='undefined'&&S&&S.speed)||1);
const field=()=>document.getElementById('field');
const unitEl=u=>u&&document.getElementById(u.id);

// ---------- 반응표 ----------
// [묻힌/때린 속성 쌍(순서 상관없음), 이름, 피해 배수, 효과, 색, 설명]
const RX15=[
 [['풀','불'],'연소',1.5,'burn','#ff8a5a','피해 1.5배 · 화상 2턴'],
 [['빛','어둠'],'일식',1.7,'none','#ffe9a0','피해 1.7배 · 묻음이 1턴만 가요'],
 [['바람','불'],'불바람',1.2,'spread','#ffb36b','피해 1.2배 · 옆 적에게 60% 번짐'],
 [['바람','바위'],'낙석',1.3,'stun','#e0b07a','피해 1.3배 · 25% 확률 1턴 기절'],
 [['물','전기'],'감전',1.3,'stun','#ffd43b','피해 1.3배 · 25% 확률 1턴 기절'],
 [['물','불'],'증기',1.2,'weak','#7ac4ff','피해 1.2배 · 적 공격력 10% 내림'],
 [['바위','물'],'진흙',1.2,'slow','#c9a27a','피해 1.2배 · 감속 2턴'],
 [['물','풀'],'성장',1.0,'heal','#7dffb0','아군 전체 체력 6% 회복'],
 [['전기','바위'],'방전',1.2,'shield','#ffe08a','피해 1.2배 · 아군 보호막'],
];
window.RX15=RX15;
const rxOf=(a,b)=>RX15.find(r=>(r[0][0]===a&&r[0][1]===b)||(r[0][0]===b&&r[0][1]===a));

// ---------- 상태 아이콘 + 묻음 ----------
const STI={burn:['img/ui15/b_burn.webp','화상'],stun:['img/ui15/b_silence.webp','기절']};
const STT={poison:['중독','#9775fa'],slow:['감속','#4dabf7']};
const _rs=window.refreshSt;
window.refreshSt=refreshSt=function(u){
 const el=unitEl(u);if(!el)return;const box=el.querySelector('.stt');if(!box)return;const T=u.stT||{};
 let h=Object.keys(T).filter(k=>T[k]>0).map(k=>STI[k]?`<span class="sti15" title="${STI[k][1]}"><img src="${STI[k][0]}" alt="${STI[k][1]}"><b>${T[k]}</b></span>`:`<span class="st13" style="background:${(STT[k]||['',''])[1]||'#888'}">${(STT[k]||[k])[0]}<b>${T[k]}</b></span>`).join('');
 if(u.st15)h=`<span class="stn15" style="--c:${(typeof AC!=='undefined'&&AC[u.st15.a])||'#fff'}" title="${u.st15.a} 묻음"><img src="${elImg(u.st15.a)}" alt=""><b>${u.st15.t}</b></span>`+h;
 if(u.weak15)h+=`<span class="sti15" title="공격력 내림"><img src="img/ui15/b_atk.webp" alt="" style="filter:hue-rotate(150deg) saturate(1.4)"><b>↓</b></span>`;
 box.innerHTML=h};

// ---------- 행동 중인 드래곤 추적 ----------
let CUR=null,SK=false,INRX=false;
// 스킬 이름표가 다른 드래곤 이름표를 가리면 위쪽 빈 줄로 올림
const hit=(a,b)=>!(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top);
const _sn=window.showName;window.showName=showName=function(u){if(u===CUR)SK=true;const r=_sn.apply(this,arguments);
 try{const f=field();const e=f&&[...f.querySelectorAll('.sk12')].pop();if(e&&typeof B!=='undefined'&&B){
  const er=e.getBoundingClientRect();const tags=[...B.allies,...B.enemies].filter(x=>x!==u).map(x=>unitEl(x)).filter(Boolean).flatMap(el=>[el.lastElementChild,el.firstElementChild]);
  if(tags.some(t=>t&&hit(er,t.getBoundingClientRect())))e.style.top='132px'}}catch(_){}
 return r};
const _act=window.act;window.act=act=function(u){
 if(u&&!u._go13&&u.st15){u.st15.t--;if(u.st15.t<=0)delete u.st15;try{refreshSt(u)}catch(e){}}
 if(u&&!u._go13&&u.rxcd15>0)u.rxcd15--;
 const pc=CUR,ps=SK;CUR=u;SK=false;
 const el=unitEl(u);if(el){el.classList.remove('act15');void el.offsetWidth;el.classList.add('act15');setTimeout(()=>el.classList.remove('act15'),700/spd())}
 try{return _act.apply(this,arguments)}finally{CUR=pc;SK=ps}};

// ---------- 반응 배너 ----------
function banner(t,r){const f=field();if(!f||t.px==null)return;const d=document.createElement('div');d.className='rx15';d.style.cssText=`left:${t.px}px;top:${Math.max(60,t.py-40)}px;--c:${r[4]}`;
 d.innerHTML=`<img src="${elImg(r[0][0])}" alt=""><i>+</i><img src="${elImg(r[0][1])}" alt=""><b>${r[1]}!</b>`;f.appendChild(d);setTimeout(()=>d.remove(),1300/spd()+80);
 f.classList.remove('rxf15');void f.offsetWidth;f.classList.add('rxf15')}

// ---------- 피해 처리: 저항 표시 · 반응 · 묻힘 ----------
const _dr=window.dmgRaw;window.dmgRaw=dmgRaw=function(t,dmg,color,pre){
 let A=arguments;try{const u=CUR;if(!INRX&&u&&t&&u.side!==t.side&&!pre&&color!=='#ff922b'&&aff(u.sp.a,t.sp.a)<1){A=[...arguments];A[3]='저항 ';A[2]='#c3c9e0'}}catch(e){}
 const r=_dr.apply(this,A);
 try{
  const u=CUR;if(INRX||!u||!t||u.side===t.side||color==='#ff922b'||!(dmg>0)||typeof B==='undefined'||!B)return r;
  const ua=u.sp.a;
  if(t.st15&&t.st15.a!==ua&&!(t.boss&&t.rxcd15>0)){
   const rx=rxOf(t.st15.a,ua);
   if(rx){delete t.st15;banner(t,rx);INRX=true;
    try{
     if(rx[2]>1&&t.alive)_dr.call(this,t,dmg*(rx[2]-1),rx[4],rx[1]+' ',false,true);
     const T=t.stT||(t.stT={});
     if(rx[3]==='burn'&&t.alive){T.burn=Math.max(T.burn||0,2)}
     if(rx[3]==='stun'&&t.alive&&Math.random()<.25){T.stun=Math.max(T.stun||0,1)}
     if(rx[3]==='slow'&&t.alive){T.slow=Math.max(T.slow||0,2);t.st.slow=1e9}
     if(rx[3]==='weak'&&!t.weak15){t.weak15=1;t.s=t.s.map((v,i)=>i===1||i===3?v*.9:v)}
     const foes=(t.side==='e'?B.enemies:B.allies).filter(x=>x.alive&&x!==t);
     if(rx[3]==='spread'&&foes.length){const o=foes[Math.floor(Math.random()*foes.length)];_dr.call(this,o,dmg*.6,rx[4],'번짐 ',false,false);if(o.alive){o.st15={a:'불',t:2};refreshSt(o)}}
     const mates=(u.side==='a'?B.allies:B.enemies).filter(x=>x.alive);
     if(rx[3]==='heal')mates.forEach(x=>{const h=x.max*.06;x.hp=Math.min(x.max,x.hp+h);floatTxt(x,'+'+fmt(h),'#5BE36B');refreshHp(x)});
     if(rx[3]==='shield')mates.forEach(x=>{x.shield=(x.shield||0)+x.max*.05;floatTxt(x,'보호막','#ffe08a')});
     if(t.boss)t.rxcd15=2;
    }finally{INRX=false}
    refreshSt(t);return r}
  }
  if(SK&&t.alive){t.st15={a:ua,t:(ua==='빛'||ua==='어둠')?1:2};refreshSt(t)}
 }catch(e){console.warn(e)}
 return r};

// ---------- 드래곤 조금 크게 ----------
// 키운 만큼 위로 올려서 이름표가 아래 스킬칸에 가리지 않게
const hOf=s=>+(/height:(\d+)px/.exec(s)||[0,0])[1];
const _uh=window.unitHtml;window.unitHtml=unitHtml=function(u,p){const o=isz;
 const a=u.boss?[170,300,260]:[118,200,165];let up=0;try{up=hOf(o(u.sp,a[0]*1.12,a[1]*1.12,a[2]*1.12))-hOf(o(u.sp,...a))}catch(e){}
 window.isz=isz=(sp,a,b,c)=>o(sp,a*1.12,b*1.12,c*1.12);try{return _uh.call(this,u,[p[0],p[1]-up])}finally{window.isz=isz=o}};

// ---------- 피해 숫자 겹치지 않게: 떠 있는 숫자 위로 차곡차곡 ----------
const FL=new WeakMap();
const _ft=window.floatTxt;window.floatTxt=floatTxt=function(u,t){const f=field();const before=f?f.lastElementChild:null;const r=_ft.apply(this,arguments);
 try{const e=f&&f.lastElementChild;if(!e||e===before||!e.classList.contains('float')||u.px==null)return r;
  const now=performance.now();const L=(FL.get(u)||[]).filter(x=>x.until>now&&x.el.isConnected);
  const h=Math.max(30,(parseFloat(e.style.fontSize)||28)*1.15);const top=u.py+40-L.reduce((s,x)=>s+x.h,0);
  e.style.top=top+'px';e.style.left=u.px+'px';L.push({el:e,h,until:now+700/spd()});FL.set(u,L)}catch(_){}
 return r};

// ---------- 우리/적 구분 · 체력바 색 ----------
function tagSides(){if(typeof B==='undefined'||!B)return;B.allies.forEach(u=>{const e=unitEl(u);e&&e.classList.add('a15')});B.enemies.forEach(u=>{const e=unitEl(u);e&&e.classList.add('e15')})}
const _du=window.drawUnits;window.drawUnits=drawUnits=function(){const r=_du.apply(this,arguments);tagSides();try{[...B.allies,...B.enemies].forEach(u=>{refreshHp(u);refreshSt(u)})}catch(e){}return r};
const _rh=window.refreshHp;window.refreshHp=refreshHp=function(u){const r=_rh.apply(this,arguments);const el=unitEl(u);const b=el&&el.querySelector('.hpb');if(b)b.style.background='';return r};

// ---------- 상성표 ----------
const BASE=['불','물','풀','바람','바위','전기'];
window.openAff15=function(){document.querySelectorAll('.aff15m').forEach(x=>x.remove());
 const row=a=>{const s=BASE.filter(b=>(AFF[a]||{})[b]>1),w=BASE.filter(b=>(AFF[b]||{})[a]>1);
  return `<div class="afr15"><span class="afa15"><img src="${elImg(a)}" alt=""><b>${a}</b></span><span class="afs15"><em>강해요</em>${s.map(b=>`<img src="${elImg(b)}" alt="${b}" title="${b}">`).join('')}</span><span class="afw15"><em>약해요</em>${w.map(b=>`<img src="${elImg(b)}" alt="${b}" title="${b}">`).join('')}</span></div>`};
 const rx=RX15.map(r=>`<div class="rxr15" style="--c:${r[4]}"><span><img src="${elImg(r[0][0])}" alt=""><i>+</i><img src="${elImg(r[0][1])}" alt=""></span><b>${r[1]}</b><small>${r[5]}</small></div>`).join('');
 const m=document.createElement('div');m.className='modal aff15m';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="aff15"><button class="x15" onclick="this.closest('.aff15m').remove()" aria-label="닫기"><img src="img/ui4/close.webp" alt=""></button>
 <div class="aff15c"><h3>속성 상성</h3>${BASE.map(row).join('')}
 <div class="afr15 ld15"><span class="afa15"><img src="${elImg('빛')}" alt=""><img src="${elImg('어둠')}" alt=""><b>빛·어둠</b></span><small>6속성 모두에게 1.2배 · 빛과 어둠끼리는 서로 1.5배</small></div>
 <p>강한 속성 1.2배 · 약한 속성 0.8배</p></div>
 <div class="aff15c"><h3>믹스 반응</h3><p class="rxh15">스킬로 맞은 적에게 속성이 묻어요 · 다른 짝 속성으로 때리면 터져요</p>${rx}<p>보스는 반응을 맞으면 2턴 쉬어요</p></div></div>`;
 document.getElementById('game').appendChild(m)};
if(typeof post7==='function')post7('battle',()=>{setTimeout(()=>{tagSides();const top=document.querySelector('#game .scene button.btn[onclick^="setSpeed(1)"]')||[...document.querySelectorAll('#game button')].find(b=>/^×1$/.test(b.textContent.trim()));
 if(top&&!document.querySelector('.affb15')){const b=document.createElement('button');b.className='btn gray affb15';b.textContent='상성';b.onclick=openAff15;top.parentElement.insertBefore(b,top)}},80)});

// ---------- 메인 광장: 시설 이름표가 버튼·창에 깔리거나 붙으면 숨김 (출석 버튼 위치 바뀐 것 반영) ----------
const HUD15='.mprof,.home-party-control,.home-resources,.attb7,.att14,.mmail,.mchat,.mguide,.mhunt,.mnet,.mbar,.home-zoom,.mpost,#chtag,.home-party-row';
function labels15(){if(typeof SCENE==='undefined'||SCENE!=='main')return;const sc=document.querySelector('#game .scene');if(!sc)return;
 const bx=e=>{const r=e.getBoundingClientRect();return{l:r.left-4,t:r.top-4,r:r.right+4,b:r.bottom+4,w:r.width}};
 const hud=[...sc.querySelectorAll(HUD15)].map(bx).filter(b=>b.w>0);
 sc.querySelectorAll('.home-facility>b,.home-facility>small').forEach(l=>{l.style.visibility='';const r=l.getBoundingClientRect();const b={l:r.left,t:r.top,r:r.right,b:r.bottom};
  if(hud.some(h=>Math.min(h.r,b.r)>Math.max(h.l,b.l)&&Math.min(h.b,b.b)>Math.max(h.t,b.t)))l.style.visibility='hidden'})}
if(typeof post7==='function')post7('main',()=>{[120,400,1000,2000].forEach(t=>setTimeout(labels15,t));const m=document.getElementById('mmap');if(m)m.addEventListener('scroll',()=>requestAnimationFrame(labels15),{passive:true})});
addEventListener('resize',()=>setTimeout(labels15,500));

// ---------- 느낌표 알림: "!" 글자 배지를 느낌표 그림으로 ----------
function excl15(){document.querySelectorAll('#game i').forEach(e=>{if(!e.children.length&&e.textContent.trim()==='!')e.classList.add('ex15')})}
if(typeof post7==='function')post7('main',()=>{setTimeout(excl15,50);setTimeout(excl15,600)});
})();
