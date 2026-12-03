// c14: 설정 › 최신 기록 불러오기 (폰·컴퓨터 기록이 다를 때 서버 기록과 이 기기 기록을 비교해서 고르기)
(function(){
const ago=t=>{if(!t)return '모름';const m=Math.round((Date.now()-t)/60000);if(m<1)return '방금';if(m<60)return m+'분 전';const h=Math.round(m/60);if(h<48)return h+'시간 전';return Math.round(h/24)+'일 전'};
const when=t=>{if(!t)return '';const d=new Date(t);const p=n=>String(n).padStart(2,'0');return `${d.getMonth()+1}/${d.getDate()} ${p(d.getHours())}:${p(d.getMinutes())}`};
const sum=x=>({lv:(x&&x.lab&&x.lab.lv)||1,dr:(x&&x.dragons&&x.dragons.length)||0,gold:(x&&x.gold)||0,t:(x&&x.last)||0});
function card(title,x,hot){const s=sum(x);
 return `<div style="flex:1;min-width:0;padding:14px;border-radius:14px;background:#0b1230;border:3px solid ${hot?'#ffd76a':'#2d4a86'};display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center">
<b style="font-size:19px;color:${hot?'#ffd76a':'#fff'};white-space:nowrap">${title}${hot?' · 최신':''}</b>
<span style="font-size:16px;white-space:nowrap">연구소장 Lv.${s.lv}</span>
<span style="font-size:16px;white-space:nowrap">드래곤 ${s.dr}마리</span>
<span style="font-size:16px;white-space:nowrap">골드 ${typeof fmt==='function'?fmt(s.gold):s.gold}</span>
<span style="font-size:15px;color:#cfd6ff;white-space:nowrap">${when(s.t)} · ${ago(s.t)}</span></div>`}
async function openSync(conflict){
 if(typeof DB==='undefined'||!DB||typeof MYID==='undefined'||!MYID){toast('인터넷에 연결된 뒤 다시 눌러 주세요');return}
 const m=document.createElement('div');m.className='modal';m.style.zIndex=130;
 m.innerHTML=`<div class="glass pop" style="width:640px;padding:22px;position:relative"><b style="font-size:22px">${conflict?'기록이 두 개예요 · 골라 주세요':'최신 기록 불러오기'}</b>
<button class="btn gray" style="position:absolute;right:14px;top:14px;padding:6px 12px" id="syx">✕</button>
<div id="sybody" style="margin-top:14px;font-size:16px;text-align:center">서버 기록을 확인하는 중…</div></div>`;
 $('#game').appendChild(m);m.querySelector('#syx').onclick=()=>m.remove();
 let rem=null,rt=0;
 if(window.SYNC_CONFLICT){rem=window.SYNC_CONFLICT.rem;rt=window.SYNC_CONFLICT.rt}
 else{try{const sv=await DB.collection('data/users/'+MYID).doc('save').get();const d=sv&&(sv.data?sv.data():sv);rem=await unpackSave(d);if(rem)rt=(d&&d.t)||rem.last||0}catch(e){console.warn(e)}}
 let bk=null;try{const j=localStorage.getItem('dml2_bak');if(j){bk=JSON.parse(j);if(JSON.stringify(sum(bk))===JSON.stringify(sum(S)))bk=null}}catch(e){}
 const b=m.querySelector('#sybody');
 if(!rem&&!bk){b.textContent='서버에 저장된 기록이 없어요.';return}
 const remNew=rem&&(rem.last||rt)>(S.last||0);
 b.innerHTML=`<div style="display:flex;gap:12px">${rem?card('서버 기록',rem,remNew):''}${card('이 기기',S,!remNew)}${bk?card('이 기기 백업',bk,false):''}</div>
<div style="margin:12px 0 4px;font-size:15px;color:#cfd6ff">${conflict?'이 기기에 더 진행된 기록이 있어서 멈췄어요. 맞는 쪽을 골라 주세요':'고른 기록으로 맞추고 게임을 다시 켜요'}</div>
<div style="display:flex;gap:10px;justify-content:center;margin-top:8px;flex-wrap:wrap">
${rem?'<button class="btn" id="sypull" style="padding:12px 18px;font-size:17px">서버 기록 불러오기</button>':''}
<button class="btn gray" id="sypush" style="padding:12px 18px;font-size:17px">이 기기 기록 올리기</button>
${bk?'<button class="btn gray" id="sybak" style="padding:12px 18px;font-size:17px">백업 되살리기</button>':''}</div>`;
 const up=async()=>{window.SYNC_CONFLICT=null;window.KICKED=false;try{SYNCED=true}catch(e){}dirty=true;await pushSave()};
 const pull=b.querySelector('#sypull');if(pull)pull.onclick=()=>{try{clearTimeout(saveTimer)}catch(e){}dirty=false;window.KICKED=true;window.SYNC_CONFLICT=null;
  try{if(S&&S.started){localStorage.setItem('dml2_bak',JSON.stringify(S));localStorage.setItem('dml2_bakT',String(Date.now()))}localStorage.setItem('dml2',JSON.stringify(rem));localStorage.setItem('dmSyncT',String(rt))}catch(e){}
  S=rem;b.innerHTML='서버 기록으로 바꿨어요. 다시 켜는 중…';setTimeout(()=>location.reload(),500)};
 b.querySelector('#sypush').onclick=()=>{confirmBox('이 기기 기록으로 서버 기록을 덮을까요?<br>다른 기기의 최근 진행은 사라져요.',async()=>{await up();m.remove();toast('이 기기 기록을 올렸어요')})};
 const bb=b.querySelector('#sybak');if(bb)bb.onclick=()=>{confirmBox('백업해 둔 이 기기 기록으로 되돌릴까요?<br>서버 기록도 이걸로 바뀌어요.',async()=>{S=bk;S.last=Date.now();try{localStorage.setItem('dml2',JSON.stringify(S))}catch(e){}await up();b.innerHTML='백업 기록으로 되돌렸어요. 다시 켜는 중…';setTimeout(()=>location.reload(),600)})};
}
window.openSync=openSync;window.card14=card;
function addRow(){const g=document.querySelector('.modal:last-child .glass');if(!g||g.querySelector('#syncrow'))return;
 // 깃허브로 옮기기·기록 옮기기(내보내기/가져오기)는 빼기
 [...g.querySelectorAll('div')].filter(d=>/^\s*(🚚\s*)?깃허브로 옮기기/.test(d.textContent)||/^\s*기록 옮기기/.test(d.textContent)).forEach(d=>{let x=d;while(x.parentElement&&x.parentElement!==g&&!x.parentElement.classList.contains('set8g')&&x.parentElement.textContent.trim()===x.textContent.trim())x=x.parentElement;x.remove()});
 const grid=g.querySelector('.set8g');if(grid){const b=document.createElement('button');b.className='btn';b.id='syncrow';b.textContent='🔄 최신 기록 불러오기';b.onclick=()=>{const md=g.closest('.modal');if(md)md.remove();openSync()};grid.appendChild(b);
  const b2=document.createElement('button');b2.className='btn';b2.textContent='💾 기록 백업하기';b2.onclick=()=>{const md=g.closest('.modal');if(md)md.remove();openBackup()};grid.appendChild(b2);
  let sz=0;try{sz=JSON.stringify(S).length}catch(e){}const pct=Math.min(100,Math.round(sz/4500000*100));const col=pct>=80?'#ff7b7b':pct>=60?'#ffd76a':'#7dffb0';
  grid.insertAdjacentHTML('afterend',`<div style="margin-top:12px;display:flex;align-items:center;gap:10px;font-size:15px;white-space:nowrap"><span>저장 공간</span><span style="flex:1;height:12px;border-radius:6px;background:#0008;overflow:hidden"><i style="display:block;height:100%;width:${pct}%;background:${col}"></i></span><b style="color:${col}">${pct}%</b><span style="color:#cfd6ff">드래곤 ${S.dragons.length}/${DRAGON_CAP} · 알 ${S.eggs.length}</span></div>`);return}
 g.insertAdjacentHTML('beforeend',`<div id="syncrow" style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22;display:flex;align-items:center;gap:10px">
<div style="flex:1;min-width:0"><b style="font-size:16px">기기마다 기록이 달라요?</b><div style="font-size:13px;color:#cfd6ff">폰·컴퓨터 기록을 비교해서 최신으로 맞춰요</div></div>
<button class="btn" style="padding:10px 14px;font-size:15px;white-space:nowrap" onclick="this.closest('.modal').remove();openSync()">최신 기록 불러오기</button></div>`)}
window.addEventListener('load',()=>setTimeout(()=>{const _o=window.openSettings;if(!_o)return;window.openSettings=function(){const r=_o.apply(this,arguments);try{addRow()}catch(e){}return r}},0));
})();
// 롤백 보상: 이름별로 한 번만 되돌려 주기 (id가 같으면 다시 안 줌)
const RESTORE={};
// 쩡런: 서버 저장이 1MB에 막혀 어제 저녁 이후 진행이 사라짐 → 12:35 사진 기준으로 태초 140마리 되돌려 주기
const RESTORE_UID={};
const uni=(sid,comp)=>{if(!window.zjOf11||!window.lvG11)return null;const sp=byId[sid];for(let z=0;z<=8;z++){const r=Array.from({length:6},()=>1+((1+(z-4)*.04+(Math.random()-.5)*.02)-1)*1.5);if(r.every(v=>lvG11(v)===z)&&zjOf11(sp,r)===comp)return r}return null};
(function waitFix(){const ok=(()=>{try{return SYNCED&&S&&S.started}catch(e){return false}})();if(!ok){setTimeout(waitFix,1500);return}
 let nm='';try{nm=localStorage.getItem('dmname')||''}catch(e){}const r=RESTORE[nm]||(typeof MYID!=='undefined'&&RESTORE_UID[MYID]);if(!r)return;S.fixes=S.fixes||{};if(S.fixes[r.id]){if(r.taecho&&!S.fixes[r.id+'b']){const got=S.dragons.filter(d=>d.fix===r.id);if(got.length>r.taecho){const keep=new Set(got.slice(0,r.taecho).map(d=>d.uid));const drop=new Set(got.filter(d=>!keep.has(d.uid)).map(d=>d.uid));S.dragons=S.dragons.filter(d=>!drop.has(d.uid));S.party=(S.party||[]).filter(u=>!drop.has(u))}S.fixes[r.id+'b']=Date.now();save(true);try{go(SCENE,undefined,true)}catch(e){}}
  if(r.exact&&!S.fixes[r.id+'c']){const got=S.dragons.filter(d=>d.fix===r.id);r.exact.forEach(([sid,p,c],i)=>{const d=got[i];if(!d)return;const u=uni(sid,c);if(u){d.sid=sid;d.pers=p;d.r=u;d.comp=c;d.g=c}});S.fixes[r.id+'c']=Date.now();save(true);try{go(SCENE,undefined,true)}catch(e){}}return}S.fixes[r.id+'c']=Date.now();S.fixes[r.id+'b']=Date.now();
 const msg=[];if(r.lab&&S.lab.lv<r.lab){S.lab.lv=r.lab;S.lab.exp=0;msg.push('연구소장 Lv.'+r.lab)}
 if(r.taecho){const TC=DR.filter(d=>d.t==='7성 태초').map(d=>d.id);const mk=(sid,pers,comp)=>{let e=makeEgg(sid);
   // 사진처럼 능력치 여섯 개가 모두 자질과 같은 등급이 되게
   if(comp&&window.zjOf11&&window.lvG11){const sp=byId[sid];for(let z=0;z<=8;z++){const r=Array.from({length:6},()=>1+((1+(z-4)*.04+(Math.random()-.5)*.02)-1)*1.5);if(r.every(v=>lvG11(v)===z)&&zjOf11(sp,r)===comp){e={...e,r,comp,g:comp};break}}}
   for(let k=0;comp&&e.comp!==comp&&k<4000;k++)e=makeEgg(sid);const d={uid:'d'+Date.now().toString(36)+Math.floor(Math.random()*1e7).toString(36),sid,r:e.r,comp:e.comp,g:e.g,pers:pers||e.pers,lv:1,exp:0,parents:null,born:Date.now(),fix:r.id};S.dragons.push(d)};
  (r.exact||[]).forEach(([sid,p,c])=>mk(sid,p,c));for(let k=(r.exact||[]).length;k<r.taecho;k++)mk(TC[Math.floor(Math.random()*TC.length)]);msg.push('태초 '+r.taecho+'마리')}
 ['gold','hour','nest','coin'].forEach(k=>{if(r[k]){S[k]=(S[k]||0)+r[k];msg.push(k+' +'+r[k])}});
 S.fixes[r.id]=Date.now();save(true);try{go(SCENE,undefined,true)}catch(e){}
 if(msg.length)setTimeout(()=>{try{confirmBox('기록이 되돌아간 만큼 복구했어요<br>'+msg.join(' · '),()=>{})}catch(e){toast('기록 복구: '+msg.join(' · '))}},800)})();
