// ======================= 9: 자질 하나 · 처음 능력치 · 성장 등급 상한 · 성격 표시 · 믹스 확률 다듬기 =======================
(function(){
const css=t=>{const s=document.createElement('style');s.textContent=t;document.head.appendChild(s)};
const gi=g=>Math.max(0,G.indexOf(g==='EX'?'SSS':(g||'F')));
const SM=r=>1+((r||1)-1)*2/3;            // 저장된 값 → 처음 능력치 배율(0.8~1.2)
const RS=s=>1+(s-1)*1.5;                 // 처음 능력치 배율 → 저장 값
window.startMul9=SM;

// ---------- 1. 믹스 확률 다듬기 ----------
// 주부모 별이 높으면 조금 더 좋게 · 5성끼리 4성으로 떨어지는 비율 줄이기
Object.assign(MIX,{
 '2x1':[45,49,6,0,0,0],
 '3x1':[12,64,24,0,0,0],
 '3x2':[0,44,54.5,1.5,0,0],
 '4x2':[0,20,75.9,3.6,0.5,0],
 '4+x2':[0,12,82.7,4.5,0.8,0],
 '3x4':[0,0,92.65,6,1.2,0.15],
 '4x3':[0,0,89.1,9,1.6,0.3],
 '3x4+':[0,0,91.6,7,1.2,0.2],
 '4+x3':[0,0,87.65,10,2,0.35]});
Object.assign(MIX56,{
 '5x5':[30,25,35,9.7,0.3,0,0],
 '5x5+':[25,24,39,11.4,0.5,0.1,0],
 '5+x5':[20,22,43,14,0.7,0.3,0],
 '5+x5+':[15,20,46.7,16,1.5,0.8,0]});

// ---------- 2. 자질은 하나: 여섯 능력치 모두 같은 등급 성장치 ----------
window.growth=growth=function(d){const sp=byId[d.sid];if(!sp)return [0,0,0,0,0,0];const pb=persBonus(d.pers);const aw=d.aw||0;const gm=GM[d.g==='EX'?'SSS':d.g]||1;
 let g=ST.map((s,i)=>(sp.g[i]*gm+sp.g[i]*(pb[s]||0)/100)*(aw?1+.02*aw:1));if(d.p3)g=g.map(v=>v+.1);return g};

// ---------- 3. 처음 능력치: 종 기본값의 80%~120% (자질과 따로) ----------
{const _st=window.stats;window.stats=stats=function(d,lv){const s=_st.apply(this,arguments);if(!d||!d.r)return s;const sp=byId[d.sid];if(!sp)return s;return s.map((v,i)=>v+sp.l[i]*(SM(d.r[i])-d.r[i]))}}
if(typeof baseStats==='function'){const _bs=baseStats;baseStats=function(d){const s=_bs.apply(this,arguments);if(!d||!d.r)return s;const sp=byId[d.sid];return s.map((v,i)=>v+sp.l[i]*(SM(d.r[i])-d.r[i]))}}

// ---------- 4. 성장 등급: 레벨업으로 오른 양만 · 자질에서 최대 2단계 위 (1~3성은 최대 A) ----------
const ratioG=x=>{let k=0,b=9;for(let j=0;j<G.length;j++){const v=GM[G[j]];if(v===undefined)continue;const dd=Math.abs(v-x);if(dd<b-1e-9){b=dd;k=j}}return k}; // 가장 가까운 등급 (12-02)
const capOf=d=>10; // 성장 등급 상한 없음 (12-02 확정)
{const _gi=window.gInfo;window.gInfo=gInfo=function(d){const I=_gi(d);const sp=I.sp;const cap=capOf(d);const s5=a=>a.slice(1).reduce((p,q)=>p+q,0);
 I.born=ST.map(()=>d.g);I.now=I.m.map((v,i)=>G[Math.min(cap,ratioG(v/sp.g[i]))]);I.hpNow=I.now[0];I.fiveNow=G[Math.min(cap,ratioG(s5(I.m)/s5(sp.g)))];
 I.startPct=ST.map((_,i)=>Math.round(SM(d.r[i])*100));if((d.lv||1)<=1){I.now=ST.map(()=>d.g);I.hpNow=d.g;I.fiveNow=d.g}return I}}
if(typeof liveGrades==='function'){const _lg=liveGrades;liveGrades=function(d,acc,lv){const r=_lg.apply(this,arguments);if(!r)return r;const cap=capOf(d);r.per=r.per.map(g=>G[Math.min(cap,gi(g))]);r.tot=G[Math.min(cap,gi(r.tot))];return r}}

// ---------- 5. 새 알: 자질 하나 + 처음 능력치 + 안정 시약은 고른 능력치의 처음 값을 보장 ----------
mixFloor7=function(){return ST.map(()=>0)};
{const _mk=makeEgg;makeEgg=function(sid,opt={}){const e=_mk.apply(this,arguments);if(!e||!e.r)return e;const sp=byId[e.sid||sid];if(!sp)return e;
 let avg=-1,reag=[];
 if(opt.parents&&typeof MIXP!=='undefined'){const A=byUid(MIXP.a),B=byUid(MIXP.b);if(A&&B){avg=Math.round((gi(A.g)+gi(B.g))/2);reag=(typeof MIXOPT!=='undefined'&&MIXOPT.reag)||[];
  const fl=Math.max(0,Math.min(4,avg-3));if(gi(e.comp)<fl)e.comp=G[fl]}}
 if(e.comp==='EX')e.comp='SSS';e.g=e.comp;if(typeof clampGrow7==='function')clampGrow7(sp,e);e.comp=e.g;
 const lowS=avg<0||avg<=3?1:avg<=5?1.05:1.10;
 e.r=ST.map((_,i)=>{let s=.8+.4*(rnd()+rnd())/2;if(reag.includes(i))s=Math.max(s,lowS+rnd()*(1.2-lowS)*.3);return RS(Math.min(1.2,s))});
 e.v9=1;return e}}

// ---------- 6. 이미 있는 드래곤: 자질 = 성장 기준 등급 하나로 ----------
const norm=()=>{if(!window.S||!S.dragons)return;S.dragons.forEach(d=>{if(d.comp==='EX')d.comp='SSS';if(d.g==='EX')d.g='SSS';if(d.g&&d.comp!==d.g)d.comp=d.g;if(d.r)d.r=d.r.map(v=>Math.max(.7,Math.min(1.3,v)))});(S.eggs||[]).forEach(e=>{if(e.g&&e.comp!==e.g)e.comp=e.g})};
if(typeof save==='function'){const _sv=save;save=function(){try{norm()}catch(x){}return _sv.apply(this,arguments)}}
const t0=()=>{if(window.S&&S.dragons){norm()}else setTimeout(t0,300)};t0();

// ---------- 7. 성격 표시: 흰 글씨 + 성격 오라를 은은하게 ----------
const TA=p=>(typeof TRAIT_ART!=='undefined'&&TRAIT_ART.get&&TRAIT_ART.get(p))||null;
traitText=function(label,tier,size,extraClass=''){const a=TA(label);const c=(a&&a.color)||PTB8[tier]||'#adb5bd';
 return `<span class="ps8 ps9 ${extraClass}" style="--pc:${c};font-size:${size}px" title="${tier} 성격 · ${esc(label)}">${a&&a.image?`<i class="pa9" style="background-image:url(${a.image})"></i>`:''}<b>${esc(label)}</b>${tier!=='단일'?`<em>${tier}</em>`:''}</span>`};
window.pchip8=pchip8=function(name,size=16,extraClass=''){return name?traitText(name,persTier(name),size,extraClass):''};
css(`#game .ps8.ps9{position:relative;display:inline-flex !important;align-items:center;gap:4px;padding:2px 10px !important;border-radius:11px !important;overflow:hidden;isolation:isolate;
 background:radial-gradient(ellipse at 50% 60%,color-mix(in srgb,var(--pc) 55%,transparent),color-mix(in srgb,var(--pc) 18%,#0b1233) 75%) !important;box-shadow:none !important;border:0 !important;outline:0 !important;color:#fff !important;line-height:1.25 !important}
#game .ps9 .pa9{position:absolute;inset:-30% -10%;background-size:cover;background-position:center;opacity:.45;z-index:-1;filter:saturate(1.2)}
#game .ps9 b{color:#fff;font-weight:900;-webkit-text-stroke:3px #0b1233;paint-order:stroke fill}
#game .ps9 em{font-style:normal;font-size:.7em;padding:0 5px;border-radius:5px;background:#0b1233cc;color:#fff;font-weight:900}`);

// ---------- 8. 넘침 정리 ----------
css(`#game .level-readable{white-space:nowrap;display:inline-flex;align-items:baseline;max-width:none;overflow:visible}#game .mib{white-space:nowrap}`);

// ---------- 9. 확률표: 최저 보장 · 처음 능력치 새 규칙으로 ----------
try{PT7.forEach(x=>{if(x[0]==='stat')x[1]='처음 능력치';if(x[0]==='comp')x[1]='자질'})}catch(x){}
{const _pp=window.probPop;window.probPop=function(tab,hl){_pp.apply(this,arguments);const b=document.querySelector('#prob7 .pb7');if(!b)return;
 if(PTAB==='floor')b.innerHTML=`<table class="pt7"><thead><tr><th>두 부모 자질 평균</th><th>아이 자질 최저 보장</th><th>시약 넣은 능력치 처음 값</th></tr></thead><tbody>
  ${[['F~C','없음','100% 이상'],['B','E 이상','105% 이상'],['A','D 이상','105% 이상'],['S','C 이상','110% 이상'],['S+ 이상','B 이상','110% 이상']].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>
  <div class="pn7">자질은 하나예요 · 여섯 능력치가 모두 자질 등급만큼 레벨마다 커요<br>처음 능력치는 종 기본값의 80%~120% 사이로 태어나요 · 안정 시약은 고른 능력치(최대 3개)의 처음 값을 보장해요</div>`;
 if(PTAB==='stat')b.innerHTML=`<table class="pt7"><thead><tr><th>처음 능력치 (종 기본값 대비)</th><th>확률</th></tr></thead><tbody>
  ${[['80~90%',12.5],['90~100%',37.5],['100~110%',37.5],['110~120%',12.5]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}%</td></tr>`).join('')}</tbody></table>
  <div class="pn7">능력치마다 따로 정해져요 · 자질과는 상관없어요<br>성장 등급은 레벨업으로 오른 양으로 매기고, 자질에서 최대 2단계 위까지 올라가요 (1~3성은 최대 A)</div>`}}
css(`#prob7 .pn7{margin-top:12px;text-align:center;font-size:16px;line-height:1.6;color:#cfd6ff;white-space:nowrap}`);
// 성격 보너스 1/3 (12-02 확정: 단일 +6, 복합 +4/+3, 삼중 +3~4, 유일 +3)
if(typeof PERS!=='undefined'&&!window.PERS3){window.PERS3=1;PERS.forEach(p=>{const b=p[3];for(const k in b)b[k]=Math.round(b[k]/3)})}
})();
