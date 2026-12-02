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
async function openSync(){
 if(typeof DB==='undefined'||!DB||typeof MYID==='undefined'||!MYID){toast('인터넷에 연결된 뒤 다시 눌러 주세요');return}
 const m=document.createElement('div');m.className='modal';m.style.zIndex=130;
 m.innerHTML=`<div class="glass pop" style="width:560px;padding:22px;position:relative"><b style="font-size:22px">최신 기록 불러오기</b>
<button class="btn gray" style="position:absolute;right:14px;top:14px;padding:6px 12px" id="syx">✕</button>
<div id="sybody" style="margin-top:14px;font-size:16px;text-align:center">서버 기록을 확인하는 중…</div></div>`;
 $('#game').appendChild(m);m.querySelector('#syx').onclick=()=>m.remove();
 let rem=null,rt=0;
 try{const sv=await DB.collection('data/users/'+MYID).doc('save').get();const d=sv&&(sv.data?sv.data():sv);if(d&&d.json){rem=JSON.parse(d.json);rt=d.t||rem.last||0}}catch(e){console.warn(e)}
 const b=m.querySelector('#sybody');
 if(!rem){b.textContent='서버에 저장된 기록이 없어요.';return}
 const remNew=(rem.last||rt)>(S.last||0);
 b.innerHTML=`<div style="display:flex;gap:12px">${card('서버 기록',rem,remNew)}${card('이 기기',S,!remNew)}</div>
<div style="margin:12px 0 4px;font-size:15px;color:#cfd6ff">고른 기록으로 맞추고 게임을 다시 켜요</div>
<div style="display:flex;gap:10px;justify-content:center;margin-top:8px">
<button class="btn" id="sypull" style="padding:12px 18px;font-size:17px">서버 기록 불러오기</button>
<button class="btn gray" id="sypush" style="padding:12px 18px;font-size:17px">이 기기 기록 올리기</button></div>`;
 b.querySelector('#sypull').onclick=()=>{try{clearTimeout(saveTimer)}catch(e){}dirty=false;window.KICKED=true;S=rem;
  try{localStorage.setItem('dml2',JSON.stringify(rem));localStorage.setItem('dmSyncT',String(rt))}catch(e){}
  b.innerHTML='서버 기록으로 바꿨어요. 다시 켜는 중…';setTimeout(()=>location.reload(),500)};
 b.querySelector('#sypush').onclick=()=>{confirmBox('이 기기 기록으로 서버 기록을 덮을까요?<br>다른 기기의 최근 진행은 사라져요.',async()=>{
  window.KICKED=false;dirty=true;try{SYNCED=true}catch(e){}await pushSave();b.innerHTML='이 기기 기록을 올렸어요. 다른 기기는 다시 켜면 이 기록으로 맞춰져요.'})};
}
window.openSync=openSync;
function addRow(){const g=document.querySelector('.modal:last-child .glass');if(!g||g.querySelector('#syncrow'))return;
 const grid=g.querySelector('.set8g');if(grid){const b=document.createElement('button');b.className='btn';b.id='syncrow';b.textContent='🔄 최신 기록 불러오기';b.onclick=()=>{const md=g.closest('.modal');if(md)md.remove();openSync()};grid.appendChild(b);return}
 g.insertAdjacentHTML('beforeend',`<div id="syncrow" style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22;display:flex;align-items:center;gap:10px">
<div style="flex:1;min-width:0"><b style="font-size:16px">기기마다 기록이 달라요?</b><div style="font-size:13px;color:#cfd6ff">폰·컴퓨터 기록을 비교해서 최신으로 맞춰요</div></div>
<button class="btn" style="padding:10px 14px;font-size:15px;white-space:nowrap" onclick="this.closest('.modal').remove();openSync()">최신 기록 불러오기</button></div>`)}
window.addEventListener('load',()=>setTimeout(()=>{const _o=window.openSettings;if(!_o)return;window.openSettings=function(){const r=_o.apply(this,arguments);try{addRow()}catch(e){}return r}},0));
})();
