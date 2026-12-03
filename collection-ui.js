// Shared roster, archive and friend profile presentation.
const collectionStarTypes = ['1','2','3','3+','4','4+','5','5+','6','6+','7'];

function rarityColor(t,inherited=false) {
  return SNUM(t)===3 && inherited ? '#70caff' : SC[t];
}
function rarityWord(t,inherited=false) {
  return SL(t)+(SNUM(t)===3 && inherited && !t.includes('+')?'+':'');
}
function compactRarity(t,inherited=false) {
  return SN[t]+(SNUM(t)===3&&inherited?'+':'')+' '+rarityWord(t,inherited);
}
function collectionStars(t, size = 19, inherited = false) {
  const n = SNUM(t);
  const plus = t.includes('+') || (n === 3 && inherited);
  const rank = String(n) + (plus ? '+' : '');
  const row = collectionStarTypes.indexOf(rank);
  const label = n + '성' + (plus ? '+' : '');
  return `<span class="dragon-rarity" style="--rarity:${rarityColor(t,inherited)};--star-size:${size}px"><span class="collection-stars" role="img" aria-label="${label}" title="${label}"
    style="font-size:${size}px;width:${n + 0.12}em;background-position:0 -${Math.max(0,row)*1.2}em"></span><b class="rarity-name">${rarityWord(t,inherited)}</b></span>`;
}

function leaderBadge(sp, interactive=true) {
  if (!sp.ld) return '';
  const label=esc('리더 스킬 · '+sp.ld[0]);
  const icon=skArt(sp.id,'l',32) || '<img width="32" height="32" src="img/ui7/i_crown.webp" alt="">';
  const content=icon+'<small>리더</small>';
  return interactive ? `<button type="button" class="leader-badge" aria-label="${label}" title="${label}" onclick="event.stopPropagation();skPopLd(byId['${sp.id}'])">${content}</button>` : `<span class="leader-badge" title="${label}">${content}</span>`;
}

function spotlightEggIndex(records){
  const center=(records.length-1)/2;
  let best=-1,rank=-1;
  records.forEach((record,index)=>{
    const sp=byId[record.sid];
    if(SNUM(sp.t)<5)return;
    const value=STARS.indexOf(sp.t);
    if(value>rank || (value===rank && Math.abs(index-center)<Math.abs(best-center))){
      best=index;rank=value;
    }
  });
  return best;
}
function shellPieces(art){
  return `<span class="shell-pieces" aria-hidden="true"><span>${art}</span><span>${art}</span></span>`;
}
function levelArt(level,end){
  const digits=String(Math.max(0,Math.floor(level)));
  const cells=[10,...Array.from(digits,Number)];
  if(end!=null)cells.push(-1,...Array.from(String(end),Number));
  const label='Lv.'+digits+(end==null?'':'~'+end);
  return `<span class="level-art" role="img" aria-label="${label}"><span class="level-readable">${label}</span>${cells.map(n=>n===-1?'<em aria-hidden="true">~</em>':`<i aria-hidden="true" style="background-position:${n%6*20}% ${n<6?0:100}%"></i>`).join('')}</span>`;
}
function lockArt(){
  return '<img class="game-lock" src="img/ui7/i_lock.webp" alt="잠금">';
}

function growthPair(d) {
  if (d.growthPair?.length === 2) return d.growthPair;
  if (!d.sid || !d.r || !d.uid) return [null,null];
  const info = gInfo(d);
  return [info.hpNow,info.fiveNow];
}

function collectionGrades(d,size=26) {
  const [hp,total]=growthPair(d);
  const letter=g=>g ? gLetter(g,size) : '—';
  const quality=`<span class="quality-label">자질 ${letter(d.comp)}</span>`;
  if(!hp && !total)return quality+(d.g?`<span class="growth-pair" title="기본 성장등급">기본 성장 ${letter(d.g)}</span>`:'<span class="growth-pair">성장 갱신 전</span>');
  return `${quality}<span class="growth-pair" title="체력 성장 / 나머지 5종 종합 성장" aria-label="성장 체력 ${hp||'미확인'}, 종합 ${total||'미확인'}">성장 ${letter(hp)}<i>/</i>${letter(total)}</span>`;
}

