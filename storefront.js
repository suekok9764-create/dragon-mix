const storeSections=[
 ['shop','상품 진열대','shop'],['gacha','뽑기 상자','gacha'],['supply','상시 물품','bag'],['sell','재료 판매','sell'],['bank','은행','bank']
];

function drawPrice(n){
 const count=Math.min(n,Object.values(S.gacha.left).reduce((a,b)=>a+b,0));
 const need=Math.max(0,count-S.coin);
 const over=S.daily.coin+need>100;
 let gold=0;
 if(!over)for(let i=1;i<=need;i++)gold+=coinPrice(S.daily.coin+i);
 const reason=S.gacha.lock?'상자 잠김':!count?'남은 카드 없음':over?'오늘 구매 가능 '+Math.max(0,100-S.daily.coin)+'개':S.gold<gold?'골드 '+fmt(gold-S.gold)+' 부족':'';
 return {count,need,gold,reason};
}

function marketPull(n){
 if(![1,10].includes(n))return;
 gachaSync();const q=drawPrice(n);
 if(q.reason){lockMsg(q.reason);return}
 if(!q.need){gachaPull(n);return}
 if(document.querySelector('.draw-check'))return;
 const m=document.createElement('div');m.className='modal draw-check';
 m.innerHTML=`<section class="store-check"><h2>${q.count}회 뽑기</h2>
 <div><span>보유 코인 사용</span><b>${q.count-q.need}개</b></div>
 <div><span>부족한 코인 ${q.need}개 구매</span><b>${fmt(q.gold)} 골드</b></div>
 <div><span>뽑기 후 예상 골드</span><b>${fmt(S.gold-q.gold)}</b></div>
 <p>도중에 상자가 잠기면 실제로 사용한 코인만 결제해요.</p>
 <footer><button class="store-primary">구매하고 뽑기</button><button class="store-secondary">닫기</button></footer></section>`;
 m.querySelector('.store-primary').onclick=()=>{m.remove();gachaPull(n,q)};
 m.querySelector('.store-secondary').onclick=()=>m.remove();
 document.getElementById('game').append(m);
}

function storeDrawButton(n){
 const q=drawPrice(n);
 const price=q.reason || [q.count-q.need?'코인 '+(q.count-q.need):'',q.gold?fmt(q.gold)+' 골드':''].filter(Boolean).join(' + ');
 return `<button class="store-pull ${n===10?'ten':''}" ${q.reason?'disabled':''} onclick="marketPull(${n})"><b>${q.count||n}회 뽑기</b><small>${price}</small></button>`;
}

function storeHero(){
 const g=S.gacha;
 const left=Object.values(g.left).reduce((a,b)=>a+b,0);
 return `<section class="store-hero">
 <div class="store-hero-title"><span>남은 카드 ${left} / 300</span><h1>연구소 뽑기 상자</h1><p>${g.lock?'새 상자까지 '+tleft(g.lock-Date.now()):'전설 보상 '+g.left['전설']+'장 남음'}</p></div>
 <img class="store-mascot" src="img/ui4/dd_egg.webp" alt="">
 <div class="store-drawbar">${storeDrawButton(1)}${storeDrawButton(10)}</div></section>`;
}

function storeTile(icon,title,meta,price,action,options={}){
 return `<button class="store-tile ${options.rare?'rare':''}" ${options.sold?'disabled':''} onclick="${action}">
 <span class="store-art">${icon}</span><strong>${esc(title)}</strong>${meta?`<small>${meta}</small>`:''}
 <span class="store-price">${options.sold?'구매 완료':price}</span></button>`;
}
const storeGold=n=>AI('gold',22)+fmt(n);

function storeStock(){
 const left=7200000-((Date.now()+9*3600000)%7200000);
 const remaining=Math.max(0,20-S.daily.ref);
 return `<div class="store-subhead"><h2>진열 상품</h2><span>무료 갱신 ${tleft(left)}</span><button class="store-secondary" ${remaining?'':'disabled'} onclick="shopRef()">${remaining?'갱신 · '+fmt(REFP(S.daily.ref))+' 골드 ('+remaining+'회 남음)':'오늘 갱신 완료'}</button></div>
 <div class="store-shelves">${S.shop.slots.map((sl,i)=>{const it=SHOPP[sl.i];return storeTile(ICON8(it[0],80),it[0],'',storeGold(it[2]),'shopBuy8('+i+')',{sold:sl.b,rare:it[1]<=1})}).join('')}</div>`;
}