// 드래곤 최대 500마리 (기록이 너무 커지면 서버 저장이 막혀서)
const DRAGON_CAP=1000;
window.addEventListener('load',()=>setTimeout(()=>{const full=()=>{try{return S&&S.dragons&&S.dragons.length>=DRAGON_CAP}catch(e){return false}};
 const msg=()=>{try{if(S.dragons.length>DRAGON_CAP)openCapClean();else toast(`드래곤이 ${DRAGON_CAP}마리로 가득 찼어요 · 믹스 재료로 쓰거나 정리한 뒤 부화해요`)}catch(e){}};
 ['hatchSlot','hatchAll'].forEach(n=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(){if(full()){msg();return}return f.apply(this,arguments)}});
},0));
// 쩡런 최종 복구: 태초·신화+ 임시 지급분은 전부 빼고, 자질 S 6성 신화+ 4마리 + 5성 빛·어둠 1마리씩
(function waitFix3(){const ok=(()=>{try{return SYNCED&&S&&S.started&&typeof MYID!=='undefined'&&MYID}catch(e){return false}})();if(!ok){setTimeout(waitFix3,1700);return}
 if(MYID!=='DCbBXhJiTgRutJjRgGjemoNRICU2')return;S.fixes=S.fixes||{};if(S.fixes.r1202e)return;
 const drop=new Set(S.dragons.filter(d=>d.fix==='r1202'||d.fix==='r1202d').map(d=>d.uid));
 S.dragons=S.dragons.filter(d=>!drop.has(d.uid));S.party=(S.party||[]).filter(u=>!drop.has(u));
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const mk=(sid,comp)=>{let e=makeEgg(sid);for(let k=0;comp&&e.comp!==comp&&k<5000;k++)e=makeEgg(sid);S.dragons.push({uid:'d'+Date.now().toString(36)+Math.floor(Math.random()*1e7).toString(36),sid,r:e.r,comp:e.comp,g:e.g,pers:e.pers,lv:1,exp:0,parents:null,born:Date.now(),fix:'r1202e'})};
 const M=DR.filter(d=>d.t==='6성 신화+');const LDm=M.filter(d=>d.a==='빛'||d.a==='어둠').map(d=>d.id),ELm=M.filter(d=>d.a!=='빛'&&d.a!=='어둠').map(d=>d.id);mk(pick(LDm),'S');for(let i=0;i<3;i++)mk(pick(ELm),'S');
 const L5=DR.filter(d=>d.t==='5성 전설');mk(pick(L5.filter(d=>d.a==='빛')).id);mk(pick(L5.filter(d=>d.a==='어둠')).id);
 S.fixes.r1202=S.fixes.r1202||1;S.fixes.r1202b=S.fixes.r1202c=S.fixes.r1202d=S.fixes.r1202e=Date.now();save(true);try{go(SCENE,undefined,true)}catch(e){}
 setTimeout(()=>{try{confirmBox('기록 복구<br>자질 S 6성 신화+ 4마리 · 5성 빛·어둠 1마리씩',()=>{})}catch(e){toast('기록 복구: 6성 신화+ 4마리 · 5성 2마리')}},2500)})();