function comparePortrait(sp, face, muted=false) {
  return `<span class="compare-portrait"><img class="${muted?'un7':''}" src="${face}" alt="" loading="lazy"><i title="${esc(sp.a)} 속성">${ai(sp.a,25)}</i></span>`;
}
function collectionArt(sp, pers) {
  const portrait = traitPortrait(sp,pers,{lazy:true});
  return `<div class="c8art">${portrait || `<img class="collection-dragon" src="${imgT(sp.id)}" loading="lazy" decoding="async" alt="">`}</div>`;
}

function dexArtwork(sp,record) {
  const plus=record?.p3;
  return `<section class="dex-specimen ${record?'':'unregistered'}" aria-label="드래곤과 알">
    <header><div class="dex-species-name">${ai(sp.a,30)}<strong>${esc(sp.n)}</strong></div>
    <div class="dex-species-meta">${collectionStars(sp.t,19,plus)}<span>${record?'등록 완료':'미등록'}</span></div></header>
    <div class="dex-art-pair"><figure class="dex-adult"><span class="dex-adult-art">${traitPortrait(sp,record?.pers,{full:true}) || `<img src="${img(sp.id)}" alt="${esc(sp.n)}">`}</span><figcaption>드래곤</figcaption></figure>
    <figure class="dex-egg"><div class="dex-egg-art">${eggSvg(sp,'',1.5)}</div><figcaption>알</figcaption></figure></div>
  </section>`;
}

function collectionCard(sp, record, action, options = {}) {
  const known = !!record;
  const dexActions=options.archive?`<div class="archive-actions"><button onclick="event.stopPropagation();dexCard('${sp.id}',${!!options.friend})">상세보기</button><button onclick="event.stopPropagation();compareDexSpecies('${sp.id}')">비교하기</button></div>`:'';
  const displayRecord=record && !record.sid ? {...record,uid:null} : record;
  const pct = options.percent;
  return `<div class="dcard big fcard c7 c8 roster-card ${known ? '' : 'un'}" ${known ? '' : 'data-un="1"'} onclick="${action.replaceAll("&","&amp;").replaceAll('"',"&quot;")}" style="--sc:${known ? SC[sp.t] : '#697696'};--ac:${AC[sp.a]}">
    <div class="c8bg"></div>
    <div class="c8top"><span class="c8at">${ai(sp.a,25)}</span>${collectionStars(sp.t,19,record?.p3)}
    ${Number.isFinite(pct) ? `<span class="c8gp ${pct>=100?'hi':''}"><small>성장률</small>${pct}%</span>` : ''}</div>
    ${options.badges ? `<div class="c8bd">${options.badges}</div>` : ''}
    ${collectionArt(sp,record?.pers)}
    <div class="roster-identity"><b>${esc(record?.nick || sp.n)}</b>${known ? levelArt(record.lv||1) : ''}</div>
    <div class="roster-personality">${known && record.pers ? pchip8(record.pers,16) : ''}${known?leaderBadge(sp):''}</div>
    <div class="c8bt">${known ? collectionGrades(displayRecord) + `<span class="pw" title="전투력">⚔ <b>${fmt(options.power ?? record.pw ?? 0)}</b></span>` : ''}</div>${dexActions}
    </div>`;
}

function statAdvantage(value,other){
  if(!Number.isFinite(value)||!Number.isFinite(other)||value<other)return '';
  return value===other?'<small class="stat-tie">동일</small>':`<small class="stat-advantage">+${fmt(value-other)}</small>`;
}

