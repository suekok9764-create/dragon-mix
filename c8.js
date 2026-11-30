// ======================= 대개편 8 =======================
// 공용: 창 다시 그릴 때 튀어나오는 효과 없애기
(function(){const born=new WeakMap();const seen={};
 const ob=new MutationObserver(ms=>{const now=Date.now();ms.forEach(m=>{m.removedNodes.forEach(n=>{if(n.nodeType===1&&n.id&&(n.classList.contains('modal')||n.classList.contains('nqm')))seen[n.id]=now});
  m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.classList&&(n.classList.contains('modal')||n.classList.contains('nqm'))){if(n.id&&seen[n.id]&&now-seen[n.id]<900)n.classList.add('nopop8');born.set(n,now);return}
   const md=n.closest&&n.closest('.modal,.nqm');if(md&&born.has(md)&&now-born.get(md)>250)md.classList.add('nopop8')})})});
 const go8=()=>{const g=document.getElementById('game');if(g)ob.observe(g,{childList:true,subtree:true});else setTimeout(go8,200)};go8()})();

function css8(t){const st=document.createElement('style');st.textContent=t;document.head.appendChild(st)}
css8(`.nopop8 .pop,.nopop8.pop,.nopop8 .glass{animation:none !important}
#game ::-webkit-scrollbar{width:0 !important;height:0 !important;display:none}#game *{scrollbar-width:none}
`);

// ---------- 1. 구매 확인 창 (수량 · 금액 계산) ----------
let BQ8=null;
window.buyPop8=function(o){closeModal7('bq8');BQ8={o,n:Math.min(o.max??9999,Math.max(1,o.initial||1))};const m=document.createElement('div');m.className='modal';m.id='bq8';$('#game').appendChild(m);bqDraw8()};
function bqMax8(){
 const o=BQ8.o;let lo=0,hi=o.max??9999;
 if(o.sell)return hi;
 while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(o.costN(mid)<=S.gold)lo=mid;else hi=mid-1}
 return Math.max(1,lo);
}
window.bqSet8=function(v){if(!BQ8)return;const mx=BQ8.o.max==null?9999:BQ8.o.max;BQ8.n=Math.max(1,Math.min(mx,Math.floor(+v||1)));bqDraw8(true)};
function bqDraw8(keepInput){const m=document.getElementById('bq8');if(!m||!BQ8)return;const o=BQ8.o,n=BQ8.n,mx=o.max==null?9999:o.max;const cost=o.costN(n);const after=o.sell?S.gold+cost:S.gold-cost;const lack=!o.sell&&after<0;
 const inp=m.querySelector('.bq8in');if(keepInput&&inp){if(document.activeElement!==inp)inp.value=n;m.querySelector('.bq8sum').innerHTML=sum();m.querySelector('.bq8go').disabled=lack;return}
 function sum(){return `${o.coinBalance?`<div class="bq8line sm"><span>연구 코인</span><b>${fmt(S.coin)} → ${fmt(S.coin+n)}개</b></div>`: ''}<div class="bq8line"><span>${o.unit?`개당 ${fmt(o.unit)}`:'가격'}${n>1&&o.unit?` × ${fmt(n)}개`:''}</span><b>${o.sell?'+':''}${fmt(cost)} 골드</b></div><div class="bq8line sm"><span>지금 골드 ${fmt(S.gold)}</span><span>→</span><b class="${lack?'no':''}">${o.sell?'판매':'구매'} 후 ${fmt(after)}</b></div>${lack?'<div class="bq8warn">골드가 부족해요</div>':''}`}
 m.innerHTML=`<div class="glass pop bq8"><div class="t7">${o.sell?'판매 확인':'구매 확인'}</div>
 <div class="bq8it"><div class="bq8ic">${o.icon||''}</div><div class="bq8nm"><b>${o.name}</b><span>${o.desc||''}</span></div></div>
 ${mx>1?`<div class="bq8q"><button class="btn gray" onclick="bqSet8(BQ8.n-10)">−10</button><button class="btn gray" onclick="bqSet8(BQ8.n-1)">−1</button><input class="bq8in" type="number" inputmode="numeric" min="1" max="${mx}" value="${n}" oninput="if(this.value) bqSet8(this.value);else this.closest('.bq8').querySelector('.bq8go').disabled=true" onchange="bqSet8(this.value);this.value=BQ8.n"><button class="btn gray" onclick="bqSet8(BQ8.n+1)">+1</button><button class="btn gray" onclick="bqSet8(BQ8.n+10)">+10</button><button class="btn blue8" onclick="bqSet8(${o.sell?mx:'bqMax8()'})">최대</button></div><div class="bq8lim">${o.limTxt||`최대 ${fmt(mx)}개`}</div>`:''}
 <div class="bq8sum">${sum()}</div>
 <footer class="purchase-actions"><button class="btn gold bq8go" ${lack?'disabled':''} onclick="bqGo8()">${o.sell?'판매':'구매'}</button><button class="btn gray" onclick="closeModal7('bq8')">닫기</button></footer></div>`}
window.bqGo8=function(){if(!BQ8)return;const o=BQ8.o,n=BQ8.n,c=o.costN(n);if(!o.sell&&S.gold<c){lockMsg('골드가 부족해요');return}closeModal7('bq8');const r=o.go(n,c);BQ8=null;if(r!==false&&o.after)o.after()};
css8(`.bq8{width:660px;padding:20px 28px 20px;text-align:center;position:relative;display:flex;flex-direction:column;align-items:center;gap:10px}
.bq8it{display:flex;align-items:center;gap:16px;background:#0a1236;border-radius:16px;padding:12px 18px;width:100%;box-sizing:border-box}
.bq8ic{width:80px;height:80px;display:flex;align-items:center;justify-content:center;flex:none;background:radial-gradient(#2a3a7a,#121a44);border-radius:14px;box-shadow:inset 0 0 0 2px #d4a84a88}.bq8ic img,.bq8ic svg{max-width:66px;max-height:66px}
.bq8nm{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;min-width:0}.bq8nm b{font-size:24px;white-space:nowrap}.bq8nm span{font-size:16px;color:#cfd6ff;white-space:nowrap}
.bq8q{display:flex;gap:8px;align-items:center;justify-content:center}.bq8q .btn{white-space:nowrap;min-width:66px;height:52px;font-size:20px;padding:0 10px}
.bq8in{width:120px;height:52px;border-radius:12px;border:2px solid #d4a84a;background:#070c26;color:#ffe066;font-family:inherit;font-weight:900;font-size:28px;text-align:center}
.bq8in::-webkit-inner-spin-button{display:none}.bq8lim{font-size:15px;color:#aab3d6;margin-top:-6px}
.bq8sum{width:100%;display:flex;flex-direction:column;gap:6px}.bq8line{display:flex;justify-content:space-between;align-items:center;font-size:20px;padding:0 6px;white-space:nowrap}.bq8line b{font-size:26px;color:#ffe066}
.bq8line.sm{font-size:16px;color:#cfd6ff}.bq8line.sm b{font-size:18px;color:#7df5d6}.bq8line.sm b.no{color:#ff6b6b}.bq8warn{color:#ff8787;font-size:17px}
.bq8go{min-width:280px;height:62px;font-size:26px}
.btn.blue8{background:linear-gradient(#4dabf7,#1c6ed6);color:#fff;box-shadow:inset 0 0 0 2px #a5d8ff,0 3px 0 #0b3b80}
`);

// ---------- 2. 장터 다시 그리기 ----------
const ICON8=(label,sz)=>{const L=String(label);if(/유인/.test(L))return AI('lure',sz);if(/환원/.test(L))return AI('rorb',sz);if(/영웅알|전설알|일반알|랜덤 알|랜덤알|신화알/.test(L))return `<img src="${UI('egg0')||''}" style="width:${sz}px;height:${sz}px;object-fit:contain">`;if(/연구 코인|코인/.test(L))return AI('coin',sz);if(/미끼/.test(L))return AI('bait',sz);return rwIcon(L,sz)};
{const _rw8=rwIcon;rwIcon=function(label,sz=24){const L=String(label);if(/유인/.test(L))return AI('lure',sz);if(/환원/.test(L))return AI('rorb',sz);return _rw8(label,sz)}}
const SHOPD8={'모래시계 조각':'모아서 모래시계를 만들어요','모래시계':'알 부화 시간을 줄여요','둥지':'믹스할 때 써요','물고기':'드래곤에게 먹이면 경험치','촉매':'드래곤에게 장착해요','속성석':'속성을 바꿀 때 써요','랜덤 알':'부화소에 넣어요','랜덤알':'부화소에 넣어요','영웅알':'부화소에 넣어요','전설알':'부화소에 넣어요','일반알':'부화소에 넣어요','오리하르콘':'촉매 강화 재료','안정 시약':'믹스 최저 등급 보장','유인 향':'메인 승리 10번 동안 포획 2배','각성의 정수':'각성 재료','황금 둥지':'믹스 시 둥지 대신 써요','환원 구슬':'드래곤을 알로 되돌려요','미끼':'어망이 한 번 걸릴 때 1개','연구 코인':'뽑기 상자에서 1번 뽑기에 1개'};
const sdesc8=n=>{for(const k in SHOPD8)if(n.includes(k))return SHOPD8[k];return ''};
window.shopBuy8=function(j){const sl=S.shop.slots[j];if(sl.b)return;const it=SHOPP[sl.i];buyPop8({name:it[0],icon:ICON8(it[0],66),desc:sdesc8(it[0]),unit:it[2],max:1,costN:n=>it[2]*n,go:()=>{shopSync();if(S.shop.slots[j]!==sl){go('market','shop',true);toast('진열 상품이 갱신됐어요');return false}shopBuy(j)}})};
window.fixBuy8=function(j){const it=SHOPFIX[j];const left=it[1]-(S.daily.fix[j]||0);if(left<=0){lockMsg('오늘 구매 한도를 다 채웠어요');return}
 buyPop8({name:it[0],icon:ICON8(it[0],66),desc:sdesc8(it[0])+` · 오늘 남은 ${left}개`,unit:it[2],max:left,limTxt:`오늘 ${left}개까지 살 수 있어요`,costN:n=>it[2]*n,go:n=>{S.gold-=it[2]*n;S.daily.fix[j]=(S.daily.fix[j]||0)+n;for(let i=0;i<n;i++)it[3]();save(true);toast(`${it[0]} ${n}개 샀어요`);go('market','shop',true)}})};
window.baitBuy8=function(){buyPop8({name:'미끼',icon:AI('bait',66),desc:`보유 ${fmt(S.bait||0)}개 · 어망이 한 번 걸릴 때 1개`,unit:20,max:99999,limTxt:'원하는 만큼 살 수 있어요',costN:n=>n*20,go:n=>{S.gold-=n*20;S.bait=(S.bait||0)+n;save(true);toast(`미끼 ${fmt(n)}개 샀어요`);go(SCENE,SCENE==='market'?'shop':undefined,true)}})};
window.netUp8=function(){const nx=NETUP.find(x=>x[0]>netCap());if(!nx){lockMsg('어망이 최대(300칸)예요');return}buyPop8({name:`어망 ${netCap()}칸 → ${nx[0]}칸`,icon:AI('net',66),desc:'물고기를 더 많이 담아요',unit:0,max:1,costN:()=>nx[1],go:()=>{netUp()}})};
window.coinBuy8=function(initial=1){initContent();const dest=MKTAB==='gacha'?'gacha':'coin';const n0=S.daily.coin;const left=100-n0;if(left<=0){lockMsg('오늘은 100개까지 샀어요');return}const cost=k=>{let c=0;for(let i=0;i<k;i++)c+=coinPrice(n0+i+1);return c};
 buyPop8({name:'연구 코인',initial,coinBalance:true,icon:AI('coin',66),desc:'뽑기 상자에서 1번 뽑기에 1개 써요',max:left,limTxt:`오늘 ${left}개 더 살 수 있어요 · 살수록 비싸져요`,costN:cost,go:k=>{initContent();if(S.daily.coin!==n0){go('market',dest,true);toast('오늘 가격이 바뀌었어요. 수량과 금액을 다시 확인해 주세요');return false}coinBuy(k,dest)}})};