// 500마리 넘으면 정리 창 (추천대로 놓아주기)
function capTargets(n){const keep=new Set([...(S.party||[]),...Object.values(S.dex||{}).map(v=>v&&v.uid).filter(Boolean)]);
 const rank=d=>STARS.indexOf(byId[d.sid].t)*100+G.indexOf(d.comp)*10+Math.min(9,Math.floor((d.lv||1)/10));
 return S.dragons.filter(d=>!keep.has(d.uid)&&!d.lock&&!d.fix&&byId[d.sid]).sort((a,b)=>rank(a)-rank(b)).slice(0,n)}
window.openCapClean=function(){const over=S.dragons.length-DRAGON_CAP;if(over<=0)return;document.querySelectorAll('.modal.cap14').forEach(x=>x.remove());
 const L=capTargets(over);const grp={};L.forEach(d=>{const t=byId[d.sid].t;grp[t]=(grp[t]||0)+1});
 const gold=L.reduce((a,d)=>a+(typeof relGold==='function'?relGold(byId[d.sid].t):0),0);
 const m=document.createElement('div');m.className='modal cap14';m.style.zIndex=125;
 m.innerHTML=`<div class="glass pop" style="width:600px;padding:24px;position:relative;text-align:center">
<button class="btn gray" style="position:absolute;right:14px;top:14px;padding:6px 12px" onclick="this.closest('.modal').remove()">✕</button>
<b style="font-size:24px;color:#ffe28a">드래곤이 너무 많아요</b>
<div style="font-size:30px;margin:10px 0 2px"><b style="color:#ff8a8a">${S.dragons.length}</b> / ${DRAGON_CAP}마리</div>
<div style="font-size:16px;color:#cfd6ff">${over}마리를 정리해야 다시 부화할 수 있어요</div>
<div style="margin:16px 0 8px;font-size:17px">추천: 파티·도감 대표·잠금이 아닌 낮은 등급부터</div>
<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${Object.entries(grp).map(([t,n])=>`<span style="padding:6px 12px;border-radius:12px;background:#0b1230;border:2px solid #4f6fa8;font-size:16px;white-space:nowrap">${t} ${n}마리</span>`).join('')}</div>
<div style="margin:12px 0 4px;font-size:16px">받는 것: 골드 ${typeof fmt==='function'?fmt(gold):gold}${L.some(d=>STARS.indexOf(byId[d.sid].t)>=3)?' · 각성의 정수':''}</div>
<div style="display:flex;gap:10px;justify-content:center;margin-top:14px">
<button class="btn gray" style="padding:12px 20px;font-size:17px" onclick="this.closest('.modal').remove();go('list')">직접 고르기</button>
<button class="btn" id="capgo" style="padding:12px 20px;font-size:17px">추천대로 ${L.length}마리 놓아주기</button></div></div>`;
 $('#game').appendChild(m);
 m.querySelector('#capgo').onclick=()=>{confirmBox(`${L.length}마리를 놓아줄까요?<br>되돌릴 수 없어요.`,async()=>{try{await autoBackup(true)}catch(e){}const ids=new Set(L.map(d=>d.uid));let g=0;L.forEach(d=>{g+=typeof relGold==='function'?relGold(byId[d.sid].t):0;try{essGive(d)}catch(e){}});
  S.gold+=g;S.dragons=S.dragons.filter(d=>!ids.has(d.uid));save(true);m.remove();try{go(SCENE,undefined,true)}catch(e){}toast(`${ids.size}마리 정리 · 골드 ${g} 받았어요`)})}};