function openOwnedComparison(initialUid,friend=null) {
  const roster = S.dragons.filter(d => !d.tmp && byId[d.sid]);
  if (roster.length < (friend ? 1 : 2)) { toast(friend?'비교할 내 드래곤이 필요해요':'비교하려면 드래곤이 두 마리 필요해요'); return; }
  const first = roster.find(d => d.uid === initialUid) || roster[0];
  const pair = [first,friend || roster.find(d => d.uid !== first.uid)];
  const modal = document.createElement('div');
  modal.className = 'modal collection-modal';
  modal.setAttribute('role','dialog');
  const heading=friend?'친구 드래곤과 비교':'내 드래곤 비교';
  modal.setAttribute('aria-label',heading);
  let mode='stats';
  modal.innerHTML = `<div class="collection-panel compare-panel"><header><h2>${heading}</h2><button class="btn comparison-mode" data-mode="quality">자질 · S급 차이</button><button class="btn comparison-mode" data-mode="stats">현재 능력치</button><button class="btn compare-swap">좌우 바꾸기</button><button class="x7" aria-label="닫기">✕</button></header>
    <div class="compare-pair"></div><div class="compare-values"></div></div>`;
  modal.querySelector('.x7').onclick = () => modal.remove();
  modal.onclick = e => { if (e.target === modal) modal.remove(); };
  const counts = new Map();
  const labels = new Map(roster.map(d => {
    const name = d.nick || byId[d.sid].n;
    const key = name + ' · Lv.' + d.lv;
    const number = (counts.get(key) || 0) + 1;
    counts.set(key,number);
    return [d.uid, key + (number > 1 ? ' (' + number + ')' : '')];
  }));
  function render() {
    modal.querySelector('.compare-pair').innerHTML = pair.map((d,i) => {
      const sp = byId[d.sid];
      const options = roster.map(other => `<option value="${esc(other.uid)}" ${other.uid===d.uid?'selected':''} ${other.uid===pair[1-i].uid?'disabled':''}>${esc(labels.get(other.uid))}</option>`).join('');
      return `<section style="--sc:${SC[sp.t]}">${comparePortrait(sp,faceImg(sp.id))}
        <div><label>${i ? '비교 드래곤' : '기준 드래곤'}${friend&&d===friend?`<strong class="friend-fixed">${esc(d.nick||sp.n)} · Lv.${d.lv||'—'}</strong>`:`<select data-side="${i}">${options}</select>`}</label>
        <div class="compare-meta">${leaderBadge(sp)}${collectionStars(sp.t,16,d.p3)} ${d.pers ? pchip8(d.pers,14) : ''}</div></div>
        <div class="compare-grades">${collectionGrades(d)}</div></section>`;
    }).join('');
    modal.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
    const signed=n=>n==null?'—':n===0?'0':(n>0?'+':'')+fmt(n);
    if(mode==='quality'){
      const summary=pair.map(d=>d===friend?d:friendPreviewDragon(d));
      const innate=r=>{
        if(!Number.isFinite(r))return '—';
        const gap=(r-PER_BAND[G.indexOf('S')][0])*100;
        return gLetter(statGrade(r),23)+` <small>${gap>=0?'+':''}${gap.toFixed(1)}%p</small>`;
      };
      modal.querySelector('.compare-values').innerHTML=`<table><caption>자질은 S급 하한과의 차이(%p), 능력치는 같은 종·레벨의 S급 대비 차이예요.</caption><thead><tr><th>능력치</th><th>기준 자질</th><th>능력치 차이</th><th>비교 자질</th><th>능력치 차이</th></tr></thead><tbody>${ST.map((s,i)=>`<tr><th style="color:${STC[s]}">${s}</th>${summary.map(x=>`<td>${innate(x.r?.[i])}</td><td>${signed(x.sDelta?.[i])}</td>`).join('')}</tr>`).join('')}</tbody></table>${friend&&!friend.sDelta?'<small>친구가 새 버전에서 프로필을 갱신하면 S급 차이가 표시돼요.</small>':''}`;
      return;
    }
    const values = pair.map(d => { if(d===friend) return [...(d.values||Array(6).fill(null)),d.pw];const st=stats(d);return [...st,power(st)].map(Math.round); });
    const names = [...ST,'전투력'];
    modal.querySelector('.compare-values').innerHTML = `<table><thead><tr><th>현재 능력치</th><th>${esc(pair[0].nick||byId[pair[0].sid].n)}</th><th>${esc(pair[1].nick||byId[pair[1].sid].n)}</th></tr></thead><tbody>${names.map((name,i) => {
      const [a,b] = values.map(v => v[i]); const cell=(v,w)=>`<td>${Number.isFinite(v)?fmt(v):'—'} ${statAdvantage(v,w)}</td>`;
      return `<tr><th style="color:${STC[name] || '#ffd875'}">${name}</th>${cell(a,b)}${cell(b,a)}</tr>`;
    }).join('')}</tbody></table>`;
  }
  modal.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;render()});
  modal.onchange = e => {
    const side = Number(e.target.dataset.side);
    const next = roster.find(d => d.uid === e.target.value);
    if (!next || ![0,1].includes(side) || pair[1-side].uid === next.uid) return;
    pair[side] = next; render(); modal.querySelector(`select[data-side="${side}"]`).focus();
  };
  modal.querySelector('.compare-swap').onclick = () => { pair.reverse(); render(); };
  render(); document.getElementById('game').append(modal);
}