window.sell8=function(k){const n=IT(k);if(!n)return;buyPop8({sell:1,name:k,icon:itIco(k,66),desc:`보유 ${n}개`,unit:SELLP[k],max:n,limTxt:`${n}개까지 팔 수 있어요`,costN:q=>q*SELLP[k],go:q=>{S.gold+=q*SELLP[k];itAdd(k,-q);save(true);toast(`${k} ${q}개 · 골드 +${fmt(q*SELLP[k])}`);go('market','sell',true)}})};
function marketPull(n){
 gachaSync();
 if(!S.gacha.lock && S.coin<n){coinBuy8(n-S.coin);return}
 gachaPull(n);
}
function marketDrawPanel(){
 const g=S.gacha,total=Object.values(g.left).reduce((a,b)=>a+b,0);
 const colors=['#afbdd2','#70baff','#c2a1ff','#ffd46d'];
 const list=[...new Set(g.leg)].map(n=>`<span>${esc(n)} <b>×${g.leg.filter(v=>v===n).length}</b></span>`).join('');
 return `<div class="draw-market"><section class="draw-stock"><header><img src="${UI('gacha')}" alt=""><h2>뽑기 상자</h2><span>남은 카드 <b>${total}</b> / 300</span></header>
 <div class="tier-counts">${Object.entries(g.left).map(([k,v],i)=>`<div style="--tier:${colors[i]}"><span>${k}</span><b>${v}장</b></div>`).join('')}</div>
 <h3>남은 전설 보상</h3><div class="legend-stock">${list||'전설 보상을 모두 받았어요'}</div>
 <small>${g.lock?'새 상자까지 '+tleft(g.lock-Date.now()):'전설 15장을 모두 뽑으면 6시간 뒤에 새 상자가 열려요.'}</small></section>
 <aside class="draw-wallet"><h3>연구 코인</h3><strong>${AI('coin',42)} ${fmt(S.coin)}개</strong><button class="btn" onclick="coinBuy8()">코인 구매</button><div class="fragment"><span>코인 조각</span><b>${fmt(g.frag)} / 500</b></div><button class="btn" ${g.frag<500?'disabled':''} onclick="fragTrade()">신화알 교환</button></aside>
 <footer><button class="btn gray" onclick="gachaReset()">상자 초기화</button>${[1,10].map(n=>`<button class="btn ${n===10?'gold':''}" ${g.lock?'disabled':''} onclick="marketPull(${n})">${S.coin<n?n+'회분 채우기':n+'회 뽑기'} <small>${S.coin<n?'코인 '+(n-S.coin)+'개 부족':'코인 '+n+'개'}</small></button>`).join('')}</footer></div>`;
}
{const _mk8=SCENES.market.html;SCENES.market.html=function(tab){if(tab)MKTAB=tab;
 if(MKTAB==='gacha')return _mk8(tab).replace('🪙 코인',AI('coin',30)+' 코인');
 if(MKTAB==='bank'){const lv=S.lab.lv;S.lab.lv=Math.max(lv,10);let h;try{h=_mk8(tab)}finally{S.lab.lv=lv}h=h.replace('상자 수동 초기화 (1시간 1번)','상자 초기화 · 1시간 1번').replace(/<div style="font-size:14px;color:#cfd6ff;margin-top:8px">전설 남은 것: ([^<]*)<\/div>/,(a,t)=>`<div class="gl8"><span class="h">전설 남은 것</span>${t==='없음'?'<i>없음</i>':t.split(' · ').map(x=>`<i>${x}</i>`).join('')}</div>`).replace('<div style="font-size:14px;color:#aab3d6;margin-top:6px">보유 코인','<div class="gn8">보유 코인');
 return h.replace('🪙 코인',AI('coin',30)+' 코인').replace(/>사기</g,'>구매<')}
 let h=_mk8(tab);h=h.replace('🪙 코인',AI('coin',30)+' 코인');
 const i0=h.indexOf('<div class="glass scroll" style="position:absolute;left:24px;right:24px;top:140px;bottom:18px;padding:16px 18px">');if(i0<0)return h;
 let body='';
 if(MKTAB==='shop'){fishInit();const left=7200000-((Date.now()+9*3600000)%7200000);const nx=NETUP.find(x=>x[0]>netCap());
  const top=`<div class="mk8top">
   <div class="mk8box"><div class="mk8ic">${AI('bait',46)}</div><div class="mk8t"><b>미끼 ${fmt(S.bait||0)}개</b><span>개당 20골드</span></div><button class="btn gold mk8b" onclick="baitBuy8()">구매</button></div>
   <div class="mk8box"><div class="mk8ic">${AI('net',46)}</div><div class="mk8t"><b>어망 ${netCap()}칸</b><span>${nx?fmt(nx[1])+' 골드':'최대예요'}</span></div>${nx?`<button class="btn green mk8b" onclick="netUp8()">확장</button>`:''}</div>
   ${SHOPFIX.map((x,j)=>`<div class="mk8box"><div class="mk8ic">${ICON8(x[0],46)}</div><div class="mk8t"><b>${x[0]}</b><span>${fmt(x[2])} 골드 · 남은 ${x[1]-(S.daily.fix[j]||0)}개</span></div><button class="btn gold mk8b" ${(S.daily.fix[j]||0)>=x[1]?'disabled':''} onclick="fixBuy8(${j})">구매</button></div>`).join('')}
   </div><div class="stock-heading"><b>진열 상품</b><div class="mk8box ref"><div class="mk8t"><b>다음 무료 갱신</b><span>${Math.floor(left/3600000)}시간 ${Math.floor(left%3600000/60000)}분</span></div><button class="btn green mk8b" onclick="shopRef()">지금 갱신 · ${fmt(REFP(S.daily.ref))} 골드</button></div></div>`;
  body=top+`<div class="mk8grid">${S.shop.slots.map((sl,j)=>{const it=SHOPP[sl.i];const rare=it[1]<=1;return `<div class="mk8it ${sl.b?'sold':''} ${rare?'rare':''}"><div class="mk8ii">${ICON8(it[0],58)}</div><b>${it[0]}</b><span class="pr">${AI('gold',20)}${fmt(it[2])}</span><button class="btn ${sl.b?'gray':'gold'} mk8b" ${sl.b?'disabled':''} onclick="shopBuy8(${j})">${sl.b?'구매 완료':'구매'}</button></div>`}).join('')}</div>`}
 if(MKTAB==='coin'){const n=S.daily.coin;body=`<div class="mk8coin"><div class="mk8cl">${AI('coin',110)}<b>연구 코인</b><span>보유 ${S.coin}개</span></div><div class="mk8cr">
  <div class="mk8use">뽑기 상자에서 1번 뽑을 때 1개 써요</div>
  <div class="mk8row"><span>오늘 산 개수</span><b>${n} / 100</b></div><div class="mk8row"><span>다음 1개 가격</span><b>${n<100?fmt(coinPrice(n+1)):'-'} 골드</b></div>
  <div class="mk8tier">${COINT.map(t=>`<div class="${n+1>=t[0]&&n+1<=t[1]?'on':''}"><span>${t[0]}~${t[1]}번째</span><b>${fmt(t[2])}</b></div>`).join('')}</div>
  <div class="coin-choices"><button class="btn" onclick="go('market','gacha',true)">뽑기 상자</button><button class="btn gold" ${n>=100?'disabled':''} onclick="coinBuy8()">코인 구매</button></div></div></div>`}
 if(MKTAB==='sell'){body=`<div class="mk8grid sell">${Object.keys(SELLP).map(k=>`<div class="mk8it"><div class="mk8ii">${itIco(k,58)}</div><b>${k}</b><span class="pr">개당 ${AI('gold',20)}${fmt(SELLP[k])}</span><span class="own">보유 ${IT(k)}개</span><button class="btn ${IT(k)?'gold':'gray'} mk8b" ${IT(k)?'':'disabled'} onclick="sell8('${k}')">판매</button></div>`).join('')}</div><div class="mk8note">물고기는 경험치용이라 팔 수 없어요 · 촉매는 가방에서 팔아요</div>`}
 return h.slice(0,i0)+`<div class="glass mk8wrap ${MKTAB!=='shop'?'fit':''}">${body}</div>`};}
css8(`.mk8wrap{position:absolute;left:24px;right:24px;top:140px;bottom:14px;padding:14px 16px;display:flex;flex-direction:column;gap:12px;overflow:hidden}
.mk8wrap.fit{right:auto;bottom:auto;left:50%;transform:translateX(-50%);top:150px;padding:20px 26px}.mk8wrap.fit .mk8coin{margin:0;padding:0}.mk8wrap.fit .mk8grid.sell{width:820px;height:250px}
.mk8top{display:flex;gap:10px}.mk8box{flex:1;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:14px;background:#0a1236d0;box-shadow:inset 0 0 0 2px #ffffff1c;min-width:0}
.mk8box.ref{flex:1.1}.mk8ic{width:50px;height:50px;display:flex;align-items:center;justify-content:center;flex:none}.mk8t{display:flex;flex-direction:column;min-width:0;flex:1}.mk8t b{font-size:18px;white-space:nowrap}.mk8t span{font-size:14px;color:#cfd6ff;white-space:nowrap}
.btn.mk8b{min-width:84px;height:46px;font-size:19px;padding:0 12px;white-space:nowrap;flex:none}
.mk8grid{flex:1;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(2,1fr);gap:10px;min-height:0}.mk8grid.sell{grid-template-columns:repeat(3,1fr);grid-template-rows:1fr;flex:none;height:300px}
.mk8it{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;padding:10px 6px 10px;border-radius:16px;background:linear-gradient(#16205a,#0b1236);box-shadow:inset 0 0 0 2px #ffffff22;min-height:0}
.mk8it.rare{box-shadow:inset 0 0 0 2px #ffd43b,0 0 12px #ffd43b55}.mk8it.sold{opacity:.45}
.mk8ii{height:62px;display:flex;align-items:center;justify-content:center}.mk8it b{font-size:18px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:clip}
.mk8it .pr{display:flex;align-items:center;gap:4px;font-size:17px;color:#ffe066;white-space:nowrap}.mk8it .own{font-size:15px;color:#cfd6ff}.mk8it .mk8b{margin-top:auto;width:80%}
.mk8note{text-align:center;color:#aab3d6;font-size:15px}
.mk8coin{margin:auto;display:flex;gap:26px;align-items:center;padding:10px}.mk8cl{display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 26px;border-radius:20px;background:#0a1236d0;box-shadow:inset 0 0 0 2px #d4a84a88}.mk8cl b{font-size:24px}.mk8cl span{font-size:18px;color:#7df5d6}
.mk8cr{display:flex;flex-direction:column;gap:8px;width:470px}.mk8use{font-size:17px;color:#ffe28a;text-align:center}.mk8row{display:flex;justify-content:space-between;font-size:19px;padding:6px 14px;border-radius:12px;background:#0a1236d0}.mk8row b{color:#ffe066}
.mk8tier{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.mk8tier div{display:flex;flex-direction:column;align-items:center;padding:6px 2px;border-radius:10px;background:#0a1236d0;font-size:13px;color:#aab3d6;white-space:nowrap}.mk8tier div b{font-size:16px;color:#fff}.mk8tier div.on{box-shadow:inset 0 0 0 2px #ffd43b;color:#ffe066}
.mk8big{height:60px;font-size:24px}
`);

// ---------- 3. 낚시터 · 어망 ----------
css8(`.fstat{left:840px !important;width:420px !important}.fscene .fsea{display:none}.fstat .fauto{white-space:nowrap}.fstat .fauto .fbait{cursor:default}
.fh8{display:flex;gap:8px}.fh8 .fharv{flex:1}.fshop8{height:auto;padding:0 14px;font-size:19px;white-space:nowrap;display:flex;align-items:center;gap:4px}`);
{const _fh8=SCENES.fish.html;SCENES.fish.html=function(){let h=_fh8();h=h.replace('연구소 자동 그물','자동 그물').replace(/<span class="fbait([^"]*)" onclick="go\('market','shop'\)">🪱 미끼 <b id="fbaitn">([^<]*)<\/b><\/span>/,`<span class="fbait$1">${AI('bait',22)} <b id="fbaitn">$2</b></span>`).replace('<button class="btn gold fharv" onclick="fishHarvest()">그물 끌어올리기</button>','<div class="fh8"><button class="btn gold fharv" onclick="fishHarvest()">그물 끌어올리기</button><button class="btn green fshop8" onclick="go(\'market\',\'shop\')">'+AI('shop',26)+' 상점</button></div>');return h}}
{const _nq8=window.netQuick;window.netQuick=function(w){NQ.tab='net';NQ.sel=null;return _nq8(w)}}
{const _nd8=nqDraw;nqDraw=function(){_nd8();const m=document.querySelector('.nqm');if(!m)return;const p=m.querySelector('.nqp');if(!p)return;
 const actions=p.querySelector('.nqbtns');const x=p.querySelector('.nqx');
 if(actions&&x){x.className='btn gray net-dismiss';x.textContent='닫기';actions.append(x)}
 p.classList.toggle('w8',NQ.tab==='inv');if(NQ.tab==='inv'){const g=p.querySelector('.nqgrid');if(g){g.innerHTML=FG.map(x=>`<div class="nqt8 ${S.fishInv[x]>0?'':'no'}" style="--c:${FGC[x]}">${fishIco(x,50)}<b>${x}</b><i>×${S.fishInv[x]||0}</i><em>경험치 +${fmt(FEXP[x])}</em>${S.fishInv[x]>0?`<button class="btn gold" onclick="NQ.sel='${x}';NQ.tab='feed';nqDraw()">먹이기</button>`:'<button class="btn gray" disabled>없음</button>'}</div>`).join('');g.className='nqgrid8'}
  p.querySelectorAll('.nqinfo,.nqe').forEach(e=>e.remove());p.querySelectorAll('.nqbtns').forEach(e=>{if(!e.children.length)e.remove()})}
 p.querySelectorAll('.nqbtns').forEach(e=>{if(!e.children.length)e.remove()})}}
css8(`.nqp .x7{top:14px !important}.nqgrid8{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin:6px 0 4px}
.nqt8{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px 8px;border-radius:14px;background:#0a1236;box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--c) 70%,transparent)}
.nqt8.no{opacity:.45}.nqt8 b{font-size:17px;color:var(--c)}.nqt8 i{font-style:normal;font-size:18px;color:#ffe066}.nqt8 em{font-style:normal;font-size:12px;color:#cfd6ff;white-space:nowrap}
.nqt8 .btn{margin-top:4px;width:92%;height:40px;font-size:16px;padding:0;white-space:nowrap}.nqp.w8{width:1080px !important;max-width:none !important}.nqt8 em{font-size:13px}`);

