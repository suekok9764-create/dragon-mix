// ======================= 10: 겹침 정리 (Claude, 2026-12-02) =======================
(function(){
const Z=()=>{const g=document.getElementById('game');return parseFloat(g&&g.style.zoom)||1};
const box=e=>{const g=document.getElementById('game').getBoundingClientRect(),r=e.getBoundingClientRect(),z=Z();return {l:(r.left-g.left)/z,t:(r.top-g.top)/z,w:r.width/z,h:r.height/z,b:(r.bottom-g.top)/z,r:(r.right-g.left)/z}};
window.box10=box;

// ---------- 메인 왼쪽 줄: 프로필(·파티 편성) → 출석 → 채팅 순서로 겹치지 않게 쌓기 ----------
function stackLeft(){if(SCENE!=='main')return;const sc=document.querySelector('#game .scene');if(!sc)return;
 const att=sc.querySelector('.attb7'),chat=sc.querySelector('.mchat'),prof=sc.querySelector('.mprof'),pc=sc.querySelector('.home-party-control');if(!prof)return;
 const P=box(prof),C=pc&&box(pc);const pcBelow=C&&C.t>=P.b-2&&C.l<300;
 const setChat=y=>{if(chat){chat.style.setProperty('top',y+'px','important');chat.style.setProperty('bottom','auto','important')}};
 if(pcBelow){ // 좁은 화면: 파티 편성이 프로필 아래 → 출석은 파티 편성 오른쪽, 채팅은 파티 편성 아래
  const cw=chat?box(chat).w:0;
  if(att){att.style.left=Math.round(Math.max(C.r,cw)+14)+"px";att.style.top=Math.round(P.b+10)+"px"}
  setChat(Math.round(C.b+14));
 }else{ // 넓은 화면: 프로필 아래 출석, 그 아래 채팅
  let y=Math.max(P.b,C&&C.l<300?C.b:0)+10;
  if(att){att.style.left='';att.style.top=Math.round(y)+'px';y=box(att).b+14}
  setChat(Math.round(y));
 }}
post7('main',()=>{stackLeft();setTimeout(stackLeft,60)});
addEventListener('resize',()=>setTimeout(stackLeft,400));

// ---------- 메인 광장 시설 이름표가 위쪽 메뉴 판 밑에 깔려 반쯤 보이지 않게 ----------
const HUD='.mprof,.home-party-control,.home-resources,.attb7,.mchat,.mguide,.mhunt,.mnet,.mbar,.home-zoom,.mmail,.mpost,#chtag';
const hit=(a,b)=>Math.min(a.r,b.r)-Math.max(a.l,b.l)>1&&Math.min(a.b,b.b)-Math.max(a.t,b.t)>1;
function labels(){if(SCENE!=='main')return;const sc=document.querySelector('#game .scene');if(!sc)return;
 const hud=[...sc.querySelectorAll(HUD)].concat([...sc.querySelectorAll('button,div')].filter(e=>/우편/.test(e.textContent)&&e.textContent.length<12&&getComputedStyle(e).position==='absolute')).map(box);
 sc.querySelectorAll('.home-facility>b,.home-facility>small').forEach(l=>{l.style.visibility='';const b=box(l);if(hud.some(h=>hit(h,b)))l.style.visibility='hidden'})}
let raf=0;const later=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;labels()})};
post7('main',()=>{setTimeout(labels,80);const m=document.getElementById('mmap');if(m)m.addEventListener('scroll',later,{passive:true})});

// ---------- 전투 준비: 파티 칸 레벨을 그림 오른쪽 아래로 (칸 아래 줄 대신) ----------
post7('prep',()=>{document.querySelectorAll('#game .pslot.pc2').forEach(c=>{const inf=c.parentElement.querySelector('.pinfo');const b=inf&&inf.querySelector('b');if(b&&!c.querySelector('.plv10')&&/^Lv\.\d+$/.test(b.textContent.trim())){c.insertAdjacentHTML('beforeend',`<div class="plv10">${b.textContent.trim()}</div>`)}})});