function openAuraGuide() {
  const m = document.createElement('div');
  m.className = 'modal collection-modal aura-guide';
  m.innerHTML = `<div class="collection-panel"><header><h2>성격 오라 <small>${TRAIT_ART.size}종</small></h2><button class="x7" aria-label="닫기">✕</button></header><div class="aura-grid">${Array.from(TRAIT_ART,([name,art]) => {
    const bonus = Object.entries(persBonus(name));
    const text = bonus.length === 6 ? '모든 성장치 +'+bonus[0][1]+'%' : bonus.map(([s,n]) => s+' +'+n+'%').join(' · ');
    return `<article><img src="${art.image}" alt="${art.motif}" loading="lazy"><div>${pchip8(name,18)}<p>${art.motif}</p><span>${text}</span></div></article>`;
  }).join('')}</div></div>`;
  m.querySelector('.x7').onclick = () => m.remove();
  m.onclick = e => { if(e.target===m) m.remove(); };
  document.getElementById('game').append(m);
}

function friendPreviewDragon(d) {
  if(!d||!byId[d.sid])return null;
  const values=stats(d), info=gInfo(d);
  return {sid:d.sid,lv:d.lv||1,nick:d.nick||'',pers:d.pers||null,p3:!!d.p3,
    g:d.g||null,comp:d.comp||null,r:d.r||null,aw:d.aw||0,awb:d.awb||null,
    growthPair:[info.hpNow,info.fiveNow],sDelta:info.base.map((v,i)=>Math.round(v-info.sval[i])),
    values:values.map(Math.round),pw:Math.round(power(values))};
}

function localProfile() {
  return {id:MYID,lab:S.lab.lv,dex:S.dex,avatar:S.avatar,partner:friendPreviewDragon(mainPartner()),
    best:bestFour().map(friendPreviewDragon),party:S.party.map(byUid).filter(Boolean).map(friendPreviewDragon)};
}

