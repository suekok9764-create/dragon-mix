// Shared roster, archive and friend profile presentation.
const collectionStarTypes = ['1','2','3','3+','4','4+','5','5+','6','6+','7'];

function collectionStars(t, size = 19, inherited = false) {
  const n = SNUM(t);
  const plus = t.includes('+') || (n === 3 && inherited);
  const rank = String(n) + (plus ? '+' : '');
  const row = collectionStarTypes.indexOf(rank);
  const label = n + '성' + (plus ? '+' : '');
  return `<span class="collection-stars" role="img" aria-label="${label}" title="${label}"
    style="font-size:${size}px;width:${n + 0.12}em;background-position:0 -${Math.max(0,row)*1.2}em"></span>`;
}

function leaderBadge(sp, interactive=true) {
  if (!sp.ld) return '';
  const label=esc('리더 스킬 · '+sp.ld[0]);
  const icon=skArt(sp.id,'l',32) || '<img width="32" height="32" src="img/ui7/i_crown.webp" alt="">';
  const content=icon+'<small>리더</small>';
  return interactive ? `<button type="button" class="leader-badge" aria-label="${label}" title="${label}" onclick="event.stopPropagation();skPopLd(byId['${sp.id}'])">${content}</button>` : `<span class="leader-badge" title="${label}">${content}</span>`;
}

function collectionGrades(d) {
  return `<span>자질 ${gLetter(d.comp || d.g || 'F',36)}</span><span>성장 ${grw(d.g || 'F',31)}</span>`;
}

function collectionArt(sp, pers) {
  const aura = pers && auraD(pers);
  return `<div class="c8art">${aura ? `<img class="collection-aura" src="${aura}" loading="lazy" alt="">` : ''}
    <img class="collection-dragon" src="${imgT(sp.id)}" loading="lazy" decoding="async" alt=""></div>`;
}

function collectionCard(sp, record, action, options = {}) {
  const known = !!record;
  const pct = options.percent;
  return `<div class="dcard big fcard c7 c8 roster-card ${known ? '' : 'un'}" ${known ? '' : 'data-un="1"'} onclick="${action.replaceAll("&","&amp;").replaceAll('"',"&quot;")}" style="--sc:${known ? SC[sp.t] : '#697696'};--ac:${AC[sp.a]}">
    <div class="c8bg"></div>
    <div class="c8top"><span class="c8at">${ai(sp.a,25)}</span>${collectionStars(sp.t,19,record?.p3)}
    ${Number.isFinite(pct) ? `<span class="c8gp ${pct>=100?'hi':''}"><small>성장률</small>${pct}%</span>` : ''}</div>
    ${options.badges ? `<div class="c8bd">${options.badges}</div>` : ''}
    ${known?leaderBadge(sp):''}
    ${collectionArt(sp,record?.pers)}
    <div class="roster-identity"><b>${esc(record?.nick || sp.n)}</b>${known ? `<span>Lv. <strong>${record.lv || 1}</strong></span>` : ''}</div>
    <div class="roster-personality">${known && record.pers ? pchip8(record.pers,16) : ''}</div>
    <div class="c8bt">${known ? collectionGrades(record) + `<span class="pw" title="전투력">⚔ <b>${fmt(options.power ?? record.pw ?? 0)}</b></span>` : '<span class="unregistered">미등록</span>'}</div>
    </div>`;
}

