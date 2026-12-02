// ======================= 11: 1레벨 능력치 등급 → 자질 → 성장치 (Claude, 2026-12-02) =======================
// 시트 "능력치 등급 확률" ①②③ 기준.
// · 능력치마다 1레벨 등급(F~SS)을 알 등급별 확률로 뽑음. 등급 범위 = 그 드래곤 B급 기준값의 ±2% (B 98~102%, 한 등급 4%)
// · 자질 = 여섯 능력치 처음 값 총합이 같은 별 등급 안에서 몇 등인지로 정함 (③ 확률과 같게) · 각성 전 최고 S (1~3성 A)
// · 믹스: 능력치마다 두 부모 1레벨 등급 평균 기준, 70%는 4칸 아래까지 · 30%는 2칸 아래까지 보장
(function(){
const gi=g=>Math.max(0,G.indexOf(g==='EX'?'SSS':(g||'F')));
const LG=['F','E','D','C','B','A','S','S+','SS'];
const tk=t=>LOWT(t)?'1~3성':t.replace(/ .*?(\+?)$/,'$1').replace(/^(\d성).*?(\+?)$/,'$1$2');
window.tierKey11=tk;
const cen=g=>1+(g-4)*.04;
const sOf=r=>1+((r||1)-1)*2/3;           // 저장값 → 실제 배율 (c9과 같은 방식)
const rOf=s=>1+(s-1)*1.5;
window.lvG11=r=>Math.max(0,Math.min(8,Math.round((sOf(r)-1)/.04)+4)); // 1레벨 등급 번호 0(F)~8(SS)
window.lvGName11=r=>LG[lvG11(r)];
window.lvBand11=(g)=>[Math.round((cen(g)-.02)*100),Math.round((cen(g)+.02)*100)];
const wroll=w=>{const s=w.reduce((a,b)=>a+b,0);let x=Math.random()*s;for(let i=0;i<w.length;i++){x-=w[i];if(x<0)return i}return 4};
// 자질 = 여섯 능력치 1레벨 값 평균의 등급 (능력치 등급과 같은 칸: B 98~102%, 한 칸 4%) · 각성 전 최고 S (1~3성 A)
const ZP3={"1~3성":[10,15,30,30,14,1,0],"4성":[5,12,34,30,16,2,1],"4성+":[4,11,23,38,20,2.5,1.5],"5성":[.1,5,22.9,35,30,5,2],"5성+":[.05,3.5,20.95,37,30,6,2.5],"6성":[0,2,20,35,33,7,3],"6성+":[0,1,15,37.5,35,8,3.5],"7성":[0,.5,5.5,39,40,10,5]};
window.ZP311=ZP3;
const OFF=[[-2,8],[-1,24],[0,36],[1,24],[2,8]];       // 자질 등급에서 능력치마다 얼마나 흩어지는지
const capZ=(sp,aw)=>aw?8:LOWT(sp.t)?5:6;
const minG=k=>/^[67]성/.test(k)?1:0;                  // 6성 이상은 1레벨 F 없음
window.avgPct11=r=>r.reduce((a,v)=>a+sOf(v)*100,0)/6;
window.zjOf11=(sp,r,aw)=>{const a=avgPct11(r);const z=Math.round((a/100-1)/.04)+4;return G[Math.max(0,Math.min(capZ(sp,aw),z))]};
const rollZ=k=>wroll(ZP3[k]||ZP3['4성']);
const rollOff=()=>{let x=Math.random()*100;for(const[o,w]of OFF){x-=w;if(x<0)return o}return 0};
// 자질 등급 z를 먼저 정하고, 능력치 여섯 개를 그 주변으로 뽑음 → 평균이 z칸에 들어올 때까지 다시 뽑기
const statsFor=(k,z,each)=>{let best=null;for(let t=0;t<400;t++){const gs=ST.map((_,i)=>{let g=Math.max(minG(k),Math.min(8,z+rollOff()));return each?each(g,i):g});
  const r=gs.map(g=>rOf(cen(g)+(Math.random()-.5)*.04));const zz=Math.round((avgPct11(r)/100-1)/.04)+4;best=r;if(zz===z||each)return r}return best};
// 각 별 등급의 능력치 하나 확률 (확률표용)
window.statMarg11=k=>{const out=Array(9).fill(0);const zp=ZP3[k];const tot=zp.reduce((a,b)=>a+b,0);zp.forEach((pz,z)=>{for(const[o,w]of OFF){const g=Math.max(minG(k),Math.min(8,z+o));out[g]+=pz/tot*w}});return out};
const _mk=makeEgg;
makeEgg=function(sid,opt={}){let e=_mk.apply(this,arguments);if(!e)return e;const sp=byId[e.sid||sid];if(!sp)return e;const k=tk(sp.t);
 let P=null,reag=[],avgZ=-1;
 if(opt.parents&&typeof MIXP!=='undefined'){const A=byUid(MIXP.a),Bd=byUid(MIXP.b);if(A&&Bd&&A.r&&Bd.r){P=ST.map((_,i)=>Math.round((lvG11(A.r[i])+lvG11(Bd.r[i]))/2));avgZ=Math.round((gi(A.g)+gi(Bd.g))/2);reag=(typeof MIXOPT!=='undefined'&&MIXOPT.reag)||[]}}
 const reFl=avgZ<0||avgZ<=3?4:avgZ<=5?5:6;
 const cap=opt.cap!=null?Math.min(8,Math.max(0,opt.cap-2)):8, fl0=opt.floor?opt.floor.map(f=>Math.min(8,Math.max(0,f-2))):null;
 const each=(P||reag.length||fl0||opt.center>1||opt.cap!=null)?(g,i)=>{
   if(opt.center>1&&Math.random()<.3)g=Math.max(g,Math.max(minG(k),Math.min(8,rollZ(k)+rollOff())));
   if(P){const X=Math.random()<.3?P[i]-2:P[i]-4;g=Math.max(g,X)}
   if(reag.includes(i))g=Math.max(g,reFl);
   if(fl0)g=Math.max(g,fl0[i]);return Math.max(0,Math.min(cap,g))}:null;
 const one=()=>statsFor(k,rollZ(k),each);
 let r=one(),z=zjOf11(sp,r);
 if(opt.minComp!=null){for(let n=0;n<3000&&gi(z)<opt.minComp;n++){r=one();z=zjOf11(sp,r)}}
 e.r=r;e.comp=e.g=z;e.v11=2;return e};
// 예전 드래곤·알: 지금 자질은 그대로 두고(S 넘으면 S, 1~3성은 A) 1레벨 능력치를 새 규칙으로 다시 뽑아 평균이 자질 칸에 맞게
const remake=o=>{const sp=byId[o.sid];if(!sp||!o.r)return false;const aw=(o.aw||0)>0;let z=gi(o.g);z=Math.min(z,capZ(sp,aw));
  o.r=statsFor(tk(sp.t),z,null);const zz=zjOf11(sp,o.r,aw);o.g=zz;if(o.comp!==undefined||true)o.comp=zz;o.v11=2;if(o.acc!==undefined&&typeof ensureAcc==='function'){}return true};
window.remake11=remake;

const fix=()=>{if(typeof S==='undefined'||!S||!S.dragons)return setTimeout(fix,400);if(S.mig11===2)return;let n=0;S.dragons.forEach(d=>{if(d.v11!==2&&remake(d))n++});(S.eggs||[]).forEach(e=>{if(e.v11!==2&&remake(e))n++});(S.slots||[]).forEach(s=>{if(s&&s.egg&&s.egg.v11!==2&&remake(s.egg))n++});S.mig11=2;if(typeof save==='function')save(true);if(n&&typeof SCENE!=='undefined'&&SCENE&&typeof go==='function'&&!document.querySelector('#game .modal'))go(SCENE,typeof LASTARG7!=='undefined'?LASTARG7:undefined,true)};fix();setInterval(()=>{if(typeof S!=='undefined'&&S&&S.dragons&&S.mig11!==2)fix()},3000);
// ---------- 드래곤 상세 능력치 표: "1레벨" 칸 (처음 등급 · 값 · 누르면 등급 범위) ----------
const LGN=['F','E','D','C','B','A','S','S+','SS'];
window.lv1Info11=(d,i)=>{const sp=byId[d.sid];const g=lvG11(d.r[i]);const s=1+((d.r[i]||1)-1)*2/3;const L=sp.l[i];const b=lvBand11(g);
 const R=x=>L<80?Math.round(x*10)/10:Math.round(x);return {g:LGN[g],v:R(L*s),lo:R(L*b[0]/100),hi:R(L*b[1]/100),mid:R(L*(1+(g-4)*.04))}};
window.lv1Pop11=(el,uid,i)=>{const d=byUid(uid);if(!d)return;const I=lv1Info11(d,i);document.querySelectorAll('.pop11').forEach(x=>x.remove());
 const g=document.getElementById('game'),r=box10(el);const p=document.createElement('div');p.className='pop11';
 p.innerHTML=`<b>${ST[i]} 1레벨 ${I.g}급</b><span>이 개체 <em>${I.v}</em></span><span>${I.g}급 범위 ${I.lo}~${I.hi} · 대표 ${I.mid}</span>`;
 g.appendChild(p);const pw=p.offsetWidth,ph=p.offsetHeight;let x=r.l+r.w/2-pw/2,y=r.t-ph-8;if(y<6)y=r.b+8;x=Math.max(6,Math.min((g.offsetWidth||1280)-pw-6,x));p.style.left=x+'px';p.style.top=y+'px';
 setTimeout(()=>{const off=e=>{if(!p.contains(e.target)){p.remove();document.removeEventListener('pointerdown',off,true)}};document.addEventListener('pointerdown',off,true)},0)};
post7('detail',(a)=>{if(DTAB!=='stat')return;const d=byUid(a||LASTARG7||'');if(!d||!d.r)return;const sc=document.querySelector('#game .scene');if(!sc)return;
 const head=sc.querySelector('.sh4');if(head&&!head.querySelector('.l11h')){const f=head.firstElementChild;f&&f.insertAdjacentHTML('afterend','<span class="l11h">1레벨</span>')}
 let i=0;sc.querySelectorAll('.sr4').forEach(row=>{if(row.querySelector('.l11'))return;const f=row.firstElementChild;if(!f)return;
  if(row.classList.contains('tot')||i>5){row.classList.add('t11');return}
  const I=lv1Info11(d,i);f.insertAdjacentHTML('afterend',`<span class="l11" onclick="event.stopPropagation();lv1Pop11(this,'${d.uid}',${i})">${gLetter(I.g,24)}<small>${I.v}</small></span>`);i++});
 sc.querySelector('.detail-stats-panel')?.classList.add('has11')});

// ---------- 메인 광장: 처음엔 늘 같은 거리(확대 1배, 단상 가운데) · 두 손가락 확대/축소 · +/- 는 자동 사냥 위 ----------
// 메인 광장: 처음 화면(가장 가깝게)이 기본 · 손가락 두 개/버튼으로 멀리만 볼 수 있음 · 들어올 때마다 다시 기본으로
setupHomePan=function(map){
 const world=map.querySelector('.home-world'),controls=map.parentElement.querySelector('.home-zoom');if(!world)return;
 const ZMAX=1.6,ZMIN=.75;let zoom=ZMIN,dragged=false;const pointers=new Map();
 const sync=()=>{if(!controls)return;controls.querySelector('[data-zoom="1"]').disabled=zoom>=ZMAX-.001;controls.querySelector('[data-zoom="-1"]').disabled=zoom<=ZMIN+.001};
 const recenter=()=>{zoom=ZMIN;world.style.zoom=ZMIN;map.scrollLeft=HOME_PLAZA_CENTER*ZMIN-map.clientWidth/2;const hasParty=map.querySelector('.home-party-row .home-caption');map.scrollTop=(HOME_LINEUP_OFFSET_Y+(hasParty?Math.max(0,832-map.clientHeight):Math.max(0,416-map.clientHeight/2)))*ZMIN;fitGap();sync()};
 // 파티 카드가 아래 메뉴·어망·퀘스트 칸과 겹치지 않게 (12px 띄우기)
 const fitGap=()=>{const sc=map.closest('.scene')||document;const caps=[...map.querySelectorAll('.home-caption')];if(!caps.length)return;
  const bottom=Math.max(...caps.map(c=>box10(c).b));const L=Math.min(...caps.map(c=>box10(c).l)),R=Math.max(...caps.map(c=>box10(c).r));
  const huds=[...sc.querySelectorAll('.mbar,.mnet,.mguide')].map(box10).filter(b=>b.w&&b.r>L&&b.l<R);if(!huds.length)return;
  const top=Math.min(...huds.map(b=>b.t));const d=bottom-(top-12);map.scrollTop+=d};
 recenter();setTimeout(recenter,60);setTimeout(recenter,400);
 const center=()=>[map.clientWidth/2,map.clientHeight/2];
 const point=e=>{const r=map.getBoundingClientRect(),[x,y]=center();const [dx,dy]=gdel(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);return [x+dx,y+dy]};
 const adjust=(v,from,to)=>{const next=Math.max(ZMIN,Math.min(ZMAX,v));if(Math.abs(next-zoom)<.0005)return;const k=next/zoom;const L=(map.scrollLeft+from[0])*k-to[0],T=(map.scrollTop+from[1])*k-to[1];world.style.zoom=next;zoom=next;map.scrollLeft=L;map.scrollTop=T;sync()};
 if(controls)controls.onclick=e=>{const b=e.target.closest('[data-zoom]');if(!b)return;const n=Number(b.dataset.zoom);if(n<0&&zoom-.125<=ZMIN)return recenter();adjust(zoom+n*.125,center(),center())};
 const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 map.addEventListener('pointerdown',e=>{if(e.button!==0||pointers.size>=2)return;pointers.set(e.pointerId,point(e));if(pointers.size===2){dragged=true;for(const id of pointers.keys())try{map.setPointerCapture(id)}catch(_){}}});
 map.addEventListener('pointermove',e=>{const old=pointers.get(e.pointerId);if(!old)return;const pos=point(e);if(!dragged&&dist(old,pos)<8)return;dragged=true;try{map.setPointerCapture(e.pointerId)}catch(_){}
  const other=[...pointers].find(([id])=>id!==e.pointerId)?.[1];
  if(other)adjust(zoom*dist(other,pos)/Math.max(1,dist(other,old)),mid(old,other),mid(pos,other));else{map.scrollLeft+=old[0]-pos[0];map.scrollTop+=old[1]-pos[1]}
  pointers.set(e.pointerId,pos)});
 const end=e=>{if(!pointers.delete(e.pointerId))return;if(dragged)window._dragged=Date.now();if(!pointers.size)dragged=false};
 map.addEventListener('pointerup',end);map.addEventListener('pointercancel',end);map.addEventListener('pointerleave',e=>{if(!map.hasPointerCapture(e.pointerId))end(e)});
 map.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();adjust(zoom*(e.deltaY>0?.92:1.08),center(),center())},{passive:false});
 ['gesturestart','gesturechange'].forEach(t=>map.addEventListener(t,e=>e.preventDefault(),{passive:false}));
};
function zoomPlace(){if(SCENE!=='main')return;const sc=document.querySelector('#game .scene');const z=sc&&sc.querySelector('.home-zoom'),h=sc&&sc.querySelector('.mhunt');if(!z||!h)return;const H=box10(h);const tp=H.t-58<260?H.b+10:H.t-58;z.style.top=Math.round(tp)+'px';z.style.right=Math.round((sc.offsetWidth||1280)-H.r)+'px'}
post7('main',()=>{setTimeout(zoomPlace,80)});addEventListener('resize',()=>setTimeout(zoomPlace,450));

