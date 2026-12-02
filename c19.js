// ======================= 19: 가방 (시안 ④: 칸 모양 · 오른쪽 자세히 보기) (Claude, 2026-12-03) =======================
// 칸을 누르면 오른쪽에 자세히 · 아래 버튼으로 원래 하던 일(열기/먹이기/강화/부화소 등)
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const DESC={'오리하르콘 조각':'촉매 +13 이상 강화 재료','모래시계 조각':'10개가 모이면 모래시계 1개','태고의 비늘':'5~6성 믹스에 넣으면 7성 태초 확률','비늘 조각':'10개 = 태고의 비늘 1개','각성의 정수':'각성 재료','돌파의 불씨':'각성 승급 실패 때 다음 각성 +10%p','안정 시약':'믹스·각성 때 능력치 바닥 올리기','진주':'팔면 100골드','큰진주':'팔면 800골드','흑진주':'그물 강화 재료 · 팔면 5,000골드','촉매 상자':'열면 랜덤 촉매','유인 향':'메인 승리 10번 동안 야생 둥지 발견 2배','환원 구슬':'촉매 강화를 되돌리고 골드 환급','모래시계':'부화 중인 알 시간을 1개당 20분 줄여요','둥지':'믹스할 때 써요','황금 둥지':'좋은 믹스에 써요','미끼':'어망에 넣으면 물고기가 잘 잡혀요','보주':'드래곤에게 끼우는 구슬'};
const ACT={egg:'자세히 보기',cat:'강화하기',fish:'먹이기',mat:'자세히 보기',use:'사용하기'};
const TAG={egg:'알',cat:'촉매',fish:'물고기 · 경험치',mat:'재료',use:'사용'};
let SELI=0;
function enhance(){const sc=document.querySelector('#game .scene');if(!sc||typeof SCENE==='undefined'||SCENE!=='bag')return;
 const box=sc.querySelector('.glass.scroll');if(!box||box.dataset.b19)return;box.dataset.b19=1;box.classList.add('bl19');
 sc.querySelectorAll('.tab.lg').forEach(t=>t.classList.add('bt19'));
 const tiles=[...box.querySelectorAll('.bsq')];
 const pan=document.createElement('div');pan.className='bp19';sc.appendChild(pan);
 if(!tiles.length){pan.innerHTML='<div class="be19"><b>칸을 누르면</b><span>여기에 자세히 나와요</span></div>';return}
 tiles.forEach((t,i)=>{t.dataset.on=t.getAttribute('onclick')||'';t.removeAttribute('onclick');
  const sp=t.querySelector(':scope>span:not(.ib19)');const txt=sp?sp.textContent.trim():'';
  if(/^×/.test(txt)){t.classList.add('cnt19');sp.textContent=txt.replace('×','')}else t.classList.add('meta19');
  const ic=t.firstElementChild;if(ic&&ic.tagName!=='B'&&ic.tagName!=='SPAN'){const w=document.createElement('span');w.className='ib19';ic.replaceWith(w);w.appendChild(ic);if(sp&&t.classList.contains('cnt19'))w.appendChild(sp)}
  t.onclick=()=>{sel(i);if(t._tap&&Date.now()-t._tap<400)run(i);t._tap=Date.now()}});
 function run(i){const on=tiles[i].dataset.on;if(on)try{new Function(on).call(tiles[i])}catch(e){console.warn(e)}}
 function sel(i){SELI=i;tiles.forEach((t,k)=>t.classList.toggle('on19',k===i));const t=tiles[i];const name=(t.querySelector(':scope>b')||{}).textContent||'';
  const ic=t.querySelector('.ib19');const meta=t.classList.contains('meta19')?(t.querySelector(':scope>span:not(.ib19)')||{}).innerHTML||'':'';
  const cnt=t.classList.contains('cnt19')?(t.querySelector('.ib19>span')||{}).textContent||'':'';
  const key=name.replace(/ ×\d+$/,'').replace(/ 물고기$/,'');const d=DESC[key]||(BAGTAB==='egg'?'부화소에 넣으면 시간이 지나 부화해요':BAGTAB==='fish'?'드래곤에게 먹이면 경험치가 올라요':BAGTAB==='cat'?'드래곤 촉매 칸에 끼워요':'');
  pan.style.setProperty('--c',getComputedStyle(t).getPropertyValue('--c')||'#ffd76a');
  pan.innerHTML=`<div class="ph19"><span class="pi19">${ic?ic.innerHTML.replace(/<span[^>]*>[^<]*<\/span>$/,''):''}</span><div><small>${TAG[BAGTAB]||''}</small><b>${esc(name)}</b>${cnt?`<em>보유 ${esc(cnt)}개</em>`:''}</div></div>
   ${meta?`<div class="pm19">${meta}</div>`:''}${d?`<div class="pd19">${esc(d)}</div>`:''}
   <div class="pb19">${BAGTAB==='egg'?`<button class="btn" onclick="go('hatch')">부화소로 가기 ›</button>`:''}${t.dataset.on?`<button class="btn gold go19">${ACT[BAGTAB]||'열기'}</button>`:''}</div>`;
  const g=pan.querySelector('.go19');if(g)g.onclick=()=>run(i)}
 sel(Math.min(SELI,tiles.length-1))}
if(typeof post7==='function')post7('bag',()=>setTimeout(enhance,0));
})();
