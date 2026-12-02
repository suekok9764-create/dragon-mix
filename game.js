// ===== 드래곤 믹스 연구소 · 2채널 =====
const ST=['체력','물공','물방','마공','마방','속도'];
const STC={체력:'#FF5A5A',물공:'#FF8A2A',물방:'#4D9BFF',마공:'#B56CFF',마방:'#2ED3A6',속도:'#5BE36B'};
const AC={불:'#FF5A3C',물:'#3BA4FF',풀:'#4CD964',바람:'#3FE0D0',바위:'#C8955A',전기:'#FFD43B',빛:'#FFE9A3',어둠:'#B18CFF'};
const AD={불:'#B3261E',물:'#1460B8',풀:'#1F8A3A',바람:'#0B8C86',바위:'#7A5230',전기:'#B08900',빛:'#B8861B',어둠:'#5B2BB5'};
const STARS=['1성 일반','2성 고급','3성 희귀','4성 영웅','4성 영웅+','5성 전설','5성 전설+','6성 신화','6성 신화+','7성 태초'];
const SC={'1성 일반':'#D9DDE3','2성 고급':'#5FD17A','3성 희귀':'#4DA3FF','4성 영웅':'#B983FF','4성 영웅+':'#9B5CFF','5성 전설':'#FFD35C','5성 전설+':'#FFA62B','6성 신화':'#FF5A5A','6성 신화+':'#E0183C','7성 태초':'#7DF5D6'};
const SN={'1성 일반':'★1','2성 고급':'★2','3성 희귀':'★3','4성 영웅':'★4','4성 영웅+':'★4+','5성 전설':'★5','5성 전설+':'★5+','6성 신화':'★6','6성 신화+':'★6+','7성 태초':'★7'};
const SL=s=>s.split(' ')[1];
const G=['F','E','D','C','B','A','S','S+','SS','SS+','SSS'];
const GC={F:'#8E959C',E:'#A9784A',D:'#37B24D',C:'#15AABF',B:'#4D8DFF',A:'#9B6BFF',S:'#FF8A1F','S+':'#FF4545',SS:'#F7559B','SS+':'#F2B705',SSS:'rb'};
const PER_BAND=[[.70,.79,8],[.79,.85,11],[.85,.91,14],[.91,.97,17],[.97,1.03,21],[1.03,1.09,13],[1.09,1.14,7],[1.14,1.18,4],[1.18,1.22,2.7],[1.22,1.26,1.6],[1.26,1.30,.7]];
const COMP=[.86,.895,.93,.965,1.0,1.05,1.08,1.11,1.14,1.17];
const TW={1:[26,25,19,13,8,5,2.4,.9,.4,.2,.1],4:[15,20,21,17,12,8,4,1.6,.8,.4,.2],5:[12,16,19,19,14,10,5,2.5,1.4,.7,.4],6:[7,11,16,19,18,13,7,4,2.5,1.5,1]};
const tierW=t=>{const n=+t[0];return n<=3?TW[1]:n===4?TW[4]:n===5?TW[5]:TW[6]};
const GM={F:.90,E:.92,D:.945,C:.97,B:1,A:1.03,S:1.06,'S+':1.08,SS:1.10,'SS+':1.12,SSS:1.14};
const BASE6=['불','물','풀','바람','바위','전기'];
// Natural roll totals: unique 1%, triple 4.5%, dual 49.5%, single 45%.
const PERS=[
  ['초연한','유일',.25,{체력:9,물공:9,물방:9,마공:9,마방:9,속도:9}],
  ['결연한','유일',.25,{체력:9,물공:9,물방:9,마공:9,마방:9,속도:9}],
  ['자유로운','유일',.25,{체력:9,물공:9,물방:9,마공:9,마방:9,속도:9}],
  ['위엄 있는','유일',.25,{체력:9,물공:9,물방:9,마공:9,마방:9,속도:9}],
  ['담대한','삼중',.45,{체력:9,물방:9,마방:9}],
  ['거침없는','삼중',.45,{물공:9,마공:9,속도:9}],
  ['든든한','삼중',.45,{물방:11,체력:9,물공:9}],
  ['헌신적인','삼중',.45,{마방:11,체력:9,속도:9}],
  ['집요한','삼중',.45,{물공:11,체력:9,속도:9}],
  ['통찰력 있는','삼중',.45,{마공:11,마방:9,속도:9}],
  ['냉철한','삼중',.45,{물공:11,마공:9,마방:9}],
  ['창의적인','삼중',.45,{마공:11,체력:9,물방:9}],
  ['유연한','삼중',.45,{속도:11,물방:9,마방:9}],
  ['낙천적인','삼중',.45,{체력:11,마공:9,속도:9}],
  ['매서운','복합',2.475,{물공:12,속도:8}],
  ['영악한','복합',2.475,{마공:12,속도:8}],
  ['저돌적인','복합',2.475,{속도:12,물공:8}],
  ['기민한','복합',2.475,{속도:12,마공:8}],
  ['용맹한','복합',2.475,{물공:12,물방:8}],
  ['치밀한','복합',2.475,{마공:12,마방:8}],
  ['끈질긴','복합',2.475,{체력:12,물방:8}],
  ['차분한','복합',2.475,{마방:12,체력:8}],
  ['빈틈없는','복합',2.475,{물방:12,속도:8}],
  ['침착한','복합',2.475,{마방:12,속도:8}],
  ['온화한','복합',2.475,{체력:12,마방:8}],
  ['우직한','복합',2.475,{물방:12,체력:8}],
  ['폭력적인','복합',2.475,{물공:10,마공:10}],
  ['소심한','복합',2.475,{물방:10,마방:10}],
  ['호전적인','복합',2.475,{물공:12,체력:8}],
  ['호기심 많은','복합',2.475,{마공:12,체력:8}],
  ['경계심 많은','복합',2.475,{물방:12,마공:8}],
  ['단호한','복합',2.475,{물공:12,마방:8}],
  ['활발한','복합',2.475,{속도:12,체력:8}],
  ['신중한','복합',2.475,{마방:12,물방:8}],
  ['강인한','단일',7.5,{체력:18}],
  ['예리한','단일',7.5,{물공:18}],
  ['굳건한','단일',7.5,{물방:18}],
  ['영리한','단일',7.5,{마공:18}],
  ['의연한','단일',7.5,{마방:18}],
  ['날렵한','단일',7.5,{속도:18}]
];
const PTB8={단일:'#adb5bd',복합:'#4dabf7',삼중:'#b197fc',유일:'#ffd43b'};
const PERS_INHERIT={same:30,first:10,second:5};
const PERS_TIER_FACTOR={단일:1,복합:1,삼중:.5,유일:.25};
const MIX={
 '1x1': [60, 40, 0, 0, 0, 0],
 '1x2': [50, 45, 5, 0, 0, 0],
 '1x3': [15, 65, 20, 0, 0, 0],
 '1x3+': [12, 65, 23, 0, 0, 0],
 '2x1': [50, 45, 5, 0, 0, 0],
 '2x2': [0, 70, 30, 0, 0, 0],
 '2x3': [0, 47, 52, 1, 0, 0],
 '2x3+': [0, 44, 54.5, 1.5, 0, 0],
 '2x4': [0, 24, 72.5, 3, 0.5, 0],
 '2x4+': [0, 15, 80.25, 4, 0.75, 0],
 '3x1': [15, 65, 20, 0, 0, 0],
 '3x2': [0, 47, 52, 1, 0, 0],
 '3x3': [0, 0, 93.95, 5, 1, 0.05],
 '3x3+': [0, 0, 92.75, 6, 1.1, 0.15],
 '3x4': [0, 0, 90.98, 7.5, 1.3, 0.22],
 '3x4+': [0, 0, 90.35, 8, 1.4, 0.25],
 '3+x1': [10, 65, 25, 0, 0, 0],
 '3+x2': [0, 41.5, 56.5, 2, 0, 0],
 '3+x3': [0, 0, 91.6, 7, 1.2, 0.2],
 '3+x3+': [0, 0, 87.5, 10, 2, 0.5],
 '3+x4': [0, 0, 80.45, 15, 4, 0.55],
 '3+x4+': [0, 0, 75.35, 18, 6, 0.65],
 '4x2': [0, 24, 72.5, 3, 0.5, 0],
 '4x3': [0, 0, 90.98, 7.5, 1.3, 0.22],
 '4x3+': [0, 0, 77.4, 17, 5, 0.6],
 '4x4': [0, 0, 0, 92.4, 7, 0.6],
 '4x4+': [0, 0, 0, 87.2, 12, 0.8],
 '4+x2': [0, 15, 80.25, 4, 0.75, 0],
 '4+x3': [0, 0, 90.35, 8, 1.4, 0.25],
 '4+x3+': [0, 0, 72.3, 20, 7, 0.7],
 '4+x4': [0, 0, 0, 85.1, 14, 0.9],
 '4+x4+': [0, 0, 0, 82, 17, 1]
};
const MIXSTAR=['1성 일반','2성 고급','3성 희귀','4성 영웅','4성 영웅+','5성 전설'];
const SCODE={'1성 일반':'1','2성 고급':'2','3성 희귀':'3','4성 영웅':'4','4성 영웅+':'4+'};
const NEST={'1성 일반':1,'2성 고급':1,'3성 희귀':2,'4성 영웅':3,'4성 영웅+':3};
const AFF={불:{풀:1.2,바람:1.2,물:.8,바위:.8},물:{불:1.2,바위:1.2,풀:.8,전기:.8},풀:{물:1.2,전기:1.2,불:.8,바람:.8},바람:{풀:1.2,바위:1.2,불:.8,전기:.8},바위:{불:1.2,전기:1.2,물:.8,바람:.8},전기:{물:1.2,바람:1.2,풀:.8,바위:.8},빛:{어둠:1.5},어둠:{빛:1.5}};
const aff=(a,b)=>{if((a==='빛'||a==='어둠')&&b!=='빛'&&b!=='어둠')return 1.2;return (AFF[a]&&AFF[a][b])||1};
const CH=[{n:'새싹 정원',a:['풀'],boss:'새순마루',stars:[['1성 일반',70],['2성 고급',30]]},{n:'물안개 나루',a:['물'],boss:'너울마루',stars:[['1성 일반',40],['2성 고급',50],['3성 희귀',10]]},{n:'잿불 고개',a:['불'],boss:'불티마루',stars:[['2성 고급',50],['3성 희귀',50]]}];
const CH1LV=[1,2,3,5,7,9,12,15,19,25];
const ENEMY_MULT=.82;
const byId={};DR.forEach(d=>byId[d.id]=d);const byName={};DR.forEach(d=>byName[d.n]=d);
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=Math.random,pick=a=>a[Math.floor(rnd()*a.length)];
const wpick=(arr)=>{let t=arr.reduce((s,x)=>s+x[1],0),r=rnd()*t;for(const x of arr){if((r-=x[1])<0)return x[0]}return arr[arr.length-1][0]};
const fmt=n=>Math.round(n).toLocaleString('ko-KR');
const img=id=>`img/${id}.webp`;const USE_T=/github\.io$|^localhost$|^127\./.test(location.hostname);const imgT=id=>USE_T&&/^D\d+$/.test(id)?`img/t/${id}.webp`:img(id);
const TMUL={'1성 일반':1,'2성 고급':1.07,'3성 희귀':1.14,'4성 영웅':1.24,'4성 영웅+':1.28,'5성 전설':1.38,'5성 전설+':1.42,'6성 신화':1.52,'6성 신화+':1.56,'7성 태초':1.66};
function isz(sp,base,maxW,maxH){const m=(typeof IMGM!=='undefined'&&IMGM[sp.id])||[600,560,160000];const k=base*TMUL[sp.t]/(Math.pow(Math.max(m[0],m[1]),.7)*Math.pow(Math.sqrt(m[2]),.3));let w=m[0]*k,h=m[1]*k;const f=Math.min(1,maxW/w,maxH/h);return `width:${Math.round(w*f)}px;height:${Math.round(h*f)}px`}
const ELEMENT_STONES={불:'fire',물:'water',풀:'grass',바람:'wind',바위:'rock',전기:'elec',빛:'light',어둠:'dark',전체:'all'};
function ai(element, size=24) {
  if (!Object.hasOwn(ELEMENT_STONES,element)) return '';
  return `<img class="aem" src="img/elements/${ELEMENT_STONES[element]}.webp" width="${size}" height="${size}" alt="${element==='전체'?'속성 전체':element+' 속성'}" style="width:${size}px;height:${size}px">`;
}
let gr=(g,s=24)=>{const c=GC[g];const bg=c==='rb'?'linear-gradient(135deg,#ff5f6d,#ffc371,#47e891,#3fa7ff,#b06bff)':`linear-gradient(180deg,${c},${c}cc)`;return `<span class="gr" style="min-width:${s}px;height:${s}px;font-size:${Math.round(s*.5)}px;background:${bg}">${g}</span>`};
const SNUM=t=>+t[0];const sc=(t,big)=>{const n=SNUM(t),plus=t.includes('+'),c=SC[t];return `<span class="sc" style="background:linear-gradient(180deg,${c},${c}bb);font-size:${big?17:14}px;padding:${big?'3px 11px':'2px 8px'};border-radius:9px;color:#140c00;box-shadow:0 0 0 2px #0006,0 0 ${n>=5?12:6}px ${c}${n>=5?'cc':'77'}"><span style="letter-spacing:-2px;font-size:${big?14:11}px;vertical-align:1px">${'★'.repeat(Math.min(n,7))}</span>${plus?'<b style="margin-left:1px">+</b>':''} ${SL(t)}</span>`};
const ico=c=>`<i class="ico" style="background:radial-gradient(circle at 35% 30%,#fff8,${c} 55%,${c}88)"></i>`;

// ===== 개체 =====
function rollStat(minIdx=0,maxIdx=10,center=1,w){let arr=PER_BAND.map((b,i)=>[i,i<=maxIdx?(w?w[i]:b[2]):0]);const i=Math.max(minIdx,wpick(arr));const b=PER_BAND[i];return Math.min(1.3,(b[0]+rnd()*(b[1]-b[0]))*center)}
let statGrade=r=>{for(let i=PER_BAND.length-1;i>=0;i--)if(r>=PER_BAND[i][0]-1e-9)return G[i];return 'F'};
function compGrade(sp,r){const w=[.25,1,1,1,1,1];let a=0,b=0;for(let i=0;i<6;i++){a+=sp.l[i]*r[i]*w[i];b+=sp.l[i]*w[i]}const x=a/b;let k=0;while(k<COMP.length&&x>=COMP[k])k++;return G[k]}
const LOWT=t=>['1성 일반','2성 고급','3성 희귀'].includes(t);
const growthGrade=(c,sp)=>{const cap=sp&&LOWT(sp.t)?5:6;return G.indexOf(c)>cap?G[cap]:c};
const GROW=[.86,.895,.93,.965,1.0,1.05];
function growthFrom(sp,r){const w=[.25,1,1,1,1,1];let a=0,b=0;for(let i=0;i<6;i++){a+=sp.l[i]*r[i]*w[i];b+=sp.l[i]*w[i]}const x=a/b;let k=0;while(k<GROW.length&&x>=GROW[k])k++;if(LOWT(sp.t))k=Math.min(k,5);return G[k]}
function rollPers(sp,inherit){
 if(!/^[4-7]/.test(sp.t))return null;
 for(const [name,base] of inherit||[]){
  if(name && rnd()*100<base*(PERS_TIER_FACTOR[persTier(name)]||1))return name;
 }
 return wpick(PERS.map(p=>[p[0],p[2]]));
}
function makeEgg(sid,opt={}){const sp=byId[sid];const r=ST.map((_,i)=>rollStat(opt.floor?opt.floor[i]:0,opt.cap??10,opt.center||1,tierW(sp.t)));const comp=compGrade(sp,r);
 return {eid:'e'+Date.now().toString(36)+Math.floor(rnd()*1e6).toString(36),sid,r,comp,g:growthFrom(sp,r),pers:rollPers(sp,opt.inherit),from:opt.from||'mix',parents:opt.parents||null,dur:opt.dur??hatchMin(sp)}}
function hatchMin(sp){const m=sp.h.match(/(?:(\d+)시간)?\s*(?:(\d+)분)?/);return ((+m[1]||0)*60+(+m[2]||0))||30}
function persBonus(p){const x=PERS.find(q=>q[0]===p);return x?x[3]:{}}
function growth(d){const sp=byId[d.sid],pb=persBonus(d.pers);return ST.map((s,i)=>sp.g[i]*GM[d.g]*(1+(d.r[i]-1)/2)+sp.g[i]*(pb[s]||0)/100)}
function ensureAcc(d){if(!d.uid||d.accLv===d.lv&&d.acc)return;const gw=growth(d);d.acc=gw.map(v=>v*(d.lv-1));d.accLv=d.lv}
function stats(d,lv=d.lv){const sp=byId[d.sid],gw=growth(d);if(d.uid&&lv===d.lv){ensureAcc(d);return ST.map((s,i)=>sp.l[i]*d.r[i]+d.acc[i])}return ST.map((s,i)=>sp.l[i]*d.r[i]+(lv-1)*gw[i])}
function levelUp(d){ensureAcc(d);const gw=growth(d);d.acc=d.acc.map((a,i)=>a+gw[i]*(.94+rnd()*.12));d.lv++;d.accLv=d.lv}
function initStat(d){const sp=byId[d.sid];return ST.map((s,i)=>Math.round(sp.l[i]*d.r[i]))}
function measured(d){ensureAcc(d);return d.lv>1?d.acc.map(a=>a/(d.lv-1)):null}
function gradeOfRatio(r){let g='F';for(const k of G){if(GM[k]!==undefined&&r>=GM[k]-1e-9)g=k}return g}
function liveGrades(d,acc,lv){const sp=byId[d.sid];if(lv<=1)return null;const m=acc.map(a=>a/(lv-1));const per=m.map((v,i)=>gradeOfRatio(v/sp.g[i]));const pw=a=>a[0]/4+a.slice(1).reduce((p,q)=>p+q,0);return {m,per,tot:gradeOfRatio(pw(m)/pw(sp.g))}}
const power=s=>s[0]/4+s[1]+s[2]+s[3]+s[4]+s[5];
const needExp=L=>Math.round(40*Math.pow(L,2.6));

// ===== 저장 =====
let S=null,DB=null,USER=null,MYID=null,saveTimer=null,dirty=false;
function fresh(){return {v:1,gv:2,gold:5000,coin:10,hour:10,nest:5,gnest:0,dragons:[],eggs:[],slots:[null,null,null,null,null],party:[],dex:{},prog:{},quest:0,mixRewardPoints:0,cnt:{hatch:0,mix:0,clear:0,reg:0,capture:0},lab:{lv:1,exp:0},last:Date.now(),started:false,auto:false,speed:1,cur:null}}
let LSFAILT=0;function save(now){dirty=true;S.last=Date.now();try{localStorage.setItem('dml2',JSON.stringify(S))}catch(e){if(Date.now()-LSFAILT>600000){LSFAILT=Date.now();try{toast('이 기기 저장 공간이 가득 찼어요 · 서버에는 계속 저장돼요')}catch(x){}}}
 clearTimeout(saveTimer);saveTimer=setTimeout(pushSave,now?300:4000)}
let SYNCED=false;
// 저장 크기 줄이기: 1MB 넘으면 서버(파이어스토어)가 저장을 거부해서, 큰 기록은 압축해서 저장
async function packSave(o){const raw=JSON.stringify(o);if(raw.length<700000||typeof CompressionStream==='undefined')return {json:raw};
 const u=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());let b='';for(let i=0;i<u.length;i+=8192)b+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return {z:btoa(b)}}
// 1MB 벽 없애기: 큰 기록은 여러 칸(문서)으로 나눠 저장 · a/b 두 벌을 번갈아 써서 쓰는 도중에도 이전 벌이 온전히 남음
async function writeBig(name,obj,t){const pk=await packSave(obj);const kind=pk.z!==undefined?'z':'json',str=pk[kind];const col=DB.collection('data/users/'+MYID);
 if(str.length<=900000){await col.doc(name).set({[kind]:str,t});return}
 const CH=800000,N=Math.ceil(str.length/CH);let prev='';try{prev=localStorage.getItem('dmSet_'+name)||''}catch(e){}const set=prev==='a'?'b':'a';
 for(let i=0;i<N;i++)await col.doc(name+'_'+set+i).set({d:str.slice(i*CH,(i+1)*CH),t});
 await col.doc(name).set({chunks:N,set,kind,name,t});try{localStorage.setItem('dmSet_'+name,set)}catch(e){}}
async function unpackSave(d){if(!d)return null;
 if(d.chunks){const col=DB.collection('data/users/'+MYID);const parts=await Promise.all(Array.from({length:d.chunks},(_,i)=>col.doc(d.name+'_'+d.set+i).get()));const str=parts.map(p=>{const x=p.data?p.data():p;return x&&x.d||''}).join('');return unpackSave({[d.kind]:str})}
 if(d.z){const b=atob(d.z),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).text())}if(d.json)return JSON.parse(d.json);return null}
let SAVEFAILT=0;
async function pushSave(){if(!DB||!MYID||!dirty||!SYNCED)return;dirty=false;const t=Date.now();try{await writeBig('save',S,t);try{localStorage.setItem('dmSyncT',String(t))}catch(x){}await pushProfile()}catch(e){dirty=true;console.warn(e);if(Date.now()-SAVEFAILT>600000){SAVEFAILT=Date.now();try{toast('서버 저장이 안 됐어요 · 이 기기 기록은 남아 있어요')}catch(x){}}}}
async function pushProfile(){if(!DB||!MYID)return;const {best,party,partner}=localProfile();
 try{await DB.doc('profiles/'+MYID).set({lab:S.lab.lv,best,party,partner,avatar:S.avatar||null,dex:S.dex,pw:best.reduce((a,b)=>a+b.pw,0),etw:S.etw?S.etw.wf:0,etwk:S.etw?S.etw.week:0,t:Date.now()})}catch(e){console.warn(e)}}
function bestFour(){return [...S.dragons].sort((a,b)=>power(stats(b))-power(stats(a))).slice(0,4)}

// ===== 화면 =====
let SCENE='main';
function go(name,arg,quiet){SCENE=name;stopBattle();const f=SCENES[name];$('#game').innerHTML=`<div class="scene" ${quiet?'style="animation:none"':''}>${f.html(arg)}</div>${hud(name)}`;f.after&&f.after(arg);renderChat()}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;$('#game').appendChild(e);setTimeout(()=>e.remove(),2500)}
let ROT=false,SCL=1;function gdel(dx,dy){return ROT?[dy/SCL,-dx/SCL]:[dx/SCL,dy/SCL]}
function usesTouchLayout(){return !matchMedia('(pointer:fine)').matches && ('ontouchstart' in window || navigator.maxTouchPoints>0)}
function fit(){const W=innerWidth,H=innerHeight,port=H>W*1.1&&usesTouchLayout();const k=port?Math.min(H/1280,W/720):Math.min(W/1280,H/720);ROT=port;SCL=k;$('#game').style.transform=port?`rotate(90deg) scale(${k})`:`scale(${k})`}
let triedFS=false;addEventListener('pointerdown',()=>{if(triedFS||!usesTouchLayout())return;triedFS=true;try{const r=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(r&&r.then)r.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{})}catch(e){}},{once:false});
addEventListener('orientationchange',()=>setTimeout(fit,200));
addEventListener('resize',fit);