// ---------- 4. 드래곤 카드 새로 (한 줄 4장 · 이름 가운데 · 성격은 이름 앞) ----------
const PTB8={단일:'#adb5bd',복합:'#4dabf7',삼중:'#b197fc',유일:'#ffd43b'};
const pchip8=(p,sz)=>{if(!p)return '';const t=persTier(p);return `<span class="ps8" style="--pc:${PTB8[t]};font-size:${sz||16}px">${p}${t!=='단일'?`<i>${t}</i>`:''}</span>`};
window.pchip8=pchip8;
function card8(d,on,o={}){const sp=byId[d.sid];const inP=S.party.includes(d.uid),trip=S.trip===d.uid;let p=0;try{p=Math.round(gInfo(d).fivePct)}catch(e){}
 const bd=[inP?'<i class="b8 p">파티</i>':'',trip?'<i class="b8 t">견학</i>':'',d.once?`<i class="b8 o">1회</i>`:'',d.p3?'<i class="b8 k">3성+</i>':'',d.lock?`<img class="lk8" src="img/ui7/i_lock.webp">`:''].join('');
 let pw=0;try{pw=power(stats(d))}catch(e){}
 return collectionCard(sp,d,on || `go('detail','${d.uid}')`,{badges:bd,power:pw,percent:p})}
window.card8=card8;
dcard=function(d,on){return card8(d,on)};
css8(`#game .scene .grid5{grid-template-columns:repeat(4,1fr) !important;column-gap:24px !important;row-gap:22px !important;padding:8px 28px 30px !important;justify-content:stretch}
#game .scene .grid5:has(.mleft7){row-gap:40px !important}
.dcard.c8{width:auto !important;height:318px !important;border-radius:20px;padding:0 !important;background:none !important;box-shadow:none !important;overflow:visible}
.c8 .c8bg{position:absolute;inset:0;border-radius:20px;background:radial-gradient(ellipse at 50% 46%,color-mix(in srgb,var(--sc) 38%,transparent),transparent 66%),linear-gradient(180deg,color-mix(in srgb,var(--sc) 30%,#151c45),#0c1230 78%);box-shadow:inset 0 0 0 3px var(--sc),inset 0 0 0 5px #0008,0 4px 10px #000a}
.c8 .c8top{position:absolute;left:10px;right:10px;top:9px;display:flex;align-items:center;gap:6px;z-index:3}
.c8 .c8at{flex:none;display:flex}.c8 .c8st{display:flex;align-items:center;gap:1px;padding:3px 10px 3px 8px;border-radius:12px;background:#0009;box-shadow:inset 0 0 0 1.5px var(--sc);white-space:nowrap}.c8 .c8st b{margin-left:5px;font-size:16px;color:#fff}
.c8 .c8gp{margin-left:auto;display:flex;align-items:baseline;gap:4px;padding:2px 9px;border-radius:12px;background:#0009;font-size:18px;font-weight:900;color:#dfe5ff;white-space:nowrap}.c8 .c8gp small{font-size:12px;color:#aab3d6}.c8 .c8gp.hi{color:#ffe066;box-shadow:inset 0 0 0 1.5px #ffd43b}
.c8 .c8bd{position:absolute;left:12px;top:46px;display:flex;gap:4px;z-index:3;align-items:center}.b8{font-style:normal;font-size:13px;font-weight:900;padding:1px 7px;border-radius:8px;color:#fff;background:#1971c2;box-shadow:0 1px 3px #000a}.b8.t{background:#2b8a3e}.b8.o{background:#e8590c}.b8.k{background:#ae3ec9}.lk8{width:24px;height:24px}
.c8 .c8art{position:absolute;left:8px;right:8px;top:40px;bottom:92px;display:flex;align-items:flex-end;justify-content:center;z-index:2;pointer-events:none}
.c8 .c8art img{max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 6px 6px #000b)}
.c8 .c8nm{position:absolute;left:10px;right:10px;bottom:50px;height:38px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;z-index:3}
.c8 .c8nm>b{font-size:23px;white-space:nowrap;text-align:center;-webkit-text-stroke:.6px #000;paint-order:stroke fill}
.c8 .c8l{justify-self:start;display:flex}.c8 .c8r{justify-self:end;font-size:15px;color:#cfd6ff;white-space:nowrap}.c8 .c8r b{font-size:21px;color:#fff;margin-left:1px}
.ps8{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:10px;background:#0b1233;color:#fff;font-weight:900;white-space:nowrap;box-shadow:inset 0 0 0 2px var(--pc);line-height:1.25}
.ps8 i{font-style:normal;font-size:.75em;padding:0 5px;border-radius:5px;background:var(--pc);color:#fff;-webkit-text-stroke:0;text-shadow:0 1px 2px #000}
.c8 .c8bt{position:absolute;left:10px;right:10px;bottom:9px;height:38px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;border-radius:12px;background:#0009;z-index:3}
.c8 .c8bt>span{display:flex;align-items:center;gap:4px;font-size:14px;color:#cfd6ff;white-space:nowrap}.c8 .c8bt .pw b{font-size:20px;color:#ffe066;margin-left:3px}

.c8.tilt{transform:none !important}
`);