// ---------- 물고기 먹이기 카드: 수량 고르기 (− 숫자 + · 막대 · 1/10/최대) · 닫기는 오른쪽 위 X ----------
{const _of=openFeedCard;openFeedCard=function(row,header,updated){_of.apply(this,arguments);
 const panel=row.closest('.nqp,.fpick');const layer=panel&&panel.querySelector('.feed-focus-layer');if(!layer||layer.dataset.q11)return;layer.dataset.q11=1;
 const sheet=layer.firstElementChild,uid=row.dataset.uid,d=byUid(uid);
 const am=sheet.querySelector('.focus-amounts');const close=sheet.querySelector('[data-focus-close]');
 if(close){close.textContent='✕';close.className='x7 fx11';close.setAttribute('aria-label','닫기');sheet.prepend(close)}
 const foot=sheet.querySelector('footer');if(foot)foot.classList.add('f11');
 am.innerHTML=`<div class="q11"><button type="button" class="q11b" data-q="-1">−</button><b class="q11n">1</b><button type="button" class="q11b" data-q="1">＋</button></div>
  <input class="q11r" type="range" min="1" max="1" value="1"><div class="q11c"><button type="button" data-qs="1">1개</button><button type="button" data-qs="10">10개</button><button type="button" data-qs="max">최대</button></div>
  <button type="button" class="q11go" data-serve="1"><b>먹이기</b><small></small></button>`;
 am.classList.add('am11');const fc=sheet.querySelector('.focus-card');if(fc)fc.after(am);
 const n=am.querySelector('.q11n'),rg=am.querySelector('.q11r'),go_=am.querySelector('.q11go');let q=1;
 const grade=()=>header.dataset.selectedFeedGrade;
 const lim=()=>{const g=grade();if(!g)return 0;return dragonFeedPlan(d,g,S.fishInv[g]||0).count};
 const draw=()=>{const L=lim();q=Math.max(L?1:0,Math.min(L,q));rg.max=Math.max(1,L);rg.value=q;rg.disabled=L<=1;n.textContent=fmt(q);go_.dataset.serve=String(q);go_.disabled=!q;
  const g=grade();if(g&&q){const p=dragonFeedPlan(d,g,q);go_.querySelector('small').textContent='+'+fmt(q*FEXP[g])+' EXP'+(p.lv>d.lv?' · Lv.'+d.lv+'→'+p.lv:'')}else go_.querySelector('small').textContent=''};
 am.addEventListener('click',e=>{const b=e.target.closest('[data-q],[data-qs]');if(!b)return;e.stopPropagation();const L=lim();if(b.dataset.q)q+=+b.dataset.q;else q=b.dataset.qs==='max'?L:Math.min(L,+b.dataset.qs);draw()});
 rg.addEventListener('input',()=>{q=+rg.value;draw()});
 // 먹인 뒤 다시 계산
 new MutationObserver(()=>draw()).observe(sheet.querySelector('.focus-fish'),{childList:true});
 draw()}}

