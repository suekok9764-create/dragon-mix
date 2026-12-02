// ======================= 21: 메인 던전 스테이지 고르기 (시안 ②: 1~10 칸 · 고른 스테이지 자세히 · 직접/자동 전투) (Claude, 2026-12-03) =======================
(function(){
let SELK21=0;window.AUTOASK21=false;
function build(){if(typeof MAPPANEL==='undefined'||!MAPPANEL)return;const rows=[...document.querySelectorAll('#game .strow')];if(rows.length<2)return;const list=rows[0].parentElement;if(list.dataset.m21)return;list.dataset.m21=1;
 const c=MAPCH;const st=rows.map((r,i)=>{const k=i+1;const lk=r.classList.contains('lk');let done=false;try{done=!!S.prog[pkey(c,k,typeof DF==='function'?DF():0)]}catch(e){}return {k,lk,done,cur:r.classList.contains('mid'),boss:r.classList.contains('boss')||k===10,row:r}});
 if(!SELK21||SELK21>st.length||st[SELK21-1].lk)SELK21=(st.find(x=>x.cur)||st.filter(x=>!x.lk).pop()||st[0]).k;
 const wrap=document.createElement('div');wrap.className='m21';list.style.display='none';list.parentElement.insertBefore(wrap,list);
 const draw=()=>{const s=st[SELK21-1];const info=s.row.firstElementChild.cloneNode(true);info.querySelectorAll('.ibtn').forEach(b=>b.remove());
  let lv='',wv='';try{lv=stageLv(c,s.k,DF())}catch(e){}try{wv=stageWaves(c,s.k)}catch(e){}
  wrap.innerHTML=`<div class="mg21">${st.map(x=>`<button class="sb21 ${x.k===SELK21?'on':''} ${x.lk?'lk':x.done?'dn':x.cur?'cu':''}" data-k="${x.k}"><b>${x.k}</b><small>${x.lk?'잠김':x.cur?'지금':x.done?'클리어':''}${x.boss&&!x.lk?(x.done||x.cur?' ':'')+'보스':''}</small></button>`).join('')}</div>
  <div class="md21"><div class="mh21"><b>${s.boss?'보스 스테이지':s.k+'스테이지'}</b><span>${lv?'Lv.'+lv:''}${wv?' · 웨이브 '+wv:''}</span><button class="ib21">정보</button></div><div class="mi21"></div></div>
  <div class="mb21"><button class="btn bt21a" ${s.lk?'disabled':''}>직접 전투</button><button class="btn gold bt21b" ${s.lk?'disabled':''}><b>자동 전투</b><small>반복 설정 ›</small></button></div>`;
  wrap.querySelector('.mi21').appendChild(info);
  wrap.querySelectorAll('.sb21').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(st[k-1].lk){lockMsg('앞 스테이지를 먼저 깨 주세요');return}SELK21=k;draw()});
  wrap.querySelector('.ib21').onclick=()=>{try{stInfo(c,s.k)}catch(e){}};
  const play=()=>{const b=[...s.row.querySelectorAll('button')].find(x=>!x.classList.contains('ibtn'));b&&b.click()};
  wrap.querySelector('.bt21a').onclick=()=>{AUTOASK21=false;play()};
  wrap.querySelector('.bt21b').onclick=()=>{AUTOASK21=true;play()}};
 draw()}
if(typeof post7==='function'){post7('map',()=>setTimeout(build,0));post7('battle',()=>{if(AUTOASK21){AUTOASK21=false;setTimeout(()=>{if(B&&!B.def&&typeof autoSet20==='function')autoSet20()},300)}});post7('main',()=>{AUTOASK21=false})}
})();
