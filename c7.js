// ======================= 대개편 7 (2026-11-30): 확률 규칙 · 계승 · 결과창 · 화면 정리 =======================
// ---------- 1. 능력치 자질 확률 (별마다 따로, F→SSS) ----------
const TW7={'1성 일반':[13,25,35.5,15,6.5,2.5,2.5,0,0,0,0],'2성 고급':[13,25,35.5,15,6.5,2.5,2.5,0,0,0,0],'3성 희귀':[13,25,35.5,15,6.5,2.5,2.5,0,0,0,0],
 '4성 영웅':[7,20,17,16.5,16.5,16.5,4,1.8,.7,0,0],'4성 영웅+':[5,17.5,17.5,17.5,17,17,5,2.4,1.1,0,0],
 '5성 전설':[3,15,15,17,19,21,5,2.5,1.4,.7,.4],'5성 전설+':[1,12.5,15.5,17.5,19.5,22,6,3,1.6,.8,.6],
 '6성 신화':[.5,7,22.5,20,18,16,7,4,2.5,1.5,1],'6성 신화+':[0,5,21.5,20,18,17,8,4.5,2.7,2,1.3],'7성 태초':[0,3,20.3,19,18.5,17.5,9,5,3.2,2.5,2]};
const SCAP7=t=>{const n=+t[0];return n<=3?6:n===4?8:10};
const NOF7=t=>t==='6성 신화+'||t==='7성 태초';
// 총합 자질 = 성장 등급: 처음엔 최고 S (1~3성 A) · 6성+·7성은 F 없음
function clampGrow7(sp,e){const cap=LOWT(sp.t)?5:6;['g','comp'].forEach(k=>{let i=G.indexOf(e[k]);if(i<0)return;if(i>cap)i=cap;if(NOF7(sp.t)&&i<1)i=1;e[k]=G[i]})}
// 믹스 최저 보장: 랜덤 2개 능력치만 (평균 −3단계, 최대 B) · 안정 시약 넣은 능력치는 꼭 보장 (+2단계, 최대 A, 최소 D)
function mixFloor7(A,B,reag){const avg=i=>Math.round((G.indexOf(statGrade(A.r[i]))+G.indexOf(statGrade(B.r[i])))/2);const idx=[0,1,2,3,4,5].sort(()=>rnd()-.5).slice(0,2);
 return ST.map((_,i)=>{const a=avg(i);if(reag&&reag.includes(i))return Math.max(2,Math.min(5,a-1));return idx.includes(i)?Math.max(0,Math.min(4,a-3)):0})}
{const _mk7=makeEgg;makeEgg=function(sid,opt={}){const sp=byId[sid];if(!sp)return _mk7.apply(this,arguments);
 let floor=opt.floor;if(opt.parents&&typeof MIXP!=='undefined'){const A=byUid(MIXP.a),Bd=byUid(MIXP.b);if(A&&Bd)floor=mixFloor7(A,Bd,(typeof MIXOPT!=='undefined'&&MIXOPT.reag)||[])}
 const cap=Math.min(opt.cap??10,SCAP7(sp.t));const w=TW7[sp.t];
 const e=_mk7.call(this,sid,{...opt,floor:null,cap:10});
 e.r=ST.map((_,i)=>rollStat(Math.min(floor?floor[i]:0,cap),cap,opt.center||1,w));e.comp=compGrade(sp,e.r);e.g=growthFrom(sp,e.r);clampGrow7(sp,e);return e}}

// ---------- 2. 별 등급 확률 (첫 부모가 앞) ----------
// 칸: [1성,2성,3성,4성,4성+,5성]
const MIX7={'1x1':[0,99,1,0,0,0],'1x2':[0,80,20,0,0,0],'2x1':[0,78,22,0,0,0],'1x3':[0,70,30,0,0,0],'3x1':[0,68,32,0,0,0],'1x3+':[0,65,35,0,0,0],'3+x1':[0,62,38,0,0,0],
 '2x2':[0,10,89,1,0,0],'2x3':[0,0,98.8,1.2,0,0],'3x2':[0,0,98.5,1.5,0,0],'2x3+':[0,0,98.6,1.4,0,0],'3+x2':[0,0,98.3,1.7,0,0],
 '2x4':[0,0,98.3,1.6,.1,0],'4x2':[0,0,97.6,2.2,.2,0],'2x4+':[0,0,98.05,1.8,.15,0],'4+x2':[0,0,97.4,2.4,.2,0],
 '3x3':[0,0,96.8,3,.2,0],'3x3+':[0,0,96.2,3.5,.3,0],'3+x3':[0,0,95.7,4,.3,0],'3+x3+':[0,0,94.5,5,.5,0],
 '3x4':[0,0,93.2,6,.8,0],'3+x4':[0,0,92,7,1,0],'3x4+':[0,0,93,6,1,0],'3+x4+':[0,0,89,8,3,0],
 '4x3':[0,0,88,10.5,1.5,0],'4x3+':[0,0,86.5,11.5,2,0],'4+x3':[0,0,85,12,3,0],'4+x3+':[0,0,83.5,13,3.5,0],
 '4x4':[0,0,0,94.95,5,.05],'4x4+':[0,0,0,92.92,7,.08],'4+x4':[0,0,0,91.91,8,.09],'4+x4+':[0,0,0,89.89,10,.11]};
const code7=d=>{const t=byId[d.sid].t;const c=SCODE[t];return c==='3'&&d.p3?'3+':c};
// 속성 확률
function attr7(aa,ab){const LD=x=>x==='빛'||x==='어둠';const at={};
 if(LD(aa)&&LD(ab)){if(aa===ab)at[aa]=5;else{at[aa]=3.5;at[ab]=1.5}BASE6.forEach(x=>at[x]=95/6)}
 else if(LD(aa)){at[aa]=3;at[ab]=30;BASE6.filter(x=>x!==ab).forEach(x=>at[x]=67/5)}
 else if(LD(ab)){at[ab]=.5;at[aa]=30;BASE6.filter(x=>x!==aa).forEach(x=>at[x]=69.5/5)}
 else if(aa===ab){at[aa]=50;BASE6.filter(x=>x!==aa).forEach(x=>at[x]=10)}
 else{at[aa]=30;at[ab]=20;BASE6.filter(x=>x!==aa&&x!==ab).forEach(x=>at[x]=12.5)}
 const so=MIXOPT.stone,sn=Math.min(MIXOPT.sn||0,IT('속성석:'+so));if(so&&sn>0&&at[so]>0){const add=LD(so)?.2*sn:3*sn;const others=Object.keys(at).filter(x=>x!==so&&!LD(x));const tot=others.reduce((a,x)=>a+at[x],0);const take=Math.min(add,tot);others.forEach(x=>at[x]-=take*at[x]/tot);at[so]+=take}
 return at}
{const _mi7=mixInfo;mixInfo=function(){const A=byUid(MIXP.a),Bd=byUid(MIXP.b);if(!A||!Bd)return _mi7.apply(this,arguments);const ta=byId[A.sid].t,tb=byId[Bd.sid].t;
 if(A.uid!==Bd.uid){const n1=+ta[0],n2=+tb[0];if((n1===1&&n2>=4&&n2<=4)||(n2===1&&n1>=4&&n1<=4))return {err:'1성은 3성까지만 섞을 수 있어요'};
  if(false&&(ta in S56)&&(tb in S56)&&(A.lv||1)<20)return {err:`5~6성 믹스는 첫 부모가 Lv.20 이상이어야 해요<br>${esc(byId[A.sid].n)} 지금 Lv.${A.lv||1}`}}
 const info=_mi7.apply(this,arguments);if(!info||info.err)return info;
 if(!info.hi){const k=code7(A)+'x'+code7(Bd);const row=MIX7[k];if(row){info.row=row.slice();info.key=k}}
 info.attr=attr7(byId[A.sid].a,byId[Bd.sid].a);return info}}
// 예상 능력치(믹스 미리보기)도 새 규칙으로
mixPredict=function(info){const A=byUid(MIXP.a),Bd=byUid(MIXP.b);const gn=!!($('#gn')&&$('#gn').checked);const key=[MIXP.a,MIXP.b,JSON.stringify(MIXOPT),gn,info.row.join(),7].join('|');if(MIXPRED&&MIXPRED.key===key)return MIXPRED;
 const N=1500;const per=ST.map(()=>G.map(()=>0)),comp=G.map(()=>0),grow=G.map(()=>0);const sp_=info.stars;const pools={};
 for(let n=0;n<N;n++){const st=wpick(info.row.map((p,i)=>[sp_[i],p]));const at=wpick(Object.entries(info.attr));const k=st+at;let P=pools[k];if(!P){P=DR.filter(d=>d.t===st&&d.a===at);if(!P.length)P=DR.filter(d=>d.t===st&&BASE6.includes(d.a));pools[k]=P}const sp=P[Math.floor(rnd()*P.length)];
  const fl=mixFloor7(A,Bd,MIXOPT.reag||[]);const cap=SCAP7(sp.t);const r=ST.map((_,i)=>rollStat(Math.min(fl[i],cap),cap,gn?1.04:1,TW7[sp.t]));const e={comp:compGrade(sp,r),g:growthFrom(sp,r)};clampGrow7(sp,e);
  r.forEach((x,i)=>per[i][G.indexOf(statGrade(x))]++);comp[G.indexOf(e.comp)]++;grow[G.indexOf(e.g)]++}
 const fl=ST.map((_,i)=>Math.max(0,Math.min(4,Math.round((G.indexOf(statGrade(A.r[i]))+G.indexOf(statGrade(Bd.r[i])))/2)-3)));
 MIXPRED={key,per:per.map(a=>a.map(x=>x/N*100)),comp:comp.map(x=>x/N*100),grow:grow.map(x=>x/N*100),floor:fl};return MIXPRED};

// ---------- 3. 3성+ (계승) ----------
{const _gw7=growth;growth=function(d){const g=_gw7.apply(this,arguments);return d&&d.p3?g.map(v=>v+.1):g}}
const KS_NEED=100,KS_LV=20;
function ksVal(x){if(x.eid)return 5;return (x.lv||1)>=20?20:10}
window.ksOpen=function(uid){const d=byUid(uid);if(!d)return;const sp=byId[d.sid];closeModal7('ksm');
 if(sp.t!=='3성 희귀'){lockMsg('계승은 3성 희귀 드래곤만 할 수 있어요');return}
 if(d.p3){lockMsg('이미 계승을 마친 3성+ 드래곤이에요');return}
 const gauge=d.ks||0;const pickD=S.dragons.filter(x=>x.uid!==d.uid&&byId[x.sid].t==='3성 희귀'&&!x.lock&&!(S.party||[]).includes(x.uid)&&!x.p3);const pickE=S.eggs.filter(e=>byId[e.sid]&&byId[e.sid].t==='3성 희귀');
 KSSEL=KSSEL&&KSSEL.uid===uid?KSSEL:{uid,d:new Set(),e:new Set()};const add=[...KSSEL.d].reduce((a,u)=>a+ksVal(byUid(u)||{}),0)+[...KSSEL.e].length*5;const tot=Math.min(KS_NEED,gauge+add);
 const m=document.createElement('div');m.className='modal';m.id='ksm';
 m.innerHTML=`<div class="glass pop ks7"><button class="x7" onclick="closeModal7('ksm')">✕</button><div class="t7">✦ 계승 · ${esc(sp.n)}</div>
 <div class="ksbar"><i style="width:${gauge}%"></i><i class="add" style="left:${gauge}%;width:${tot-gauge}%"></i><b>${tot} / ${KS_NEED}</b></div>
 <div class="kshelp">다른 3성 드래곤이나 3성 알을 넘겨서 게이지를 채워요 · 알 5 · 드래곤 10 · Lv.20 이상 드래곤 20</div>
 ${d.lv<KS_LV?`<div class="kswarn">Lv.${KS_LV} 이상이어야 계승할 수 있어요 (지금 Lv.${d.lv})</div>`:''}
 <div class="ksgrid">${pickD.map(x=>{const s=byId[x.sid];return `<button class="ksc ${KSSEL.d.has(x.uid)?'on':''}" onclick="ksTog('d','${x.uid}')"><img src="${faceImg(x.sid)}"><b>${esc(s.n)}</b><span>Lv.${x.lv} · +${ksVal(x)}</span></button>`}).join('')}
 ${pickE.map(e=>{const s=byId[e.sid];return `<button class="ksc egg ${KSSEL.e.has(e.eid)?'on':''}" onclick="ksTog('e','${e.eid}')"><div class="eg">${eggSvg(s,'',.5)}</div><b>${esc(s.n)} 알</b><span>+5</span></button>`}).join('')}
 ${!pickD.length&&!pickE.length?'<div class="ksnone">넘겨줄 3성 드래곤이나 알이 없어요</div>':''}</div>
 <div class="ksbtns"><button class="btn gold" ${d.lv<KS_LV||!add?'disabled':''} onclick="ksDo('${uid}')">${tot>=KS_NEED?'계승하기 → 3성+':'넘겨주기'}</button></div></div>`;$('#game').appendChild(m)};
let KSSEL=null;
window.ksTog=function(k,id){if(!KSSEL)return;const s=KSSEL[k];s.has(id)?s.delete(id):s.add(id);ksOpen(KSSEL.uid)};
window.ksDo=function(uid){const d=byUid(uid);if(!d||!KSSEL||d.lv<KS_LV)return;let add=0;
 [...KSSEL.d].forEach(u=>{const x=byUid(u);if(!x)return;add+=ksVal(x);S.dragons=S.dragons.filter(y=>y.uid!==u)});
 [...KSSEL.e].forEach(id=>{add+=5;S.eggs=S.eggs.filter(e=>e.eid!==id)});KSSEL=null;d.ks=Math.min(KS_NEED,(d.ks||0)+add);
 if(d.ks>=KS_NEED){d.p3=true;d.ks=0;d.lv=1;d.exp=0;d.acc=null;d.accLv=-1;ensureAcc(d);save(true);closeModal7('ksm');
  const m=document.createElement('div');m.className='modal';m.id='ksdone';m.onclick=()=>{m.remove();go('detail',uid,true)};m.innerHTML=`<div class="ksdone pop"><img class="bst" src="img/ui7/burst5.webp"><img class="dr" src="${imgT(d.sid)}"><b>영혼 계승 완료!</b><span>${esc(byId[d.sid].n)} → 3성+ · 모든 성장치 +0.1 · Lv.1부터 다시</span></div>`;$('#game').appendChild(m)}
 else{save(true);ksOpen(uid);toast(`계승 게이지 +${add}`)}};
window.closeModal7=function(id){const m=document.getElementById(id);if(m)m.remove()};
(function(){const st=document.createElement('style');st.textContent=`
.ks7{width:1080px;max-height:660px;padding:22px 26px;text-align:center;position:relative}
.x7{position:absolute;right:14px;top:12px;width:52px;height:52px;border-radius:50%;border:3px solid #d4a84a;background:radial-gradient(#26346e,#111a40);color:#fff;font-size:26px;font-weight:900;z-index:5}
.t7{font-size:28px;font-weight:900;color:#ffe28a;margin-bottom:12px}
.ksbar{position:relative;height:34px;border-radius:17px;background:#0a1030;box-shadow:inset 0 0 0 2px #d4a84a88;overflow:hidden;margin:0 60px}
.ksbar i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#7df5d6,#4dabf7)}.ksbar i.add{background:repeating-linear-gradient(45deg,#ffe066,#ffe066 8px,#f59f00 8px,#f59f00 16px);opacity:.85}
.ksbar b{position:relative;line-height:34px;font-size:20px;text-shadow:0 2px 4px #000}
.kshelp{margin:10px 0 4px;color:#cfd6ff;font-size:17px}.kswarn{color:#ff8787;font-size:18px;font-weight:900;margin:4px 0}
.ksgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin:12px 0;max-height:330px;overflow:auto}
.ksc{display:flex;flex-direction:column;align-items:center;padding:8px 4px;border-radius:14px;background:#0d1538;box-shadow:inset 0 0 0 2px #ffffff22;color:#fff}
.ksc.on{box-shadow:inset 0 0 0 3px #ffd43b,0 0 14px #ffd43b88;background:#2a2410}
.ksc img{width:86px;height:86px;object-fit:cover;border-radius:12px}.ksc .eg{height:86px;display:flex;align-items:center;justify-content:center}.ksc b{font-size:16px;white-space:nowrap;overflow:hidden;max-width:100%}.ksc span{font-size:15px;color:#ffe28a}
.ksnone{grid-column:1/-1;color:#aab3d6;font-size:18px;padding:30px}.ksbtns .btn{min-width:260px;min-height:58px;font-size:22px}
.ksdone{position:relative;width:640px;height:520px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:20px}
.ksdone .bst{position:absolute;left:50%;top:40px;width:440px;margin-left:-220px;animation:spin7 6s linear infinite}.ksdone .dr{position:relative;height:300px;filter:drop-shadow(0 0 20px #ffe066);margin-bottom:auto;margin-top:70px}
.ksdone b{font-size:46px;color:#ffe066;-webkit-text-stroke:2px #5a3a00;paint-order:stroke fill}.ksdone span{font-size:20px;color:#fff;margin-top:6px}
@keyframes spin7{to{transform:rotate(360deg)}}
`;document.head.appendChild(st)})();