// 부화 막힐 때와 켤 때 한 번 띄우기
(function capWatch(){const ok=(()=>{try{return S&&S.started&&S.dragons}catch(e){return false}})();if(!ok){setTimeout(capWatch,2000);return}
 setTimeout(()=>{try{if(S.dragons.length>DRAGON_CAP&&!document.querySelector('.modal'))openCapClean()}catch(e){}},6000)})();

// ===== 기록 백업: 직접 백업 1벌 + 자동 백업 3벌(하루 한 번, 큰 정리 직전) =====
const dayKST=()=>new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
window.autoBackup=async function(force){try{if(typeof DB==='undefined'||!DB||!MYID||!SYNCED||!S||!S.started)return;S.abk=S.abk||{day:'',slot:-1,ts:[0,0,0]};if(!force&&S.abk.day===dayKST())return;
 const slot=(S.abk.slot+1)%3;await writeBig('auto'+slot,S,Date.now());S.abk.slot=slot;S.abk.day=dayKST();S.abk.ts[slot]=Date.now();save()}catch(e){console.warn('autobk',e)}};
(function abWait(){let ok=false;try{ok=SYNCED&&S&&S.started&&MYID}catch(e){}if(!ok){setTimeout(abWait,3000);return}setTimeout(()=>autoBackup(false),8000)})();
window.openBackup=async function(){if(typeof DB==='undefined'||!DB||typeof MYID==='undefined'||!MYID){toast('인터넷에 연결된 뒤 다시 눌러 주세요');return}
 const col=DB.collection('data/users/'+MYID);
 const m=document.createElement('div');m.className='modal';m.style.zIndex=130;
 m.innerHTML=`<div class="glass pop" style="width:680px;padding:22px;position:relative;text-align:center"><b style="font-size:22px">기록 백업</b>
<button class="btn gray" style="position:absolute;right:14px;top:14px;padding:6px 12px" onclick="this.closest('.modal').remove()">✕</button>
<div id="bkbody" style="margin-top:14px;font-size:16px">백업을 확인하는 중…</div></div>`;$('#game').appendChild(m);const b=m.querySelector('#bkbody');
 const read=async n=>{try{const sv=await col.doc(n).get();const d=sv&&(sv.data?sv.data():sv);return d?{s:await unpackSave(d),t:d.t||0}:null}catch(e){return null}};
 const L=[['backup','직접 백업'],['auto0','자동 백업 1'],['auto1','자동 백업 2'],['auto2','자동 백업 3']];
 const got=await Promise.all(L.map(([n])=>read(n)));
 const row=(i)=>{const g=got[i];const s=g&&g.s;return `<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:#0b1230;border:2px solid ${i?'#2d4a86':'#ffd76a'};text-align:left">
<b style="width:110px;font-size:16px;white-space:nowrap">${L[i][1]}</b><span style="flex:1;font-size:15px;white-space:nowrap">${s?`Lv.${(s.lab&&s.lab.lv)||1} · 드래곤 ${(s.dragons||[]).length}마리 · ${new Date(g.t||s.last).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}`:'없어요'}</span>
${s?`<button class="btn gray" data-i="${i}" style="padding:8px 14px;font-size:15px">되돌리기</button>`:''}</div>`};
 const draw=()=>{b.innerHTML=`<div style="display:flex;flex-direction:column;gap:8px">${L.map((_,i)=>row(i)).join('')}</div>
<div style="margin-top:10px;font-size:14px;color:#cfd6ff">자동 백업은 하루 한 번, 그리고 드래곤을 한꺼번에 정리하기 직전에 저절로 돼요 (3벌 돌아가며)</div>
<button class="btn" id="bksave" style="margin-top:12px;padding:12px 22px;font-size:17px">지금 직접 백업하기</button>`;
  b.querySelector('#bksave').onclick=async()=>{try{await writeBig('backup',S,Date.now());got[0]={s:JSON.parse(JSON.stringify(S)),t:Date.now()};draw();toast('백업했어요')}catch(e){console.warn(e);toast('백업이 안 됐어요 · 잠시 뒤 다시 해 주세요')}};
  b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const g=got[+x.dataset.i];confirmBox(`${L[+x.dataset.i][1]} 기록으로 되돌릴까요?<br>지금 기록은 사라져요.`,async()=>{S=g.s;S.last=Date.now();try{localStorage.setItem('dml2',JSON.stringify(S))}catch(e){}window.KICKED=false;try{SYNCED=true}catch(e){}dirty=true;await pushSave();toast('되돌렸어요');setTimeout(()=>location.reload(),600)})})};
 draw()};
