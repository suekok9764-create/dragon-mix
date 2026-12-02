// ======================= 16: 부화 연출 (시안 3-1 한 마리 · 3-2 일괄 6마리) (Claude, 2026-12-03) =======================
// 한 마리: 알을 눌러 깨기 → 드래곤이 가운데서 등장 후 왼쪽 칸으로 → 능력치 6칸을 직접 눌러 멈추기(빠칭코) → 최종 자질 → 성격 개방
// 여러 마리: 6마리씩 카드, 알을 눌러 하나씩 부화(또는 모두 부화) → 등급 칸이 같이 돌고 같이 멈춤 → 성격 개방(하나씩/일괄)
// 성격은 알에 이미 정해져 있고 여기서는 보여 주기만 함 (다시 뽑기 없음)
(function(){
const LET=['F','E','D','C','B','A','S','S+','SS','SS+','SSS'];
const GI=g=>`img/ui6/L_${String(g).replace(/\+/g,'p')}.webp`;
const FN=['체력','물리공격','물리방어','마법공격','마법방어','속도'];
const STC=['#FF5A5A','#FF8A2A','#4D9BFF','#B56CFF','#2ED3A6','#5BE36B'];
const TC={단일:'#4dabf7',복합:'#5BE36B',삼중:'#ffd43b',유일:'#ff5a5a'};
const FULL={체력:'체력',물공:'물리공격',물방:'물리방어',마공:'마법공격',마방:'마법방어',속도:'속도'};
const X='img/ui4/close.webp';
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const rint=n=>Math.floor(Math.random()*n);

// ---------- 타이머 묶음 (창 닫으면 모두 정리) ----------
let TM=[];const later=(f,ms)=>{const t=setTimeout(f,ms);TM.push(t);return t};const every=(f,ms)=>{const t=setInterval(f,ms);TM.push(t);return t};
const clearAll=()=>{TM.forEach(t=>{clearTimeout(t);clearInterval(t)});TM=[]};

// ---------- 등급 칸 (돌다가 멈춤) ----------
// el: .sw16 (안에 img 하나) · idle: 흐리게 빠르게 돎 · stop: 띠리리리 느려지다 땅
function idle(el,pool=LET){const im=el.querySelector('img');el.classList.add('idle16');el.classList.remove('stop16');
 if(el._iv)clearInterval(el._iv);el._iv=every(()=>{im.src=GI(pool[rint(pool.length)])},70)}
function stop(el,g,dur,done,pool=LET){const im=el.querySelector('img');if(el._iv){clearInterval(el._iv);el._iv=0}el.classList.remove('idle16','stamp16','big16');
 const fin=()=>{im.src=GI(g);el.classList.add('stop16');const gi=LET.indexOf(g);void el.offsetWidth;el.classList.add(gi>=5?'big16':'stamp16');
  if(gi>=5){const r=document.createElement('i');r.className='burst16';r.style.setProperty('--c',gi>=6?'#ffd76a':'#9ec5ff');el.parentElement.appendChild(r);later(()=>r.remove(),900)}
  done&&done()};
 if(!dur||RM()){fin();return}
 const N=24;let prev=-1;for(let k=1;k<=N;k++){const t=dur*Math.pow(k/N,1.9)*1000;later(()=>{if(k===N){fin();return}let x;do{x=rint(pool.length)}while(x===prev||pool[x]===g&&k>N-3);prev=x;im.src=GI(pool[x]);el.classList.remove('tick16');void el.offsetWidth;el.classList.add('tick16')},t)}}
const slot=(w,h,cls='')=>`<span class="sl16 ${cls}"><span class="sw16" style="width:${w}px;height:${h}px"><img src="${GI('F')}" alt=""></span></span>`;

// ---------- 성격 돌림판 ----------
const TA=()=>typeof TRAIT_ART!=='undefined'?[...TRAIT_ART.entries()]:[];
const tImg=n=>{const a=typeof TRAIT_ART!=='undefined'&&TRAIT_ART.get(n);return a?a.image:'img/ui15/qmark.webp'};
function roul(el,name,dur,done){const im=el.querySelector('img');const all=TA();
 if(!dur||RM()||!all.length){im.src=tImg(name);done&&done();return}
 const N=26;let prev=-1;for(let k=1;k<=N;k++){later(()=>{if(k===N){im.src=tImg(name);el.classList.add('stamp16');done&&done();return}let x;do{x=rint(all.length)}while(x===prev);prev=x;im.src=all[x][1].image},dur*Math.pow(k/N,1.9)*1000)}}
const bonusTxt=p=>{const e=Object.entries(persBonus(p)||{});if(e.length===6&&e.every(x=>x[1]===e[0][1]))return '모든 능력치 +'+e[0][1]+'%';return e.map(([k,v])=>(FULL[k]||k)+' +'+v+'%').join(' · ')};
const pct=a=>{const x=Math.round(a-100);return x>0?'+'+x+'%':x<0?x+'%':'±0%'};
const tierOf=p=>p?persTier(p):'';

// ---------- 드래곤 정보 ----------
function info(d){const sp=byId[d.sid];const st=FN.map((n,i)=>{let I={g:'C',v:0,mid:0};try{I=lv1Info11(d,i)}catch(e){}const df=Math.round((I.v-I.mid)*10)/10;return {n,c:STC[i],g:I.g,v:I.v,df}});
 let avg=100;try{avg=avgPct11(d.r)}catch(e){}
 const comp=d.comp||d.g||'C';return {sp,st,avg,comp,name:d.nick||sp.n,col:rarityColor(sp.t,d.p3),pers:d.pers,tier:tierOf(d.pers)}}
const dfTxt=x=>x>0?'+'+x:x<0?String(x):'±0';const dfCol=x=>x>0?'#7dffb0':x<0?'#ff8a8a':'#cfd6ff';
const fmtV=v=>typeof fmt==='function'&&v>=1000?fmt(v):String(v);

// ======================= 한 마리 =======================
function one(d,onClose){const I=info(d),sp=I.sp;clearAll();
 const m=document.createElement('div');m.className='modal h16 one16';m.setAttribute('role','dialog');m.setAttribute('aria-label','드래곤 부화');
 const close=()=>{clearAll();m.remove();onClose&&onClose()};
 m.innerHTML=`<div class="egg16"><button class="x16" aria-label="닫기"><img src="${X}" alt=""></button>
  <div class="eggst16"><span class="floor16"></span><span class="halo16"></span><img class="eggi16 wob16" src="${EGGIMG[EGGMAP[sp.id]]||''}" alt=""></div>
  <span class="t1_16">당장이라도 부화할 것 같아요</span><b class="t2_16">알을 눌러 도와주세요!</b></div>`;
 document.getElementById('game').appendChild(m);
 m.querySelector('.x16').onclick=e=>{e.stopPropagation();hatched(true)};
 const st=m.querySelector('.eggst16');let cracking=false;
 st.onclick=()=>{if(cracking)return;cracking=true;const e=m.querySelector('.eggi16');e.classList.remove('wob16');e.classList.add('crk16');st.insertAdjacentHTML('beforeend','<span class="swl16" style="--w:520px;--c:#ffd76a;--r:540deg"></span><span class="swl16" style="--w:440px;--c:#ff9be0;--r:-600deg"></span>');later(()=>hatched(false),RM()?0:950)};

 function hatched(instant){clearAll();
  m.innerHTML=`<div class="hat16">
  <div class="dim16"><div class="rays16" style="--c:#ffd76a"></div></div><div class="flash16"></div>
  <div class="card16" style="--t:${I.col}"><b class="done16">부화 완료!</b>
   <div class="art16"><img class="intro16" src="${img(sp.id)}" alt=""></div>
   <div class="rar16">${collectionStars(sp.t,20,d.p3)}</div>
   <div class="nm16">${ai(sp.a,34)}<b>${esc(I.name)}</b></div></div>
  <div class="right16">
   <div class="hd16"><b>Lv.1 능력치 등급</b><button class="x16 in16" aria-label="닫기"><img src="${X}" alt=""></button></div>
   <div class="stats16">${I.st.map((s,i)=>`<div class="sc16" data-i="${i}"><b style="color:${s.c}">${s.n}</b>${slot(104,76)}<span class="val16"><b class="v16">${fmtV(s.v)}</b><b class="d16" style="color:${dfCol(s.df)}">${dfTxt(s.df)}</b></span><i class="tap16"></i></div>`).join('')}</div>
   <div class="gold16">
    <div class="gl16"><div class="glt16"><b>능력치 6개 평균</b><b class="avg16">기준보다 ${pct(I.avg)}</b></div>
     <div class="gauge16"><div class="fill16"></div><div class="lock16"></div><div class="ptr16"></div></div>
     <div class="scale16">${LET.map((g,i)=>`<img src="${GI(g)}" alt="" class="${i>6?'off16':''}">`).join('')}</div>
     <span class="note16">S+ 부터는 각성 뒤에 열려요</span></div>
    <div class="fin16"><b>최종 자질</b>${slot(190,120,'finsl16')}</div></div>
   <div class="bot16"><div class="pre16"><b class="hint16">돌아가는 칸을 눌러서 멈추세요 (0/6)</b><button class="bt16 navy16 big">빠르게 SKIP</button></div></div>
  </div></div>`;
  const q=s=>m.querySelector(s),qa=s=>[...m.querySelectorAll(s)];
  q('.in16').onclick=close;
  const cells=qa('.sc16');let n=0,stopped=0,finalRun=false;
  cells.forEach(c=>idle(c.querySelector('.sw16')));idle(q('.finsl16 .sw16'));
  const showVal=(c,fast)=>{c.querySelector('.v16').classList.add('on16');later(()=>c.querySelector('.d16').classList.add('on16'),fast?0:1000)};
  const done1=()=>{stopped++;if(stopped===6&&!finalRun)later(()=>final(false),400)};
  cells.forEach(c=>c.onclick=()=>{if(c.dataset.t||finalRun)return;c.dataset.t=1;n++;c.classList.add('go16');q('.hint16').textContent=`돌아가는 칸을 눌러서 멈추세요 (${n}/6)`;
   const i=+c.dataset.i;stop(c.querySelector('.sw16'),I.st[i].g,3.8,()=>{showVal(c);done1()})});
  q('.pre16 button').onclick=()=>skipAll();
  function skipAll(){clearAll();cells.forEach((c,i)=>{c.dataset.t=1;c.classList.add('go16');stop(c.querySelector('.sw16'),I.st[i].g,0);showVal(c,true)});m.classList.add('nointro16');final(true,true)}
  function final(fast,openToo){finalRun=true;const gp=q('.gold16');gp.classList.add('run16');
   const pos=((LET.indexOf(I.comp)+.5)/11*100).toFixed(1)+'%';gp.style.setProperty('--to',pos);if(fast)gp.classList.add('fast16');
   const fs=q('.finsl16 .sw16');
   const bot=q('.bot16');
   const showPers=()=>{bot.innerHTML=`<div class="pers16"><button class="bt16 gold16b big">성격 개방</button><button class="bt16 navy16">빠르게 SKIP</button></div>`;
    bot.querySelector('.gold16b').onclick=()=>openP(false);bot.querySelector('.navy16').onclick=()=>openP(true);if(openToo)openP(true)};
   const after=()=>{gp.classList.add('shk16');if(LET.indexOf(I.comp)>=5)fs.parentElement.classList.add('shine16');later(showPers,fast?0:600)};
   if(fast){stop(fs,I.comp,0);after()}else later(()=>stop(fs,I.comp,1.4,after),1500)}
  function openP(skip){const bot=q('.bot16');const tc=TC[I.tier]||'#cfd6ff';
   if(!I.pers){bot.innerHTML=`<div class="pers16"><b style="font-size:24px;color:#cfd6ff">성격 없음</b><button class="bt16 gold16b">확인</button></div>`;bot.querySelector('.gold16b').onclick=close;return}
   bot.innerHTML=`<div class="pers16 open16" style="--c:${tc}"><div class="prays16"><div class="rays16" style="--c:${tc}"></div></div>
    <span class="ro16"><img src="${tImg(I.pers)}" alt=""></span>
    <div class="ptx16"><span class="pn16"><b style="color:${tc}">${esc(I.pers)}</b><i style="background:${tc}">${esc(I.tier)}!</i></span><span class="pb16">${esc(bonusTxt(I.pers))}</span></div>
    <div class="pbt16"><button class="bt16 navy16 sk16">빠르게 SKIP</button><button class="bt16 gold16b ok16">확인</button></div></div>`;
   const box=bot.querySelector('.pers16');const ro=bot.querySelector('.ro16');
   const reveal=()=>{clearAll();box.classList.add('shown16');ro.querySelector('img').src=tImg(I.pers)};
   bot.querySelector('.sk16').onclick=reveal;bot.querySelector('.ok16').onclick=close;
   if(skip)reveal();else{ro.classList.add('spin16');roul(ro,I.pers,3.6,reveal)}}
  if(instant)skipAll();
 }
}

// ======================= 여러 마리 (6마리씩) =======================
function six(list,onClose,page=0){clearAll();
 const per=6,pages=Math.ceil(list.length/per),ds=list.slice(page*per,page*per+per);
 const m=document.createElement('div');m.className='modal h16 six16';m.setAttribute('role','dialog');m.setAttribute('aria-label','일괄 부화');
 const close=()=>{clearAll();m.remove();onClose&&onClose()};
 const head=`<div class="sh16"><b>일괄 부화</b><span class="cnt16">${list.length}마리${pages>1?` · ${page+1}/${pages}`:''}</span><button class="x16" aria-label="닫기"><img src="${X}" alt=""></button></div>`;
 const card=(d,i)=>{const I=info(d),sp=I.sp;return `<div class="c16 egg" data-i="${i}" style="--t:${I.col}">
  <div class="ce16"><span class="eh16"><img class="wob16" style="animation-delay:-${(i*.18).toFixed(2)}s" src="${EGGIMG[EGGMAP[sp.id]]||''}" alt=""></span>
   <div class="cid16">${collectionStars(sp.t,15,d.p3)}${ai(sp.a,22)}<b class="cn16">${esc(I.name)}</b></div>
   <b class="ctap16">눌러서 부화</b></div>
  <div class="ch16"><div class="cflash16"></div>
   <div class="cst16">${I.st.map(s=>`<span class="cs16"><b style="color:${s.c}">${s.n}</b>${slot(34,26,'mini16')}</span>`).join('')}</div>
   <div class="cm16"><span class="ca16"><img src="${img(sp.id)}" alt=""></span>
    <div class="ci16"><div class="cr16">${collectionStars(sp.t,15,d.p3)}</div>
     <div class="cnm16">${ai(sp.a,22)}<b>${esc(I.name)}</b></div>
     <div class="cg16"><span class="cav16"><b>평균</b><b class="y16">${pct(I.avg)}</b></span><span class="cf16"><b>최종 자질</b>${slot(58,40,'cfs16')}</span></div></div></div>
   <div class="cp16"></div></div></div>`};
 m.innerHTML=`<div class="sx16">${head}<div class="grid16">${ds.map(card).join('')}</div><div class="foot16"></div></div>`;
 document.getElementById('game').appendChild(m);
 const q=s=>m.querySelector(s),qa=s=>[...m.querySelectorAll(s)];
 q('.x16').onclick=()=>{if(qa('.c16.egg').length||qa('.cp16 .pc16:not(.shown16)').length){skipAll();return}close()};
 const cards=qa('.c16');const st=cards.map(()=>({h:0,p:0}));
 function persBar(c,i,skip){const d=ds[i],I=info(d);const bar=c.querySelector('.cp16');const tc=TC[I.tier]||'#cfd6ff';
  if(!d.pers){bar.innerHTML=`<span class="pc16 shown16"><b style="color:#cfd6ff">성격 없음</b></span>`;st[i].p=2;return}
  bar.innerHTML=`<span class="pc16" style="--c:${tc}"><span class="pq16"><img src="img/ui15/qmark.webp" alt=""><button class="bt16 gold16b sm">성격 개방</button></span>
   <span class="pr16"><span class="ro16 s"><img src="img/ui15/qmark.webp" alt=""></span><span class="ptx16"><span class="pn16"><b style="color:${tc}">${esc(d.pers)}</b><i style="background:${tc}">${esc(I.tier)}</i></span><span class="pb16">${esc(bonusTxt(d.pers))}</span></span></span></span>`;
  bar.querySelector('button').onclick=e=>{e.stopPropagation();openP(i,false)};if(skip)openP(i,true)}
 function openP(i,skip){const c=cards[i];if(st[i].p)return;st[i].p=1;const pc=c.querySelector('.pc16');if(!pc){st[i].p=2;return}pc.classList.add('go16');const ro=pc.querySelector('.ro16');
  const fin=()=>{pc.classList.add('shown16');ro.querySelector('img').src=tImg(ds[i].pers);st[i].p=2;foot()};
  if(skip||RM())fin();else{ro.classList.add('spin16');roul(ro,ds[i].pers,2.4,fin)}foot()}
 function hatch(i,skip){const c=cards[i];if(st[i].h)return;st[i].h=1;const I=info(ds[i]);
  const go=()=>{c.classList.remove('egg');c.classList.add('hat',skip?'nofx16':'fx16');st[i].h=2;
   const sl=[...c.querySelectorAll('.mini16 .sw16')],fs=c.querySelector('.cfs16 .sw16');
   if(skip){sl.forEach((s,k)=>stop(s,I.st[k].g,0));stop(fs,I.comp,0);persBar(c,i,false);foot();return}
   sl.forEach(s=>idle(s));idle(fs);
   sl.forEach((s,k)=>stop(s,I.st[k].g,1.8));stop(fs,I.comp,2.4,()=>{if(LET.indexOf(I.comp)>=5)fs.parentElement.classList.add('shine16');persBar(c,i,false);foot()});foot()};
  if(skip||RM()){go();return}
  const e=c.querySelector('.eh16');e.querySelector('img').classList.replace('wob16','crk16');e.insertAdjacentHTML('beforeend','<span class="swl16" style="--w:200px;--c:#ffd76a;--r:540deg"></span>');later(go,950)}
 cards.forEach((c,i)=>c.querySelector('.ce16').onclick=()=>hatch(i,false));
 function skipAll(){clearAll();cards.forEach((c,i)=>{if(st[i].h<2){st[i].h=0;hatch(i,true)}else{const I=info(ds[i]);c.querySelectorAll('.mini16 .sw16').forEach((s,k)=>stop(s,I.st[k].g,0));stop(c.querySelector('.cfs16 .sw16'),I.comp,0);if(!c.querySelector('.pc16'))persBar(c,i,false)}});
  cards.forEach((c,i)=>{st[i].p=0;openP(i,true)});foot()}
 function foot(){const f=q('.foot16');const eggs=st.filter(x=>!x.h).length,busy=st.some(x=>x.h===1||x.p===1),closed=st.filter((x,i)=>x.h===2&&!x.p&&ds[i].pers).length,allIn=st.every(x=>x.h===2&&x.p===2);
  let h='';if(eggs)h+=`<button class="bt16 gold16b big" data-a="all">모두 부화 (${eggs})</button>`;
  else if(closed&&!busy)h+=`<button class="bt16 gold16b big" data-a="open">성격 일괄 개방</button>`;
  if(!allIn)h+=`<button class="bt16 navy16" data-a="skip">빠르게 SKIP</button>`;
  if(allIn)h+=page+1<pages?`<button class="bt16 gold16b big" data-a="next">다음 ${Math.min(per,list.length-(page+1)*per)}마리 ›</button>`:`<button class="bt16 gold16b big" data-a="ok">확인</button>`;
  f.innerHTML=h;f.querySelectorAll('button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
   if(a==='all')cards.forEach((c,i)=>later(()=>hatch(i,false),i*160));
   if(a==='open')cards.forEach((c,i)=>{if(st[i].h===2&&!st[i].p)later(()=>openP(i,false),i*120)});
   if(a==='skip')skipAll();if(a==='ok')close();if(a==='next'){clearAll();m.remove();six(list,onClose,page+1)}})}
 foot();
}

// ---------- 연결: 부화 결과 창을 새 연출로 ----------
const _hs=window.hresShow7;
window.hresShow7=hresShow7=function(animate){
 if(!animate)return _hs.apply(this,arguments);
 const ds=(typeof HRES7!=='undefined'?HRES7:[]).map(byUid).filter(Boolean);if(!ds.length)return;
 document.querySelectorAll('#game .h7,#game .h16').forEach(x=>x.remove());
 const back=()=>{if(typeof SCENE!=='undefined'&&SCENE==='hatch')go('hatch',undefined,true)};
 if(ds.length===1)one(ds[0],back);else six(ds,back)};
window.hatchOne16=one;window.hatchSix16=six;
})();
// ---------- 부화소 둥지 칸: 시안처럼 등급색 테두리 · 진행 막대 · 부화 가능! ----------
(function(){
function bars(){if(typeof SCENE==='undefined'||SCENE!=='hatch')return;const cells=[...document.querySelectorAll('#game .incubator-cell')];const now=Date.now();
 cells.forEach((c,i)=>{const s=S.slots[i];if(!s||c.classList.contains('empty-slot'))return;const p=Math.max(0,Math.min(1,(now-s.start)/(s.dur*60000||1)));
  let b=c.querySelector('.pg16');if(!b){b=document.createElement('span');b.className='pg16';b.innerHTML='<i></i>';(c.querySelector('.incubator-info')||c).appendChild(b)}
  b.firstChild.style.width=(p*100).toFixed(1)+'%';c.classList.add('n16');const t=c.querySelector('.podtime');if(t&&p>=1)t.textContent='부화 가능!'})}
if(typeof post7==='function')post7('hatch',()=>{bars();const it=setInterval(()=>{if(SCENE!=='hatch'){clearInterval(it);return}bars()},1000)});
})();