function topbar(){const pw=bestFour().reduce((a,d)=>a+power(stats(d)),0);
 return `<div style="position:absolute;left:14px;top:10px;display:flex;align-items:center;gap:10px;z-index:6">
<button onclick="go('friends')" style="width:54px;height:54px;border-radius:16px;background:url(${imgT(S.party[0]?byUid(S.party[0]).sid:'D001')}) center/140% no-repeat,radial-gradient(#fff6,#4dabf7);box-shadow:0 0 0 2px #fff9,0 4px 10px #0008"></button>
<div><div class="out" style="font-weight:900;font-size:16px">나의 연구소</div><div style="display:flex;align-items:center;gap:6px;margin-top:3px"><span class="sc" style="background:linear-gradient(#7df5d6,#2bbf9a)">연구소장 Lv.${S.lab.lv}</span>
<div style="width:90px;height:6px;border-radius:3px;background:#0009"><div style="width:${Math.min(100,S.lab.exp/labNeed()*100)}%;height:6px;border-radius:3px;background:#7df5d6"></div></div></div>
<div class="out" style="font-size:14px;color:#ffe38a;font-weight:800;margin-top:2px">최강 편성 전투력 ${fmt(pw)}</div></div></div>
<div style="position:absolute;right:14px;top:12px;display:flex;gap:6px;align-items:center;z-index:6">
<span class="pill">${ico('#f2b705')}${fmt(S.gold)}</span><span class="pill">${ico('#4da3ff')}${S.coin}</span><span class="pill" title="모래시계">${ico('#ff9f43')}${S.hour}</span><span class="pill" title="둥지">${ico('#5fd17a')}${S.nest}</span>${S.gnest?`<span class="pill">${ico('#ffd43b')}황금 ${S.gnest}</span>`:''}
<button class="btn gray" style="padding:8px 12px;font-size:15px" onclick="go('friends')">친구</button><button class="btn gray" style="padding:8px 12px;font-size:15px" onclick="openSettings()">설정</button></div>`}
function openSettings(){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="glass pop" style="width:460px;padding:24px"><div style="display:flex;align-items:center"><b style="font-size:22px">설정</b><button class="btn gray" style="margin-left:auto;padding:6px 12px" onclick="closeModal()">닫기</button></div>
</div>`;$('#game').appendChild(m)}
function askReset(){closeModal();confirmBox('정말 처음부터 다시 할까요?<br>모든 기록이 지워져요.',async()=>{S=fresh();S.last=Date.now();try{localStorage.setItem('dml2',JSON.stringify(S))}catch(e){}dirty=true;await pushSave();if(DB&&MYID){try{await DB.doc('profiles/'+MYID).set({lab:1,best:[],dex:{},pw:0,t:Date.now()})}catch(e){}}MIXP={a:null,b:null,pickFor:null};SEL=null;go('main');toast('처음부터 다시 시작해요!')})}
function hud(name){return name==='main'?'':''}
const labNeed=()=>S.lab.lv>=100?Infinity:S.lab.lv>=41?40000:Math.round(100*Math.pow(S.lab.lv,1.8));
function labExp(x){S.lab.exp+=x;while(S.lab.exp>=labNeed()){S.lab.exp-=labNeed();S.lab.lv++;if(typeof labReward==='function')labReward(S.lab.lv);toast(`연구소장 Lv.${S.lab.lv}! ${S.lab.lv===5?'×2 배속 해금':S.lab.lv===15?'×3 배속 해금':''}`)}}
const byUid=u=>S.dragons.find(d=>d.uid===u);

// ===== 가이드 퀘스트 =====
const QUESTS=[['알 하나 부화하기',s=>s.cnt.hatch>=1,{hour:5}],['남은 알 모두 부화하기',s=>s.cnt.hatch>=4,{nest:2}],['파티 4마리 확인하기 (내 드래곤)',s=>s.party.length>=4,{gold:2000}],['1장 1스테이지 클리어',s=>s.prog['1-1'],{nest:2}],['첫 믹스 하기',s=>s.cnt.mix>=1,{hour:5}],['믹스한 알 부화하기',s=>s.cnt.hatch>=5,{gnest:1}],['1장 3스테이지 클리어',s=>s.prog['1-3'],{gold:3000}],['도감에 1마리 등록',s=>s.cnt.reg>=1,{coin:5}],['1장 5스테이지 클리어',s=>s.prog['1-5'],{nest:3}],['드래곤 1마리 포획',s=>s.cnt.capture>=1,{hour:10}],['믹스 5번 하기',s=>s.cnt.mix>=5,{gnest:1}],['3성 이상 1마리 얻기',s=>s.dragons.some(d=>STARS.indexOf(byId[d.sid].t)>=2),{gold:5000}],['1장 보스 새순마루 잡기',s=>s.prog['1-10'],{coin:10,gnest:1}],['4성 이상 1마리 얻기',s=>s.dragons.some(d=>STARS.indexOf(byId[d.sid].t)>=3),{nest:5}],['2장 보스 너울마루 잡기',s=>s.prog['2-10'],{coin:10,hour:20}]];
function questCheck(){let q=QUESTS[S.quest];if(q&&q[1](S)){for(const k in q[2])S[k]+=q[2][k];toast(`가이드 완료! 보상: ${rewardText(q[2])}`);S.quest++;save();if(SCENE==='main')go('main')}}
const RN={gold:'골드',hour:'모래시계',nest:'둥지',gnest:'황금 둥지',coin:'연구 코인'};
const rewardText=r=>Object.entries(r).map(([k,v])=>`${RN[k]} ${v}`).join(' · ');

// ===== 메인 =====
const SCENES={};
const UI=n=>(typeof UIP!=='undefined'&&UIP[n])||`ui/${n}.webp`;
function fishExp(){let c=1,k=1;for(let ch=1;ch<=CH.length;ch++)for(let st=1;st<=10;st++)if(S.prog[`${ch}-${st}`]){c=ch;k=st}return Math.round(stageExp(c,k)*.25)}
// ===== 낚시터 =====
const FG=['일반','고급','희귀','영웅','전설','신화','태초'];
const FGC={일반:'#d9dde3',고급:'#5fd17a',희귀:'#4da3ff',영웅:'#b983ff',전설:'#ffd35c',신화:'#ff5a5a',태초:'#7df5d6'};
const FEXP={일반:500,고급:1500,희귀:5000,영웅:20000,전설:80000,신화:320000,태초:1600000};
const FPROB={1:[85,14,1,0,0,0,0],2:[85,14,1,0,0,0,0],3:[72,22,5.5,.5,0,0,0],4:[72,22,5.5,.5,0,0,0],5:[58,28,10,3.5,.5,0,0],6:[51.998,30,12,5,.9,.1,.002],7:[45,32,15,6,1.6,.395,.005],8:[40.29,32,17,8,2.4,.3,.01],9:[33.57,33,20,10,3,.4,.03],10:[29.3,32,22,12,4,.5,.2]};
const FITEM=[['쓰레기',43],['진주',30],['큰진주',10],['모래시계 조각',7],['오리하르콘 조각',4],['흑진주',3],['모래시계',2],['둥지',1]];
const FICO={쓰레기:'🥫',진주:'⚪',큰진주:'🫧','모래시계 조각':'⏳','오리하르콘 조각':'🔷',흑진주:'⚫',모래시계:'⌛',둥지:'🪺','태고의 비늘':'🐉'};
const RODUP={2:[5000,0],3:[15000,0],4:[40000,0],5:[100000,1],6:[200000,3],7:[400000,6],8:[700000,10],9:[1200000,20],10:[2000000,40]};
const NETCAP0=100;function netCap(){return (S&&S.fish&&S.fish.cap)||100}
const catchSec=lv=>60-(lv-1)*40/9;
function pickW(arr){let r=Math.random()*arr.reduce((a,x)=>a+x[1],0);for(const x of arr){r-=x[1];if(r<0)return x[0]}return arr[0][0]}
function fishInit(){if(!S.fish)S.fish={rod:1,t:Date.now(),n:0,f:{},it:{},log:[],on:false};if(!S.fishInv)S.fishInv={};if(!S.items)S.items={};if(S.net){delete S.net}return S.fish}
function rollCatch(){const F=S.fish;if(Math.random()<.00002)return ['item','태고의 비늘'];if(Math.random()<.7){const p=FPROB[F.rod];return ['fish',pickW(FG.map((g,i)=>[g,p[i]]))]}return ['item',pickW(FITEM)]}
const FSELL=[['쓰레기',0],['진주',100],['큰진주',800]];
function fishSync(){const F=fishInit();const sec=catchSec(F.rod)*1000;if(F.on===false){F.t=Date.now();return []}let k=Math.floor((Date.now()-F.t)/sec);if(k<=0)return [];const got=[];let used=0;
 for(;used<k;used++){if((S.bait||0)<=0)break;if(F.n>=netCap()){let sold=false;if(S.lab.lv>=20){for(const [nm,pr] of FSELL)if(F.it[nm]>0){F.it[nm]--;if(!F.it[nm])delete F.it[nm];F.n--;S.gold+=pr;sold=true;break}}if(!sold)break}
  S.bait--;const [ty,nm]=rollCatch();const bx=ty==='fish'?F.f:F.it;bx[nm]=(bx[nm]||0)+1;F.n++;got.push([ty,nm]);F.log.unshift([ty,nm]);if(ty==='fish'&&FG.indexOf(nm)>=3)F.alert=1}
 F.log=F.log.slice(0,12);F.t=used<k?Date.now():F.t+k*sec;if(F.n>=netCap()&&!F.fullMsg){F.fullMsg=1;setTimeout(()=>toast('🪝 어망이 가득 찼어요! 끌어올려 주세요'),50)}save();return got}
function netSync(){return fishSync(),S.fish.n}
function fishIco(g,sz=40){return `<img class="fimg" src="${UI('fish'+(FG.indexOf(g)+1))}" style="width:${sz}px;height:${sz}px">`}
const FIMG={쓰레기:'it_trash',진주:'it_pearl',큰진주:'it_bpearl','모래시계 조각':'it_hpiece','오리하르콘 조각':'it_ori',흑진주:'it_black',모래시계:'hour',둥지:'nestc','태고의 비늘':'it_scale'};
let itIco=(nm,sz)=>FIMG[nm]?`<img class="fimg" src="${UI(FIMG[nm])}" style="width:${sz}px;height:${sz}px">`:`<span style="font-size:${sz*.7}px">${FICO[nm]||'❔'}</span>`;
function catchIco(ty,nm,sz=40){return ty==='fish'?fishIco(nm,sz):itIco(nm,sz)}
function fishHarvest(){fishSync();const F=S.fish;if(!F.n){lockMsg('그물이 비어 있어요');return}const fn=$('#fnet');if(fn&&!fn.classList.contains('lift')){fn.classList.add('lift');setTimeout(fishHarvest,900);return}
 let fs=0,its=[];for(const g in F.f){S.fishInv[g]=(S.fishInv[g]||0)+F.f[g];fs+=F.f[g]}
 for(const nm in F.it){const v=F.it[nm];if(nm==='쓰레기'){}else if(nm==='모래시계')S.hour+=v;else if(nm==='둥지')S.nest+=v;else S.items[nm]=(S.items[nm]||0)+v;its.push(`${FICO[nm]}${v}`)}
 const n=F.n;F.n=0;F.f={};F.it={};F.t=Date.now();labExp(5);save(true);toast(`그물 수확! 물고기 ${fs}마리${its.length?' · '+its.join(' '):''}`);go('fish',undefined,true)}
function rodUp(){const F=fishInit();const nx=F.rod+1,c=RODUP[nx];if(!c)return;if(S.gold<c[0]){lockMsg(`골드가 부족해요 (${fmt(c[0])})`);return}if((S.items.흑진주||0)<c[1]){lockMsg(`흑진주가 부족해요 (${c[1]}개)`);return}
 fishSync();S.gold-=c[0];S.items.흑진주=(S.items.흑진주||0)-c[1];F.rod=nx;save(true);toast(`그물 Lv.${nx}! 한 마리에 ${catchSec(nx).toFixed(1)}초`);go('fish',undefined,true)}
function orderedFeedDragons(byRarity){
 const pinned=[S.main,...S.party];
 const priority=d=>{
  const slot=pinned.indexOf(d.uid);
  return slot>=0 ? slot : pinned.length+(d.feedFavorite===true?0:1);
 };
 const dragons=S.dragons.filter(d=>d.uid && !d.tmp && byId[d.sid] && d.lv<100);
 dragons.sort((a,b)=>priority(a)-priority(b) ||
  (byRarity && STARS.indexOf(byId[b.sid].t)-STARS.indexOf(byId[a.sid].t)) || b.lv-a.lv);
 return dragons;
}
function feedDragonChoices(byRarity=false){
 return orderedFeedDragons(byRarity).map(feedDragonChoice).join('') || '<div class="nqe">먹이를 줄 드래곤이 없어요</div>';
}
function feedDragonChoice(d){
 const sp=byId[d.sid], name=esc(d.nick||sp.n), uid=esc(d.uid);
 const role=d.uid===S.main?'대표':S.party.includes(d.uid)?'파티':'';
 const starred=Boolean(role) || d.feedFavorite===true;
 const title=role?role+' 자동 즐겨찾기':starred?'즐겨찾기 해제':'즐겨찾기 추가';
 return `<div class="feed-choice-card" style="--t:${rarityColor(sp.t,d.p3)}">
  <button class="nqd" type="button" data-uid="${uid}">
   <span class="pface" aria-hidden="true" style="background-image:url(${faceImg(d.sid)})"></span>
   <span class="feed-choice-id">
    <span class="feed-choice-name">${ai(sp.a,27)}<b title="${name}">${name}</b>${role?`<small class="feed-party">${role}</small>`:''}</span>
    <span class="feed-choice-rank">${collectionStars(sp.t,18,d.p3)}<span class="feed-choice-grades">${collectionGrades(d,21)}</span>${levelArt(d.lv)}</span>
   </span>
   ${dragonXpMeter(d)}
  </button>
  <button class="feed-favorite" type="button" data-feed-favorite="${uid}" aria-pressed="${starred}" aria-label="${name} ${role?title:'즐겨찾기'}" title="${title}" ${role?'disabled':''} onclick="toggleFeedFavorite(this)">${starred?'★':'☆'}</button>
 </div>`;
}
function toggleFeedFavorite(button){
 const d=byUid(button.dataset.feedFavorite);
 if(!d || d.uid===S.main || S.party.includes(d.uid))return;
 d.feedFavorite=!d.feedFavorite;
 save(true);
 button.setAttribute('aria-pressed',String(d.feedFavorite));
 button.textContent=d.feedFavorite?'★':'☆';
 button.title=d.feedFavorite?'즐겨찾기 해제':'즐겨찾기 추가';
 const card=button.closest('.feed-choice-card'), list=card.parentElement;
 const ordered=orderedFeedDragons(list.classList.contains('nqdl'));
 const next=ordered[ordered.indexOf(d)+1];
 const anchor=next?list.querySelector(`[data-feed-favorite="${CSS.escape(next.uid)}"]`)?.closest('.feed-choice-card')||null:null;
 if(card.nextElementSibling===anchor)return;
 const scroll=list.scrollTop, restoreFocus=button.matches(':focus-visible');
 list.insertBefore(card,anchor);
 list.scrollTop=scroll;
 if(restoreFocus)button.focus();
}
const feedShortCount=new Intl.NumberFormat('ko-KR',{notation:'compact',maximumFractionDigits:1});
function feedFishHeader(){
 return `<header class="feed-fish-header"><div class="feed-fish-heading"><h2>물고기 먹이기</h2><p class="feed-fish-summary" aria-live="polite"></p></div>
  <div class="feed-fish-strip" role="group" aria-label="물고기 등급">${FG.map(g=>`<button type="button" data-feed-grade="${g}" style="--fish-color:${FGC[g]}">${fishIco(g,36)}<b>${g}</b><small></small></button>`).join('')}</div></header>`;
}
function showFeedGrade(header,grade){
 const selected=FG.includes(grade) && S.fishInv[grade]>0 ? grade : '';
 header.dataset.selectedFeedGrade=selected;
 for(const button of header.querySelectorAll('[data-feed-grade]')){
  const g=button.dataset.feedGrade, count=S.fishInv[g]||0;
  button.disabled=count===0;
  button.setAttribute('aria-pressed',String(g===selected));
  button.title=g+' 물고기 '+fmt(count)+'마리 · 한 마리당 경험치 +'+fmt(FEXP[g]);
  button.setAttribute('aria-label',button.title);
  button.querySelector('small').textContent='×'+(count>=100000?feedShortCount.format(count):fmt(count));
 }
 header.querySelector('.feed-fish-summary').innerHTML=selected ? `<span>${selected} · 보유 ${fmt(S.fishInv[selected])}마리</span><span>한 마리당 경험치 +${fmt(FEXP[selected])}</span>`
  : FG.some(g=>S.fishInv[g]>0) ? '먹일 물고기를 선택하세요' : '보유한 물고기가 없어요';
 header.dispatchEvent(new Event('feedgradechange'));
 return selected;
}
function openFeedCard(row,header,updated){
 const uid=row.dataset.uid, d=byUid(uid), sp=byId[d.sid];
 const panel=row.closest('.nqp,.fpick'), list=row.closest('.nqdl,.fpl');
 if(panel.querySelector('.feed-focus-layer'))return;
 const footer=panel.querySelector('.nqbtns,.feed-picker-footer');
 const layer=document.createElement('div');
 layer.className='feed-focus-layer';
 const role=uid===S.main?'대표':S.party.includes(uid)?'파티':'';
 layer.innerHTML=`<section class="feed-focus" role="dialog" aria-label="${esc(d.nick||sp.n)} 물고기 먹이기" style="--t:${rarityColor(sp.t,d.p3)}">
  <header class="focus-tools"><div class="focus-fish"></div><div class="focus-amounts">${['1','10','all'].map(n=>`<button type="button" data-serve="${n}"><b>${n==='all'?'전부':n+'마리'} 먹이기</b><small></small></button>`).join('')}</div></header>
  <div class="focus-card"><img class="focus-portrait" src="${faceImg(d.sid)}" alt="">
   <div class="focus-id"><div class="focus-name">${ai(sp.a,34)}<b>${esc(d.nick||sp.n)}</b>${role?`<small>${role}</small>`:''}${role||d.feedFavorite?'<span aria-label="즐겨찾기">★</span>':''}</div>
    <div class="focus-rank">${collectionStars(sp.t,24,d.p3)}<span class="focus-grades">${collectionGrades(d,28)}</span><span data-focus-level></span></div>
    <div class="focus-xp-label"><b>경험치 <em></em></b><span></span></div>
    <div class="focus-track" role="progressbar" aria-label="드래곤 경험치" aria-valuemin="0" aria-valuemax="100"><i></i></div>
   </div></div>
  <section class="focus-gains" hidden><h3></h3><div></div></section>
  <footer><span class="focus-feedback" role="status"></span><button type="button" data-focus-close>닫기</button></footer>
 </section>`;
 panel.appendChild(layer);list.inert=true;if(footer)footer.inert=true;
 const sheet=layer.firstElementChild,buttons=[...sheet.querySelectorAll('[data-serve]')];
 const fish=sheet.querySelector('.focus-fish'),gains=sheet.querySelector('.focus-gains');
 const status=sheet.querySelector('.focus-feedback'),badge=sheet.querySelector('[data-focus-level]');
 const track=sheet.querySelector('.focus-track'),fill=track.firstElementChild;
 const percent=document.createTextNode(''),numbers=document.createTextNode('');
 sheet.querySelector('.focus-xp-label em').append(percent);sheet.querySelector('.focus-xp-label span').append(numbers);
 let grade=header.dataset.selectedFeedGrade, frame=0, drawnLevel;
 function drawFish(){
  const stock=S.fishInv[grade]||0,limit=dragonFeedPlan(d,grade,stock).count;
  fish.innerHTML=fishIco(grade,44)+'<div><b>'+grade+' 물고기</b><small>보유 '+fmt(stock)+'마리</small></div>';
  for(const button of buttons){
   const count=button.dataset.serve==='all'?limit:Number(button.dataset.serve);
   button.disabled=!count||count>limit;
   button.querySelector('small').textContent=button.dataset.serve==='all'?fmt(limit)+'마리':('+'+fmt(count*FEXP[grade])+' EXP');
  }
 }
 function drawXp(lv,xp){
  const capped=lv>=100,need=needExp(lv),ratio=capped?1:xp/need;
  if(lv!==drawnLevel){badge.innerHTML=levelArt(lv);drawnLevel=lv}
  const pc=capped?100:Math.min(99,Math.floor(100*ratio));
  percent.data=capped?'최고 레벨':pc+'%';
  numbers.data=capped?'Lv.100':fmt(Math.floor(xp))+' / '+fmt(need);
  fill.style.transform='scaleX('+ratio+')';
  track.setAttribute('aria-valuenow',pc);
 }
 function animateXp(start,exp,gain){
  cancelAnimationFrame(frame);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){drawXp(d.lv,d.exp);return}
  const duration=start===d.lv?550:1050,begin=performance.now();
  function tick(now){
   if(!layer.isConnected)return;
   const t=Math.min(1,(now-begin)/duration);
   if(t>=1){drawXp(d.lv,d.exp);return}
   let level=start,value=exp+gain*t;
   while(level<d.lv && value>=needExp(level)){value-=needExp(level);level++}
   drawXp(level,Math.floor(value));frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
 }
 function syncGrade(){
  if(header.dataset.selectedFeedGrade)grade=header.dataset.selectedFeedGrade;
  drawFish();
 }
 function close(){
  cancelAnimationFrame(frame);header.removeEventListener('feedgradechange',syncGrade);
  panel.removeEventListener('keydown',key);list.inert=false;if(footer)footer.inert=false;
  layer.remove();
  const focus=list.querySelector('[data-uid="'+CSS.escape(uid)+'"]')||header.querySelector('[aria-pressed="true"],button:enabled')||footer?.querySelector('button');
  focus?.focus({preventScroll:true});
 }
 function key(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}}
 layer.onclick=e=>{
  e.stopPropagation();
  if(e.target.closest('[data-focus-close]')){close();return}
  const button=e.target.closest('[data-serve]');
  if(!button||button.disabled||byUid(uid)!==d)return;
  const stock=S.fishInv[grade]||0,qty=button.dataset.serve==='all'?stock:Number(button.dataset.serve);
  const plan=dragonFeedPlan(d,grade,qty);
  if(!plan.count||(plan.count!==qty&&button.dataset.serve!=='all')){drawFish();return}
  const oldLv=d.lv,oldXp=d.exp||0;
  const oldStats=plan.lv>oldLv?baseStats(d).map(Math.round):null;
  applyDragonFeed(d,plan,true);
  if(oldStats){
   const current=baseStats(d).map(Math.round);
   gains.hidden=false;
   gains.querySelector('h3').textContent='레벨 업!   Lv.'+oldLv+' → Lv.'+d.lv;
   const nLv=d.lv-oldLv,gw=growth(d);gains.querySelector('div').innerHTML=ST.map((s,i)=>{const av=(current[i]-oldStats[i])/nLv,bs=gw[i],df=bs?av/bs-1:0,cl=df>.005?'up':df<-.005?'dn':'eq';return `<span><small>${s}</small><b>${fmt(current[i])}</b><em>+${fmt(current[i]-oldStats[i])}</em><i class="lv11 ${cl}">레벨당 ${av.toFixed(1)}${cl==='up'?' ▲':cl==='dn'?' ▼':''}</i><i class="lv11 base">기준 ${bs.toFixed(1)}</i></span>`}).join('');
  }
  const gained=d.lv===100?Array.from({length:100-oldLv},(_,i)=>needExp(oldLv+i)).reduce((a,b)=>a+b,0)-oldXp:plan.gain;
  status.textContent=grade+' '+fmt(plan.count)+'마리 · 경험치 +'+fmt(gained)+(d.lv===100?' · 최고 레벨':'');
  updated(showFeedGrade(header,grade),true);
  const scroll=list.scrollTop;list.innerHTML=feedDragonChoices(list.classList.contains('nqdl'));list.scrollTop=scroll;
  animateXp(oldLv,oldXp,gained);
 };
 header.addEventListener('feedgradechange',syncGrade);panel.addEventListener('keydown',key);
 drawFish();drawXp(d.lv,d.exp||0);(buttons.find(b=>!b.disabled)||sheet.querySelector('[data-focus-close]')).focus({preventScroll:true});
}

function handleFeedPickerClick(e,panel,updated){
 const gradeButton=e.target.closest('[data-feed-grade]'), row=e.target.closest('.nqd[data-uid]');
 if(!gradeButton && !row)return;
 const header=panel.querySelector('.feed-fish-header');
 if(gradeButton){
  if(!gradeButton.disabled)updated(showFeedGrade(header,gradeButton.dataset.feedGrade),false);
  return;
 }
 const grade=header.dataset.selectedFeedGrade;
 if(!grade || !(S.fishInv[grade]>0)){
  updated(showFeedGrade(header,''),false);
  toast(header.querySelector('.feed-fish-summary').textContent);return;
 }
 openFeedCard(row,header,updated);
}
function feedPick(grade){
 if(!(S.fishInv[grade]>0)){lockMsg('그 등급 물고기가 없어요');return}
 const origin=SCENE, modal=document.createElement('div');
 let fed=false;
 modal.className='modal';
 modal.innerHTML=`<div class="glass pop fpick">${feedFishHeader()}
  <div class="fpl scroll">${feedDragonChoices()}</div>
  <div class="feed-picker-footer"><button class="btn gray" data-close>닫기</button></div></div>`;
 showFeedGrade(modal.querySelector('.feed-fish-header'),grade);
 modal.onclick=e=>{
  if(e.target===modal||e.target.closest('[data-close]')){
   modal.remove();if(fed)go(origin,undefined,true);return;
  }
  handleFeedPickerClick(e,modal,(_grade,used)=>{if(used)fed=true});
 };
 $('#game').appendChild(modal);
}
function dragonXpMeter(d){
 const maxed=d.lv>=100,need=needExp(d.lv);
 const percent=maxed?100:Math.min(99,Math.floor(100*(d.exp||0)/need));
 return `<div class="dragon-xp-meter">
  <div class="dragon-xp-line"><b>경험치</b><strong>${maxed?'최고 레벨':percent+'%'}</strong></div>
  <progress aria-label="드래곤 경험치" value="${maxed?need:d.exp||0}" max="${need}"></progress>
  <small>${maxed?'Lv.100':fmt(d.exp||0)+' / '+fmt(need)}</small></div>`;
}

// Work out both the food cost and the resulting level before spending anything.
function dragonFeedPlan(d,choice,quantity=1){
 let xp=d.exp||0,lv=d.lv;
 const single=FG.includes(choice),use={};
 const target=single||choice==='max'?100:Math.min(100,lv+Number(choice));
 let count=0,gain=0,needed=-xp;
 for(let level=lv;level<target;level++)needed+=needExp(level);
 for(const grade of single?[choice]:FG){
  if(lv>=100)break;
  const stock=S.fishInv[grade]||0,unit=FEXP[grade];
  const take=Math.min(stock,single?Math.min(quantity,Math.ceil(needed/unit)):Math.max(0,Math.ceil(needed/unit)));
  if(!take)continue;
  use[grade]=take;count+=take;gain+=take*unit;xp+=take*unit;needed-=take*unit;
  while(lv<100 && xp>=needExp(lv)){xp-=needExp(lv);lv++}
  if(!single && lv>=target)break;
 }
 return {use,count,gain,lv,xp:lv===100?0:xp};
}
function applyDragonFeed(d,plan,inlineFeedback=false){
 ensureAcc(d);
 for(const [g,n] of Object.entries(plan.use))S.fishInv[g]-=n;
 while(d.lv<plan.lv)levelUp(d,{inlineFeedback});
 d.exp=plan.xp;save(true);
}
function feedFor(uid,initialGrade,onClose){
 const d=byUid(uid);if(!d)return;
 fishInit();
 const modal=document.createElement('div');
 modal.className='modal nest-feed';
 modal.setAttribute('role','dialog');
 modal.setAttribute('aria-label','경험치 주기');
 const sp=byId[d.sid];
 let choice=FG.includes(initialGrade)?initialGrade:FG.find(g=>S.fishInv[g]>0)||FG[0];
 let quantity=1, fed=false;
 const sheet=document.createElement('section');
 sheet.className='nest-feed-sheet';
 sheet.innerHTML=`<header><img src="${imgT(sp.id)}" alt=""><div><h2>경험치 주기</h2><div class="feed-detail-id">${ai(sp.a,25)}<b>${esc(d.nick||sp.n)}</b><span data-level></span></div>
   ${collectionStars(sp.t,16,d.p3)}</div><div data-meter></div></header>
  <div class="nest-feed-body scroll"><h3>물고기 선택 <small>1마리당 경험치</small></h3>
  <div class="nest-feed-fish">${FG.map(g=>`<button type="button" data-choice="${g}" style="--fish-color:${FGC[g]}">${fishIco(g,62)}<b>${g}</b><em>+${fmt(FEXP[g])}</em><small data-stock></small></button>`).join('')}</div>
  <div class="feed-quantity" aria-label="선택한 물고기 수량"><span>한 번에</span><button type="button" data-quantity="1">1마리</button><button type="button" data-quantity="10">10마리</button></div>
  <h3>자동 먹이기</h3><div class="nest-feed-targets">${[[1,'레벨 +1'],[5,'레벨 +5'],['max','가능한 만큼']].map(([k,t])=>`<button type="button" data-choice="${k}"><b>${t}</b><small></small></button>`).join('')}</div></div>
  <footer><div class="nest-feed-preview" aria-live="polite"></div><button type="button" data-feed></button><button type="button" data-close>닫기</button></footer>`;
 modal.appendChild(sheet);
 const feed=sheet.querySelector('[data-feed]'),preview=sheet.querySelector('.nest-feed-preview');
 function draw(){
  sheet.querySelector('[data-level]').innerHTML=levelArt(d.lv);
  sheet.querySelector('[data-meter]').innerHTML=dragonXpMeter(d);
  for(const item of sheet.querySelectorAll('[data-choice]')){
   const key=item.dataset.choice,single=FG.includes(key),plan=dragonFeedPlan(d,key);
   item.disabled=!plan.count;
   item.setAttribute('aria-pressed',String(key===choice && !item.disabled));
   item.querySelector('small').innerHTML=single?'보유 '+fmt(S.fishInv[key]||0):plan.count?fmt(plan.count)+'마리 · '+levelArt(plan.lv):'물고기 부족';
  }
  const plan=dragonFeedPlan(d,choice,quantity),empty=!FG.some(g=>S.fishInv[g]>0);
  sheet.querySelector('.feed-quantity').hidden=!FG.includes(choice);
  for(const b of sheet.querySelectorAll('[data-quantity]'))b.setAttribute('aria-pressed',String(+b.dataset.quantity===quantity));
  feed.disabled=!plan.count;
  feed.innerHTML=plan.count?fmt(plan.count)+'마리 먹이기'+(FG.includes(choice)?'<small>길게 눌러 연속</small>':''):'먹이기';
  const projection=plan.lv===100?'최고 레벨':fmt(plan.xp)+' / '+fmt(needExp(plan.lv));
  preview.innerHTML=plan.count?`<b>${plan.lv>d.lv?levelArt(d.lv)+' → '+levelArt(plan.lv):levelArt(d.lv)} <em>+${fmt(plan.gain)} EXP</em></b><small>먹인 뒤 경험치 · ${projection}</small>`:
   d.lv===100?'<b>최고 레벨에 도달했어요</b>':empty?'<b>보유한 물고기가 없어요</b><button type="button" data-fish>낚시터 가기</button>':'<b>먹일 물고기를 선택하세요</b>';
 }
 function give(){
  if(!modal.isConnected)return false;
  const plan=dragonFeedPlan(d,choice,quantity);
  if(!plan.count)return false;
  applyDragonFeed(d,plan);fed=true;
  draw();
  return true;
 }
 let timer,held=false;
 function stop(){clearTimeout(timer);timer=null}
 function close(){
  stop();modal.remove();
  if(onClose)onClose(FG.includes(choice)?choice:initialGrade,fed);
  else if(SCENE==='detail')go('detail',uid,true);
 }
 sheet.onclick=e=>{
  const amount=e.target.closest('[data-quantity]');
  if(amount){quantity=Number(amount.dataset.quantity);draw();return}
  const option=e.target.closest('[data-choice]');
  if(option){choice=option.dataset.choice;draw();return}
  if(e.target.closest('[data-close]'))close();
  if(e.target.closest('[data-fish]')){stop();modal.remove();go('fish')}
 };
 modal.onclick=e=>{if(e.target===modal)close()};
 feed.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  stop();held=false;
  if(!FG.includes(choice))return;
  feed.setPointerCapture(e.pointerId);
  const repeat=()=>{held=true;if(modal.isConnected && !document.hidden && give() && !feed.disabled)timer=setTimeout(repeat,140)};
  timer=setTimeout(repeat,430);
 };
 feed.onpointerup=feed.onpointercancel=feed.onlostpointercapture=stop;
 feed.oncontextmenu=e=>e.preventDefault();
 feed.onclick=e=>{if(e.detail===0||!held)give();held=false};
 sheet.onkeydown=e=>{if(e.key==='Escape')close()};
 draw();$('#game').appendChild(modal);
}
let FTICK=null;
function fishGlobal(){if(!S||!S.started||!S.fish)return;if(SCENE==='fish')return;const got=fishSync();
 if(got.length){const best=got.slice().sort((a,b)=>(b[0]==='fish'?FG.indexOf(b[1]):-1)-(a[0]==='fish'?FG.indexOf(a[1]):-1))[0];fishNote(best)}
 if(SCENE==='main'){const w=$('.mnet');if(w){const n=S.fish.n;w.classList.toggle('full',n>=netCap());w.classList.toggle('alert',!!S.fish.alert);const b=w.querySelector('b');if(b)b.textContent=`어망 ${n}/${netCap()}`;const i=w.querySelector('.nbar i');if(i)i.style.width=n/netCap()*100+'%'}}}
function fishNote([ty,nm]){document.querySelectorAll('.fnote2').forEach(e=>e.remove());const e=document.createElement('div');e.className='fnote2';e.innerHTML=`${catchIco(ty,nm,30)}<b style="color:${ty==='fish'?FGC[nm]:'#fff'}">${ty==='fish'?nm+' 물고기':nm}</b> 낚시 성공!`;$('#game').appendChild(e);setTimeout(()=>e.remove(),2600)}

let FISHT=null;
function fishTick(){if(SCENE!=='fish'){clearInterval(FISHT);FISHT=null;return}const F=S.fish;const got=fishSync();
 if(got.length){got.slice(-3).forEach((c,i)=>setTimeout(()=>fishPop(c),i*350));const s=$('#fnetn');if(s)s.textContent=`${F.n}/${netCap()}`;const bn=$('#fbaitn');if(bn)bn.textContent=fmt(S.bait||0);const b=$('#fnetb');if(b)b.style.width=F.n/netCap()*100+'%';const lg=$('#flog');if(lg)lg.innerHTML=fishLogHtml();const h=$('#fnetin');if(h)h.innerHTML=netInHtml();const ns=$('#fnetsvg');if(ns)ns.innerHTML=netSvg();const fr=$('.fripple');if(fr){fr.classList.remove('go');void fr.offsetWidth;fr.classList.add('go')}}
 const sec=catchSec(F.rod),el=(Date.now()-F.t)/1000,full=F.n>=netCap();const t=$('#ftimer'),tb=$('#ftimeb');if(t)t.textContent=(S.bait||0)<=0?'미끼가 없어요! 상점에서 사 주세요':full?'어망이 가득 찼어요!':`다음 물고기까지 ${Math.max(0,Math.ceil(sec-el))}초`;if(tb)tb.style.width=full?'100%':Math.min(100,el/sec*100)+'%';
 const sc=$('#fscene');if(sc)sc.classList.toggle('full',full);}
function fishPop([ty,nm]){const w=$('#fscene');if(!w)return;const e=document.createElement('div');e.className='fpop';const c=ty==='fish'?FGC[nm]:'#fff';e.innerHTML=`${catchIco(ty,nm,46)}<b style="color:${c}">${ty==='fish'?nm+' 물고기':nm}</b>`;w.appendChild(e);const sp=document.createElement('div');sp.className='fsplash';w.appendChild(sp);setTimeout(()=>{e.remove();sp.remove()},1900)}
function fishLogHtml(){const L=S.fish.log.slice(0,7);return L.length?L.map(([ty,nm])=>`<div class="flg" title="${nm}">${catchIco(ty,nm,30)}</div>`).join(''):'<span class="fem">아직 잡은 게 없어요</span>'}
function netInHtml(){const F=S.fish;const a=[...FG.filter(g=>F.f[g]).map(g=>`<span style="color:${FGC[g]}">${fishIco(g,26)}${F.f[g]}</span>`),...Object.keys(F.it).map(nm=>`<span>${itIco(nm,24)}${F.it[nm]}</span>`)];return a.length?a.join(''):'<span class="fem">비어 있어요</span>'}
function netSvg(){const F=S.fish;const L=[];FG.forEach(g=>{for(let i=0;i<(F.f[g]||0);i++)L.push(g)});const show=L.slice(-12).reverse();
 const pos=[[50,95],[95,100],[140,95],[30,70],[75,72],[120,70],[160,68],[45,45],[90,42],[135,44],[65,20],[115,18]];
 return `<svg viewBox="0 0 190 130" width="190" height="130">${show.map((g,i)=>`<g transform="translate(${pos[i][0]-16},${pos[i][1]-10}) rotate(${(i*37)%40-20} 16 10)"><image href="${UI('fish'+(FG.indexOf(g)+1))}" width="34" height="34" y="-6"/></g>`).join('')}</svg>`}
SCENES.fish={after(){clearInterval(FISHT);FISHT=setInterval(fishTick,1000);fishTick()},html(){const F=fishInit();fishSync();const mp=mainPartner()||S.party.map(byUid).filter(Boolean)[0];const sp=mp&&byId[mp.sid];
 const nx=RODUP[F.rod+1],p=FPROB[F.rod];
 F.alert=0;return `<div id="fscene" class="fscene"><img class="fbg" src="img/fishbg.webp"><div class="fsea">${[0,1,2,3].map(i=>`<div class="fsh" style="top:${10+i*40}px;animation-duration:${11+i*3}s;animation-delay:-${i*2.7}s;${i%2?'--d:-1':''}"><svg width="64" height="28" viewBox="0 0 64 40"><path d="M6 20 Q22 2 42 8 Q52 12 56 20 Q52 28 42 32 Q22 38 6 20Z M42 8 L62 2 L56 20 L62 38 L42 32Z" fill="#06223f" opacity=".3"/></svg></div>`).join('')}</div>
 <div id="fnet" class="fnet"><div id="fnetsvg">${netSvg()}</div></div><div class="fripple"></div>
 ${sp?`<img id="fdrag" class="fdrag" src="${imgT(sp.id)}" style="${isz(sp,260,230,210)}">`:''}
 </div>
 <button class="btn gray back" onclick="go('main')">←</button><div class="title out">낚시터</div>
 <div class="fstat glass"><div class="fauto"><img src="${UI('net')}"> 연구소 자동 그물 <span class="fbait ${(S.bait||0)<=0?'no':''}" onclick="go('market','shop')">🪱 미끼 <b id="fbaitn">${fmt(S.bait||0)}</b></span><b id="fnetn">${F.n}/${netCap()}</b></div><div class="fnbar"><i id="fnetb" style="width:${F.n/netCap()*100}%"></i></div><div id="fnetin" class="fnetin">${netInHtml()}</div><div id="ftimer" class="ftm">-</div><div class="fbar"><i id="ftimeb"></i></div><div class="flogt">최근에 걸린 것</div><div id="flog" class="flog">${fishLogHtml()}</div>
 <button class="btn gold fharv" onclick="fishHarvest()">그물 끌어올리기</button><div class="fnote">자리를 비워도 계속 걸려요 · 가득 차면 멈춰요</div></div>
 <div class="frodp glass"><div class="frh"><b>그물 Lv.${F.rod}</b><span>${catchSec(F.rod).toFixed(1)}초에 한 번</span></div>
 <div class="fprob">${FG.map((g,i)=>p[i]?`<div><span style="color:${FGC[g]}">${g}</span><b style="color:${FGC[g]}">${p[i]<.1?p[i].toFixed(3):p[i]<1?p[i].toFixed(1):Math.round(p[i]*10)/10}%</b></div>`:'').join('')}</div><div class="fsmall">물고기 70% · 아이템 30%</div>
 ${nx?`<button class="btn green fup" onclick="rodUp()">그물 Lv.${F.rod+1} 강화 <small>🪙${fmt(nx[0])}${nx[1]?` · ⚫${nx[1]}`:''}</small></button><div class="fsmall">흑진주 보유 ${S.items.흑진주||0}</div>`:'<div class="fmax">최고 레벨</div>'}</div>
 <div class="finv glass"><div class="fih"><b>물고기 창고</b><span>눌러서 드래곤에게 먹이기 · 판매 불가</span></div><div class="fil">${FG.map(g=>`<button class="fic ${S.fishInv[g]>0?'':'no'}" style="--c:${FGC[g]}" onclick="feedPick('${g}')">${fishIco(g,44)}<b>${g}</b><span>×${S.fishInv[g]||0}</span><em>+${fmt(FEXP[g])}</em></button>`).join('')}</div>
 <div class="fitems">${Object.keys(S.items).filter(k=>S.items[k]>0).map(k=>`<span>${itIco(k,24)} ${k} ${S.items[k]}</span>`).join('')||'<span class="fem">모은 아이템이 여기 보여요</span>'}</div></div>`}};

const HOME_PLAZA_SCALE = 1.28;
const HOME_PLAZA_CENTER = 804 * HOME_PLAZA_SCALE;
const HOME_PLAZA_SURFACE = 412 * HOME_PLAZA_SCALE;
const HOME_LINEUP_OFFSET_Y = HOME_PLAZA_SURFACE - 366;

function mainPartner(){const m=S.main&&byUid(S.main);return m||null}
SCENES.main={html(){if(!S.started)return startHtml();
 const mp=mainPartner();const party=S.party.map(byUid).filter(d=>d&&(!mp||d.uid!==mp.uid)).slice(0,4);
 const unit=(d,big,lead)=>{
  const sp=byId[d.sid];
  const name=esc(d.nick||sp.n);
  const trait=pchip8(d.pers,15,'home-personality');
  const portrait = traitPortrait(sp,d.pers,{retina:true});
  const source = `src="${imgT(sp.id)}" srcset="${imgT(sp.id)} 1x, ${img(sp.id)} 2x" alt=""`;
  const shadow = big ? `<span class="home-contact-shadow" aria-hidden="true"><img ${source}></span>` : '';
  return `<button class="home-dragon ${big?'representative':''}" onclick="dragonPop8('${d.uid}','stat')" title="${name}">
   <span class="home-art">${shadow}${big||lead?`<span class="home-role">${big?'대표':'파티장'}</span>`:''}${portrait || `<img class="home-sprite" ${source}>`}</span>
   <span class="home-caption"><span class="home-element" title="${esc(sp.a)} 속성">${ai(sp.a,32)}</span>
   <span class="home-id">${trait}<strong title="${name}">${name}</strong>${levelArt(d.lv)}</span>
   <span class="home-trait">${collectionStars(sp.t,19,d.p3)}</span>
   <span class="home-grades">${collectionGrades(d,23)}</span></span>
   </button>`;
 };
 const hot=(x,y,w,h,ic,label,on,sub='')=>`<button class="home-facility" data-site="${ic}" style="left:${x*HOME_PLAZA_SCALE}px;top:${y*HOME_PLAZA_SCALE}px;width:${w*HOME_PLAZA_SCALE}px;height:${h*HOME_PLAZA_SCALE}px" onclick="${on}"><b>${label}</b>${sub?`<small>${sub}</small>`:''}</button>`;
 const q=QUESTS[S.quest];const ready=S.slots.filter(x=>x&&Date.now()>=x.start+x.dur*60000).length;const net=netSync();
 const ib=(ic,t,on,badge)=>`<button class="mib" onclick="${on}"><img src="${UI(ic)}">${badge?`<i>${badge}</i>`:''}<span class="out">${t}</span></button>`;
 const leadUid=S.party[0];
 return `<div id="mmap" tabindex="0" aria-label="연구소 광장"><div class="home-world" style="--plaza-scale:${HOME_PLAZA_SCALE};--platform-x:${HOME_PLAZA_CENTER}px;--platform-y:${HOME_PLAZA_SURFACE}px;--lineup-x:${HOME_PLAZA_CENTER-804}px;--lineup-y:${HOME_LINEUP_OFFSET_Y}px">
${hot(358,110,278,185,'hatch','부화소',"go('hatch')",ready?'부화 완료 '+ready:'')}
${hot(804,63,325,146,'dungeon','던전 입구',"go('dungeon')")}
${hot(1285,95,380,218,'mix','믹스 연구소',"go('mix')")}
${hot(1654,175,200,157,'nest','드래곤 둥지',"go('list')")}
${hot(1953,128,250,202,'market','장터',"go('market','shop')")}
${hot(2257,181,308,204,'fish','낚시터',"go('fish')")}
<div class="home-lineup">${mp?unit(mp,true):S.dragons.length?`<button class="home-choose-rep" onclick="go('list');toast('드래곤 상세의 더보기에서 대표로 지정해요')">대표 드래곤 선택</button>`:''}<div class="home-party-row">${party.map(d=>unit(d,false,d.uid===leadUid)).join('')}</div></div>
</div></div>
<div class="home-zoom"><button type="button" aria-label="광장 확대" data-zoom="1">＋</button><button type="button" aria-label="광장 축소" data-zoom="-1">−</button></div>
<div class="home-account-row"><button class="mprof" onclick="openProfile()"><img src="${UI('prof')}" style="width:56px;height:56px;object-fit:contain;filter:drop-shadow(0 2px 3px #0008)">
<div><div class="out" style="font-weight:900;font-size:18px">나의 연구소</div><div style="display:flex;align-items:center;gap:6px;margin-top:2px"><span class="out" style="font-size:14px;font-weight:900;color:#7df5d6">연구소장 Lv.${S.lab.lv}</span><div style="width:80px;height:6px;border-radius:3px;background:#0009"><div style="width:${Math.min(100,S.lab.exp/labNeed()*100)}%;height:6px;border-radius:3px;background:#7df5d6"></div></div></div></div></button><button class="home-party-control" onclick="openPartyEditor('main')"><img src="img/ui7/i_crown.webp" alt=""><span>파티 편성</span><small>${S.party.length}/4</small></button></div>
<div class="home-resources">
<span class="rpill"><img src="${UI('gold')}">${fmt(S.gold)}</span><span class="rpill"><img src="${UI('hour')}">${S.hour}</span><span class="rpill"><img src="${UI('nestc')}">${S.nest}</span><span class="rpill"><img src="${UI('gnest')}">${S.gnest}</span>
<button class="rpill" onclick="go('friends')"><img src="${UI('friend')}">친구</button><button class="rpill ic" onclick="openSettings()"><img src="${UI('gear')}"></button></div>
<button class="mchat" onclick="openChat()"><div class="mchead"><img src="${UI('chat')}">채팅 <span>눌러서 입력</span></div><div id="mclog">${chatMini()}</div></button>
${q?`<button onclick="questGo()" class="mguide"><img src="${UI('guide')}"><div><div style="font-size:13px;color:#ffe28a;font-weight:800">가이드 ${S.quest+1}/${QUESTS.length}</div><div style="font-weight:900;font-size:15px">${q[0]}</div><div style="font-size:13px;color:#8ce99a">보상 · ${rewardText(q[2])}</div></div></button>`:''}
<div class="mbar">${ib('dungeon','던전',"go('dungeon')")}${ib('nest','드래곤 둥지',"go('list')")}${ib('hatch','부화소',"go('hatch')",ready||'')}${ib('mix','믹스',"go('mix')")}${ib('dex','도감',"go('dex')")}${ib('bag','가방',"go('bag')")}${ib('shop','상점·뽑기',"go('market','shop')")}</div>
<button class="mnet ${net>=netCap()?'full':''} ${S.fish&&S.fish.alert?'alert':''}" onclick="go('fish')"><img src="${UI('net')}"><div><b>어망 ${net}/${netCap()}</b><span>${(S.bait||0)<=0?'⚠ 미끼가 없어요':net>=netCap()?'가득 찼어요! 수확하러 가기':`🪱 미끼 ${fmt(S.bait||0)} · 자동 낚시 중`}</span><div class="nbar"><i style="width:${net/netCap()*100}%"></i></div></div></button>
${S.auto&&S.cur?`<div class="glass" style="position:absolute;right:16px;top:74px;padding:6px 12px;font-size:15px;font-weight:800;z-index:6">● 자동 전투 중 · ${S.cur}</div>`:''}`},
 after(){questCheck();const w=$('#mmap');if(!w)return;setupHomePan(w);clearInterval(window._nt);window._nt=setInterval(()=>{if(SCENE!=='main'){clearInterval(window._nt);return}const n=netSync();const e=document.querySelector('.mnet b');if(e)e.textContent=`어망 ${n}/${netCap()}`;const c=$('#mclog');if(c)c.innerHTML=chatMini()},5000)}};
function setupHomePan(map){
 // Centre on the pedestal while keeping the party cards above the bottom menu.
 map.scrollLeft=HOME_PLAZA_CENTER-map.clientWidth/2;
 const hasParty=map.querySelector('.home-party-row .home-caption');
 map.scrollTop=HOME_LINEUP_OFFSET_Y+(hasParty ? Math.max(0,832-map.clientHeight) : Math.max(0,416-map.clientHeight/2));
 const world=map.querySelector('.home-world');
 const controls=map.parentElement.querySelector('.home-zoom');
 const pointers=new Map();
 let zoom=1,dragged=false;
 const center=()=>[map.clientWidth/2,map.clientHeight/2];
 const point=e=>{
   const rect=map.getBoundingClientRect(),[x,y]=center();
   const [dx,dy]=gdel(e.clientX-rect.left-rect.width/2,e.clientY-rect.top-rect.height/2);
   return [x+dx,y+dy];
 };
 const adjust=(value,from,to)=>{
   const next=Math.max(.75,Math.min(1.6,value));
   const ratio=next/zoom,left=(map.scrollLeft+from[0])*ratio-to[0],top=(map.scrollTop+from[1])*ratio-to[1];
   world.style.zoom=next;zoom=next;map.scrollLeft=left;map.scrollTop=top;
   controls.querySelector('[data-zoom="1"]').disabled=zoom>=1.6;
   controls.querySelector('[data-zoom="-1"]').disabled=zoom<=.75;
 };
 controls.onclick=e=>{const button=e.target.closest('[data-zoom]');if(button)adjust(zoom+Number(button.dataset.zoom)*.15,center(),center())};
 const midpoint=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 map.addEventListener('pointerdown',e=>{
   if(e.button!==0||pointers.size>=2)return;
   pointers.set(e.pointerId,point(e));
   if(pointers.size===2){dragged=true;for(const id of pointers.keys())map.setPointerCapture(id)}
 });
 map.addEventListener('pointermove',e=>{
   const old=pointers.get(e.pointerId);if(!old)return;
   const pos=point(e);
   if(!dragged&&distance(old,pos)<8)return;
   dragged=true;map.setPointerCapture(e.pointerId);
   const other=[...pointers].find(([id])=>id!==e.pointerId)?.[1];
   if(other){adjust(zoom*distance(other,pos)/Math.max(1,distance(other,old)),midpoint(old,other),midpoint(pos,other))}
   else{map.scrollLeft+=old[0]-pos[0];map.scrollTop+=old[1]-pos[1]}
   pointers.set(e.pointerId,pos);
 });
 const end=e=>{if(!pointers.delete(e.pointerId))return;if(dragged)window._dragged=Date.now();if(!pointers.size)dragged=false};
 map.addEventListener('pointerup',end);map.addEventListener('pointercancel',end);
 map.addEventListener('pointerleave',e=>{if(!map.hasPointerCapture(e.pointerId))end(e)});
}
function chatMini(){const L=(typeof CHAT!=='undefined'?CHAT:[]).slice(0,3).reverse();if(!L.length)return '<div class="mcl" style="opacity:.6">아직 대화가 없어요</div>';return L.map(m=>`<div class="mcl"><b>${esc((CHATNAME&&CHATNAME[m.uid])||'연구원')}</b> ${esc(m.text||m.msg||'')}</div>`).join('')}
let CHATNAME={};
function openProfile(){showFriendProfile(MYID)}
function round(t,c1,c2,on,ic){return `<button class="round" onclick="${on}"><div class="c" style="background:radial-gradient(circle at 40% 30%,${c1},${c2})"><svg width="32" height="32" viewBox="0 0 24 24">${ic}</svg></div><span class="out">${t}</span></button>`}
function bld(x,y,t,sub,on,c){return `<button onclick="${on}" style="position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);background:none;padding:0;text-align:center">
<svg width="140" height="110" viewBox="0 0 140 110"><ellipse cx="70" cy="100" rx="62" ry="10" fill="#0004"/><rect x="18" y="46" width="104" height="54" rx="8" fill="#f8f1e3" stroke="#3a2a1a" stroke-width="3"/><rect x="58" y="66" width="24" height="34" rx="6" fill="#4a2f18"/><path d="M6 50 L70 6 L134 50Z" fill="${c}" stroke="#3a2a1a" stroke-width="3" stroke-linejoin="round"/><path d="M28 42 L70 14 L112 42" stroke="#fff8" stroke-width="4" fill="none"/></svg>
<div class="glass" style="padding:4px 12px;border-radius:12px;margin-top:-6px"><div style="font-weight:900;font-size:14px">${t}</div><div style="font-size:13px;color:#ffe28a">${sub}</div></div></button>`}
function islandSvg(){return `<svg width="1280" height="720" style="position:absolute;inset:0"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc1ff"/><stop offset=".6" stop-color="#cdeeff"/><stop offset="1" stop-color="#fff2d6"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb8e8"/><stop offset="1" stop-color="#1d5fa0"/></linearGradient><radialGradient id="grass" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#a6e977"/><stop offset=".7" stop-color="#5fbf48"/><stop offset="1" stop-color="#3f9a39"/></radialGradient><linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c09563"/><stop offset="1" stop-color="#6e4b2b"/></linearGradient><radialGradient id="pz" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#f6eedb"/><stop offset="1" stop-color="#bfae88"/></radialGradient><filter id="bl"><feGaussianBlur stdDeviation="3"/></filter></defs>
<rect width="1280" height="720" fill="url(#sky)"/><g filter="url(#bl)" fill="#fff" opacity=".9"><ellipse cx="180" cy="110" rx="120" ry="26"/><ellipse cx="1030" cy="130" rx="150" ry="28"/></g>
<path d="M0 250 L130 190 L240 230 L370 160 L480 220 L580 200 L700 240 L830 170 L970 230 L1090 180 L1280 240 L1280 300 L0 300Z" fill="#9cc3d8" opacity=".7"/><rect y="270" width="1280" height="450" fill="url(#sea)"/>
<path d="M90 420 C90 300 330 250 640 250 C950 250 1190 300 1190 420 L1160 560 C1100 660 900 700 640 700 C380 700 180 660 120 560 Z" fill="url(#cl)"/>
<path d="M90 400 C90 290 330 240 640 240 C950 240 1190 290 1190 400 C1190 500 950 560 640 560 C330 560 90 500 90 400Z" fill="url(#grass)"/>
<ellipse cx="640" cy="455" rx="330" ry="78" fill="url(#pz)" stroke="#8b7653" stroke-width="3"/>
${[[300,300],[255,330],[985,300],[1030,330],[200,480],[1080,480],[420,275],[860,275]].map(([x,y])=>`<g transform="translate(${x},${y})"><ellipse cy="20" rx="24" ry="7" fill="#0003"/><circle cy="-8" r="24" fill="#3f9a39"/><circle cx="-13" r="17" fill="#4fb043"/><circle cx="13" cy="-2" r="19" fill="#5bbf4c"/><rect x="-4" y="8" width="8" height="13" fill="#6b4425"/></g>`).join('')}</svg>`}

// ===== 시작 =====
function startHtml(){return `${islandSvg()}<div class="glass pop" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:640px;padding:28px;text-align:center">
<div style="font-size:14px;color:#7df5d6;font-weight:800;letter-spacing:3px">DRAGON MIX LAB · 2채널</div><div style="font-size:34px;font-weight:900;margin:6px 0 4px">드래곤 믹스 연구소</div>
<div style="color:#cfd6ff;margin-bottom:18px">연구소 입소 선물! 첫 드래곤 알의 속성을 골라 줘. 1성 알 3개도 같이 줄게.</div>
<div style="display:flex;gap:14px;justify-content:center">${['불','물','풀'].map(a=>`<button onclick="startGame('${a}')" class="glass" style="width:160px;padding:16px;border-radius:18px"><div style="display:flex;justify-content:center;margin-bottom:8px">${eggSvg(DR.find(d=>d.t==='2성 고급'&&d.a===a),'breath',.9)}</div>${ai(a,26)}<div style="font-weight:900;font-size:18px;margin-top:6px">${a} ★2 알</div></button>`).join('')}</div></div>`}
function startGame(a){const two=DR.filter(d=>d.t==='2성 고급'&&d.a===a);const ones=DR.filter(d=>d.t==='1성 일반'&&BASE6.includes(d.a));
 S.eggs.push(makeEgg(pick(two).id,{from:'gift',dur:0}));for(let i=0;i<3;i++)S.eggs.push(makeEgg(pick(ones).id,{from:'gift',dur:0}));S.started=true;save(true);go('hatch');toast('알을 부화칸에 넣어 보자!')}

// ===== 부화소 =====
SCENES.hatch={html(){const now=Date.now();
 const slots=S.slots.map((x,i)=>{if(!x)return `<div class="glass" style="flex:1;height:210px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;opacity:.75"><div style="width:84px;height:24px;border-radius:50%;background:#ffffff18"></div><div style="color:#aab3d6;font-weight:800">빈 둥지</div></div>`;
  const e=S.eggs.find(q=>q.eid===x.eid)||x.egg;const sp=byId[e.sid];const left=Math.max(0,x.start+x.dur*60000-now);const done=left<=0;
  return `<div class="glass" style="flex:1;height:210px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:12px;gap:6px;${done?`box-shadow:0 0 24px ${SC[sp.t]}`:''}">
${eggSvg(sp,done?'shake':'')}<div style="font-weight:900">${SN[sp.t]} ${SL(sp.t)} 알</div>${e.pers?`<span class="pq">성격 ?</span>`:''}
${done?`<button class="btn gold" style="padding:8px 18px" onclick="hatchSlot(${i})">부화!</button>`:`<div style="font-size:15px;color:#ffe28a;font-weight:800">${tleft(left)}</div>${hgPick(i,left)}`}</div>`}).join('');
 const store=S.eggs.filter(e=>!S.slots.some(x=>x&&x.eid===e.eid));
 return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 20%,#3b2a5e,#120d24 70%)"></div>
<button class="btn gray back" onclick="go('main')">←</button><div class="title out">부화소</div>
<div style="position:absolute;right:16px;top:14px;display:flex;gap:8px;align-items:center"><span class="pill">${ico('#ff9f43')}모래시계 ${S.hour}</span>
<button class="btn" style="padding:8px 14px;font-size:14px" onclick="fillAll()">모두 넣기</button><button class="btn" style="padding:8px 14px;font-size:14px" onclick="hourAll()">모래시계 일괄</button><button class="btn gold" style="padding:8px 16px;font-size:14px" onclick="hatchAll()">일괄 부화 ${readyIdx().length?'('+readyIdx().length+')':''}</button></div>
<div style="position:absolute;left:20px;right:20px;top:80px;display:flex;gap:12px">${slots}</div>
<div class="glass" style="position:absolute;left:20px;right:20px;top:310px;bottom:20px;padding:14px 16px">
<div style="font-weight:900;margin-bottom:10px">보관 중인 알 · ${store.length} <span style="font-size:14px;color:#aab3d6;font-weight:600">· 누르면 빈 둥지에 넣어요 (성격과 자질은 부화해야 보여요)</span></div>
<div class="scroll" style="display:flex;flex-wrap:wrap;gap:10px;max-height:310px">${store.map(e=>{const sp=byId[e.sid];return `<button onclick="putEgg('${e.eid}')" class="glass" style="width:132px;height:150px;padding:8px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;border-color:${SC[sp.t]}66">${eggSvg(sp,'',.8)}<b style="font-size:15px">${SN[sp.t]} ${SL(sp.t)}</b>${e.pers?`<span class="pq">성격 ?</span>`:'<span style="font-size:13px;color:#aab3d6">'+(e.dur?tleft(e.dur*60000):'바로 부화')+'</span>'}</button>`}).join('')||'<div style="color:#aab3d6">알이 없어요. 믹스로 알을 만들어 보자!</div>'}</div></div>`},
 after(){startHatchClock()}};
