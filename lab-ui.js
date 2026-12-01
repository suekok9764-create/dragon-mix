// Filters use the same star variants as the dragon cards, including inherited 3+.
let hatchStoreTop=0;
const labFilters = {
  list: {t:new Set(), a:new Set()},
  dex: {t:new Set(), a:new Set()},
  mixpick: {t:new Set(), a:new Set()},
  hatch: {t:new Set(), a:new Set()}
};
function labRank(record) {
  const t = byId[record.sid].t;
  return t[0] + (t.includes('+') || (t[0]==='3' && record.p3) ? '+' : '');
}
function labMatches(record, filter) {
  return (!filter.t.size || filter.t.has(labRank(record))) &&
         (!filter.a.size || filter.a.has(byId[record.sid].a));
}
function labRecords(scene) {
  if(scene==='list')return S.dragons;
  if(scene==='dex'){
    const registered=DEXOF?.dex||S.dex;
    return DR.filter(sp=>!DEXONLY||registered[sp.id]).map(sp=>({sid:sp.id,p3:registered[sp.id]?.p3}));
  }
  return scene==='mixpick' ? S.dragons.filter(d=>byId[d.sid] && SNUM(byId[d.sid].t)<7) : fillStore();
}
function elementFilterSymbol(selected) {
  if (!selected.length || selected.length===ATTRS.length)
    return ai('전체',24);
  if (selected.length===1) return ai(selected[0],24);
  return `<span class="selected-element-stones" aria-hidden="true">${selected.slice(0,2).map(a=>ai(a,20)).join('')}</span>`;
}
function labFilterBar(scene, records) {
  const f=labFilters[scene], matches=records.filter(r=>labMatches(r,f)).length;
  const buttons=['t','a'].map(key=>{
    const selected=[...f[key]];
    const format=v=>{
      if(key==='a')return v;
      const t=STARS.find(t=>t[0]===v[0]&&t.includes('+')===v.includes('+'))||'3성 희귀';
      return compactRarity(t,v==='3+');
    };
    const allElements=key==='a' && selected.length===ATTRS.length;
    const v=selected.length && !allElements ? format(selected[0])+(selected.length>1?' 외 '+(selected.length-1):'') : '전체';
    return `<button class="lab-filter-trigger filter-${key}" aria-haspopup="dialog" onclick="openLabFilters('${scene}','${key}')"><span class="filter-symbol" aria-hidden="true">${key==='t'?'★':elementFilterSymbol(selected)}</span><small>${key==='t'?'별 등급':'속성'}</small><b>${v}</b><i>▾</i></button>`;
  }).join('');
  return `<div class="lab-filters">${buttons}<span>${matches}${scene==='hatch'?'개':scene==='dex'?'종':'마리'}</span>${scene==='list'?`<button class="nest-party-entry" onclick="openPartyEditor('list')"><img src="img/ui7/i_crown.webp" alt="">파티 편성 <b>${S.party.length}/4</b></button>`:''}</div>`;
}
function openLabFilters(scene, first='t', fill=false) {
  const source=labRecords(scene), f=labFilters[scene];
  const draft={t:new Set(f.t),a:new Set(f.a)};
  const modal=document.createElement('div');
  modal.className='modal lab-filter-modal';
  modal.setAttribute('role','dialog');
  modal.setAttribute('aria-label',fill?'부화할 알 선택':'별 등급과 속성 선택');
  const options=(key)=>{
    const all=key==='t'?collectionStarTypes.filter(v=>scene!=='mixpick'||v!=='7'):ATTRS;
    const counts=new Map();
    for(const r of source){const value=key==='t'?labRank(r):byId[r.sid].a;counts.set(value,(counts.get(value)||0)+1)}
    const allSelected=!draft[key].size || (key==='a' && draft.a.size===all.length);
    const allLabel=key==='a' ? `${elementFilterSymbol([])}<b>전체</b><small>${source.length}</small>` : '전체';
    return `<section aria-label="${key==='t'?'별 등급':'속성'}"><div class="lab-options choices-${key}"><button data-key="${key}" data-value="" aria-pressed="${allSelected}">${allLabel}</button>${all.map(v=>{
      const t=key==='t'?STARS.find(t=>t[0]===v[0]&&t.includes('+')===v.includes('+'))||'3성 희귀':null;
      const icon=t?collectionStars(t,13,v==='3+'):ai(v,22);
      return `<button data-key="${key}" data-value="${v}" aria-pressed="${draft[key].has(v)}" ${!counts.has(v)&&!draft[key].has(v)?'disabled':''}>${icon}<b>${t?v.replace(/^(\d)/,'$1성'):v}</b><small>${counts.get(v)||0}</small></button>`;
    }).join('')}</div></section>`;
  };
  let active=first;
  const draw=()=>{
    const chosen=source.filter(r=>labMatches(r,draft)), n=chosen.length, free=S.slots.filter(x=>!x).length;
    const needed=fill?S.slots.reduce((sum,slot,i)=>sum+(slot?hgNeed(i):0),0)
      +chosen.slice(0,free).reduce((sum,e)=>sum+Math.ceil(e.dur*60000/HGM),0):0;
    const spend=Math.min(S.hour,needed);
    modal.innerHTML=`<div class="lab-filter-sheet"><h2>${fill?'부화할 알 선택':({mixpick:'부모 드래곤 선택',hatch:'알 보관함',list:'드래곤 둥지',dex:'드래곤 도감'})[scene]}</h2>
      <nav class="filter-tabs" aria-label="필터 종류">${['t','a'].map(key=>`<button data-tab="${key}" aria-pressed="${key===active}">${key==='t'?'별 등급':'속성'}${draft[key].size?' · '+draft[key].size:''}</button>`).join('')}</nav>
      ${options(active)}
      ${fill&&needed?`<p class="lab-hour-cost">시간 단축 시 진행 중인 알을 포함해 모래시계 ${fmt(spend)}개 사용 · 보유 ${fmt(S.hour)}개</p>`:''}
      <footer><span>${fill?'선택 '+n+'개 · 빈 둥지 '+free+'칸':n+(scene==='hatch'?'개':scene==='dex'?'종':'마리')}</span>
      ${fill?`<button data-action="place" class="btn gold" ${n&&free?'':'disabled'}>둥지에 넣기</button><button data-action="fast" class="btn" ${n&&(free||readyIdx().length)&&(spend||!needed||readyIdx().length)?'':'disabled'}>${spend<needed?'넣고 시간 단축':'넣고 바로 부화'}</button>`:'<button class="btn gold" data-action="apply">적용</button>'}
      <button class="btn gray" data-action="close">닫기</button></footer></div>`;
  };
  modal.onclick=event=>{
    const button=event.target.closest('button');
    if(event.target===modal || button?.dataset.action==='close'){modal.remove();return}
    if(!button)return;
    if(button.dataset.tab){active=button.dataset.tab;draw();return}
    if(button.dataset.key){
      const set=draft[button.dataset.key], value=button.dataset.value;
      if(!value)set.clear();else if(set.has(value))set.delete(value);else set.add(value);
      draw();return;
    }
    if(button.dataset.action==='apply'){
      labFilters[scene]=draft;modal.remove();if(scene==='hatch')hatchStoreTop=0;go(scene,scene==='dex'?DEXOF:undefined,true);return;
    }
    if(fill && ['place','fast'].includes(button.dataset.action)){
      const eggs=fillStore().filter(r=>labMatches(r,draft));
      if(!eggs.length){modal.remove();go('hatch',undefined,true);return}
      fillSel(button.dataset.action==='fast',eggs);
    }
  };
  draw();document.getElementById('game').appendChild(modal);
}
function ensureHatchSlots() {
  const capacity=S.lab.lv>=35?15:10;
  while(S.slots.length<capacity)S.slots.push(null);
}
function incubateMixResult(button,ids) {
  ensureHatchSlots();
  button.disabled=true;
  const requested=new Set(ids);
  const available=new Map(fillStore().filter(e=>requested.has(e.eid)).map(e=>[e.eid,e]));
  let count=0;
  for(const id of requested){
    const slot=S.slots.indexOf(null), egg=available.get(id);
    if(slot<0)break;
    if(!egg)continue;
    S.slots[slot]={eid:id,start:Date.now(),dur:egg.dur};count++;
  }
  if(count)save(true);
  closeModal();go('hatch');
  if(count)toast('부화 시작 '+count+'개'+(available.size>count?' · 보관함 '+(available.size-count)+'개':''));
}

