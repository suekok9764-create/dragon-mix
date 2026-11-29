// Firebase 연결 · Claude 아티팩트의 claude.use('db'/'user')를 그대로 흉내 내요
(function(){
const cfg={apiKey:"AIzaSyB7pZRRnZO2UZdmFFK8McZn9LFCBdX0BuY",authDomain:"dragon-mix-3c1f9.firebaseapp.com",projectId:"dragon-mix-3c1f9",storageBucket:"dragon-mix-3c1f9.firebasestorage.app",messagingSenderId:"720613338334",appId:"1:720613338334:web:16602ede30aca628cb264f"};
let ready=null,NAMES={};
// 2채널에서 들고 온 기록: 주소에서 바로 꺼내 보관 (로그인·새로고침해도 안 사라지게)
const PEND=(()=>{try{const h=location.hash||'';if(h.startsWith('#dmx=')){const p=new URLSearchParams(h.slice(1));const c=p.get('dmx'),n=p.get('nm');if(c)localStorage.setItem('dmxPending',c);if(n)localStorage.setItem('dmxName',n);history.replaceState(null,'',location.pathname+location.search)}return localStorage.getItem('dmxPending')}catch(e){return null}})();
function askName(){try{const n=localStorage.getItem('dmxName');if(n&&n.trim().length>=2){localStorage.removeItem('dmxName');return Promise.resolve(n.trim().slice(0,10))}}catch(e){}return new Promise(res=>{const m=document.createElement('div');m.className='modal';m.style.zIndex=99;
 m.innerHTML=`<div class="glass pop" style="width:460px;padding:26px;text-align:center"><b style="font-size:24px">연구소장 이름을 정해 주세요</b><div style="color:#aab3d6;margin:8px 0 14px">채팅과 친구 목록에 보여요 · 2~10글자</div><input id="nmin" maxlength="10" style="width:100%;font-size:22px;padding:10px 14px;border-radius:12px;border:0;font-family:inherit;text-align:center"><button class="btn gold" style="width:100%;margin-top:14px;font-size:20px" id="nmok">시작하기</button><button class="btn gray" style="width:100%;margin-top:10px" onclick="acctLogin()">이미 아이디가 있어요 · 로그인</button></div>`;
 (document.getElementById('game')||document.body).appendChild(m);const i=m.querySelector('#nmin');i.focus();
 m.querySelector('#nmok').onclick=()=>{const v=(i.value||'').trim();if(v.length<2){i.style.boxShadow='0 0 0 3px #ff6b6b';return}m.remove();res(v)}})}
function init(){if(ready)return ready;ready=(async()=>{firebase.initializeApp(cfg);const auth=firebase.auth();const db=firebase.firestore();
 if(!auth.currentUser){await new Promise(r=>{const u=auth.onAuthStateChanged(x=>{u();r(x)})})}
 try{await auth.getRedirectResult()}catch(e){if(e.code==='auth/credential-already-in-use'&&e.credential){await auth.signInWithCredential(e.credential);clearLocal();localStorage.setItem('dmPull','1');location.reload();await new Promise(()=>{})}}
 if(!auth.currentUser)await auth.signInAnonymously();const uid=auth.currentUser.uid;
 let member=false;try{member=(await db.doc('members/'+uid).get()).exists}catch(e){}
 if(!member)await askGate(db,uid);
 try{const n=await db.doc('names/'+uid).get();let nm=n.exists&&n.data().name;if(!nm){nm=localStorage.getItem('dmname')||await askName();await db.doc('names/'+uid).set({name:nm,t:Date.now()})}localStorage.setItem('dmname',nm);NAMES[uid]={name:nm}}catch(e){console.warn('name',e)}
 const user={id:async()=>uid,profiles:async(ids)=>{const out={};await Promise.all([...new Set(ids)].filter(Boolean).map(async id=>{if(NAMES[id]){out[id]=NAMES[id];return}try{const d=await db.doc('names/'+id).get();if(d.exists){NAMES[id]={name:d.data().name};out[id]=NAMES[id]}}catch(e){}}));return out},
  rename:async(nm)=>{await db.doc('names/'+uid).set({name:nm,t:Date.now()});NAMES[uid]={name:nm};localStorage.setItem('dmname',nm)}};
 return {db,user}})();return ready}
function clearLocal(){['dmid','dml2','dmname'].forEach(k=>localStorage.removeItem(k))}
function askGate(db,uid){return new Promise(res=>{const m=document.createElement('div');m.className='modal';m.style.zIndex=120;m.style.background='#070a18';
 m.innerHTML=`<div class="glass pop" style="width:480px;padding:26px;text-align:center"><b style="font-size:26px">초대받은 연구소장만 들어올 수 있어요</b>${PEND?'<div style="margin:12px 0 4px;padding:10px;border-radius:12px;background:#2b8a3e66;color:#d3f9d8;font-size:17px;line-height:1.5">📦 2채널 기록을 들고 왔어요!<br><b>아래 입장하기만 누르면</b> 바로 옮겨져요</div>':''}<div style="color:#aab3d6;margin:8px 0 14px;line-height:1.5">초대해 준 사람에게 받은 코드를 넣어 주세요.<br>처음 한 번만 넣으면 돼요.${(()=>{const u=firebase.auth().currentUser;return u&&!u.isAnonymous?`<div style="margin-top:10px;padding:8px 12px;border-radius:10px;background:#2b8a3e55;color:#b2f2bb">✔ 로그인됨: ${u.email||'내 계정'}<br>코드를 넣으면 이 계정 기록이 그대로 이어져요</div>`:''})()}</div>
 <input id="gtcode" placeholder="초대 코드" value="${PEND?'suekok97':''}" autocapitalize="off" autocomplete="off" style="width:100%;font-size:22px;padding:10px 14px;border-radius:12px;border:0;font-family:inherit;text-align:center">
 <div id="gtmsg" style="color:#ff8787;min-height:22px;margin-top:8px"></div><button class="btn gold" style="width:100%;font-size:20px" id="gtgo">입장하기</button>
 <div style="color:#aab3d6;margin:16px 0 8px;font-size:15px">이미 하던 계정이 있으면</div><div style="display:flex;gap:8px"><button class="btn green" style="flex:1" onclick="acctGoogle()">구글로 로그인</button><button class="btn gray" style="flex:1" onclick="acctLogin()">아이디로 로그인</button></div></div>`;
 (document.getElementById('game')||document.body).appendChild(m);const msg=t=>m.querySelector('#gtmsg').textContent=t;
 m.querySelector('#gtgo').onclick=async()=>{const c=(m.querySelector('#gtcode').value||'').trim().toLowerCase();if(!c)return msg('코드를 넣어 주세요');msg('확인하는 중…');
  try{await db.doc('members/'+uid).set({code:c,t:Date.now()});m.remove();res()}catch(e){msg('코드가 맞지 않아요')}}})}
window.acctGoogle=async function(){const auth=firebase.auth(),p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});const u=auth.currentUser;
 const done=async()=>{const e=(auth.currentUser.email||'');localStorage.setItem('dmid',e);localStorage.setItem('dmPull','1');try{if(window.pushSave){dirty=true;await pushSave()}}catch(x){}location.reload()};
 try{if(u&&u.isAnonymous){await u.linkWithPopup(p)}else{await auth.signInWithPopup(p)}await done()}
 catch(e){const c=e.code||'';
  if(c==='auth/credential-already-in-use'&&e.credential){await auth.signInWithCredential(e.credential);clearLocal();localStorage.setItem('dmPull','1');location.reload();return}
  if(c==='auth/popup-blocked'||c==='auth/operation-not-supported-in-this-environment'){if(u&&u.isAnonymous)return u.linkWithRedirect(p);return auth.signInWithRedirect(p)}
  if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request')return;
  alert('구글 로그인이 안 됐어요 ('+c+')')}};