// ---------- 획득 팝업 (드빌3 "아이템 획득!" 느낌) ----------
window.gainPop11=function(title,items,sub){document.querySelectorAll('.gp11').forEach(x=>x.remove());const g=document.getElementById('game');if(!g)return;
 const o=document.createElement('div');o.className='modal gp11';
 o.innerHTML=`<div class="gp11r"></div><div class="gp11b"><h2>${title}</h2><div class="gp11i">${items.map((it,k)=>`<div class="gp11c" style="animation-delay:${.15+k*.07}s">${it.ico}<b>${it.name}</b><i>×${fmt(it.n)}</i></div>`).join('')}</div>${sub?`<p>${sub}</p>`:''}<small>화면을 누르면 닫혀요</small></div>`;
 o.onclick=e=>{e.stopPropagation();o.remove()};g.appendChild(o)};
// ---------- 어망 창 새로 ----------
if(typeof nqDraw==='function'){
 const FGl=()=>FG;
 nqDraw=function(){const m=document.querySelector('.nqm');if(!m)return;const F=fishInit(),cap=netCap(),on=F.on!==false,full=F.n>=cap,bait=S.bait||0;
  if(NQ._cur&&NQ._cur!==NQ.tab&&!NQ._back)(NQ.hist=NQ.hist||[]).push(NQ._cur);NQ._back=false;NQ._cur=NQ.tab;
  if(NQ.tab==='inv')NQ.tab='feed';
  const sec=catchSec(F.rod),el=(Date.now()-F.t)/1000;let body='',head='';
  if(NQ.tab==='net'){
   const cards=[...FGl().filter(g=>F.f[g]).map(g=>`<div class="nc11" style="--c:${FGC[g]}">${fishIco(g,52)}<b>${g}</b><i>×${F.f[g]}</i></div>`),...Object.keys(F.it).map(nm=>`<div class="nc11">${itIco(nm,48)}<b>${nm}</b><i>×${F.it[nm]}</i></div>`)].join('');
   const st=!on?['off','■ 멈춤 · 그물을 내려 주세요']:bait<=0?['warn','⚠ 미끼가 없어요']:full?['full','⚠ 가득 찼어요 · 끌어올려 주세요']:['on',`● 낚는 중 · 다음 물고기 ${Math.max(0,Math.ceil(sec-el))}초`];
   head=`<div class="nh11"><img src="${UI('net')}"><b>어망</b><span class="st11 ${st[0]}">${st[1]}</span></div>`;
   body=`<div class="ng11">${cards||'<div class="ne11">그물이 비어 있어요</div>'}</div>
    <div class="nb11"><div class="nbar11"><i style="width:${Math.min(100,F.n/cap*100)}%"></i></div><span>${F.n} / ${cap} · 미끼 ${fmt(bait)}</span></div>
    <div class="na11">${on?`<button class="btn gold" ${F.n?'':'disabled'} onclick="nqTake()">🪝 끌어올리기</button>`:`<button class="btn gold go11" onclick="nqDrop()">🎣 그물 내리기 <em>▶</em></button>`}<button class="btn" onclick="NQ.tab='feed';NQ.sel=FG.find(g=>S.fishInv[g]>0)||null;nqDraw()">🐟 물고기 먹이기</button><button class="btn gray" onclick="document.querySelector('.nqm').remove();go('fish')">⛵ 낚시터</button></div>`;
  }else{head=feedFishHeader();body=`<div class="nqdl scroll">${feedDragonChoices(true)}</div>`}
  m.innerHTML=`<div class="glass pop nqp n11 ${NQ.tab}11"><button class="x7 nqx10" aria-label="닫기">✕</button>${head}${body}</div>`;
  m.querySelector('.nqx10').onclick=e=>{e.stopPropagation();const h=NQ.hist||[];if(h.length){NQ._back=true;NQ.tab=h.pop();nqDraw()}else m.remove()};
  if(NQ.tab==='feed')NQ.sel=showFeedGrade(m.querySelector('.feed-fish-header'),NQ.sel)};
 window.nqTake=nqTake=function(){const F=fishInit();const got=netTake();if(!got){lockMsg('그물이 비어 있어요');return}
  F.on=true;F.t=Date.now();F.fullMsg=0;save(true);NQ.welcome=false;
  const items=[...Object.keys(got.f).map(g=>({ico:fishIco(g,64),name:g+' 물고기',n:got.f[g]})),...Object.keys(got.it).map(n=>({ico:itIco(n,60),name:n,n:got.it[n]}))];
  nqDraw();gainPop11('획득!',items,'그물을 다시 내렸어요 · 계속 낚여요');const w=document.querySelector('.mnet b');if(w)w.textContent=`어망 0/${netCap()}`};
 window.nqDrop=nqDrop=function(){const F=fishInit();F.on=true;F.t=Date.now();F.fullMsg=0;save(true);toast('🎣 그물을 내렸어요 · 이제 자동으로 낚여요');nqDraw();if(SCENE==='main')go('main',undefined,true)};
 const _q=window.netQuick;window.netQuick=function(){NQ.hist=[];NQ._cur=null;NQ.tab='net';return _q.apply(this,arguments)};
 // 메인 어망 칸: 멈춰 있으면 눌러서 시작 안내
 {const _mh=SCENES.main.html;SCENES.main.html=function(){let h=_mh.apply(this,arguments);try{const F=S.fish;if(F&&F.on===false)h=h.replace(/(<button class="mnet[^"]*")/,'$1 data-off11="1"').replace(/<span>[^<]*(자동 낚시 중|미끼가 없어요|가득 찼어요[^<]*)<\/span>/,'<span>▶ 눌러서 그물 내리기</span>')}catch(e){}return h}}
}

// ---------- 전투 준비: 전투력 표시 · 목록에서 위로 끌어 파티 칸에 넣기 · 리더 스킬 말풍선 ----------
post7('prep',()=>{const sc=document.querySelector('#game .scene');if(!sc)return;
 sc.querySelectorAll('.pslot[data-uid],.pick[data-lp]').forEach(c=>{const d=byUid(c.dataset.uid||c.dataset.lp);if(!d||c.querySelector('.pw11'))return;c.insertAdjacentHTML('beforeend',`<div class="pw11">⚔ ${fmt(power(stats(d)))}</div>`)});
 // 상대 칸: 우리 칸과 같은 모양 (등급 줄을 카드 안 위쪽으로)
 sc.querySelectorAll('.pslot.en').forEach(c=>{if(c.querySelector('.ens11'))return;const inf=c.parentElement&&c.parentElement.querySelector('.pinfo');const chip=inf&&inf.firstElementChild;c.insertAdjacentHTML('afterbegin',`<div class="ens11">${chip?chip.innerHTML:''}</div>`);if(inf)inf.style.display='none'});
 // 목록 → 파티 칸 끌어 넣기
 let drag=null;
 sc.querySelectorAll('.pick[data-lp]').forEach(card=>{card.addEventListener('pointerdown',e=>{drag={card,uid:card.dataset.lp,x:e.clientX,y:e.clientY,on:false,ghost:null}},{passive:true})});
 const move=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.on){if(dy<-14&&Math.abs(dy)>Math.abs(dx)*1.2){drag.on=true;LPF=1;const g=document.getElementById('game'),r=box10(drag.card);const gh=drag.card.cloneNode(true);gh.classList.add('ghost11');gh.style.width=r.w+'px';gh.style.height=r.h+'px';g.appendChild(gh);drag.ghost=gh;drag.r=r}else return}
  const z=parseFloat(document.getElementById('game').style.zoom)||1;drag.ghost.style.left=(drag.r.l+dx/z)+'px';drag.ghost.style.top=(drag.r.t+dy/z)+'px';
  sc.querySelectorAll('.pslot.drop').forEach(x=>x.classList.remove('drop'));drag.ghost.style.display='none';const t=document.elementFromPoint(e.clientX,e.clientY);drag.ghost.style.display='';const to=t&&t.closest('.pslot[data-pi]');if(to)to.classList.add('drop');e.preventDefault()};
 const up=e=>{if(!drag)return;const D=drag;drag=null;if(!D.on)return;D.ghost&&D.ghost.remove();sc.querySelectorAll('.pslot.drop').forEach(x=>x.classList.remove('drop'));
  const t=document.elementFromPoint(e.clientX,e.clientY);const to=t&&t.closest('.pslot[data-pi]');setTimeout(()=>{LPF=0},50);if(!to)return;
  const j=+to.dataset.pi,P=S.party.slice(),cur=P.indexOf(D.uid);
  if(cur>=0){if(j<P.length){P[cur]=P[j];P[j]=D.uid}}else if(j<P.length)P[j]=D.uid;else{if(P.length>=4){lockMsg('파티는 4마리까지예요');return}P.push(D.uid)}
  if(S.trip===D.uid)S.trip=null;S.party=P.filter(Boolean);save();const hs=document.querySelector('.hscroll');const x=hs?hs.scrollLeft:0;go('prep',undefined,true);const h2=document.querySelector('.hscroll');if(h2)h2.scrollLeft=x;if(j===0)toast('파티장이 바뀌었어요')};
 sc.addEventListener('pointermove',move,{passive:false});sc.addEventListener('pointerup',up);sc.addEventListener('pointercancel',()=>{if(drag&&drag.ghost)drag.ghost.remove();drag=null});
});
// 리더 스킬: 누른 자리 위에 말풍선
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.leader-badge');if(b)window._lb11=b},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.leader-badge');if(!b||b.getAttribute('onclick'))return;const c=b.closest('[data-uid],[data-lp]');const d=c&&byUid(c.dataset.uid||c.dataset.lp);if(!d)return;e.stopPropagation();e.preventDefault();window._lb11=b;skPopLd(byId[d.sid])},true);
{const _ld=window.skPopLd;window.skPopLd=function(sp){const el=window._lb11;window._lb11=null;if(!el||!el.isConnected||!sp||!sp.ld)return _ld.apply(this,arguments);
 document.querySelectorAll('.pop11').forEach(x=>x.remove());const g=document.getElementById('game'),r=box10(el);const p=document.createElement('div');p.className='pop11 ld11';
 p.innerHTML=`<b>👑 리더 스킬 · ${esc(sp.ld[0])}</b><span class="ldt11">${esc(sp.ld[1])}</span><small>파티장(첫 칸)일 때 효과가 나요</small>`;g.appendChild(p);
 const pw=p.offsetWidth,ph=p.offsetHeight;let x=r.l+r.w/2-pw/2,y=r.t-ph-12;let below=false;if(y<6){y=r.b+12;below=true}x=Math.max(6,Math.min((g.offsetWidth||1280)-pw-6,x));p.style.left=x+'px';p.style.top=y+'px';p.style.setProperty('--ax',(r.l+r.w/2-x)+'px');p.classList.toggle('below',below);
 setTimeout(()=>{const off=ev=>{if(!p.contains(ev.target)){p.remove();document.removeEventListener('pointerdown',off,true)}};document.addEventListener('pointerdown',off,true)},0)}}