const persTier=p=>(PERS.find(q=>q[0]===p)||[0,'단일'])[1];
function traitText(label,tier,size,extraClass=''){
 const classes=extraClass?'ps8 '+extraClass:'ps8';
 return `<span class="${classes}" style="--pc:${PTB8[tier]};font-size:${size}px" title="${tier} 성격 · ${esc(label)}">${esc(label)}</span>`;
}
function pchip8(name,size=16,extraClass=''){
 return name?traitText(name,persTier(name),size,extraClass):'';
}
function tleft(ms){const m=Math.ceil(ms/60000);return m>=60?`${Math.floor(m/60)}시간 ${m%60}분`:`${m}분`}
function eggSvg(sp,cls='',k=1){const c=SC[sp.t];return `<div class="${cls}" style="width:${80*k}px;height:${108*k}px;display:flex;align-items:flex-end;justify-content:center;overflow:visible"><img src="${EGGIMG[EGGMAP[sp.id]]}" style="height:${104*k}px;width:auto;max-width:${128*k}px;object-fit:contain;object-position:bottom;filter:drop-shadow(0 0 ${6*k}px ${c}) drop-shadow(0 0 ${2*k}px ${c})"></div>`}
function putEgg(eid){
 const index=S.slots.indexOf(null), egg=S.eggs.find(e=>e.eid===eid);
 if(index<0){toast('빈 둥지가 없어요');return}
 if(!egg||S.slots.some(s=>s?.eid===eid))return;
 S.slots[index]={eid,start:Date.now(),dur:egg.dur};save();go('hatch');
}
function skipSlot(i){if(S.hour<=0){toast('모래시계가 없어요');return}S.hour--;S.slots[i].start-=20*60000;save();go('hatch')}
function hatchOne(i){const x=S.slots[i];const e=S.eggs.find(q=>q.eid===x.eid);S.slots[i]=null;S.eggs=S.eggs.filter(q=>q!==e);
 const d={uid:'d'+Date.now().toString(36)+Math.floor(rnd()*1e6),sid:e.sid,r:e.r,comp:e.comp,g:e.g,pers:e.pers,lv:1,exp:0,parents:e.parents,born:Date.now()};if(e.p3)d.p3=true;
 S.dragons.push(d);if(S.party.length<4)S.party.push(d.uid);S.cnt.hatch++;labExp(5*(STARS.indexOf(byId[d.sid].t)+1));return d}
