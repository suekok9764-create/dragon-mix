// Firebase 연결 · Claude 아티팩트의 claude.use('db'/'user')를 그대로 흉내 내요
(function(){
const cfg={apiKey:"AIzaSyB7pZRRnZO2UZdmFFK8McZn9LFCBdX0BuY",authDomain:"dragon-mix-3c1f9.firebaseapp.com",projectId:"dragon-mix-3c1f9",storageBucket:"dragon-mix-3c1f9.firebasestorage.app",messagingSenderId:"720613338334",appId:"1:720613338334:web:16602ede30aca628cb264f"};
let ready=null,NAMES={};
function askName(){return new Promise(res=>{const m=document.createElement('div');m.className='modal';m.style.zIndex=99;
 m.innerHTML=`<div class="glass pop" style="width:460px;padding:26px;text-align:center"><b style="font-size:24px">연구소장 이름을 정해 주세요</b><div style="color:#aab3d6;margin:8px 0 14px">채팅과 친구 목록에 보여요 · 2~10글자</div><input id="nmin" maxlength="10" style="width:100%;font-size:22px;padding:10px 14px;border-radius:12px;border:0;font-family:inherit;text-align:center"><button class="btn gold" style="width:100%;margin-top:14px;font-size:20px" id="nmok">시작하기</button></div>`;
 (document.getElementById('game')||document.body).appendChild(m);const i=m.querySelector('#nmin');i.focus();
 m.querySelector('#nmok').onclick=()=>{const v=(i.value||'').trim();if(v.length<2){i.style.boxShadow='0 0 0 3px #ff6b6b';return}m.remove();res(v)}})}
function init(){if(ready)return ready;ready=(async()=>{firebase.initializeApp(cfg);const auth=firebase.auth();const db=firebase.firestore();
 if(!auth.currentUser){await new Promise(r=>{const u=auth.onAuthStateChanged(x=>{u();r(x)})})}
 if(!auth.currentUser)await auth.signInAnonymously();const uid=auth.currentUser.uid;
 try{const n=await db.doc('names/'+uid).get();let nm=n.exists&&n.data().name;if(!nm){nm=localStorage.getItem('dmname')||await askName();await db.doc('names/'+uid).set({name:nm,t:Date.now()})}localStorage.setItem('dmname',nm);NAMES[uid]={name:nm}}catch(e){console.warn('name',e)}
 const user={id:async()=>uid,profiles:async(ids)=>{const out={};await Promise.all([...new Set(ids)].filter(Boolean).map(async id=>{if(NAMES[id]){out[id]=NAMES[id];return}try{const d=await db.doc('names/'+id).get();if(d.exists){NAMES[id]={name:d.data().name};out[id]=NAMES[id]}}catch(e){}}));return out},
  rename:async(nm)=>{await db.doc('names/'+uid).set({name:nm,t:Date.now()});NAMES[uid]={name:nm};localStorage.setItem('dmname',nm)}};
 return {db,user}})();return ready}
window.claude={use:async k=>{const r=await init();if(k==='db')return r.db;if(k==='user')return r.user;throw new Error('no '+k)}};
})();