// ===== 알 보관함 최대 200개 (보관함이 차면 믹스 막기) =====
const EGG_CAP=300;
window.addEventListener('load',()=>setTimeout(()=>{const f=window.doMix;if(typeof f!=='function')return;window.doMix=function(){try{const store=S.eggs.filter(e=>!S.slots.some(x=>x&&x.eid===e.eid)).length;if(store>=EGG_CAP){openEggClean();return}}catch(e){}return f.apply(this,arguments)}},0));
// ===== 도감 자동 등록: 종류마다 개체값(첫 능력치 평균)이 가장 높은 드래곤을 자동으로 =====
function dexAuto(){if(!S||!S.dragons||typeof registerDex!=='function')return 0;const best={};const iv=d=>{try{return window.avgPct11?avgPct11(d.r):d.r.reduce((a,b)=>a+b,0)}catch(e){return 0}};
 S.dragons.forEach(d=>{if(!byId[d.sid])return;const b=best[d.sid];if(!b||iv(d)>iv(b)||(iv(d)===iv(b)&&(d.lv||1)>(b.lv||1)))best[d.sid]=d});
 let n=0;Object.entries(best).forEach(([sid,d])=>{const old=S.dex[sid];const cur=old&&old.uid&&byUid(old.uid);if(old&&old.uid===d.uid)return;if(cur&&iv(cur)>=iv(d))return;if(old&&!cur&&old.r&&iv(old)>=iv(d))return;
  let pw=0;try{pw=Math.round(power(stats(d)))}catch(e){}S.dex[sid]={uid:d.uid,lv:d.lv,g:d.g,comp:d.comp,pers:d.pers,pw,r:d.r,growthPair:typeof growthPair==='function'?growthPair(d):undefined,t:Date.now()};if(!old)S.cnt.reg++;n++});
 if(n)save();return n}
