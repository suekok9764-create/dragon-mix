// ======================= 23: 승리 결과 창 (시안 ① [확정] 전투 결과 · 성장) (Claude, 2026-12-04) =======================
// 위: VICTORY · 스테이지 · 획득 / 가운데: 드래곤 카드(레벨·종합 성장·경험치) / 아래: 고른 드래곤 능력치 성장표 / 맨 아래 버튼
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const FN=['체력','물리공격','물리방어','마법공격','마법방어','속도'];
const f1=v=>Math.abs(v)<10?(Math.round(v*100)/100).toFixed(2):String(Math.round(v));
const sumAll=(a)=>a.slice(1).reduce((p,q)=>p+q,0);
function sumUp(x){const n=x.lv1-x.lv;const gi=gInfo(x.d);const ex=gi.exp.map(v=>v*n);const gain=x.st1.map((b,i)=>b-x.st[i]);
 const exAll=ex[0]/4+sumAll(ex),gAll=gain[0]/4+sumAll(gain);return {n,gi,ex,gain,pct:exAll?(gAll/exAll-1)*100:0}}
function card(x,i,on){const d=x.d,sp=byId[d.sid];const U=sumUp(x);const up=U.n>0;const p=Math.round((x.p1||0)*100);
 const arrow=!up?'':U.pct>0.05?`<b class="u23">▲ ${Math.abs(U.pct).toFixed(1)}%</b>`:U.pct<-0.05?`<b class="d23">▼ ${Math.abs(U.pct).toFixed(1)}%</b>`:`<b class="e23">= ${Math.abs(U.pct).toFixed(1)}%</b>`;
 return `<button class="vc23 ${on?'on':''}" data-i="${i}" style="--t:${SC[sp.t]}"><img class="vf23" src="${faceImg(sp.id)}" alt=""><span class="vi23">
  <span class="vs23">${collectionStars(sp.t,13,d.p3)}</span>
  <span class="vn23">${ai(sp.a,20)}<b>${esc(d.nick||sp.n)}</b></span>
  <span class="vl23">Lv.${x.lv}${up?` → <b>${x.lv1}</b> · 종합 ${arrow}`:x.trip?' · 견학':''}</span>
  <span class="vx23"><i><em style="width:${up?100:p}%"></em></i><small>${p}%</small></span></span></button>`}
function table(x){const d=x.d,sp=byId[d.sid];const U=sumUp(x);const pb=persBonus(d.pers)||{};const ST6=ST;
 const pw0=power(x.st),pw1=power(x.st1);
 const rows=FN.map((n,i)=>{const b=pb[ST6[i]];const ex=U.ex[i],g=U.gain[i],df=g-ex,pc=ex?Math.abs(df)/ex*100:0;
  const ic=!U.n?'':df>0.5?'<i class="up23">▲</i>':df<-0.5?'<i class="dn23">▼</i>':'<i class="eq23">=</i>';
  return `<div class="tr23"><span class="tn23" style="color:${STC[ST6[i]]}">${n}${b?`<em>성격 +${b}%</em>`:''}</span>
   <span>${U.n?`+${f1(ex)} <small>(${f1(U.gi.exp[i])})</small>`:`<small>다음 레벨 +${f1(U.gi.exp[i])}</small>`}</span>
   <span>${U.n?`+${f1(g)} <small>(${f1(g/U.n)})</small>`:'<small>-</small>'}</span>
   <span class="df23">${U.n?`${ic}<b class="${df>0.5?'u23':df<-0.5?'d23':'e23'}">${df>=0?'+':''}${f1(df)}</b><small>${pc.toFixed(1)}%</small>`:'<small>-</small>'}</span>
   <b class="nv23">${fmt(Math.round(x.st1[i]))}</b><span class="gd23">${gr(U.gi.now[i],30)}</span></div>`}).join('');
 const e5=sumAll(U.ex),g5=sumAll(U.gain);
 return `<div class="th23"><img src="${faceImg(sp.id)}" alt=""><b>${esc(d.nick||sp.n)}</b>${d.pers?`<span class="pc23">${pchip8(d.pers,15)}<small>${esc(Object.entries(pb).map(([k,v])=>(FN[ST.indexOf(k)]||k)+' +'+v+'%').join(' · '))}</small></span>`:''}${U.n?`<span class="lu23">레벨 +${U.n}</span>`:''}
  <span class="pw23">전투력 ${fmt(Math.round(pw0))} → <b>${fmt(Math.round(pw1))}</b>${pw1>pw0?` <i>▲${fmt(Math.round(pw1-pw0))}</i>`:''}</span></div>
 <div class="hd23"><span>능력치</span><span>${gr(d.comp||d.g,18)} 급 기준 (레벨당)</span><span>실제 (레벨당)</span><span>기준보다</span><span>지금 능력치</span><span>등급</span></div>
 ${rows}
 <div class="tr23 tot23"><span class="tn23">종합<small>체력 / 5종</small></span><span>${U.n?`+${f1(U.ex[0])} / +${f1(e5)}`:'-'}</span><span>${U.n?`+${f1(U.gain[0])} / +${f1(g5)}`:'-'}</span>
  <span class="df23">${U.n?`<b class="${U.gain[0]-U.ex[0]>=0?'u23':'d23'}">${U.gain[0]-U.ex[0]>=0?'+':''}${f1(U.gain[0]-U.ex[0])}</b> / <b class="${g5-e5>=0?'u23':'d23'}">${g5-e5>=0?'+':''}${f1(g5-e5)}</b>`:'-'}</span>
  <b class="nv23">${fmt(Math.round(x.st1[0]))} / ${fmt(Math.round(sumAll(x.st1)))}</b><span class="gd23">${gr(U.gi.hpNow,30)}<i>/</i>${gr(U.gi.fiveNow,30)}</span></div>`}