function fillHighest(){
  const available=fillStore();
  if(!available.length || !S.slots.includes(null))return;
  fillSel(false,available);
}

function startHatchClock() {
  clearInterval(window._ht);
  const times=()=>S.slots.map((slot,i)=>slot?slot.eid+'/'+hgNeed(i):'').join('|');
  const state=times();
  window._ht=setInterval(()=>{
    if(SCENE!=='hatch'){clearInterval(window._ht);return}
    if(document.querySelector('.modal'))return;
    if(times()!==state){hatchStoreTop=document.querySelector('.hstore')?.scrollTop||0;go('hatch',undefined,true);return}
    document.querySelectorAll('.incubator-grid .incubator-cell').forEach((pod,i)=>{
      const slot=S.slots[i],time=pod.querySelector('.podtime');
      if(!slot||!time)return;
      const total=slot.dur*60000, left=Math.max(0,slot.start+total-Date.now());
      if(time.firstChild?.nodeType===3)time.firstChild.data=tleft(left)+' ';
      const progress=pod.querySelector('.podbar i');
      if(progress&&total)progress.style.width=Math.min(100,100-left/total*100)+'%';
    });
  },1000);
}
post7('mix',()=>{
  if(!MIXOK())return;
  const sc=document.querySelector('#game .mix-lab-scene')||document.querySelector('#game .scene');
  const controls=sc.querySelector('#gn')?.parentElement?.parentElement?.parentElement;
  if(controls)controls.classList.add('lab-mix-actions');
  const batch=sc.querySelector('button[onclick^="mixMany"]');
  const golden=sc.querySelector('#gn');
  if(golden && batch)golden.addEventListener('change',()=>{
    const n=mixBatchLimit(mixInfo());batch.disabled=n<2;batch.textContent=n>=2?n+'회 연속':'연속 믹스';
    batch.onclick=()=>mixMany(n);
  });
  const panel=sc.querySelector(':scope>.glass');
  if(panel&&!mixInfo())panel.classList.add('lab-mix-empty');
  const wallet=sc.querySelector('.pill')?.parentElement;
  if(wallet)wallet.insertAdjacentHTML('afterbegin','<button class="lab-route" onclick="go(\'hatch\')">부화소 ›</button>');
});
post7('hatch',()=>{
  const tray=document.querySelector('.hstore');
  if(tray){
    const panel=tray.parentElement,scene=panel.parentElement,pods=scene.querySelector('.pods'),actions=scene.querySelector('.hacts');
    const header=document.createElement('header');header.className='hatch-storage-head';
    header.append(panel.querySelector('.traytab'),panel.querySelector('.lab-filters'),panel.querySelector('.storage-sale'));
    panel.prepend(header);
    const layout=document.createElement('div');layout.className='hatch-layout';
    scene.insertBefore(layout,pods);layout.append(pods,panel,actions);
  }
  if(tray){tray.scrollTop=hatchStoreTop;tray.addEventListener('scroll',()=>{if(tray.isConnected)hatchStoreTop=tray.scrollTop})}
  const wallet=document.querySelector('#game .htop');
  if(wallet&&MIXOK())wallet.insertAdjacentHTML('afterbegin','<button class="lab-route" onclick="go(\'mix\')">믹스 연구소 ›</button>');
});