function visibleFriendProfiles(profiles,names) {
  const name=p=>(names[p.id]?.name||'').trim().normalize('NFC');
  const empty=p=>(p.lab||1)===1&&!p.pw&&!p.best?.length&&!p.party?.length&&!p.partner&&!Object.keys(p.dex||{}).length;
  const active=profiles.some(p=>name(p)==='썬제로'&&!empty(p));
  return profiles.filter(p=>!(active&&name(p)==='썬제로'&&p.id!==MYID&&empty(p)));
}
function teamForProfile(p,mode) {
  const current=mode!=='best'&&Array.isArray(p.party);
  const list=(current?p.party:p.best)||[];
  const members=list.filter(d=>d&&byId[d.sid]);
  const sum=members.every(d=>Number.isFinite(d.pw))?members.reduce((n,d)=>n+d.pw,0):null;
  return {label:current?'현재 편성':'최강 편성',members,sum};
}
function sharedGrades(d){return collectionGrades(d,23)}
function sharedArt(d,index){
  const sp=byId[d.sid];
  return `<button class="shared-dragon" data-dragon="${index}" style="--sc:${SC[sp.t]}" aria-label="${esc(d.nick||sp.n)} 상세">
    <span class="shared-rank">${collectionStars(sp.t,15,d.p3)}<small>${ai(sp.a,19)} ${sp.a}</small></span>
    <span class="shared-portrait">${traitPortrait(sp,d.pers,{lazy:true}) || `<img src="${imgT(sp.id)}" alt="" loading="lazy">`}</span>
    <strong>${esc(d.nick||sp.n)}</strong><small>Lv.${d.lv??'—'}　·　전투력 ${Number.isFinite(d.pw)?fmt(d.pw):'—'}</small>
    <span class="shared-grades">${sharedGrades(d)}</span></button>`;
}
function profileRepresentativeLabel(p){
  if(p.partner&&byId[p.partner.sid])return '대표 · '+esc(p.partner.nick||byId[p.partner.sid].n);
  return Object.hasOwn(p,'partner')?'대표 미지정':'대표 정보 갱신 전';
}
function renderFriendRows(list,profiles,names) {
  const rows=visibleFriendProfiles(profiles,names).map(p=>p.id===MYID?{...p,...localProfile()}:p);
  const pageSize=8;
  let page=0;
  const rowMarkup=p=>{
    const team=teamForProfile(p),self=p.id===MYID,rep=p.partner;
    const avatar=rep&&byId[rep.sid]?faceImg(rep.sid):p.avatar&&byId[p.avatar]?faceImg(p.avatar):UI('prof');
    return `<article class="friend-row" data-friend="${esc(p.id)}">
      <button class="friend-identity" data-action="profile"><img src="${avatar}" alt=""><span><b>${esc(names[p.id]?.name||'연구원')}${self?' (나)':''}</b>
      <em>${profileRepresentativeLabel(p)}</em><small>연구소장 Lv.${p.lab||1} · 도감 ${Object.keys(p.dex||{}).length}</small>${lastSeen8(p.t)}</span></button>
      <section class="friend-lineup"><header><b>${team.label}</b><span>종합 전투력 <strong>${team.sum==null?'—':fmt(team.sum)}</strong></span></header>
      <div class="friend-party">${team.members.map(sharedArt).join('')||'<small>등록된 편성이 없어요</small>'}</div></section>
      <div class="friend-actions"><button class="btn" data-action="profile">프로필</button><button class="btn" data-action="dex">도감</button>
      ${self?'':'<button class="btn" data-action="battle">대전</button><button class="btn green" data-action="mix">협동 믹스</button><button class="btn" data-action="gift">선물</button>'}</div></article>`;
  };
  function drawPage(){
    const pages=Math.ceil(rows.length/pageSize);
    const nav=pages>1 ? `<nav aria-label="친구 목록 페이지" style="display:flex;align-items:center;justify-content:center;gap:12px"><button class="btn" data-page="-1" ${page===0?'disabled':''}>이전</button><span>${page+1} / ${pages}</span><button class="btn" data-page="1" ${page+1===pages?'disabled':''}>다음</button></nav>` : '';
    list.innerHTML=nav+(rows.slice(page*pageSize,(page+1)*pageSize).map(rowMarkup).join('')||'<div class="lce">등록된 친구가 없어요</div>');
    list.scrollTop=0;
  }
  drawPage();
  list.onclick=e=>{
    const turn=e.target.closest('[data-page]');
    if(turn){if(!turn.disabled){page+=Number(turn.dataset.page);drawPage()}return}
    const row=e.target.closest('[data-friend]');if(!row)return;
    const p=rows.find(p=>p.id===row.dataset.friend);if(!p)return;
    const card=e.target.closest('[data-dragon]');
    if(card){openSharedDragon(teamForProfile(p).members[Number(card.dataset.dragon)]);return}
    const action=e.target.closest('[data-action]')?.dataset.action||'profile';
    ({profile:showFriendProfile,dex:openFriendDex,battle:friendBattle,mix:coopStart,gift:friendEggList})[action](p.id);
  };
}
function openSharedDragon(d){
  const sp=d&&byId[d.sid];if(!sp)return;
  const modal=document.createElement('div');modal.className='modal social-detail';
  const exact=Array.isArray(d.values)&&d.values.length===6&&d.values.every(Number.isFinite);
  modal.innerHTML=`<section class="public-panel"><div class="shared-detail-art">${traitPortrait(sp,d.pers,{full:true}) || `<img src="${img(sp.id)}" alt="">`}</div><div class="shared-detail-data">
    <div>${collectionStars(sp.t,23,d.p3)}　${ai(sp.a,28)} ${sp.a}</div>
    <h2>${esc(d.nick||sp.n)} <small>Lv.${d.lv??'—'}</small></h2>${d.nick&&d.nick!==sp.n?`<p>${esc(sp.n)}</p>`:''}
    <div class="shared-grades">${sharedGrades(d)}</div><p>전투력 <b>${Number.isFinite(d.pw)?fmt(d.pw):'—'}</b>${d.pers?pchip8(d.pers,17):''}</p>
    ${exact?`<dl class="shared-stat-grid">${ST.map((s,i)=>`<div><dt style="color:${STC[s]}">${s}</dt><dd>${fmt(d.values[i])}</dd></div>`).join('')}</dl>`:'<p>세부 능력치는 친구의 다음 프로필 갱신 후 표시돼요.</p>'}
    </div><footer><button class="btn compare-friend">내 드래곤과 비교</button><button class="btn gray">닫기</button></footer></section>`;
  modal.onclick=e=>{if(e.target.closest('.compare-friend'))openOwnedComparison(null,d);else if(e.target===modal||e.target.closest('footer .gray'))modal.remove()};
  document.getElementById('game').append(modal);
}
function showFriendProfile(id) {
  const self=id===MYID,p=self?localProfile():FRIENDS.find(f=>f.id===id);if(!p)return;
  const name=FRNAMES?.[id]?.name||(self?(typeof MYNAME!=='undefined'&&MYNAME)||'나의 연구소':'연구원');
  const modal=document.createElement('div');modal.className='modal social-profile';let mode=Array.isArray(p.party)?'party':'best';
  const draw=()=>{
    const team=teamForProfile(p,mode),rep=p.partner&&byId[p.partner.sid]?p.partner:null;
    modal.innerHTML=`<section class="public-panel"><header><div class="profile-title">${self?`<button class="profile-avatar" data-act="avatar" aria-label="연구소장 아이콘 바꾸기"><img src="${avatarSrc7()||UI('prof')}" alt=""></button>`:''}
      <div><h2>${esc(name)}</h2><p>연구소장 Lv.${p.lab||1} · 도감 ${Object.keys(p.dex||{}).length}종${self?' · 보유 '+S.dragons.length+'마리 · 총 부화 '+(S.cnt.hatch||0)+'회':''}</p></div></div>
      ${self?`<div class="profile-xp" title="연구소 경험치"><span>연구소 경험치</span><progress value="${S.lab.exp}" max="${labNeed()}"></progress></div>`:''}</header>
      <div class="profile-body"><section class="profile-team"><header><div class="profile-tabs">${Array.isArray(p.party)?`<button data-mode="party" aria-pressed="${mode==='party'}">현재 편성</button>`:''}<button data-mode="best" aria-pressed="${mode==='best'}">최강 편성</button></div><span>종합 전투력 <b>${team.sum==null?'—':fmt(team.sum)}</b></span></header>
      <div class="profile-grid">${team.members.map(sharedArt).join('')||'<p>편성한 드래곤이 없어요.</p>'}</div></section>
      <section class="profile-rep"><h3>대표 드래곤</h3>${rep?sharedArt(rep,'rep'):'<p>'+profileRepresentativeLabel(p)+'</p>'}</section></div>
      <footer>${self?'<button class="btn" data-act="change">대표 드래곤 바꾸기</button>':'<button class="btn" data-act="dex">도감 보기</button>'}<button class="btn gray" data-act="close">닫기</button></footer></section>`;
  };
  modal.onclick=e=>{
    const button=e.target.closest('button');
    if(e.target===modal||button?.dataset.act==='close'){modal.remove();return}
    if(!button)return;
    if(button.dataset.mode){mode=button.dataset.mode;draw();return}
    if(button.hasAttribute('data-dragon')){
      const i=button.dataset.dragon;
      const local=i==='rep'?mainPartner():mode==='best'?bestFour()[+i]:S.party.map(byUid).filter(Boolean)[+i];
      if(self&&local)dragonPop8(local.uid,'stat');else openSharedDragon(i==='rep'?p.partner:teamForProfile(p,mode).members[+i]);return;
    }
    if(button.dataset.act==='avatar'){avPick7();return}
    modal.remove();if(self){go('list');toast('드래곤 상세의 더보기에서 대표로 지정해요')}else openFriendDex(id);
  };
  draw();document.getElementById('game').append(modal);
}