function hatchSlot(i){const d=hatchOne(i);save(true);hatchShow(d)}
const readyIdx=()=>S.slots.map((x,i)=>x&&Date.now()>=x.start+x.dur*60000?i:-1).filter(i=>i>=0);
function fillAll(){const store=S.eggs.filter(e=>!S.slots.some(x=>x&&x.eid===e.eid));let n=0;for(const e of store){const i=S.slots.indexOf(null);if(i<0)break;S.slots[i]={eid:e.eid,start:Date.now(),dur:e.dur};n++}if(!n){toast(S.slots.includes(null)?'넣을 알이 없어요':'빈 둥지가 없어요');return}save();go('hatch');toast(`알 ${n}개를 둥지에 넣었어요`)}
function hourAll(){let used=0;S.slots.forEach(x=>{if(!x)return;while(S.hour>0&&Date.now()<x.start+x.dur*60000){S.hour--;used++;x.start-=20*60000}});if(!used){toast(S.hour?'기다리는 알이 없어요':'모래시계가 없어요');return}save();go('hatch');toast(`모래시계 ${used}개 사용`)}
function hatchAll(){const idx=readyIdx();if(!idx.length){toast('다 된 알이 없어요');return}const ds=idx.map(hatchOne);save(true);questCheck();
 HRES7=ds.map(d=>d.uid);hresShow7(true)}
function hatchShow(d){HRES7=[d.uid];hresShow7(true);questCheck()}
function closeModal(){document.querySelectorAll('.modal').forEach(m=>m.remove())}


// ===== 던전 입구 =====
function lockMsg(t){document.querySelectorAll('.lockmsg').forEach(e=>e.remove());const e=document.createElement('div');e.className='lockmsg';e.innerHTML=t;$('#game').appendChild(e);setTimeout(()=>e.remove(),1500)}
const DGN=[{k:'main',n:'메인 던전',d:'1~3장 · 스테이지를 깨고 드래곤을 포획해요',lv:1,c1:'#ff8a6a',c2:'#c92a2a',go:"go('map')",ic:'<path d="M14 50 L32 14 L50 50 Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M24 50 v-10 h16 v10" fill="#fff"/>'},
 {k:'res',n:'시련 던전',d:'골드 · 경험치 · 둥지 · 모래시계 · 촉매 · 속성',lv:3,c1:'#ffd43b',c2:'#e67700',go:"go('resd')",ic:'<path d="M14 14 L44 44 M50 14 L20 44" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M40 48 l8 -8 M24 48 l-8 -8 M12 52 l6 -6 M52 52 l-6 -6" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'},
 {k:'tower',n:'끝없는 탑',d:'층을 오를수록 강해지는 적 · 주간 순위',lv:30,c1:'#b197fc',c2:'#5f3dc4',go:"lockMsg('끝없는 탑은 준비 중이에요')",ic:'<path d="M22 54 V22 l10 -10 l10 10 V54 Z M28 30h8M28 40h8" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/>'},
 {k:'attr',n:'속성 탑',d:'속성별 탑 · 그 속성 드래곤만 입장',lv:25,c1:'#63e6be',c2:'#0b7285',go:"lockMsg('속성 탑은 준비 중이에요')",ic:'<path d="M32 10 C42 24 48 32 48 40 a16 16 0 0 1 -32 0 C16 32 22 24 32 10 Z" fill="none" stroke="#fff" stroke-width="5"/>'}];
const DGMAIN=[['D062',10,40,130,0],['D051',180,20,135,1],['D065',350,45,130,1],['D044',0,165,160,0],['D058',175,150,165,0],['D048',345,170,160,1],['D040',0,285,215,0],['D054',250,280,220,1]];
function dgArt(i){return `<img class="dgbg" src="img/${['dg_main','dg_trial','dg_tower','dg_attr'][i]}.webp" style="object-position:${i===0?'50% 4%':i===1?'50% 40%':'50% 50%'}">`}
SCENES.dungeon={html(){const lv=S.lab.lv;const done=Object.keys(S.prog).length;
 return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1c2a3a,#0f1724)"></div>
<button class="btn gray back" onclick="go('main')">←</button><div class="title out">던전 입구</div><div style="position:absolute;left:230px;top:28px;font-size:17px;color:#cfd6ff;display:flex;gap:16px;align-items:center"><span style="color:#7df5d6;padding-left:16px;border-left:2px solid #ffffff33">연구소장 Lv.${lv}</span><span>레벨이 오르면 새 던전이 열려요</span></div>
<div style="position:absolute;left:28px;right:28px;top:84px;bottom:22px;display:grid;grid-template-columns:520px 1fr 1fr;grid-template-rows:1fr 1fr;gap:18px">${DGN.map((g,i)=>{const open=lv>=g.lv;const area=['grid-row:1/3;grid-column:1','grid-row:1;grid-column:2/4','grid-row:2;grid-column:3','grid-row:2;grid-column:2'][i];const kind=['big','wide','sq','sq'][i];
 const lock=open?'':`<span class="dglock">${lockArt()} ${levelArt(g.lv)} 개방</span>`;
 return `<button onclick="${open?g.go:`lockMsg('연구소장 Lv.${g.lv}에 개방됩니다')`}" class="dgc ${kind} ${open?'':'locked'} ${i===0?'hl':''}" style="${area}"><div class="dgart">${dgArt(i)}</div><div class="dgshade"></div>
 <div class="dgtxt"><div class="dgtl"><b>${g.n}</b>${lock}</div><span>${g.d}</span>${i===0?`<div class="dgprog"><div><small>진행 ${done} / 150 스테이지</small><div class="dgbar"><i style="width:${done/30*100}%"></i></div></div><em>입장 ›</em></div>`:''}</div></button>`}).join('')}</div>`}};
const RESD=[['골드 던전',3,'#ffd43b'],['경험치 던전',5,'#74c0fc'],['둥지 던전',8,'#8ce99a'],['모래시계 던전',10,'#ffa94d'],['촉매 던전',15,'#d0bfff'],['속성 던전',18,'#63e6be']];
SCENES.resd={html(){const lv=S.lab.lv;
 return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 20%,#4a3a10,#160d12 60%,#07060c)"></div><div class="labgrid" style="opacity:.6"></div>
<button class="btn gray back" onclick="go('dungeon')">←</button><div class="title out">시련 던전</div>
<div style="position:absolute;left:60px;right:60px;top:100px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px">${RESD.map(([n,l,c])=>{const open=lv>=l;return `<button onclick="${open?`lockMsg('${n}은 준비 중이에요')`:`lockMsg('연구소장 Lv.${l}에 개방됩니다')`}" class="dgcard small ${open?'':'locked'}" style="--c1:${c};--c2:${c}88"><b style="font-size:26px;margin-top:30px" class="out">${n}</b><div style="margin-top:auto;margin-bottom:20px;padding:7px 20px;border-radius:20px;font-size:17px;font-weight:900;background:${open?'linear-gradient(180deg,#ffe066,#f59f00)':'#0008'};color:${open?'#3a2300':'#cfd6ff'}">${open?'입장':'🔒 Lv.'+l+' 개방'}</div></button>`}).join('')}</div>`}};

// ===== 내 드래곤 =====
let FIL={star:null,attr:null,sort:'star'};
function listL(){let L=S.dragons.filter(d=>labMatches(d,labFilters.list));if(FIL.star)L=L.filter(d=>byId[d.sid].t===FIL.star);if(FIL.attr)L=L.filter(d=>byId[d.sid].a===FIL.attr);
 const pw=d=>power(stats(d)),st=d=>STARS.indexOf(byId[d.sid].t);L.sort(FIL.sort==='pw'?(a,b)=>pw(b)-pw(a):FIL.sort==='star'?(a,b)=>st(b)-st(a)||G.indexOf(b.comp||b.g)-G.indexOf(a.comp||a.g)||(b.lv||1)-(a.lv||1)||pw(b)-pw(a):(a,b)=>G.indexOf(b.g)-G.indexOf(a.g)||st(b)-st(a)||pw(b)-pw(a));return L}