window.dexAuto=dexAuto;
(function dexWatch(){let last=-1;setInterval(()=>{try{if(!S||!S.started)return;const k=S.dragons.length+':'+(S.dragons[S.dragons.length-1]||{}).uid;if(k===last)return;last=k;const n=dexAuto();if(n&&SCENE==='dex')go('dex',undefined,true)}catch(e){}},4000)})();
try{const _dh=SCENES.dex.html;SCENES.dex.html=function(){try{dexAuto()}catch(e){}return _dh.apply(this,arguments)}}catch(e){}
// ===== 출석: 화면 크기마다 자리가 바뀌지 않게 오른쪽 위 우편 옆에 고정 =====
function placeAtt14(){try{if(SCENE!=='main'||!window.box10)return;const sc=document.querySelector('#game .scene');if(!sc)return;const att=sc.querySelector('.attb7');if(!att)return;
 const mail=[...sc.querySelectorAll('button,div')].find(e=>/우편/.test(e.textContent)&&e.textContent.length<12&&getComputedStyle(e).position==='absolute');if(!mail)return;
 att.style.setProperty('display','none','important');let p=sc.querySelector('.att14');if(!p){p=document.createElement('button');p.className='mmail att14';p.onclick=()=>{try{attOpen()}catch(e){att.click()}};sc.appendChild(p)}
 const dot=att.querySelector('i');const on=dot&&getComputedStyle(dot).display!=='none'&&(getComputedStyle(dot).backgroundColor!=='rgba(0, 0, 0, 0)'||dot.textContent.trim());
 p.innerHTML='<img class="aico" src="img/ui4/i_gift.webp" style="width:34px;height:34px">출석'+(on?'<i style="font-size:15px">!</i>':'');p.style.fontSize=mail.style.fontSize||'';
 const M=box10(mail);p.style.setProperty('position','absolute','important');p.style.setProperty('right','auto','important');p.style.setProperty('bottom','auto','important');p.style.setProperty('top',Math.round(M.t)+'px','important');p.style.setProperty('left','auto','important');
 const GW=sc.offsetWidth||1280;p.style.setProperty('right',Math.round(GW-M.l+12)+'px','important');
 const prof=sc.querySelector('.mprof'),pc=sc.querySelector('.home-party-control'),chat=sc.querySelector('.mchat');if(prof&&chat){const P=box10(prof),C=pc&&box10(pc);const y=Math.max(P.b,C&&C.l<300?C.b:0)+14;chat.style.setProperty('top',Math.round(y)+'px','important');chat.style.setProperty('bottom','auto','important')}
 sc.querySelectorAll('.mguide div').forEach(d=>{d.style.whiteSpace='nowrap';let f=parseFloat(getComputedStyle(d).fontSize);while(d.scrollWidth>d.clientWidth+1&&f>11){f-=1;d.style.fontSize=f+'px'}})}catch(e){}}