// The existing dialog buttons keep their original close handlers and focus behavior.
function alignDialogDismissals(node) {
  if (node.nodeType !== 1 || !node.closest('.modal')) return;
  const buttons = node.matches('button') ? [node] : node.querySelectorAll('button');
  for (const button of buttons) {
    const label = button.textContent.trim();
    if (!(label==='닫기' || label==='✕' || button.matches('button.xbtn,button.x7'))) continue;
    button.setAttribute('aria-label','닫기');
    const panel = button.closest('.collection-panel');
    if (panel && button.closest('header')) {
      const footer = panel.querySelector('footer') || panel.appendChild(document.createElement('footer'));
      button.className='btn gray';
      button.textContent='닫기';
      footer.append(button);
    } else if (getComputedStyle(button).position === 'absolute') {
      button.classList.add('dismiss-at-right');
    } else if (!button.closest('.collection-panel')) {
      button.classList.add('dismiss-last');
    }
  }
}
new MutationObserver(records => {
  for (const record of records) for(const node of record.addedNodes) alignDialogDismissals(node);
}).observe(document.getElementById('game'),{childList:true,subtree:true});

// A read-only dialog can be dismissed from its content as well as its close button.
document.getElementById('game').addEventListener('click',e=>{
  const modal=e.target.closest('.modal');
  if(!modal||!modal.isConnected||modal===e.target||window.getSelection()?.toString())return;
  const interactive='button,a[href],input,select,textarea,label,[role=button],[onclick]';
  const target=e.target.closest(interactive);
  if(target&&target!==modal&&modal.contains(target))return;
  const controls=[...modal.querySelectorAll(interactive)].filter(el=>el.getClientRects().length);
  if(controls.length===1&&controls[0].matches('button')&&/^(닫기|✕|×|✖)$/.test(controls[0].textContent.trim()))controls[0].click();
});

