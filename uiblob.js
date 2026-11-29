// 이미지 가볍게: 큰 data URL을 짧은 blob 주소로 바꿔서 화면 HTML 크기를 크게 줄여요 (렉·흰 화면 방지)
(function(){
 if(typeof URL==='undefined'||!URL.createObjectURL||typeof Blob==='undefined')return;
 const orig=[];
 function toBlob(d){const i=d.indexOf(',');const mime=d.slice(5,d.indexOf(';'));const bin=atob(d.slice(i+1));const n=bin.length,u=new Uint8Array(n);for(let k=0;k<n;k++)u[k]=bin.charCodeAt(k);return URL.createObjectURL(new Blob([u],{type:mime}))}
 function conv(obj){if(!obj)return;for(const k in obj){const v=obj[k];if(typeof v==='string'&&v.length>2000&&v.startsWith('data:')&&v.indexOf(';base64,')>0){try{const b=toBlob(v);orig.push([obj,k,v]);obj[k]=b}catch(e){}}}}
 try{if(typeof UIP!=='undefined')conv(UIP);if(typeof EGGIMG!=='undefined')conv(EGGIMG);if(typeof FACE!=='undefined')conv(FACE)}catch(e){}
 if(!orig.length)return;
 // blob 주소가 막힌 환경이면 원래대로 되돌려요
 const t=new Image();let done=false;
 t.onload=()=>{if(done)return;done=true;orig.length=0};
 t.onerror=()=>{if(done)return;done=true;const M={};orig.forEach(([o,k,v])=>{M[o[k]]=v;o[k]=v});orig.length=0;try{document.querySelectorAll('style').forEach(st=>{let x=st.textContent,ch=false;if(x.indexOf('blob:')<0)return;x=x.replace(/blob:[^)"'\s]+/g,m=>{if(M[m]){ch=true;return M[m]}return m});if(ch)st.textContent=x})}catch(e){}try{if(typeof go==='function'&&typeof SCENE!=='undefined')go(SCENE,undefined,true)}catch(e){}};
 t.src=orig[0][0][orig[0][1]];
 setTimeout(()=>{if(!done)t.onerror()},4000);
})();