// ---------- 전투: 자동 스킬 OFF면 내 드래곤 차례에 쓸 스킬이 있을 때 기다림 (턴제) ----------
{const man=()=>S.askill===false;
 const ready=u=>u.skills.filter(s=>s.slot!=='기본 공격').some(s=>{const lt=s.lt==null?(s.slot==='필살기'?3:s.slot==='스킬 2'?1:0):s.lt;return lt<=1});
 const _act=window.act;window.act=act=function(u){
  if(B&&u&&u.side==='a'&&man()&&!u.forced&&!u.skip11&&ready(u)&&!B.over){if(B.wait11!==u){B.wait11=u;waitUi(u)}return}
  if(B&&B.wait11===u){B.wait11=null;waitUi(null)}u.skip11=false;return _act.apply(this,arguments)};
 const _st=step;step=function(dt){if(B&&B.wait11){if(!B.wait11.alive||!man()){B.wait11=null;waitUi(null)}else dt=0}return _st.call(this,dt)};
 window.basic11=function(){const u=B&&B.wait11;if(!u)return;u.skip11=true;B.wait11=null;waitUi(null)};
 function waitUi(u){document.querySelectorAll('.wait11').forEach(x=>x.remove());document.querySelectorAll('.turn11').forEach(x=>x.classList.remove('turn11'));if(!u)return;
  const g=document.getElementById('game');const el=document.getElementById(u.id);if(el)el.classList.add('turn11');
  const d=document.createElement('div');d.className='wait11';d.innerHTML=`<b>▶ ${esc(u.sp.n)} 차례</b><span>아래 스킬을 누르거나</span><button class="btn gold" onclick="basic11()">기본 공격</button>`;g.appendChild(d)}
 const _ms=window.manualSkill;window.manualSkill=manualSkill=function(uid,j){const r=_ms.apply(this,arguments);if(B&&B.wait11&&B.wait11.id===uid&&B.wait11.forced){/* 고른 스킬로 바로 진행 */}return r};
}

