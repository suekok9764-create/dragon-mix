// 이미지 가볍게: 큰 data URL을 필요할 때만 짧은 blob 주소로 바꿔요 (시작 렉·화면 렉·흰 화면 방지)
(function(){
 if(typeof URL==='undefined'||!URL.createObjectURL||typeof Blob==='undefined')return;
 let ok=true;const made={};
 function toBlob(d){const i=d.indexOf(',');const mime=d.slice(5,d.indexOf(';'));const bin=atob(d.slice(i+1));const n=bin.length,u=new Uint8Array(n);for(let k=0;k<n;k++)u[k]=bin.charCodeAt(k);return URL.createObjectURL(new Blob([u],{type:mime}))}
 function lazy(obj){if(!obj)return;for(const k of Object.keys(obj)){const v=obj[k];if(typeof v!=='string'||v.length<2000||!v.startsWith('data:')||v.indexOf(';base64,')<0)continue;
  let b=null;Object.defineProperty(obj,k,{configurable:true,enumerable:true,get(){if(!ok)return v;if(!b){try{b=toBlob(v);made[b]=v}catch(e){return v}}return b},set(nv){Object.defineProperty(obj,k,{value:nv,writable:true,configurable:true,enumerable:true})}})}}
 try{if(typeof UIP!=='undefined')lazy(UIP);if(typeof EGGIMG!=='undefined')lazy(EGGIMG);if(typeof FACE!=='undefined')lazy(FACE)}catch(e){}
 // blob 주소가 막힌 환경이면 원래 방식으로 되돌려요
 const tiny='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
 let tb;try{tb=toBlob(tiny)}catch(e){ok=false;return}
 const t=new Image();let done=false;
 t.onload=()=>{done=true};
 t.onerror=()=>{if(done)return;done=true;ok=false;try{document.querySelectorAll('style').forEach(st=>{let x=st.textContent;if(x.indexOf('blob:')<0)return;let ch=false;x=x.replace(/blob:[^)"'\s]+/g,m=>{if(made[m]){ch=true;return made[m]}return m});if(ch)st.textContent=x})}catch(e){}try{if(typeof go==='function'&&typeof SCENE!=='undefined')go(SCENE,undefined,true)}catch(e){}};
 t.src=tb;setTimeout(()=>{if(!done)t.onerror()},4000);
})();
