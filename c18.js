// ======================= 18: 패배 화면 (시안 ①: 패배 원인 · 추천 강화) (Claude, 2026-12-03) =======================
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const BASE=['불','물','풀','바람','바위','전기'];
// 쓰러진 웨이브 기록
const _dr=window.dmgRaw;window.dmgRaw=dmgRaw=function(t){const was=t&&t.alive;const r=_dr.apply(this,arguments);try{if(was&&t&&!t.alive&&B){t.dw18=B.wave;t.dt18=B.t;B.deaths18=(B.deaths18||[]).concat([t])}}catch(e){}return r};
const af=(a,b)=>{try{return aff(a,b)}catch(e){return 1}};
function reasons(bt,enemyEls){const out=[];const party=bt.allies;const my=party.map(u=>u.sp.a);
 // 1) 상성
 const weak=party.filter(u=>enemyEls.some(e=>af(e,u.sp.a)>1));
 if(weak.length>=2&&enemyEls.length){const good=BASE.filter(x=>enemyEls.every(e=>af(x,e)>1));const good1=good.length?good:BASE.filter(x=>enemyEls.some(e=>af(x,e)>1)&&!enemyEls.some(e=>af(e,x)>1));
  out.push({ic:`${enemyEls.map(e=>ai(e,26)).join('')}<i>vs</i>${weak.slice(0,3).map(u=>ai(u.sp.a,26)).join('')}`,t:`상대가 ${enemyEls.join('·')}인데 우리 파티 ${weak.length}마리가 약한 속성이에요`,s:good1.length?`${good1.slice(0,2).join('·')} 속성은 ${enemyEls.join('·')}에 강해요`:'상성표에서 강한 속성을 확인해 보자'})}
 // 2) 전투력
 let rec=0;try{rec=bt.def?0:recPow(stageLv(bt.c,bt.k,bt.d))}catch(e){}const pw=typeof partyPow==='function'?partyPow():0;
 if(rec&&pw<rec)out.push({ic:'<img src="img/ui4/i_lvup.webp" alt="">',t:`전투력이 추천보다 ${fmt(rec-pw)} 낮아요`,s:'레벨을 올리거나 자질 좋은 드래곤으로 바꿔 보자'});
 // 3) 촉매
 if(S.lab.lv>=15&&S.cats){const none=party.filter(u=>u.d&&!S.cats.some(c=>c.on===u.d.uid));if(none.length>=2)out.push({ic:'<img src="img/ui4/c_trial.webp" alt="">',t:`촉매를 안 낀 드래곤이 ${none.length}마리예요`,s:none.slice(0,2).map(u=>u.sp.n).join(', ')+(none.length>2?' 등':'')+' 촉매 칸이 비어 있어요'})}
 // 4) 회복 담당이 먼저 쓰러짐
 const first=(bt.deaths18||[]).find(u=>u.side==='a');if(first&&first.sp.r==='지원형'&&party.filter(u=>u.sp.r==='지원형').length===1)out.push({ic:`<img src="${imgT(first.sp.id)}" alt="" class="fc18">`,t:`지원 담당 ${first.sp.n}가 먼저 쓰러졌어요`,s:'적은 체력이 적게 남은 드래곤을 먼저 노려요 · 탱커를 넣어 보자'});
 // 5) 레벨
 const lvA=party.reduce((a,u)=>a+u.lv,0)/party.length,lvE=bt.enemies.length?bt.enemies.reduce((a,u)=>a+u.lv,0)/bt.enemies.length:0;
 if(lvE-lvA>=5)out.push({ic:'<img src="img/ui4/i_potion.webp" alt="">',t:`우리 평균 레벨이 적보다 ${Math.round(lvE-lvA)} 낮아요`,s:'경험치 던전이나 물고기로 레벨을 올려 보자'});
 if(!out.length)out.push({ic:'<img src="img/ui15/dice.webp" alt="">',t:'아깝게 졌어요',s:'속도를 ×1로 두고 스킬을 직접 골라 보자'});
 return out.slice(0,3)}