// ---------- 믹스 고르기: 남은 횟수 칩 (성장률 칩과 같은 모양 · 다 쓰면 빨간 "다 씀") ----------
post7('mixpick',()=>{document.querySelectorAll('#game .mix-charge').forEach(c=>{const n=c.querySelector('strong');c.classList.add('mc11');if(n&&+n.textContent===0){c.classList.add('zero');c.innerHTML='<small>남은 횟수</small><b>다 씀</b>'}else if(n){const tot=(c.textContent.split('/')[1]||'').trim();c.innerHTML=`<small>남은 횟수</small><b>${n.textContent}</b><i>/${tot}</i>`}})});

// ---------- 믹스 부모 고르기: 새로 들어올 때마다 필터는 "전체"로 ----------
// 믹스 부모 고르기: 골라 둔 별 등급·속성 그대로 유지 (껐다 켜도) · 초기화 버튼
{const KEY='dml_mixf';const load=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof labFilters!=='undefined')labFilters.mixpick={t:new Set(o.t||[]),a:new Set(o.a||[])}}catch(e){}};
 const keep=()=>{try{const f=labFilters.mixpick;localStorage.setItem(KEY,JSON.stringify({t:[...f.t],a:[...f.a]}))}catch(e){}};
 const _go=go;go=function(name){try{if(SCENE==='mixpick')keep();if(name==='mixpick')load()}catch(e){}return _go.apply(this,arguments)};
 if(typeof useMixParent==='function'){window.useMixParent=useMixParent=function(uid){const d=byUid(uid);if(!d||!MIXOK()||SNUM(byId[d.sid].t)===7)return;const first=mixLeft(d)>0;MIXP.a=first?uid:null;MIXP.b=first?null:uid;MIXP.pickFor=first?'b':'a';closeModal();go('mixpick')}}
 if(typeof labFilterBar==='function'){const _lfb=labFilterBar;window.labFilterBar=labFilterBar=function(scene){const h=_lfb.apply(this,arguments);if(scene!=='mixpick')return h;const f=labFilters.mixpick;const on=f.t.size||f.a.size;return h.replace(/<\/div>$/,`<button class="lab-reset11" ${on?'':'disabled'} onclick="labFilters.mixpick={t:new Set(),a:new Set()};try{localStorage.removeItem('${KEY}')}catch(e){}go('mixpick',undefined,true)">↺ 초기화</button></div>`)}}
 window.mixFKeep11=keep;}