function show(battle,win,auto){const m=document.getElementById('endm');if(!m||!m.isConnected||!win)return;const res=(battle.res||[]).filter(x=>x&&x.d);if(!res.length)return;
 const chips=[...m.querySelectorAll('.rs7')].filter(c=>!/경험치/.test(c.textContent)).map(c=>{const im=c.querySelector('img,svg');const n=(c.querySelector('b')||{}).textContent||'';const t=(c.querySelector('span')||{}).textContent||'';return `<span class="rc23" title="${esc(t)}">${im?im.outerHTML:''}<b>${esc(n)}</b></span>`});
 const c=battle.c,k=battle.k,ch=CH[c-1];const tm=typeof tclock==='function'?tclock(battle.t):'';const gx=res.reduce((a,x)=>Math.max(a,x.g||0),0);
 let sel=res.findIndex(x=>x.lv1>x.lv);if(sel<0)sel=0;
 const nx=k<10;const g=document.createElement('div');g.className='v23';
 g.innerHTML=`<div class="top23"><img class="vic23" src="img/ui7/victory.webp" alt="VICTORY"><div class="tt23"><div><b>${c}장 ${esc(ch.n)}</b><span class="tg23">${k===10?'보스':k+'스테이지'}</span></div><small>${ch.a.join('·')} 속성 지역 · 걸린 시간 ${tm} · 경험치 +${fmt(gx)}</small></div>
  ${chips.length?`<div class="rw23"><span>획득</span>${chips.join('')}</div>`:''}</div>
 <div class="cs23" style="--n:${res.length}">${res.map((x,i)=>card(x,i,i===sel)).join('')}</div>
 <div class="tb23"></div>
 <div class="bt23"><button class="btn" data-a="dt">드래곤 상세</button><button class="btn" data-a="re">다시 전투</button>
  <button class="btn" data-a="auto"><b>자동 전투</b><small>반복 설정 ›</small></button>
  <button class="btn gold" data-a="${nx?'nx':'map'}"><b>${nx?'다음 전투':'스테이지 고르기'}</b><small id="autoc">${auto?'':'&nbsp;'}</small></button></div>`;
 m.innerHTML='';m.classList.add('v23m');m.appendChild(g);
 const draw=()=>{g.querySelectorAll('.vc23').forEach((b,i)=>b.classList.toggle('on',i===sel));g.querySelector('.tb23').innerHTML=table(res[sel])};draw();
 g.querySelectorAll('.vc23').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw()});
 g.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
  if(a==='dt'){dragonPop8(res[sel].d.uid,'stat');return}
  closeModal();if(a==='re')startBattle(c,k,auto);if(a==='nx')startBattle(c,k+1,auto);if(a==='map'){MAPPANEL=true;MAPCH=c;go('map')}
  if(a==='auto'){if(typeof AUTOASK21!=='undefined')AUTOASK21=true;startBattle(c,k,false)}})}
const _eb=window.endBattle;window.endBattle=function(win){const battle=B,auto=S.auto,main=B&&!B.def;const r=_eb.apply(this,arguments);
 if(main&&win)setTimeout(()=>{try{show(battle,win,auto)}catch(e){console.warn(e)}},260);return r};
})();