// ---------- 어망 빠른 창: 아래 "‹ 어망으로 / ‹ 내 물고기 / 닫기" 대신 오른쪽 위 X 하나 (누르면 이전 창으로) ----------
if(typeof nqDraw==='function'){
 const _nqd=nqDraw;
 nqDraw=function(){if(NQ._cur&&NQ._cur!==NQ.tab&&!NQ._back)(NQ.hist=NQ.hist||[]).push(NQ._cur);NQ._back=false;NQ._cur=NQ.tab;_nqd.apply(this,arguments);
  const m=document.querySelector('.nqm'),p=m&&m.querySelector('.nqp');if(!p)return;
  p.querySelectorAll('.net-dismiss,.nqx').forEach(b=>b.remove());
  p.querySelectorAll('.nqbtns button').forEach(b=>{if(/^‹/.test(b.textContent.trim()))b.remove()});
  p.querySelectorAll('.nqbtns').forEach(b=>{if(!b.children.length)b.remove()});
  const x=document.createElement('button');x.className='x7 nqx10';x.setAttribute('aria-label','닫기');x.textContent='✕';
  x.onclick=e=>{e.stopPropagation();const h=NQ.hist||[];if(h.length){NQ._back=true;NQ.tab=h.pop();nqDraw()}else m.remove()};p.prepend(x)};
 const _nq=window.netQuick;window.netQuick=function(){NQ.hist=[];NQ._cur=null;return _nq.apply(this,arguments)};
}

// ---------- 드래곤 상세 · 촉매 탭: "가진 촉매" 목록을 오른쪽 칸 아래로 (아래 버튼 줄에 깔리지 않게) ----------
function catMove(){if(SCENE!=='detail')return;const sc=document.querySelector('#game .scene .glass .scroll');if(!sc)return;const L=sc.querySelector(':scope>.clist');if(!L)return;
 const head=L.previousElementSibling,top=sc.firstElementChild;const col=top&&top.children[1];if(!col||col===L)return;
 if(head&&/가진/.test(head.textContent)){head.style.marginTop='2px';col.appendChild(head)}col.appendChild(L)}
post7('detail',()=>{catMove();setTimeout(catMove,30)});

// ---------- 알림 문구: 창 버튼을 가리지 않게 빈 곳에, 여러 개는 위아래로 나란히 ----------
const LVRE=/^Lv\.(\d+)(?:~(\d+))? 보상이 우편함에 도착했어요$/;
function tbox(){const g=document.getElementById('game');if(!g)return null;let c=g.querySelector('#toast10');if(!c){c=document.createElement('div');c.id='toast10';g.appendChild(c)}else if(c!==g.lastElementChild)g.appendChild(c);return c}
function place(c){const g=document.getElementById('game');const H=720,W=g.offsetWidth||1280;
 const ms=[...g.querySelectorAll('.modal')].filter(m=>m.offsetParent!==null);
 const th=c.offsetHeight||48;let top=H-110-th; // 창이 없으면 원래 자리(아래쪽)
 if(ms.length){const m=ms[ms.length-1];const inner=[...m.children].filter(x=>x.offsetWidth>0).map(box).sort((a,b)=>b.w*b.h-a.w*a.h)[0];
  if(inner&&inner.w<W-4){ // 창 바깥 빈칸: 위 → 아래 → 맨 위
   if(inner.t-th-10>=4)top=inner.t-th-8;else if(H-inner.b-th-10>=4)top=inner.b+8;else top=6}
  else top=6}
 c.style.top=Math.round(Math.max(4,top))+'px'}
window.toast=toast=function(t){t=String(t);const c=tbox();if(!c)return;
 let lv=LVRE.exec(t),el=null;
 for(const x of c.children){if(x.dataset.t===t){el=x;break}
  const m=lv&&LVRE.exec(x.dataset.t);if(m){const a=Math.min(+m[1],+lv[1]),b=Math.max(+(m[2]||m[1]),+(lv[2]||lv[1]));t=`Lv.${a}${a===b?'':'~'+b} 보상이 우편함에 도착했어요`;el=x;break}}
 if(!el){el=document.createElement('div');el.className='toast10';c.appendChild(el);while(c.children.length>3)c.firstElementChild.remove()}
 el.dataset.t=t;el.textContent=t;el.classList.remove('bye');clearTimeout(el._t);clearTimeout(el._r);
 el._t=setTimeout(()=>el.classList.add('bye'),2300);el._r=setTimeout(()=>{el.remove();if(c.children.length)place(c)},2650);
 place(c)};
const st=document.createElement('style');st.textContent=`
#toast10{position:absolute;left:0;right:0;z-index:150;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none}
#toast10:empty{display:none}
.toast10{background:rgba(10,14,34,.94);border:1.5px solid #ffffff55;padding:10px 20px;border-radius:14px;font-weight:800;font-size:20px;color:#fff;white-space:nowrap;animation:toast10 .25s ease-out;transition:opacity .3s}
.toast10.bye{opacity:0}
@keyframes toast10{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`;document.head.appendChild(st);

})();