// ---------- 한 마리 부화: 드빌3 느낌 연출 (알 흔들림 → 번쩍 깨짐 → 드래곤 크게 등장 → 등급 탕 → 성격 오라) ----------
{const _hs=hresShow7;hresShow7=function(animate){if(!animate||HRES7.length!==1||matchMedia('(prefers-reduced-motion: reduce)').matches)return _hs.apply(this,arguments);
 const args=arguments,d=byUid(HRES7[0]);if(!d)return _hs.apply(this,args);const sp=byId[d.sid],col=rarityColor(sp.t,d.p3);
 const ta=d.pers&&typeof TRAIT_ART!=='undefined'&&TRAIT_ART.get?TRAIT_ART.get(d.pers):null;
 const g=document.getElementById('game');const o=document.createElement('div');o.className='modal hx11';o.style.setProperty('--c',col);
 o.innerHTML=`<div class="hx-rays"></div><div class="hx-egg">${eggSvg(sp,'',1.6)}</div><div class="hx-flash"></div>
  <div class="hx-dr"><img src="${img(sp.id)}" alt=""></div><div class="hx-slash"></div>
  <div class="hx-info"><div class="hx-stars">${collectionStars(sp.t,30,d.p3)}</div><div class="hx-name">${ai(sp.a,36)}<b>${esc(d.nick||sp.n)}</b></div>
  ${d.pers?`<div class="hx-pers" style="${ta&&ta.image?`--pa:url(${ta.image});`:''}--pc:${(ta&&ta.color)||PTB8[persTier(d.pers)]||'#adb5bd'}">${pchip8(d.pers,24)}</div>`:''}
  <div class="hx-grade"><small>자질</small>${gLetter(d.g,64)}</div></div><small class="hx-tap">화면을 누르면 넘어가요</small>`;
 let done=false;const end=()=>{if(done)return;done=true;o.classList.add('out');setTimeout(()=>{o.remove();_hs.apply(this,args)},220)};
 o.onclick=e=>{e.stopPropagation();if(!o.classList.contains('show'))o.classList.add('show','fast');else end()};
 g.appendChild(o);setTimeout(()=>o.classList.add('crack'),900);setTimeout(()=>o.classList.add('show'),1250)}}