// ---------- 4. 확률표 창 (작은 "확률" 버튼으로 열어요) ----------
const COMP7={'1~3성':[35,37.6,20.9,5.6,.8,.1,0],'4성':[4.7,14.4,26.9,28.9,17.6,7,.5],'4성+':[2.6,10.3,23.2,30.2,21.9,10.8,1],'5성':[.8,5.2,15.9,28,28.1,19,3],'5성+':[.2,2.6,11.1,25.2,30.6,25.3,5],'6성':[.1,1.7,9.9,24,30.4,26.9,7],'6성+':[0,.8,6.4,19.8,30.1,32.3,10.7],'7성':[0,.3,3.8,14.8,27.6,37,16.5]};
const PT7=[['m1','1성 조합'],['m2','2성 조합'],['m3','3성 조합'],['m4','4성 조합'],['m56','5~6성 조합'],['attr','속성'],['floor','최저 보장'],['stat','능력치 자질'],['comp','총합 자질']];
const PK7={m1:['1x1','1x2','2x1','1x3','3x1','1x3+','3+x1'],m2:['2x2','2x3','3x2','2x3+','3+x2','2x4','4x2','2x4+','4+x2'],m3:['3x3','3x3+','3+x3','3+x3+','3x4','3+x4','3x4+','3+x4+'],m4:['4x3','4x3+','4+x3','4+x3+','4x4','4x4+','4+x4','4+x4+']};
const C7={'1':'1성 일반','2':'2성 고급','3':'3성 희귀','3+':'3성 희귀','4':'4성 영웅','4+':'4성 영웅+','5':'5성 전설','5+':'5성 전설+','6':'6성 신화','6+':'6성 신화+','7':'7성 태초'};
const sch7=c=>`<span class="sch7" style="--c:${SC[C7[c]]||'#fff'}">${c.replace('+','')}성${c.includes('+')?'+':''}</span>`;
const gch7=g=>`<span class="gch7" style="color:${(typeof GCOL!=='undefined'&&GCOL[g])||'#fff'}">${g}</span>`;
const pc7=v=>v?`<b>${+v.toFixed(3)}</b>`:'<i>-</i>';
let PTAB='m3',PHL='';
window.probPop=function(tab,hl){if(tab)PTAB=tab;if(hl!==undefined)PHL=hl;closeModal7('prob7');let body='';
 if(PK7[PTAB]){const cols=['1','2','3','4','4+','5'];const used=cols.filter((c,i)=>PK7[PTAB].some(k=>MIX7[k][i]));
  body=`<table class="pt7"><tr><th>첫 부모 × 두 번째</th>${used.map(c=>`<th>${sch7(c)}</th>`).join('')}</tr>${PK7[PTAB].map(k=>{const [a,b]=k.split('x');const row=MIX7[k];return `<tr class="${k===PHL?'hl':''}"><td>${sch7(a)} × ${sch7(b)}</td>${used.map(c=>`<td>${pc7(row[cols.indexOf(c)])}</td>`).join('')}</tr>`}).join('')}</table><div class="pn7">첫 부모가 높을수록 조금 더 좋아요 · 같은 별끼리가 가장 좋아요 · 3성이 낀 조합에서는 5성이 안 나와요</div>`}
 else if(PTAB==='m56'){const cols=['5','5+','6','6+','7'];body=`<table class="pt7"><tr><th>부모</th>${cols.map(c=>`<th>${sch7(c)}</th>`).join('')}</tr>${Object.entries(MIX56).map(([k,r])=>{const [a,b]=k.split('x');return `<tr class="${k===PHL?'hl':''}"><td>${sch7(a)} × ${sch7(b)}</td>${r.map(v=>`<td>${pc7(v)}</td>`).join('')}</tr>`}).join('')}</table><div class="pn7">7성 태초는 태고의 비늘을 넣었을 때만 · 첫 부모 Lv.20 이상</div>`}
 else if(PTAB==='attr'){const R=[['일반','다른 일반','-','30','20','12.5'],['일반','같은 일반','-','50','-','10'],['일반','빛·어둠','0.5','30','-','13.9'],['빛·어둠','일반','3','-','30','13.4'],['빛·어둠','빛·어둠','5','-','-','15.8']];
  body=`<table class="pt7"><tr><th>첫 부모</th><th>두 번째 부모</th><th>${ai('빛',22)}${ai('어둠',22)} 빛·어둠</th><th>첫 부모 속성</th><th>두 번째 속성</th><th>나머지 각</th></tr>${R.map(r=>`<tr>${r.map((v,i)=>`<td>${i<2?`<span class="ld7">${v}</span>`:v==='-'?'<i>-</i>':`<b>${v}</b>`}</td>`).join('')}</tr>`).join('')}</table><div class="pn7">단위 % · 속성석을 넣으면 그 속성이 더 잘 나와요</div>`}
 else if(PTAB==='floor'){const R=[['F~C','없음','D'],['B','E','C'],['A','D','B'],['S','C','A'],['S+ 이상','B','A']];
  body=`<table class="pt7"><tr><th>두 부모 평균 등급</th><th>랜덤 2개 능력치 보장</th><th>안정 시약 넣은 능력치</th></tr>${R.map(r=>`<tr><td>${r[0].split('~').map(x=>gch7(x.replace(' 이상',''))).join('~')}${r[0].includes('이상')?' 이상':''}</td><td>${r[1]==='없음'?'<i>없음</i>':gch7(r[1])+' 이상'}</td><td>${gch7(r[2])} 이상</td></tr>`).join('')}</table><div class="pn7">6개 능력치 중 랜덤 2개만 보장돼요 · 시약을 넣은 능력치는 반드시 보장 (최대 3개)</div>`}
 else if(PTAB==='stat'){const R=[['1~3성','3성 희귀'],['4성','4성 영웅'],['4성+','4성 영웅+'],['5성','5성 전설'],['5성+','5성 전설+'],['6성','6성 신화'],['6성+','6성 신화+'],['7성','7성 태초']];
  body=`<table class="pt7 sm"><tr><th>별</th>${G.map(g=>`<th>${gch7(g)}</th>`).join('')}</tr>${R.map(([n,t])=>`<tr class="${PHL===t?'hl':''}"><td><span class="sch7" style="--c:${SC[t]}">${n}</span></td>${TW7[t].map(v=>`<td>${pc7(v)}</td>`).join('')}</tr>`).join('')}</table><div class="pn7">능력치 6개를 하나씩 따로 굴려요 · 단위 %</div>`}
 else if(PTAB==='comp'){const R=Object.keys(COMP7);const tm={'1~3성':'3성 희귀','4성':'4성 영웅','4성+':'4성 영웅+','5성':'5성 전설','5성+':'5성 전설+','6성':'6성 신화','6성+':'6성 신화+','7성':'7성 태초'};
  body=`<table class="pt7"><tr><th>별</th>${['F','E','D','C','B','A','S'].map(g=>`<th>${gch7(g)}</th>`).join('')}</tr>${R.map(n=>`<tr class="${PHL===tm[n]?'hl':''}"><td><span class="sch7" style="--c:${SC[tm[n]]}">${n}</span></td>${COMP7[n].map(v=>`<td>${pc7(v)}</td>`).join('')}</tr>`).join('')}</table><div class="pn7">총합 자질 = 성장 등급 · 처음엔 최고 S (1~3성은 A) · S+·SS는 각성으로만 · 6성+·7성은 F 없음</div>`}
 const m=document.createElement('div');m.className='modal';m.id='prob7';m.innerHTML=`<div class="glass pop pw7"><button class="x7" onclick="closeModal7('prob7')">✕</button><div class="t7">확률표</div><div class="ptab7">${PT7.map(([k,t])=>`<button class="${PTAB===k?'on':''}" onclick="probPop('${k}')">${t}</button>`).join('')}</div><div class="pb7">${body}</div></div>`;$('#game').appendChild(m)};
window.probBtn=(tab,hl)=>`<button class="pbtn7" onclick="event.stopPropagation();probPop('${tab}','${hl||''}')">확률</button>`;
(function(){const st=document.createElement('style');st.textContent=`
.pw7{width:1180px;height:660px;padding:20px 28px;position:relative;display:flex;flex-direction:column;align-items:center}
.ptab7{display:flex;gap:6px;justify-content:center;margin-bottom:12px;flex-wrap:nowrap}.ptab7 button{padding:8px 14px;border-radius:12px;border:2px solid #ffffff22;background:#0d1538;color:#cfd6ff;font-size:17px;font-weight:900;white-space:nowrap}.ptab7 button.on{background:linear-gradient(#ffe066,#f08c00);color:#3a2200;border-color:#fff6}
.pb7{flex:1;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center}
.pt7{border-collapse:separate;border-spacing:0 4px;font-size:19px;min-width:760px}.pt7.sm{font-size:16px}.pt7 th{color:#ffe28a;font-weight:900;padding:4px 10px;white-space:nowrap}.pt7 td{text-align:center;padding:5px 12px;background:#0d1538;white-space:nowrap}
.pt7 td:first-child{border-radius:10px 0 0 10px;text-align:left}.pt7 td:last-child{border-radius:0 10px 10px 0}.pt7 tr.hl td{background:#3a2e08;box-shadow:inset 0 2px 0 #ffd43b,inset 0 -2px 0 #ffd43b}
.pt7 b{color:#fff}.pt7 i{color:#ffffff44;font-style:normal}
.sch7{display:inline-block;padding:1px 10px;border-radius:9px;background:color-mix(in srgb,var(--c) 30%,#0b1030);box-shadow:inset 0 0 0 2px var(--c);color:#fff;font-weight:900}
.gch7{font-weight:900;font-size:1.1em;-webkit-text-stroke:.6px #000}.ld7{font-weight:900}
.pn7{margin-top:10px;color:#aab3d6;font-size:16px}
.pbtn7{padding:4px 12px;border-radius:10px;border:2px solid #d4a84a;background:linear-gradient(#26346e,#111a40);color:#ffe28a;font-weight:900;font-size:15px;line-height:1.2;white-space:nowrap}
`;document.head.appendChild(st)})();

// ---------- 5. 화면 이동: 그린 뒤 손질 + 닫으면 원래 보던 곳으로 ----------
const POST7={};let LASTARG7=undefined,DBACK7=null;
{const _go7=window.go;window.go=function(n,a,q){const from=SCENE,fa=LASTARG7;
 if(n==='detail'&&from&&from!=='detail')DBACK7={s:from,a:fa,re:window.REOPEN7||null};window.REOPEN7=null;
 const r=_go7.apply(this,arguments);LASTARG7=a;try{(POST7[n]||[]).forEach(f=>f(a))}catch(e){console.error(e)}return r}}
const post7=(n,f)=>{(POST7[n]=POST7[n]||[]).push(f)};
window.detailBack7=function(){const b=DBACK7;DBACK7=null;if(b&&b.s&&b.s!=='detail'){go(b.s,b.a,true);if(b.re)setTimeout(b.re,0)}else go('list')};
post7('detail',()=>{const bk=document.querySelector('#game .scene > button.back, #game .scene button.btn.gray.back');if(bk){bk.removeAttribute('onclick');bk.onclick=e=>{e.stopPropagation();detailBack7()}}});
// 믹스 확률 칸에 확률 버튼
post7('mix',()=>{const tabs=[...document.querySelectorAll('#game .scene button.tab')].find(b=>/확률/.test(b.textContent));const row=tabs&&tabs.parentNode;if(row&&!row.querySelector('.pbtn7')){const info=mixInfo();const k=info&&!info.err?info.key:'';const tab=info&&info.hi?'m56':(k&&Object.keys(PK7).find(t=>PK7[t].includes(k)))||'m3';row.style.alignItems='center';row.insertAdjacentHTML('beforeend',`<span style="margin-left:auto"></span>${probBtn(tab,k)}`)}});