// ---------- 5. 둥지 간편 보기: 얼굴 · 속성 · 능력치별 등급 ----------
{const _ls8=SCENES.list.html;SCENES.list.html=function(){let h=_ls8.apply(this,arguments);if(!LCOMP)return h;const i=h.indexOf('<div class="lc9">');if(i<0)return h;
 const ids=[...new Set([...h.slice(0,i).matchAll(/go\('detail','([^']+)'\)/g)].map(x=>x[1]))];let L=ids.map(byUid).filter(Boolean).map(d=>({d,I:gInfo(d)}));
 if(LCS==='pct')L.sort((a,b)=>b.I.fivePct-a.I.fivePct);else if(LCS==='lv')L.sort((a,b)=>b.d.lv-a.d.lv);
 const hd=(k,t)=>`<button class="lch ${LCS===k?'on':''}" onclick="LCS='${k}';go('list',undefined,true)">${t}${LCS===k?' ▼':''}</button>`;
 const rows=L.map(({d,I})=>{const sp=byId[d.sid];return `<button class="lr8" style="--sc:${SC[sp.t]}" onclick="go('detail','${d.uid}')"><span class="fc"><img src="${faceImg(sp.id)}"></span>
  <span class="nm"><span class="t1">${pchip8(d.pers,14)}<b>${esc(d.nick||sp.n)}</b></span><span class="t2">${collectionStars(sp.t,16,d.p3)}${leaderBadge(sp,false)}</span></span>
  <span class="at">${ai(sp.a,30)}<small>${sp.a}</small></span><span class="lv">Lv.<b>${d.lv}</b></span><span class="g">${gLetter(d.comp||'F',32)}</span><span class="g">${grw(d.g||'F',28)}</span>
  <span class="ss">${ST.map((s,k)=>`<span><small style="color:${STC[s]}">${s}</small>${gLetter(I.now[k],24)}</span>`).join('')}</span><span class="p ${I.fivePct>=100?'hi':''}">${Math.round(I.fivePct)}%</span></button>`}).join('');
 return h.slice(0,i)+`<div class="lc9 lc8"><div class="lh8"><span></span><span>드래곤</span><span>속성</span>${hd('lv','레벨')}<span>자질</span><span>성장</span><span>능력치별 지금 등급</span>${hd('pct','성장률')}</div><div class="lcb">${rows||'<div class="lce">조건에 맞는 드래곤이 없어요</div>'}</div></div>`}}
css8(`.lc9.lc8{top:212px !important;background:#0c1431 !important}.lc8 .lh8,.lr8{display:grid;grid-template-columns:72px minmax(240px,1fr) 64px 84px 64px 64px 372px 96px;align-items:center;gap:8px;padding:0 14px}
.lc8 .lh8{height:40px;font-size:15px;color:#aab3d6;text-align:center;border-bottom:1px solid #ffffff1a;white-space:nowrap}
.lr8{width:100%;height:74px;border:0;border-bottom:1px solid #ffffff12;background:none;color:#fff;font-family:inherit;cursor:pointer;text-align:center}
.lr8 .fc{width:62px;height:62px;border-radius:14px;overflow:hidden;background:radial-gradient(color-mix(in srgb,var(--sc) 45%,#1b2350),#0c1230);box-shadow:inset 0 0 0 2.5px var(--sc)}.lr8 .fc img{width:100%;height:100%;object-fit:cover}
.lr8 .nm{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0}.lr8 .t1{display:flex;align-items:center;gap:8px;white-space:nowrap}.lr8 .t1 b{font-size:21px}.lr8 .t2{display:flex;align-items:center;gap:1px}.lr8 .t2 em{font-style:normal;font-size:13px;color:#cfd6ff;margin-left:5px}
.lr8 .at{display:flex;flex-direction:column;align-items:center;gap:0}.lr8 .at small{font-size:12px;color:#cfd6ff}
.lr8 .lv{font-size:14px;color:#cfd6ff;white-space:nowrap}.lr8 .lv b{font-size:21px;color:#fff}.lr8 .g{display:flex;justify-content:center}
.lr8 .ss{display:grid;grid-template-columns:repeat(6,1fr);gap:2px}.lr8 .ss>span{display:flex;flex-direction:column;align-items:center;gap:1px}.lr8 .ss small{font-size:12px;white-space:nowrap}
.lr8 .p{font-size:22px;font-weight:900;color:#cfd6ff}.lr8 .p.hi{color:#ffe066}`);

// ---------- 6. 작은 드래곤 칸 (견학 · 계승 고르기) ----------
const GI8=g=>G.indexOf(g||'F');
window.sort8=(a,b)=>{const A=byId[a.sid],B=byId[b.sid];return STARS.indexOf(B.t)-STARS.indexOf(A.t)||GI8(b.comp)-GI8(a.comp)||b.lv-a.lv||(power(stats(b))-power(stats(a)))};
function tile8(d,on,cls,foot){const sp=byId[d.sid];return `<button class="tl8 ${cls||''}" style="--sc:${SC[sp.t]}" onclick="${on}"><span class="tf8"><img src="${faceImg(sp.id)}"><span class="ta8">${ai(sp.a,26)}</span><span class="tg8">${gLetter(d.comp||'F',30)}</span></span>
 <span class="tst8">${starRow(sp.t,12)}<em>${STL[sp.t]||''}</em></span><b class="tn8">${esc(d.nick||sp.n)}</b><span class="tp8">${d.pers?pchip8(d.pers,13):'<i class="np8">성격 없음</i>'}</span><span class="tlv8">${foot||`Lv.<b>${d.lv}</b>`}</span></button>`}
window.tile8=tile8;
css8(`.tg8w{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px;overflow-y:auto;padding:4px 2px 8px}
.tl8{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 6px 8px;border-radius:16px;border:0;font-family:inherit;color:#fff;cursor:pointer;background:linear-gradient(180deg,color-mix(in srgb,var(--sc) 34%,#141b44),#0c1230);box-shadow:inset 0 0 0 2.5px color-mix(in srgb,var(--sc) 80%,transparent)}
.tl8.on{box-shadow:inset 0 0 0 4px #ffd43b,0 0 16px #ffd43b99;background:linear-gradient(180deg,#5a4a10,#2a220a)}
.tf8{position:relative;width:96px;height:96px;border-radius:14px;overflow:hidden;background:radial-gradient(color-mix(in srgb,var(--sc) 50%,#1b2350),#0c1230)}.tf8 img{width:100%;height:100%;object-fit:cover}
.ta8{position:absolute;left:2px;top:2px;display:flex}.tg8{position:absolute;right:2px;bottom:2px;display:flex;filter:drop-shadow(0 1px 2px #000)}
.tst8{display:flex;align-items:center;gap:0;white-space:nowrap}.tst8 em{font-style:normal;font-size:12px;color:#dfe5ff;margin-left:4px}
.tn8{font-size:17px;white-space:nowrap;text-align:center}.tp8{display:flex;justify-content:center;min-height:22px}.np8{font-style:normal;font-size:12px;color:#8891b8}
.tlv8{font-size:14px;color:#cfd6ff;white-space:nowrap}.tlv8 b{font-size:18px;color:#fff}.tlv8 .pt8{margin-left:6px;padding:0 7px;border-radius:8px;background:#2b8a3e;color:#fff;font-weight:900}
.tl8.empty .tf8{display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900;color:#cfd6ff;background:#0c1230;box-shadow:inset 0 0 0 2px #ffffff33}
`);
window.tripPick7=function(){if(!TRIPOK7()){lockMsg('견학은 이지 1장 5스테이지를 깨면 열려요');return}closeModal7('tp7');const L=S.dragons.filter(d=>!S.party.includes(d.uid)&&d.lv<100).sort(sort8);const m=document.createElement('div');m.className='modal';m.id='tp7';
 const set=u=>`S.trip=${u?`'${u}'`:'null'};save();closeModal7('tp7');go('prep',LASTARG7,true)`;
 m.innerHTML=`<div class="glass pop tpw8"><button class="x7" onclick="closeModal7('tp7')">✕</button><div class="t7">견학 보낼 드래곤</div><div class="tg8w">${S.trip?`<button class="tl8 empty" style="--sc:#868e96" onclick="${set(null)}"><span class="tf8">비우기</span><b class="tn8">견학 안 함</b></button>`:''}${L.map(d=>tile8(d,set(d.uid),S.trip===d.uid?'on':'')).join('')}</div></div>`;$('#game').appendChild(m)};
css8(`.tpw8{width:1180px;max-height:620px;padding:20px 24px;display:flex;flex-direction:column;position:relative}.tpw8 .tg8w{flex:1;align-content:start}`);
{const _ko8=window.ksOpen;window.ksOpen=function(uid){_ko8(uid);const m=document.getElementById('ksm');if(!m)return;const d=byUid(uid);const g=m.querySelector('.ksgrid');if(!g)return;
 const pickD=S.dragons.filter(x=>x.uid!==d.uid&&byId[x.sid].t==='3성 희귀'&&!x.lock&&!(S.party||[]).includes(x.uid)&&!x.p3).sort(sort8);const pickE=S.eggs.filter(e=>byId[e.sid]&&byId[e.sid].t==='3성 희귀');
 g.className='tg8w ksgrid8';g.innerHTML=pickD.map(x=>tile8(x,`ksTog('d','${x.uid}')`,KSSEL.d.has(x.uid)?'on':'',`Lv.<b>${x.lv}</b><span class="pt8">+${ksVal(x)}점</span>`)).join('')+
  pickE.map(e=>{const s=byId[e.sid];return `<button class="tl8 ${KSSEL.e.has(e.eid)?'on':''}" style="--sc:${SC[s.t]}" onclick="ksTog('e','${e.eid}')"><span class="tf8" style="display:flex;align-items:center;justify-content:center">${eggSvg(s,'',.5)}<span class="ta8">${ai(s.a,26)}</span></span><span class="tst8">${starRow(s.t,12)}</span><b class="tn8">${esc(s.n)} 알</b><span class="tp8"></span><span class="tlv8">알<span class="pt8">+5점</span></span></button>`}).join('')||'<div class="ksnone">넘겨줄 3성 드래곤이나 알이 없어요</div>';
 const hp=m.querySelector('.kshelp');if(hp)hp.textContent='다른 3성 드래곤이나 3성 알을 넘겨서 게이지 100점을 채워요 · 알 5점 · 드래곤 10점 · Lv.20 이상 드래곤 20점'}}
css8(`.ks7 .ksgrid8{max-height:330px;margin:12px 0;grid-template-columns:repeat(7,minmax(0,1fr))}`);
const MOTIF8={"D280": "촉룡(燭龍)", "D281": "베누(불사조의 원형)", "D282": "프로메테우스(불을 훔친 티탄)", "D283": "무스펠하임(원초의 불의 땅)", "D284": "티아마트(원시의 바다)", "D285": "눈(Nun, 원초의 물)", "D286": "오케아노스(세상을 두른 강)", "D287": "요르문간드(세계뱀)", "D288": "이그드라실(세계수)", "D289": "가이아(대지의 어머니)", "D290": "마고할미(창조의 거인 할머니)", "D291": "건목(建木, 하늘 사다리 나무)", "D292": "곤붕(鯤鵬)", "D293": "엔릴(바람과 공기의 신)", "D294": "아이올로스(바람의 지배자)", "D295": "아이테르(높은 하늘의 맑은 대기)", "D296": "반고(盤古)", "D297": "이미르(원초의 거인)", "D298": "우레아(산의 원초신들)", "D299": "키(Ki, 땅의 여신)", "D300": "페룬(천둥의 신)", "D301": "뇌공(雷公)", "D302": "타라니스(천둥 바퀴의 신)", "D303": "브론테스(천둥을 벼린 키클롭스)", "D001": "첫 해와 여명", "D304": "라(태양신)", "D305": "헤메라(낮의 원초신)", "D002": "크툴루", "D306": "닉스(밤의 원초신)", "D307": "에레보스(원초의 어둠)", "D003": "수르트", "D308": "주작(남쪽의 붉은 새)", "D309": "아레스(전쟁의 신)", "D310": "이프리트(연기 없는 불의 진)", "D004": "요르문간드", "D005": "공공", "D311": "동해용왕 오광", "D312": "카리브디스(소용돌이 괴물)", "D006": "데메테르", "D313": "청룡(동쪽의 푸른 용)", "D314": "디오니소스(포도주와 축제의 신)", "D315": "그린 맨(잎사귀 얼굴)", "D007": "티폰", "D316": "혼돈(混沌, 얼굴 없는 흉수)", "D317": "슬레이프니르(여덟 다리 말)", "D318": "헤르메스(전령의 신)", "D008": "아틀라스", "D319": "백호(서쪽의 흰 범)", "D320": "헤라클레스(열두 과업의 영웅)", "D321": "도올(檮杌, 고집불통 흉수)", "D009": "제우스", "D322": "궁기(窮奇, 날개 달린 범)", "D323": "라이진(천둥 도깨비)", "D324": "마르둑(폭풍의 왕)", "D010": "대천사 미카엘", "D325": "아폴론(태양과 활의 신)", "D011": "하데스", "D012": "리치와 영혼함", "D013": "홍해아", "D326": "피닉스(불사조)", "D327": "키마이라(세 머리 괴물)", "D328": "살라만더(불의 정령)", "D329": "구미호(아홉 꼬리 여우)", "D330": "헤스티아(화로의 여신)", "D014": "현무", "D015": "포세이돈", "D331": "히드라(머리 아홉 물뱀)", "D332": "이무기(용이 되지 못한 뱀)", "D333": "세이렌(노래하는 바다 요정)", "D334": "켈피(물의 말)", "D016": "요정왕 오베론", "D335": "기린(麒麟, 어진 짐승)", "D336": "페르세포네(봄과 저승의 여왕)", "D337": "드라이어드(나무의 요정)", "D338": "맨드레이크(비명초)", "D339": "판(숲과 목동의 신)", "D017": "풍백", "D340": "페가수스(날개 달린 말)", "D341": "그리핀(독수리 머리 사자)", "D342": "텐구(산의 날개 요괴)", "D343": "하피(낚아채는 바람)", "D344": "실프(공기의 정령)", "D018": "메두사", "D345": "미노타우로스(미궁의 소머리 거인)", "D346": "스핑크스(수수께끼의 수호자)", "D347": "해태(해치)", "D348": "가고일(지붕의 돌 괴물)", "D349": "탈로스(청동 거인)", "D019": "토르", "D350": "라이주(번개 짐승)", "D351": "발키리(방패 처녀)", "D352": "아스트라페(번갯불의 정령)", "D353": "아르게스(빛번개의 키클롭스)", "D354": "스테로페스(번갯불의 키클롭스)", "D020": "헤임달", "D355": "아테나(지혜와 방패의 여신)", "D356": "헬리오스(태양 마차)", "D357": "삼족오(해 속의 세 발 까마귀)", "D021": "도철", "D022": "케르베로스", "D358": "아누비스(저승의 안내자)", "D359": "저승차사(저승의 사자)", "D023": "쇠를 먹는 불가사리", "D024": "주유", "D360": "여포(방천화극과 적토마)", "D361": "지크프리트(용을 벤 영웅)", "D362": "쿠훌린(얼스터의 영웅)", "D363": "황충(백발의 노장)", "D364": "베오울프(괴물 사냥꾼)", "D365": "웨일랜드(전설의 대장장이)", "D025": "노틸러스호", "D026": "유비", "D366": "우라시마 타로(용궁에 다녀온 어부)", "D367": "신드바드(일곱 번의 항해)", "D368": "오디세우스(지략가)", "D369": "손권(강동의 군주)", "D370": "감녕(비단 돛의 수적)", "D371": "연오랑세오녀(해와 달의 부부)", "D027": "잭과 콩나무", "D028": "관우", "D372": "로빈 후드(셔우드 숲의 의적)", "D373": "아탈란테(숲의 사냥꾼)", "D374": "녹색 기사", "D375": "엔키두(야생의 사나이)", "D376": "오르페우스(리라의 시인)", "D377": "박혁거세(알에서 태어난 왕)", "D029": "이카로스", "D030": "제갈량", "D378": "주몽(활 잘 쏘는 왕)", "D379": "조운(상산 조자룡)", "D380": "페르세우스(메두사를 벤 영웅)", "D381": "손오공(제천대성)", "D382": "마초(서량의 금마초)", "D383": "나타(풍화륜의 소년)", "D031": "헐크", "D032": "다보탑", "D033": "장비", "D384": "아서왕(바위에서 검을 뽑은 왕)", "D385": "테세우스(미궁의 영웅)", "D386": "길가메시(우루크의 왕)", "D387": "허저(호치)", "D388": "아킬레우스(트로이의 영웅)", "D034": "프랑켄슈타인의 피조물", "D035": "조조", "D389": "멀린(대마법사)", "D390": "이랑신 양전(세 번째 눈)", "D391": "사마의(인내의 책략가)", "D392": "태사자(쌍극의 신의)", "D393": "하멜른의 피리 부는 사나이", "D394": "프로스페로(폭풍의 마법사)", "D036": "행복한 왕자", "D037": "새벽 문을 여는 종", "D395": "바리공주(생명수의 공주)", "D396": "랜슬롯(호수의 기사)", "D397": "모모타로(복숭아 소년)", "D038": "피터 팬의 그림자", "D039": "밤의 문을 닫는 인장", "D398": "드라큘라 백작", "D399": "지킬 박사와 하이드", "D400": "모건 르 페이(아발론의 마녀)", "D040": "황동 주전자", "D041": "연꽃과 불가마", "D042": "화산 분화구", "D043": "폭죽 다발", "D401": "봉수대", "D402": "용광로", "D403": "성냥", "D404": "촛대와 촛농", "D405": "옛 다리미 인두", "D044": "우산과 빗방울", "D045": "초롱아귀와 진주", "D046": "산호와 부채조개", "D047": "갑문", "D406": "자격루(스스로 시간을 알리는 물시계)", "D407": "광장 분수", "D408": "빙하", "D409": "크리스털 샹들리에", "D410": "해파리 등불", "D048": "박하잎 방패", "D049": "난초와 발톱", "D050": "고사리 새순", "D411": "분재", "D412": "연잎", "D413": "정원 가위", "D414": "절 마당 석등", "D415": "대나무 발", "D416": "솔방울", "D051": "구름 목도리", "D052": "피리와 바람결", "D053": "단풍나무 날개씨", "D417": "방패연", "D418": "처마 끝 풍경", "D419": "열기구", "D420": "범선의 돛", "D421": "천 마리 종이학", "D422": "지붕 위 수탉 풍향계", "D054": "대장간 모루", "D055": "암모나이트 화석", "D056": "흑요석 창날", "D057": "맷돌", "D423": "고인돌", "D424": "첨성대", "D425": "돌하르방", "D426": "성곽", "D427": "금강석", "D058": "먹구름과 고글", "D059": "사슬 채찍과 번개", "D060": "전기 코일과 장갑", "D061": "진공관", "D428": "테슬라 코일", "D429": "전신기와 모스 부호", "D430": "축음기", "D431": "축전지", "D432": "네온사인", "D062": "해시계", "D063": "빛을 가르는 프리즘", "D064": "자개", "D433": "청동 거울", "D434": "스테인드글라스", "D435": "반딧불이 초롱", "D436": "만화경", "D065": "등잔과 먹물", "D066": "가면과 무대 의상", "D067": "암상자 사진기", "D437": "그림자 인형극", "D438": "자정의 뻐꾸기시계", "D439": "거미줄 레이스", "D440": "제웅(짚 인형)"};

// ---------- 7. 상세창 정리 ----------
const RLN8=d=>{const sp=byId[d.sid];return sp.role||''};
function story8(d){const sp=byId[d.sid];const mo=MOTIF8[sp.id]||(typeof MOTIF!=='undefined'&&MOTIF[sp.id])||'';
 return `<div class="st8"><div class="st8e"><div class="st8eg">${eggSvg(sp,'',1.0)}</div><div class="st8et"><h4>${esc(sp.n)}의 알</h4><p>${esc(sp.eg||'')}</p></div></div>
 ${mo?`<div class="st8m"><span>모티브</span><b>${esc(mo)}</b></div>`:''}<div class="st8s"><h4>이야기</h4><p>${esc(sp.ds||'')}</p></div>
 <div class="st8f">${d.parents?`혈통 · 첫 부모 ${esc(d.parents[0])} · 두 번째 부모 ${esc(d.parents[1])}`:'혈통 · 야생 / 선물'}</div></div>`}
window.story8=story8;
css8(`.st8{display:flex;flex-direction:column;gap:10px;padding:4px 6px}.st8e{display:flex;align-items:center;gap:18px;padding:10px 16px;border-radius:16px;background:#0a1236cc}
.st8eg{width:130px;height:130px;display:flex;align-items:center;justify-content:center;flex:none}.st8eg svg{max-width:130px;max-height:130px}
.st8et h4,.st8s h4{margin:0 0 4px;font-size:18px;color:#ffe28a}.st8et p,.st8s p{margin:0;font-size:18px;line-height:1.5;color:#fff}
.st8m{display:flex;align-items:center;gap:12px;padding:8px 16px;border-radius:14px;background:linear-gradient(90deg,#3a2a08cc,#0a1236cc);box-shadow:inset 0 0 0 2px #d4a84a88}
.st8m span{font-size:16px;color:#ffe28a;white-space:nowrap}.st8m b{font-size:21px;color:#fff}
.st8s{padding:8px 16px;border-radius:14px;background:#0a1236cc}.st8f{font-size:14px;color:#aab3d6;padding:0 16px}`);

post7('detail',uid=>{const d=byUid(uid);if(!d)return;const sp=byId[d.sid];const sc=document.querySelector('#game .scene');if(!sc)return;
 sc.style.setProperty('--sc',SC[sp.t]);const cb=sc.querySelector('#dcardbig');if(cb)cb.style.setProperty('--sc',SC[sp.t]);
 {const b0=sc.firstElementChild;if(b0&&!b0.className&&b0.children.length===0)b0.style.background=bg2('bg2a',BG2.nest,.5)}

 // 이름 줄: 속성 · 이름(가운데) · 레벨
 const nm=sc.querySelector('#dcardbig b.out');if(nm&&!sc.querySelector('.dn8')){const row=nm.parentNode;const crown=row.querySelector('.stb4');const role=[...row.querySelectorAll('span')].map(s=>s.textContent).find(t=>/형/.test(t))||'';
  const p3=row.querySelector('.p3t');row.innerHTML='';row.className='dn8w';row.removeAttribute('style');
  row.insertAdjacentHTML('beforeend',`<div class="dn8"><span class="dna8">${ai(sp.a,30)}<b style="color:${AC[sp.a]}">${sp.a}</b></span><b class="out dnn8">${esc(d.nick||sp.n)}</b><span class="dnl8">Lv.<b>${d.lv}</b></span></div><div class="dn8b">${p3?'<i class="p3 p3t">3성+</i>':''}<span class="rl8">${role}</span></div>`);
  if(crown)row.querySelector('.dn8b').appendChild(crown)}
 const identity=cb?.querySelector('.dn8w');
 if(identity){
  const footer=identity.parentNode; footer.classList.add('detail-identity');
  const bonus=footer.querySelector('.dpb');
  if(bonus && d.pers==='초연한')bonus.innerHTML='<span>모든 성장치 <b>+9%</b></span>';
  identity.insertAdjacentHTML('afterend',`<div class="detail-grades">${collectionGrades(d)}<button class="btn" onclick="openOwnedComparison('${uid}')">비교</button></div>`);
 }
 if(cb && sp.ld)cb.querySelector('.dimg4')?.insertAdjacentHTML('afterbegin',leaderBadge(sp));
 const panel=sc.querySelector('.hd4')?.closest('.glass');
 if(panel){
   panel.classList.add('detail-stats-panel');
   const header=panel.querySelector('.hd4');
   const info=gInfo(d);
   header.innerHTML=`<span><small>체력 성장</small>${gLetter(info.hpNow,36)}</span>
     <span><small>나머지 5종 성장</small>${gLetter(info.fiveNow,36)}</span>
     <span><small>전투력</small><b class="pw">${fmt(power(stats(d)))}</b></span>`;
   const tabs=panel.querySelector('.tab')?.parentElement;
   if(tabs)tabs.classList.add('detail-tabs');
   const tableHead=panel.querySelector('.sh4');
   if(tableHead)tableHead.innerHTML='<span>항목</span><span>능력치 <small>(S급 대비)</small></span><span class="w2">성장률 <small>(B급 100%)</small></span><span>성격 보너스</span><span>현재 등급</span>';
 }
 const dp=sc.querySelector('.dpers4');if(dp&&d.pers&&!dp.classList.contains('p8')){dp.classList.add('p8');dp.innerHTML=`<small>성격</small>${pchip8(d.pers,20)}<em>›</em>`}
 // 능력치 칸: 스크롤 없이
 sc.querySelectorAll('.sf4').forEach(e=>e.remove());
 if(DTAB==='stat'&&DVIEW7==='grow'){const g=sc.querySelector('.gt7');if(g&&!g.querySelector('.tot8')){const I=gInfo(d);const sb=1+(1.115-1)/2;const s5=a=>a.slice(1).reduce((x,y)=>x+y,0);const f=v=>v<10?v.toFixed(2):v.toFixed(1);
  const S_=ST.map((_,i)=>sp.g[i]*GM.S*sb);const nP=I.noP,ex=I.exp,m=I.m;
  g.querySelector('.gn7')&&g.querySelector('.gn7').remove();
  g.insertAdjacentHTML('beforeend',`<div class="gr7 tot8"><b>종합</b><span>${f(S_[0])} / ${f(s5(S_))}</span><span>${f(nP[0])} / ${f(s5(nP))}</span><span class="pb">${s5(ex)-s5(nP)>0.001||ex[0]-nP[0]>0.001?'+'+f(ex[0]-nP[0]+s5(ex)-s5(nP)):''}</span><span class="${s5(m)>=s5(ex)?'up':'dn'}">${f(m[0])} / ${f(s5(m))}</span><span>${gLetter(I.hpNow,30)}<em>/</em>${gLetter(I.fiveNow,30)}</span></div>`)}}
 // 등급표: 타고난 줄 빼고 내 자질 등급 칸에 배경
 if(DTAB==='grow'){const t=sc.querySelector('.gt4 table');if(t){t.querySelectorAll('tr.me:not(.now)').forEach(r=>r.remove());t.querySelectorAll('tr').forEach(r=>{const im=r.querySelector('td:first-child img');if(im&&im.alt===(d.comp||'F'))r.classList.add('my8')});
  const x=sc.querySelector('.gtx');if(x)x.innerHTML=`자질 등급별로 레벨마다 크는 양 · <b class="my8k">${d.comp||'F'}</b> 이 드래곤의 자질 · <b class="nw8k">▶</b> 지금 내 성장치`}}
 if(DTAB==='story'){const s=sc.querySelector('.glass .scroll');if(s)s.innerHTML=story8(d)}
});
css8(`.dbg8{position:absolute;inset:0;pointer-events:none}
#dcardbig>div{background:radial-gradient(ellipse at 50% 40%,color-mix(in srgb,var(--sc) 50%,transparent),transparent 68%),linear-gradient(180deg,color-mix(in srgb,var(--sc) 38%,#131a42),#0b1030 80%) !important;box-shadow:inset 0 0 0 3px var(--sc),0 6px 18px #000a !important}
#dcardbig .daura4{width:86% !important;height:auto !important;max-height:none !important;bottom:2% !important;top:auto !important;left:50% !important;transform:translate(-50%,42%) !important;opacity:.95;z-index:0 !important}
.dn8w{display:flex;flex-direction:column;gap:2px;width:100%}.dn8{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px}
.dna8{justify-self:start;display:flex;align-items:center;gap:4px;padding:2px 10px 2px 4px;border-radius:14px;background:#0009}.dna8 b{font-size:17px;white-space:nowrap}
.dnn8{font-size:32px !important;font-weight:900 !important;text-align:center;white-space:nowrap;-webkit-text-stroke:1px #000;paint-order:stroke fill}.dnl8{justify-self:end;font-size:17px;color:#cfd6ff;white-space:nowrap}.dnl8 b{font-size:26px;color:#fff}
.dn8b{display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;color:#cfd6ff;white-space:nowrap}.dn8b>span:first-child{display:flex;align-items:center}.dn8b em{font-style:normal;margin-left:5px;color:#fff}.dn8b .stb4{position:static !important}
.dpers4.p8{display:flex !important;align-items:center;gap:8px;background:#0b1233 !important;border-radius:14px;padding:4px 12px !important;box-shadow:inset 0 0 0 2px #ffffff2a}.dpers4.p8 small{font-size:14px;color:#aab3d6}.dpers4.p8 em{font-style:normal;color:#ffe28a;font-size:20px}
.sp4 .sr4{min-height:0 !important;height:38px !important;margin:0 0 4px !important}.sp4 .sh4{margin-bottom:2px !important}
.sp4 .glt{width:auto !important;min-width:32px;height:32px !important}.sp4 .sr4.tot .glt{width:auto !important;height:34px !important}
.gt7 .glt{width:auto !important;height:30px !important}.gt7 .gr7{height:34px !important;min-height:0 !important;margin:0 0 3px !important}.gt7 .gh7{margin-bottom:2px !important}.gr7.tot8{margin-top:6px;border-radius:12px;background:linear-gradient(90deg,#3a2a08cc,#0a1236cc);box-shadow:inset 0 0 0 2px #d4a84a88}.gr7.tot8>span:last-child{display:flex;align-items:center;justify-content:center;gap:3px}.gr7.tot8 em{font-style:normal;color:#aab3d6}
.gt4 table tr{height:23px}.gt4 td,.gt4 th{padding:0 6px !important;font-size:15px !important;line-height:1.2}.gt4 td .glt{width:auto !important;height:22px !important}
.gt4 tr.my8 td:first-child .glt{background:linear-gradient(90deg,#ffd43b,#f59f00);border-radius:7px;box-shadow:0 0 10px #ffd43b;padding:0 14px}.gt4 tr.my8{background:#ffd43b22}.gt4 tr.my8 td{color:#ffe066;font-weight:900}
.gtx .my8k{display:inline-block;padding:0 8px;border-radius:6px;background:linear-gradient(90deg,#ffd43b,#f59f00);color:#3a2400}.gtx .nw8k{color:#8ce99a}.gtx{font-size:14px !important;margin-bottom:4px}
#game .scene .glass>div:has(>button.tab){display:flex !important;align-items:center !important;gap:8px}
#game .scene .glass>div>button.tab.lg,#game .scene .glass>div>.vsw7{height:48px !important;margin:0 !important;display:inline-flex;align-items:center;justify-content:center;font-size:19px !important;padding:0 18px !important;white-space:nowrap}
#game .scene .glass>div>.vsw7{margin-left:auto !important}
`);

// ---------- 8. 드래곤 정보 창 (능력치 상세 보기 · 메인에서 드래곤 누르기) ----------
let DP8={uid:null,tab:'stat'};
function skills8(d){const k=DTAB;let h='';try{DTAB='skill';h=SCENES.detail.html(d.uid)}catch(e){}DTAB=k;const t=document.createElement('div');t.innerHTML=h;const s=t.querySelector('.glass .scroll');if(!s)return '';
 const box=[...s.children].length===1?s.firstElementChild:s;const items=[...box.children];const rank=e=>/파티장|리더/.test(e.textContent)?0:/패시브/.test(e.textContent)?1:2;items.sort((a,b)=>rank(a)-rank(b)).forEach(e=>box.appendChild(e));return s.innerHTML}
window.dragonPop8=function(uid,tab){const d=byUid(uid);if(!d)return;DP8={uid,tab:tab||DP8.tab||'stat'};closeModal7('dp8');const m=document.createElement('div');m.className='modal';m.id='dp8';$('#game').appendChild(m);dpDraw8()};
window.statBig=function(uid){dragonPop8(uid,'stat')};
function dpDraw8(){const m=document.getElementById('dp8');if(!m)return;const d=byUid(DP8.uid);if(!d){m.remove();return}const sp=byId[d.sid];const I=gInfo(d);let pw=0;try{pw=power(stats(d))}catch(e){}
 const pb=persBonus(d.pers);
 const bar=(p,c)=>{const w=Math.max(4,Math.min(100,(p-60)/(130-60)*100));const mk=(100-60)/(130-60)*100;return `<span class="db8"><i style="width:${w}%;background:${c}"></i><em style="left:${mk}%"></em></span>`};
 let body='';
 if(DP8.tab==='stat'){body=`<div class="dps8"><div class="dph8"><span>능력치</span><span>S급과 차이</span><span>성장률 <small>B급 = 100%</small></span><span>성격</span><span>자질 → 지금</span></div>${ST.map((s,i)=>{const up=GI8(I.now[i])>GI8(I.born[i]),dn=GI8(I.now[i])<GI8(I.born[i]);const df=Math.round(I.base[i]-I.sval[i]);
   return `<div class="dpr8"><b style="color:${STC[s]}">${s}</b><span class="v">${Math.round(I.base[i])}</span><span class="${df>=0?'up':'dn'}">${df>=0?'+':''}${df}</span>${bar(I.pct[i],STC[s])}<span class="pc ${I.pct[i]>=100?'hi':''}">${Math.round(I.pct[i])}%</span><span class="pb">${pb[s]?`+${pb[s]}%`:''}</span><span class="gg8">${gLetter(I.born[i],28)}<i>→</i>${gLetter(I.now[i],30)}${up?'<i class="u">▲</i>':dn?'<i class="d">▼</i>':'<i></i>'}</span></div>`}).join('')}</div>`}
 else if(DP8.tab==='skill')body=`<div class="dpk8">${skills8(d)}</div>`;
 else body=story8(d);
 m.innerHTML=`<div class="glass pop dp8" style="--sc:${SC[sp.t]}"><button class="x7" onclick="closeModal7('dp8')">✕</button>
 <div class="dpt8"><div class="dpf8"><img src="${faceImg(sp.id)}"><span class="a">${ai(sp.a,34)}</span></div>
  <div class="dpi8"><div class="l1">${leaderBadge(sp)}${collectionStars(sp.t,18,d.p3)}<span class="at" style="color:${AC[sp.a]}">${sp.a} 속성</span></div><div class="l2">${pchip8(d.pers,18)}<b>${esc(d.nick||sp.n)}</b><span>Lv.<b>${d.lv}</b></span></div>
  <div class="l3"><span>전투력 <b>${fmt(pw)}</b></span><span>자질 ${gLetter(d.comp||'F',34)}</span><span>성장 ${grw(d.g||'F',29)}</span><span>지금 종합 ${gLetter(I.hpNow,30)}<em>/</em>${gLetter(I.fiveNow,38)}</span><span>성장률 <b class="${I.fivePct>=100?'hi':''}">${Math.round(I.fivePct)}%</b></span></div></div></div>
 <div class="dptb8">${[['stat','능력치'],['skill','스킬'],['story','이야기']].map(([k,t])=>`<button class="tab lg ${DP8.tab===k?'on':''}" onclick="DP8.tab='${k}';dpDraw8()">${t}</button>`).join('')}<button class="btn gold dpgo8" onclick="closeModal7('dp8');go('detail','${d.uid}')">드래곤 화면으로</button></div>
 <div class="dpb8">${body}</div></div>`}
window.dpDraw8=dpDraw8;
css8(`.dp8{width:1080px;height:640px;padding:16px 26px 18px !important;display:flex;flex-direction:column;gap:10px;position:relative;box-shadow:inset 0 0 0 3px var(--sc),0 10px 40px #000c !important}
.dpt8{display:flex;align-items:center;justify-content:center;gap:22px}
.dpf8{position:relative;width:130px;height:130px;border-radius:22px;overflow:hidden;flex:none;background:radial-gradient(color-mix(in srgb,var(--sc) 55%,#1b2350),#0c1230);box-shadow:inset 0 0 0 4px var(--sc),0 4px 14px #000a}.dpf8 img{width:100%;height:100%;object-fit:cover}.dpf8 .a{position:absolute;left:4px;top:4px;display:flex}
.dpi8{display:flex;flex-direction:column;gap:6px;align-items:center}.dpi8 .l1{display:flex;align-items:center;gap:1px;white-space:nowrap}.dpi8 .l1 em{font-style:normal;font-size:18px;margin:0 10px 0 6px}.dpi8 .l1 .at{font-size:17px;font-weight:900;padding:1px 10px;border-radius:10px;background:#0009}
.dpi8 .l2{display:flex;align-items:center;gap:12px;white-space:nowrap}.dpi8 .l2>b{font-size:32px;-webkit-text-stroke:1px #000;paint-order:stroke fill}.dpi8 .l2>span{font-size:17px;color:#cfd6ff}.dpi8 .l2>span b{font-size:26px;color:#fff}
.dpi8 .l3{display:flex;align-items:center;gap:20px;white-space:nowrap;font-size:16px;color:#cfd6ff;padding:4px 16px;border-radius:14px;background:#0a1236cc}.dpi8 .l3>span{display:flex;align-items:center;gap:6px}.dpi8 .l3 b{font-size:22px;color:#ffe066}.dpi8 .l3 b.hi{text-shadow:0 0 8px #f59f00}.dpi8 .l3 em{font-style:normal;color:#aab3d6}
.dptb8{display:flex;align-items:center;gap:8px}.dptb8 .tab{height:46px;font-size:19px;padding:0 22px}.dpgo8{margin-left:auto;height:46px;font-size:18px;padding:0 18px;white-space:nowrap}
.dpb8{flex:1;min-height:0;overflow-y:auto}
.dps8{display:flex;flex-direction:column;gap:5px}.dph8,.dpr8{display:grid;grid-template-columns:70px 60px 54px 1fr 74px 64px 150px;align-items:center;gap:10px;padding:0 14px}
.dph8{font-size:14px;color:#aab3d6;text-align:center;white-space:nowrap}.dph8 span:nth-child(3){grid-column:3/6}.dph8 small{font-size:12px}
.dpr8{height:44px;border-radius:12px;background:#0a1236cc;text-align:center}.dpr8>b{font-size:20px}.dpr8 .v{font-size:22px;font-weight:900}.dpr8 .up{color:#8ce99a;font-size:15px}.dpr8 .dn{color:#ff8787;font-size:15px}
.db8{position:relative;height:14px;border-radius:7px;background:#ffffff18}.db8 i{position:absolute;left:0;top:0;bottom:0;border-radius:7px}.db8 em{position:absolute;top:-4px;bottom:-4px;width:2px;background:#fff}
.dpr8 .pc{font-size:20px;font-weight:900;color:#cfd6ff}.dpr8 .pc.hi{color:#ffe066}.dpr8 .pb{font-size:15px;color:#ffa94d}
.dpr8 .gg8{display:grid;grid-template-columns:auto 18px auto 16px;align-items:center;justify-items:center;gap:2px}.dpr8 .gg8 i{font-style:normal;color:#aab3d6}.dpr8 .gg8 i.u{color:#8ce99a}.dpr8 .gg8 i.d{color:#ff8787}
.dpk8>div>div,.dpk8>div{margin-bottom:8px}
`);
post7('main',()=>{document.querySelectorAll('#game .scene .pdr').forEach(b=>{const m=(b.getAttribute('onclick')||'').match(/go\('detail','([^']+)'/);if(m){b.setAttribute('onclick',`dragonPop8('${m[1]}','stat')`)}})});

// ---------- 9. 전투: 쿨타임을 턴으로 · 자동 스킬 끄고 직접 쓰기 ----------
const SKT8=s=>{const sec=parseFloat(s.cd)||0;if(s.slot==='필살기')return sec>=14?6:sec<=8?4:5;if(s.slot==='스킬 2')return 3;return 2};
const SKI8=s=>s.slot==='필살기'?3:s.slot==='스킬 2'?1:0;
const askill8=()=>S.askill!==false;
{const _act8=window.act;window.act=function(u){const nb=u.skills.filter(s=>s.slot!=='기본 공격');
 nb.forEach(s=>{if(s.cdT==null){s.cdT=Math.max(1,SKT8(s)-((u.cdr||0)>=.2&&SKT8(s)>=4?1:0));s.lt=SKI8(s)}else if(s.lt>0)s.lt--;s.left=s.lt>0?999:0});
 const man=u.side==='a'&&!askill8()&&!u.forced;if(man)nb.forEach(s=>s.left=999);
 const pre=nb.map(s=>s.left);const r=_act8(u);
 nb.forEach((s,i)=>{if(pre[i]<=0&&s.left>0)s.lt=s.cdT;s.left=s.lt>0?999:0});u.queued=null;return r}}
window.manualSkill=function(uid,j){const u=B.allies.find(x=>x.id===uid);if(!u||!u.alive)return;const s=u.skills.filter(s=>s.slot!=='기본 공격')[j];if(!s)return;if(s.lt>0){toast(`${s.lt}턴 뒤에 쓸 수 있어요`);return}
 if(u.forced===s){u.forced=null;u.queued=null}else{u.forced=s;u.queued=j}updSkillbar()};
window.updSkillbar=function(){if(!B||!B.allies)return;B.allies.forEach(u=>u.skills.filter(s=>s.slot!=='기본 공격').forEach((s,j)=>{const el=document.getElementById(u.id+'s'+j);if(!el)return;const o=el.querySelector('.cdo');const lt=s.lt==null?SKI8(s):s.lt;
 if(lt>0){o.style.display='flex';o.innerHTML=`<b style="font-size:20px">${lt}</b><small style="font-size:11px;margin-left:1px">턴</small>`;el.style.boxShadow='';el.classList.remove('q8')}else{o.style.display='none';el.style.boxShadow=u.queued===j?'0 0 0 3px #fff,0 0 16px #ffe14d':'0 0 12px #ffe14d';el.classList.toggle('q8',u.queued===j)}}))};
window.askTog8=function(){S.askill=!askill8();save();const b=document.getElementById('ask8');if(b){b.className='btn '+(askill8()?'green':'gray');b.textContent='자동 스킬 '+(askill8()?'ON':'OFF')}if(askill8()&&B&&B.allies)B.allies.forEach(u=>{u.forced=null;u.queued=null});updSkillbar()};
{const _bh8=SCENES.battle.html;SCENES.battle.html=function(){let h=_bh8();return h.replace(/(<button class="btn [a-z]+" style="padding:7px 12px" onclick="S\.auto=!S\.auto)/,`<button id="ask8" class="btn ${askill8()?'green':'gray'}" style="padding:7px 12px" onclick="askTog8()">자동 스킬 ${askill8()?'ON':'OFF'}</button>$1`)}}
css8(`#skillbar button.q8{outline:3px solid #fff;animation:q8p .8s infinite alternate}@keyframes q8p{to{filter:brightness(1.35)}}
#skillbar .cdo{flex-direction:row;align-items:baseline;justify-content:center;color:#fff;font-weight:900}`);
// 전투 이름표: 속성 · 별 · 이름 · 레벨만 깔끔하게
{const _uh8=unitHtml;unitHtml=function(u,p){let h=_uh8(u,p);const sp=u.sp,tc=u.side==='a'?'#4DA3FF':'#FF5A5A';
 return h.replace(/<div style="display:flex;align-items:center;gap:5px;margin-top:2px;background:#0b1230e8;[\s\S]*?<span class="stt"><\/span><\/div>/,`<div class="np8" style="--tc:${tc};--sc:${SC[sp.t]}">${ai(sp.a,22)}<span class="ns8" style="color:${SC[sp.t]}">${SN[sp.t]}</span><b>${esc(sp.n)}</b><em>Lv.${u.lv}</em><span class="stt"></span></div>`)}}
css8(`.np8{display:flex;align-items:center;gap:6px;margin-top:2px;padding:2px 10px 2px 4px;border-radius:12px;background:#0b1230e6;box-shadow:0 0 0 2px var(--tc);white-space:nowrap}
.np8 .ns8{font-size:14px;font-weight:900;-webkit-text-stroke:.5px #000;paint-order:stroke fill}.np8 b{font-size:16px;color:#fff !important;opacity:1}.np8 em{font-style:normal;font-size:14px;color:#ffe28a;font-weight:900}`);

// ---------- 10. 승리 창 ----------
{const _vc8=vcard7;vcard7=function(x){let h=_vc8(x);const d=x.d,sp=byId[d.sid];
 h=h.replace(/<div class="vn"><b>([^<]*)<\/b>/,`<div class="vn">${d.pers?pchip8(d.pers,15):''}<b>$1</b>`).replace(/<span class="vp">[^<]*<\/span>/,'').replace(/<span class="vp tr">견학<\/span>/,'');
 h=h.replace(/<div class="vb">/,`<div class="vb">${ai(sp.a,22)}`);
 h=h.replace(sc(sp.t),`${collectionStars(sp.t,16,d.p3)}`);
 h=h.replace(/<div class="vc7 ([^"]*)"/,`<div class="vc7 $1" onclick="dragonPop8('${d.uid}','stat')"`);
 if(x.trip)h=h.replace('<div class="vc7 ','<div class="vc7 tr8 ');return h}}
window.fitTxt8=(root,sel,min)=>{(root||document).querySelectorAll(sel).forEach(e=>{let f=parseFloat(getComputedStyle(e).fontSize);const box=e.parentElement;let n=0;while(n++<12&&f>min&&box.scrollWidth>box.clientWidth+1){f-=1;e.style.fontSize=f+'px'}})};
const IC8={home:'<svg viewBox="0 0 32 32" width="28" height="28"><path d="M4 15 16 5l12 10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 13v13h6v-7h4v7h6V13" fill="#fff"/></svg>',
 map:'<svg viewBox="0 0 32 32" width="28" height="28"><path d="M4 7l8-3 8 3 8-3v21l-8 3-8-3-8 3z" fill="#fff"/><path d="M12 4v21M20 7v21" stroke="#3b5bdb" stroke-width="2.5"/></svg>',
 re:'<svg viewBox="0 0 32 32" width="28" height="28"><path d="M25 16a9 9 0 1 1-3-6.7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M18 4h7v7z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>',
 next:'<svg viewBox="0 0 32 32" width="34" height="34"><path d="M7 5l13 11L7 27z" fill="#5a3a00"/><path d="M17 5l13 11-13 11z" fill="#5a3a00"/></svg>'};
{const _eb8=endBattle;endBattle=function(win){const bc=B&&B.c,bk=B&&B.k,auto=S.auto;const r=_eb8.apply(this,arguments);setTimeout(()=>{const m=document.getElementById('endm');if(!m||m.dataset.v8)return;m.dataset.v8=1;
 m.querySelectorAll('.rs7').forEach(c=>{if(/경험치/.test(c.textContent))c.remove()});fitTxt8(m,'.vc7 .vn b',14);
 const vb=m.querySelector('.vbt');if(vb){const nx=win&&bk<10;
  vb.className='vbt8';vb.innerHTML=`${nx?`<button class="btn gold vbn8" onclick="closeModal();startBattle(${bc},${bk+1},${auto})">${IC8.next}다음 스테이지</button>`:''}
  <div class="vbs8"><button class="btn vbr8" onclick="closeModal();startBattle(${bc},${bk},${auto})">${IC8.re}다시 도전</button><button class="btn vbm8" onclick="closeModal();MAPPANEL=true;MAPCH=${bc};go('map')">${IC8.map}스테이지 고르기</button><button class="btn gray vbh8" onclick="closeModal();go('main')">${IC8.home}홈</button></div>`;
  const panel=m.querySelector('.v7');
  panel.appendChild(vb);
  const next=vb.querySelector('.vbn8');
  if(next)vb.appendChild(next);
  const cards=panel.querySelector('.vcards');
  if(cards){
    const toggle=document.createElement('button');
    toggle.className='btn result-toggle';toggle.textContent='성장 내역';toggle.setAttribute('aria-expanded','false');
    toggle.onclick=()=>{const open=cards.classList.toggle('expanded');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'요약 보기':'성장 내역'};
    vb.prepend(toggle);
  }}},140);return r}}
css8(`.vc7 .vn{display:flex;align-items:center;gap:8px;white-space:nowrap;min-width:0}.vc7 .vn b{font-size:22px}.vc7 .vb{display:flex;align-items:center;gap:6px;white-space:nowrap}
.vc7.tr8{box-shadow:inset 0 0 0 3px #51cf66,0 0 14px #51cf6688,0 6px 14px #0008 !important}
.vc7 .vsum{white-space:nowrap}.vc7 .vsum .mid{font-size:15px !important;white-space:nowrap}.vc7 .vsum span{white-space:nowrap}
.vbt8{display:flex;flex-direction:column;gap:8px;justify-self:end;align-items:stretch;width:560px}
.vbt8 .btn{display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
.vbn8{height:66px;font-size:26px !important}.vbs8{display:grid;grid-template-columns:auto auto auto;gap:8px}.vbs8 .btn{height:52px;font-size:18px !important;padding:0 12px;min-width:0 !important}.vbs8 svg{width:24px;height:24px;flex:none}
.vcards[style*='--n:5'] .vc7 .vn b{font-size:18px}.vcards[style*='--n:5'] .vc7 .ps8{font-size:13px !important}.vc7 .vn{overflow:visible !important}.vc7 .vi{min-width:0}
.vbr8{background:linear-gradient(#4dabf7,#1c6ed6) !important;color:#fff}.vbm8{background:linear-gradient(#20c997,#0c8f6b) !important;color:#fff}
.v7.lose .vbt8{justify-self:center}`);
{const _dsb8=drawSkillbar;drawSkillbar=function(){_dsb8();const b=document.getElementById('skillbar');if(!b)return;b.querySelectorAll('div').forEach(e=>{if(e.children.length===0||[...e.children].every(c=>c.tagName==='BR'||c.tagName==='B'||c.tagName==='SPAN')){if(/기본 공격/.test(e.textContent)&&!e.querySelector('div')){e.style.width='auto';e.style.whiteSpace='nowrap';e.querySelectorAll('br').forEach(x=>x.replaceWith(' '))}}})}}

// ---------- 11. 도감 카드도 같은 모양 ----------
dexCardH=function(sp,r,t,owner){return collectionCard(sp,r,`dexCard('${sp.id}',${!!owner})`)}
dexCardU=function(sp,owner){return collectionCard(sp,null,`dexCard('${sp.id}',${!!owner})`)}
css8(`.c8.un .c8art img{filter:grayscale(1) brightness(.55) contrast(1.1) !important;opacity:.9}.c8.un .c8nm b{color:#aab3d6}`);
css8(`.c8 .mleft7{top:auto !important;bottom:-30px !important;z-index:6}#game .scene .grid5:has(.mleft7){row-gap:46px !important}`);
post7('mixpick',()=>{document.querySelectorAll('#game .c8').forEach(c=>{const left=[...c.children].find(x=>/남은 횟수|다 썼어요|횟수/.test(x.textContent)&&x.style&&x.style.position==='absolute');if(left){const m=left.textContent.match(/(\d+)\s*\/\s*(\d+)/);left.className='mleft7';left.removeAttribute('style');left.innerHTML=m?`<span>남은 횟수</span><b>${m[1]}<small>/${m[2]}</small></b>`:`<span>${left.textContent}</span>`}})});

// ---------- 12. 앱으로 설치 (컴퓨터 · 안드로이드) ----------
let INST8=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();INST8=e});
window.install8=function(){if(INST8){INST8.prompt();INST8.userChoice.finally(()=>{INST8=null})}else{const ios=/iPhone|iPad/.test(navigator.userAgent);lockMsg(ios?'사파리 아래쪽 공유 버튼 → "홈 화면에 추가"를 누르면 앱처럼 설치돼요':'브라우저 주소창 오른쪽의 설치 버튼(⊕)을 누르면 "믹스연구소" 앱으로 설치돼요')}};
window.addEventListener('load',()=>{const _o8=window.openSettings;if(!_o8)return;window.openSettings=function(){_o8.apply(this,arguments);const g=[...document.querySelectorAll('.modal .glass')].pop();if(!g||g.dataset.s8)return;g.dataset.s8=1;g.classList.add('set8');
 const kids=[...g.children];const gh=kids.find(k=>/깃허브로 옮기기/.test(k.textContent)&&k.tagName==='DIV');if(gh&&/github\.io/.test(location.hostname))gh.remove();else if(gh)gh.classList.add('gh8');
 const hd=kids.find(k=>k.tagName==='DIV'&&k.querySelector(':scope>b')&&k.querySelector(':scope>b').textContent.trim()==='설정'&&k.querySelector('button'));if(hd){const x=hd.querySelector('button');const fn=x.getAttribute('onclick')||'closeModal()';hd.remove();g.insertAdjacentHTML('afterbegin',`<button class="x7" onclick="${fn}">✕</button><div class="t7">설정</div>`)}
 const body=document.createElement('div');body.className='set8g';[...g.children].filter(k=>!k.classList.contains('x7')&&!k.classList.contains('t7')&&!k.classList.contains('gh8')).forEach(k=>body.appendChild(k));g.appendChild(body);
 body.insertAdjacentHTML('beforeend',`<button class="btn green inst8" onclick="install8()">믹스연구소 앱으로 설치하기</button>`)}});
css8(`.set8{width:820px !important;max-width:none !important;padding:48px 26px 22px !important;position:relative}.set8 .gh8{margin-bottom:10px}
.set8g{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:stretch}.set8g>.btn{height:56px;font-size:18px;white-space:nowrap;margin:0 !important;width:100%}
.set8g>div{grid-column:1/3;margin:0 !important}.set8g>div *{white-space:nowrap}.set8g>div .btn{height:48px}`);

// ---------- 13. 믹스 고침: 첫 부모 별이 더 높을 때(예 4성×3성) 주입 게이지가 멈추던 문제 ----------
window.gzRoll=function(info){if(!info||!info.row)return null;const stars=info.stars||MIXSTAR,nz=[];info.row.forEach((x,i)=>{if(x>0)nz.push(i)});if(!nz.length)return null;const n=nz.length-1;
 const sw=k=>{const a=String(k||'').split('|')[0].split('x');return a.length===2?a[1]+'x'+a[0]:''};const p=(GP[info.key]||GP[sw(info.key)]||[.7,.6,.5,.4,.3]).slice();
 const tot=nz.reduce((s,i)=>s+info.row[i],0);let r=rnd()*tot,j=0;for(;j<nz.length;j++){r-=info.row[nz[j]];if(r<=0)break}j=Math.min(j,n);
 const T=typeof GZT!=='undefined'?GZT:5;let k=j===0?Math.floor(rnd()*(5-n+1)):5-n+j;k=Math.max(0,Math.min(5,k));
 const flags=Array.from({length:T},(_,i)=>i<k);for(let i=T-1;i>0;i--){const q=Math.floor(rnd()*(i+1));[flags[i],flags[q]]=[flags[q],flags[i]]}
 const steps=[];let c=0;for(const f of flags){if(c>=5){steps.push(null);continue}steps.push({lv:c,ok:f});if(f)c++}
 return {p,k,steps,star:stars[nz[j]]}};
// 믹스 고르기: 속성은 별 등급 아래 줄로
post7('mixpick',()=>{const r=document.querySelector('#game .scene .mpf');if(!r||r.dataset.s8)return;r.dataset.s8=1;const sep=r.querySelector('.hfsep');if(!sep)return;const at=[];let n=sep.nextElementSibling;while(n){at.push(n);n=n.nextElementSibling}sep.remove();
 const r2=document.createElement('div');r2.className='hfrow mpf mpf2';r2.innerHTML=`<button class="hfc all7 ${MPF.a.size?'':'on'}" style="--c:#ffe28a" onclick="MPF.a.clear();go('mixpick')">전체</button>`;at.forEach(x=>r2.appendChild(x));r.after(r2);
 const g=document.querySelector('#game .scene .grid5');let c=g;while(c&&c.parentElement&&!c.classList.contains('scene')){if(getComputedStyle(c).position==='absolute'&&c!==g)break;c=c.parentElement}
 if(c&&c!==g&&!c.dataset.s8){c.dataset.s8=1;c.style.top=(parseFloat(getComputedStyle(c).top)+44)+'px'}});
css8(`.mpf2{top:58px !important}`);

// ---------- 14. 모래시계 일괄 창 새로 ----------
let HQ8=0;
window.hourAll=function(){const W=S.slots.map((x,i)=>({i,n:hgNeed(i)})).filter(o=>o.n>0).sort((a,b)=>a.n-b.n);if(!W.length){toast('기다리는 알이 없어요');return}const need=W.reduce((a,o)=>a+o.n,0);HQ8=Math.min(S.hour,need);closeModal7('hq8');const m=document.createElement('div');m.className='modal';m.id='hq8';$('#game').appendChild(m);hqDraw8()};
window.hqSet8=v=>{const W=S.slots.map((x,i)=>hgNeed(i)).reduce((a,b)=>a+b,0);HQ8=Math.max(0,Math.min(S.hour,W,Math.floor(+v||0)));hqDraw8(true)};
function hqDraw8(keep){const m=document.getElementById('hq8');if(!m)return;const W=S.slots.map((x,i)=>({i,n:hgNeed(i),x})).filter(o=>o.n>0).sort((a,b)=>a.n-b.n);const need=W.reduce((a,o)=>a+o.n,0),M=S.hour;
 let left=HQ8;const plan=W.map(o=>{const k=Math.min(o.n,left);left-=k;return {...o,k}});const done=plan.filter(o=>o.k>=o.n).length;
 const rows=plan.map(o=>{const eg=S.eggs.find(q=>q.eid===o.x.eid)||o.x.egg||{};const sp=byId[eg.sid];const rem=Math.max(0,o.x.start+o.x.dur*60000-Date.now()-o.k*HGM);return `<div class="hq8r ${o.k>=o.n?'ok':o.k?'part':''}" style="--sc:${sp?SC[sp.t]:'#888'}"><span class="eg">${sp?eggSvg(sp,'',.42):''}</span><b>${sp?esc(sp.n):'알'}</b><span class="tm">${o.k>=o.n?'바로 부화':tleft(rem)+' 남음'}</span><span class="nd">${AI('hour',20)} ${o.k}/${o.n}</span></div>`}).join('');
 const inp=m.querySelector('.bq8in');if(keep&&inp&&document.activeElement===inp){m.querySelector('.hq8s').innerHTML=sumH();m.querySelector('.hq8l').innerHTML=rows;return}
 function sumH(){return `<b>${HQ8}개</b> 쓰면 알 <b class="g">${done}개</b> 바로 부화 · 남는 모래시계 ${M-HQ8}개`}
 m.innerHTML=`<div class="glass pop hq8"><button class="x7" onclick="closeModal7('hq8')">✕</button><div class="t7">모래시계 일괄</div>
 <div class="hq8top"><span>${AI('hour',28)} 보유 <b>${fmt(M)}</b></span><span>모두 부화까지 <b>${need}개</b></span><span class="sm">개당 20분 · 빨리 끝나는 알부터 채워요</span></div>
 <div class="hq8l">${rows}</div>
 <div class="bq8q"><button class="btn gray" onclick="hqSet8(HQ8-10)">−10</button><button class="btn gray" onclick="hqSet8(HQ8-1)">−1</button><input class="bq8in" type="number" inputmode="numeric" value="${HQ8}" oninput="hqSet8(this.value)"><button class="btn gray" onclick="hqSet8(HQ8+1)">+1</button><button class="btn gray" onclick="hqSet8(HQ8+10)">+10</button><button class="btn blue8" onclick="hqSet8(99999)">최대</button></div>
 <div class="hq8s">${sumH()}</div><button class="btn ${HQ8?'gold':'gray'} bq8go" ${HQ8?'':'disabled'} onclick="hqGo8()">모래시계 ${HQ8}개 쓰기</button></div>`}
window.hqGo8=function(){let left=Math.min(HQ8,S.hour),used=0;const W=S.slots.map((x,i)=>({i,n:hgNeed(i)})).filter(o=>o.n>0).sort((a,b)=>a.n-b.n);for(const o of W){const k=Math.min(o.n,left);if(!k)break;left-=k;used+=k;S.hour-=k;S.slots[o.i].start-=k*HGM}closeModal7('hq8');save();go('hatch',undefined,true);toast(`모래시계 ${used}개를 썼어요`)};
css8(`.hq8{width:760px;padding:20px 26px !important;display:flex;flex-direction:column;align-items:center;gap:10px;position:relative}
.hq8top{display:flex;align-items:center;gap:18px;font-size:18px;white-space:nowrap}.hq8top>span{display:flex;align-items:center;gap:6px}.hq8top b{color:#ffe066;font-size:22px}.hq8top .sm{font-size:14px;color:#aab3d6}
.hq8l{width:100%;max-height:250px;overflow-y:auto;display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
.hq8r{display:grid;grid-template-columns:44px 1fr auto auto;align-items:center;gap:8px;height:50px;padding:0 12px;border-radius:12px;background:#0a1236cc;box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--sc) 60%,transparent);white-space:nowrap}
.hq8r .eg{display:flex;align-items:center;justify-content:center;height:46px}.hq8r .eg svg{max-height:44px;max-width:40px}.hq8r b{font-size:17px;overflow:hidden}.hq8r .tm{font-size:14px;color:#cfd6ff}.hq8r .nd{display:flex;align-items:center;gap:3px;font-size:15px;color:#ffe066}
.hq8r.ok{background:linear-gradient(90deg,#1d4d2acc,#0a1236cc)}.hq8r.ok .tm{color:#8ce99a;font-weight:900}.hq8r.part .tm{color:#ffd43b}
.hq8s{font-size:19px;white-space:nowrap}.hq8s b{color:#ffe066}.hq8s b.g{color:#8ce99a}`);

// ---------- 15. 골라 보기: 도감 · 부화소 보관함에도 ----------
const SEL8={dex:{t:new Set(),a:new Set()},hatch:{t:new Set(),a:new Set()}};
window.pick8=function(k){closeModal7('ls7');const m=document.createElement('div');m.className='modal';m.id='ls7';const T=new Set(SEL8[k].t),A=new Set(SEL8[k].a);
 const draw=()=>{m.innerHTML=`<div class="glass pop lsw7"><button class="x7" onclick="closeModal7('ls7')">✕</button><div class="t7">골라 보기</div><div class="lsh">별 등급 <small>여러 개 고를 수 있어요</small></div><div class="lsg">${STARS.map(s=>`<button class="${T.has(s)?'on':''}" style="--c:${SC[s]}" data-t="${s}">${s.replace(' ','<br>')}</button>`).join('')}</div>
 <div class="lsh">속성</div><div class="lsg a">${ATTRS.map(a=>`<button class="${A.has(a)?'on':''}" style="--c:${AC[a]}" data-a="${a}">${ai(a,30)}<span>${a}</span></button>`).join('')}</div>
 <div class="lsb"><button class="btn" data-clr="1">모두 해제</button><button class="btn gold" data-ok="1">확인</button></div></div>`;
  m.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const s=b.dataset.t;T.has(s)?T.delete(s):T.add(s);draw()});m.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const s=b.dataset.a;A.has(s)?A.delete(s):A.add(s);draw()});
  m.querySelector('[data-clr]').onclick=()=>{T.clear();A.clear();draw()};m.querySelector('[data-ok]').onclick=()=>{SEL8[k]={t:T,a:A};closeModal7('ls7');go(k,undefined,true)}};
 draw();$('#game').appendChild(m)};
const selOn8=k=>SEL8[k].t.size+SEL8[k].a.size;const selOk8=(k,sp)=>!sp||((!SEL8[k].t.size||SEL8[k].t.has(sp.t))&&(!SEL8[k].a.size||SEL8[k].a.has(sp.a)));
const selBtn8=k=>`<button class="btn sel8 ${selOn8(k)?'gold':''}" onclick="pick8('${k}')">골라 보기${selOn8(k)?` (${selOn8(k)})`:''}</button>`;
post7('dex',()=>{const sc=document.querySelector('#game .scene');if(!sc||sc.querySelector('.sel8'))return;const cb=[...sc.querySelectorAll('label,div,button')].find(e=>/등록한 것만/.test(e.textContent)&&e.children.length<4);
 sc.insertAdjacentHTML('beforeend',`<div style="position:absolute;right:210px;top:12px;z-index:40">${selBtn8('dex')}</div>`);
 if(selOn8('dex')){sc.querySelectorAll('.c8').forEach(c=>{const m=(c.getAttribute('onclick')||'').match(/dexCard\('([^']+)'/);if(m&&!selOk8('dex',byId[m[1]]))c.style.display='none'});sc.querySelectorAll('.grid5').forEach(g=>{if(![...g.children].some(c=>c.style.display!=='none')){g.style.display='none';const h=g.previousElementSibling;if(h)h.style.display='none'}})}});
post7('hatch',()=>{const sc=document.querySelector('#game .scene');if(!sc||sc.querySelector('.sel8'))return;const bx=[...sc.querySelectorAll('[onclick^="putEgg"]')];if(!bx.length&&!selOn8('hatch'))return;
 const host=bx[0]?bx[0].parentElement:null;const row=sc.querySelector('.hfrow,.bfrow');
 (row||host).insertAdjacentHTML(row?'beforeend':'beforebegin',selBtn8('hatch'));
 if(selOn8('hatch'))bx.forEach(b=>{const m=b.getAttribute('onclick').match(/putEgg\('([^']+)'/);const e=m&&S.eggs.find(q=>q.eid===m[1]);if(e&&!selOk8('hatch',byId[e.sid]))b.style.display='none'})});
css8(`.btn.sel8{height:40px;padding:0 14px;font-size:16px;white-space:nowrap;flex:none}`);
css8(`#game .glt{width:auto !important;height:var(--s) !important;min-width:calc(var(--s)*.9)}#game .glt img{height:100% !important;width:auto !important;max-width:none !important;object-fit:contain}
.sp4 .glt{--s:32px !important}.sp4 .sr4.tot .glt{--s:34px !important}.gt7 .glt{--s:30px !important}.gt4 td .glt{--s:22px !important}`);
post7('list',()=>{const sc=document.querySelector('#game .scene');if(!sc)return;if(LCOMP)sc.querySelectorAll('.grid5').forEach(g=>g.style.visibility='hidden');
 if(!sc.querySelector('.ls7b')){const b=[...sc.querySelectorAll('button')].find(x=>/카드 보기/.test(x.textContent));if(b){const on=LSEL7.t.size||LSEL7.a.size;b.insertAdjacentHTML('beforebegin',`<button class="btn ls7b ${on?'gold':''}" style="${b.getAttribute('style')||''}" onclick="lsPick7()">골라 보기${on?` (${LSEL7.t.size+LSEL7.a.size})`:''}</button>`)}}
 if(LCOMP&&(LSEL7.t.size||LSEL7.a.size))sc.querySelectorAll('.lr8').forEach(r=>{const m=(r.getAttribute('onclick')||'').match(/'([^']+)'/);const d=m&&byUid(m[1]);if(!d)return;const sp=byId[d.sid];if((LSEL7.t.size&&!LSEL7.t.has(sp.t))||(LSEL7.a.size&&!LSEL7.a.has(sp.a)))r.style.display='none'})});

// ---------- 16. 믹스 결과: 여러 개면 카드 한 장씩(그림자는 카드 안에서만) ----------
{const _mg8=mixGauge;mixGauge=function(eggs,info,multi){const r=_mg8.apply(this,arguments);const m=[...document.querySelectorAll('#game .modal.gzm')].pop();if(!m)return r;const w=m.querySelector('.gwrap');
 if(!w||!w.classList.contains('multi'))return r;const bt=m.querySelector('.gbtns');
 const fin=()=>{if(w.dataset.r8||!/부화소에 모두 넣기/.test(bt.textContent))return;w.dataset.r8=1;w.classList.add('res8');
  const t=w.querySelector('.gztitle');if(t)t.textContent=`${eggs.length}번 믹스 결과`;const sb=w.querySelector('.gzsub');if(sb)sb.textContent=`알 ${eggs.length}개가 생겼어요 · 드래곤은 부화할 때 공개돼요`;
  const tr=w.querySelector('.gztries');if(tr)tr.remove();
  const row=w.querySelector('.grow');const bx=[...row.querySelectorAll('.gbox')].map((b,j)=>({b,e:eggs[j]}));bx.sort((a,b)=>STARS.indexOf(byId[b.e.sid].t)-STARS.indexOf(byId[a.e.sid].t)).forEach(o=>{row.appendChild(o.b);const sp=byId[o.e.sid];o.b.style.setProperty('--c',SC[sp.t]);
   const rs=o.b.querySelector('.gres');if(rs)rs.innerHTML=`<b class="gzres" style="--c:${SC[sp.t]}">${collectionStars(sp.t,21,o.e.p3)}</b><span class="gat7">${ai(sp.a,24)}${sp.a}</span>${o.e.pers?'<span class="pq">성격 ?</span>':''}`});
 };
 new MutationObserver(fin).observe(bt,{childList:true,subtree:true});return r}}
css8(`.gwrap.multi .grow{display:flex;justify-content:center;gap:16px;flex-wrap:nowrap}
.gwrap.multi .gbox{position:relative;overflow:hidden;border-radius:18px;isolation:isolate}
.gwrap.multi .gbox .gsil7{height:118% !important;bottom:-8% !important;opacity:.45}
.gwrap.multi .gres{display:flex;flex-direction:column;align-items:center;gap:6px;white-space:nowrap}.gwrap.multi .gres>*{white-space:nowrap;margin:0 !important}
.gwrap.res8{position:relative;padding-top:48px !important}.gwrap.res8 .ggs,.gwrap.res8 .gzp{display:none !important}
.gwrap.res8 .gbox{width:200px;padding:14px 10px 14px !important;background:radial-gradient(ellipse at 50% 40%,color-mix(in srgb,var(--c) 40%,transparent),transparent 70%),linear-gradient(180deg,color-mix(in srgb,var(--c) 30%,#141b44),#0b1030) !important;box-shadow:inset 0 0 0 3px var(--c),0 4px 12px #000a !important}
.gwrap.res8 .gegg{height:170px;display:flex;align-items:flex-end;justify-content:center}
.gwrap.res8 .gzres{font-size:19px;padding:3px 14px;border-radius:12px;background:#0009;box-shadow:inset 0 0 0 2px var(--c)}
.gwrap.res8 .gat7{font-size:17px}.gwrap.res8 .pq{font-size:14px;color:#cfd6ff}
.gwrap.res8 .gztitle,.gwrap.res8 .gzsub{white-space:nowrap}.gwrap.res8 .gbtns{justify-content:center;margin-top:14px}
.gztitle,.gzsub{white-space:nowrap}.gwrap .gres{white-space:nowrap}`);
css8(`.mm7{width:860px !important}.mm7 .mg7 button b,.mm7 .mg7 button small{white-space:nowrap}
#game button{white-space:nowrap}#game .lsg button,#game .hfc{white-space:normal}
.gzpop{white-space:nowrap}`);
css8(`.shx7{display:flex !important;flex-direction:column;gap:6px}.shx7>div{display:flex !important;flex-direction:row !important;align-items:center;gap:14px;padding:8px 16px !important}.shx7 b,.shx7 span{white-space:nowrap}.shx7 b{min-width:150px;text-align:left}`);
css8(`.gl8{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;align-items:center}.gl8 .h{font-size:15px;color:#ffe28a;margin-right:4px;white-space:nowrap}.gl8 i{font-style:normal;font-size:15px;white-space:nowrap;padding:3px 10px;border-radius:10px;background:#0a1236;box-shadow:inset 0 0 0 1.5px #ffb02088}
.gn8{font-size:15px;color:#aab3d6;margin-top:8px;white-space:nowrap}.gleft b{font-size:17px}.gleft span{font-size:24px}`);
css8(`.dsi .dst{letter-spacing:-2px;font-size:11px !important;max-width:100%;overflow:visible;white-space:nowrap}`);
css8(`#game .mhunt{right:12px !important;width:260px !important}#game .mnet{right:12px !important;width:260px !important;height:auto !important;min-height:84px}#game .mbar{right:290px !important}
#game .mnet *{white-space:nowrap}#game .mnet{font-size:15px}`);
css8(`#game .mchat{width:206px !important}#game .mchat *{white-space:nowrap}`);
css8(`#game .ldl9{max-width:1500px !important;white-space:nowrap}#game .ldl9 .ld{font-size:15px !important;white-space:nowrap;overflow:visible !important;text-overflow:clip !important;max-width:none !important}#game .ldl9 .ln{font-size:18px !important}#game .ldl9 .lk{font-size:16px !important}`);
// 전투 진형: 이름표와 체력바가 서로 안 겹치게 간격 넓히기
[[290,170],[100,300],[480,300],[290,435]].forEach((p,i)=>{APOS[i][0]=p[0];APOS[i][1]=p[1]});[[990,170],[1170,300],[810,300],[990,435]].forEach((p,i)=>{EPOS[i][0]=p[0];EPOS[i][1]=p[1]});
css8(`.gleft{padding:12px 0 !important}.gleft b{font-size:19px !important}.gleft span{font-size:28px !important}`);
// 친구 목록: 접속 중 / 마지막 접속
window.lastSeen8=function(t){if(!t)return '<div class="ls8 off">접속 기록 없음</div>';const m=Math.floor((Date.now()-t)/60000);const on=m<5;const s=on?'지금 접속 중':m<60?`${m}분 전 접속`:m<1440?`${Math.floor(m/60)}시간 전 접속`:`${Math.floor(m/1440)}일 전 접속`;return `<div class="ls8 ${on?'on':'off'}"><i></i>${s}</div>`};
css8(`.ls8{display:flex;align-items:center;gap:6px;font-size:14px;white-space:nowrap;margin-top:2px}.ls8 i{width:10px;height:10px;border-radius:50%;background:#868e96;flex:none}.ls8.on{color:#8ce99a;font-weight:900}.ls8.on i{background:#51cf66;box-shadow:0 0 8px #51cf66}.ls8.off{color:#aab3d6}`);
css8(`.vc7{cursor:pointer}.vc7:active{transform:scale(.98)}.vc7 .vn{overflow:hidden !important}.vc7 .vn b{white-space:nowrap;overflow:visible;text-overflow:clip !important}
.vs8{display:inline-flex;align-items:center;padding:1px 10px;border-radius:10px;background:#0009;box-shadow:inset 0 0 0 2px var(--sc);color:var(--sc);font-weight:900;font-size:15px;white-space:nowrap;-webkit-text-stroke:.4px #000;paint-order:stroke fill}
#dp8{z-index:200}`);
// 별 칩: 별 4개 이상은 ★숫자로 줄여서 틀 밖으로 안 넘치게
(function(){const fix=root=>{(root.querySelectorAll?root:document).querySelectorAll('.sc>span:first-child').forEach(s=>{const t=s.textContent.trim();if(/^★{4,}$/.test(t)){s.textContent='★'+t.length;s.style.letterSpacing='0'}})};
 const ob=new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>{if(n.nodeType===1)fix(n)})});const st=()=>{const g=document.getElementById('game');if(g){ob.observe(g,{childList:true,subtree:true});fix(g)}else setTimeout(st,200)};st()})();
css8(`#game .pslot .pgr .glt{--s:22px !important}#game .pslot .pgr small{font-size:12px !important}#game .pslot .pgr{align-items:center}
#game .pk .glt,#game .pcard .glt{--s:22px !important}`);
css8(`#game .pick .pgr .glt{--s:22px !important}#game .pick .pgr small{font-size:12px !important}
#game .pslot .rst9{top:-10px !important;bottom:auto !important;right:-8px !important;left:auto !important;transform:none !important;z-index:6}`);
post7('prep',()=>{const b=[...document.querySelectorAll('#game .scene button')].find(x=>/일괄 해제/.test(x.textContent));if(b){b.style.fontSize='17px';b.style.padding='3px 12px';b.style.lineHeight='1.2'}});
css8(`#game .pc2 .pgr{height:32px !important;bottom:8px !important;gap:6px !important}#game .pc2 .pgr>div{height:32px !important;display:flex !important;flex-direction:row-reverse;align-items:center;gap:4px;padding:0 8px !important;border-radius:10px;box-sizing:border-box;overflow:visible}
#game .pc2 .pgr .glt{--s:22px !important}#game .pc2 .pgr .glt i{font-size:10px !important;top:-4px !important;right:-8px !important}#game .pc2 .pnm{bottom:42px !important}`);

post7('mix',()=>{if(MIXOK())document.querySelector('#game .scene')?.classList.add('mix-lab-scene')});
post7('dex',()=>document.querySelector('#game .scene')?.classList.add('collection-dex'));

post7('prep',()=>{
 const scene=document.querySelector('#game .scene');
 scene.querySelectorAll('.pc2[data-uid],.pick[data-lp]').forEach(card=>{
   const d=byUid(card.dataset.uid || card.dataset.lp);if(!d)return;
   const sp=byId[d.sid],head=card.querySelector('.pst');
   if(head)head.innerHTML=collectionStars(sp.t,13,d.p3);
   card.parentElement.querySelector('.pinfo .sc')?.remove();
   if(sp.ld)card.insertAdjacentHTML('beforeend',leaderBadge(sp,false));
 });
});