function storeDrawStock(){
 const g=S.gacha;
 const colors=['#c0cfdb','#8ccffd','#c3a5ff','#ffce65'];
 return `<div class="store-draw-info"><section><h2>상자 구성</h2><div class="store-tiers">${Object.entries(g.left).map(([k,v],i)=>`<span style="--tier:${colors[i]}">${k}<b>${v}장</b></span>`).join('')}</div>
 <h3>남은 전설 보상</h3><div class="store-legends">${[...new Set(g.leg)].map(n=>`<span>${n.includes('알')?ai('전체',18):''}${esc(n)} <b>×${g.leg.filter(x=>x===n).length}</b></span>`).join('')||'모두 획득했어요'}</div></section>
 <aside><h2>코인 조각</h2><strong>${fmt(g.frag)} <small>/ 500</small></strong><progress value="${Math.min(g.frag,500)}" max="500"></progress><button class="store-primary" ${g.frag<500?'disabled':''} onclick="fragTrade()">${ai('전체',20)} 신화알 교환</button>
 <small>전설을 모두 뽑으면 6시간 뒤 새 상자가 열려요.</small><button class="store-secondary" onclick="gachaReset()">상자 초기화</button></aside></div>`;
}

function storeSupply(){
 fishInit();const nx=NETUP.find(x=>x[0]>netCap());
 return `<div class="store-shelves supply">${storeTile(AI('bait',80),'미끼','보유 '+fmt(S.bait||0)+'개',storeGold(20),'baitBuy8()')}
 ${nx?storeTile(AI('net',80),'어망 확장',netCap()+'칸 → '+nx[0]+'칸',storeGold(nx[1]),'netUp8()'):storeTile(AI('net',80),'어망','최대 '+netCap()+'칸','','',{sold:true})}
 ${SHOPFIX.map((it,i)=>storeTile(ICON8(it[0],80),it[0],'오늘 남은 '+(it[1]-(S.daily.fix[i]||0))+'개',storeGold(it[2]),'fixBuy8('+i+')',{sold:(S.daily.fix[i]||0)>=it[1]})).join('')}</div>`;
}

function renderStore(tab){
 MKTAB=tab||MKTAB;
 if(MKTAB==='coin')MKTAB='gacha';
 initContent();shopSync();gachaSync();
 const section=storeSections.find(([k])=>k===MKTAB)||storeSections[0];
 const hero=MKTAB==='shop'||MKTAB==='gacha';
 let body;
 switch(MKTAB){
 case 'gacha':body=storeDrawStock();break;
 case 'supply':body=storeSupply();break;
 case 'bank':body=marketBankBody();break;
 case 'sell':body=`<div class="store-shelves supply">${Object.keys(SELLP).map(k=>`<button class="store-tile" onclick="sell8('${k}')" ${IT(k)?'':'disabled'}><span class="store-art">${itIco(k,80)}</span><strong>${k}</strong><small>보유 ${fmt(IT(k))}개</small><span class="store-price">판매 ${storeGold(SELLP[k])}</span></button>`).join('')}</div>`;break;
 default:body=storeStock();
 }
 return `<div class="storefront"><header class="store-top"><button class="store-return" aria-label="홈으로" onclick="go('main')">‹</button><h1>연구소 상점</h1><div class="store-balances"><span>${AI('gold',30)} ${fmt(S.gold)}</span><button onclick="coinBuy8()" aria-label="연구 코인 ${fmt(S.coin)}개 · 코인 구매">${AI('coin',30)} ${fmt(S.coin)} <i>＋</i></button></div></header>
 <nav class="store-nav">${storeSections.map(([k,t,ic])=>`<button class="${MKTAB===k?'active':''}" onclick="go('market','${k}',true)"><img src="${UI(ic)}" alt="">${t}</button>`).join('')}</nav>
 <main class="store-main ${MKTAB}">${hero?storeHero():`<div class="store-section-title"><h1>${section[1]}</h1></div>`}${body}</main></div>`;
}

SCENES.market = {
 html: renderStore,
 after(){
  clearInterval(window._mkt);
  window._mkt=setInterval(()=>{
   if(SCENE!=='market'){clearInterval(window._mkt);return}
   if(document.querySelector('.modal'))return;
   const refresh=(MKTAB==='shop'&&S.shop.blk!==H2()) || S.daily.day!==KST()
     || (S.gacha.lock && Date.now()>=S.gacha.lock);
   if(refresh){go('market',MKTAB,true);return}
   const hero=document.querySelector('.store-hero-title p');
   if(hero&&S.gacha.lock)hero.textContent='새 상자까지 '+tleft(S.gacha.lock-Date.now());
   if(MKTAB==='bank'){
    if(BANKC?.t!==Math.floor(Date.now()/TICK)){go('market','bank',true);return}
    const bankTime=document.querySelector('.store-bank-time');
    if(bankTime)bankTime.textContent=tleft(TICK-Date.now()%TICK);
   }
   const timer=document.querySelector('.store-subhead>span');
   if(timer)timer.textContent='무료 갱신 '+tleft(7200000-((Date.now()+9*3600000)%7200000));
  },30000);
 }
};