// ---------- 모래시계 창 새로: 알 그림·별 등급·속성 + 남은 시간 막대 + 수량 고르기 ----------
window.openHourPlan=openHourPlan=function(index=null){
 const slots=S.slots.map((slot,i)=>({i,id:slot?.eid})).filter(o=>o.id&&(index===null||o.i===index)&&hgNeed(o.i)>0);
 if(!slots.length){toast('기다리는 알이 없어요');return}
 closeModal7('hq8');const modal=document.createElement('div');modal.className='modal hq11m';modal.id='hq8';
 const plan=q=>{const rows=slots.filter(o=>S.slots[o.i]?.eid===o.id&&hgNeed(o.i)>0).map(o=>({...o,need:hgNeed(o.i),finish:S.slots[o.i].start+S.slots[o.i].dur*60000})).sort((a,b)=>a.finish-b.finish||a.i-b.i);
  const max=Math.min(S.hour,rows.reduce((s,r)=>s+r.need,0));q=Math.min(max,Math.max(0,q));let left=q;for(const r of rows){r.use=Math.min(r.need,left);left-=r.use}return {rows,max,qty:q}};
 let qty=index===null?plan(1e9).max:Math.min(1,plan(1e9).max);
 const clk=ms=>{const m=Math.ceil(ms/60000),h=Math.floor(m/60);return h?`${h}시간 ${m%60}분`:`${m}분`};
 modal.innerHTML=`<section class="hp11"><button class="x7 hx7" aria-label="닫기">✕</button>
  <header><img src="${UI('hour')}" alt=""><h2>${index===null?'모래시계 일괄 사용':'모래시계 사용'}</h2><span>1개당 20분 단축</span></header>
  <div class="hl11 scroll"></div>
  <div class="hq11"><button data-d="-1">−</button><b class="hqn"></b><button data-d="1">＋</button><input type="range" min="0" step="1"><button data-n="1">1개</button><button data-n="10">10개</button><button data-n="max">최대</button></div>
  <div class="hs11"></div><button class="btn gold hgo11"></button></section>`;
 const rg=modal.querySelector('input'),go_=modal.querySelector('.hgo11');
 function draw(){const P=plan(qty);qty=P.qty;rg.max=P.max;rg.value=qty;modal.querySelector('.hqn').textContent=fmt(qty);
  {const L=modal.querySelector('.hl11');L.classList.toggle('two',P.rows.length>3)}modal.querySelector('.hl11').innerHTML=P.rows.map(r=>{const slot=S.slots[r.i],egg=S.eggs.find(e=>e.eid===r.id)||slot.egg,sp=byId[egg.sid];
   const tot=slot.dur*60000,before=Math.max(0,slot.start+tot-Date.now()),after=Math.max(0,before-r.use*HGM);
   return `<div class="hr11" style="--c:${rarityColor(sp.t,egg.p3)}"><div class="he11">${eggSvg(sp,'',.62)}</div>
    <div class="hn11"><b>${esc(sp.n)}</b><span>${collectionStars(sp.t,15,egg.p3)}${ai(sp.a,20)}</span></div>
    <div class="ht11"><div class="tb11"><i class="keep" style="width:${after/tot*100}%"></i><i class="cut" style="width:${(before-after)/tot*100}%"></i></div>
     <span>${clk(before)} → ${after?`<b>${clk(after)}</b>`:'<b class="ok">부화 가능</b>'}</span></div><em>${r.use?'×'+fmt(r.use):'-'}</em></div>`}).join('');
  modal.querySelector('.hs11').textContent='보유 '+fmt(S.hour)+'개 → 사용 후 '+fmt(Math.max(0,S.hour-qty))+'개'+(S.hour-qty<UNLIM?' (자동 보충)':'');
  go_.disabled=!qty;go_.textContent=qty?fmt(qty)+'개 사용':'사용하기'}
 modal.onclick=e=>{const b=e.target.closest('button');if(e.target===modal)return;if(!b)return;
  if(b.classList.contains('hx7')){modal.remove();return}
  if(b.dataset.d){qty+=+b.dataset.d;draw();return}
  if(b.dataset.n){qty=b.dataset.n==='max'?1e9:+b.dataset.n;draw();return}
  if(b===go_){const P=plan(qty);if(!P.qty)return;const ready=[];for(const r of P.rows){S.slots[r.i].start-=r.use*HGM;if(r.use&&hgNeed(r.i)<=0){const sl=S.slots[r.i],egg=S.eggs.find(e=>e.eid===r.id)||sl.egg;ready.push(egg)}}
   S.hour-=P.qty;save(true);modal.remove();go('hatch',undefined,true);
   const cnt={};ready.forEach(e=>{cnt[e.sid]=(cnt[e.sid]||0)+1});
   gainPop11(ready.length?'부화 준비 완료!':'시간 단축!',Object.keys(cnt).map(sid=>({ico:eggSvg(byId[sid],'',.75),name:byId[sid].n,n:cnt[sid]})),'모래시계 '+fmt(P.qty)+'개를 썼어요'+(ready.length?' · '+ready.length+'개 알 부화 가능':''))}};
 rg.oninput=()=>{qty=+rg.value;draw()};draw();document.getElementById('game').append(modal)};
window.hourAll=()=>openHourPlan();

// ---------- 확률표 창: 새 규칙으로 (1레벨 능력치 · 자질 · 믹스 보장) ----------
{const ZP={"1~3성":[10,15,30,30,14,1,0],"4성":[5,12,34,30,16,2,1],"4성+":[4,11,23,38,20,2.5,1.5],"5성":[.1,5,22.9,35,30,5,2],"5성+":[.05,3.5,20.95,37,30,6,2.5],"6성":[0,2,20,35,33,7,3],"6성+":[0,1,15,37.5,35,8,3.5],"7성":[0,.5,5.5,39,40,10,5]};
 const pc=v=>v?(v<1?v.toFixed(v<.1?2:1):v)+'%':'-';
 const _pp=window.probPop;window.probPop=function(){_pp.apply(this,arguments);const b=document.querySelector('#prob7 .pb7');if(!b)return;
  if(PTAB==='stat')b.innerHTML=`<table class="pt7 sm"><thead><tr><th>알</th>${LG.map(g=>`<th>${g}</th>`).join('')}</tr></thead><tbody>${Object.keys(ZP3).map(k=>`<tr><td>${k}</td>${statMarg11(k).map(v=>`<td>${pc(Math.round(v*10)/10)}</td>`).join('')}</tr>`).join('')}</tbody></table><div class="pn7">능력치 하나가 이 등급으로 태어날 확률 · 한 칸 = B급 기준값의 4% (B 98~102%) · 여섯 능력치 평균의 등급이 곧 자질</div>`;
  if(PTAB==='comp')b.innerHTML=`<table class="pt7"><thead><tr><th>알</th>${['F','E','D','C','B','A','S'].map(g=>`<th>${g}</th>`).join('')}</tr></thead><tbody>${Object.keys(ZP).map(k=>`<tr><td>${k}</td>${ZP[k].map(v=>`<td>${pc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table><div class="pn7">자질 = 여섯 능력치 1레벨 값 평균의 등급 (예: 평균 98~102%면 B) · 각성 전 최고 S, 1~3성은 A</div>`;
  if(PTAB==='floor')b.innerHTML=`<table class="pt7"><thead><tr><th>믹스 (능력치마다 따로)</th><th>확률</th><th>보장</th></tr></thead><tbody><tr><td>기본</td><td>70%</td><td>두 부모 평균보다 4칸 아래까지</td></tr><tr><td>부모 닮기</td><td>30%</td><td>두 부모 평균보다 2칸 아래까지</td></tr></tbody></table><div class="pn7">예: 두 부모의 물공 1레벨 등급 평균이 SS면 아이 물공은 B 이상 (30%는 S 이상)<br>안정 시약을 넣은 능력치는 부모 자질 평균에 따라 B·A·S 이상을 보장해요</div>`}}

})();