function mixBatchLimit(info) {
  const parent=byUid(MIXP.a);
  if(!parent || !info || info.err)return 0;
  const batchCap=SNUM(byId[parent.sid].t)>=6?10:6; // 12-04: 6성 이상은 한 번에 10회까지
  const limits=[batchCap,mixLeft(parent),Math.floor(S.nest/info.nest)];
  if(info.reagCost)limits.push(Math.floor(IT('안정 시약')/info.reagCost));
  if(info.sn)limits.push(Math.floor(IT('속성석:'+MIXOPT.stone)/info.sn));
  if(!FREE7 && MIXOPT.scale && info.p7)limits.push(IT('태고의 비늘'));
  if(document.getElementById('gn')?.checked)limits.push(S.gnest);
  return Math.max(0,Math.min(...limits));
}

function mixResultFooter(eggs) {
  ensureHatchSlots();
  const parent=byUid(MIXP.a), change=!parent||mixLeft(parent)<=0;
  const available=mixBatchLimit(mixInfo()), repeat=Math.min(available,eggs.length);
  const single=eggs.length===1;
  const free=S.slots.filter(x=>!x).length;
  const label=change?'주부모 바꾸기':repeat===0?'믹스 재료 부족':repeat<eggs.length?'남은 '+repeat+'회 믹스':'같은 부모로 '+repeat+'회 더';
  return `${single?'<small class="mix-time">부화 시간 '+tleft(eggs[0].dur*60000)+' · 빈 둥지 '+free+'칸</small>':''}
    <button class="btn gold" onclick="repeatResultMix(this,${repeat})" ${!repeat&&!change?'disabled':''}>${label}</button>
    ${single?'<button class="btn lab-incubate">'+(free?'부화 시작':'부화소 보기')+'</button>':''}
    <button class="btn gray mix-result-close" onclick="closeModal();go('mix')">닫기</button>`;
}

function repeatResultMix(button,count) {
  const parent=byUid(MIXP.a);
  if(!parent||mixLeft(parent)<=0){closeModal();MIXP.pickFor='a';go('mixpick');return}
  if(!count || count>mixBatchLimit(mixInfo())){toast('남은 횟수와 재료를 확인해 주세요');return}
  button.disabled=true;closeModal();
  if(count===1)doMix();else mixMany(count);
}