function openOwnedComparison(initialUid) {
  const roster = S.dragons.filter(d => !d.tmp && byId[d.sid]);
  if (roster.length < 2) { toast('비교하려면 드래곤이 두 마리 필요해요'); return; }
  const first = roster.find(d => d.uid === initialUid) || roster[0];
  const pair = [first,roster.find(d => d.uid !== first.uid)];
  const modal = document.createElement('div');
  modal.className = 'modal collection-modal';
  modal.setAttribute('role','dialog');
  modal.setAttribute('aria-label','내 드래곤 비교');
  modal.innerHTML = `<div class="collection-panel compare-panel"><header><h2>내 드래곤 비교</h2><button class="btn compare-swap">좌우 바꾸기</button><button class="x7" aria-label="닫기">✕</button></header>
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
      return `<section style="--sc:${SC[sp.t]}"><img class="compare-face" src="${faceImg(sp.id)}" alt="">
        <div><label>${i ? '비교 드래곤' : '기준 드래곤'}<select data-side="${i}">${options}</select></label>
        <div class="compare-meta">${leaderBadge(sp)}${collectionStars(sp.t,16,d.p3)} ${d.pers ? pchip8(d.pers,14) : ''}</div></div>
        <div class="compare-grades">${collectionGrades(d)}</div></section>`;
    }).join('');
    const values = pair.map(d => { const st = stats(d); return [...st, power(st)].map(Math.round); });
    const names = [...ST,'전투력'];
    modal.querySelector('.compare-values').innerHTML = `<table><thead><tr><th>현재 능력치</th><th>기준</th><th>비교</th><th>차이 <small>(비교 − 기준)</small></th></tr></thead><tbody>${names.map((name,i) => {
      const [a,b] = values.map(v => v[i]); const diff = b-a;
      return `<tr><th style="color:${STC[name] || '#ffd875'}">${name}</th><td>${fmt(a)}</td><td>${fmt(b)}</td><td class="${diff>0?'gain':diff<0?'loss':''}">${diff>0?'+':''}${fmt(diff)}</td></tr>`;
    }).join('')}</tbody></table>`;
  }
  modal.onchange = e => {
    const side = Number(e.target.dataset.side);
    const next = roster.find(d => d.uid === e.target.value);
    if (!next || ![0,1].includes(side) || pair[1-side].uid === next.uid) return;
    pair[side] = next; render(); modal.querySelector(`select[data-side="${side}"]`).focus();
  };
  modal.querySelector('.compare-swap').onclick = () => { pair.reverse(); render(); };
  render(); document.getElementById('game').append(modal);
}

const auraShapes = [
  '분홍빛으로 가늘게 솟는 두 줄기','주황빛 갈고리와 금빛 불씨','황금빛 띠가 두 번 감기는 소용돌이','연보라 불꽃이 안으로 휘는 고리','하늘색 안개가 양쪽으로 피어나는 고리','민트색 바람이 겹쳐 도는 고리',
  '주황 불길을 가로지르는 청록 띠','보랏빛 소용돌이와 떠오르는 물방울','초록·금빛 바람이 엇갈리는 띠','연두 안개 사이를 도는 보라빛 점','주황빛 불꽃이 치솟는 테두리','보라 안개를 감싸는 푸른 빛줄기','붉은 갈퀴 모양 불꽃과 작은 고리','하늘빛 물결과 보라 물방울','금빛과 연녹색 띠 사이의 빛조각','서리빛 물결이 겹쳐 퍼지는 고리','분홍 안개 속의 하늘색 불씨','살구색 불꽃에 감긴 황금 띠','붉은 불길 사이로 튀는 보라 번개','은청색 물결을 감싸는 금빛 띠',
  '분홍빛과 하늘빛이 교차하는 넓은 불꽃','보라·초록·금빛이 휘감기는 불꽃','발밑의 은백색 고리에서 피어오르는 수정 조각'
];

function openAuraGuide() {
  const m = document.createElement('div');
  m.className = 'modal collection-modal aura-guide';
  m.innerHTML = `<div class="collection-panel"><header><h2>성격 오라 <small>${AURA_ORDER.length}종</small></h2><button class="x7" aria-label="닫기">✕</button></header><div class="aura-grid">${AURA_ORDER.map((name,i) => {
    const bonus = Object.entries(persBonus(name));
    const text = bonus.length === 6 ? '모든 성장치 +'+bonus[0][1]+'%' : bonus.map(([s,n]) => s+' +'+n+'%').join(' · ');
    return `<article><img src="${auraD(name)}" alt="${auraShapes[i]}" loading="lazy"><div><b>${name}</b> <small>${persTier(name)}</small><p>${auraShapes[i]}</p><span>${text}</span></div></article>`;
  }).join('')}</div></div>`;
  m.querySelector('.x7').onclick = () => m.remove();
  m.onclick = e => { if(e.target===m) m.remove(); };
  document.getElementById('game').append(m);
}

function friendPreviewDragon(d) {
  if (!d || !byId[d.sid]) return null;
  return {sid:d.sid,lv:d.lv || 1,nick:d.nick || '',pers:d.pers || null,
    p3:!!d.p3,g:d.g || 'F',comp:d.comp || d.g || 'F',pw:Math.round(power(stats(d)))};
}

function visibleFriendProfiles(profiles,names) {
  // Hide only the empty namesake shown beside an established 썬제로 profile.
  const name = p => (names[p.id]?.name || '').trim().normalize('NFC');
  const empty = p => (p.lab || 1) === 1 && !p.pw && !p.best?.length && !p.partner && !Object.keys(p.dex || {}).length;
  const hasActive = profiles.some(p => name(p)==='썬제로' && !empty(p));
  return profiles.filter(p => !(hasActive && name(p)==='썬제로' && p.id!==MYID && empty(p)));
}

function friendPartner(p) {
  if(p.id === MYID) return friendPreviewDragon(mainPartner());
  return p.partner && byId[p.partner.sid] ? p.partner : null;
}

function friendMini(d) {
  const sp = byId[d.sid];
  if (!sp) return '';
  return `<div class="friend-mini" style="--sc:${SC[sp.t]}"><img src="${imgT(sp.id)}" alt="" loading="lazy">
    ${collectionStars(sp.t,14,d.p3)}<b>${esc(d.nick || sp.n)}</b><span>Lv.${d.lv || 1} · ⚔ ${fmt(d.pw || 0)}</span></div>`;
}

function friendPartnerLabel(p) {
  const d = friendPartner(p);
  if (d) return '대표 · ' + esc(d.nick || byId[d.sid].n);
  return p.id===MYID || Object.hasOwn(p,'partner') ? '대표 미지정' : '대표 정보 갱신 전';
}

function renderFriendRows(list,profiles,names) {
  const rows = visibleFriendProfiles(profiles,names).sort((a,b)=>(b.pw||0)-(a.pw||0));
  list.innerHTML = rows.map(p => {
    const self = p.id === MYID;
    const d = friendPartner(p);
    const avatar = d ? faceImg(d.sid) : (p.avatar && byId[p.avatar] ? faceImg(p.avatar) : UI('prof'));
    return `<article class="glass friend-row" data-friend="${esc(p.id)}">
      <button class="friend-identity" data-action="profile"><img src="${avatar}" alt=""><span><b>${esc(names[p.id]?.name || '연구원')}${self?' (나)':''}</b>
      <em>${friendPartnerLabel(p)}</em><small>연구소장 Lv.${p.lab || 1} · 도감 ${Object.keys(p.dex || {}).length}</small>${lastSeen8(p.t)}</span></button>
      <div class="friend-party">${(p.best || []).map(friendMini).join('') || '<small>등록된 편성이 없어요</small>'}</div>
      <div class="friend-actions"><button class="btn" data-action="profile">프로필</button><button class="btn gold" data-action="dex">도감 보기</button>
      ${self?'':'<button class="btn red" data-action="battle">대전</button><button class="btn green" data-action="mix">협동 믹스</button>'}</div></article>`;
  }).join('') || '<div class="lce">아직 아무도 없어요</div>';
  list.onclick = e => {
    const button = e.target.closest('button[data-action]'); if (!button) return;
    const id = button.closest('[data-friend]').dataset.friend;
    const actions = {profile:showFriendProfile,dex:openFriendDex,battle:friendBattle,mix:coopStart};
    actions[button.dataset.action](id);
  };
}

function showFriendProfile(id) {
  if (id === MYID) { openProfile(); return; }
  const p = FRIENDS.find(f => f.id === id); if (!p) return;
  const d = friendPartner(p);
  const m = document.createElement('div'); m.className = 'modal collection-modal';
  m.innerHTML = `<div class="collection-panel friend-profile"><header><h2>${esc(FRNAMES[id]?.name || '연구원')}의 프로필</h2><button class="x7" aria-label="닫기">✕</button></header>
    <div class="friend-summary">연구소장 Lv.${p.lab || 1}　·　도감 ${Object.keys(p.dex || {}).length}　·　최강 편성 ${fmt(p.pw || 0)}</div>
    <div class="friend-columns"><section><h3>대표 파트너</h3>${d ? friendMini(d) : `<p>${friendPartnerLabel(p)}</p>`}</section>
    <section><h3>최강 편성</h3><div class="friend-party">${(p.best || []).map(friendMini).join('') || '등록된 편성이 없어요'}</div></section></div>
    <footer><button class="btn gold">도감 보기</button></footer></div>`;
  m.querySelector('.x7').onclick = () => m.remove();
  m.onclick = e => { if (e.target===m) m.remove(); };
  m.querySelector('footer button').onclick = () => {m.remove();openFriendDex(id);};
  document.getElementById('game').append(m);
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

function mixResultFooter(eggs) {
  ensureHatchSlots();
  const parent=byUid(MIXP.a), change=!parent||mixLeft(parent)<=0;
  const free=S.slots.filter(x=>!x).length, count=Math.min(free,eggs.length);
  const time=eggs.length===1?'부화 시간 '+tleft(eggs[0].dur*60000)+' · ':'';
  const status=count<eggs.length?' · 보관함에 남을 알 '+(eggs.length-count)+'개':'';
  return `<small class="mix-time">${time}빈 둥지 ${free}칸${status}</small>
    <button class="btn gold" onclick="repeatResultMix(this)">${change?'첫 부모 바꾸기':'같은 부모로 한 번 더'}</button>
    <button class="btn lab-incubate">${count?'부화 시작 · '+count+'개':'부화소 보기'}</button>
    <button class="btn gray" onclick="closeModal();go('mix')">닫기</button>`;
}

function repeatResultMix(button) {
  const parent = byUid(MIXP.a);
  if (!parent || mixLeft(parent) <= 0) {
    closeModal(); MIXP.pickFor='a'; go('mixpick'); return;
  }
  const info = mixInfo();
  if (!info || info.err) { closeModal(); go('mix'); return; }
  if (S.nest < info.nest) { lockMsg(`둥지 ${info.nest}개가 필요해요 · 보유 ${S.nest}개`); return; }
  if (!mixCanPay(info)) return;
  button.disabled=true; closeModal(); doMix();
}