// ---------- 성장치 표: 지금 성장치 ▲▼ (자질 성장치 + 성격 보너스와 비교) · ? 누르면 설명 ----------
post7('detail',(a)=>{if(typeof DTAB==='undefined'||DTAB!=='stat'||typeof DVIEW7==='undefined'||DVIEW7!=='grow')return;const d=byUid(a||LASTARG7||'');if(!d)return;const g=document.querySelector('#game .scene .gt7');if(!g||g.dataset.a11)return;g.dataset.a11=1;
 const I=gInfo(d);const s5=x=>x.slice(1).reduce((p,q)=>p+q,0);
 const mark=(m,e)=>{const r=(m-e)/Math.max(1e-6,e);return Math.abs(r)<.005?'<i class="ar11 eq">＝</i>':r>0?'<i class="ar11 up">▲</i>':'<i class="ar11 dn">▼</i>'};
 const rows=[...g.querySelectorAll('.gr7')];rows.forEach((row,i)=>{const c=row.children[4];if(!c||c.querySelector('.ar11'))return;
  if(row.classList.contains('tot8'))c.insertAdjacentHTML('beforeend',mark(I.m[0]+s5(I.m),I.exp[0]+s5(I.exp)));else if(i<6)c.insertAdjacentHTML('beforeend',mark(I.m[i],I.exp[i]))});
 const h=g.querySelector('.gh7');const hc=h&&h.children[4];if(hc&&!hc.querySelector('.q11b'))hc.insertAdjacentHTML('beforeend','<button class="q11b" onclick="event.stopPropagation();growHelp11(this)">?</button>')});
window.growHelp11=el=>{document.querySelectorAll('.pop11').forEach(x=>x.remove());const g=document.getElementById('game'),r=box10(el);const p=document.createElement('div');p.className='pop11 gh11';
 p.innerHTML=`<b>지금 성장치란?</b><span>레벨이 오를 때마다 능력치가 조금씩 붙어요</span><span>기준값 = <em>자질 성장치 + 성격 보너스</em></span><span>실제로는 운에 따라 기준보다 ±4% 안에서 더 또는 덜 붙어요</span><span><em>지금 성장치</em> = 지금까지 실제로 붙은 값의 평균</span><span><i class="ar11 up">▲</i> 기준보다 잘 컸어요 · <i class="ar11 dn">▼</i> 덜 컸어요 · <i class="ar11 eq">＝</i> 기준 그대로</span>`;
 g.appendChild(p);const pw=p.offsetWidth,ph=p.offsetHeight;let x=r.l+r.w/2-pw/2,y=r.b+8;if(y+ph>(g.offsetHeight||720)-6)y=r.t-ph-8;const GW=g.offsetWidth||1280;p.style.right=Math.max(8,GW-(r.r+40))+'px';p.style.left='auto';p.style.top=y+'px';
 setTimeout(()=>{const off=e=>{if(!p.contains(e.target)){p.remove();document.removeEventListener('pointerdown',off,true)}};document.addEventListener('pointerdown',off,true)},0)};

// ---------- 메인 화면 칸 간격 정리: 붙거나 겹치면 12px 이상 띄우기 ----------
function hudGap11(){if(typeof SCENE==='undefined'||SCENE!=='main')return;const sc=document.querySelector('#game .scene');if(!sc)return;const G12=12;
 const q=s=>{const e=sc.querySelector(s);return e&&e.offsetWidth?e:null};
 const push=(upper,lower)=>{if(!upper||!lower)return;const a=box10(upper),b=box10(lower);const hx=Math.min(a.r,b.r)-Math.max(a.l,b.l);if(hx<=0)return;const need=a.b+G12-b.t;if(need>0){const t=parseFloat(getComputedStyle(lower).top)||b.t;lower.style.setProperty('top',Math.round(t+need)+'px','important');lower.style.setProperty('bottom','auto','important')}};
 const prof=q('.mprof'),pc=q('.home-party-control'),att=q('.attb7'),chat=q('.mchat');
 push(prof,att);push(pc,att);push(prof,chat);push(pc,chat);
 if(att&&chat){const a=box10(chat),b=box10(att);const vy=Math.min(a.b,b.b)-Math.max(a.t,b.t);if(vy>0&&b.l>=a.l+a.w/2){if(b.l<a.r+G12)att.style.left=Math.round(a.r+G12)+'px'}else push(att,chat)}
 // 퀘스트 칸이 아래 메뉴와 겹치면 폭 줄이기
 const gd=q('.mguide'),bar=q('.mbar');if(gd&&bar){const a=box10(gd),b=box10(bar);if(a.r>b.l-G12){gd.style.setProperty('width',Math.round(b.l-G12-a.l)+'px','important');gd.style.setProperty('max-width',Math.round(b.l-G12-a.l)+'px','important')}}
 const nt=q('.mnet');if(nt&&bar){const a=box10(nt),b=box10(bar);if(a.l<b.r+G12){nt.style.setProperty('width',Math.round(a.r-(b.r+G12))+'px','important');nt.style.setProperty('left','auto','important')}}
 // 확대 버튼은 자동 사냥 칸 아래 12px
 const z=q('.home-zoom'),h=q('.mhunt');if(z&&h){const H=box10(h);z.style.top=Math.round(H.b+G12)+'px';z.style.right=Math.round((sc.offsetWidth||1280)-H.r)+'px'}}
post7('main',()=>{[90,160,450].forEach(t=>setTimeout(hudGap11,t))});addEventListener('resize',()=>setTimeout(hudGap11,500));
{const _ho=hatchOne;window.hatchOne=hatchOne=function(){const d=_ho.apply(this,arguments);if(d)d.v11=2;return d}}