try{post7('main',()=>{[120,500,1200,2500].forEach(t=>setTimeout(placeAtt14,t))});addEventListener('resize',()=>setTimeout(placeAtt14,400))}catch(e){}
addEventListener('resize',()=>setTimeout(placeAtt14,700));

// ===== 알 보관함 가득 → 바로 팔기 창 =====
const storeEggs=()=>S.eggs.filter(e=>!S.slots.some(x=>x&&x.eid===e.eid)&&byId[e.sid]);
window.openEggClean=function(){document.querySelectorAll('.modal.egg14').forEach(x=>x.remove());const st=storeEggs();
 const sr=e=>STARS.indexOf(byId[e.sid].t);const safe=st.filter(e=>!/7성/.test(byId[e.sid].t)).sort((a,b)=>sr(a)-sr(b)||(G.indexOf(a.comp)-G.indexOf(b.comp)));
 const need=Math.max(0,st.length-(EGG_CAP-50));
 const m=document.createElement('div');m.className='modal egg14';m.style.zIndex=126;
 const opts=[...new Set([need,20,50,100].filter(n=>n>0&&n<=safe.length))].sort((a,b)=>a-b);
 m.innerHTML=`<div class="glass pop" style="width:600px;padding:24px;position:relative;text-align:center">
<button class="btn gray" style="position:absolute;right:14px;top:14px;padding:6px 12px" onclick="this.closest('.modal').remove()">✕</button>
<b style="font-size:24px;color:#ffe28a">알 보관함${st.length>=EGG_CAP?'이 가득 찼어요':''}</b>
<div style="font-size:30px;margin:10px 0 2px"><b style="color:${st.length>=EGG_CAP?'#ff8a8a':'#fff'}">${st.length}</b> / ${EGG_CAP}개</div>
<div style="font-size:16px;color:#cfd6ff">낮은 등급 알부터 바로 팔아요 · 태초 알은 빼고 팔아요</div>
<div style="font-size:15px;margin-top:6px;white-space:nowrap">팔면 알 껍질이 쌓여요 · 껍질이 가득 차면 골드로 받아요</div>
<div style="display:flex;gap:10px;justify-content:center;flex-wrap:nowrap;margin-top:16px">${opts.map(n=>`<button class="btn${n===need?'':' gray'}" data-n="${n}" style="padding:12px 14px;font-size:17px;white-space:nowrap">${n}개${n===need?' · 추천':''}</button>`).join('')||'<span>팔 수 있는 알이 없어요</span>'}</div>
<button class="btn gray" style="margin-top:12px;padding:10px 16px;font-size:15px" onclick="this.closest('.modal').remove();try{eggSellPick()}catch(e){go('hatch')}">직접 골라서 팔기</button></div>`;
 $('#game').appendChild(m);
 m.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const L=safe.slice(0,+b.dataset.n);const n6=L.filter(e=>/6성/.test(byId[e.sid].t)).length;const run=()=>{let sh=0,gd=0;const ids=new Set();
  L.forEach(e=>{const t=byId[e.sid].t;const v=(typeof SHELL!=='undefined'&&SHELL[t])||1;if(typeof shTot==='function'&&typeof SHELL_CAP!=='undefined'&&shTot()+v<=SHELL_CAP){shAdd(v);sh+=v}else{gd+=Math.round(((typeof relGold==='function'?relGold(t):100))/2)}ids.add(e.eid)});
  S.gold+=gd;S.eggs=S.eggs.filter(e=>!ids.has(e.eid));save(true);m.remove();try{go(SCENE,undefined,true)}catch(e){}toast(`알 ${ids.size}개 팔았어요${sh?` · 껍질 +${sh}`:''}${gd?` · 골드 +${gd}`:''}`)};if(n6&&typeof confirmBox==='function')confirmBox(`6성 알 ${n6}개가 들어 있어요.<br>정말 팔까요?`,run);else run()})};
// 믹스로 알이 생겨 보관함이 가득 차면 바로 창 띄우기
(function eggWatch(){let lastN=-1;setInterval(()=>{try{if(!S||!S.started)return;const n=storeEggs().length;if(n>=EGG_CAP&&lastN<EGG_CAP&&lastN>=0&&!document.querySelector('.modal'))openEggClean();lastN=n}catch(e){}},2500)})();