const EM=id=>id.toLowerCase()+'@dragon-mix.id';
const okId=id=>/^[a-z0-9]{4,12}$/.test(id);
function acctForm(title,sub,btn,onGo){const m=document.createElement('div');m.className='modal';m.style.zIndex=100;m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:480px;padding:26px;text-align:center"><b style="font-size:24px">${title}</b><div style="color:#aab3d6;margin:8px 0 14px;line-height:1.5">${sub}</div>
 <input id="acid" placeholder="아이디 (영어 소문자·숫자 4~12자)" autocapitalize="off" autocomplete="username" style="width:100%;font-size:19px;padding:10px 14px;border-radius:12px;border:0;font-family:inherit;margin-bottom:8px">
 <input id="acpw" type="password" placeholder="비밀번호 (6자 이상)" autocomplete="current-password" style="width:100%;font-size:19px;padding:10px 14px;border-radius:12px;border:0;font-family:inherit">
 <div id="acmsg" style="color:#ff8787;min-height:22px;margin-top:8px"></div><button class="btn gold" style="width:100%;font-size:20px" id="acgo">${btn}</button><button class="btn gray" style="width:100%;margin-top:8px" onclick="this.closest('.modal').remove()">닫기</button></div>`;
 (document.getElementById('game')||document.body).appendChild(m);const msg=t=>m.querySelector('#acmsg').textContent=t;
 m.querySelector('#acgo').onclick=async()=>{const id=m.querySelector('#acid').value.trim().toLowerCase(),pw=m.querySelector('#acpw').value;if(!okId(id))return msg('아이디는 영어 소문자·숫자 4~12자예요');if(pw.length<6)return msg('비밀번호는 6자 이상이에요');msg('잠깐만요…');try{await onGo(id,pw)}catch(e){const c=e.code||'';msg(c.includes('email-already')?'이미 있는 아이디예요':c.includes('invalid-credential')||c.includes('wrong-password')||c.includes('user-not-found')?'아이디나 비밀번호가 맞지 않아요':c.includes('too-many')?'너무 많이 시도했어요. 잠시 뒤에 다시':'안 됐어요 ('+c+')')}}}
window.acctMake=function(){acctForm('아이디 만들기','지금 기록이 이 아이디에 그대로 저장돼요.<br>폰을 바꿔도 아이디로 로그인하면 이어서 할 수 있어요.<br><b style="color:#ffd43b">비밀번호는 찾을 수 없으니 꼭 기억해 주세요</b>','아이디 만들기',async(id,pw)=>{const u=firebase.auth().currentUser;await u.linkWithCredential(firebase.auth.EmailAuthProvider.credential(EM(id),pw));localStorage.setItem('dmid',id);document.querySelectorAll('.modal').forEach(x=>x.remove());if(window.toast)toast('아이디 '+id+' 로 기록을 지켰어요')})};
window.acctLogin=function(){acctForm('아이디로 로그인','다른 폰이나 데이터를 지운 뒤에도 기록을 이어서 해요.<br>지금 이 기기의 게스트 기록은 그 아이디 기록으로 바뀌어요.','로그인',async(id,pw)=>{try{if(window.pushSave){dirty=true;await pushSave()}}catch(e){}await firebase.auth().signInWithEmailAndPassword(EM(id),pw);localStorage.setItem('dmid',id);localStorage.setItem('dmPull','1');localStorage.removeItem('dml2');localStorage.removeItem('dmname');location.reload()})};
window.acctLogout=async function(){try{if(window.pushSave){dirty=true;await pushSave()}}catch(e){}await firebase.auth().signOut();['dmid','dml2','dmname'].forEach(k=>localStorage.removeItem(k));location.reload()};
function acctRow(){if(typeof firebase==='undefined')return '';const u=firebase.apps.length&&firebase.auth().currentUser;if(!u)return '';const id=(u.email||'').endsWith('@dragon-mix.id')?u.email.split('@')[0]:(u.email||localStorage.getItem('dmid')||'');
 return `<div style="margin-top:14px;padding:12px;border-radius:12px;background:#0b1230aa"><b>계정</b> ${u.isAnonymous?'<span style="color:#ffb020">게스트 (이 기기에만 연결)</span><div style="font-size:14px;color:#aab3d6;margin:6px 0">구글 계정을 연결하면 폰을 바꿔도 이어서 할 수 있어요</div><button class="btn gold" style="width:100%" onclick="acctGoogle()">구글 계정으로 기록 지키기</button><div style="display:flex;gap:8px;margin-top:8px"><button class="btn gray" style="flex:1" onclick="acctMake()">아이디 만들기</button><button class="btn gray" style="flex:1" onclick="acctLogin()">아이디 로그인</button></div>':`<span style="color:#8ce99a">${id}</span><button class="btn gray" style="margin-left:10px;padding:4px 12px" onclick="acctLogout()">로그아웃</button>`}</div>`}
window.addEventListener('load',()=>{const _o=window.openSettings;if(!_o)return;window.openSettings=function(){_o.apply(this,arguments);const g=document.querySelector('.modal:last-child .glass');if(g)g.insertAdjacentHTML('beforeend',acctRow())}});
window.claude={use:async k=>{const r=await init();if(k==='db')return r.db;if(k==='user')return r.user;throw new Error('no '+k)}};
})();