function recos(bt,enemyEls){const L=[];const lv=S.lab.lv;const good=BASE.filter(x=>enemyEls.length&&enemyEls.every(e=>af(x,e)>1))[0]||BASE.filter(x=>enemyEls.some(e=>af(x,e)>1))[0];
 if(good)L.push({img:`img/elements/${({불:'fire',물:'water',풀:'grass',바람:'wind',바위:'rock',전기:'elec'})[good]}.webp`,t:`${good} 속성 믹스`,s:`연구소에서 ${good} 드래곤 만들기`,go:"go('mix')",el:1});
 if(lv>=15)L.push({img:'img/dg_trial.webp',t:'촉매 던전',s:'촉매를 모아서 끼우기',go:"go('resd','cat')"});
 if(lv>=18&&good)L.push({img:'img/dg_attr.webp',t:`속성 던전 · ${good}`,s:`${good} 속성석과 알`,go:"go('resd','attrd')"});
 if(lv>=12&&good&&typeof seoriSel==='function')L.push({img:'img/bg_raid.webp',t:`알 서리 · ${good} 둥지`,s:`${good} 알 가져오기`,go:`go('seori');seoriSel('${good}')`});
 if(lv>=5)L.push({img:'img/ui4/i_potion.webp',t:'경험치 던전',s:'물고기로 레벨 올리기',go:"go('resd','exp')",el:1});
 return L}
function show(bt){const m=document.getElementById('endm');if(!m)return;m.classList.add('df18m');
 const def=bt.def;const ch=!def&&typeof CH!=='undefined'?CH[bt.c-1]:null;const enemyEls=[...new Set(def?bt.enemies.map(u=>u.sp.a):(ch?ch.a:[]))].filter(x=>BASE.includes(x)||x==='빛'||x==='어둠');
 let rec=0;try{rec=def?0:recPow(stageLv(bt.c,bt.k,bt.d))}catch(e){}const pw=typeof partyPow==='function'?partyPow():0;
 const tm=typeof tclock==='function'?tclock(bt.t):'';
 const cards=bt.allies.map(u=>{const d=u.d;const p=d&&d.lv<100?Math.round(d.exp/needExp(d.lv)*100):100;const hp=Math.round(u.hp/u.max*100);
  return `<div class="ac18 ${u.alive?'ok':'ko'}"><img src="${imgT(u.sp.id)}" alt=""><div><b>${esc(d&&d.nick||u.sp.n)}</b><small>Lv.${u.lv} · 경험치 ${p}%</small><span class="xb18"><i style="width:${p}%"></i></span><em>${u.alive?`끝까지 버팀 · 체력 ${hp}%`:`쓰러짐 · 웨이브 ${u.dw18||1}`}</em></div></div>`}).join('');
 const R=reasons(bt,enemyEls),C=recos(bt,enemyEls);
 const title=def?esc(def.title):`${bt.c}장 ${esc(ch.n)}`;const tag=def?'':(bt.k===10?'보스':bt.k+'스테이지');
 const retry=def?(def.again?`closeModal();B.def.again()`:''):`closeModal();startBattle(${bt.c},${bt.k},false)`;
 const out=def?`closeModal();S.subRep=null;go('${def.back}'${def.backArg?`,'${def.backArg}'`:''})`:`closeModal();MAPPANEL=true;MAPCH=${bt.c};go('map')`;
 m.innerHTML=`<div class="df18">
 <div class="dh18"><img class="dfi18" src="img/ui7/defeat.webp" alt="DEFEAT"><div class="dt18"><div><b>${title}</b>${tag?`<span class="tg18">${tag}</span>`:''}</div><small>${enemyEls.length?enemyEls.join('·')+' 상대 · ':''}${tm}에 전멸 · 웨이브 ${bt.wave}/${bt.waves}</small></div>
  ${rec?`<div class="pw18"><span>전투력</span><b>${fmt(pw)}</b><em>/ 추천 ${fmt(rec)}</em></div>`:''}</div>
 <div class="acs18">${cards}</div>
 <div class="bd18"><div class="rs18"><h3>패배 원인</h3>${R.map(r=>`<div class="rr18"><span class="ri18">${r.ic}</span><div><b>${esc(r.t)}</b><small>${esc(r.s)}</small></div></div>`).join('')}</div>
  <div class="rc18"><h3>추천 강화 <small>밀어서 더 보기</small></h3><div class="rcl18">${C.map((c,i)=>`<button class="rk18 ${i===0?'hi':''}" onclick="closeModal();${c.go}"><span class="rim18 ${c.el?'el':''}"><img src="${c.img}" alt=""></span><div><b>${esc(c.t)}</b><small>${esc(c.s)}</small></div><i>›</i></button>`).join('')}</div></div></div>
 <div class="db18"><button class="btn" onclick="${out}">나가기</button>${retry?`<button class="btn gold" onclick="${retry}">다시 도전</button>`:''}</div></div>`}
const _eb=window.endBattle;window.endBattle=function(win){const bt=B,lose=!win&&B&&!B.over;const r=_eb.apply(this,arguments);
 if(lose&&bt&&!(bt.def&&bt.def.mode==='raid')&&!S.auto)setTimeout(()=>{try{show(bt)}catch(e){console.warn(e)}},120);return r};
})();
