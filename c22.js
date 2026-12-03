// ======================= 22: 처음 등급 표기 바로잡기 (Claude, 2026-12-03) =======================
// 능력치표 "→" 왼쪽과 1레벨 성장 칸이 자질 하나로 다 똑같이 나오던 것 → 능력치마다 실제 1레벨 등급으로
(function(){
const lg=(r)=>{try{return lvGName11(r)}catch(e){return null}};
const avgR=a=>a.reduce((p,q)=>p+q,0)/a.length;
const _gi=window.gInfo;if(typeof _gi!=='function')return;
window.gInfo=gInfo=function(d){const I=_gi.apply(this,arguments);try{if(!d||!d.r||d.r.length<6)return I;
 const born=d.r.map(lg);if(born.some(x=>!x))return I;I.born=born;
 if((d.lv||1)<=1){I.now=born.slice();I.hpNow=born[0];I.fiveNow=lg(avgR(d.r.slice(1)))||I.fiveNow}}catch(e){}return I};
})();

// ======================= 알 팔기: 껍질이 가득 차도 막히지 않게 (넘치는 만큼 골드로) =======================
(function(){
window.eggSell=eggSell=function(L){if(!L||!L.length)return;const sr=e=>STARS.indexOf(byId[e.sid].t);L=L.slice().sort((a,b)=>sr(a)-sr(b));let sh=0,gd=0;const ids=new Set();
 for(const e of L){const t=byId[e.sid].t;const v=SHELL[t]||1;if(shTot()+v<=SHELL_CAP){shAdd(v);sh+=v}else gd+=Math.round(relGold(t)/2);ids.add(e.eid)}
 S.gold+=gd;S.eggs=S.eggs.filter(e=>!ids.has(e.eid));save(true);closeModal();
 toast(`알 ${fmt(ids.size)}개를 팔았어요${sh?` · 껍질 +${fmt(sh)}`:''}${gd?` · 껍질이 가득 차서 골드 +${fmt(gd)}`:''}`);go('hatch',null,true)};
})();

// ======================= 둥지 6칸 (부화 6마리씩 · 일괄 연출과 맞춤) =======================
(function(){
const NEST=6;
const trim=()=>{if(!S||!S.slots)return;while(S.slots.length<NEST)S.slots.push(null);
 if(S.slots.length>NEST){const extra=S.slots.slice(NEST);S.slots.length=NEST;
  // 넘친 칸의 알은 보관함으로 (빈 칸이 있으면 앞으로 옮김)
  extra.forEach(s=>{if(!s)return;const k=S.slots.findIndex(x=>!x);if(k>=0){S.slots[k]=s;return}if(s.egg&&!S.eggs.some(e=>e.eid===s.eid))S.eggs.push(s.egg)});save(true)}};
window.ensureHatchSlots=ensureHatchSlots=function(){trim()};
const _hh=SCENES.hatch.html;SCENES.hatch.html=function(){trim();const h=_hh.apply(this,arguments);trim();return h};
setTimeout(()=>{try{trim()}catch(e){}},1500);
})();
