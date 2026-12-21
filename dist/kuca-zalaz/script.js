{
// Sličice iz snimke: slike/siroko je cijela širina, slike/uspravno je uspravni izrez za mobitel.
// P = mjesto sličice na putu (0 do 10000), mjereno stvarnim pomakom kamere, pa je svaki komad
// skrola jednako dug korak. T = sekunda snimke, po njoj se pale natpisi i izbornik.
const {P,T}={"P":[0,23,47,70,93,116,140,163,186,210,233,256,279,332,384,437,489,542,594,646,699,725,751,777,804,830,856,882,908,935,961,987,1013,1028,1044,1068,1089,1106,1123,1139,1156,1171,1186,1201,1230,1258,1285,1309,1333,1356,1376,1404,1427,1456,1478,1500,1522,1544,1566,1588,1610,1632,1654,1676,1699,1722,1745,1772,1800,1820,1842,1865,1890,1915,1942,1970,1985,1999,2015,2029,2046,2060,2076,2091,2108,2122,2138,2153,2167,2183,2198,2214,2229,2246,2263,2279,2294,2311,2328,2345,2362,2380,2399,2417,2435,2454,2474,2492,2512,2531,2551,2570,2590,2610,2631,2651,2673,2694,2716,2737,2758,2780,2801,2824,2846,2868,2889,2912,2934,2956,2978,3000,3022,3044,3066,3088,3111,3133,3155,3177,3200,3222,3244,3265,3287,3307,3328,3349,3370,3390,3411,3431,3452,3475,3497,3520,3542,3567,3590,3613,3633,3653,3674,3694,3713,3733,3752,3772,3790,3809,3829,3849,3869,3889,3910,3930,3951,3971,3993,4015,4037,4059,4082,4105,4129,4152,4177,4202,4227,4251,4274,4298,4320,4343,4366,4390,4414,4438,4461,4485,4510,4534,4558,4582,4606,4631,4655,4678,4702,4726,4749,4772,4796,4820,4844,4867,4891,4915,4939,4962,4984,5009,5033,5055,5077,5098,5118,5138,5159,5180,5206,5231,5256,5280,5310,5334,5360,5387,5421,5447,5476,5501,5519,5537,5563,5593,5618,5635,5653,5680,5709,5734,5752,5770,5796,5824,5850,5868,5886,5911,5941,5966,5984,6003,6031,6061,6088,6107,6126,6157,6174,6191,6207,6222,6243,6263,6279,6294,6310,6326,6340,6355,6376,6397,6413,6429,6446,6463,6480,6496,6518,6540,6556,6572,6589,6607,6624,6640,6663,6685,6714,6742,6770,6787,6804,6827,6855,6878,6908,6929,6955,6981,7015,7039,7065,7093,7112,7132,7159,7183,7210,7228,7245,7269,7294,7322,7341,7359,7386,7413,7443,7463,7483,7516,7545,7570,7588,7605,7631,7653,7675,7707,7733,7759,7783,7816,7841,7867,7892,7925,7951,7976,7998,8030,8053,8076,8100,8131,8156,8182,8208,8239,8264,8290,8316,8345,8371,8399,8427,8457,8484,8511,8539,8556,8573,8600,8628,8656,8673,8690,8718,8748,8764,8780,8800,8819,8835,8852,8870,8889,8907,8926,8950,8974,8994,9015,9034,9054,9075,9096,9114,9132,9148,9165,9180,9196,9211,9227,9245,9264,9281,9298,9319,9340,9361,9382,9407,9425,9453,9470,9485,9500,9517,9537,9555,9571,9586,9603,9618,9644,9671,9696,9723,9747,9774,9797,9822,9846,9868,9890,9913,9935,9956,9979,10000],"T":[4.75,4.79,4.83,4.88,4.92,4.96,5.0,5.04,5.08,5.12,5.17,5.21,5.25,5.29,5.33,5.38,5.42,5.46,5.5,5.54,5.58,5.6,5.62,5.65,5.67,5.69,5.71,5.73,5.75,5.77,5.79,5.81,5.83,5.85,5.88,5.92,5.96,6.0,6.04,6.08,6.12,6.17,6.21,6.25,6.33,6.42,6.5,6.58,6.67,6.75,6.83,6.96,7.08,7.25,7.38,7.5,7.62,7.75,7.88,8.0,8.12,8.25,8.38,8.5,8.62,8.75,8.88,9.0,9.12,9.21,9.29,9.38,9.46,9.54,9.62,9.71,9.75,9.79,9.83,9.88,9.92,9.96,10.0,10.04,10.08,10.12,10.17,10.21,10.25,10.29,10.33,10.38,10.42,10.46,10.5,10.54,10.58,10.62,10.67,10.71,10.75,10.79,10.83,10.88,10.92,10.96,11.0,11.04,11.08,11.12,11.17,11.21,11.25,11.29,11.33,11.38,11.42,11.46,11.5,11.54,11.58,11.62,11.67,11.71,11.75,11.79,11.83,11.88,11.92,11.96,12.0,12.04,12.08,12.12,12.17,12.21,12.25,12.29,12.33,12.38,12.42,12.46,12.5,12.54,12.58,12.62,12.67,12.71,12.75,12.79,12.83,12.88,12.92,12.96,13.0,13.04,13.08,13.12,13.17,13.21,13.25,13.29,13.33,13.38,13.42,13.46,13.5,13.54,13.58,13.62,13.67,13.71,13.75,13.79,13.83,13.88,13.92,13.96,14.0,14.04,14.08,14.12,14.17,14.21,14.25,14.29,14.33,14.38,14.42,14.46,14.5,14.54,14.58,14.62,14.67,14.71,14.75,14.79,14.83,14.88,14.92,14.96,15.0,15.04,15.08,15.12,15.17,15.21,15.25,15.29,15.33,15.38,15.42,15.46,15.5,15.54,15.58,15.62,15.67,15.71,15.75,15.79,15.83,15.88,15.92,15.96,16.0,16.04,16.08,16.12,16.17,16.21,16.25,16.29,16.33,16.38,16.42,16.46,16.5,16.54,16.58,16.62,16.65,16.67,16.71,16.75,16.79,16.81,16.83,16.88,16.92,16.96,16.98,17.0,17.04,17.08,17.12,17.15,17.17,17.21,17.25,17.29,17.31,17.33,17.38,17.42,17.46,17.48,17.5,17.54,17.56,17.58,17.6,17.62,17.65,17.67,17.69,17.71,17.73,17.75,17.77,17.79,17.81,17.83,17.85,17.88,17.9,17.92,17.94,17.96,17.98,18.0,18.02,18.04,18.06,18.08,18.1,18.12,18.15,18.17,18.21,18.25,18.29,18.31,18.33,18.38,18.42,18.46,18.5,18.54,18.58,18.62,18.67,18.71,18.75,18.79,18.81,18.83,18.88,18.92,18.96,18.98,19.0,19.04,19.08,19.12,19.15,19.17,19.21,19.25,19.29,19.31,19.33,19.38,19.42,19.46,19.48,19.5,19.54,19.58,19.62,19.67,19.71,19.75,19.79,19.83,19.88,19.92,19.96,20.0,20.04,20.08,20.12,20.17,20.21,20.25,20.29,20.33,20.38,20.42,20.46,20.5,20.54,20.58,20.62,20.67,20.71,20.75,20.79,20.83,20.88,20.92,20.96,20.98,21.0,21.04,21.08,21.12,21.15,21.17,21.21,21.25,21.27,21.29,21.31,21.33,21.35,21.38,21.4,21.42,21.44,21.46,21.48,21.5,21.52,21.54,21.56,21.58,21.6,21.62,21.65,21.67,21.69,21.71,21.73,21.75,21.77,21.79,21.81,21.83,21.85,21.88,21.9,21.92,21.94,21.96,22.0,22.04,22.12,22.17,22.21,22.25,22.29,22.33,22.38,22.42,22.46,22.5,22.54,22.62,22.71,22.79,22.88,22.96,23.04,23.12,23.21,23.29,23.38,23.46,23.54,23.62,23.71,23.79,23.88]};
const N=T.length, DIR=innerWidth/innerHeight<=.62?'uspravno':'siroko', $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const tour=$('#tour'), film=$('#film'), bar=$('#bar'), ctx=film.getContext('2d',{alpha:false});
const caps=all('.cap'), navs=all('nav button');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
let pos=0, vel=0, last=0, drawn='', active=null;

// Sličice su složene jedna ispod druge: 4 po datoteci u slike/siroko, 8 u slike/uspravno. pregled.webp ima svaku 8. u malom,
// pa se može hodati odmah, prije nego što stigne puna oštrina.
const TALL=DIR==='uspravno', PER=TALL?8:4, CW=TALL?480:1344, CH=768, SHEETS=Math.ceil(N/PER);
const blobs=Array(SHEETS).fill(null), maps=new Map(), busy=new Set();
let small=null, here=0, loaded=0;
const pic=async src=>{const r=await fetch(src);if(!r.ok)throw Error(src);return r.blob()};
pic('slike/pregled.webp').then(createImageBitmap).then(m=>{small=m;drawn=''}).catch(()=>{});
const queue=[...blobs.keys()];
async function worker(){
  while(queue.length){
    // Sljedeća je datoteka najbliža mjestu na kojem gost stoji.
    let q=0; queue.forEach((s,k)=>{if(Math.abs(s-here)<Math.abs(queue[q]-here))q=k});
    const s=queue.splice(q,1)[0];
    for(let k=0;k<3&&!blobs[s];k++)try{blobs[s]=await pic(`slike/${DIR}/${String(s).padStart(3,'0')}.webp`)}catch{await new Promise(r=>setTimeout(r,800))}
    bar.style.transform=`scaleX(${++loaded/SHEETS})`;
    if(loaded===SHEETS)bar.style.opacity=0;
  }
}
for(let k=0;k<4;k++)worker();
// U memoriji su raspakirane samo datoteke oko gosta, ostalo čeka zapakirano.
function keep(s){
  here=s;
  for(const [k,m] of maps)if(Math.abs(k-s)>3){m.close();maps.delete(k)}
  for(const k of [s,s+1,s-1,s+2,s-2])if(blobs[k]&&!maps.has(k)&&!busy.has(k)&&busy.size<2){
    busy.add(k);
    createImageBitmap(blobs[k]).then(m=>{if(Math.abs(k-here)>3)m.close();else{maps.set(k,m);drawn=''}}).catch(()=>{}).finally(()=>busy.delete(k));
  }
}

const span=()=>tour.offsetHeight-innerHeight;
const goal=()=>clamp((scrollY-tour.offsetTop)/span(),0,1)*P[N-1];
// Mjesto na putu u redni broj sličice, s decimalama.
const index=x=>{let a=0,b=N-1;while(b-a>1){const c=(a+b)>>1;P[c]<=x?a=c:b=c}return a+clamp((x-P[a])/(P[b]-P[a]),0,1)};
const timeAt=p=>{const i=Math.min(N-2,Math.floor(p));return T[i]+(T[i+1]-T[i])*(p-i)};
const frameAt=t=>{let i=0;while(i<N-1&&T[i]<t)i++;return i};

function size(){
  const d=Math.min(devicePixelRatio||1,2), w=Math.round(film.clientWidth*d), h=Math.round(film.clientHeight*d);
  if(film.width!==w||film.height!==h){film.width=w;film.height=h;drawn=''}
}
new ResizeObserver(size).observe(film); size();

function put(m,sx,sy,sw,sh,a){
  // Kao object-fit: cover, ali unutar jedne sličice.
  const W=film.width,H=film.height,k=Math.max(W/sw,H/sh),w=W/k,h=H/k;
  ctx.globalAlpha=a; ctx.drawImage(m,sx+(sw-w)/2,sy+(sh-h)/2,w,h,0,0,W,H);
}
function paint(p){
  const a=Math.floor(p), b=Math.min(N-1,a+1); keep(Math.floor(a/PER));
  const A=maps.get(Math.floor(a/PER)), B=maps.get(Math.floor(b/PER));
  // Između dvije susjedne sličice blagi prijelaz, a u mirovanju uvijek jedna čista slika.
  const f=calm?Math.round(p-a):Math.round((p-a)*16)/16;
  const sharp=A&&(B||!f), key=a+'|'+f+'|'+sharp;
  if(key===drawn)return;
  if(sharp){put(A,0,a%PER*CH,CW,CH,1); if(f)put(B,0,b%PER*CH,CW,CH,f)}
  else if(small){const s=Math.min(Math.round(p/8),Math.floor((N-1)/8)); put(small,s%8*336,Math.floor(s/8)*192,336,192,1)}
  else return;
  drawn=key;
}
function tick(ms){
  const dt=Math.min(.05,(ms-last)/1000||.016); last=ms;
  let g=goal();
  if(calm)pos=g;
  else{
    // Kritično prigušena opruga: kamera ubrza i uspori kao u hodu, bez trzaja kotačića miša.
    const w=7; if(Math.abs(g-pos)<12)g=P[Math.round(index(g))];
    const x=pos-g, e=Math.exp(-w*dt), c=vel+w*x;
    pos=g+(x+c*dt)*e; vel=(vel-w*c*dt)*e;
    if(Math.abs(pos-g)<.4&&Math.abs(vel)<2){pos=g;vel=0}
    pos=clamp(pos,0,P[N-1]);
  }
  const i=index(pos); paint(i);
  const t=timeAt(i);
  caps.forEach(c=>c.classList.toggle('on',t>=+c.dataset.a&&t<+c.dataset.b));
  let cur=navs[0]; navs.forEach(b=>{if(t>=b.dataset.t-1)cur=b});
  if(cur!==active){active?.removeAttribute('aria-current');cur.setAttribute('aria-current','true');active=cur;
    const n=cur.parentNode; n.scrollTo({left:cur.offsetLeft-n.clientWidth/2+cur.offsetWidth/2})}
  requestAnimationFrame(tick);
}
navs.forEach(b=>b.addEventListener('click',()=>scrollTo({top:tour.offsetTop+P[frameAt(+b.dataset.t)]/P[N-1]*span(),behavior:calm?'auto':'smooth'})));
all('.book').forEach(b=>b.addEventListener('click',()=>{
  $('#note').textContent='Ovo je demo. Na pravoj stranici ovdje se otvara kalendar ili upit vlasniku.';
  $('#info').scrollIntoView({behavior:calm?'auto':'smooth'});
}));
requestAnimationFrame(tick);
}