// ---------- 6. 전투 결과 창: 왼쪽 보상 · 가운데 VICTORY · 오른쪽 버튼 · 아래 드래곤 카드 크게 ----------
const SC7=['체력','물공','물방','마공','마방','속도'];
function vcard7(x){const d=x.d,sp=byId[d.sid];const gi=gInfo(d);const up=x.lv1>x.lv;const n=x.lv1-x.lv;
 const rows=ST.map((s,i)=>{const a=x.st[i],b=x.st1[i],gain=b-a,ex=gi.exp[i]*n;const ok=gain>=ex-1e-9;
  return `<tr><td class="sn" style="color:${STC[s]}">${SC7[i]}</td><td class="sv">${up?`${a}<em>→</em><b>${b}</b>`:`<b>${b}</b>`}</td><td class="sg">${up?`<span class="${ok?'up':'dn'}">+${gain}</span><small>기대 +${ex<10?ex.toFixed(1):Math.round(ex)}</small>`:`<small>다음 Lv +${gi.exp[i]<10?gi.exp[i].toFixed(1):Math.round(gi.exp[i])}</small>`}</td><td class="sl">${gr(gi.now[i],26)}</td></tr>`}).join('');
 const g5=a=>a.slice(1).reduce((p,q)=>p+q,0);const gainAll=x.st1[0]/4+g5(x.st1)-(x.st[0]/4+g5(x.st));const exAll=(gi.exp[0]/4+g5(gi.exp))*n;const pct=exAll?Math.round((gainAll/exAll-1)*100):0;
 const p0=Math.round((x.p0||0)*100),p1=Math.round((x.p1||0)*100);
 return `<div class="vc7 ${up?'up':''}" style="--t:${SC[sp.t]}"><div class="vh"><img class="vf" src="${faceImg(sp.id)}"><div class="vi"><div class="vn"><b>${esc(sp.n)}</b>${d.p3?'<i class="p3">3성+</i>':''}</div><div class="vb">${sc(sp.t)}${d.pers?`<span class="vp">${esc(d.pers)}</span>`:''}${x.trip?'<span class="vp tr">견학</span>':''}</div></div>${up?`<img class="vlu" src="img/ui7/lvup.webp">`:''}</div>
 <div class="vlv"><b>Lv.${x.lv}${up?` → <span>${x.lv1}</span>`:''}</b><div class="vx"><i style="width:${up?100:p1}%"></i></div><em>+${fmt(x.g)}</em></div>
 <table class="vt">${rows}</table>
 <div class="vsum">${up?(pct>=0?`<span class="up">기대보다 +${pct}%</span>`:`<span class="dn">기대보다 ${pct}%</span>`):`<span class="mid">경험치 ${p1}% · 레벨업까지 ${100-p1}%</span>`}</div></div>`}
{const _eb7=endBattle;endBattle=function(win){const bc=B&&B.c,bk=B&&B.k;const r=_eb7.apply(this,arguments);setTimeout(()=>{const m=document.getElementById('endm');if(!m||m.dataset.v7)return;m.dataset.v7=1;const g=m.querySelector('.glass');if(!g)return;
 const ICO7=n=>/모래시계/.test(n)?`<img src="${UIP.hour}">`:/둥지/.test(n)?`<img src="${UIP.nestc}">`:/골드/.test(n)?`<img src="${UIP.gold}">`:'';const chips=[];[...g.querySelectorAll('.rwc,.rw9')].forEach(c=>{const ic=c.querySelector('img,svg');const cl=c.cloneNode(true);cl.querySelectorAll('img,svg').forEach(x=>x.remove());cl.textContent.split('·').map(x=>x.trim()).filter(Boolean).forEach((tx,j)=>{const mm=tx.match(/^(.*?)\s*([\d,]+)$/);const t=mm?mm[1]:tx;chips.push({ic:ICO7(t)||(ic&&j===0?ic.outerHTML.replace(/style="[^"]*"/,''):''),n:mm?mm[2]:'',t})})});const tm=(g.querySelector('.rwr9 em')||{}).textContent||'';
 const cap=[...g.querySelectorAll('button[onclick^="tryCapture"]')];let capHtml='';if(cap.length){capHtml=`<div class="vcap"><b>포획 기회! 한 마리를 골라요</b><div>${cap.map(b=>b.outerHTML).join('')}</div></div>`}
 const res=(B&&B.res)||[];const nx=win&&bk<10;
 const rw=chips.map(c=>`<div class="rs7">${c.ic}<b>${c.n}</b><span>${/^경험치/.test(c.t)?'경험치 (1마리당)':c.t}</span></div>`).join('');
 g.className='glass pop v7'+(win?'':' lose');g.removeAttribute('style');
 g.innerHTML=`<div class="vtop"><div class="vrw">${win?rw:''}</div><div class="vtt"><img src="img/ui7/${win?'victory':'defeat'}.webp"><span>${win?`${bc}-${bk} 클리어 · ${tm}`:'드래곤을 키우거나 상성이 유리한 속성을 데려가 보자'}</span></div>
 <div class="vbt"><button class="btn gray" onclick="closeModal();go('main')">홈으로</button><button class="btn" onclick="closeModal();MAPPANEL=true;MAPCH=${bc};go('map')">지도</button><button class="btn ${nx?'':'gold'}" onclick="closeModal();startBattle(${bc},${bk},${S.auto})">다시 도전</button>${nx?`<button class="btn gold" onclick="closeModal();startBattle(${bc},${bk+1},${S.auto})">다음 스테이지</button>`:''}</div></div>
 ${win&&res.length?`<div class="vcards" style="--n:${res.length}">${res.map(vcard7).join('')}</div>`:''}${capHtml}<div id="autoc" class="vauto"></div>`},60);return r}}
// 전투 중에는 레벨업 창을 띄우지 않아요 (결과 창 카드에 보여줘요) · 자동 사냥 레벨업은 모아 두었다가 끌 때 한 번에
{const _ls7=window.lvShow;window.lvShow=function(){if(SCENE==='battle'){LVQ={};return}return _ls7.apply(this,arguments)}}
{const _ho7=huntOne;huntOne=function(){const h=S.hunt;const lv0={};S.party.map(byUid).filter(Boolean).forEach(d=>lv0[d.uid]=d.lv);if(S.trip){const t=byUid(S.trip);if(t)lv0[t.uid]=t.lv}const keys=new Set(Object.keys(LVQ));const g0=S.gold,n0=S.nest,h0=S.hour;
 const u=_ho7.apply(this,arguments);if(u===null)return null;Object.keys(LVQ).forEach(k=>{if(!keys.has(k))delete LVQ[k]});
 h.sum=h.sum||{lv:{},gold:0,nest:0,hour:0,runs:0,t0:Date.now()};const sm=h.sum;sm.runs++;sm.gold+=S.gold-g0;sm.nest+=Math.max(0,S.nest-n0);sm.hour+=Math.max(0,S.hour-h0);
 Object.entries(lv0).forEach(([id,l])=>{const d=byUid(id);if(d&&d.lv>l){sm.lv[id]=sm.lv[id]||[l,l];sm.lv[id][1]=d.lv}});return []}}
(function(){const st=document.createElement('style');st.textContent=`
#endm .glass.v7{width:calc(100% - 40px);max-width:1520px;height:700px;max-height:700px;padding:16px 20px 12px;display:flex;flex-direction:column;gap:10px;overflow:hidden;text-align:center}
#endm .glass.v7.lose{width:900px;height:auto}
.vtop{margin-top:16px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:14px;height:150px;flex:none}
.vrw{display:flex;gap:8px;justify-content:flex-start;align-items:center;flex-wrap:nowrap;overflow:hidden}
.rs7{position:relative;width:104px;height:104px;flex:none;background:url(img/ui7/rslot.webp) center/100% 100% no-repeat;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-top:6px}
.rs7 img,.rs7 svg{width:46px;height:46px;object-fit:contain}.rs7 b{font-size:19px;color:#ffe066;line-height:1.1;-webkit-text-stroke:.5px #000}.rs7 span{font-size:12px;color:#cfd6ff;white-space:nowrap;line-height:1.1}
.vtt{display:flex;flex-direction:column;align-items:center}.vtt img{height:104px;animation:gzbZoom2 .45s cubic-bezier(.2,1.6,.4,1)}.vtt span{font-size:18px;color:#cfd6ff;margin-top:2px;white-space:nowrap}
.v7.lose .vtop{grid-template-columns:1fr;height:auto}.v7.lose .vrw{display:none}.v7.lose .vtt img{height:90px}
.vbt{display:grid;grid-template-columns:1fr 1fr;gap:8px;justify-self:end}.vbt .btn{min-width:150px;min-height:52px;font-size:19px !important;padding:6px 10px;white-space:nowrap}
.v7.lose .vbt{justify-self:center;grid-template-columns:repeat(3,auto)}
.vcards{flex:1;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:10px;min-height:0}
.vc7{position:relative;border-radius:16px;background:linear-gradient(180deg,color-mix(in srgb,var(--t) 22%,#121a40),#0b1130 40%);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--t) 70%,#000),0 6px 14px #0008;padding:10px 12px;display:flex;flex-direction:column;gap:6px;text-align:left;min-width:0}
.vc7.up{box-shadow:inset 0 0 0 3px #ffd43b,0 0 18px #ffd43b66}
.vh{display:flex;align-items:center;gap:10px;position:relative}.vf{width:74px;height:74px;border-radius:12px;object-fit:cover;flex:none;box-shadow:0 0 0 2px var(--t)}
.vi{min-width:0;flex:1}.vn{display:flex;align-items:center;gap:6px}.vn b{font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vb{display:flex;gap:6px;align-items:center;margin-top:4px;flex-wrap:nowrap}
.vp{padding:1px 8px;border-radius:8px;background:#2b3570;font-size:14px;font-weight:900;white-space:nowrap}.vp.tr{background:#5c3b00}.p3{font-style:normal;padding:0 6px;border-radius:7px;background:#1c7ed6;font-size:13px;font-weight:900}
.vlu{position:absolute;left:50%;top:-30px;height:34px;transform:translateX(-50%);filter:drop-shadow(0 2px 4px #000);z-index:2}.vc7.up{padding-top:22px}
.vlv{display:flex;align-items:center;gap:8px}.vlv b{font-size:19px;white-space:nowrap}.vlv b span{color:#ffe066}.vx{flex:1;height:10px;border-radius:5px;background:#000a;overflow:hidden}.vx i{display:block;height:100%;background:linear-gradient(90deg,#4dabf7,#7df5d6)}.vlv em{font-style:normal;color:#7df5d6;font-weight:900;font-size:16px;white-space:nowrap}
.vt{width:100%;border-collapse:collapse;flex:1}.vt td{padding:2px 0;font-size:17px;white-space:nowrap;height:33px}.vt .sn{font-weight:900;width:44px}.vt .sv b{font-size:19px}.vt .sv em{font-style:normal;color:#aab3d6;margin:0 3px}
.vt .sg{text-align:right;padding-right:6px}.vt .sg span{font-weight:900;font-size:18px}.vt .sg small{display:block;font-size:12px;color:#aab3d6;line-height:1}.vt .sl{width:34px;text-align:center}
.up{color:#8ce99a}.dn{color:#ff8787}.mid{color:#aab3d6}
.vsum{margin-top:auto;text-align:center;font-size:18px;font-weight:900;padding:4px;border-radius:10px;background:#0006}
.vcap{flex:none}.vcap b{color:#8ce99a;font-size:18px}.vcap>div{display:flex;gap:8px;justify-content:center;margin-top:6px}.vcap .glass{width:110px !important}
.vauto{flex:none;font-size:15px;color:#aab3d6;min-height:18px}
.pw7 .t7{margin-top:16px}
`;document.head.appendChild(st)})();

// 둥지 아이템 그림은 '빈 둥지' (드래곤 둥지 건물 그림 아님)
try{RWI.nest='nestc'}catch(e){}

// ---------- 7. 드래곤 카드: 한 줄 4마리 · 겹침 없이 (성장 글자는 아래 줄로, 성장률은 배지 그림) ----------
const gbImg=p=>`img/ui7/gb${p>=110?3:p>=105?2:p>=100?1:0}.webp`;
function fixCards7(root){(root||document).querySelectorAll('.fcard:not(.c7)').forEach(c=>{c.classList.add('c7');const fg=c.querySelector('.fgr'),fb=c.querySelector('.fbot');
 if(fg&&fb){const q=fb.querySelector('.fq');fg.classList.add('fgr7');if(q)q.after(fg);else fb.prepend(fg)}
 const pb=c.querySelector('.gpb9');if(pb){const p=parseInt(pb.textContent)||0;pb.style.backgroundImage=`url(${gbImg(p)})`}
 const left=[...c.children].find(x=>/남은 횟수/.test(x.textContent)&&x.style.position==='absolute');if(left){left.className='mleft7';left.removeAttribute('style');const m=left.textContent.match(/(\d+)\s*\/\s*(\d+)/);if(m)left.innerHTML=`<span>남은 횟수</span><b>${m[1]}<small>/${m[2]}</small></b>`}})}
['list','mixpick','dex'].forEach(n=>post7(n,()=>fixCards7(document.getElementById('game'))));
new MutationObserver(()=>{if(document.querySelector('#game .fcard:not(.c7)'))fixCards7(document.getElementById('game'))}).observe(document.getElementById('game')||document.body,{childList:true,subtree:true});
// 맨 왼쪽 "전체" (기본 선택)
function allChip7(row,on,fn,cls){if(!row||row.querySelector('.all7'))return;const b=document.createElement('button');b.className=(cls||'fchip')+' all7'+(on?' on':'');b.style.setProperty('--c','#ffe28a');b.textContent='전체';b.onclick=e=>{e.stopPropagation();fn()};row.prepend(b);
 if(row.classList.contains('filrow')){const n=row.children.length;row.style.gridTemplateColumns=`repeat(${n},1fr)`}}
post7('list',()=>{const rows=document.querySelectorAll('#game .scene .filrow');if(rows[0])allChip7(rows[0],!FIL.star,()=>{FIL.star=null;go('list',undefined,true)});if(rows[1])allChip7(rows[1],!FIL.attr,()=>{FIL.attr=null;go('list',undefined,true)})});
post7('dex',a=>{const rows=document.querySelectorAll('#game .scene .filrow');if(rows[0])allChip7(rows[0],!DEXSTAR,()=>{DEXSTAR=null;go('dex',DEXOF,true)});if(rows[1])allChip7(rows[1],!DEXATTR,()=>{DEXATTR=null;go('dex',DEXOF,true)})});
post7('mixpick',()=>{const r=document.querySelector('#game .scene .hfrow.mpf');if(r)allChip7(r,!r.querySelector('.hfc.on'),()=>{if(typeof mpClr==='function')mpClr()},'hfc')});
(function(){const st=document.createElement('style');st.textContent=`
#game .scene .grid5{grid-template-columns:repeat(4,228px) !important;justify-content:center;column-gap:56px !important}#game .scene .grid5:has(.mleft7){row-gap:56px !important;padding-bottom:40px}
.fcard.c7 .fbot{display:flex !important;align-items:center;justify-content:space-between;gap:6px;overflow:visible !important;height:auto !important;min-height:36px;padding:2px 8px !important}.fcard.c7 .fbot .fq{flex:none;display:flex;align-items:center;gap:2px;font-size:14px !important;white-space:nowrap}.fcard.c7 .fbot .fq .glt{--s:24px !important}.fcard.c7 .fpw{flex:none;font-size:20px !important;white-space:nowrap}.fcard.c7 .fpw small{display:none}.fcard.c7 .fpw::before{content:'⚔';font-size:14px;margin-right:2px;color:#ffe28a}.fcard.c7 .fgr7{flex:none;flex-direction:row !important;white-space:nowrap;position:static !important;display:flex;width:auto !important;height:auto !important;align-items:center;gap:2px;transform:none !important}
.fcard.c7 .fgr7 small{font-size:13px !important;color:#cfd6ff;position:static !important;transform:none !important}.fcard.c7 .fbot .glt{width:26px !important;height:26px !important;font-size:0}.fcard.c7 .fbot .glt img{width:26px !important;height:26px !important;object-fit:contain}.fcard.c7 .fbot .glt i{font-size:11px !important;position:absolute;right:-8px;bottom:0}.fcard.c7 .fbot .glt{position:relative}.fcard.c7 .fgr7 .glt{--s:24px !important}
.fcard.c7 .gpb9{background:center/100% 100% no-repeat;width:74px;height:36px;display:flex;align-items:center;justify-content:center;padding:0 0 6px;box-shadow:none !important;border:0 !important;border-radius:0 !important;color:#fff !important;font-weight:900;-webkit-text-stroke:.4px #000;top:40px !important;right:4px !important;background-color:transparent !important}
.mleft7{position:absolute;left:50%;bottom:-34px;transform:translateX(-50%);z-index:7;display:flex;align-items:center;gap:6px;padding:2px 12px;border-radius:12px;background:linear-gradient(#1b2656,#0b1130);border:2px solid #d4a84a;white-space:nowrap;pointer-events:none}
.mleft7 span{font-size:14px;color:#cfd6ff}.mleft7 b{font-size:20px;color:#8ce99a}.mleft7 small{font-size:14px;color:#aab3d6}
.all7.fchip,.all7.hfc{font-weight:900}.all7.on{background:linear-gradient(#ffe066,#f08c00) !important;color:#3a2200 !important;box-shadow:0 0 0 2px #fff6 !important}
`;document.head.appendChild(st)})();

// ---------- 8. 일괄 부화 결과: 좋은 등급부터 · 등급 표시 · 등급 빛 그림 · 눌러서 상세 → 닫으면 다시 결과로 ----------
let HRES7=[];
function hresShow7(){document.querySelectorAll('#game .modal.hatres').forEach(m=>m.remove());const L=HRES7.map(byUid).filter(Boolean);if(!L.length)return;
 const si=d=>STARS.indexOf(byId[d.sid].t);L.sort((a,b)=>(si(b)-si(a))||(G.indexOf(b.g)-G.indexOf(a.g))||(G.indexOf(b.comp)-G.indexOf(a.comp)));
 const best=L[0],bs=byId[best.sid];const n=+bs.t[0];
 const m=document.createElement('div');m.className='modal hatres h7';m.innerHTML=`<div class="hr7"><div class="hrt"><b>일괄 부화 · ${L.length}마리</b><span class="hbest" style="--c:${SC[bs.t]}">이번 최고 ${collectionStars(bs.t,19,best.p3)} ${esc(bs.n)}</span></div>
 <div class="hgrid" style="--n:${Math.min(5,L.length)}">${L.map((d,i)=>{const sp=byId[d.sid];const k=+sp.t[0];const bst=k>=7?7:k>=6?6:k>=5?5:0;return `<div class="hc7 pop" style="animation-delay:${(i*.12).toFixed(2)}s;--t:${SC[sp.t]}" onclick="hresOpen7('${d.uid}')">${bst?`<img class="hb7" src="img/ui7/burst${bst}.webp">`:''}<div class="hin"><div class="hat">${ai(sp.a,26)}</div><img class="him" src="${imgT(sp.id)}"><b>${esc(sp.n)}</b><div class="hst">${collectionStars(sp.t,18,d.p3)}</div><div class="hatch-grades">${collectionGrades(d)}</div>${d.pers?`<span class="hpe">${esc(d.pers)}</span>`:'<span class="hpe no"></span>'}</div></div>`}).join('')}</div>
 <div class="hbtn"><button class="btn gray" onclick="closeModal();go('hatch',undefined,true)">닫기</button><button class="btn" onclick="closeModal();go('list')">드래곤 둥지</button></div></div>`;$('#game').appendChild(m);
 if(n>=5)m.querySelector('.hr7').classList.add('shake7')}
window.hresOpen7=function(uid){window.REOPEN7=()=>hresShow7();document.querySelectorAll('#game .modal').forEach(x=>x.remove());go('detail',uid)};
{const _ha7=hatchAll;hatchAll=function(){const before=new Set(S.dragons.map(d=>d.uid));const r=_ha7.apply(this,arguments);const nw=S.dragons.filter(d=>!before.has(d.uid)).map(d=>d.uid);if(nw.length>1){HRES7=nw;setTimeout(hresShow7,20)}return r}}
(function(){const st=document.createElement('style');st.textContent=`
.modal.h7{background:rgba(3,4,12,.92) !important}
.hr7{width:calc(100% - 60px);max-width:1400px;height:690px;display:flex;flex-direction:column;align-items:center;gap:10px}
.hrt{display:flex;align-items:center;gap:16px;height:56px}.hrt b{font-size:30px;color:#fff;text-shadow:0 2px 6px #000}.hbest{display:flex;align-items:center;gap:8px;padding:6px 16px;border-radius:14px;background:#0b1130;box-shadow:inset 0 0 0 2px var(--c),0 0 18px var(--c);font-size:20px;font-weight:900}
.hgrid{flex:1;display:grid;grid-template-columns:repeat(var(--n),210px);grid-auto-rows:270px;gap:14px 22px;align-content:center;justify-content:center}
.hc7{position:relative;cursor:pointer;animation-fill-mode:both}.hb7{position:absolute;left:50%;top:50%;width:330px;transform:translate(-50%,-50%);pointer-events:none;animation:spin7b 8s linear infinite;z-index:0}
@keyframes spin7b{from{transform:translate(-50%,-50%) rotate(0)}to{transform:translate(-50%,-50%) rotate(360deg)}}
.hin{position:relative;z-index:1;height:100%;border-radius:18px;background:radial-gradient(ellipse at 50% 55%,color-mix(in srgb,var(--t) 45%,#141a38),#0d1330 75%);box-shadow:inset 0 0 0 3px var(--t),0 8px 16px #000a;display:flex;flex-direction:column;align-items:center;padding:10px 8px;gap:4px}
.hat{position:absolute;left:10px;top:10px}.hgl{position:absolute;right:10px;top:8px}.him{width:170px;height:140px;object-fit:contain;margin-top:14px}.hin b{font-size:20px;white-space:nowrap}.hst{height:28px;display:flex;align-items:center}
.hpe{font-size:15px;font-weight:900;padding:1px 10px;border-radius:9px;background:#2b3570;min-height:22px}.hpe.no{background:none}
.hbtn{display:flex;gap:14px;justify-content:center;height:64px;align-items:center}.hbtn .btn{min-width:200px;min-height:56px;font-size:21px}
.shake7{animation:shk7 .5s .9s}@keyframes shk7{20%{transform:translate(-6px,3px)}40%{transform:translate(6px,-3px)}60%{transform:translate(-4px,2px)}80%{transform:translate(3px,-1px)}}
`;document.head.appendChild(st)})();

// ---------- 9. 드래곤 상세 정리 ----------
let DVIEW7='pct';
function growTable7(d){const sp=byId[d.sid];const I=gInfo(d);const sb=1+(1.115-1)/2;const f=v=>v<10?v.toFixed(2):v.toFixed(1);
 return `<div class="gt7"><div class="gh7"><span></span><span>S급 성장치</span><span>자질 성장치</span><span>성격 보너스</span><span>지금 성장치</span><span>지금 등급</span></div>${ST.map((s,i)=>{const S_=sp.g[i]*GM.S*sb,nP=I.noP[i],pb=I.exp[i]-nP,m=I.m[i];return `<div class="gr7"><b style="color:${STC[s]}">${SC7[i]}</b><span>${f(S_)}</span><span>${f(nP)}</span><span class="pb">${pb>0.0001?'+'+f(pb):''}</span><span class="${m>=I.exp[i]?'up':'dn'}">${f(m)}</span><span>${gr(I.now[i],30)}</span></div>`}).join('')}<div class="gn7">레벨 하나 오를 때 평균 얼마나 크는지 · 지금 성장치는 Lv.${d.lv}까지 실제로 오른 평균</div></div>`}
post7('detail',uid=>{const d=byUid(uid);if(!d)return;const sp=byId[d.sid];const sc=document.querySelector('#game .scene');if(!sc)return;
 const dk=sc.querySelector('.dskl');if(dk)dk.remove();
 const eg=sc.querySelector('.egb4');if(eg)eg.remove();if(typeof DEGG!=='undefined'&&DEGG){DEGG=false}
 const lk=sc.querySelector('.lkb4');if(lk){lk.innerHTML=`<img src="img/ui7/i_${d.lock?'lock':'unlock'}.webp">`;lk.classList.add('lk7')}
 const st=sc.querySelector('.stb4');if(st){st.innerHTML=`<img src="img/ui7/i_crown.webp">`;st.classList.add('st7');st.classList.toggle('on',S.main===uid)}
 // 종합 줄 게이지 없애기
 const tot=sc.querySelector('.sr4.tot');if(tot){tot.querySelectorAll('.sb4').forEach(x=>x.style.visibility='hidden')}
 // 머리줄: 칸 맞추기
 const sh=sc.querySelector('.sh4');if(sh)sh.innerHTML='<span></span><span>능력치</span><span class="w2">성장률 (B급 = 100%)</span><span>성격</span><span>지금 등급</span>';
 // 오른쪽 위: 보기 바꾸기 버튼 (성장률 ↔ 성장치)
 const tabs=[...sc.querySelectorAll('.glass button.tab')];const row=tabs.length&&tabs[0].parentNode;if(row&&DTAB==='stat'&&!row.querySelector('.vsw7')){row.style.display='flex';row.style.alignItems='center';row.insertAdjacentHTML('beforeend',`<button class="vsw7" onclick="DVIEW7=DVIEW7==='pct'?'grow':'pct';go('detail','${uid}',true)">${DVIEW7==='pct'?'성장치로 보기 ⇄':'성장률로 보기 ⇄'}</button>`)}
 if(DTAB==='stat'&&DVIEW7==='grow'){const s=sc.querySelector('.glass .scroll');if(s)s.innerHTML=growTable7(d)}
 // 이야기 탭: 알 모습 + 알 설명 + 모티브 + 이야기
 if(DTAB==='story'){const s=sc.querySelector('.glass .scroll');if(s){const mo=(typeof MOTIF!=='undefined'&&MOTIF[sp.id])||'';s.innerHTML=`<div class="sty7"><div class="segg">${eggSvg(sp,'',1.1)}<span>${esc(sp.n)}의 알</span></div><div class="stx"><h4>알 설명</h4><p>${esc(sp.eg||'')}</p>${mo?`<h4>모티브</h4><p>${esc(mo)}</p>`:''}<h4>이야기</h4><p>${esc(sp.ds||'')}</p><small>${d.parents?`혈통 · 첫 부모 ${esc(d.parents[0])} · 두 번째 부모 ${esc(d.parents[1])}`:'혈통 · 야생 / 선물'}</small></div></div>`}}
 // 스킬 탭: 리더 → 패시브 → 나머지
 if(DTAB==='skill'){const s=sc.querySelector('.glass .scroll');if(s){const box=[...s.children].length===1?s.firstElementChild:s;const items=[...box.children];const rank=e=>/파티장|리더/.test(e.textContent)?0:/패시브/.test(e.textContent)?1:2;items.sort((a,b)=>rank(a)-rank(b)).forEach(e=>box.appendChild(e))}}
 // 3성 → 계승 버튼 (더보기 옆)
 if(sp.t==='3성 희귀'){const bb=sc.querySelector('.bb4');if(bb&&!bb.querySelector('.ks7b'))bb.insertAdjacentHTML('beforeend',`<button class="btn ks7b ${d.p3?'gray':''}" onclick="ksOpen('${uid}')">${d.p3?'3성+ 완료':`계승 ${d.ks||0}/100`}</button>`)}
 if(d.p3){const nm=sc.querySelector('#dcardbig b.out');if(nm&&!sc.querySelector('.p3t'))nm.insertAdjacentHTML('afterend','<i class="p3 p3t">3성+</i>')}
});
// 더보기: 정사각 버튼 · 첫 부모/견학 없앰 · 대표 등록(도감과 같이 커짐) · 놓아주기
window.moreMenu=function(uid){const d=byUid(uid);if(!d)return;const sp=byId[d.sid];const reg=S.dex[d.sid]&&S.dex[d.sid].uid===uid;const m=document.createElement('div');m.className='modal';m.id='mm7';
 m.innerHTML=`<div class="glass pop mm7"><button class="x7" onclick="closeModal7('mm7')">✕</button><div class="t7">더보기</div><div class="mg7">
 <button onclick="closeModal7('mm7');registerDex('${uid}')"><img src="img/ui7/i_dface.webp"><b>${reg?'도감 대표 ✓':'도감 대표로'}</b><small>도감도 같이 커요</small></button>
 <button onclick="closeModal7('mm7');setMain('${uid}')"><img src="img/ui7/i_crown.webp"><b>${S.main===uid?'대표 파트너 ✓':'대표 파트너로'}</b><small>프로필에 보여요</small></button>
 <button onclick="closeModal7('mm7');toggleLock('${uid}')"><img src="img/ui7/i_${d.lock?'unlock':'lock'}.webp"><b>${d.lock?'잠금 풀기':'잠그기'}</b><small>놓아주기·재료에서 빠져요</small></button>
 <button class="red" onclick="closeModal7('mm7');release('${uid}')"><img src="${UIP.ess||'img/ui7/i_coin.webp'}"><b>놓아주기</b><small>골드와 정수를 받아요</small></button></div></div>`;$('#game').appendChild(m)};
{const _rd7=registerDex;registerDex=function(uid){const r=_rd7.apply(this,arguments);const d=byUid(uid);if(d&&S.dex[d.sid])S.dex[d.sid].uid=uid;save();return r}}
function dexSync7(){Object.entries(S.dex||{}).forEach(([sid,x])=>{const d=x&&x.uid&&byUid(x.uid);if(!d)return;x.lv=d.lv;x.g=d.g;x.comp=d.comp;x.pers=d.pers;x.r=d.r;try{x.pw=Math.round(power(stats(d)))}catch(e){}})}
{const _dx7=SCENES.dex.html;SCENES.dex.html=function(){try{dexSync7()}catch(e){}return _dx7.apply(this,arguments)}}
(function(){const st=document.createElement('style');st.textContent=`
#dcardbig .daura4{width:100% !important;bottom:-4% !important;transform:translateX(-50%) scaleY(.38) !important;transform-origin:50% 100%;opacity:.9}
#dcardbig .sc{position:relative;z-index:6}
.lk7{background:none !important;box-shadow:none !important;padding:0 !important;right:4px !important;bottom:4px !important}.lk7 img{width:44px;height:44px;filter:drop-shadow(0 2px 4px #000)}
.st7{background:none;border:0;padding:0;margin:0 4px;cursor:pointer}.st7 img{width:30px;height:30px;filter:grayscale(1) brightness(.7);vertical-align:middle}.st7.on img{filter:drop-shadow(0 0 6px #ffd43b)}
.sh4,.sr4{display:grid !important;grid-template-columns:74px 130px 1fr 110px 110px 84px !important;align-items:center}.sh4 .w2{grid-column:span 2;text-align:center}.sh4 span{text-align:center}
.vsw7{margin-left:auto;padding:8px 16px;border-radius:12px;border:2px solid #d4a84a;background:linear-gradient(#26346e,#111a40);color:#ffe28a;font-weight:900;font-size:17px;white-space:nowrap}
.gt7{display:flex;flex-direction:column;gap:6px;padding:4px 6px}.gh7,.gr7{display:grid;grid-template-columns:80px repeat(4,1fr) 90px;align-items:center;text-align:center}
.gh7 span{color:#ffe28a;font-weight:900;font-size:16px}.gr7{background:#0b1230aa;border-radius:10px;height:42px;font-size:20px}.gr7 b{font-size:19px}.gr7 .pb{color:#8ce99a}.gn7{color:#aab3d6;font-size:15px;text-align:center;margin-top:4px}
.sty7{display:flex;gap:18px;align-items:flex-start}.segg{flex:none;width:190px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px;border-radius:14px;background:#0b1230aa}.segg span{font-weight:900;color:#ffe28a}
.stx{flex:1;background:#0b1230aa;border-radius:14px;padding:12px 16px;line-height:1.7;font-size:17px}.stx h4{margin:6px 0 2px;color:#ffe28a;font-size:17px}.stx p{margin:0}.stx small{display:block;margin-top:8px;color:#cfd6ff}
.mm7{width:760px;padding:22px 26px;position:relative;text-align:center}.mg7{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:6px}
.mg7 button{aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border-radius:18px;border:3px solid #d4a84a;background:linear-gradient(#26346e,#111a40);color:#fff;padding:8px}
.mg7 button.red{border-color:#ff8787;background:linear-gradient(#6b1a1a,#2a0a0a)}.mg7 img{width:64px;height:64px;object-fit:contain}.mg7 b{font-size:17px;white-space:nowrap}.mg7 small{font-size:12px;color:#cfd6ff;line-height:1.2}
.ks7b{white-space:nowrap}
`;document.head.appendChild(st)})();

// ---------- 10. 도감: 회색 실루엣 · 등급별 능력치 + 레벨 막대 · 두 마리 비교 ----------
let DX7={a:null,b:null,lv:1,ga:'B',gb:'B',ma:false,mb:false,pick:false,pt:null};
const SKSLOT7=[['l','리더'],['p','패시브'],['기본 공격','기본 공격'],['스킬 1','스킬 1'],['스킬 2','스킬 2'],['필살기','필살기']];
function skCol7(sid,side){const sp=byId[sid];const S_=SKI[sid]||{};return `<div class="dsk7 ${side}">${SKSLOT7.map(([k,lab])=>{let slot=null,nm='',ds='';
 if(k==='l'){if(sp.ld){slot='l';nm=sp.ld[0];ds=sp.ld[1]}}else if(k==='p'){if(sp.p&&S_.p!=null){slot='p';const pp=Array.isArray(sp.p)?sp.p:[sp.p];nm=pp.length>1?pp[0]:'패시브';ds=pp.length>1?pp[1]:pp[0]}}
 else{const i=(sp.sk||[]).findIndex(x=>x[0]===k);if(i>=0){slot='k'+i;nm=sp.sk[i][1];ds=sp.sk[i][2]+(sp.sk[i][3]&&sp.sk[i][3]!=='—'?` · ${sp.sk[i][3]}`:'')}}
 return slot&&S_[slot]!=null?`<button class="ds7" onclick="event.stopPropagation();dxTip7(this,'${esc(nm).replace(/'/g,'')}','${esc(ds).replace(/'/g,'')}')">${skArt(sid,slot,58)}<small>${lab}</small></button>`:`<div class="ds7 em"><div class="emb"></div><small>${lab}</small></div>`}).join('')}</div>`}
window.dxTip7=function(btn,nm,ds){document.querySelectorAll('.dxtip7').forEach(x=>x.remove());const t=document.createElement('div');t.className='dxtip7';t.innerHTML=`<b>${nm}</b><span>${ds}</span>`;const box=btn.closest('.dx7');box.appendChild(t);
 const r=btn.getBoundingClientRect(),R=box.getBoundingClientRect();const k=R.width/box.offsetWidth||1;const left=btn.closest('.dsk7').classList.contains('L');
 if(ROT){t.style.top=((r.left-R.left)/k)+'px';t.style.left=left?((R.bottom-r.bottom)/k+80)+'px':'';t.style.right=left?'':((r.top-R.top)/k+80)+'px'}else{t.style.top=((r.top-R.top)/k)+'px';if(left)t.style.left=((r.right-R.left)/k+10)+'px';else t.style.right=((R.right-r.left)/k+10)+'px'}
 setTimeout(()=>{const off=e=>{t.remove();document.removeEventListener('pointerdown',off,true)};document.addEventListener('pointerdown',off,true)},10)};
function dxStats7(sid,g,mine){const sp=byId[sid];const lv=DX7.lv;const rec=S.dex[sid];const d=mine&&rec&&rec.uid?byUid(rec.uid):null;
 if(d){const gw=growth(d);return {st:ST.map((_,i)=>Math.round(sp.l[i]*d.r[i]+gw[i]*(lv-1))),g:d.g,comp:d.comp,pers:d.pers,mine:true}}
 const gi=G.indexOf(g);const b=PER_BAND[gi];const r=(b[0]+b[1])/2;const gg=G[Math.min(gi,6)];return {st:ST.map((_,i)=>Math.round(sp.l[i]*r+sp.g[i]*GM[gg]*(1+(r-1)/2)*(lv-1))),g:gg,comp:g}}
function dxCard7(sid,side,o,other){const sp=byId[sid];const un=!S.dex[sid];const pw=Math.round(o.st[0]/4+o.st.slice(1).reduce((a,b)=>a+b,0));const opw=other?Math.round(other.st[0]/4+other.st.slice(1).reduce((a,b)=>a+b,0)):null;const gk=side==='L'?'ga':'gb',mk=side==='L'?'ma':'mb';const reg=S.dex[sid]&&S.dex[sid].uid&&byUid(S.dex[sid].uid);
 return `<div class="dc7" style="--t:${SC[sp.t]}"><div class="dch"><img class="dci ${un?'un7':''}" src="${img(sp.id)}"><div><div class="dcn">${ai(sp.a,26)}<b>${esc(sp.n)}</b></div><div class="dcs">${sc(sp.t)}${o.pers?`<span class="vp">${esc(o.pers)}</span>`:''}</div></div></div>
 <div class="dcg">${o.mine?`<span class="mine7">내 드래곤 · 자질 ${gr(o.comp,24)} 성장 ${gr(o.g,24)}</span>`:G.map(g=>`<button class="${DX7[gk]===g?'on':''}" onclick="DX7.${gk}='${g}';dxDraw7()">${g}</button>`).join('')}</div>
 <table class="vt dct">${ST.map((s,i)=>{const v=o.st[i],w=other?other.st[i]:null;return `<tr><td class="sn" style="color:${STC[s]}">${SC7[i]}</td><td class="sv"><b class="${w==null?'':v>w?'up':v<w?'dn':''}">${fmt(v)}</b></td></tr>`}).join('')}<tr class="tt"><td class="sn">전투력</td><td class="sv"><b class="${opw==null?'':pw>opw?'up':pw<opw?'dn':''}">${fmt(pw)}</b></td></tr></table>
 ${reg?`<button class="mybtn7 ${DX7[mk]?'on':''}" onclick="DX7.${mk}=!DX7.${mk};dxDraw7()">${DX7[mk]?'등급으로 보기':'내 드래곤으로 비교해 보기'}</button>`:'<div class="mybtn7 off">도감 대표 드래곤이 없어요</div>'}</div>`}
function dxDraw7(){closeModal7('dx7m');const m=document.createElement('div');m.className='modal';m.id='dx7m';m.style.background='rgba(3,4,12,.92)';const A=DX7.a,Bs=DX7.b;
 const oa=dxStats7(A,DX7.ga,DX7.ma),ob=Bs?dxStats7(Bs,DX7.gb,DX7.mb):null;
 m.innerHTML=`<div class="glass pop dx7"><button class="x7" onclick="closeModal7('dx7m')">✕</button><div class="t7">${Bs?'도감 비교':'도감'}</div>
 <div class="dxm7 ${Bs?'two':''}">${skCol7(A,'L')}${dxCard7(A,'L',oa,ob)}${Bs?`<div class="vs7">VS</div>${dxCard7(Bs,'R',ob,oa)}${skCol7(Bs,'R')}`:`<div class="dxside7"><button class="btn gold" onclick="DX7.pick=true;dxPick7()">다른 드래곤과 비교</button><button class="btn" onclick="closeModal7('dx7m');window._dxOld('${A}',false)">스킬 · 이야기 자세히</button></div>`}</div>
 <div class="dxlv7"><button onclick="DX7.lv=Math.max(1,DX7.lv-1);dxDraw7()">−</button><b>Lv.${DX7.lv}</b><input type="range" min="1" max="100" value="${DX7.lv}" oninput="DX7.lv=+this.value;this.previousElementSibling.textContent='Lv.'+this.value" onchange="dxDraw7()"><button onclick="DX7.lv=Math.min(100,DX7.lv+1);dxDraw7()">+</button>${Bs?`<button class="sw7" onclick="DX7.b=null;dxDraw7()">비교 끝내기</button>`:''}</div></div>`;
 $('#game').appendChild(m);const rg=m.querySelector('input[type=range]');if(rg)rg.addEventListener('input',()=>{DX7.lv=+rg.value;clearTimeout(DX7.tm);DX7.tm=setTimeout(()=>{dxDraw7()},120)})}
window.dxPick7=function(){closeModal7('dxp7');const t=DX7.pt||byId[DX7.a].t;const L=DR.filter(d=>d.t===t&&d.id!==DX7.a);const m=document.createElement('div');m.className='modal';m.id='dxp7';
 m.innerHTML=`<div class="glass pop dxp7"><button class="x7" onclick="closeModal7('dxp7')">✕</button><div class="t7">비교할 드래곤 고르기</div><div class="dpt7">${STARS.map(s=>`<button class="${s===t?'on':''}" style="--c:${SC[s]}" onclick="DX7.pt='${s}';dxPick7()">${s.split(' ')[0]}</button>`).join('')}</div><div class="dpg7">${L.map(d=>`<button onclick="DX7.b='${d.id}';closeModal7('dxp7');dxDraw7()"><img class="${S.dex[d.id]?'':'un7'}" src="${faceImg(d.id)}"><span>${esc(d.n)}</span></button>`).join('')}</div></div>`;$('#game').appendChild(m)};
dexCard=function(sid,friend){if(friend&&window._dxOld)return window._dxOld(sid,friend);closeModal();DX7={...DX7,a:sid,b:null,pt:null,ma:false,mb:false};if(S.dex[sid]&&S.dex[sid].comp)DX7.ga=S.dex[sid].comp;dxDraw7()};
(function(){const st=document.createElement('style');st.textContent=`
.fcard.un .fart img,.fcard.un img.fimg,.fcard.un .fart{filter:grayscale(1) brightness(.62) contrast(1.15) drop-shadow(0 0 1.5px #9aa3c8) !important;opacity:.95}
.un7{filter:grayscale(1) brightness(.62) contrast(1.15)}
.dx7{width:calc(100% - 40px);max-width:1520px;height:690px;padding:14px 20px;position:relative;display:flex;flex-direction:column;gap:8px}
.dxm7{flex:1;display:flex;align-items:stretch;justify-content:center;gap:14px;min-height:0}
.dsk7{display:flex;flex-direction:column;justify-content:space-between;width:84px;flex:none;padding:4px 0}
.ds7{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:0;padding:0;color:#fff;cursor:pointer}.ds7 small{font-size:12px;color:#cfd6ff;white-space:nowrap;line-height:1}
.ds7 .skart{border-radius:12px;box-shadow:0 0 0 2px #d4a84a}.ds7.em .emb{width:58px;height:58px;border-radius:12px;border:2px dashed #ffffff33}.ds7.em small{color:#ffffff44}
.dc7{width:460px;flex:none;border-radius:18px;background:linear-gradient(180deg,color-mix(in srgb,var(--t) 22%,#121a40),#0b1130 40%);box-shadow:inset 0 0 0 3px color-mix(in srgb,var(--t) 70%,#000);padding:12px 16px;display:flex;flex-direction:column;gap:8px}
.dxm7:not(.two) .dc7{width:560px}
.dch{display:flex;align-items:center;gap:12px}.dci{width:130px;height:110px;object-fit:contain;flex:none}.dcn{display:flex;align-items:center;gap:8px}.dcn b{font-size:26px;white-space:nowrap}.dcs{display:flex;gap:6px;align-items:center;margin-top:6px}
.dcg{display:flex;gap:4px;flex-wrap:nowrap;justify-content:center;min-height:36px;align-items:center}.dcg button{min-width:34px;padding:4px 6px;border-radius:9px;border:2px solid #ffffff22;background:#0d1538;color:#fff;font-weight:900;font-size:15px}.dcg button.on{background:linear-gradient(#ffe066,#f08c00);color:#3a2200}
.mine7{display:flex;align-items:center;gap:6px;font-weight:900;font-size:16px}
.dct td{height:38px;font-size:20px}.dct .sv{text-align:right}.dct .sv b{font-size:24px}.dct tr.tt td{border-top:2px solid #ffffff22;color:#ffe28a}
.mybtn7{margin-top:auto;padding:8px;border-radius:12px;border:2px solid #4dabf7;background:#0d1538;color:#cfe8ff;font-weight:900;font-size:16px;text-align:center}.mybtn7.on{background:#1c3d6e}.mybtn7.off{border-color:#ffffff22;color:#ffffff55}
.vs7{align-self:center;font-size:64px;font-weight:900;color:#ffd43b;-webkit-text-stroke:3px #5a3a00;paint-order:stroke fill;text-shadow:0 0 20px #f59f00;font-style:italic}
.dxside7{display:flex;flex-direction:column;gap:14px;justify-content:center}.dxside7 .btn{min-width:260px;min-height:60px;font-size:20px}
.dxlv7{display:flex;align-items:center;justify-content:center;gap:12px;height:56px;flex:none}.dxlv7 b{font-size:22px;min-width:86px;text-align:center;color:#ffe28a}
.dxlv7 input{width:560px;height:36px;accent-color:#ffd43b}.dxlv7 button{width:48px;height:48px;border-radius:12px;border:2px solid #d4a84a;background:#111a40;color:#fff;font-size:24px;font-weight:900}.dxlv7 .sw7{width:auto;padding:0 16px;font-size:17px}
.dxtip7{position:absolute;z-index:20;max-width:380px;padding:10px 14px;border-radius:14px;background:#fffbe8;color:#2a1d05;box-shadow:0 6px 16px #000a;display:flex;flex-direction:column;gap:4px}.dxtip7 b{font-size:18px}.dxtip7 span{font-size:16px;line-height:1.4}
.dxp7{width:1200px;height:660px;padding:18px 22px;position:relative;display:flex;flex-direction:column;gap:10px}.dpt7{display:flex;gap:6px;justify-content:center}.dpt7 button{padding:6px 12px;border-radius:10px;border:2px solid var(--c);background:#0d1538;color:#fff;font-weight:900;font-size:16px}.dpt7 button.on{background:color-mix(in srgb,var(--c) 45%,#0d1538)}
.dpg7{flex:1;overflow:auto;display:grid;grid-template-columns:repeat(8,1fr);gap:10px;align-content:start}.dpg7 button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px;border-radius:12px;background:#0d1538;border:2px solid #ffffff22;color:#fff}.dpg7 img{width:96px;height:96px;object-fit:cover;border-radius:10px}.dpg7 span{font-size:14px;white-space:nowrap;overflow:hidden;max-width:100%}
`;document.head.appendChild(st)})();

// ---------- 11. 자동 사냥: 큰 창 · 던전(장) 고르고 · 스테이지 카드 · 도는 화살표 · 끌 때 결과 한 번에 ----------
let HCH7=null,HD7=0;
function huntCleared7(d,c){return [1,2,3,4,5,6,7,8,9,10].filter(k=>S.prog[(d?d+'|':'')+c+'-'+k])}
window.huntOpen=function(inner){closeModal7('hunt7');const h=S.hunt||{};if(!inner){const hb=huntBest()||{c:1,d:0};HCH7=h.on?h.c:hb.c;HD7=h.on?h.d:hb.d}
 const chs=CH.map((ch,i)=>({c:i+1,n:ch.n,k:huntCleared7(HD7,i+1).length})).filter(x=>x.k>0);const ks=huntCleared7(HD7,HCH7);
 const m=document.createElement('div');m.className='modal';m.id='hunt7';
 m.innerHTML=`<div class="glass pop hu7"><button class="x7" onclick="closeModal7('hunt7')">✕</button><div class="t7">자동 사냥</div>
 <div class="hud7">${T_DIFF.map((t,i)=>`<button class="${HD7===i?'on':''}" style="--c:${t.c}" onclick="HD7=${i};HCH7=1;huntOpen(1)">${t.n}</button>`).join('')}</div>
 <div class="hub7"><div class="huc7">${chs.length?chs.map(x=>`<button class="${HCH7===x.c?'on':''}" onclick="HCH7=${x.c};huntOpen(1)"><b>${x.c}장</b><span>${esc(x.n)}</span><small>${x.k}/10</small></button>`).join(''):'<div class="hun7">먼저 메인 던전 스테이지를 한 번 깨 주세요</div>'}</div>
 <div class="hus7">${chs.length?[1,2,3,4,5,6,7,8,9,10].map(k=>{const ok=ks.includes(k);const on=h.on&&h.c===HCH7&&h.k===k&&h.d===HD7;return `<button class="hst7 ${ok?'':'lock'} ${on?'on':''}" ${ok?`onclick="huntSet(${HCH7},${k},${HD7},${on?0:1})"`:''}><b>${k===10?'보스':k+'스테이지'}</b><span>Lv.${stageLv(HCH7,k)}</span>${ok?`<small>골드 ${stageGold(HCH7,k,HD7)} · 경험치 ${fmt(stageExp(HCH7,k))}</small>`:'<small>아직 안 깼어요</small>'}${on?'<i class="spin7">↻</i>':''}</button>`}).join(''):''}</div></div>
 <div class="huf7">${h.on?`<span class="hnow"><i class="spin7 sm">↻</i> ${T_DIFF[h.d].n} ${h.c}장 ${h.k===10?'보스':h.k+'스테이지'} · ${h.n}판 · 골드 +${fmt(h.g)}</span><button class="btn" onclick="closeModal7('hunt7');S.diff=${h.d};startBattle(${h.c},${h.k},true)">전투 화면으로 보기</button><button class="btn gold" onclick="huntSet(${h.c},${h.k},${h.d},0)">끄고 결과 보기</button>`:'<span class="hnow">스테이지를 누르면 자동 사냥이 시작돼요 · 다른 화면에 가 있어도 계속 돌아요</span>'}</div></div>`;$('#game').appendChild(m)};
{const _hs7=huntSet;huntSet=function(c,k,d,on){const h=S.hunt;const sum=h&&h.on&&h.sum?h.sum:null;const n=h&&h.n,g=h&&h.g;_hs7.apply(this,arguments);if(!on&&sum)setTimeout(()=>huntSum7(sum,n,g),50);else if(on)setTimeout(()=>huntOpen(),30)}}
function huntSum7(sm,n,g){closeModal7('hsum7');const ups=Object.entries(sm.lv||{}).map(([id,[a,b]])=>({d:byUid(id),a,b})).filter(x=>x.d);const m=document.createElement('div');m.className='modal';m.id='hsum7';
 m.innerHTML=`<div class="glass pop hs7"><button class="x7" onclick="closeModal7('hsum7')">✕</button><div class="t7">자동 사냥 결과</div><div class="hsn7">${n||sm.runs}판 동안 얻은 것</div>
 <div class="hsr7"><div class="rs7"><img src="${UIP.gold}"><b>${fmt(g||sm.gold)}</b><span>골드</span></div>${sm.nest?`<div class="rs7"><img src="${UIP.nestc}"><b>${sm.nest}</b><span>둥지</span></div>`:''}${sm.hour?`<div class="rs7"><img src="${UIP.hour}"><b>${sm.hour}</b><span>모래시계</span></div>`:''}</div>
 ${ups.length?`<div class="hsl7" style="grid-template-columns:repeat(${Math.min(5,ups.length)},150px)">${ups.map(x=>{const sp=byId[x.d.sid];return `<div class="hsu"><img src="${faceImg(sp.id)}"><b>${esc(sp.n)}</b><span>Lv.${x.a} → <em>${x.b}</em></span><small>+${x.b-x.a} 레벨</small></div>`}).join('')}</div>`:'<div class="hun7 one">이번에는 레벨업한 드래곤이 없어요</div>'}
 <button class="btn gold" style="min-width:220px;min-height:56px;font-size:21px" onclick="closeModal7('hsum7')">확인</button></div>`;$('#game').appendChild(m)}
(function(){const st=document.createElement('style');st.textContent=`
.hu7{width:calc(100% - 40px);max-width:1520px;height:690px;padding:14px 22px;position:relative;display:flex;flex-direction:column;gap:10px}
.hud7{display:flex;gap:8px;justify-content:center}.hud7 button{min-width:110px;padding:8px 14px;border-radius:12px;border:2px solid var(--c);background:#0d1538;color:#fff;font-weight:900;font-size:18px}.hud7 button.on{background:color-mix(in srgb,var(--c) 50%,#0d1538)}
.hub7{flex:1;display:flex;gap:14px;min-height:0}.huc7{width:230px;flex:none;display:flex;flex-direction:column;gap:6px;overflow:auto}
.huc7 button{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:8px;padding:8px 12px;border-radius:12px;border:2px solid #ffffff22;background:#0d1538;color:#fff;text-align:left}.huc7 button.on{border-color:#ffd43b;background:#2a2410}
.huc7 b{font-size:18px}.huc7 span{font-size:16px;white-space:nowrap;overflow:hidden}.huc7 small{color:#aab3d6;font-size:13px}
.hus7{flex:1;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:1fr 1fr;gap:12px}
.hst7{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border-radius:16px;border:3px solid #d4a84a;background:linear-gradient(#1b2656,#0b1130);color:#fff;padding:8px}
.hst7 b{font-size:22px}.hst7 span{font-size:17px;color:#ffe28a}.hst7 small{font-size:13px;color:#cfd6ff;white-space:nowrap}.hst7.lock{opacity:.4;border-color:#ffffff22}
.hst7.on{border-color:#8ce99a;box-shadow:0 0 18px #8ce99a88;background:linear-gradient(#1c4a2e,#0b1a14)}
.spin7{display:inline-block;font-style:normal;font-size:46px;color:#8ce99a;animation:sp7 1.2s linear infinite;line-height:1;text-shadow:0 0 10px #8ce99a}.spin7.sm{font-size:24px;vertical-align:middle}
@keyframes sp7{to{transform:rotate(360deg)}}
.huf7{display:flex;align-items:center;justify-content:center;gap:14px;height:62px;flex:none}.huf7 .btn{min-width:200px;min-height:54px;font-size:19px}.hnow{font-size:18px;font-weight:900;color:#cfd6ff}.hun7{color:#aab3d6;font-size:18px;padding:20px;text-align:center}
.hs7{width:fit-content;min-width:560px;max-width:1100px;padding:20px 40px;position:relative;display:flex;flex-direction:column;align-items:center;gap:14px}.hsr7{display:flex;gap:12px;justify-content:center}
.hsl7{display:grid;gap:10px;justify-content:center}.hun7.one{padding:4px 0;white-space:nowrap}.hsn7{font-size:19px;color:#cfd6ff;font-weight:900;margin-top:-6px}.hs7{gap:12px !important}.hsu{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px;border-radius:12px;background:#0d1538}.hsu img{width:76px;height:76px;border-radius:10px;object-fit:cover}.hsu b{font-size:16px;white-space:nowrap}.hsu span{font-size:16px}.hsu em{font-style:normal;color:#ffe066;font-weight:900}.hsu small{color:#8ce99a;font-size:14px}
`;document.head.appendChild(st)})();

// ---------- 12. 출석 체크 (7일째 빛·어둠 랜덤 영웅알) ----------
const ATT7=[['골드 2만','gold',()=>{S.gold+=20000}],['모래시계 10','hour',()=>{S.hour+=10}],['둥지 5','nestc',()=>{S.nest+=5}],['안정 시약 3','reag',()=>itAdd('안정 시약',3)],['연구 코인 5','coin',()=>{S.coin=(S.coin||0)+5}],['황금 둥지 1','gnest',()=>{S.gnest+=1}],
 ['빛·어둠 영웅알','egg',()=>{const P=DR.filter(d=>(d.a==='빛'||d.a==='어둠')&&(d.t==='4성 영웅'||d.t==='4성 영웅+'));const sp=pick(P);const e=makeEgg(sp.id,{from:'gift'});S.eggs.push(e);return sp}]];
const today7=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
window.attOpen=function(auto){if(!S||!S.started)return;S.att=S.att||{n:0,last:''};const can=S.att.last!==today7();if(auto&&!can)return;closeModal7('att7');const day=can?S.att.n%7:(S.att.n-1+7)%7;
 const m=document.createElement('div');m.className='modal';m.id='att7';m.innerHTML=`<div class="glass pop at7"><button class="x7" onclick="closeModal7('att7')">✕</button><div class="t7">출석 체크</div>
 <div class="atg7">${ATT7.map((r,i)=>{const got=i<day||(i===day&&!can);const now=i===day&&can;return `<div class="atc ${got?'got':''} ${now?'now':''} ${i===6?'big':''}"><span class="atd">${i+1}일째</span>${r[1]==='egg'?`<div class="ate">${eggSvg(DR.find(d=>d.a==='빛'&&d.t==='4성 영웅')||DR[0],'',.6)}</div>`:`<img src="${UIP[r[1]]||''}">`}<b>${r[0]}</b>${got?'<i>받음</i>':''}</div>`}).join('')}</div>
 ${can?`<button class="btn gold atb" onclick="attGet()">오늘 보상 받기</button>`:'<div class="atn">오늘은 이미 받았어요 · 내일 또 와요</div>'}</div>`;$('#game').appendChild(m)};
window.attGet=function(){S.att=S.att||{n:0,last:''};if(S.att.last===today7())return;const i=S.att.n%7;const r=ATT7[i];const sp=r[2]();S.att.n++;S.att.last=today7();save(true);closeModal7('att7');attOpen();toast(sp?`${sp.a} ${SN[sp.t]} 알을 받았어요! 부화소 보관함에 있어요`:`${r[0]} 받았어요`)};
post7('main',()=>{if(S&&S.started&&S.att&&S.att.last===today7())return;if(document.querySelector('.tutwin,.guide,#gdbox'))return;setTimeout(()=>{if(SCENE==='main'&&!document.querySelector('#game .modal'))attOpen(true)},600)});
post7('main',()=>{const sc=document.querySelector('#game .scene');if(sc&&!sc.querySelector('.attb7'))sc.insertAdjacentHTML('beforeend',`<button class="attb7" onclick="attOpen()"><img src="${UIP.gift||'img/ui4/i_gift.webp'}"><span>출석</span>${S.att&&S.att.last===today7()?'':'<i></i>'}</button>`)});
(function(){const st=document.createElement('style');st.textContent=`
.at7{width:1180px;padding:20px 26px;position:relative;display:flex;flex-direction:column;align-items:center;gap:16px}
.atg7{display:grid;grid-template-columns:repeat(6,1fr) 1.4fr;gap:12px;width:100%}
.atc{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;height:210px;border-radius:16px;border:3px solid #d4a84a;background:linear-gradient(#1b2656,#0b1130);padding:8px}
.atc.big{border-color:#c9a7ff;background:radial-gradient(ellipse at 50% 40%,#5a3a9a,#140c2a 75%);box-shadow:0 0 22px #b197fc88}
.atc img{width:78px;height:78px;object-fit:contain}.ate{height:90px;display:flex;align-items:center}.atc b{font-size:17px;white-space:nowrap;text-align:center}.atd{font-size:15px;color:#ffe28a;font-weight:900}
.atc.got{opacity:.5}.atc.got i{position:absolute;inset:auto 0 50%;transform:rotate(-14deg);font-style:normal;font-size:30px;font-weight:900;color:#ff6b6b;text-align:center;-webkit-text-stroke:1px #fff}
.atc.now{box-shadow:0 0 0 3px #ffd43b,0 0 20px #ffd43b;animation:rsg9 1.4s infinite}
.atb{min-width:280px;min-height:62px;font-size:23px}.atn{color:#aab3d6;font-size:18px;height:62px;display:flex;align-items:center}
.attb7{position:absolute;left:30px;top:138px;z-index:6;display:flex;flex-direction:column;align-items:center;gap:0;background:none;border:0;color:#fff;font-weight:900;font-size:15px;text-shadow:0 2px 3px #000}.attb7 img{width:58px;height:58px}.attb7 i{position:absolute;right:4px;top:2px;width:14px;height:14px;border-radius:50%;background:#ff4d4f;box-shadow:0 0 0 2px #fff}
`;document.head.appendChild(st)})();

// ---------- 13. 메인 화면: 드래곤 크게 · 속성 표시 · 겹치는 칸 정리 · 임무 말풍선 대신 깜빡임 ----------
post7('main',()=>{const mm=document.querySelector('#mmap');if(!mm)return;const party=[S.main,...(S.party||[])].map(byUid).filter(Boolean);
 const kids=[...mm.querySelectorAll('button.pdr,.mtop,.mtag')];const groups=[];kids.forEach(e=>{const x=parseFloat(e.style.left);let g=groups.find(g=>g.x===x&&g.items.length<3);if(!g){g={x,items:[]};groups.push(g)}g.items.push(e)});
 const lead=groups.find(g=>g.items.some(e=>e.classList.contains('pdr')&&parseFloat(e.style.top)<450));const front=groups.filter(g=>g!==lead);const cx=lead?lead.x:697,step=205;
 front.forEach((g,i)=>{const x=cx+(i-(front.length-1)/2)*step;g.items.forEach(e=>{e.style.left=x+'px';if(e.classList.contains('pdr')&&!e.dataset.s7){e.dataset.s7=1;e.style.transform+=' scale(1.12)';e.style.transformOrigin='50% 100%'}})});
 if(lead){lead.items.forEach(e=>{if(e.classList.contains('pdr')&&!e.dataset.s7){e.dataset.s7=1;e.style.transform+=' scale(1.15)';e.style.transformOrigin='50% 100%'}if(e.classList.contains('mtag')){e.style.top='150px';e.classList.add('ltag7')}if(e.classList.contains('mtop')){e.style.top='190px';e.style.zIndex='3'}})}
 mm.querySelectorAll('.mtag').forEach(t=>{if(t.dataset.s7)return;t.dataset.s7=1;const nm=[...t.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();const d=party.find(x=>byId[x.sid].n===nm);if(d){t.insertAdjacentHTML('afterbegin',ai(byId[d.sid].a,24));t.classList.add('mtag7')}});
 const pe=mm.querySelector('.pedit');if(pe){pe.className='pedit btn gold pe7';}});
{const _ql7=window.qLead;if(_ql7)window.qLead=function(){const r=_ql7.apply(this,arguments);if(SCENE==='main'){document.querySelectorAll('.qlead').forEach(x=>x.remove());const g=document.querySelector('.mguide');if(g)g.classList.toggle('qpulse7',!!S.qready)}return r}}
(function(){const st=document.createElement('style');st.textContent=`
.mbar{left:304px !important;right:372px !important;width:auto !important;justify-content:center}
.mhunt{right:112px !important;bottom:104px !important;height:66px !important;overflow:hidden}.mnet{right:112px !important;bottom:10px !important;height:88px !important;overflow:hidden}
.mtag7{display:flex;align-items:center;gap:4px}.ltag7{z-index:3;background:#0b1130e6 !important;box-shadow:0 0 0 2px #ffd43b !important}
.pe7{position:absolute !important;min-height:48px;padding:6px 16px !important;font-size:18px !important;white-space:nowrap;transform:translateY(-50%)}
.mguide.qpulse7{box-shadow:0 0 0 3px #ffd43b,0 0 22px #ffd43b !important;animation:rsg9 1.2s infinite}
`;document.head.appendChild(st)})();
// 자동 사냥 중에는 메인 던전 지도에 바로 못 들어가요
{const _gm7=window.go;window.go=function(n,a,q){if(n==='map'&&S&&S.hunt&&S.hunt.on&&!window.MAPOK7){closeModal7('hb7');const m=document.createElement('div');m.className='modal';m.id='hb7';m.innerHTML=`<div class="glass pop" style="width:640px;padding:24px 28px;text-align:center;position:relative"><button class="x7" onclick="closeModal7('hb7')">✕</button><div class="t7">자동 사냥 중이에요</div><div style="font-size:19px;color:#cfd6ff;margin:6px 0 18px">${T_DIFF[S.hunt.d].n} ${S.hunt.c}장 ${S.hunt.k===10?'보스':S.hunt.k+'스테이지'}를 돌고 있어요<br>메인 던전에 들어가려면 자동 사냥을 꺼야 해요</div><div style="display:flex;gap:12px;justify-content:center"><button class="btn" style="min-width:200px;min-height:54px;font-size:19px" onclick="closeModal7('hb7');huntOpen()">자동 사냥 보기</button><button class="btn gold" style="min-width:200px;min-height:54px;font-size:19px" onclick="closeModal7('hb7');const h=S.hunt;huntSet(h.c,h.k,h.d,0);window.MAPOK7=1;go('map');window.MAPOK7=0">끄고 들어가기</button></div></div>`;$('#game').appendChild(m);return}return _gm7.apply(this,arguments)}}

// ---------- 14. 아이템 창 · 우편 모두 받기 결과 · 가방 정리 ----------
Object.assign(RW,{bait:'미끼',stone:'속성석'});
const IDESC7={'골드':'상점·강화·각성에 써요','모래시계':'1개에 부화 20분 · 던전 1판 빨리 끝내기','둥지':'믹스할 때 써요 · 1~2성 1개 · 3성 2개 · 4성 3개','황금 둥지':'5~6성 믹스에 써요 · 좋은 자질이 조금 더 잘 나와요','연구 코인':'장터 뽑기 상자에 써요',
 '안정 시약':'믹스할 때 고른 능력치를 꼭 보장해 줘요 (최대 3개)','각성의 정수':'각성 재료 · 4성 이상을 놓아주면 나와요','태고의 비늘':'6성끼리 믹스할 때 7성 태초를 노리는 재료','비늘 조각':'10개 모으면 태고의 비늘 1개','돌파의 불씨':'각성 승급이 실패하면 쌓여요 · 다음 각성 확률 +10%',
 '오리하르콘 조각':'촉매 12강부터 강화 재료','모래시계 조각':'10개 모이면 모래시계 1개','진주':'팔아서 골드로 바꿔요','큰진주':'팔아서 골드로 바꿔요','흑진주':'팔아서 골드로 바꿔요','미끼':'자동 낚시에 써요','속성석':'믹스에 넣으면 그 속성이 더 잘 나와요','알 껍질':'알을 팔면 쌓여요 · 게이지가 차면 알을 받아요'};
const ICNT7=n=>({'골드':S.gold,'모래시계':S.hour,'둥지':S.nest,'황금 둥지':S.gnest,'연구 코인':S.coin,'미끼':S.bait})[n]??IT(n);
const IICO7=(n,sz)=>{const m={'골드':'gold','모래시계':'hour','둥지':'nestc','황금 둥지':'gnest','연구 코인':'coin'};return m[n]?`<img src="${UIP[m[n]]}" style="width:${sz}px;height:${sz}px;object-fit:contain">`:(typeof itIco==='function'?itIco(n,sz):'')};
window.itemPop=function(n){closeModal7('ip7');const desc=IDESC7[n]||'';const cnt=ICNT7(n)||0;let act='';
 if(typeof SELLP!=='undefined'&&SELLP[n]&&cnt)act=`<button class="btn gold" onclick="closeModal7('ip7');sellAll('${n}')">모두 팔기</button>`;
 if(n==='모래시계'||n==='둥지')act=`<button class="btn gold" onclick="closeModal7('ip7');go('${n==='둥지'?'mix':'hatch'}')">${n==='둥지'?'믹스하러 가기':'부화소로 가기'}</button>`;
 const m=document.createElement('div');m.className='modal';m.id='ip7';m.innerHTML=`<div class="glass pop ip7"><button class="x7" onclick="closeModal7('ip7')">✕</button><div class="ipi">${IICO7(n,110)}</div><b>${esc(n)}</b><span class="ipc">보유 ${fmt(cnt)}</span>${desc?`<p>${desc}</p>`:''}${act?`<div class="ipa">${act}</div>`:''}</div>`;$('#game').appendChild(m)};
// 우편: 받을 것 이름 고치기 · 아이콘 누르면 아이템 창
const MLBL7=t=>t.replace(/^fish:(.+)$/,'$1 물고기').replace(/^세트 촉매 묶음:(\d)$/,'세트 촉매 ($1성)').replace(/^stone$/,'속성석');
function mailFix7(root){root.querySelectorAll('.mlc').forEach(c=>{if(c.dataset.f7)return;c.dataset.f7=1;c.childNodes.forEach(n=>{if(n.nodeType===3&&n.textContent.trim())n.textContent=MLBL7(n.textContent.trim())});c.querySelectorAll('span,b,small,div').forEach(e=>{if(e.children.length===0&&/fish:|stone|세트 촉매 묶음:/.test(e.textContent))e.textContent=MLBL7(e.textContent.trim())});
 const nm=[...c.querySelectorAll('span,div,small')].map(e=>e.textContent.trim()).find(t=>IDESC7[t]);if(nm){c.style.cursor='pointer';c.onclick=e=>{e.stopPropagation();itemPop(nm)}}})}
{const _mo7=window.mailOpen;window.mailOpen=function(){const r=_mo7.apply(this,arguments);const m=[...document.querySelectorAll('#game .modal')].pop();if(m)mailFix7(m);return r}}
{const _ma7=mailAll;mailAll=async function(){const sum={};let eggs=0;(S.mail||[]).forEach(x=>{Object.entries(x.rw||{}).forEach(([k,v])=>sum[k]=(sum[k]||0)+v);if(x.egg)eggs++});(typeof MAILDB!=='undefined'?MAILDB:[]).forEach(x=>{if(x.egg)eggs++});const n0=S.eggs.length;
 await _ma7.apply(this,arguments);eggs=Math.max(eggs,S.eggs.length-n0);const items=Object.entries(sum).map(([k,v])=>[MLBL7(RW[k]||ITN[k]||k),v]);if(eggs)items.push(['알',eggs]);if(!items.length)return;
 closeModal7('mr7');const m=document.createElement('div');m.className='modal';m.id='mr7';m.innerHTML=`<div class="glass pop mr7"><button class="x7" onclick="closeModal7('mr7')">✕</button><div class="t7">우편 모두 받기</div><div class="mrg7">${items.map(([n,v])=>`<button class="mri" onclick="itemPop('${n.replace(/'/g,'')}')">${n==='알'?`<img src="${UIP.egg0}" style="width:70px;height:70px">`:IICO7(n,70)||`<img src="img/ui4/i_gift.webp" style="width:70px">`}<b>${fmt(v)}</b><span>${esc(n)}</span></button>`).join('')}</div><button class="btn gold" style="min-width:220px;min-height:56px;font-size:21px" onclick="closeModal7('mr7')">확인</button></div>`;$('#game').appendChild(m)}}
// 가방: 탭 가운데 · 크게 · 별 등급 배경색 · 눌러서 아이템 창
post7('bag',()=>{const sc=document.querySelector('#game .scene');if(!sc)return;const tb=[...sc.children].find(x=>x.querySelector&&x.querySelector('button.tab.lg'));if(tb){tb.classList.add('bt7');tb.removeAttribute('style')}
 sc.querySelectorAll('.bgit').forEach(t=>{if(t.querySelector('button')||t.getAttribute('onclick'))return;const b=t.querySelector('b');if(!b)return;const n=b.textContent.replace(/×.*$/,'').trim();if(IDESC7[n]){t.style.cursor='pointer';t.onclick=()=>itemPop(n)}})});
(function(){const st=document.createElement('style');st.textContent=`
.ip7{width:560px;padding:24px 28px;position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}.ipi{height:120px;display:flex;align-items:center}.ip7>b{font-size:28px}.ipc{font-size:20px;color:#ffe28a;font-weight:900}.ip7 p{margin:4px 0 0;font-size:18px;color:#cfd6ff;line-height:1.5}.ipa{margin-top:10px}.ipa .btn{min-width:220px;min-height:54px;font-size:20px}
.mr7{width:1000px;padding:20px 26px;position:relative;display:flex;flex-direction:column;align-items:center;gap:14px}.mrg7{display:grid;grid-template-columns:repeat(6,1fr);gap:12px;width:100%}
.mri{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px;border-radius:16px;border:3px solid #d4a84a;background:linear-gradient(#1b2656,#0b1130);color:#fff}.mri b{font-size:22px;color:#ffe066}.mri span{font-size:15px;white-space:nowrap}
.bt7{position:absolute;left:50%;top:76px;transform:translateX(-50%);display:flex;gap:10px}.bt7 .tab.lg{font-size:22px !important;padding:10px 30px !important}
.bggrid .bgit[style*="--c"]{background:radial-gradient(ellipse at 50% 40%,color-mix(in srgb,var(--c) 38%,#141a38),#0b1130 78%) !important;box-shadow:inset 0 0 0 3px var(--c) !important}
`;document.head.appendChild(st)})();
(function(){const st=document.createElement('style');st.textContent=`.bggrid .bgit[style*="--c"]::after,.bggrid .bgit[style*="--c"]::before{display:none !important}`;document.head.appendChild(st)})();

// ---------- 15. 부화소: 둥지가 한 화면에 다 보이게 · 둥지를 누르면 그 알 전용 모래시계 창 ----------
post7('hatch',()=>{const p=document.querySelector('#game .pods');if(!p)return;const pods=[...p.children].filter(x=>x.classList.contains('pod'));const n=pods.length;if(!n)return;const two=n>10;const cols=two?Math.ceil(n/2):n;
 p.classList.add('pods7');if(two)p.classList.add('two7');p.style.gridTemplateColumns=`repeat(${cols},1fr)`;
 pods.forEach((pd,i)=>{const hg=pd.querySelector('.hgp');if(!hg)return;const t=pd.querySelector('.podtime');const quick=document.createElement('button');quick.className='hq7';quick.innerHTML=`<img src="${UIP.hour}">모래시계`;quick.onclick=e=>{e.stopPropagation();hgPop7(pd,i)};hg.after(quick);pd.addEventListener('click',e=>{if(e.target.closest('button'))return;hgPop7(pd,i)})});
 const sel=[...document.querySelectorAll('#game .scene button')].find(b=>/골라 넣기/.test(b.textContent));if(sel)sel.innerHTML=sel.innerHTML.replace('골라 넣기','알 넣기')});
function hgPop7(pd,i){closeModal7('hg7');const hg=pd.querySelector('.hgp'),ht=pd.querySelector('.hgt');if(!hg)return;const tag=pd.querySelector('.podtag'),eg=pd.querySelector('.podegg'),tm=pd.querySelector('.podtime');
 const m=document.createElement('div');m.className='modal';m.id='hg7';m.innerHTML=`<div class="glass pop hgw7"><button class="x7" onclick="closeModal7('hg7');go('hatch',undefined,true)">✕</button><div class="t7">모래시계 쓰기</div><div class="hgb7"><div class="hge7">${tag?tag.outerHTML:''}${eg?eg.outerHTML:''}</div><div class="hgr7"><div class="hgtm">${tm?tm.textContent.replace('성격 ?',''):''}</div><div class="hgn7">모래시계 1개 = 부화 20분 빨리 · 보유 ${fmt(S.hour)}</div><div class="hgc7"></div></div></div></div>`;
 $('#game').appendChild(m);const c=m.querySelector('.hgc7');c.appendChild(hg);if(ht)c.appendChild(ht);hg.querySelectorAll('button').forEach(b=>{const on=b.getAttribute('onclick')||'';if(/hgUse/.test(on))b.addEventListener('click',()=>setTimeout(()=>{closeModal7('hg7');go('hatch',undefined,true)},60))})}
(function(){const st=document.createElement('style');st.textContent=`
.pods.pods7{display:grid !important;gap:8px !important;overflow:hidden !important;padding:0 6px}.pods.pods7 .pod{width:auto !important;min-width:0 !important;margin:0 !important;cursor:pointer}
.pods.pods7 .pod .hgp,.pods.pods7 .pod .hgt{display:none !important}.pods.pods7 .podtime{font-size:17px !important;white-space:nowrap}.pods.pods7 .podpers{display:none}
.pods.pods7.two7{grid-template-rows:1fr 1fr}.pods.pods7.two7 .pod{height:auto !important}.pods.pods7.two7 .podegg{transform:scale(.7);transform-origin:50% 100%;margin-top:-26px}.pods.pods7.two7 .podtag{font-size:14px !important;padding:1px 6px !important}.pods.pods7.two7 .podtime{font-size:14px !important}
.hq7{display:flex;align-items:center;gap:3px;margin:4px auto 0;padding:3px 10px;border-radius:10px;border:2px solid #d4a84a;background:linear-gradient(#ffe066,#f08c00);color:#3a2200;font-weight:900;font-size:15px;white-space:nowrap}.hq7 img{width:18px;height:18px}
.pods.pods7.two7 .hq7{font-size:12px;padding:1px 6px}
.hgw7{width:760px;padding:22px 26px;position:relative}.hgb7{display:flex;gap:20px;align-items:center}.hge7 .podtag{position:static !important;transform:none !important}.hge7{width:220px;display:flex;flex-direction:column;align-items:center;gap:8px}.hge7 .podegg{transform:scale(1.3);margin:20px 0}
.hgr7{flex:1;display:flex;flex-direction:column;gap:10px;align-items:center}.hgtm{font-size:30px;font-weight:900}.hgn7{color:#cfd6ff;font-size:17px}
.hgc7 .hgp{display:flex !important;gap:10px;align-items:center;justify-content:center;transform:scale(1.4);margin:16px 0}.hgc7 .hgt{display:block !important;font-size:18px;color:#ffe28a;text-align:center;margin-top:10px}
`;document.head.appendChild(st)})();

// ---------- 16. 믹스: 고른 부모는 맨 앞에 · 가리지 않게 / 결과 알에 속성 + 뒤에 드래곤 실루엣 / 빛·어둠 확률 합치기 ----------
post7('mixpick',()=>{const g=document.querySelector('#game .scene .grid5');if(!g)return;const me=MIXP[MIXP.pickFor],ot=MIXP.pickFor==='a'?MIXP.b:MIXP.a;const cards=[...g.children];
 const cur=me&&cards.find(c=>(c.getAttribute('onclick')||'').includes(`'${me}'`)),oth=cards.find(c=>(c.getAttribute('onclick')||'')==='mixSwap()');
 if(oth){oth.querySelectorAll('div').forEach(x=>{if(/background:\s*#000a|rgba\(0, 0, 0, 0\.667\)/.test(x.getAttribute('style')||''))x.remove()});oth.insertAdjacentHTML('beforeend',`<div class="sel7 o">${MIXP.pickFor==='a'?'두 번째 부모':'첫 부모'} · 누르면 자리 바꾸기</div>`);g.prepend(oth)}
 if(cur){cur.insertAdjacentHTML('beforeend',`<div class="sel7">지금 ${MIXP.pickFor==='a'?'첫 부모':'두 번째 부모'}</div>`);g.prepend(cur)}});
{const _gr7=gReveal;gReveal=function(box,pl,e,hint){const r=_gr7.apply(this,arguments);try{const sp=byId[e.sid];if(!box.querySelector('.gsil7')){const eg=box.querySelector('.gegg');if(eg){eg.insertAdjacentHTML('afterbegin',`<img class="gsil7" src="${imgT(sp.id)}">`)}const rs=box.querySelector('.gres');if(rs)rs.insertAdjacentHTML('afterbegin',`<span class="gat7">${ai(sp.a,26)}${sp.a}</span>`)}}catch(x){}return r}}
post7('mix',()=>{const chips=[...document.querySelectorAll('#game .scene .glass div[style*="border-radius:20px"]')].filter(c=>/%/.test(c.textContent));const ld=chips.filter(c=>{const im=c.querySelector('img');return im&&/light|dark/.test(im.getAttribute('src')||'')});
 if(ld.length>=1){const tot=ld.reduce((a,c)=>a+parseFloat(c.textContent)||0,0);const f=ld[0];f.innerHTML=`${ai('빛',22)}${ai('어둠',22)} 빛·어둠 ${+tot.toFixed(2)}%`;ld.slice(1).forEach(c=>c.remove())}});
(function(){const st=document.createElement('style');st.textContent=`
.sel7{position:absolute;left:50%;top:-16px;transform:translateX(-50%);z-index:8;padding:3px 12px;border-radius:12px;background:linear-gradient(#ffe066,#f08c00);color:#3a2200;font-weight:900;font-size:15px;white-space:nowrap;box-shadow:0 2px 6px #000a;pointer-events:none}.sel7.o{background:linear-gradient(#8ce99a,#2b8a3e);color:#06210f}
.gegg{position:relative}.gsil7{position:absolute;left:50%;bottom:-6%;height:190%;transform:translateX(-50%);filter:brightness(0) drop-shadow(0 0 12px #ffe066) drop-shadow(0 0 3px #fff);opacity:0;animation:sil7 1.4s .2s ease-out forwards;pointer-events:none;z-index:-1}
@keyframes sil7{from{opacity:0;transform:translateX(-50%) scale(.85)}to{opacity:.55;transform:translateX(-50%) scale(1)}}
.gat7{display:inline-flex;align-items:center;gap:4px;padding:2px 10px;border-radius:10px;background:#0b1130;box-shadow:inset 0 0 0 2px #ffffff33;font-weight:900;font-size:16px;margin-right:6px}
`;document.head.appendChild(st)})();
{const _mg7=mixGauge;mixGauge=function(eggs,info,multi){const r=_mg7.apply(this,arguments);const m=[...document.querySelectorAll('#game .modal.gzm')].pop();if(m){const boxes=[...m.querySelectorAll('.gbox')];const ob=new MutationObserver(()=>{boxes.forEach((b,i)=>{if(!b.classList.contains('done')||b.dataset.s7||!eggs[i])return;b.dataset.s7=1;const sp=byId[eggs[i].sid];const eg=b.querySelector('.gegg');if(eg)eg.insertAdjacentHTML('afterbegin',`<img class="gsil7" src="${imgT(sp.id)}">`);const rs=b.querySelector('.gres');if(rs)rs.insertAdjacentHTML('afterbegin',`<span class="gat7">${ai(sp.a,24)}${sp.a}</span>`)})});ob.observe(m,{subtree:true,attributes:true,attributeFilter:['class']})}return r}}
// 알 껍질: 누르면 설명 창 (예시 포함) → 그 안에서 쓰기
post7('mix',()=>{const b=document.querySelector('#game .shg');if(b){b.removeAttribute('onclick');b.onclick=e=>{e.stopPropagation();shellInfo7()}}
 const info=mixInfo();if(info&&info.err&&/횟수/.test(info.err)){const box=[...document.querySelectorAll('#game .scene .glass')].find(g=>g.textContent.includes('횟수를 다 썼어요'));if(box&&!box.querySelector('.rp7'))box.insertAdjacentHTML('beforeend',`<div class="rp7"><button class="btn gold" onclick="MIXP.pickFor='a';go('mixpick')">다른 첫 부모 고르기</button><button class="btn" onclick="mixSwap()">두 부모 자리 바꾸기</button></div>`)}});
window.shellInfo7=function(){closeModal7('sh7');const ch=S.mixCh||0,sh=S.shell||0;const m=document.createElement('div');m.className='modal';m.id='sh7';
 m.innerHTML=`<div class="glass pop shw7"><button class="x7" onclick="closeModal7('sh7')">✕</button><div class="t7">알 껍질</div>
 <div class="shb7"><img src="img/ui6/shell.webp"><div><div class="shbar7"><i style="width:${Math.min(100,sh/SHELL_ONE*100)}%"></i><b>${sh} / ${SHELL_ONE}</b></div><div class="shch7">즉시 회복 ${ch} / ${SHELL_MAXCH}</div></div></div>
 <div class="shx7"><div><b>① 알을 팔면</b><span>부화소에서 알을 팔면 알마다 껍질이 쌓여요</span></div><div><b>② ${SHELL_ONE}개 모이면</b><span>즉시 회복 1번 · 최대 ${SHELL_MAXCH}번까지 모아 둬요</span></div><div><b>③ 즉시 회복을 쓰면</b><span>첫 부모 횟수가 기다림 없이 바로 다 차요</span></div></div>
 <div class="shbt7"><button class="btn gold" ${ch?'':'disabled'} onclick="closeModal7('sh7');shUse()">즉시 회복 쓰기</button><button class="btn" onclick="closeModal7('sh7');go('hatch')">알 팔러 가기</button></div></div>`;$('#game').appendChild(m)};
(function(){const st=document.createElement('style');st.textContent=`
.gzm .gztitle{margin-top:22px}
.rp7{display:flex;gap:10px;justify-content:center;margin-top:14px}.rp7 .btn{min-height:50px;font-size:18px}
.shw7{width:820px;padding:22px 26px;position:relative;display:flex;flex-direction:column;gap:14px}.shb7{display:flex;gap:18px;align-items:center}.shb7 img{width:110px}
.shb7>div{flex:1}.shbar7{position:relative;height:30px;border-radius:15px;background:#0a1030;box-shadow:inset 0 0 0 2px #d4a84a88;overflow:hidden}.shbar7 i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#ffe066,#f08c00)}.shbar7 b{position:relative;display:block;text-align:center;line-height:30px;font-size:18px;text-shadow:0 1px 3px #000}
.shch7{margin-top:8px;font-size:18px;color:#ffe28a;font-weight:900}.shx7{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.shx7>div{display:flex;flex-direction:column;gap:4px;padding:12px;border-radius:14px;background:#0b1230aa}.shx7 b{font-size:18px;color:#ffe28a}.shx7 span{font-size:16px;color:#cfd6ff;line-height:1.4}
.shbt7{display:flex;gap:12px;justify-content:center}.shbt7 .btn{min-width:220px;min-height:54px;font-size:20px}
`;document.head.appendChild(st)})();
// 틀 그림 가운데를 투명하게 바꿨으니 아이콘 칸은 바탕을 따로 깔아요
(function(){const st=document.createElement('style');st.textContent=`.ifr{background:radial-gradient(ellipse at 50% 40%,#1b2656,#0b1130 80%) center/84% 84% no-repeat;border-radius:16%}.bsq.fr{background-color:#0d1538}`;document.head.appendChild(st)})();

// ---------- 17. 출전 준비: 견학 칸 (이지 1장 5스테이지를 깨면 열려요) ----------
const TRIPOK7=()=>!!S.prog['1-5'];
post7('prep',a=>{const sc=document.querySelector('#game .scene');if(!sc)return;const t=[...sc.querySelectorAll('div')].find(e=>e.children.length===0&&/^견학/.test(e.textContent.trim()));if(!t)return;const d=S.trip&&byUid(S.trip);
 t.outerHTML=`<button class="trip7 ${TRIPOK7()?'':'lock'}" onclick="tripPick7()">${!TRIPOK7()?`<img src="img/ui7/i_lock.webp"><span>견학 칸 · 이지 1장 5스테이지를 깨면 열려요</span>`:d?`<img class="tf" src="${faceImg(d.sid)}"><span><b>견학 ${esc(byId[d.sid].n)}</b> Lv.${d.lv} · 싸우지 않고 경험치 60%</span><em>바꾸기</em>`:`<i>+</i><span><b>견학 칸</b> · 싸우지 않고 경험치만 받아요 (60%)</span>`}</button>`});
window.tripPick7=function(){if(!TRIPOK7()){lockMsg('견학은 이지 1장 5스테이지를 깨면 열려요');return}closeModal7('tp7');const L=S.dragons.filter(d=>!S.party.includes(d.uid)&&d.lv<100).sort((a,b)=>a.lv-b.lv);const m=document.createElement('div');m.className='modal';m.id='tp7';
 m.innerHTML=`<div class="glass pop dxp7"><button class="x7" onclick="closeModal7('tp7')">✕</button><div class="t7">견학 보낼 드래곤</div><div class="dpg7">${S.trip?`<button onclick="S.trip=null;save();closeModal7('tp7');go('prep',LASTARG7,true)"><div style="width:96px;height:96px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900">비우기</div><span>견학 안 함</span></button>`:''}${L.map(d=>`<button class="${S.trip===d.uid?'on7':''}" onclick="S.trip='${d.uid}';save();closeModal7('tp7');go('prep',LASTARG7,true)"><img src="${faceImg(d.sid)}"><span>${esc(byId[d.sid].n)} Lv.${d.lv}</span></button>`).join('')}</div></div>`;$('#game').appendChild(m)};
(function(){const st=document.createElement('style');st.textContent=`
.trip7{display:flex;align-items:center;gap:10px;padding:6px 14px;border-radius:14px;border:2px dashed #8ce99a;background:#0b1a14cc;color:#fff;font-size:16px;min-height:48px}.trip7 b{color:#8ce99a}.trip7 i{font-style:normal;font-size:28px;font-weight:900;color:#8ce99a}.trip7 .tf{width:42px;height:42px;border-radius:10px;object-fit:cover}.trip7 em{font-style:normal;padding:2px 10px;border-radius:9px;background:#2b8a3e;font-weight:900}
.trip7.lock{border-color:#ffffff33;background:#0b1130cc;color:#aab3d6}.trip7.lock img{width:30px;height:30px}.dpg7 button.on7{border-color:#8ce99a;box-shadow:0 0 12px #8ce99a}
`;document.head.appendChild(st)})();

// ---------- 18. 프로필: 최강 편성 2×2 크게 + 전투력 · 연구소장 아이콘을 내 드래곤으로 · 대표 파트너 능력치 ----------
function avatarSrc7(){return S.avatar&&byId[S.avatar]?faceImg(S.avatar):null}
{const _op7=window.openProfile;window.openProfile=function(){const r=_op7.apply(this,arguments);const m=[...document.querySelectorAll('#game .modal')].pop();if(!m)return r;const g=m.querySelector('.glass');if(!g)return r;
 const av=g.querySelector('img[style*="border-radius:18px"]');if(av){if(avatarSrc7())av.src=avatarSrc7();av.style.objectFit='cover';av.style.cursor='pointer';av.title='눌러서 바꾸기';av.onclick=e=>{e.stopPropagation();avPick7()};av.insertAdjacentHTML('afterend','')}
 const hd=[...g.querySelectorAll('div')].find(d=>d.children.length===0&&d.textContent.trim()==='최강 편성'&&d.style.fontWeight==='900');const row=hd&&hd.nextElementSibling;
 if(row){const best=[...S.dragons].sort((a,b)=>power(stats(b))-power(stats(a))).slice(0,4);row.className='best7';row.removeAttribute('style');row.innerHTML=best.map(d=>{const sp=byId[d.sid];return `<div class="b7" style="--t:${SC[sp.t]}"><img src="${faceImg(sp.id)}"><span>${ai(sp.a,18)}${esc(sp.n)}</span><b>⚔ ${fmt(power(stats(d)))}</b></div>`}).join('')}
 const d=S.main&&byUid(S.main);const right=g.children[1];if(d&&right&&!right.querySelector('.pst7')){const st=stats(d).map(Math.round);const I=gInfo(d);right.insertAdjacentHTML('beforeend',`<div class="pst7">${ST.map((s,i)=>`<div><small style="color:${STC[s]}">${SC7[i]}</small><b>${fmt(st[i])}</b>${gr(I.now[i],22)}</div>`).join('')}</div>`)}
 g.classList.add('pf7');return r}}
window.avPick7=function(){closeModal7('av7');const L=[...new Map(S.dragons.map(d=>[d.sid,d])).values()];const m=document.createElement('div');m.className='modal';m.id='av7';
 m.innerHTML=`<div class="glass pop dxp7"><button class="x7" onclick="closeModal7('av7')">✕</button><div class="t7">연구소장 아이콘 고르기</div><div class="dpg7">${L.map(d=>`<button class="${S.avatar===d.sid?'on7':''}" onclick="S.avatar='${d.sid}';save(true);closeModal7('av7');document.querySelectorAll('#game .modal').forEach(x=>x.remove());go(SCENE,undefined,true);openProfile()"><img src="${faceImg(d.sid)}"><span>${esc(byId[d.sid].n)}</span></button>`).join('')}</div></div>`;$('#game').appendChild(m)};
post7('main',()=>{const s=avatarSrc7();const im=document.querySelector('#game .mprof img');if(s&&im){im.src=s;im.style.objectFit='cover';im.style.borderRadius='14px'}});
(function(){const st=document.createElement('style');st.textContent=`
.pf7{height:640px !important}.pf7>div:first-child{overflow:hidden;gap:8px !important}.best7{display:grid;grid-template-columns:1fr 1fr;gap:8px}.b7{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px;border-radius:12px;background:#0b1230cc;box-shadow:inset 0 0 0 2px var(--t)}
.b7 img{width:74px;height:74px;border-radius:12px;object-fit:cover}.b7 span{display:flex;align-items:center;gap:3px;font-size:14px;font-weight:900;white-space:nowrap;max-width:100%;overflow:hidden}.b7 b{font-size:16px;color:#ffe28a}
.pst7{position:absolute;left:16px;right:16px;bottom:84px;display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.pst7>div{display:flex;flex-direction:column;align-items:center;padding:6px 2px 10px;border-radius:12px;background:#000a}.pst7 small{font-size:14px;font-weight:900}.pst7 b{font-size:19px}
`;document.head.appendChild(st)})();

// ---------- 19. 던전 입구: 메인 던전 카드 = 빈 배경 + 마루 형제 8마리 겹치지 않게 · 제목이 그림에 안 가리게 · 자물쇠 그림 ----------
const MARU7=['D068','D074','D080','D086','D092','D098','D104','D109'];
post7('dungeon',()=>{const sc=document.querySelector('#game .scene');if(!sc)return;const mc=sc.querySelector('button.dgc.big');if(mc&&!mc.querySelector('.maru7')){const bg=mc.querySelector('.dgbg');if(bg){bg.src='img/worldmap.webp';bg.style.objectPosition='30% 40%';bg.style.filter='blur(2px) brightness(.6) saturate(1.05)'}
  const art=mc.querySelector('.dgart');if(art)art.insertAdjacentHTML('beforeend',`<div class="maru7">${MARU7.map(id=>byId[id]?`<img src="${imgT(id)}">`:'').join('')}</div>`)}
 sc.querySelectorAll('*').forEach(e=>{if(e.children.length===0&&/🔒/.test(e.textContent)){e.innerHTML=e.innerHTML.replace('🔒',`<img src="img/ui7/i_lock.webp" style="height:1.1em;vertical-align:-0.15em;margin-right:4px">`)}})});
(function(){const st=document.createElement('style');st.textContent=`
.maru7{position:absolute;left:4%;right:4%;top:4%;height:58%;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:1fr 1fr;gap:4px;z-index:1;pointer-events:none}
.maru7 img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 1px #000) drop-shadow(0 4px 6px #000a)}
.dgc .dgtxt{z-index:5}.dgc .dgtl b{text-shadow:0 2px 0 #000,0 0 10px #000,0 0 4px #000}
.dgc.wide .trd{transform:scale(.82);transform-origin:100% 100%}
`;document.head.appendChild(st)})();
// 스테이지 창 버튼이 줄어들지 않게
(function(){const st=document.createElement('style');st.textContent=`#game .scene .strow>button.btn{min-width:110px !important;padding:8px 16px !important;min-height:56px;white-space:nowrap;writing-mode:horizontal-tb;flex:none !important;font-size:21px !important}`;document.head.appendChild(st)})();

// ---------- 20. 드래곤 둥지 "골라 보기": 별·속성을 여러 개 체크하고 확인 ----------
let LSEL7={t:new Set(),a:new Set()};
post7('list',()=>{const sc=document.querySelector('#game .scene');if(!sc)return;const sortb=[...sc.querySelectorAll('button')].find(b=>/간편 보기/.test(b.textContent));if(sortb&&!sc.querySelector('.ls7b'))sortb.insertAdjacentHTML('beforebegin',`<button class="btn ls7b ${LSEL7.t.size||LSEL7.a.size?'gold':''}" style="${sortb.getAttribute('style')||''}" onclick="lsPick7()">골라 보기${LSEL7.t.size||LSEL7.a.size?` (${LSEL7.t.size+LSEL7.a.size})`:''}</button>`);
 if(LSEL7.t.size||LSEL7.a.size){sc.querySelectorAll('.grid5 > .fcard').forEach(c=>{const m=(c.getAttribute('onclick')||'').match(/'([^']+)'/);const d=m&&byUid(m[1]);if(!d)return;const sp=byId[d.sid];if((LSEL7.t.size&&!LSEL7.t.has(sp.t))||(LSEL7.a.size&&!LSEL7.a.has(sp.a)))c.style.display='none'})}});
window.lsPick7=function(){closeModal7('ls7');const m=document.createElement('div');m.className='modal';m.id='ls7';const T=new Set(LSEL7.t),A=new Set(LSEL7.a);m._T=T;m._A=A;
 const draw=()=>{m.innerHTML=`<div class="glass pop lsw7"><button class="x7" onclick="closeModal7('ls7')">✕</button><div class="t7">골라 보기</div><div class="lsh">별 등급 <small>여러 개 고를 수 있어요</small></div><div class="lsg">${STARS.map(s=>`<button class="${T.has(s)?'on':''}" style="--c:${SC[s]}" data-t="${s}">${s.replace(' ','<br>')}</button>`).join('')}</div>
 <div class="lsh">속성</div><div class="lsg a">${ATTRS.map(a=>`<button class="${A.has(a)?'on':''}" style="--c:${AC[a]}" data-a="${a}">${ai(a,30)}<span>${a}</span></button>`).join('')}</div>
 <div class="lsb"><button class="btn" data-clr="1">모두 해제</button><button class="btn gold" data-ok="1">확인</button></div></div>`;
  m.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const s=b.dataset.t;T.has(s)?T.delete(s):T.add(s);draw()});m.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const s=b.dataset.a;A.has(s)?A.delete(s):A.add(s);draw()});
  m.querySelector('[data-clr]').onclick=()=>{T.clear();A.clear();draw()};m.querySelector('[data-ok]').onclick=()=>{LSEL7={t:T,a:A};FIL.star=null;FIL.attr=null;closeModal7('ls7');go('list',undefined,true)};
  m.querySelector('.x7').onclick=()=>closeModal7('ls7')};draw();$('#game').appendChild(m)};
// 위 줄 "전체"를 누르면 골라 보기도 풀려요
post7('list',()=>{document.querySelectorAll('#game .scene .all7').forEach(b=>{const f=b.onclick;b.onclick=e=>{LSEL7={t:new Set(),a:new Set()};f&&f(e)}})});
(function(){const st=document.createElement('style');st.textContent=`
.lsw7{width:1100px;padding:20px 26px;position:relative;display:flex;flex-direction:column;gap:10px}.lsh{font-size:19px;font-weight:900;color:#ffe28a}.lsh small{font-size:14px;color:#aab3d6;margin-left:6px}
.lsg{display:grid;grid-template-columns:repeat(10,1fr);gap:8px}.lsg.a{grid-template-columns:repeat(8,1fr)}.lsg button{min-height:62px;border-radius:12px;border:2px solid var(--c);background:#0d1538;color:#fff;font-weight:900;font-size:16px;line-height:1.2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.lsg button.on{background:color-mix(in srgb,var(--c) 45%,#0d1538);box-shadow:0 0 12px var(--c)}.lsb{display:flex;gap:12px;justify-content:center;margin-top:6px}.lsb .btn{min-width:200px;min-height:54px;font-size:20px}
`;document.head.appendChild(st)})();
// 낚시터: 어망 속에 드래곤이 걸린 것처럼 보이던 그림은 빼요
(function(){const st=document.createElement('style');st.textContent=`.fscene .fdrag{display:none !important}`;document.head.appendChild(st)})();

// 창 위 가운데 보석 무늬와 제목이 겹치지 않게: 모든 창 위쪽 여백을 무늬 높이만큼
(function(){const st=document.createElement('style');st.textContent=`#game .modal > .glass{padding-top:48px !important}#game .modal > .glass .x7{top:14px}.t7{margin-top:0 !important;line-height:1.2}`;document.head.appendChild(st)})();