function mixParentButton(d) {
  if(!MIXOK()||SNUM(byId[d.sid].t)===7)return '';
  return `<button class="btn parent-entry" onclick="useMixParent('${d.uid}')"><img src="${UI('mix')}" alt="">믹스 부모로</button>`;
}
function useMixParent(uid){
  const d=byUid(uid);
  if(!d||!MIXOK()||SNUM(byId[d.sid].t)===7)return;
  const first=mixLeft(d)>0;
  MIXP.a=first?uid:null;MIXP.b=first?null:uid;MIXP.pickFor=first?'b':'a';
  labFilters.mixpick={t:new Set(),a:new Set()};
  closeModal();go('mixpick');
}

// Device screenshots follow the OS orientation. Convert a saved, CSS-rotated game view locally.
function openLandscapeCapture(){
 const modal=document.createElement('div');
 modal.className='modal capture-settings';
 modal.setAttribute('role','dialog');modal.setAttribute('aria-label','가로 화면과 캡처');
 modal.innerHTML=`<section class="lab-filter-sheet"><h2>가로 화면과 캡처</h2>
 <p>아이폰은 제어 센터에서 세로 화면 방향 고정을 끄고, 기기를 옆으로 돌린 뒤 캡처하세요.</p>
 <p>세로로 저장된 게임 캡처를 고르면 가로 사진으로 돌려 저장할 수 있어요.</p>
 <input type="file" accept="image/*" hidden><canvas hidden aria-label="가로 사진 미리보기"></canvas>
 <p role="status" aria-live="polite"></p><footer><button class="btn" data-lock>가로 고정</button><button class="btn" data-pick>캡처 사진 고르기</button><button class="btn gold" data-save hidden>가로 사진 저장</button><button class="btn gray" data-close>닫기</button></footer></section>`;
 const pick=modal.querySelector('input'),status=modal.querySelector('[role=status]'),canvas=modal.querySelector('canvas'),saveButton=modal.querySelector('[data-save]');
 let file=null,sequence=0;
 const hint='제어 센터에서 세로 화면 방향 고정을 끈 뒤 아이폰을 옆으로 돌려 주세요.';
 modal.querySelector('[data-lock]').onclick=async()=>{
  try{
   if(!screen.orientation?.lock){status.textContent=hint;return}
   if(!document.fullscreenElement&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
   await screen.orientation.lock('landscape');status.textContent='가로 방향으로 고정했어요.';
  }catch{status.textContent='이 브라우저에서는 가로 고정을 사용할 수 없어요. '+hint}
 };
 modal.querySelector('[data-pick]').onclick=()=>pick.click();
 pick.onchange=async()=>{
  const input=pick.files[0];if(!input)return;
  const id=++sequence,url=URL.createObjectURL(input);file=null;saveButton.hidden=true;canvas.hidden=true;status.textContent='사진을 여는 중…';
  try{
   const im=new Image();im.src=url;await im.decode();if(id!==sequence||!modal.isConnected)return;
   const w=im.naturalWidth,h=im.naturalHeight,turn=h>w;
   canvas.width=turn?h:w;canvas.height=turn?w:h;
   const ctx=canvas.getContext('2d');
   if(turn){ctx.translate(0,w);ctx.rotate(-Math.PI/2)}
   ctx.drawImage(im,0,0);
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
   if(!blob)throw Error();
   if(id!==sequence||!modal.isConnected)return;
   file=new File([blob],'믹스연구소-가로캡처.png',{type:'image/png'});
   status.textContent=canvas.width+' × '+canvas.height;canvas.hidden=false;saveButton.hidden=false;
  }catch{if(id===sequence)status.textContent='사진을 열지 못했어요. PNG나 JPEG 캡처를 골라 주세요.'}
  finally{URL.revokeObjectURL(url);pick.value=''}
 };
 saveButton.onclick=async()=>{
  if(!file)return;
  if(navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}
  }
  const link=document.createElement('a'),url=URL.createObjectURL(file);
  link.download=file.name;link.href=url;modal.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 };
 modal.querySelector('[data-close]').onclick=()=>modal.remove();$('#game').append(modal);
}