function navDetail(uid,dir){const L=listL();if(L.length<2)return;let i=L.findIndex(d=>d.uid===uid);if(i<0)i=0;const n=L[(i+dir+L.length)%L.length];go('detail',n.uid,true);const c=document.getElementById('dcardbig');if(c){c.classList.add(dir>0?'swin-r':'swin-l')}}
SCENES.list={html(){const L=listL();
 return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 30% 0%,#2a3a7a,#0b1230 70%)"></div><button class="btn gray back" onclick="go('main')">←</button><div class="title out" style="font-size:30px">드래곤 둥지 <span style="font-size:18px;color:#cfd6ff">${S.dragons.length}마리</span></div>
<div class="roster-toolbar" style="position:absolute;right:20px;top:14px;display:flex;gap:8px;align-items:center"><button class="btn compare-entry" onclick="openOwnedComparison()">내 드래곤 비교</button>${[['pw','전투력순'],['star','별 등급순'],['g','성장등급순']].map(([k,t])=>`<button class="tab lg ${FIL.sort===k?'on':''}" style="font-size:17px;padding:9px 16px" onclick="FIL.sort='${k}';go('list')">${t}</button>`).join('')}<button class="btn red" style="padding:10px 16px;font-size:16px;margin-left:6px" onclick="openBulk()">일괄 놓아주기</button></div>
${labFilterBar('list',labRecords('list'))}
<div class="scroll" style="position:absolute;left:10px;right:10px;top:168px;bottom:0;padding:6px 0 24px"><div class="grid5">${L.map(d=>dcard(d)).join('')||'<div style="color:#aab3d6;font-size:18px;grid-column:1/6;text-align:center;margin-top:60px">조건에 맞는 드래곤이 없어요</div>'}</div></div>`}};
function dcard(d,on){const sp=byId[d.sid];const inP=S.party.includes(d.uid),trip=S.trip===d.uid;return `<div class="dcard big" onclick="${on||`go('detail','${d.uid}')`}" style="background:linear-gradient(135deg,#fff,${SC[sp.t]} 30%,${SC[sp.t]} 70%,#fff8);box-shadow:0 6px 14px #0007,0 0 18px ${SC[sp.t]}88"><div class="in" style="background:radial-gradient(ellipse at 50% 55%,${AC[sp.a]}55,transparent 65%),linear-gradient(180deg,color-mix(in srgb,${SC[sp.t]} 55%,#2c3870) 0%,color-mix(in srgb,${SC[sp.t]} 30%,#1e2858) 58%,#18204a 100%)">
<div style="position:absolute;left:8px;top:8px;z-index:2">${ai(sp.a,30)}</div><div style="position:absolute;right:8px;top:8px;z-index:2;text-align:center"><div style="font-size:12px;font-weight:900;color:#cfd6ff;margin-bottom:1px">성장</div>${grw(d.g,32)}</div>
<div style="height:176px;display:flex;align-items:flex-end;justify-content:center;padding-top:26px"><img src="${imgT(sp.id)}" loading="lazy" style="${isz(sp,124,200,150)};width:auto;margin:0;object-fit:contain"></div><div class="nm out" style="font-size:20px;margin-top:6px">${esc(sp.n)}</div><div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-top:5px">${sc(sp.t)}<b class="out" style="font-size:17px">Lv.${d.lv}</b></div><div class="out" style="font-size:17px;font-weight:900;color:#ffe14d;margin-top:3px">⚔ ${fmt(power(stats(d)))}</div></div></div>`}

// ===== 상세 =====
let DTAB='stat';
function skArt(sid,slot,sz){const n=typeof SKI!=='undefined'&&SKI[sid]&&SKI[sid][slot];if(n==null||n===false)return '';const sh=Math.floor(n/64),c=n%64;return `<div class="skart" style="width:${sz}px;height:${sz}px;flex:none;background-image:url(img/sk2/s${sh}.webp);background-position:${(c%8)*100/7}% ${Math.floor(c/8)*100/7}%"></div>`}
function skBadge(sid,slot,sz,bd){const a=skArt(sid,slot,sz-6);const sp=byId[sid];return `<div style="width:${sz}px;height:${sz}px;flex:none;border-radius:14px;padding:3px;background:${bd};box-shadow:0 3px 8px #0009"><div style="width:100%;height:100%;border-radius:11px;background:radial-gradient(circle at 40% 30%,${AC[sp.a]}aa,${AD[sp.a]} 70%,#0a0d1e);display:flex;align-items:center;justify-content:center;overflow:hidden">${a}</div></div>`}
function skIcon(sp,k,i,sz=66){const t=k[0];const col=AC[sp.a];const ult=t==='필살기',basic=t==='기본 공격';
 const path=basic?'<path d="M14 46 L40 14 M22 50 L48 18 M30 54 L54 26" stroke="#fff" stroke-width="5" stroke-linecap="round"/>':ult?'<path d="M32 6 L38 24 L56 18 L44 32 L58 44 L39 42 L32 60 L25 42 L6 44 L20 32 L8 18 L26 24 Z" fill="#fff6" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="33" r="7" fill="#fff"/>':'<circle cx="32" cy="32" r="17" fill="none" stroke="#fff" stroke-width="5"/><path d="M32 8v10M32 46v10M8 32h10M46 32h10" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
 const bd=ult?'linear-gradient(135deg,#ffd43b,#e03131)':basic?'linear-gradient(135deg,#ced4da,#5c677d)':'linear-gradient(135deg,#a5d8ff,#1c7ed6)';
 const art=skArt(sp.id,'k'+i,sz-6);
 return `<button onclick="event.stopPropagation();skTip('${sp.id}',${i},this)" style="display:flex;flex-direction:column;align-items:center;gap:3px;background:none;padding:0"><div style="width:${sz}px;height:${sz}px;border-radius:14px;padding:3px;background:${bd};box-shadow:0 4px 10px #0009${ult?',0 0 16px #ff8787aa':''}"><div style="width:100%;height:100%;border-radius:11px;background:radial-gradient(circle at 40% 30%,${col}aa,${AD[sp.a]} 70%,#0a0d1e);display:flex;align-items:center;justify-content:center;overflow:hidden">${art||`<svg viewBox="0 0 64 64" width="${sz*.72}" height="${sz*.72}">${path}</svg>`}</div></div><span class="out" style="font-size:14px;font-weight:900">${basic?'기본기':ult?'필살기':t}</span></button>`}
function skTip(sid,i,btn){const old=document.getElementById('skbub');const same=old&&old.dataset.i==String(i);if(old)old.remove();if(same)return;const sp=byId[sid],k=sp.sk[i];const wrap=btn.parentNode;
 if(getComputedStyle(wrap).position==='static')wrap.style.position='relative';
 const b=document.createElement('div');b.id='skbub';b.dataset.i=i;const ult=k[0]==='필살기';
 b.style.cssText=`position:absolute;left:${Math.max(0,btn.offsetLeft-10)}px;bottom:calc(100% + 14px);width:340px;padding:12px 16px;border-radius:16px;background:#0b1230f2;box-shadow:0 0 0 2px ${ult?'#ff8787':'#74c0fc'},0 10px 24px #000a;z-index:20;animation:pop .22s cubic-bezier(.2,1.6,.4,1);text-align:left`;
 b.innerHTML=`<div style="display:flex;align-items:center;gap:8px"><span style="font-size:14px;color:${ult?'#ff8787':'#74c0fc'};font-weight:900">${k[0]}</span><b style="font-size:20px">${esc(k[1])}</b><span style="margin-left:auto;font-size:14px;color:#ffe28a;font-weight:800">${esc(k[3])}</span></div><div style="font-size:17px;line-height:1.55;margin-top:6px;color:#e7ebff">${esc(k[2])}</div><i style="position:absolute;left:${Math.min(300,btn.offsetWidth/2+10-9)}px;bottom:-9px;width:18px;height:18px;background:#0b1230f2;transform:rotate(45deg);box-shadow:2px 2px 0 0 ${ult?'#ff8787':'#74c0fc'}"></i>`;
 wrap.appendChild(b);setTimeout(()=>document.addEventListener('pointerdown',function f(e){if(e.target.closest&&e.target.closest('#skbub'))return;const x=document.getElementById('skbub');if(x)x.remove();document.removeEventListener('pointerdown',f,true)},true),0)}
function skPop(sid,i){const sp=byId[sid],k=sp.sk[i];const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};
 m.innerHTML=`<div class="glass pop" style="width:520px;padding:24px"><div style="display:flex;gap:16px;align-items:center">${skIcon(sp,k,i,84).replace(/onclick="[^"]*"/,'')}<div><div style="font-size:15px;color:#ffe28a;font-weight:800">${k[0]}</div><b style="font-size:26px">${esc(k[1])}</b><div style="font-size:16px;color:#aab3d6;margin-top:2px">재사용 ${esc(k[3])}</div></div></div><div style="font-size:19px;line-height:1.7;margin-top:14px;padding:14px 16px;border-radius:14px;background:#0b1230aa">${esc(k[2])}</div><div style="text-align:right;margin-top:14px"><button class="btn gray" onclick="closeModal()">닫기</button></div></div>`;$('#game').appendChild(m)}
const CATN=['공격','속도','방어','치명','체력','적중'];
SCENES.detail={html(uid){const d=byUid(uid);if(!d)return '';const sp=byId[d.sid],c=AC[sp.a],s=SC[sp.t];const st=stats(d),gw=growth(d),pb=persBonus(d.pers);
 const LG=LOWT(sp.t)?'A':'S';
 const ms=measured(d)||gw,ini=initStat(d),lgv=liveGrades(d,d.acc,d.lv);const rows=ST.map((n,i)=>{const base=sp.g[i]*GM[LG],gb=sp.g[i]*GM[d.g],mine=ms[i],diff=mine-base;return `<tr style="border-top:1px solid #ffffff14;height:48px"><td style="text-align:left;color:${STC[n]};font-weight:900;font-size:18px">${n}${pb[n]?`<span style="color:#ffd43b;font-size:13px"> ▲성격</span>`:''}</td><td style="font-weight:900;font-size:20px">${fmt(st[i])}</td><td style="color:#aab3d6;font-size:16px">${ini[i]}</td><td>${gr(statGrade(d.r[i]),26)}</td><td style="color:#aab3d6;font-size:16px">${base.toFixed(2)}</td><td style="color:#e7ebff;font-size:16px;background:#ffffff08">${gb.toFixed(2)}</td><td style="font-weight:900;font-size:18px;color:${STC[n]}"><div style="position:relative"><div style="position:absolute;left:0;right:0;bottom:-8px;height:5px;border-radius:3px;background:#0008"><div style="width:${Math.min(100,mine/base*80)}%;height:5px;border-radius:3px;background:${STC[n]}"></div><i style="position:absolute;left:80%;top:-2px;width:2px;height:9px;background:#fff"></i></div>${d.lv>1?mine.toFixed(2):'-'}</div></td><td style="color:${diff>=0?'#ff6b6b':'#4dabf7'};font-weight:900;font-size:16px">${d.lv<=1?'-':Math.abs(diff)<.005?'±0':(diff>0?'▲':'▼')+Math.abs(diff).toFixed(2)}</td><td>${lgv?gr(lgv.per[i],28):'<span style="color:#ffffff55">-</span>'}</td></tr>`}).join('');
 const pwS=a=>a[0]/4+a.slice(1).reduce((p,q)=>p+q,0);const totRow=`<tr style="border-top:2px solid #ffd43b66;height:54px;background:#ffd43b10"><td style="text-align:left;color:#ffe28a;font-weight:900;font-size:18px">종합</td><td style="font-weight:900;font-size:20px;color:#ffe14d">${fmt(power(st))}</td><td style="color:#aab3d6;font-size:16px">${fmt(pwS(ini))}</td><td>${gr(d.comp,28)}</td><td style="color:#aab3d6;font-size:16px">${(pwS(sp.g)*GM[LG]).toFixed(2)}</td><td style="font-size:16px;background:#ffffff08">${(pwS(sp.g)*GM[d.g]).toFixed(2)}</td><td style="font-weight:900;font-size:18px;color:#ffe14d">${d.lv>1?pwS(ms).toFixed(2):'-'}</td><td style="color:${pwS(ms)>=pwS(sp.g)*GM[LG]?'#ff6b6b':'#4dabf7'};font-weight:900;font-size:16px">${d.lv<=1?'-':(()=>{const df=pwS(ms)-pwS(sp.g)*GM[LG];return Math.abs(df)<.005?'±0':(df>0?'▲':'▼')+Math.abs(df).toFixed(2)})()}</td><td>${lgv?gr(lgv.tot,34):'<span style="color:#ffffff55">-</span>'}</td></tr>`;
 const reg=S.dex[d.sid]&&S.dex[d.sid].uid===d.uid;const inP=S.party.includes(d.uid);
 const tabs=[['stat','능력치'],['cat','촉매'],['skill','스킬'],['grow','성장표'],['story','이야기']];
 let body='';
 if(DTAB==='stat')body=`<table style="width:100%;border-collapse:collapse;text-align:center"><tr style="color:#ffe28a;font-size:14px;font-weight:800;height:30px"><td style="text-align:left">능력치</td><td>현재</td><td>초기</td><td>자질</td><td>${LG}급 기준</td><td style="background:#ffffff08">내 등급${grw(d.g,18)}</td><td>실제 성장</td><td>${LG}급과 차이</td><td>성장 등급</td></tr>${rows}${totRow}</table>
<div style="margin-top:8px;font-size:14px;color:#aab3d6;line-height:1.5">성장치는 레벨 1당 오른 양 · 실제 성장 = (현재 − 초기) ÷ 오른 레벨 · 레벨업마다 조금씩 들쭉날쭉해서 성장 등급이 오르내려요 · 흰 선 = ${LG}급</div>
${sp.p?`<div style="margin-top:12px;padding:12px 16px;border-radius:14px;background:#2a1d4aaa;box-shadow:0 0 0 1px #b197fc55;display:flex;gap:12px;align-items:center">${skBadge(sp.id,'p',56,'linear-gradient(135deg,#d0bfff,#7048e8)')}<div><b style="color:#d0bfff;font-size:18px">✦ 패시브 · ${esc(sp.p[0])}</b><div style="font-size:17px;margin-top:4px;line-height:1.6">${esc(sp.p[1])}</div></div></div>`:''}`;
 if(DTAB==='skill')body=sp.sk.map((k,i)=>`<div style="display:flex;gap:14px;align-items:center;background:#0b1230aa;border-radius:14px;padding:12px 14px;margin-bottom:10px">${skIcon(sp,k,i,60)}<div style="flex:1"><div style="display:flex;gap:8px;align-items:center"><b style="font-size:19px">${esc(k[1])}</b><span style="margin-left:auto;color:#ffe28a;font-size:15px">${esc(k[3])}</span></div><div style="margin-top:4px;color:#dfe4ff;font-size:17px;line-height:1.55">${esc(k[2])}</div></div></div>`).join('')+(sp.p?`<div style="display:flex;gap:14px;align-items:center;background:#2a1d4aaa;border-radius:14px;padding:12px 14px;margin-bottom:10px">${skBadge(sp.id,'p',60,'linear-gradient(135deg,#d0bfff,#7048e8)')}<div><b style="color:#d0bfff;font-size:18px">✦ 패시브 · ${esc(sp.p[0])}</b><div style="font-size:17px;margin-top:4px">${esc(sp.p[1])}</div></div></div>`:'')+(sp.ld?`<div style="display:flex;gap:14px;align-items:center;background:#4a3a0faa;border-radius:14px;padding:12px 14px;box-shadow:0 0 0 1px #ffd43b66">${skBadge(sp.id,'l',60,'linear-gradient(135deg,#ffe066,#f08c00)')}<div><b style="color:#ffe066;font-size:18px">👑 파티장 · ${esc(sp.ld[0])}</b><div style="font-size:17px;margin-top:4px">${esc(sp.ld[1])}</div><div style="font-size:13px;color:#aab3d6;margin-top:2px">파티 첫 칸(파티장)에 두면 전투에서 발동</div></div></div>`:'');
 if(DTAB==='grow'){const gm=sp.g.map(v=>v*GM[d.g]);const act=measured(d);const lv1=!act;const cur=act||gw;const pct=cur.reduce((a,v,i)=>a+v/gm[i],0)/6*100-100;const good=pct>=0;
  const mine=`<tr style="height:48px;background:${good?'#2b8a3e33':'#c9242433'};box-shadow:inset 0 0 0 2px ${good?'#51cf66':'#ff6b6b'}"><td style="font-weight:900;font-size:15px;color:${good?'#8ce99a':'#ffa8a8'}">${lv1?'↳ 타고난 예상':'↳ 실제 성장'}</td>${cur.map((v,i)=>{const df=v-gm[i];return `<td style="line-height:1.15"><b style="color:${STC[ST[i]]};font-size:18px">${v.toFixed(2)}</b><div style="font-size:15px;font-weight:900;color:${df>=0?'#69db7c':'#ff8787'}">${df>=0?'▲':'▼'}${Math.abs(df).toFixed(2)}</div></td>`}).join('')}<td style="line-height:1.15"><b style="font-size:18px">${cur.reduce((a,b)=>a+b,0).toFixed(1)}</b><div style="font-size:15px;font-weight:900;color:${good?'#69db7c':'#ff8787'}">평균 ${good?'+':''}${pct.toFixed(1)}%</div></td></tr>`;
  const bars=ST.map((n,i)=>{const r=cur[i]/gm[i];return `<div style="display:flex;align-items:center;gap:10px;margin:7px 0"><b style="width:44px;color:${STC[n]};font-size:17px">${n}</b><div style="flex:1;height:18px;border-radius:9px;background:#0009;position:relative;overflow:hidden"><div style="position:absolute;left:50%;top:0;bottom:0;width:${Math.min(50,Math.abs(r-1)*250)}%;${r>=1?'':'transform:translateX(-100%);'}background:${r>=1?'linear-gradient(90deg,#51cf66aa,#51cf66)':'linear-gradient(90deg,#ff6b6b,#ff6b6baa)'};border-radius:9px"></div><i style="position:absolute;left:50%;top:-2px;bottom:-2px;width:3px;margin-left:-1px;background:#fff"></i></div><b style="width:70px;text-align:right;font-size:16px;color:${r>=1?'#69db7c':'#ff8787'}">${r>=1?'+':''}${((r-1)*100).toFixed(1)}%</b></div>`}).join('');
  body=(lv1?`<div style="display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:16px;background:linear-gradient(90deg,#1c7ed655,#0b1230aa);margin-bottom:10px"><div style="font-size:38px">🥚</div><div><b style="font-size:20px;color:#a5d8ff">아직 Lv.1이라 실제로 큰 기록이 없어요</b><div style="font-size:15px;color:#cfd6ff;margin-top:2px">레벨이 오르면 실제로 얼마나 컸는지 여기서 비교해 줘요</div></div></div>`:`<div style="display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:16px;background:${good?'linear-gradient(90deg,#2b8a3e55,#0b1230aa)':'linear-gradient(90deg,#c9242455,#0b1230aa)'};margin-bottom:10px"><div style="font-size:40px">${pct>=4?'🔥':good?'🌱':'💧'}</div><div><div style="font-size:15px;color:#cfd6ff">Lv.1 → Lv.${d.lv} 동안 실제로 큰 양 · 내 성장등급 ${grw(d.g,22)} 기준과 비교</div><b style="font-size:21px;color:${good?'#8ce99a':'#ffa8a8'}">${pct>=4?'기준보다 아주 잘 크고 있어요!':good?'기준보다 잘 크고 있어요':'기준보다 조금 덜 크고 있어요'} (평균 ${good?'+':''}${pct.toFixed(1)}%)</b></div></div>
<div style="padding:6px 14px 10px;border-radius:14px;background:#0b1230aa;margin-bottom:12px"><div style="font-size:14px;color:#aab3d6;margin:4px 0 2px">능력치별 · 가운데 흰 선 = 내 등급(${d.g}) 기준 · 오른쪽 초록은 더 잘 큼, 왼쪽 빨강은 덜 큼</div>${bars}</div>`)+`<div style="font-size:15px;color:#ffe28a;font-weight:800;margin:2px 0 4px">성장 등급별 · 레벨이 1 오를 때마다 오르는 능력치</div>
<table style="width:100%;border-collapse:collapse;text-align:center;font-size:17px"><tr style="color:#ffe28a;font-weight:800;height:34px"><td>성장</td>${ST.map(n=>`<td style="color:${STC[n]}">${n}</td>`).join('')}<td>합</td></tr>${G.map(g=>`<tr style="height:38px;border-top:1px solid #ffffff12;${g===d.g?'background:#ffd43b22;box-shadow:inset 0 0 0 2px #ffd43b':''}${(LOWT(sp.t)&&G.indexOf(g)>5)||G.indexOf(g)>8?';opacity:.45':''}"><td>${gr(g,26)}${g===d.g?'<span style="font-size:14px;color:#ffd43b;font-weight:900"> 내 등급</span>':''}</td>${sp.g.map(v=>`<td>${(v*GM[g]).toFixed(2)}</td>`).join('')}<td><b>${(sp.g.reduce((a,b)=>a+b,0)*GM[g]).toFixed(1)}</b></td></tr>${g===d.g?mine:''}`).join('')}</table><div style="font-size:14px;color:#aab3d6;margin-top:8px">${LOWT(sp.t)?'1~3성은 성장등급 A가 최대예요 · 흐린 줄은 닿을 수 없는 등급':'부화 최대 S · S+·SS는 각성(연구소장 Lv.35)으로 · 흐린 줄은 아직 열리지 않은 등급'}</div>`}
 if(DTAB==='cat')body=catTab(d);
 if(DTAB==='story')body=`<div style="background:#0b1230aa;border-radius:14px;padding:16px 18px;line-height:1.8;font-size:18px"><div style="color:#ffe28a;font-weight:900;margin-bottom:4px">알 설명</div>${esc(sp.eg)}<div style="color:#ffe28a;font-weight:900;margin:12px 0 4px">이야기</div>${esc(sp.ds)}</div><div style="margin-top:12px;color:#cfd6ff;font-size:16px">${d.parents?`혈통 · 주부모 ${esc(d.parents[0])} · 보조부모 ${esc(d.parents[1])}`:'혈통 · 야생 / 선물'}</div>`;
 const catOpen=S.lab.lv>=15;
 return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 25% 60%,${c}55,transparent 55%),linear-gradient(180deg,#1b2246,#0b1024)"></div>
<button class="btn gray back" onclick="const b=DBACK||'list';DBACK=null;go(b)">←</button><div class="title out">드래곤 상세 <span style="font-size:17px;color:#cfd6ff">${listL().findIndex(x=>x.uid===uid)+1} / ${listL().length}</span></div>
<div id="dcardbig" style="position:absolute;left:44px;top:66px;width:500px;height:548px;border-radius:24px;padding:4px;background:linear-gradient(135deg,${s},${s}44,${s});box-shadow:0 0 30px ${s}66">
<div style="position:relative;height:100%;border-radius:20px;overflow:hidden;background:radial-gradient(ellipse at 50% 45%,${c}77,#141a38 70%)">
<div class="sweep"></div><div class="detail-rank">${collectionStars(sp.t,24,d.p3)}</div>
<div style="position:absolute;right:16px;top:12px;text-align:center;z-index:2"><div style="width:84px;height:84px;transform:rotate(8deg);border:5px solid ${GC[d.g]==='rb'?'#ffd43b':GC[d.g]};border-radius:14px;display:flex;align-items:center;justify-content:center;color:${GC[d.g]==='rb'?'#ffd43b':GC[d.g]};font-size:48px;font-weight:900;background:#fff1">${d.g}</div><div class="out" style="font-size:14px;font-weight:900;margin-top:6px">성장 등급</div></div>
<div style="position:absolute;left:0;right:0;top:36px;height:250px;display:flex;align-items:flex-end;justify-content:center;pointer-events:none"><img class="breath" src="${img(sp.id)}" style="${isz(sp,190,400,245)};filter:drop-shadow(0 0 14px ${c}88) drop-shadow(0 8px 6px #0007)"></div>
<div class="dskl" style="position:absolute;right:14px;top:122px;display:flex;flex-direction:column;gap:0px;z-index:3">${sp.sk.map((k,i)=>skIcon(sp,k,i,40)).join('')}</div>

<div style="position:absolute;left:0;right:0;bottom:0;padding:12px 20px 16px;background:linear-gradient(transparent,#070b1ef2 26%)"><div style="display:flex;align-items:center;gap:10px;margin-top:0">${ai(sp.a,36)}<b class="out" style="font-size:32px">${esc(sp.n)}</b><span style="font-size:20px;color:#cfd6ff;font-weight:900">Lv.${d.lv}</span><span style="margin-left:auto;font-size:17px;font-weight:900;padding:4px 12px;border-radius:12px;background:#ffffff14;color:#e7ebff">${esc(sp.r)} · ${sp.ty==='P'?'물리':'마법'}</span></div>
<div style="display:flex;align-items:center;gap:10px;margin-top:8px">${d.pers?`<button type="button" class="dpers4" onclick="event.stopPropagation();persPop('${uid}')"><small>성격</small>${pchip8(d.pers,20)}<em aria-hidden="true">›</em></button><div class="dpb">${Object.entries(pb).map(([k,v])=>`<span>${k} <b>+${v}%</b></span>`).join('')}</div>`:'<span style="font-size:16px;color:#cfd6ff;font-weight:800">성격은 4성부터 생겨요</span>'}</div>
<div class="detail-xp">${dragonXpMeter(d)}${d.lv<100?`<button class="dfeed" onclick="feedFor('${uid}')"><img src="img/ui4/i_potion.webp" alt="">경험치 주기</button>`:''}</div></div></div></div>
<button class="navarr" style="left:6px;top:300px;width:34px" onclick="navDetail('${uid}',-1)">‹</button><button class="navarr" style="left:548px;top:300px;width:34px" onclick="navDetail('${uid}',1)">›</button>
<div class="glass" style="position:absolute;left:584px;top:66px;right:20px;height:548px;padding:14px 18px;display:flex;flex-direction:column">
<div style="display:flex;gap:10px;align-items:center;font-size:17px;color:#cfd6ff;font-weight:800">종합 자질${gr(d.comp,36)}<span style="margin-left:8px">성장</span>${grw(d.g,36)}<span style="margin-left:14px">전투력</span><b style="font-size:30px;color:#ffe14d">${fmt(power(st))}</b>${sp.op?`<span style="margin-left:auto;padding:4px 12px;border-radius:10px;background:${sp.op==='사기'?'#e03131':'#1c7ed6'};font-weight:900;font-size:15px;color:#fff">${sp.op==='사기'?'💥 사기':'🎯 땡잡이'}</span>`:''}</div>
<div style="display:flex;gap:8px;margin:10px 0 8px">${tabs.map(([k,t])=>`<button class="tab lg ${DTAB===k?'on':''}" style="font-size:18px;padding:10px 18px" onclick="DTAB='${k}';go('detail','${uid}',true)">${t}</button>`).join('')}</div>
<div class="scroll" style="flex:1;min-height:0;padding-right:4px">${body}</div>
<div style="display:flex;gap:8px;margin-top:12px">
<button class="btn ${mainPartner()&&mainPartner().uid===uid?'gray':'gold'}" style="flex:1;font-size:17px" onclick="S.main='${uid}';save();toast('대표 파트너로 정했어요!');go('detail','${uid}',true)">${mainPartner()&&mainPartner().uid===uid?'대표 파트너 ✓':'대표 파트너'}</button>
<button class="btn" style="flex:1;font-size:17px" onclick="registerDex('${uid}')">${reg?'도감 등록됨 ✓':'도감 등록'}</button>
<button class="btn" style="flex:1;font-size:17px" onclick="MIXP.a='${uid}';go('mix')">믹스 주부모</button><button class="btn ${S.trip===uid?'gold':'gray'}" style="flex:.8;font-size:17px" onclick="toggleTrip('${uid}')">${S.trip===uid?'견학 중':'견학'}</button>
${AWMAX(sp.t)?`<button class="btn" style="flex:.8;font-size:17px;background:linear-gradient(180deg,#e599f7,#9c36b5)" onclick="awakenOpen('${uid}')">✨각성${d.aw?` ${d.aw}`:''}</button>`:''}<button class="btn red" style="flex:.8;font-size:17px" onclick="release('${uid}')">놓아주기</button></div></div>
<div id="dstrip" class="dstrip hscroll">${listL().map(x=>{const xs=byId[x.sid];return `<button class="dsi ${x.uid===uid?'on':''}" style="--t:${SC[xs.t]}" onclick="go('detail','${x.uid}',true)"><div class="dsf" style="background-image:url(${faceImg(xs.id)})"></div><span class="dst">${collectionStars(xs.t,8,x.p3)}</span><span class="dsl">Lv.${x.lv}</span>${S.party.includes(x.uid)?'<i class="dsp"></i>':''}</button>`}).join('')}</div>`},
 after(uid){const ds=document.getElementById('dstrip'),on=ds&&ds.querySelector('.dsi.on');if(on)ds.scrollLeft=on.offsetLeft-ds.clientWidth/2+on.offsetWidth/2;const c=document.getElementById('dcardbig');if(!c)return;let st=null;c.addEventListener('pointerdown',e=>{st=[e.clientX,e.clientY]});c.addEventListener('pointerup',e=>{if(!st)return;const [dx]=gdel(e.clientX-st[0],e.clientY-st[1]);st=null;if(Math.abs(dx)>50)navDetail(uid,dx<0?1:-1)})}};
function toggleTrip(uid){if(S.lab.lv<5){lockMsg('견학은 연구소장 Lv.5에 개방됩니다');return}if(S.party.includes(uid)){lockMsg('파티에 있는 드래곤은 견학을 못 가요');return}S.trip=S.trip===uid?null:uid;save();go('detail',uid,true);toast(S.trip?'다음 전투부터 견학을 따라가요 (경험치 60%)':'견학을 그만뒀어요')}
function toggleParty(uid){const i=S.party.indexOf(uid);if(i>=0){if(S.party.length<=1){toast('파티에 최소 1마리는 있어야 해요');return}S.party.splice(i,1)}else{if(S.party.length>=4){toast('파티는 4마리까지예요. 한 마리를 먼저 빼 주세요');return}S.party.push(uid)}save();go('detail',uid)}
function registerDex(uid){const d=byUid(uid);const old=S.dex[d.sid];const pw=Math.round(power(stats(d)));
 S.dex[d.sid]={uid,lv:d.lv,g:d.g,comp:d.comp,pers:d.pers,pw,r:d.r,growthPair:growthPair(d),t:Date.now()};if(!old)S.cnt.reg++;save(true);toast(old?'더 좋은 기록으로 바꿨어요':'도감에 등록했어요!');go('detail',uid)}
function release(uid){if(S.party.includes(uid)&&S.party.length<=1){toast('마지막 파티원은 놓아줄 수 없어요');return}if(!confirmBox('정말 놓아줄까요? 되돌릴 수 없어요.',()=>{const d=byUid(uid);const g=relGold(byId[d.sid].t);const es=essGive(d);S.gold+=g;S.dragons=S.dragons.filter(x=>x.uid!==uid);S.party=S.party.filter(x=>x!==uid);save(true);toast(`골드 ${g} 받았어요${es?` · 각성의 정수 ${es}`:''}`);go('list')}))return}
let BULK={star:1,g:3};
function bulkTargets(){return S.dragons.filter(d=>!S.party.includes(d.uid)&&!(S.dex[d.sid]&&S.dex[d.sid].uid===d.uid)&&STARS.indexOf(byId[d.sid].t)<BULK.star&&G.indexOf(d.comp)<=BULK.g&&!d.lock)}
function openBulk(){closeModal();const L=bulkTargets();const gold=L.reduce((a,d)=>a+({'1성 일반':50,'2성 고급':120,'3성 희귀':300,'4성 영웅':1000,'4성 영웅+':1500}[byId[d.sid].t]||4000),0);const m=document.createElement('div');m.className='modal';
 m.innerHTML=`<div class="glass pop" style="width:620px;padding:22px"><div style="display:flex;align-items:center"><b style="font-size:21px">일괄 놓아주기</b><button class="btn gray" style="margin-left:auto;padding:6px 12px" onclick="closeModal()">닫기</button></div>
<div style="margin:14px 0 6px;font-weight:800">별 등급 (이하)</div><div style="display:flex;gap:6px">${STARS.slice(0,5).map((t,i)=>`<button class="chip ${BULK.star===i+1?'on':''}" style="color:${BULK.star===i+1?'#111':SC[t]}" onclick="BULK.star=${i+1};openBulk()">${compactRarity(t)} 이하</button>`).join('')}</div>
<div style="margin:12px 0 6px;font-weight:800">자질 (이하)</div><div style="display:flex;gap:4px;flex-wrap:wrap">${G.slice(0,7).map((g,i)=>`<button class="chip ${BULK.g===i?'on':''}" onclick="BULK.g=${i};openBulk()">${g} 이하</button>`).join('')}</div>
<div style="font-size:14px;color:#aab3d6;margin-top:10px">파티 · 도감 등록 개체는 빠져요</div>
<div class="scroll" style="display:flex;gap:6px;flex-wrap:wrap;max-height:150px;margin:10px 0">${L.map(d=>{const sp=byId[d.sid];return `<div style="display:flex;align-items:center;gap:4px;background:#0b1230aa;border-radius:10px;padding:3px 8px 3px 3px;font-size:14px"><img src="${imgT(sp.id)}" style="width:30px;height:26px;object-fit:contain">${esc(sp.n)} ${gr(d.comp,18)}</div>`}).join('')||'<span style="color:#aab3d6">해당하는 드래곤이 없어요</span>'}</div>
<button class="btn red" style="width:100%" ${L.length?'':'disabled'} onclick="doBulk()">${L.length}마리 놓아주기 · 골드 +${fmt(gold)}</button></div>`;$('#game').appendChild(m)}
function doBulk(){const L=bulkTargets();let g=0;L.forEach(d=>{g+=relGold(byId[d.sid].t);essGive(d)});const ids=new Set(L.map(d=>d.uid));S.dragons=S.dragons.filter(d=>!ids.has(d.uid));S.gold+=g;save(true);closeModal();toast(`${L.length}마리 놓아주고 골드 ${fmt(g)} 받았어요`);go('list')}
function confirmBox(t,ok){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="glass pop" style="padding:24px;width:420px;text-align:center"><div style="font-weight:800;margin-bottom:16px">${t}</div><div style="display:flex;gap:10px;justify-content:center"><button class="btn gray" id="cn">취소</button><button class="btn red" id="ok">확인</button></div></div>`;$('#game').appendChild(m);m.querySelector('#cn').onclick=()=>m.remove();m.querySelector('#ok').onclick=()=>{m.remove();ok()};return true}

// ===== 믹스 =====
let MIXP={a:null,b:null,pickFor:null};
const josa=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c<11172&&c%28?'은':'는'};function mixCap(d){
 const stars=SNUM(byId[d.sid].t);
 if(stars<=2)return stars;
 if(stars===3)return d.p3?5:3;
 return stars===4?5:10;
}
const MIXRG=5*60000;
function mixSync(d){const cap=mixCap(d),now=Date.now();
 if(d.once){
  // Early light/dark reward dragons had one lifetime charge. Carry its use forward.
  const spent=d.mc===0||d.mlock?1:0;
  d.mc=cap-spent;d.mlock=d.mc===0;d.mt=d.mt||now;d.mv=4;
  delete d.once;
 }
 if(d.mc==null){d.mc=cap;d.mv=4;d.mt=now}if(d.mv!==4){d.mv=4;if(d.mc<=0){d.mlock=true;d.mt=now}}
 if(d.mc>cap)d.mc=cap;if(d.mc<0)d.mc=0;
 if(d.mc>0)d.mlock=false;
 if(!d.mc&&!d.mlock){d.mlock=true;d.mt=d.mt||now}
 if(d.mlock&&now-(d.mt||now)>=MIXRG){d.mc=cap;d.mlock=false}
 if(d.mc>=cap){d.mc=cap;d.mlock=false}}
function mixLeft(d){mixSync(d);return d.mlock?0:d.mc}
function mixNext(d){mixSync(d);if(!d.mlock)return '';const ms=MIXRG-(Date.now()-d.mt);const f=x=>{x=Math.max(0,Math.ceil(x/1000));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};return `충전 중 · ${f(ms)} 뒤 ${mixCap(d)}회 모두 회복`}
function mixInfo(){const A=byUid(MIXP.a),B=byUid(MIXP.b);if(!A||!B)return null;const ta=byId[A.sid].t,tb=byId[B.sid].t;
 if(!(ta in SCODE)||!(tb in SCODE))return {err:'2채널 1차는 1~4성 믹스만 돼요'};
 if(A.uid===B.uid)return {err:'서로 다른 두 마리를 골라 주세요'};
 if(mixLeft(A)<=0)return {exhausted:true,err:`${esc(byId[A.sid].n)}${josa(byId[A.sid].n)} 주부모 횟수를 다 썼어요<br>${mixNext(A)} · 보조부모로는 계속 쓸 수 있어요`};
 const key=mixGradeKey(A,B),row=MIX[key];
 if(!row)return {err:'이 두 등급은 조합할 수 없어요'};
 const nest=NEST[STARS[Math.max(STARS.indexOf(ta),STARS.indexOf(tb))]];
 const attr=mixBaseAttributes(byId[A.sid].a,byId[B.sid].a);
 return {row,key,nest,attr}}
const MIXOK=()=>!!S.prog['1-1'];let MIXTAB='prob';
SCENES.mix={html(){if(!MIXOK())return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 40% 40%,#1e4a7a,#0a1430 70%)"></div><button class="btn gray back" onclick="go('main')">←</button><div class="title out">믹스 연구소</div><div class="glass" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:30px 40px;text-align:center"><div style="font-size:54px">🔒</div><b style="font-size:24px">1장 1스테이지를 깨면 열려요</b><div style="color:#aab3d6;margin-top:8px">먼저 던전에서 첫 승리를 거둬 보세요!</div><button class="btn gold" style="margin-top:16px" onclick="go('map')">던전 가기</button></div>`;const A=byUid(MIXP.a),B=byUid(MIXP.b),info=mixInfo();
 const slot=(d,which,label,sub)=>{if(!d)return `<button onclick="MIXP.pickFor='${which}';go('mixpick')" class="mixslot empty"><div class="plus">+</div><b style="font-size:22px">${label} 고르기</b><div style="font-size:14px;color:#aab3d6;margin-top:4px">${sub}</div></button>`;
  const sp=byId[d.sid];const c=AC[sp.a],t=SC[sp.t];return `<button onclick="MIXP.pickFor='${which}';go('mixpick')" class="mixslot" style="background:linear-gradient(160deg,${t},${t}33 35%,${t}22 65%,${t});box-shadow:0 0 30px ${c}66,0 14px 30px #000a"><div class="in" style="background:radial-gradient(ellipse at 50% 62%,${c}88,${AD[sp.a]}55 45%,#0c1230 75%)">
<div class="ribbon" style="background:linear-gradient(90deg,${c},${c}88)">${label}<span>${sub}</span></div>
<div style="position:absolute;left:50%;top:268px;width:230px;height:46px;margin-left:-115px;border-radius:50%;background:radial-gradient(closest-side,${c},transparent);opacity:.8"></div>
<div style="position:absolute;left:0;right:0;top:58px;height:236px;display:flex;align-items:flex-end;justify-content:center"><img class="breath" src="${imgT(sp.id)}" style="${isz(sp,170,262,222)};filter:drop-shadow(0 0 12px ${c})"></div>
<div style="position:absolute;left:0;right:0;bottom:14px;display:flex;flex-direction:column;align-items:center;gap:6px"><div style="display:flex;gap:6px;align-items:center">${ai(sp.a,30)}${sc(sp.t,1)}</div><b class="out" style="font-size:25px">${esc(sp.n)}</b><div style="display:flex;gap:6px;align-items:center;font-size:15px;font-weight:800">${collectionGrades(d,24)}${d.pers?pchip8(d.pers):''}</div></div></div></button>`};
 const ready=info&&!info.err;
 const chips=mixMaterialLabels(info);
 const can=info&&!info.err&&S.nest>=info.nest;const ca=A?AC[byId[A.sid].a]:'#74c0fc',cb=B?AC[byId[B.sid].a]:'#74c0fc';
 return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,#2b2a6e,#0d1236 55%,#060818);overflow:hidden"><div class="labgrid"></div><div class="labglow" style="left:8%;top:30%;background:${ca}"></div><div class="labglow" style="right:8%;top:30%;background:${cb}"></div></div>
<button class="btn gray back" onclick="go('main')">←</button><div class="title out">믹스 연구소</div>
<header class="mix-toolbar">${mixRewardMeter(info)}
<button type="button" class="lab-route" onclick="go('hatch')">부화소 ›</button>
<span class="mix-stock"><img src="${UI('hour')}" alt="">모래시계 <b>${fmt(S.hour)}</b></span>
<span class="mix-stock"><img src="${UI('nestc')}" alt="">둥지 <b>${fmt(S.nest)}</b></span>
<span class="mix-stock"><img src="${UI('gnest')}" alt="">황금 둥지 <b>${fmt(S.gnest)}</b></span></header>
<div style="position:absolute;left:26px;top:80px">${slot(A,'a','주부모',A?(`주부모 ${mixLeft(A)}/${mixCap(A)}회${mixNext(A)?' · '+mixNext(A):''}`):'믹스하면 횟수가 줄어요')}</div><div style="position:absolute;right:26px;top:80px">${slot(B,'b','보조부모','믹스해도 횟수가 줄지 않아요')}</div>
<svg style="position:absolute;left:330px;top:120px;width:620px;height:200px;pointer-events:none" viewBox="0 0 620 200"><defs><linearGradient id="la" x1="0" x2="1"><stop offset="0" stop-color="${ca}" stop-opacity=".1"/><stop offset="1" stop-color="${ca}"/></linearGradient><linearGradient id="lb" x1="1" x2="0"><stop offset="0" stop-color="${cb}" stop-opacity=".1"/><stop offset="1" stop-color="${cb}"/></linearGradient></defs>
<path d="M0,110 C100,110 160,90 250,95" stroke="url(#la)" stroke-width="8" fill="none" class="beam" opacity="${A?1:.25}"/><path d="M620,110 C520,110 460,90 370,95" stroke="url(#lb)" stroke-width="8" fill="none" class="beam" opacity="${B?1:.25}"/></svg>
<div style="position:absolute;left:50%;top:70px;width:300px;height:250px;margin-left:-150px;display:flex;align-items:center;justify-content:center">
<svg class="magic" viewBox="0 0 200 200" style="position:absolute;width:290px;height:290px;top:-10px;opacity:${can?.95:.5}"><circle cx="100" cy="100" r="92" fill="none" stroke="#ffe28a" stroke-width="2" stroke-dasharray="4 6"/><circle cx="100" cy="100" r="78" fill="none" stroke="${ca}" stroke-width="3"/><circle cx="100" cy="100" r="64" fill="none" stroke="${cb}" stroke-width="2" stroke-dasharray="14 8"/>${[0,1,2,3,4,5].map(i=>{const a=i*60*Math.PI/180;return `<circle cx="${(100+Math.cos(a)*78).toFixed(1)}" cy="${(100+Math.sin(a)*78).toFixed(1)}" r="5" fill="#ffe28a"/>`}).join('')}<polygon points="100,22 168,139 32,139" fill="none" stroke="#ffe28a66" stroke-width="2"/><polygon points="100,178 32,61 168,61" fill="none" stroke="#ffe28a66" stroke-width="2"/></svg>
<div style="position:absolute;width:220px;height:220px;border-radius:50%;background:radial-gradient(closest-side,${can?'#fff7d6aa':'#ffffff33'},transparent)"></div>
<img src="img/mixegg.webp" class="${can?'eggdance':'eggidle'}" style="position:relative;height:200px;filter:drop-shadow(0 0 ${can?24:10}px ${can?'#ffe28a':'#9ec5ff'})"></div>
<div class="glass mix-preview ${ready?'':'lab-mix-empty'} ${info?.exhausted?'lab-mix-recovery':''}">
 ${ready?mixPanel(info):`<p>${info?info.err:'부모 두 마리를 고르면 확률과 예상 능력치가 보여요. 믹스 후에도 두 부모는 그대로 남아요.'}</p>
 <div class="${info?.exhausted?'mix-recovery-actions':''}"><button type="button" class="mxtbl" onclick="mixTable()">전체 확률표</button>
 ${info?.exhausted?`<button class="btn gold" onclick="MIXP.pickFor='a';go('mixpick')">다른 주부모 고르기</button><button class="btn" onclick="mixSwap()" ${mixLeft(B)>0?'':'disabled'}>두 부모 자리 바꾸기</button>`:''}</div>`}
</div>
${A&&B?'<button class="mixswap" onclick="mixSwap()">⇄ 부모 바꾸기</button>':''}
${chips.length?`<div class="mixchips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}
<section class="lab-mix-actions" aria-label="믹스 실행">
 <div class="mix-cost"><span><img src="${UI('nestc')}" alt="">필요한 둥지 <b>${ready?info.nest:'–'}</b> / 보유 ${fmt(S.nest)}</span>
 <label><input type="checkbox" id="gn" ${S.gnest?'':'disabled'}><img src="${UI('gnest')}" alt="">황금 둥지 <small>(자질↑)</small></label></div>
 <div class="mix-buttons"><button type="button" class="btn green" onclick="mixOptOpen()">재료${chips.length?' '+chips.length:''}</button>
 <button type="button" class="btn" ${mixBatchLimit(info)>=2?'':'disabled'} onclick="mixMany(${Math.max(2,mixBatchLimit(info))})">${mixBatchLimit(info)>=2?mixBatchLimit(info)+'회 연속':'연속 믹스'}</button>
 <button type="button" class="btn gold ${can?'glowbtn':''}" ${can?'':'disabled'} onclick="doMix()">믹스!</button></div>
</section>
${ready&&S.nest<info.nest?'<div class="mix-shortage">둥지가 모자라요. 스테이지를 클리어해 모을 수 있어요.</div>':''}`}};
SCENES.mixpick={html(){const other=MIXP.pickFor==='a'?MIXP.b:MIXP.a;const L=[...S.dragons].filter(d=>byId[d.sid].t!=='7성 태초').sort((a,b)=>STARS.indexOf(byId[b.sid].t)-STARS.indexOf(byId[a.sid].t));
 return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 40% 40%,#1e4a7a,#0a1430 70%)"></div><button class="btn gray back" onclick="go('mix')">←</button><div class="title out">${MIXP.pickFor==='a'?'주부모':'보조부모'} 고르기</div>
<div class="scroll" style="position:absolute;left:10px;right:10px;top:84px;bottom:0;padding:4px 0 24px"><div class="grid5">${L.map(d=>{if(d.uid===other){let h=dcard(d,`mixSwap()`);return h.replace('<div class="in"',`<div style="position:absolute;inset:0;z-index:4;border-radius:18px;background:#000a;display:flex;align-items:center;justify-content:center;pointer-events:none"><div style="padding:6px 14px;border-radius:12px;background:#ffd43b;color:#2a1a00;font-weight:900;font-size:17px">${MIXP.pickFor==='a'?'보조부모':'주부모'} · 누르면 자리 바꾸기</div></div><div class="in"`)}let h=dcard(d,`MIXP.${MIXP.pickFor}='${d.uid}';go('mix')`);if(MIXP.pickFor==='a'){const l=mixLeft(d);h=h.replace(/(<div class="dcard[^>]*>)/,m0=>(l?m0:m0.replace('style="','style="opacity:.5;'))+`<div style="position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);z-index:6;padding:4px 16px;border-radius:14px;font-size:21px;border:2px solid #fff8;font-weight:900;color:#fff;-webkit-text-stroke:.5px #000;background:${l?'#2b8a3e':'#868e96'};box-shadow:0 2px 6px #0008;white-space:nowrap;pointer-events:none">${l?`남은 횟수 ${l}/${mixCap(d)}`:'횟수 다 씀'}</div>`)}return h}).join('')}</div></div>`}};
function mixMany(n){const info=mixInfo();if(!info||info.err)return;let k=0;const res=[];for(;k<n&&S.nest>=info.nest&&mixLeft(byUid(MIXP.a))>0;k++){res.push(doMix(true))}closeModal();save(true);questCheck();
 const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="glass pop" style="padding:24px;text-align:center"><div style="color:#ffe28a;font-weight:800;margin-bottom:12px">알 ${res.length}개가 생겼어요!</div><div style="display:flex;gap:14px;justify-content:center">${res.map(e=>{const sp=byId[e.sid];return `<div>${eggSvg(sp,'shake',1)}<div style="font-weight:900;font-size:15px;margin-top:4px">${SN[sp.t]} ${SL(sp.t)}</div>${e.pers?`<span class="pq">성격 ?</span>`:''}</div>`}).join('')}</div><div style="display:flex;gap:10px;justify-content:center;margin-top:16px"><button class="btn gray" onclick="closeModal();go('mix')">닫기</button><button class="btn gold" onclick="closeModal();fillAll();go('hatch')">부화소에 모두 넣기</button></div></div>`;$('#game').appendChild(m)}
function mixSpeciesPool(star,attr){
 const pool=DR.filter(d=>d.t===star&&d.a===attr);
 return pool.length?pool:DR.filter(d=>d.t===star&&BASE6.includes(d.a));
}
function rollMixEgg(A,B,info,gn){
 const gz=typeof gzRoll==='function'?gzRoll(info):null;const star=gz?gz.star:wpick(info.row.map((p,i)=>[(info.stars||MIXSTAR)[i],p]));const attr=wpick(Object.entries(info.attr));
 const pool=mixSpeciesPool(star,attr);const sp=pick(pool);
 const floor=ST.map((_,i)=>{const avg=Math.round((G.indexOf(statGrade(A.r[i]))+G.indexOf(statGrade(B.r[i])))/2);const f=Math.max(0,Math.min(5,avg-3));return MIXOPT.reag.includes(i)?Math.min(6,f+2):f});
 const res=A.pers===B.pers&&A.pers?[[A.pers,PERS_INHERIT.same]]:[[A.pers,PERS_INHERIT.first],[B.pers,PERS_INHERIT.second]];
const e=makeEgg(sp.id,{floor,center:gn?1.04:1,inherit:res,parents:[byId[A.sid].n,byId[B.sid].n]});if(gz)e.gz={k:gz.k,steps:gz.steps};return e;
}
function doMix(quiet){const info=mixInfo();if(!info||info.err||S.nest<info.nest)return;if(!mixCanPay(info))return;mixPay(info);const A=byUid(MIXP.a),B=byUid(MIXP.b);S.nest-=info.nest;
 const gn=$('#gn')&&$('#gn').checked&&S.gnest>0;if(gn)S.gnest--;
 const e=rollMixEgg(A,B,info,gn); mixSync(A);A.mc--;if(A.mc<=0){A.mc=0;A.mlock=true;A.mt=Date.now()}S.eggs.push(e);S.cnt.mix++;creditMixReward(info,e);labExp(info.hi?30:10);if(quiet)return e;save(true);
 const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="glass pop" style="padding:26px 30px;text-align:center;width:420px"><div style="color:#ffe28a;font-weight:800">새 알이 생겼어요!</div><div style="margin:16px auto;width:fit-content" class="shake">${eggSvg(sp,'',1.3)}</div><div style="font-size:22px;font-weight:900">${SN[sp.t]} ${SL(sp.t)} 알</div>${e.pers?`<div style="margin-top:8px"><span class="pq">성격 ?</span></div>`:''}<div style="color:#aab3d6;font-size:15px;margin-top:6px">부화 시간 ${tleft(e.dur*60000)} · 자질은 부화할 때 공개</div><div style="display:flex;gap:10px;justify-content:center;margin-top:16px"><button class="btn gray" onclick="closeModal();go('mix')">닫기</button><button class="btn" onclick="closeModal();doMix()">같은 부모로 한 번 더</button><button class="btn gold" onclick="closeModal();go('hatch')">부화소로</button></div></div>`;$('#game').appendChild(m);questCheck()}

// ===== 던전 지도 =====
let MAPCH=1,SEL=null;
function stageLv(c,k){return c===1?CH1LV[k-1]:Math.round(25+7*(c-1)-12+(k-1)*12/9)}
function stageEnemies(c,k){const ch=CH[c-1];if(k===10)return [{sid:byName[ch.boss].id,boss:true}];const pool=st=>DR.filter(d=>d.t===st&&ch.a.includes(d.a));const n=c===1&&k<=2?2:3;const out=[];for(let i=0;i<n;i++){const st=wpick(ch.stars);out.push({sid:pick(pool(st)).id})}return out}
function stageWaves(c,k){return k===10?1:(c===1&&k<=3?1:2)}
function stageGold(c,k){return Math.round(6+1.2*((c-1)*10+k))}
function stageExp(c,k){const L=stageLv(c,k);return Math.round(12*Math.pow(L,1.4)*Math.max(.55,15-.25*(L-1)))}
const WORLD=[['새싹 정원',345,215,'풀'],['물안개 나루',360,600,'물'],['잿불 고개',185,345,'불'],['휘파람 능선',505,378,'바람'],['비늘 채석장',530,160,'바위'],['번개 습지',905,150,'전기'],['폭우 수로',1245,160,'물+전기'],['갈대 바람길',930,345,'풀+바람'],['용암 협곡',1265,405,'불+바위'],['뿌리 동굴',1025,595,'풀+바위'],['소용돌이 해협',1690,335,'물+바람'],['낙뢰 화산',1700,155,'불+전기'],['새벽 첨탑',2050,185,'빛+바람'],['가라앉은 도시',1980,435,'어둠+물'],['용의 요람',1665,570,'빛+어둠']];
let MAPPANEL=false,MAPSX=null;
let chOpen=c=>c<=CH.length&&(c===1||!!S.prog[`${c-1}-10`]);
let stOpen=(c,k)=>k===1?chOpen(c):!!S.prog[`${c}-${k-1}`];
function stagePool(c,k){const ch=CH[c-1];if(k===10)return [byName[ch.boss]];const L=[...new Map(DR.filter(d=>ch.a.includes(d.a)&&ch.stars.some(s=>s[0]===d.t)).map(d=>[d.id,d])).values()];const o=(k*3)%Math.max(1,L.length);return [...L.slice(o),...L.slice(0,o)].slice(0,4)}
function openCh(c){if(c>CH.length){lockMsg(`${c}장 ${WORLD[c-1][0]}은 준비 중이에요`);return}if(!chOpen(c)){lockMsg(`${c-1}장 보스를 잡으면 열려요`);return}MAPCH=c;MAPPANEL=true;go('map',undefined,true)}
SCENES.map={html(){const done=c=>Array.from({length:10},(_,i)=>S.prog[`${c}-${i+1}`]).filter(Boolean).length;
 const curC=[...Array(CH.length).keys()].map(i=>i+1).filter(c=>chOpen(c)&&done(c)<10)[0];
 const crest=(col,txt,cur)=>`<svg viewBox="0 0 70 80" width="66" height="76" class="wfl"><path d="M35 3 L64 12 V38 C64 58 50 70 35 77 C20 70 6 58 6 38 V12 Z" fill="#3a2412"/><path d="M35 7 L60 15 V38 C60 55 48 66 35 72 C22 66 10 55 10 38 V15 Z" fill="url(#g${txt})" stroke="#f3d27a" stroke-width="3"/><defs><linearGradient id="g${txt}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col[0]}"/><stop offset="1" stop-color="${col[1]}"/></linearGradient></defs><path d="M14 18 L35 11 L56 18" stroke="#fff6" stroke-width="2" fill="none"/><text x="35" y="49" text-anchor="middle" font-size="${String(txt).length>1?26:32}" font-weight="900" fill="#fff" stroke="#2a1608" stroke-width="4" paint-order="stroke">${txt}</text></svg>`;
 const spots=WORLD.map(([n,x,y,at],i)=>{const c=i+1,ready=c<=CH.length,op=ready&&chOpen(c),d=done(c),clr=op&&d>=10,cur=c===curC;const lv=`Lv.${stageLv(c,1)}~${stageLv(c,10)}`;
  if(!op)return `<button class="wfog" style="left:${x}px;top:${y-40}px" onclick="openCh(${c})"><div class="wscroll dim"><b>🔒 ${lv}</b></div></button>`;
  return `<button class="wpin ${cur?'cur':''}" style="left:${x}px;top:${y-70}px" onclick="openCh(${c})">${crest(clr?['#ffd76a','#b07800']:cur?['#ff6b5a','#8a1c12']:['#5cc8e8','#1d5f80'],clr?'★':c)}<div class="wscroll"><b>${lv}</b><span>${clr?'정복 완료':d+' / 10'}</span></div></button>`}).join('');
 let panel='';if(MAPPANEL){const c=MAPCH,ch=CH[c-1];
  panel=`<div class="glass slidein" style="position:absolute;right:16px;top:80px;bottom:14px;width:480px;padding:16px 16px 12px;display:flex;flex-direction:column;z-index:5">
<div style="display:flex;align-items:center;gap:10px"><b class="out" style="font-size:28px">${c}장 ${ch.n}</b><button class="btn gray" style="margin-left:auto;padding:6px 14px;font-size:20px" onclick="MAPPANEL=false;go('map',undefined,true)">✕</button></div>
<div style="font-size:15px;color:#d3f9d8;font-weight:800;margin:4px 0 10px">${ch.a.join('+')} 속성 지역 · ${ch.a.map(a=>Object.keys(AFF).filter(x=>(AFF[x][a]||0)>1)).flat().join('·')} 드래곤이 유리해요</div>
<div class="scroll" style="flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;padding-right:2px">${Array.from({length:10},(_,i)=>{const k=i+1,op=stOpen(c,k),dn=S.prog[`${c}-${k}`],boss=k===10,mid=k===5;
   return `<div class="strow ${op?'':'lk'} ${boss?'boss':mid?'mid':''}"><div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:19px">${boss?'보스 · '+esc(ch.boss):mid?k+"스테이지 · 중간보스":k+"스테이지"}</b><span style="font-size:14px;color:#aab3d6;font-weight:800">Lv.${stageLv(c,k)}</span>${dn?`<span style="margin-left:auto;font-size:14px;color:#ffe14d;font-weight:900">✔ ${tclock(dn)}</span>`:''}</div>
<div style="display:flex;gap:6px;margin-top:6px">${stagePool(c,k).map(sp=>`<div class="eface" style="--t:${SC[sp.t]};background-image:url(${faceImg(sp.id)})${op?'':';filter:brightness(.35)'}"></div>`).join('')}</div></div>
${op?`<button class="btn ${dn?'':'gold'}" style="padding:12px 18px;font-size:18px;flex:none" onclick="PREP=[${c},${k}];go('prep')">${dn?'다시':'도전'}</button>`:`<button class="lockbtn" onclick="lockMsg('앞 스테이지를 먼저 깨 주세요')">🔒</button>`}</div>`}).join('')}</div></div>`}
 return `<div id="wmap" class="hscroll" style="position:absolute;inset:0"><div style="position:relative;width:2160px;height:720px;background:url(img/worldmap.webp) 0 0/2160px 720px">${spots}</div></div>
<button class="btn gray back" style="z-index:6" onclick="go('dungeon')">←</button><div class="title" style="z-index:6;font-size:26px;pointer-events:none;padding:4px 16px;border-radius:14px;background:#0b1230d9;box-shadow:0 0 0 2px #ffd43b88">메인 던전 <span style="font-size:15px;color:#ffe28a">· 지역을 눌러 들어가요</span></div>${panel}`},
 after(){const w=$('#wmap');if(!w)return;if(MAPSX==null){const c=Math.min(CH.length,[...Array(15).keys()].map(i=>i+1).filter(chOpen).pop()||1);MAPSX=Math.max(0,WORLD[c-1][1]-400)}w.scrollLeft=MAPSX;w.addEventListener('scroll',()=>{MAPSX=w.scrollLeft})}};
// ===== 파티 준비 =====
let PREP=[1,1],partyEditorOrigin='main';
function openPartyEditor(origin){
 partyEditorOrigin=origin;PREP=null;go('prep');
}
function finishPartyEditor(){
 const origin=partyEditorOrigin;partyEditorOrigin='main';go(origin);
}
SCENES.prep={after(){prepDrag()},html(){const edit=!PREP;const [c,k]=PREP||[1,1],ch=CH[c-1];const pool=stagePool(c,k);const party=S.party.map(byUid).filter(Boolean);
 const slot=(d,i)=>{if(!d)return `<div class="pwrap"><div class="pslot empty" data-pi="${i}" onclick="lockMsg('아래 목록에서 드래곤을 눌러 넣어요')"><span>+</span></div><div class="pinfo">${i===0?'<b style="color:#ffd43b">👑 파티장 자리</b>':'빈 칸'}</div></div>`;const sp=byId[d.sid];return `<div class="pwrap">${i===0?`<div class="lcrown">👑 파티장</div>`:''}<div class="pslot ${i===0?'lead':''}" data-pi="${i}" data-uid="${d.uid}" style="--t:${SC[sp.t]}"><div class="pface" style="background-image:url(${faceImg(sp.id)})"></div><div class="pgr">${collectionGrades(d,18)}</div><div class="pnm">${esc(sp.n)}</div></div><div class="pinfo">${sc(sp.t)}<b>Lv.${d.lv}</b></div></div>`};
 const L=[...S.dragons].sort((a,b)=>STARS.indexOf(byId[b.sid].t)-STARS.indexOf(byId[a.sid].t)||G.indexOf(b.comp||b.g)-G.indexOf(a.comp||a.g)||(b.lv||1)-(a.lv||1)||power(stats(b))-power(stats(a)));
 const tp=party.reduce((a,d)=>a+power(stats(d)),0);
 return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,#3a2a1a,#140d08 70%)"></div><div class="labgrid" style="opacity:.4"></div>
${edit?`<button class="btn gray back" onclick="finishPartyEditor()">←</button><div class="title out" style="font-size:28px">파티 편성</div>`:`<button class="btn gray back" onclick="MAPPANEL=true;MAPCH=${c};go('map')">←</button><div class="title out" style="font-size:28px">${c}장 ${ch.n} <span style="font-size:20px;color:#ffe28a">· ${k===10?'보스':k===5?'5 중간보스':k+'스테이지'}</span></div>`}
<div class="glass" style="position:absolute;left:20px;right:20px;top:72px;height:330px;padding:14px 20px;display:flex;align-items:center;gap:20px">
<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:8px"><b style="font-size:18px;color:#9ec5ff">우리 파티 <span style="color:#ffe14d">⚔ ${fmt(tp)}</span></b><div style="display:flex;gap:10px">${[0,1,2,3].map(i=>slot(party[i],i)).join('')}</div>${S.lab.lv>=5?`<div style="font-size:14px;color:#cfd6ff;font-weight:800">견학: ${S.trip&&byUid(S.trip)?esc(byId[byUid(S.trip).sid].n)+' (경험치 60%)':'없음 · 드래곤 상세에서 보내요'}</div>`:''}</div>
${edit?`<div style="width:300px;font-size:16px;color:#cfd6ff;line-height:1.7;font-weight:800">첫 번째 칸이 <b style="color:#ffd43b">파티장</b>이에요.<br>드래곤을 꾹 눌러 다른 칸으로 끌어 놓으면 자리가 바뀌어요.<br>파티는 비워 둘 수도 있어요. 던전에 들어갈 땐 1마리 이상 필요해요.</div>`:`<div class="vs">VS</div>
<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:8px"><b style="font-size:18px;color:#ff8787">상대 · Lv.${stageLv(c,k)} · 총 <span style="color:#ffe14d">${stageWaves(c,k)}웨이브</span></b><div style="display:flex;gap:10px">${pool.map(sp=>`<div class="pwrap"><div class="pslot en" style="--t:${SC[sp.t]}"><div class="pface" style="background-image:url(${faceImg(sp.id)})"></div><div class="pnm">${esc(sp.n)}</div></div><div class="pinfo">${sc(sp.t)}</div></div>`).join('')}</div><div class="wavechips">${Array.from({length:stageWaves(c,k)},(_,w)=>`<span class="wch ${w===stageWaves(c,k)-1&&stageWaves(c,k)>1?'last':''}"><b>WAVE ${w+1}</b>${k===10?'보스 1마리':`위 중 ${c===1&&k<=2?2:3}마리`}</span>`).join('<i>›</i>')}</div></div>`}</div>
<div class="glass" style="position:absolute;left:20px;right:300px;top:414px;bottom:14px;padding:10px 12px"><div style="display:flex;align-items:center;font-size:15px;color:#cfd6ff;font-weight:800;margin:0 4px 6px">눌러서 파티에 넣고 빼요 (최대 4마리) · ${S.dragons.length}마리<button class="btn gray" style="margin-left:auto;padding:5px 14px;font-size:14px" onclick="S.party=[];save();go('prep',undefined,true)">일괄 해제</button></div>
<div class="hscroll" style="position:absolute;left:6px;right:6px;top:42px;bottom:4px"><div style="display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,1fr);gap:10px;height:100%;width:max-content;padding:6px 8px;box-sizing:border-box">${L.map(d=>{const sp=byId[d.sid],inP=S.party.includes(d.uid);return `<button class="pick ${inP?'on':''}" data-lp="${d.uid}" style="--t:${SC[sp.t]}" onclick="if(LPF){LPF=0;return}prepToggle('${d.uid}')"><div class="pface" style="background-image:url(${faceImg(sp.id)})"></div><div class="pgr">${collectionGrades(d,18)}</div><div class="pst">${sc(sp.t)}</div><div class="plv2">Lv.${d.lv}</div>${inP?'<div class="chk">✔</div>':''}<div class="pnm">${esc(sp.n)}</div></button>`}).join('')}</div></div></div>
<div style="position:absolute;right:20px;top:414px;bottom:14px;width:264px;display:flex;flex-direction:column;gap:12px;justify-content:center">
${edit?`<button class="btn gold" style="font-size:26px;padding:22px 0" onclick="finishPartyEditor()">완료</button>`:`<button class="btn gold" style="font-size:28px;padding:22px 0" onclick="${party.length?`startBattle(${c},${k},false)`:"lockMsg('파티에 드래곤을 넣어 주세요')"}">⚔ 전투 시작</button>
<button class="btn green" style="font-size:20px;padding:14px 0" onclick="${party.length?`startBattle(${c},${k},true)`:"lockMsg('파티에 드래곤을 넣어 주세요')"}">자동 반복</button>`}
${edit?'':`<button class="btn gray" style="font-size:18px;padding:12px 0" onclick="MAPPANEL=true;MAPCH=${c};go('map')">취소</button>`}</div>`}};
let LPF=0,DBACK=null;
function lpDetail(uid){LPF=1;setTimeout(()=>LPF=0,700);DBACK='prep';go('detail',uid)}
function prepDrag(){let src=null,sx=0,sy=0,mv=false,lt=null;document.querySelectorAll('.pslot[data-uid]').forEach(el=>{el.addEventListener('pointerdown',e=>{src=el;sx=e.clientX;sy=e.clientY;mv=false;el.classList.add('lift');e.preventDefault();clearTimeout(lt);lt=setTimeout(()=>{if(src===el&&!mv){src=null;el.classList.remove('lift');lpDetail(el.dataset.uid)}},550)})});
 document.querySelectorAll('[data-lp]').forEach(el=>{let t=null,x0=0,y0=0;el.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;el.classList.add('press');t=setTimeout(()=>{el.classList.remove('press');lpDetail(el.dataset.lp)},550)});const cl=()=>{clearTimeout(t);el.classList.remove('press')};el.addEventListener('pointerup',cl);el.addEventListener('pointerleave',cl);el.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-x0,e.clientY-y0)>10)cl()})});
 const up=e=>{clearTimeout(lt);if(!src)return;const el=src;src=null;el.classList.remove('lift');document.querySelectorAll('.pslot.drop').forEach(x=>x.classList.remove('drop'));const t=document.elementFromPoint(e.clientX,e.clientY);const to=t&&t.closest('.pslot[data-pi]');
  if(!mv){prepToggle(el.dataset.uid);return}if(to&&to!==el){const i=+el.dataset.pi,j=+to.dataset.pi;const P=S.party.slice();const a=P[i];if(j>=P.length){P.splice(i,1);P.push(a)}else{P[i]=P[j];P[j]=a}S.party=P.filter(Boolean);save();go('prep',undefined,true);if(j===0||i===0)toast('파티장이 바뀌었어요')}};
 const mvh=e=>{if(!src)return;if(Math.hypot(e.clientX-sx,e.clientY-sy)>8)mv=true;document.querySelectorAll('.pslot.drop').forEach(x=>x.classList.remove('drop'));const t=document.elementFromPoint(e.clientX,e.clientY);const to=t&&t.closest('.pslot[data-pi]');if(to&&to!==src)to.classList.add('drop')};
 document.onpointerup=up;document.onpointermove=mvh}
function setLeader(uid){const i=S.party.indexOf(uid);if(i>0){S.party.splice(i,1);S.party.unshift(uid);save();go('prep',undefined,true);toast('파티장을 바꿨어요')}}
function prepToggle(uid){const i=S.party.indexOf(uid);if(i>=0){S.party.splice(i,1)}else{if(S.party.length>=4){lockMsg('파티는 4마리까지예요');return}if(S.trip===uid)S.trip=null;S.party.push(uid)}save();const hs=document.querySelector('.hscroll');const x=hs?hs.scrollLeft:0;go('prep',undefined,true);const h2=document.querySelector('.hscroll');if(h2)h2.scrollLeft=x}
const tclock=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;

// ===== 전투 =====
let B=null;
function parseSkill(k,sp){const basic=k[0]==='기본 공격';const e=basic?k[2]+' '+k[3]:k[2];const m=e.match(/(물공|마공)\s*(\d+)%/);const all=/적 전체/.test(e),two=/적 2명/.test(e),heal=/회복/.test(e)&&/아군/.test(e)&&!m,shield=/보호막/.test(e);
 const hp=e.match(/체력\s*(\d+)%/);const cd=parseFloat(k[3])||0;const stun=e.match(/기절\s*([\d.]+)초/)||(basic&&/기절/.test(e)?[0,1]:null);
 return {slot:k[0],name:k[1],text:e,stat:m?(m[1]==='물공'?1:3):(sp.ty==='P'?1:3),mult:m?+m[2]/100:(heal?0:1),all,two,heal:heal?(hp?+hp[1]/100:.15):0,shield,stun:stun?+stun[1]:0,burn:/화상/.test(e),poison:/중독/.test(e),slow:/감속/.test(e),cd:k[0]==='기본 공격'?0:(cd||8),left:k[0]==='필살기'?(cd||8)*.6:(cd||8)*.3,chance:basic?((k[3].match(/(\d+)%/)||[0,0])[1]/100):1}}
function mkUnit(sid,lv,side,d,boss){const sp=byId[sid];const r=d?d.r:ST.map(()=>1);const dd=d||{sid,r,g:'B',pers:null};let s=stats(dd,lv);if(side==='e'){s=s.map(v=>v*ENEMY_MULT);if(boss)s=s.map((v,i)=>i===0?v*4.5:i===5?v:v*1.15)}
 return {sid,sp,lv,side,d,boss,hp:s[0],max:s[0],s,next:.3+rnd()*1.2,skills:sp.sk.map(k=>parseSkill(k,sp)),st:{},alive:true,shield:0,id:'u'+Math.floor(rnd()*1e9)}}
function startBattle(c,k,auto){const party=S.party.map(byUid).filter(Boolean);if(!party.length){toast('파티가 비었어요');return}
 S.auto=auto;S.cur=`${c}장 ${k}스테이지`;const tripD=S.trip&&!S.party.includes(S.trip)&&S.lab.lv>=5?byUid(S.trip):null;B={c,k,wave:1,waves:stageWaves(c,k),t:0,party,trip:tripD,allies:party.map(d=>mkUnit(d.sid,d.lv,'a',d)),enemies:[],log:[],over:false};
 spawnWave();go('battle')}
function spawnWave(){B.enemies=stageEnemies(B.c,B.k).map(e=>mkUnit(e.sid,stageLv(B.c,B.k),'e',null,e.boss))}
SCENES.battle={html(){const ch=CH[B.c-1];return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#8fd3ff,#e6f7ff 55%,#9ad67a 56%,#3e9a3a)"></div>
<svg width="1280" height="720" style="position:absolute;inset:0;opacity:.85"><path d="M0 330 Q300 270 640 320 T1280 310 V420 H0Z" fill="#7cc46a"/><ellipse cx="640" cy="540" rx="560" ry="100" fill="#e2d3a8" opacity=".5"/></svg>
<div style="position:absolute;left:0;right:0;top:0;height:70px;background:linear-gradient(#0b1230dd,transparent)"></div>
<button class="btn gray back" onclick="leaveBattle()">←</button><div class="title out" style="font-size:20px">${B.c}장 ${ch.n} · ${B.k===10?'보스':B.k+'스테이지'} <span id="wv" style="margin-left:8px;padding:2px 12px;border-radius:10px;background:#000a">웨이브 ${B.wave}/${B.waves}</span></div>
<div class="out" style="position:absolute;left:76px;top:46px;font-size:14px;color:#fff">${ch.a.join('+')} 상대 · <span id="tm">0:00</span></div>
<div style="position:absolute;right:14px;top:12px;display:flex;gap:6px;z-index:6">${[1,2,3].map(x=>`<button class="btn ${S.speed===x?'gold':'gray'}" style="padding:7px 12px" onclick="setSpeed(${x})">×${x}</button>`).join('')}<button class="btn ${S.auto?'green':'gray'}" style="padding:7px 12px" onclick="S.auto=!S.auto;this.className='btn '+(S.auto?'green':'gray');this.textContent='반복 '+(S.auto?'ON':'OFF')">반복 ${S.auto?'ON':'OFF'}</button></div>
<div class="out" style="position:absolute;left:40px;top:120px;color:#7fc2ff;font-weight:900;letter-spacing:2px">▼ 우리 팀</div><div class="out" style="position:absolute;right:50px;top:120px;color:#ff8a8a;font-weight:900;letter-spacing:2px">상대 팀 ▼</div>
<div id="field" style="position:absolute;inset:0"></div><div id="skillbar" style="position:absolute;left:10px;right:10px;bottom:10px;display:flex;gap:8px;justify-content:center"></div>`},
 after(){drawUnits();drawSkillbar();runBattle();if(B.waves>1)setTimeout(()=>waveBanner(1,B.waves),100)}};
function setSpeed(x){if(x===2&&S.lab.lv<5){toast('×2는 연구소장 Lv.5부터');return}if(x===3&&S.lab.lv<15){toast('×3는 연구소장 Lv.15부터');return}S.speed=x;save();go('battle')}
const APOS=[[290,215],[120,315],[460,315],[290,420]],EPOS=[[990,215],[1150,315],[830,315],[990,420]];
function drawUnits(){const f=$('#field');if(!f)return;B.allies.forEach((u,i)=>{[u.px,u.py]=APOS[i]});B.enemies.forEach((u,i)=>{[u.px,u.py]=u.boss?[1000,300]:EPOS[i]});f.innerHTML=[...B.allies,...B.enemies].map(u=>unitHtml(u,[u.px,u.py])).join('')}
function unitHtml(u,[x,y]){const sp=u.sp,tc=u.side==='a'?'#4DA3FF':'#FF5A5A';const w=u.boss?230:u.side==='a'?130:118;
 return `<div id="${u.id}" style="position:absolute;left:${x}px;top:${y}px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;${u.alive?'':'opacity:.25;filter:grayscale(1)'}">
<div style="width:${Math.min(170,w+10)}px;height:11px;border-radius:6px;background:#000b;box-shadow:0 0 0 2px #000a"><div class="hpb" style="width:${u.hp/u.max*100}%;height:11px;border-radius:6px;background:#5BE36B;transition:width .2s"></div></div>
<div class="body" style="position:relative;margin-top:2px"><div style="position:absolute;left:50%;bottom:2px;width:${w}px;height:24px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,${tc}88,transparent)"></div><img src="${imgT(sp.id)}" style="${u.boss?isz(sp,170,300,260):isz(sp,118,200,165)};display:block;margin:0 auto;transform:scaleX(${u.side==='e'?-1:1});filter:drop-shadow(0 4px 3px #0006)"></div>
<div style="display:flex;align-items:center;gap:5px;margin-top:2px;background:#0b1230e8;border-radius:12px;padding:3px 10px 3px 4px;box-shadow:0 0 0 2px ${tc};white-space:nowrap">${ai(sp.a,22)}${sc(sp.t)}<b style="font-size:16px">${esc(sp.n)}</b><b style="font-size:15px;color:#ffe28a">Lv.${u.lv}</b>${u.d?gr(u.d.g,20):''}<span class="stt"></span></div></div>`}
function waveBanner(n,t){const f=$('#field');if(!f)return;const e=document.createElement('div');e.className='wavebn';e.innerHTML=`<b>WAVE ${n}</b><span>/ ${t}</span>${n===t?'<i>마지막 웨이브!</i>':''}`;f.appendChild(e);setTimeout(()=>e.remove(),1700)}
function drawSkillbar(){const b=$('#skillbar');if(!b)return;b.innerHTML=B.allies.map(u=>`<div class="glass" style="display:flex;align-items:center;gap:6px;padding:6px 8px 6px 6px;border-radius:16px;${u.alive?'':'opacity:.4'}"><div style="width:52px;height:52px;border-radius:12px;background:url(${imgT(u.sp.id)}) center 30%/160% no-repeat,radial-gradient(${AC[u.sp.a]}55,#1b2550);box-shadow:0 0 0 2px ${SC[u.sp.t]}"></div>
<div style="display:flex;gap:4px">${u.skills.length<2?`<div style="width:70px;font-size:13px;color:#aab3d6;font-weight:800;line-height:1.3">${esc(u.sp.n)}<br>기본 공격만</div>`:''}${u.skills.filter(s=>s.slot!=='기본 공격').map((s,j)=>`<button id="${u.id}s${j}" onclick="manualSkill('${u.id}',${j})" style="position:relative;width:58px;height:52px;border-radius:10px;background:${s.slot==='필살기'?'linear-gradient(#ff8787,#c92a2a)':'linear-gradient(#74c0fc,#1971c2)'};font-size:12px;font-weight:900;padding:2px;line-height:1.15;overflow:hidden">${(()=>{const ix=u.sp.sk.findIndex(k=>k[1]===s.name);const art=ix>=0?skArt(u.sp.id,'k'+ix,50):'';return art?`<div style="position:absolute;left:4px;top:1px;right:4px;bottom:1px;display:flex;align-items:center;justify-content:center">${art}</div><div style="position:absolute;left:0;right:0;bottom:0;font-size:11px;font-weight:900;background:#000b;color:#fff;line-height:1.3">${s.slot==='필살기'?'필살기':'스킬'}</div>`:`<div>${s.slot==='필살기'?'필살기':s.slot}</div><div style="font-size:12px;font-weight:700">${esc(s.name).slice(0,6)}</div>`})()}<div class="cdo" style="position:absolute;inset:0;background:#000b;display:flex;align-items:center;justify-content:center;font-size:18px"></div></button>`).join('')}</div></div>`).join('')}
function updSkillbar(){B.allies.forEach(u=>u.skills.filter(s=>s.slot!=='기본 공격').forEach((s,j)=>{const el=document.getElementById(u.id+'s'+j);if(!el)return;const o=el.querySelector('.cdo');if(s.left>0){o.style.display='flex';o.textContent=Math.ceil(s.left)}else{o.style.display='none';el.style.boxShadow='0 0 12px #ffe14d'}}))}
function manualSkill(uid,j){const u=B.allies.find(x=>x.id===uid);if(!u||!u.alive)return;const s=u.skills.filter(s=>s.slot!=='기본 공격')[j];if(s.left>0){toast('아직 쿨타임이에요');return}u.forced=s;u.next=Math.min(u.next,.05)}
let RAF=null,LAST=0;
function runBattle(){LAST=performance.now();const tick=now=>{if(!B||B.over||SCENE!=='battle')return;let dt=Math.min(.1,(now-LAST)/1000)*S.speed;LAST=now;B.t+=dt;step(dt);const tm=$('#tm');if(tm)tm.textContent=tclock(B.t);RAF=requestAnimationFrame(tick)};RAF=requestAnimationFrame(tick)}
function stopBattle(){if(RAF)cancelAnimationFrame(RAF);RAF=null}
function step(dt){const all=[...B.allies,...B.enemies].filter(u=>u.alive);
 for(const u of all){u.skills.forEach(s=>{if(s.left>0)s.left-=dt});for(const k in u.st){u.st[k]-=dt;if(u.st[k]<=0)delete u.st[k]}
  if(u.st.burn||u.st.poison){u.dot=(u.dot||0)+dt;if(u.dot>=1){u.dot=0;dmgRaw(u,u.max*.03,'#ff922b')}}
  if(u.st.stun)continue;u.next-=dt*(u.st.slow?.7:1);if(u.next<=0){act(u);u.next=2.4*200/(200+u.s[5])}}
 updSkillbar();
 if(!B.enemies.some(u=>u.alive)){if(B.wave<B.waves){B.wave++;spawnWave();drawUnits();waveBanner(B.wave,B.waves);const w=$('#wv');if(w){w.textContent=`웨이브 ${B.wave}/${B.waves}`;w.classList.remove('wvp');void w.offsetWidth;w.classList.add('wvp')}}else endBattle(true)}
 else if(!B.allies.some(u=>u.alive))endBattle(false)}
function act(u){const foes=(u.side==='a'?B.enemies:B.allies).filter(x=>x.alive),friends=(u.side==='a'?B.allies:B.enemies).filter(x=>x.alive);if(!foes.length)return;
 let s=u.forced||u.skills.filter(s=>s.slot!=='기본 공격'&&s.left<=0).sort((a,b)=>b.cd-a.cd)[0]||u.skills[0];u.forced=null;
 if(s.slot!=='기본 공격'){s.left=s.cd;showName(u,s.name,s.slot==='필살기')}
 const el=document.getElementById(u.id);if(el){const b=el.querySelector('.body');b.classList.remove('lunge-r','lunge-l');void b.offsetWidth;b.classList.add(u.side==='a'?'lunge-r':'lunge-l')}
 if(s.heal){const t=friends.sort((a,b)=>a.hp/a.max-b.hp/b.max);const n=/전체/.test(s.text)?t:[t[0]];n.forEach(x=>{const h=Math.max(x.max*s.heal,u.s[3]*.6);x.hp=Math.min(x.max,x.hp+h);floatTxt(x,'+'+fmt(h),'#5BE36B');refreshHp(x)});return}
 if(s.mult<=0){if(s.shield)friends.forEach(x=>x.shield+=u.s[3]*.5);floatTxt(u,s.name,'#ffe14d');return}
 const targets=s.all?foes:s.two?foes.sort(()=>rnd()-.5).slice(0,2):[foes.sort((a,b)=>a.hp-b.hp)[rnd()<.6?0:Math.floor(rnd()*foes.length)]];
 targets.forEach(t=>{const atk=u.s[s.stat],def=t.s[s.stat===1?2:4];let dmg=atk*s.mult*(1-def/(def+100+3*u.lv));const a=aff(u.sp.a,t.sp.a);dmg*=a;const crit=rnd()<.1;if(crit)dmg*=1.5;dmg*=.95+rnd()*.1;
  if(t.shield){const k=Math.min(t.shield,dmg);t.shield-=k;dmg-=k}dmgRaw(t,dmg,a>1?'#ffe14d':a<1?'#c3c9e0':'#fff',a>1?'약점! ':'',crit,a>1);
  if(rnd()<(s.slot==='기본 공격'?s.chance:1)){if(s.stun)t.st.stun=s.stun;if(s.burn)t.st.burn=3;if(s.poison)t.st.poison=4;if(s.slow)t.st.slow=3}
  refreshSt(t)})}
function dmgRaw(t,dmg,color,pre='',crit=false,big=false){t.hp-=dmg;if(t.hp<=0){t.hp=0;t.alive=false;const el=document.getElementById(t.id);if(el){el.style.opacity=.25;el.style.filter='grayscale(1)'}}
 floatTxt(t,(pre)+fmt(dmg)+(crit?'!':''),color,big||crit);refreshHp(t);const el=document.getElementById(t.id);if(el){const b=el.querySelector('.body');const k=t.side==='e'?'knock-r':'knock-l';b.classList.remove('knock-r','knock-l','hit');void b.offsetWidth;b.classList.add(k);if(color!=='#ff922b')impact(t,b,crit,big)}}
function impact(t,b,crit,weak){const f=$('#field');if(!f||t.px==null)return;const x=t.px+(rnd()*24-12),y=t.py+b.offsetTop+b.offsetHeight*.5+(rnd()*20-10);const col=crit?'#ffd43b':weak?'#ff922b':'#ffffff';const sz=crit?210:weak?170:130;const add=(h,ms)=>{const e=document.createElement('div');e.innerHTML=h;const n=e.firstElementChild;f.appendChild(n);setTimeout(()=>n.remove(),ms)};
 const pts=[];const N=crit?12:9;for(let i=0;i<N*2;i++){const r=i%2?0.38:(i%4?0.9:1);const a=i/(N*2)*Math.PI*2;pts.push((50+Math.cos(a)*50*r).toFixed(1)+','+(50+Math.sin(a)*50*r).toFixed(1))}
 add(`<svg class="fx burst" style="left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;z-index:8" viewBox="0 0 100 100"><defs><radialGradient id="bg${t.id}"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><polygon points="${pts.join(' ')}" fill="url(#bg${t.id})"/></svg>`,420);
 add(`<div class="fx ring" style="left:${x}px;top:${y}px;width:${sz*.8}px;height:${sz*.8}px;border-radius:50%;border:4px solid ${col};z-index:8"></div>`,420);
 const ang=(t.side==='e'?-1:1)*(25+rnd()*20);add(`<div class="fx" style="left:${x}px;top:${y}px;z-index:9"><div class="slash" style="width:${sz*1.2}px;height:${crit?10:7}px;border-radius:6px;background:linear-gradient(90deg,transparent,#fff 30%,${col} 70%,transparent);box-shadow:0 0 14px ${col};transform:rotate(${ang}deg)"></div></div>`,330);
 if(crit)add(`<div class="fx" style="left:${x}px;top:${y}px;z-index:9"><div class="slash" style="width:${sz*1.1}px;height:8px;border-radius:6px;background:linear-gradient(90deg,transparent,#fff 30%,${col} 70%,transparent);box-shadow:0 0 14px ${col};transform:rotate(${-ang}deg);animation-delay:.06s"></div></div>`,400);
 for(let i=0;i<(crit?12:7);i++){const a=rnd()*Math.PI*2,d=40+rnd()*(crit?90:55);add(`<div class="fx spark" style="left:${x}px;top:${y}px;width:${crit?9:7}px;height:${crit?9:7}px;border-radius:50%;background:${i%2?'#fff':col};box-shadow:0 0 8px ${col};--dx:${(Math.cos(a)*d).toFixed(0)}px;--dy:${(Math.sin(a)*d).toFixed(0)}px;z-index:9"></div>`,480)}
 if(crit||weak){f.classList.remove('fshake');void f.offsetWidth;f.classList.add('fshake')}}
function refreshHp(u){const el=document.getElementById(u.id);if(!el)return;const b=el.querySelector('.hpb');const p=u.hp/u.max*100;b.style.width=p+'%';b.style.background=p>50?'#5BE36B':p>25?'#FFD43B':'#FF5A5A'}
function refreshSt(u){const el=document.getElementById(u.id);if(!el)return;el.querySelector('.stt').innerHTML=Object.keys(u.st).map(k=>`<span style="margin-left:3px;padding:0 4px;border-radius:5px;font-size:12px;background:${{stun:'#fab005',burn:'#ff6b6b',poison:'#9775fa',slow:'#4dabf7'}[k]}">${{stun:'기절',burn:'화상',poison:'중독',slow:'감속'}[k]}</span>`).join('')}
function floatTxt(u,t,c,big){const f=$('#field');if(!f||u.px==null)return;const x=u.px+(rnd()*40-20),y=u.py+40;
 const e=document.createElement('div');e.className='float out';e.style.cssText=`left:${x}px;top:${y}px;color:${c};font-size:${big?30:20}px`;e.textContent=t;f.appendChild(e);setTimeout(()=>e.remove(),900)}
function showName(u,n,ult){const f=$('#field');if(!f)return;const e=document.createElement('div');e.className='float out';e.style.cssText=`left:${u.side==='a'?380:900}px;top:170px;font-size:${ult?26:18}px;color:${ult?'#ff8787':'#9ec5ff'};padding:4px 14px;border-radius:12px;background:#0b1230aa`;e.textContent=(ult?'필살기 · ':'')+n;f.appendChild(e);setTimeout(()=>e.remove(),900)}
function faceImg(sid){return (typeof FACE!=='undefined'&&FACE[sid])||img(sid)}
function gbadge(g,sz=24){return gr(g,sz)}
function resRow(x,i){const d=x.d,sp=byId[d.sid],t=SC[sp.t];const eg=sp.g.map(v=>v*GM[d.g]);const egs=v=>`<span class="egx">다음 Lv <b>+${v<10?v.toFixed(1):Math.round(v)}</b></span>`;const lg0=liveGrades(d,x.acc0||d.acc,x.lv);
 return `<div class="rcard" id="rr${i}" style="--t:${t};--a:${AC[sp.a]}"><div class="rtop"><div style="position:absolute;left:8px;top:8px;z-index:2">${ai(sp.a,24)}</div>${x.trip?'<div style="position:absolute;right:8px;top:8px;z-index:2;font-size:14px;padding:2px 8px;border-radius:8px;background:#000a;font-weight:900">견학</div>':''}
<div style="position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px"><img src="${imgT(sp.id)}" style="${isz(sp,108,190,124)};filter:drop-shadow(0 0 10px ${AC[sp.a]})"></div><div class="lvban"></div></div>
<b class="out" style="font-size:19px;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px">${esc(sp.n)}</b>
<div style="display:flex;gap:6px;align-items:center;justify-content:center;font-size:15px;color:#cfd6ff;font-weight:900;margin-top:3px;white-space:nowrap"><span class="tbadge" style="--c:${SC[sp.t]}">${SN[sp.t]} ${SL(sp.t)}</span><span style="display:inline-flex;align-items:center;gap:3px;padding:1px 4px 1px 8px;border-radius:12px;background:#ffffff14">${collectionGrades(d,20)}</span>${pchip8(d.pers,14)}</div>
<div style="width:100%;padding:0 12px;margin-top:6px"><div style="display:flex;justify-content:space-between;font-size:14px;font-weight:900"><span class="rlv">Lv.${x.lv}</span><span style="color:#7df5d6">+${fmt(x.g)}</span></div><div style="height:10px;border-radius:5px;background:#0009;overflow:hidden;margin-top:3px"><div class="rbar" style="width:${x.p0*100}%;height:10px;border-radius:5px;background:linear-gradient(90deg,#4fd1ff,#7df5d6);transition:width .9s ease-out"></div></div></div>
<div class="rstats">${ST.map((s,k)=>`<div class="rs"><b style="color:${STC[s]}">${s}</b><span class="rv">${x.st[k]}</span><span class="rg" data-k="${k}">${egs(eg[k])}</span><span class="rgr">${lg0?gbadge(lg0.per[k],22):'<span style="color:#ffffff55">-</span>'}</span></div>`).join('')}
<div class="rs tot"><b>종합</b><span class="rv">${Math.round(x.st[0]/4+x.st.slice(1).reduce((p,q)=>p+q,0))}</span><span class="rg" data-k="t">${egs(eg[0]/4+eg.slice(1).reduce((p,q)=>p+q,0))}</span><span class="rgr">${lg0?gbadge(lg0.tot,28):'<span style="color:#ffffff55">-</span>'}</span></div>
<div class="rs ini"><b>Lv.1</b><span class="rv">${Math.round((()=>{const a=initStat(d);return a[0]/4+a.slice(1).reduce((p,q)=>p+q,0)})())}</span><span style="font-size:14px;color:#aab3d6;text-align:right;padding-right:4px">처음 자질</span><span class="rgr">${gbadge(d.comp,22)}</span></div></div></div>`}
function animRes(){(B.res||[]).forEach((x,i)=>{const row=document.getElementById('rr'+i);if(!row)return;const bar=row.querySelector('.rbar');const up=x.lv1>x.lv;setTimeout(()=>{bar.style.width=(up?100:x.p1*100)+'%'},150+i*120);
 if(!up)return;const d=x.d,sp=byId[d.sid],n=x.lv1-x.lv;const ex=sp.g.map(v=>v*GM[d.g]*n);const ac=x.st1.map((v,k)=>v-x.st[k]);const pw=a=>a[0]/4+a.slice(1).reduce((p,q)=>p+q,0);
 const lg0=liveGrades(d,x.acc0||d.acc,x.lv),lg1=liveGrades(d,d.acc,x.lv1);
 const arrow=(a,e)=>{const r=Math.round(e);return a>r?'<i class="ar up">▲</i>':a<r?'<i class="ar dn">▼</i>':'<i class="ar eq">-</i>'};
 const chg=(o,nw,sz)=>{if(!o||o===nw)return gbadge(nw,sz);const upg=G.indexOf(nw)>G.indexOf(o);return `<span class="gchg">${gbadge(nw,sz)}<i style="color:${upg?'#ff5a5a':'#4dabf7'}">${upg?'▲':'▼'}</i></span>`};
 setTimeout(()=>{row.classList.add('glowrow');row.querySelector('.lvban').innerHTML=`<div class="lvup2">LEVEL UP!<span>Lv.${x.lv} → ${x.lv1}</span></div>`;row.querySelector('.rlv').textContent=`Lv.${x.lv} → ${x.lv1}`},1100+i*120);
 ST.forEach((s,k)=>setTimeout(()=>{const r=row.querySelectorAll('.rs')[k];r.querySelector('.rv').innerHTML=`${x.st[k]}<i class="to">→</i><b class="nv">${x.st1[k]}</b>`;r.querySelector('.rg').innerHTML=`+${ac[k]}${arrow(ac[k],ex[k])}<small>(${Math.round(ex[k])})</small>`;r.querySelector('.rgr').innerHTML=chg(lg0&&lg0.per[k],lg1.per[k],22);r.classList.add('rspop')},1500+i*120+k*110));
 setTimeout(()=>{const r=row.querySelector('.rs.tot');r.querySelector('.rv').innerHTML=`${Math.round(pw(x.st))}<i class="to">→</i><b class="nv">${Math.round(pw(x.st1))}</b>`;r.querySelector('.rg').innerHTML=`+${Math.round(pw(ac))}${arrow(Math.round(pw(ac)),pw(ex))}<small>(${Math.round(pw(ex))})</small>`;r.querySelector('.rgr').innerHTML=chg(lg0&&lg0.tot,lg1.tot,28);r.classList.add('rspop','slam')},1500+i*120+6*110+150)})}
function endBattle(win){if(B.over)return;B.over=true;stopBattle();const key=`${B.c}-${B.k}`,first=win&&!S.prog[key];let html='';
 if(win){const gold=stageGold(B.c,B.k),exp=stageExp(B.c,B.k);S.gold+=gold;let got=[`골드 ${gold}`,`경험치 ${fmt(exp)}`];
  const res=[...B.party.map(d=>[d,1]),...(B.trip?[[B.trip,.6]]:[])].map(([d,mul])=>{const r0={lv:d.lv,p0:d.lv>=100?1:d.exp/needExp(d.lv),st:stats(d).map(Math.round)};const g=Math.round(exp*mul);if(d.lv<100){ensureAcc(d);const acc0=d.acc.slice();d.exp+=g;while(d.lv<100&&d.exp>=needExp(d.lv)){d.exp-=needExp(d.lv);levelUp(d)}r0.acc0=acc0}return {d,trip:mul<1,g,...r0,lv1:d.lv,p1:d.lv>=100?1:d.exp/needExp(d.lv),st1:stats(d).map(Math.round)}});B.res=res;
  if(first){S.nest+=1;S.hour+=2;S.gold+=50*((B.c-1)*10+B.k);got.push('첫 클리어 둥지 1 · 모래시계 2');labExp(20*((B.c-1)*10+B.k)+(B.k===10?200*B.c:0))}
  if(rnd()<.005){S.nest++;got.push('둥지 1')}if(rnd()<.01){S.hour++;got.push('모래시계 1')}
  if(!S.prog[key]||B.t<S.prog[key])S.prog[key]=B.t;S.cnt.clear++;
  const cap=rnd()<(B.k===10?.01:.03);html=`<div style="color:#ffe14d;font-size:34px;font-weight:900" class="pop">승리!</div><div style="margin:8px 0;color:#cfd6ff">${tclock(B.t)} · ${got.join(' · ')}</div>
<div style="display:flex;gap:10px;justify-content:center;margin:10px 0 4px">${B.res.map((x,i)=>resRow(x,i)).join('')}</div>`;
  if(cap){const ens=B.enemies;html+=`<div style="margin-top:6px;font-weight:900;color:#8ce99a">포획 기회! 한 마리를 골라요</div><div style="display:flex;gap:8px;justify-content:center;margin-top:8px">${ens.map(u=>`<button class="glass" style="padding:6px;width:110px" onclick="tryCapture('${u.sid}')"><img src="${imgT(u.sid)}" style="width:90px;height:70px;object-fit:contain"><div style="font-size:14px;font-weight:900">${compactRarity(u.sp.t)} ${esc(u.sp.n)}</div><div style="font-size:13px;color:#aab3d6">성공 ${capRate(u.sp.t)}%</div></button>`).join('')}</div>`}
 }else html=`<div style="color:#ff8787;font-size:34px;font-weight:900">패배…</div><div style="margin:8px 0;color:#cfd6ff">드래곤을 키우거나 상성이 유리한 속성을 데려가 보자</div>`;
 save(true);questCheck();setTimeout(()=>win&&animRes(),50);
 const m=document.createElement('div');m.className='modal';m.id='endm';m.innerHTML=`<div class="glass pop scroll" style="padding:26px 22px 18px;text-align:center;width:${win?1250:560}px;max-height:690px">${html}<div style="display:flex;gap:10px;justify-content:center;margin-top:16px"><button class="btn gray" onclick="closeModal();MAPPANEL=true;MAPCH=${B.c};go('map')">지도로</button><button class="btn gold" onclick="closeModal();startBattle(${B.c},${win&&B.k<10&&!S.auto?B.k+1:B.k},${S.auto})">${win&&B.k<10&&!S.auto?'다음 스테이지':'다시'}</button></div><div id="autoc" style="font-size:14px;color:#aab3d6;margin-top:8px"></div></div>`;$('#game').appendChild(m);
 if(S.auto&&win&&!html.includes('포획 기회')){let n=3;const it=setInterval(()=>{const a=$('#autoc');if(!a||SCENE!=='battle'){clearInterval(it);return}a.textContent=`${n}초 뒤 자동 반복`;if(--n<0){clearInterval(it);closeModal();startBattle(B.c,B.k,true)}},700/S.speed+300)}}
let capRate=t=>({'1성 일반':100,'2성 고급':80,'3성 희귀':50,'4성 영웅':25,'4성 영웅+':12}[t]||5);
function tryCapture(sid){const sp=byId[sid];closeModal();if(rnd()*100<capRate(sp.t)){const e=makeEgg(sid,{cap:3,center:.97,from:'capture',dur:0});
 const d={uid:'d'+Date.now().toString(36),sid,r:e.r,comp:e.comp,g:e.g,pers:e.pers,lv:1,exp:0,parents:null,born:Date.now()};S.dragons.push(d);S.cnt.capture++;save(true);toast(`${sp.n} 포획 성공! 자질 ${d.comp}`)}else toast('포획 실패… 도망갔어요');questCheck();go('map')}
function leaveBattle(){S.auto=false;S.cur=null;stopBattle();save();MAPPANEL=true;MAPCH=B?B.c:MAPCH;go('map')}

// ===== 도감 =====
let DEXONLY=false,DEXOF=null;
SCENES.dex={html(owner){DEXOF=owner||null;const dex=owner?owner.dex||{}:S.dex;const title=owner?'친구 도감':'도감';const reg=Object.keys(dex).length;
 const sec=STARS.slice().reverse().filter(t=>!DEXSTAR||t===DEXSTAR).map(t=>{let L=DR.filter(d=>d.t===t&&labMatches({sid:d.id,p3:dex[d.id]?.p3},labFilters.dex));const hold=labFilters.dex.a.size||labFilters.dex.t.size?0:HOLD[t]||0;if(DEXATTR)L=L.filter(d=>d.a===DEXATTR);const nreg=L.filter(d=>dex[d.id]).length;if(DEXONLY)L=L.filter(d=>dex[d.id]);
  const cards=L.map(sp=>{const r=dex[sp.id];if(!r)return dexCardU(sp,owner);
   return dexCardH(sp,r,t,owner)}).join('')+((DEXONLY||DEXATTR)?'':Array.from({length:hold},()=>`<div class="dcard big" style="background:#2a2f48"><div class="in" style="background:#11152a;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font-size:34px;font-weight:900;color:#ffffff30">???</div><div style="font-size:13px;color:#ffffff50">원화 준비 중</div></div></div>`).join(''));
  if(!L.length&&!hold)return '';
  return `<div id="sec${t[0]}${t.includes('+')?'p':''}" style="margin:18px 32px 10px;display:flex;align-items:center;gap:12px;font-size:17px"><div style="padding:6px 22px 6px 14px;border-radius:8px 30px 30px 8px;background:linear-gradient(90deg,${SC[t]},${SC[t]}33);color:#1a1200;font-weight:900;font-size:19px">${SN[t]} ${SL(t)}</div><span class="out" style="font-weight:800">${nreg} / ${L.length+((DEXONLY||DEXATTR)?0:hold)}</span><div style="flex:1;height:2px;background:linear-gradient(90deg,${SC[t]}aa,transparent)"></div></div><div class="grid5">${cards}</div>`}).join('');
 return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 30% 0%,#2a3a7a,#0b1230 70%)"></div><button class="btn gray back" onclick="${owner?"go('friends')":"go('main')"}">←</button><div class="title out">${title} <span style="font-size:15px;color:#aab3d6">${reg} / 440 등록</span></div>
<label style="position:absolute;right:20px;top:22px;display:flex;align-items:center;gap:8px;font-weight:900;font-size:17px"><input type="checkbox" ${DEXONLY?'checked':''} onchange="DEXONLY=this.checked;go('dex',DEXOF)" style="width:22px;height:22px"> 등록한 것만</label>
${labFilterBar('dex',labRecords('dex'))}
<div class="scroll" style="position:absolute;left:10px;right:10px;top:168px;bottom:0;padding:0 0 30px">${sec||'<div class="lab-no-match">조건에 맞는 드래곤이 없어요</div>'}</div>`}};
let DEXATTR=null,DEXSTAR=null;
let DXTAB='info';
function dexCard(sid,friend,keep){const sp=byId[sid];if(!keep)DXTAB='info';const r0=(friend?DEXOF.dex:S.dex)[sid];const un=!r0;const r=r0||{r:ST.map(()=>1),g:'B',comp:'B',lv:1,pw:0,pers:null};const dd={sid,r:r.r||ST.map(()=>1),g:r.g,pers:r.pers};const st=stats(dd,r.lv),s100=stats(dd,100),s1=stats(dd,1);const mid=r.lv>1&&r.lv<100;if(un)r.pw=Math.round(power(st));const no=DR.indexOf(sp)+1;const tc=SC[sp.t];
 closeModal();const m=document.createElement('div');m.className='modal';m.style.background='rgba(3,4,12,.88)';m.onclick=e=>{if(e.target===m)m.remove()};
 const mx=Math.max(...s100.slice(1));
 const info=`<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;font-size:17px;color:#cfd6ff">${un?`<span style="padding:5px 14px;border-radius:12px;background:#ffffff14;color:#ffe28a;font-weight:800">종 기준 예상치 · 평균 개체 B</span>`:`${collectionGrades({...r,uid:null},25)} ${pchip8(r.pers,16)}`}<span style="margin-left:auto">전투력 <b style="color:#ffe14d;font-size:24px">${fmt(r.pw)}</b></span></div>
<div style="display:grid;grid-template-columns:60px 36px 1fr 70px ${mid?'70px ':''}84px;gap:12px 12px;align-items:center;font-size:20px"><span></span><span></span><span style="font-size:14px;color:#aab3d6">Lv.100 기준 막대</span><b style="font-size:17px;color:#fff;text-align:right">Lv.1</b>${mid?`<b style="font-size:17px;color:#ffe28a;text-align:right">Lv.${r.lv}</b>`:''}<b style="font-size:17px;color:#ffe28a;text-align:right">Lv.100</b>
${ST.map((n,i)=>`<b style="color:${STC[n]};font-size:20px">${n}</b><span>${un?'':gr(statGrade(r.r[i]),28)}</span><div style="height:20px;border-radius:10px;background:#0009;overflow:hidden"><div style="width:${Math.min(100,s100[i]/(i?mx:s100[0])*92)}%;height:20px;border-radius:10px;background:linear-gradient(90deg,${STC[n]}99,${STC[n]}),repeating-linear-gradient(120deg,#fff3 0 8px,transparent 8px 16px);background-blend-mode:screen"></div></div><b style="text-align:right">${fmt(s1[i])}</b>${mid?`<b style="text-align:right">${fmt(st[i])}</b>`:''}<b style="text-align:right;color:${STC[n]}">${fmt(s100[i])}</b>`).join('')}</div>
<div style="margin-top:18px;padding:14px 16px;border-radius:14px;background:#0b1230aa;line-height:1.8;font-size:18px"><div style="color:#ffe28a;font-weight:900;margin-bottom:2px">이야기</div>${esc(sp.ds)}<div style="color:#ffe28a;font-weight:900;margin:8px 0 2px">알</div>${esc(sp.eg)}</div>
<div style="margin-top:14px;font-weight:900;color:#ffe28a;font-size:18px">스킬</div>${sp.sk.map(k=>`<div style="margin-top:8px;padding:10px 14px;border-radius:12px;background:#0b1230aa"><div style="display:flex;gap:8px;align-items:center"><span class="sc" style="background:${k[0]==='필살기'?'linear-gradient(#ff8787,#e03131)':k[0]==='기본 공격'?'linear-gradient(#ced4da,#868e96)':'linear-gradient(#74c0fc,#1c7ed6)'};color:#fff">${k[0]}</span><b style="font-size:18px">${esc(k[1])}</b><span style="margin-left:auto;color:#ffe28a;font-size:15px">${esc(k[3])}</span></div><div style="font-size:17px;color:#dfe4ff;margin-top:4px;line-height:1.55">${esc(k[2])}</div></div>`).join('')}${sp.p?`<div style="margin-top:8px;padding:10px 14px;border-radius:12px;background:#2a1d4aaa"><b style="color:#d0bfff;font-size:18px">✦ 패시브 · ${esc(sp.p[0])}</b><div style="font-size:17px;margin-top:4px">${esc(sp.p[1])}</div></div>`:''}`;
 const GR=G;const grow=`<div style="font-size:14px;color:#cfd6ff;margin-bottom:8px">레벨이 1 오를 때마다 오르는 능력치 (자질 B 기준). 등급이 높을수록 더 많이 올라요.</div>
<table style="width:100%;border-collapse:collapse;text-align:center;font-size:17px"><tr style="color:#ffe28a;font-weight:800;height:34px"><td>성장</td>${ST.map(n=>`<td style="color:${STC[n]}">${n}</td>`).join('')}<td>합계</td></tr>${GR.map(g=>`<tr style="height:33px;border-top:1px solid #ffffff12;${!un&&g===r.g?'background:#ffd43b22;outline:2px solid #ffd43b':''}${(LOWT(sp.t)&&G.indexOf(g)>5)||G.indexOf(g)>8?';opacity:.45':''}"><td>${gr(g,24)}</td>${sp.g.map(v=>`<td>${(v*GM[g]).toFixed(2)}</td>`).join('')}<td><b>${(sp.g.reduce((a,b)=>a+b,0)*GM[g]).toFixed(1)}</b></td></tr>`).join('')}</table>
<div style="font-size:15px;color:#aab3d6;margin-top:8px">${LOWT(sp.t)?'1~3성은 부화 때 성장 A가 최대예요. 흐린 줄은 각성으로만 닿는 등급이에요.':'부화 때 최대 S · S+·SS는 각성으로 · 흐린 줄은 아직 열리지 않은 등급이에요.'}</div>`;
 m.innerHTML=`<div class="dex-record-art">${dexArtwork(sp,r0)}<small>No.${String(no).padStart(3,'0')} / ${DR.length}</small></div>
<div class="slidein" style="width:600px;height:600px;margin-left:28px;border-radius:26px;padding:4px;background:linear-gradient(160deg,${tc},${tc}33 40%,${tc}22 70%,${tc});box-shadow:0 20px 50px #000c,0 0 36px ${tc}55"><div style="position:relative;height:100%;border-radius:22px;background:radial-gradient(ellipse at 20% 0%,${AC[sp.a]}44,transparent 55%),linear-gradient(180deg,#1a2148f5,#0b1024f8);display:flex;flex-direction:column;padding:18px 20px 16px">
<div style="display:flex;align-items:center;gap:10px"><b class="out" style="font-size:30px">${esc(sp.n)}</b>${ai(sp.a,30)}${sc(sp.t)}<span style="margin-left:auto;color:${tc};font-weight:900;font-size:15px">No.${String(no).padStart(3,'0')}</span></div>
<div style="height:2px;margin:10px 0 12px;background:linear-gradient(90deg,${tc},transparent)"></div>
<div class="scroll" style="flex:1;min-height:0">${DXTAB==='grow'?grow:info}</div>
<div style="display:flex;gap:10px;margin-top:12px"><button class="btn ${DXTAB==='grow'?'gold':''}" style="flex:1;font-size:16px" onclick="DXTAB=DXTAB==='grow'?'info':'grow';window._dxOld('${sid}',${friend?'true':'false'},1)">${DXTAB==='grow'?'정보 보기':'성장치 보기 (F~SSS)'}</button><button class="btn gray" style="flex:.6;font-size:16px" onclick="closeModal()">닫기</button></div></div></div>`;
 m.classList.add('dex-record');$('#game').appendChild(m)}

// ===== 친구 =====
let FRIENDS=[],PROF={};
SCENES.friends={html(){return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%,#2f6b4a,#0b1a14 70%)"></div><button class="btn gray back" onclick="go('main')">←</button><div class="title out">친구 연구소</div>
<div class="out" style="position:absolute;left:220px;top:26px;font-size:15px;color:#d3f9d8">드래곤을 눌러 능력치 보기 · 연구소장을 눌러 프로필 보기</div>
<div id="fl" class="scroll" style="position:absolute;left:20px;right:20px;top:80px;bottom:20px;display:flex;flex-direction:column;gap:10px">${DB?'<div style="color:#aab3d6">불러오는 중…</div>':'<div style="color:#aab3d6">로그인한 상태에서만 친구를 볼 수 있어요</div>'}</div>`},
 async after(){if(!DB)return;try{const snap=await DB.collection('profiles').get();const docs=[];snap.forEach?snap.forEach(d=>docs.push({id:d.id,...d.data()})):(snap.docs||[]).forEach(d=>docs.push({id:d.id,...d.data()}));FRIENDS=docs;
  const names=USER?await USER.profiles(docs.map(d=>d.id)):{};FRNAMES=names;const fl=$('#fl');if(!fl)return;
  renderFriendRows(fl,docs,names)}catch(e){console.warn(e);const fl=$('#fl');if(fl)fl.innerHTML='<div style="color:#ff8787">친구 목록을 못 불러왔어요</div>'}}};
function openFriendDex(id){DEXOF=FRIENDS.find(f=>f.id===id);go('dex',DEXOF)}

// ===== 채팅 =====
let CHAT=[],chatSeen=new Set();
function renderChat(){let box=$('#chatbox');if(!box){box=document.createElement('div');box.id='chatbox';box.style.cssText='position:absolute;left:14px;bottom:96px;display:flex;flex-direction:column;justify-content:flex-end;gap:4px;z-index:40;pointer-events:none;max-height:240px;overflow:hidden';$('#game').appendChild(box)}
 if(SCENE!=='main'){box.style.display='none';return}box.style.display='flex'}
async function chatLine(m){if(chatSeen.has(m.id))return;chatSeen.add(m.id);try{const names=USER?await USER.profiles([m.uid]):{};if(names[m.uid])CHATNAME[m.uid]=names[m.uid].name}catch(e){}const c=$('#mclog');if(c){c.innerHTML=chatMini();if(Date.now()-m.t<60000){const p=c.closest('.mchat');p.classList.remove('flash');void p.offsetWidth;p.classList.add('flash')}}}
async function openChat(){const names=USER?await USER.profiles([...new Set(CHAT.map(m=>m.uid))]):{};const m=document.createElement('div');m.className='modal';
 m.innerHTML=`<div class="glass pop" style="width:640px;height:520px;padding:18px;display:flex;flex-direction:column"><div style="display:flex;align-items:center"><b style="font-size:20px">전체 채팅</b><button class="btn gray" style="margin-left:auto;padding:6px 12px" onclick="closeModal()">닫기</button></div>
<div class="scroll" id="clog" style="flex:1;margin:10px 0;display:flex;flex-direction:column;gap:6px">${DB?CHAT.slice().sort((a,b)=>a.t-b.t).map(c=>`<div><b style="color:#9ec5ff">${esc((names[c.uid]&&names[c.uid].name)||'연구원')}</b> <span style="color:#dfe4ff">${esc(c.text)}</span></div>`).join(''):'<div style="color:#aab3d6">로그인해야 채팅할 수 있어요</div>'}</div>
<div style="display:flex;gap:8px"><input id="cin" maxlength="80" placeholder="메시지 (80자)" style="flex:1;padding:12px;border-radius:12px;border:1px solid #ffffff33;background:#0b1230;color:#fff;font-size:15px" onkeydown="if(event.key==='Enter')sendChat()"><button class="btn gold" onclick="sendChat()">보내기</button></div></div>`;$('#game').appendChild(m);const l=m.querySelector('#clog');l.scrollTop=l.scrollHeight;m.querySelector('#cin').focus()}
async function sendChat(){const i=$('#cin');const t=(i.value||'').trim();if(!t||!DB)return;i.value='';try{await DB.collection('chat').doc('c'+Date.now()+Math.floor(rnd()*1e4)).set({uid:MYID,text:t.slice(0,80),t:Date.now()})}catch(e){toast('채팅을 보내지 못했어요')}closeModal()}

// ===== 시작 =====
function questGo(){const q=S.quest;const map=[['hatch'],['hatch'],['list'],['map'],['mix'],['hatch'],['map'],['list'],['map'],['map'],['mix'],['mix'],['map'],['mix'],['map']];go(...(map[q]||['main']))}
function capFix(){if(S.gv===2)return;const f=o=>{const sp=byId[o.sid];if(sp&&o.r){o.g=growthFrom(sp,o.r);if(o.acc){o.accLv=-1}}};(S.dragons||[]).forEach(f);(S.eggs||[]).forEach(f);Object.entries(S.dex||{}).forEach(([k,v])=>{const sp=byId[k];if(sp&&v.r)v.g=growthFrom(sp,v.r)});S.gv=2}
function offline(){capFix();if(S.started&&!S.tg1){S.tg1=1;S.hour+=100;S.nest+=50;save(true);setTimeout(()=>toast('테스트 선물: 모래시계 100 · 둥지 50'),1200)}const gap=Math.min(12*3600,(Date.now()-(S.last||Date.now()))/1000);if(S.started&&gap>300&&S.cur){const c=S.cur.match(/(\d+)장 (\d+)/);if(c){const g=Math.round(stageGold(+c[1],+c[2])*(gap/25)*.6);S.gold+=g;setTimeout(()=>toast(`자리 비운 사이 ${Math.round(gap/60)}분 · 골드 +${fmt(g)} (60%)`),800)}}}
async function boot(){fit();(new Image()).src='img/mainbg.webp';(new Image()).src='img/worldmap.webp';try{S=JSON.parse(localStorage.getItem('dml2'))}catch(e){}if(!S)S=fresh();const LT=S.last||0;offline();go('main');
 try{DB=await claude.use('db');USER=await claude.use('user')}catch(e){DB=null}
 if(DB&&USER){try{MYID=await USER.id();const sv=await DB.collection('data/users/'+MYID).doc('save').get();const data=sv&&(sv.data?sv.data():sv);const rem0=await unpackSave(data);if(rem0){const rem=rem0;const pg=x=>((x.lab&&x.lab.lv)||0)*1000+((x.dragons&&x.dragons.length)||0)+((x.dex&&Object.keys(x.dex).length)||0);let pull=false;try{pull=!!localStorage.getItem('dmPull');localStorage.removeItem('dmPull')}catch(e){}
  const syncT=+(localStorage.getItem('dmSyncT')||0),rt=data.t||rem.last||0;
  // 다른 기기가 마지막으로 맞춘 뒤에 저장했으면 서버 기록이 최신 (예전엔 드래곤 수로 비교해서, 믹스로 드래곤이 줄면 옛 기록이 덮어쓰는 문제가 있었음)
  const remoteNewer=!S.started||pull||(syncT?rt>syncT+2000:(rem.last||0)>LT);
  const bak=()=>{try{if(S&&S.started){localStorage.setItem('dml2_bak',JSON.stringify(S));localStorage.setItem('dml2_bakT',String(Date.now()))}}catch(e){}};
  if(remoteNewer&&S.started&&!pull&&pg(S)>pg(rem)){bak();window.SYNC_CONFLICT={rem,rt};setTimeout(()=>{try{openSync(true)}catch(e){}},600)}
  else if(remoteNewer){bak();S=rem;try{localStorage.setItem('dml2',JSON.stringify(S));localStorage.setItem('dmSyncT',String(rt))}catch(e){}offline();go(SCENE==='battle'?'main':SCENE)}else if(LT>(rem.last||0)){dirty=true;pushSave()}else{try{localStorage.setItem('dmSyncT',String(rt))}catch(e){}}}else if(S.started)save(true);
  if(!window.SYNC_CONFLICT){SYNCED=true;if(dirty)pushSave()}
  if(S.started)await pushProfile();
  DB.collection('chat').orderBy('t','desc').limit(30).onSnapshot(sn=>{const arr=[];(sn.forEach?sn:{forEach:f=>(sn.docs||[]).forEach(f)}).forEach(d=>arr.push({id:d.id,...d.data()}));CHAT=arr;arr.slice().reverse().forEach(chatLine)})}catch(e){console.warn('db',e)}}
 setInterval(()=>{if(dirty)pushSave()},60000);clearInterval(FTICK);FTICK=setInterval(fishGlobal,5000)}
window.addEventListener('load',boot);
// 손가락·마우스로 잡고 끌어 스크롤 (가로 회전 화면에서도 방향 맞춤)
(function(){let el=null,sx=0,sy=0,top=0,moved=false,vy=0,lt=0,ly=0,raf=null;
 let hz=false;document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('.scroll,.hscroll');if(!t)return;el=t;hz=t.classList.contains('hscroll');sx=e.clientX;sy=e.clientY;top=hz?t.scrollLeft:t.scrollTop;moved=false;vy=0;lt=performance.now();ly=0;if(raf){cancelAnimationFrame(raf);raf=null}},true);
 document.addEventListener('pointermove',e=>{if(!el)return;const [gx,gy]=gdel(e.clientX-sx,e.clientY-sy);const dy=hz?gx:gy;if(Math.abs(dy)>6)moved=true;if(moved){if(hz)el.scrollLeft=top-dy;else el.scrollTop=top-dy;const now=performance.now();vy=(dy-ly)/Math.max(1,now-lt);ly=dy;lt=now}},true);
 document.addEventListener('pointerup',()=>{if(!el)return;const t=el,h=hz;el=null;if(moved){window._dragged=Date.now();let v=vy*16;const go_=()=>{if(h)t.scrollLeft-=v;else t.scrollTop-=v;v*=.94;if(Math.abs(v)>.4)raf=requestAnimationFrame(go_)};raf=requestAnimationFrame(go_)}},true);
 document.addEventListener('click',e=>{if(window._dragged&&Date.now()-window._dragged<250){e.stopPropagation();e.preventDefault()}},true);})();
