// ======================= 20: 자동 전투 설정 · 반복 현황 (시안 ②) (Claude, 2026-12-03) =======================
// 메인 던전 전투의 "반복" 버튼 → 설정 창(몇 번 · 다 이기면 · 속도 · 멈춤 조건) → 전투 중 위쪽에 반복 현황
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const X='img/ui4/close.webp';
const R=()=>S.rep20;
let OPT=null;
function openSet(){if(!B||B.def)return;const ch=CH[B.c-1];OPT=OPT||Object.assign({n:10,next:false,sp:Math.max(2,S.speed||1),stopLose:true,stopMax:false},S.rep20o||{});
 document.querySelectorAll('.as20m').forEach(x=>x.remove());const m=document.createElement('div');m.className='modal as20m';m.onclick=e=>{if(e.target===m)m.remove()};
 const draw=()=>{const g=typeof stageGold==='function'?stageGold(B.c,B.k,B.d):0;const runs=OPT.n>0?OPT.n:0;const sec=75/OPT.sp;
  const ch2=(k,v,t)=>`<button class="ch20 ${OPT[k]===v?'on':''}" data-k="${k}" data-v="${v}">${t}</button>`;
  const tg=(k,t)=>`<button class="tg20 ${OPT[k]?'on':''}" data-t="${k}"><i></i>${t}</button>`;
  m.innerHTML=`<div class="as20"><button class="x20" aria-label="닫기"><img src="${X}" alt=""></button>
  <div class="ah20"><b>자동 전투</b><span>맡겨 두면 알아서 싸워요</span></div>
  <div class="ar20"><span>어디서</span><div>${ai(ch.a[0],30)}<b>${B.c}장 ${esc(ch.n)} · ${B.k===10?'보스':B.k+'스테이지'}</b></div></div>
  <div class="ar20"><span>몇 번</span><div>${[[5,'5번'],[10,'10번'],[30,'30번'],[50,'50번'],[0,'끝없이']].map(([v,t])=>ch2('n',v,t)).join('')}</div></div>
  <div class="ar20"><span>다 이기면</span><div>${ch2('next',false,'같은 곳 계속')}${ch2('next',true,'다음 스테이지로')}</div></div>
  <div class="ar20"><span>전투 속도</span><div>${[1,2,3].map(v=>ch2('sp',v,'×'+v)).join('')}</div></div>
  <div class="ar20 top"><span>이럴 땐 멈춤</span><div class="tgs20">${tg('stopLose','3번 연속 지면')}${tg('stopMax','모두 최고 레벨이면')}</div></div>
  <div class="ex20"><span>예상</span><b>${runs?runs+'판 · 약 '+Math.max(1,Math.round(runs*sec/60))+'분':'멈출 때까지'}</b>${runs?`<b>골드 약 ${fmt(g*runs)}</b>`:''}<small>지면 3번째에 한 스테이지 아래로</small></div>
  <button class="btn gold st20">자동 전투 시작</button></div>`;
  m.querySelector('.x20').onclick=()=>m.remove();
  m.querySelectorAll('.ch20').forEach(b=>b.onclick=()=>{const k=b.dataset.k;let v=b.dataset.v;v=v==='true'?true:v==='false'?false:+v;OPT[k]=v;draw()});
  m.querySelectorAll('.tg20').forEach(b=>b.onclick=()=>{OPT[b.dataset.t]=!OPT[b.dataset.t];draw()});
  m.querySelector('.st20').onclick=()=>{S.rep20o=Object.assign({},OPT);S.rep20={n:OPT.n,next:OPT.next,stopLose:OPT.stopLose,stopMax:OPT.stopMax,done:0,w:0,l:0,cl:0,g0:S.gold,h0:S.hour};
   if(typeof setSpeed==='function')setSpeed(OPT.sp);else S.speed=OPT.sp;S.auto=true;save();m.remove();panel();const rb=repBtn();if(rb){rb.className='btn green';rb.textContent='반복 ON'}toast('자동 전투 시작')}};
 draw();document.getElementById('game').appendChild(m)}

function stop(msg){S.auto=false;const r=R();S.rep20=null;save();panel();if(msg)toast(msg);const b=repBtn();if(b){b.className='btn gray';b.textContent='반복 OFF'}}
window.autoSet20=()=>openSet();
window.autoStop20=()=>{const r=R();stop(r?`반복 멈춤 · ${r.w}승 ${r.l}패 · 골드 +${fmt(Math.max(0,S.gold-r.g0))}`:'')};
function panel(){document.querySelectorAll('.ap20').forEach(x=>x.remove());const r=R();if(!r||!S.auto||!B||B.def||SCENE!=='battle')return;const f=document.querySelector('#game .scene');if(!f)return;
 const cur=Math.min(r.done+1,r.n||r.done+1);const p=r.n?Math.min(100,r.done/r.n*100):100;
 const d=document.createElement('div');d.className='ap20';d.innerHTML=`<b>자동 반복</b><span class="n20">${r.n?`${cur} / ${r.n}판`:`${cur}판째`}</span><span class="bar20"><i style="width:${p}%"></i></span><span class="g20"><img src="${UI('gold')}" alt="">+${fmt(Math.max(0,S.gold-r.g0))}</span><span class="wl20">${r.w}승 ${r.l}패</span><button onclick="autoStop20()">멈추기</button>`;f.appendChild(d)}
const repBtn=()=>[...document.querySelectorAll('#game .scene button')].find(b=>/^반복 (ON|OFF)$/.test(b.textContent.trim()));
if(typeof post7==='function')post7('battle',()=>setTimeout(()=>{if(!B||B.def)return;const b=repBtn();if(b){b.removeAttribute('onclick');b.onclick=e=>{e.stopPropagation();if(S.auto){autoStop20()}else openSet()}}panel()},90));
// 끝날 때 집계 (마지막 판이면 원래 자동 재시작 전에 끔)
const _eb=window.endBattle;window.endBattle=function(win){const main=B&&!B.def&&!B.over;const r=R();let msg='';
 if(main&&S.auto&&r){r.done++;if(win){r.w++;r.cl=0}else{r.l++;r.cl++}r.lastWin=!!win;r.last=[B.c,B.k];
  if(r.n&&r.done>=r.n)msg=`자동 전투 끝 · ${r.w}승 ${r.l}패`;else if(r.stopLose&&r.cl>=3)msg='3번 연속 져서 멈췄어요';
  if(msg)S.auto=false}
 const out=_eb.apply(this,arguments);
 try{if(main&&r){if(!msg&&r.stopMax&&B.party.every(d=>d.lv>=100)){msg='모두 최고 레벨이라 멈췄어요';S.auto=false}
  if(msg){msg+=` · 골드 +${fmt(Math.max(0,S.gold-r.g0))}`;S.rep20=null;save();setTimeout(()=>toast(msg),400)}}}catch(e){}
 return out};
// 다음 스테이지로
const _sb=window.startBattle;window.startBattle=startBattle=function(c,k,auto){const r=R();
 if(auto&&r&&r.next&&r.lastWin&&r.last&&r.last[0]===c&&r.last[1]===k){if(k<10)k++;else if(typeof CH!=='undefined'&&CH[c]){c++;k=1}r.lastWin=false}
 return _sb.call(this,c,k,auto)};
})();
