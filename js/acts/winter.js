'use strict';
(()=>{
/* ---------- colours, sounds, snow ---------- */
const ICE=['#ffffff','#cfe8ff','#a9d2ff','#dcd0ff'];
const NEON=['#ffd34d','#ff5d8f','#4dd8e6','#8fe36b','#ff9f1c','#c59bff'];
const crunch=(v=.12)=>{hiss({d:.1,v,f:R(1900,2700),q:.9});hiss({d:.08,t:.05,v:v*.6,f:R(3000,4200),q:1.2})};
const slide=()=>{hiss({d:.6,v:.2,f:2600,f2:500,q:.5,a:.06});tone(260,{t:.5,f2:120,d:.2,v:.14,type:'triangle'})};
const bell=(i,t=0)=>{const f=N[i%N.length]*2;tone(f,{t,d:1.5,v:.13});tone(f*2.76,{t,d:.7,v:.035});tone(f*5.4,{t,d:.3,v:.014});tone(f/2,{t,d:.9,v:.05})};
const twit=()=>{[0,.13,.3].forEach((t,k)=>tone(1900+k*260,{t,f2:2700+k*200,d:.1,v:.05}))};
const quack=()=>{voice(360,{f2:270,d:.22,lp:900,lp2:1700,v:.1});voice(400,{t:.26,f2:300,d:.24,lp:900,lp2:1700,v:.1})};
const snowPuff=(x,y,o={})=>burst(x,y,Object.assign({colors:ICE,shapes:['dot'],n:18,r:18,g:.9,size:2.8},o));
/* a firework made of snow */
function snowwork(x,y){const c=pick(NEON);part(x,innerHeight+10,1.6*U(),'dot','#fff',[{transform:'translate(0,0)',opacity:1},{transform:`translate(0,${y-innerHeight-10}px)`,opacity:.9}],520,0,'cubic-bezier(.2,.6,.4,1)');
  setTimeout(()=>{if(SC!==ACTS.winter||!started)return;burst(x,y,{n:20,colors:['#fff','#d9f0ff',c],shapes:['star','dot'],r:28,g:.5,d:1700,size:2.8});ring(x,y,'#fff',24,800)},500);SFX.firework();bell(Math.floor(R(2,9)),.5)}

/* ---------- drawings ---------- */
const strip=s=>s.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
const put=(svg,x,y,s,cls='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${strip(svg)}</g></g>`;
const eye=(x,y,r,m=1.5)=>`<g class="eye" data-m="${m}"><g class="bl"><circle cx="${x}" cy="${y}" r="${r}" fill="#2b2140"/><circle cx="${x+r*.33}" cy="${y-r*.33}" r="${r*.35}" fill="#fff"/></g></g>`;
const DEFS=`<defs><clipPath id="win-d"><rect x="-40" y="-90" width="200" height="172"/></clipPath><linearGradient id="win-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfdff"/><stop offset=".55" stop-color="#e6f1ff"/><stop offset="1" stop-color="#cfe0fa"/></linearGradient><radialGradient id="win-b" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#eef6ff"/><stop offset="1" stop-color="#b9d2f5"/></radialGradient><radialGradient id="win-y"><stop offset="0" stop-color="#fff6c9"/><stop offset=".5" stop-color="#ffe27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd34d" stop-opacity="0"/></radialGradient><linearGradient id="win-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dffd0" stop-opacity="0"/><stop offset=".6" stop-color="#7dffd0" stop-opacity=".75"/><stop offset=".86" stop-color="#8ff5e0" stop-opacity=".55"/><stop offset="1" stop-color="#9ff7ff" stop-opacity="0"/></linearGradient><linearGradient id="win-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9df0" stop-opacity="0"/><stop offset=".6" stop-color="#d89bff" stop-opacity=".7"/><stop offset="1" stop-color="#8ff" stop-opacity="0"/></linearGradient></defs>`;
/* one fir tier: cx, top, half width, height */
const tier=(t,w,h,c,c2)=>`<path d="M60 ${t} L${60+w} ${t+h-6} Q${60+w*.8} ${t+h+4} ${60+w*.5} ${t+h-3} Q${60+w*.25} ${t+h+7} 60 ${t+h} Q${60-w*.25} ${t+h+7} ${60-w*.5} ${t+h-3} Q${60-w*.8} ${t+h+4} ${60-w} ${t+h-6}Z" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/><path d="M60 ${t} L${60+w} ${t+h-6} Q${60+w*.8} ${t+h+4} ${60+w*.5} ${t+h-3} Q${60+w*.3} ${t+h*.5} 60 ${t}Z" fill="${c2}" opacity=".55"/>`;
const heap=(t,w,h,cls)=>`<path class="${cls}" d="M60 ${t-5} Q66 ${t-5} ${60+w*.9} ${t+h*.72} Q${60+w*.86} ${t+h*.98} ${60+w*.62} ${t+h*.82} Q${60+w*.42} ${t+h*1.04} ${60+w*.2} ${t+h*.8} Q60 ${t+h*1.02} ${60-w*.22} ${t+h*.8} Q${60-w*.42} ${t+h*1.04} ${60-w*.62} ${t+h*.82} Q${60-w*.86} ${t+h*.98} ${60-w*.9} ${t+h*.72} Q54 ${t-5} 60 ${t-5}Z" fill="#fff" stroke="#d5e6fb" stroke-width="2"/>`;
const mound=(cx,cy,rx)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="6" fill="#7f9fdc" opacity=".25"/>`;
const FIR=(()=>{const L=[[60,46],[49,58],[72,62],[40,83],[60,88],[82,86],[30,116],[50,121],[71,121],[91,114]];
  return `<svg viewBox="0 0 120 150">${mound(60,143,44)}<rect x="52" y="122" width="16" height="22" rx="4" fill="#7a4a2c"/>${tier(74,48,54,'#1f8f6b','#14704f')}${tier(44,37,46,'#28a377','#17805a')}${tier(14,26,40,'#33b886','#1f9268')}
  ${L.map(([x,y],i)=>`<g class="lp" style="--i:${i}"><g class="lpg" style="--i:${i}"><circle cx="${x}" cy="${y}" r="8" fill="${NEON[i%6]}" opacity=".35"/><circle cx="${x}" cy="${y}" r="4.6" fill="${NEON[i%6]}"/><circle cx="${x-1.3}" cy="${y-1.5}" r="1.3" fill="#fff"/></g></g>`).join('')}
  <g class="lp" style="--i:11"><circle cx="60" cy="12" r="19" fill="url(#win-y)"/><path d="${starPath(60,12,11,5)}" fill="#ffd34d" stroke="#ffd34d" stroke-width="3" stroke-linejoin="round"/></g>
  <g>${heap(74,48,54,'cap c3')}${heap(44,37,46,'cap c2')}${heap(14,26,40,'cap')}</g></svg>`})();
const FARFIR=`<svg viewBox="0 0 120 150"><rect x="54" y="122" width="12" height="20" fill="#7d86c9"/>${tier(74,46,54,'#8bb4e0','#7ea3d8')}${tier(44,36,46,'#9bc2e8','#8bb1df')}${tier(14,26,40,'#b3d5f2','#9cc2e8')}</svg>`;
const HUT=`<svg viewBox="0 0 130 120">${mound(66,113,58)}
  <rect x="88" y="14" width="15" height="34" rx="3" fill="#a8503c"/><path d="M85 14 q0 -7 10 -7 q11 0 11 7 q0 4 -5 3 q-5 4 -8 0 q-8 3 -8 -3Z" fill="#fff"/>
  ${[0,1,2].map(i=>`<circle class="smk" style="--i:${i}" cx="95" cy="4" r="7" fill="#eef3ff"/>`).join('')}
  <rect x="18" y="54" width="94" height="58" rx="5" fill="#b0653a"/>${[63,74,85,96,106].map(y=>`<path d="M18 ${y} H112" stroke="#8c4a28" stroke-width="2.4"/>`).join('')}
  <path d="M65 18 L122 60 Q124 66 116 66 H14 Q6 66 8 60Z" fill="#7c2f5b" stroke="#7c2f5b" stroke-width="5" stroke-linejoin="round"/><path d="M65 18 L122 60 Q124 66 116 66 H90Z" fill="#5f2147" opacity=".6"/>
  <path d="M55 112 V86 Q55 74 66 74 Q77 74 77 86 V112Z" fill="#5f2f18"/><path d="M58 112 V87 Q58 77 66 77 Q74 77 74 87 V112Z" fill="#d9822b"/><circle cx="70.5" cy="96" r="2" fill="#5f2f18"/>
  ${[36,95].map(x=>`<circle class="lit" cx="${x}" cy="85" r="24" fill="url(#win-y)"/><circle cx="${x}" cy="85" r="13" fill="#f3d9b0"/><circle cx="${x}" cy="85" r="10" fill="#5a6cb5"/><circle class="lit" cx="${x}" cy="85" r="10" fill="#ffd34d"/><path d="M${x} 75 V95 M${x-10} 85 H${x+10}" stroke="#f3d9b0" stroke-width="2.6"/><path d="M${x-14} 98 q7 -5 14 -2 q8 -4 14 2Z" fill="#fff"/>`).join('')}
  <path d="M61 82 a7 7 0 1 0 10 0" fill="none" stroke="#2f9a5f" stroke-width="3.4"/><circle cx="66" cy="93.5" r="2" fill="#ff4d6d"/>
  <g class="cap"><path d="M65 6 Q72 6 78 12 L124 54 Q132 66 121 70 Q112 74 106 67 Q98 78 88 68 Q78 80 68 68 Q58 80 48 68 Q38 78 28 68 Q18 76 10 70 Q-2 66 7 54 L52 12 Q58 6 65 6Z" fill="#fff" stroke="#d5e6fb" stroke-width="2"/><path d="M40 40 Q58 26 78 34" stroke="#dcebfc" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg>`;
const PENG=`<svg viewBox="0 0 100 100"><path d="M18 62 Q4 74 10 84 Q20 82 26 72Z M82 62 Q96 74 90 84 Q80 82 74 72Z" fill="#33457f"/><ellipse cx="50" cy="60" rx="33" ry="38" fill="#3f569b"/><path d="M50 34 C30 26 24 50 26 66 C28 88 40 96 50 96 C60 96 72 88 74 66 C76 50 70 26 50 34Z" fill="#fff"/>${eye(39,52,4.6,1.7)}${eye(61,52,4.6,1.7)}<circle cx="31" cy="62" r="4.5" fill="#ff7aa8" opacity=".5"/><circle cx="69" cy="62" r="4.5" fill="#ff7aa8" opacity=".5"/><path d="M42 59 H58 L50 69Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="3" stroke-linejoin="round"/>
  <path d="M20 36 Q20 8 50 8 Q80 8 80 36Z" fill="#ff5d8f"/><path d="M34 12 Q28 22 29 34 M50 8 V34 M66 12 Q72 22 71 34" stroke="#ff8fb3" stroke-width="4" fill="none"/><rect x="16" y="31" width="68" height="11" rx="5.5" fill="#fff"/><circle cx="50" cy="6" r="9" fill="#fff" stroke="#dce9fb" stroke-width="1.5"/></svg>`;
const BUNNY=`<svg viewBox="0 0 100 100">${strip(animal('bunny'))}<path d="M22 82 Q50 98 78 82 L80 91 Q50 108 20 91Z" fill="#ff4d6d"/><path d="M34 87 l-1 9 M50 91 v10 M66 87 l1 9" stroke="#ffd34d" stroke-width="4"/><path d="M66 90 L82 108 L70 112 L58 94Z" fill="#e63959"/></svg>`;
const DRIFT=(who,top)=>`<svg viewBox="0 0 120 92">${mound(60,86,56)}<g clip-path="url(#win-d)"><g class="who"><g transform="translate(24 ${top}) scale(.72)">${strip(who)}</g></g></g><g class="hill"><path d="M3 88 C2 74 12 66 20 62 C24 44 40 34 58 36 C78 32 92 46 98 60 C110 64 118 74 117 88Z" fill="url(#win-g)" stroke="#d3e4fa" stroke-width="2"/><path d="M26 62 Q36 46 54 45" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M70 74 q14 -6 26 2 M22 78 q10 -5 20 0" stroke="#bcd4f4" stroke-width="4" fill="none" stroke-linecap="round"/><path d="${starPath(84,56,4,1.5)} ${starPath(44,66,3.5,1.3)}" fill="#8fc4ff"/></g></svg>`;
const FINCH=`<path d="M22 40 L2 52 L8 58 L28 50Z" fill="#2b2b45"/><ellipse cx="42" cy="38" rx="24" ry="22" fill="#ff5a4d"/><path d="M20 38 C16 20 32 10 46 14 L38 34 C36 46 28 54 22 50Z" fill="#8d9cc7"/><g class="wing"><path d="M18 30 C32 24 42 34 34 48 C26 52 12 50 8 46Z" fill="#4c5688"/><path d="M14 42 L34 40" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g><path d="M34 20 C40 6 64 6 66 24 C64 34 54 30 48 26 C44 22 38 24 34 20Z" fill="#2b2b45"/><path d="M62 20 L74 26 L62 30Z" fill="#ffb703" stroke="#ffb703" stroke-width="2" stroke-linejoin="round"/><g class="eye" data-m="1.2"><g class="bl"><circle cx="54" cy="20" r="4.6" fill="#fff"/><circle cx="55" cy="20" r="2.7" fill="#2b2140"/></g></g><path d="M38 59 v7 M46 59 v7" stroke="#e08a1c" stroke-width="3" stroke-linecap="round"/>`;
const ROWAN=(()=>{const B=[[24,52],[40,38],[60,46],[80,36],[97,52],[48,62],[74,62]];
  return `<svg viewBox="0 0 120 106">${mound(60,100,40)}<path d="M60 102 V60 M60 84 Q38 76 24 46 M60 80 Q84 74 97 46 M60 72 Q46 56 42 32 M60 70 Q76 56 80 30" stroke="#80503a" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${B.map(([x,y])=>[[0,0],[6,3],[-6,3],[0,8]].map(([a,b],j)=>`<circle cx="${x+a}" cy="${y+b}" r="5" fill="${j%2?'#ff3b4e':'#ff6a55'}"/>`).join('')+`<circle cx="${x-1.5}" cy="${y-1.5}" r="1.5" fill="#fff"/>`).join('')}
  <g class="fin"><g class="finch"><g transform="translate(34 -34) scale(.84)">${FINCH}</g></g></g>
  <g class="cap"><path d="M10 58 C4 42 18 28 32 30 C36 14 58 10 66 22 C78 10 98 18 96 34 C112 34 120 50 110 62 C104 72 92 66 88 62 C82 74 68 72 62 64 C54 76 40 72 36 62 C28 70 14 70 10 58Z" fill="#fff" stroke="#d5e6fb" stroke-width="2"/><path d="M28 48 Q38 34 52 36 M72 34 Q84 30 90 42" stroke="#dcebfc" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg>`})();
const POND=`<svg viewBox="0 0 200 60"><ellipse cx="100" cy="33" rx="98" ry="26" fill="#fff"/><ellipse cx="100" cy="32" rx="90" ry="21" fill="#7fcdf2"/><path d="M12 30 Q100 4 188 30 Q100 16 12 30Z" fill="#5db4e6" opacity=".6"/><path d="M34 36 L62 28 M50 42 L92 30 M128 42 L160 33" stroke="#e4f8ff" stroke-width="4" stroke-linecap="round" opacity=".85"/></svg>`;

/* things to wear: the same drawing lies on the snow and sits on the snowman */
const HAT=`<svg viewBox="0 0 60 50"><path d="M9 38 Q8 10 30 10 Q52 10 51 38Z" fill="#ff4d6d"/><path d="M20 13 Q15 24 16 38 M30 10 V38 M40 13 Q45 24 44 38" stroke="#ff8199" stroke-width="3.4" fill="none"/><rect x="4" y="34" width="52" height="13" rx="6.5" fill="#fff" stroke="#cfe0f7" stroke-width="1.5"/><circle cx="30" cy="8" r="8" fill="#ffd34d"/><circle cx="27.5" cy="5.5" r="2.4" fill="#fff" opacity=".7"/></svg>`;
const CARROT=`<svg viewBox="0 0 70 44"><path d="M12 12 Q30 4 64 24 Q68 27 63 29 Q32 42 13 34 Q2 24 12 12Z" fill="#ff8c1a"/><path d="M12 12 Q30 4 64 24 Q34 20 10 24 Q6 18 12 12Z" fill="#ffae4d"/><path d="M26 11 l3 7 M40 32 l-2 -6 M24 36 l2 -6" stroke="#e06f00" stroke-width="2.6" stroke-linecap="round"/></svg>`;
const LEAFY=`<svg viewBox="0 0 70 44"><path d="M12 22 Q-2 20 -6 8 Q6 8 13 18 Q4 4 12 -2 Q20 8 16 20Z" fill="#4cb83a"/>${strip(CARROT)}</svg>`;
const SCARF=`<svg viewBox="0 0 76 54"><path d="M50 20 L66 48 L52 54 L40 24Z" fill="#1fa9c4"/><path d="M53 50 l2 5 M58 48 l2 5 M63 46 l2 5" stroke="#ffd34d" stroke-width="2.6" stroke-linecap="round"/><path d="M51 34 l8 -4" stroke="#ffd34d" stroke-width="4"/><path d="M4 8 Q38 24 72 8 Q78 16 71 23 Q38 40 5 23 Q-2 16 4 8Z" fill="#35c6de"/><path d="M17 13 l-3 14 M32 17 l-1 15 M47 17 l2 14 M61 12 l3 14" stroke="#ffd34d" stroke-width="4.5"/></svg>`;
const MIT=`<path d="M4 26 Q2 8 14 8 Q24 8 24 22 Q32 14 35 21 Q36 28 25 34 L24 38 H7Z" fill="#9b5de5"/><rect x="4" y="34" width="22" height="9" rx="4" fill="#fff" stroke="#d9cbf7" stroke-width="1.2"/><path d="M10 16 q4 -4 8 0" stroke="#c59bff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const MITTS=`<svg viewBox="0 0 84 48"><g transform="matrix(-1 0 0 1 40 2)">${MIT}</g><g transform="translate(44 2)">${MIT}</g><path d="M26 44 Q42 54 58 44" stroke="#c59bff" stroke-width="2.6" fill="none"/></svg>`;
/* snowman 120 x 170: the balls are at P */
const P=[[60,130,36],[60,84,27],[60,45,21]];
const MAN=`<svg viewBox="0 0 120 170">${mound(60,164,44)}${P.map(([x,y,r],i)=>`<circle class="out o${i+1}" cx="${x}" cy="${y}" r="${r-2}" fill="#fff" fill-opacity=".28" stroke="#7fa8ea" stroke-width="2.4" stroke-dasharray="6 6" stroke-linecap="round"/>`).join('')}
  <g class="pc p1"><circle cx="60" cy="130" r="36" fill="url(#win-b)"/><circle cx="60" cy="118" r="3.2" fill="#3b2f5c"/><circle cx="60" cy="134" r="3.2" fill="#3b2f5c"/></g>
  <g class="wr mitt" style="transform-origin:center"><path d="M38 80 L12 62 M82 80 L108 62" stroke="#80503a" stroke-width="4.5" stroke-linecap="round"/><g transform="translate(16 62) rotate(-38) scale(-.72 .72) translate(-14 -40)">${MIT}</g><g transform="translate(104 62) rotate(38) scale(.72) translate(-14 -40)">${MIT}</g></g>
  <g class="pc p2"><circle cx="60" cy="84" r="27" fill="url(#win-b)"/><circle cx="60" cy="82" r="3" fill="#3b2f5c"/><circle cx="60" cy="96" r="3" fill="#3b2f5c"/></g>
  <g class="pc p3"><circle cx="60" cy="45" r="21" fill="url(#win-b)"/><g class="sl"><path d="M46 42 q4.5 4 9 0 M65 42 q4.5 4 9 0" stroke="#3b2f5c" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M55 56 h10" stroke="#3b2f5c" stroke-width="2.2" stroke-linecap="round"/></g><g class="aw">${eye(51,41,3.6,1.3)}<g class="wk" style="transform-box:fill-box;transform-origin:center">${eye(69,41,3.6,1.3)}</g><path d="M50 54 Q60 65 70 54" stroke="#3b2f5c" stroke-width="2.4" fill="none" stroke-linecap="round"/></g><circle cx="45" cy="50" r="3.6" fill="#ff7aa8" opacity=".5"/><circle cx="75" cy="50" r="3.6" fill="#ff7aa8" opacity=".5"/></g>
  <g class="wr scarf"><g transform="translate(29 54) scale(.82)">${strip(SCARF)}</g></g><g class="wr nose"><g transform="translate(55 39) scale(.38)">${strip(CARROT)}</g></g><g class="wr hat"><g transform="translate(31 -11) scale(.97)">${strip(HAT)}</g></g></svg>`;

/* the big New Year tree: glass balls are separate pieces */
const ORBS=[[60,46],[41,78],[80,82],[29,118],[62,120],[95,117]];
const TREE=(()=>{const t=[];[[34,20],[62,30],[96,40]].forEach(([y,w],r)=>{for(let k=0;k<=6;k++){const a=k/6;t.push([60-w+a*2*w,y+Math.sin(a*Math.PI)*7])}});
  return `<svg viewBox="0 0 120 160">${mound(60,152,52)}<rect x="50" y="134" width="20" height="20" rx="4" fill="#7a4a2c"/>${tier(82,55,56,'#1b8463','#126a4c')}${tier(48,42,50,'#249c71','#157a55')}${tier(16,29,44,'#30b382','#1d8d64')}
  ${[[34,20],[62,30],[96,40]].map(([y,w])=>`<path d="M${60-w} ${y} Q60 ${y+15} ${60+w} ${y}" stroke="#ffe9a8" stroke-width="1.6" fill="none"/>`).join('')}${t.map(([x,y],i)=>`<circle class="tl" style="--i:${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" fill="${NEON[i%6]}"/>`).join('')}
  <path d="M60 20 q-10 14 -15 20 q6 2 9 -2 q3 5 8 1 q5 4 8 -1 q4 3 6 0 q-9 -9 -16 -18Z" fill="#fff" opacity=".9"/>
  <g class="topstar"><circle cx="60" cy="14" r="26" fill="url(#win-y)"/><path d="${starPath(60,14,14,6.5)}" fill="#ffd34d" stroke="#ffd34d" stroke-width="4" stroke-linejoin="round"/></g></svg>`})();
const ORB=(c,i)=>`<svg viewBox="0 0 100 100"><defs><radialGradient id="win-o${i}"><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle class="hal" cx="50" cy="54" r="66" fill="url(#win-o${i})"/><rect x="42" y="6" width="16" height="13" rx="4" fill="#ffd34d"/><circle cx="50" cy="54" r="38" fill="#b9c6e6" stroke="#fff" stroke-width="5"/><g class="lite"><circle cx="50" cy="54" r="38" fill="${c}" stroke="#fff" stroke-width="5"/>${face(50,56,24,'#4a1f4f',false)}</g><ellipse cx="37" cy="38" rx="9" ry="6" fill="#fff" opacity=".85" transform="rotate(-35 37 38)"/></svg>`;
const FLAKE=(c,c2)=>{const arm=a=>`<path transform="rotate(${a} 50 50)" d="M50 50 V6 M50 20 L38 9 M50 20 L62 9 M50 33 L36 21 M50 33 L64 21"/>`,all=[0,60,120,180,240,300].map(arm).join('');
  return `<svg viewBox="0 0 100 100"><g class="arms" fill="none" stroke-linecap="round"><g stroke="${c2}" stroke-width="12">${all}</g><g stroke="#fff" stroke-width="6">${all}</g></g><circle cx="50" cy="50" r="19" fill="#fff" stroke="${c}" stroke-width="4"/>${face(50,49,18,'#3b2f6c',false)}</svg>`};

/* behind the frosty windows */
const mug=(x,y)=>`<rect x="${x}" y="${y}" width="15" height="14" rx="3.5" fill="#ff5d8f"/><path d="M${x+15} ${y+3} q7 0 7 4.5 q0 4.5 -7 4.5" stroke="#ff5d8f" stroke-width="3" fill="none"/><path d="M${x+7.5} ${y+10} l-3.5 -3.5 a2 2 0 0 1 3.5 -1.5 a2 2 0 0 1 3.5 1.500Z" fill="#fff"/>${[0,1].map(i=>`<path class="stm" style="--i:${i}" d="M${x+4+i*7} ${y-2} q-3 -4 0 -7 q3 -3 0 -6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join('')}`;
const ROOM=[
 {who:'bear',wall:'#ffcf6b',dot:'#ffe09a',say:'Мишка пьёт чай',x:20,y:16,s:.6,front:mug(56,66)+`<ellipse cx="33" cy="79" rx="13" ry="4" fill="#fff"/><circle cx="28" cy="75" r="5" fill="#d9822b"/><circle cx="38" cy="75" r="5" fill="#e79a45"/><circle cx="33" cy="70" r="5" fill="#f0b066"/>`,snd(){SFX.bubble(.07);voice(150,{f2:120,d:.4,lp:400,lp2:700,v:.12})}},
 {who:'cat',wall:'#ff9fb0',dot:'#ffbcc8',say:'Котик с клубком',x:19,y:16,s:.62,front:`<circle cx="66" cy="73" r="12" fill="#4d96ff"/><path d="M56 68 Q66 62 76 68 M55 74 Q66 68 78 74 M58 81 Q66 74 76 80 M62 62 Q70 72 64 84" stroke="#a9ccff" stroke-width="2.2" fill="none"/><path d="M56 79 Q42 86 30 80" stroke="#4d96ff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,snd(){voice(520,{f2:760,d:.18,lp:1200,lp2:2400,v:.07});voice(740,{t:.17,f2:430,d:.4,lp:2400,lp2:900,v:.08})}},
 {who:'hedgehog',wall:'#7fd8b4',dot:'#a4e8cb',say:'Ёжик с пирогом',x:20,y:16,s:.6,front:`<path d="M44 80 L48 68 H82 L86 80Z" fill="#fff"/><path d="M46 70 Q48 58 65 58 Q82 58 84 70Z" fill="#e79a45"/><path d="M53 68 L60 60 M62 69 L70 60 M72 69 L78 62" stroke="#c4702a" stroke-width="2.4" stroke-linecap="round"/><path class="stm" style="--i:0" d="M60 55 q-3 -4 0 -7 q3 -3 0 -6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/><path class="stm" style="--i:1" d="M70 55 q-3 -4 0 -7 q3 -3 0 -6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,snd(){[0,.1,.2].forEach((t,k)=>tone(900+k*150,{t,f2:1200+k*150,d:.08,v:.06,type:'triangle'}))}}];
const WINDOW=(r,i)=>`<svg viewBox="0 0 100 100"><defs><clipPath id="win-w${i}"><circle cx="50" cy="50" r="39"/></clipPath></defs><circle cx="50" cy="50" r="49" fill="#5f2f18"/><circle cx="50" cy="50" r="46" fill="#f0c58a"/><circle cx="50" cy="50" r="41" fill="#c98a4b"/>
 <g clip-path="url(#win-w${i})"><rect width="100" height="100" fill="${r.wall}"/>${[[20,24],[38,16],[62,16],[80,24],[14,46],[86,46],[24,62],[78,60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${r.dot}"/>`).join('')}<circle cx="50" cy="16" r="40" fill="url(#win-y)"/><path d="M50 6 V16 M40 24 Q40 14 50 14 Q60 14 60 24Z" fill="#ff5d5d" stroke="#ff5d5d" stroke-width="2"/><g transform="translate(0 -4)">${put(animal(r.who),r.x,r.y,r.s,'pal')}<rect x="6" y="80" width="88" height="24" fill="#a35a31"/><rect x="6" y="79" width="88" height="4" fill="#c4743f"/>${r.front}</g></g>
 <path d="M8 90 Q14 80 26 85 Q34 78 46 84 Q58 78 68 84 Q82 78 92 90 Q94 99 84 98 H16 Q6 99 8 90Z" fill="#fff" stroke="#d5e6fb" stroke-width="1.5"/><path d="M16 20 Q30 -2 50 -1 Q70 -2 84 20 Q78 24 72 17 Q64 20 60 12 Q50 17 42 11 Q36 20 28 16 Q22 25 16 20Z" fill="#fff" stroke="#d5e6fb" stroke-width="1.5"/></svg>`;

/* ---------- the clearing ---------- */
const YARD={hut:[[15,64,34],[27,50,42]],fir:[[41,63,29],[74,50,36]],bush:[[66,62,25],[22,67,31]],pond:[[80,84,50],[72,77,58]],peng:[[80,84,25],[72,76,32]],bun:[[33,93,29],[33,92,36]]};
/* places after the wall: the middle is free, everybody watches the snowman */
const WATCH={hut:[[13,63,32],[25,48,40]],fir:[[94,63,30],[88,49,34]],bush:[[60,62,23],[12,61,24]],peng:[[45,66,19],[33,69,25]],bun:[[31,66,20],[13,70,25]]};
const MANPOS=[[80,93,40],[69,71,46]];
function yard(el,k,pop){Object.keys(k).forEach((n,i)=>{const p=el.W[n];spot(p,...k[n]);if(pop)p._s.animate([{transform:'scale(.2)'},{transform:'scale(1.1,.94)',offset:.6},{transform:'scale(1)'}],{duration:520,delay:i*50,easing:'ease-out',fill:'backwards'})});el.W.pond.style.display=k===YARD?'':'none'}
const isDone=t=>{t.done=true;t.p.classList.add('on')};
function snowman(el){if(el.man)return el.man;const m=piece(el,'man bt toy actor',MAN,...MANPOS);el.man=m;m._toy=(x,y)=>{if(m.classList.contains('on')){hopS(m._s,0,'-8%');wink(m);bell(Math.floor(R(2,8)))}else{jelly(m._s);snowPuff(x,y,{n:6,r:8});crunch()}};return m}
const wink=m=>m.querySelector('.wk').animate([{transform:'scaleY(1)'},{transform:'scaleY(.08)',offset:.2},{transform:'scaleY(.08)',offset:.7},{transform:'scaleY(1)'}],{duration:800});
function dressed(m){m.classList.add('has1','has2','has3','w-hat','w-nose','w-scarf','w-mitt','on')}

/* step 1 (dev): the wall of the hut, rub the frost off the windows */
function frost(cv){const n=cv.width=cv.height=260,g=cv.getContext('2d'),bg=g.createRadialGradient(n/2,n/2,n*.1,n/2,n/2,n*.52);bg.addColorStop(0,'rgba(196,226,255,.94)');bg.addColorStop(1,'rgba(233,246,255,.99)');g.fillStyle=bg;g.fillRect(0,0,n,n);g.strokeStyle='#fff';g.lineCap='round';
  for(let k=0;k<13;k++){const a=k/13*6.283+R(-.12,.12);let x=n/2+Math.cos(a)*n*.5,y=n/2+Math.sin(a)*n*.5,d=a+Math.PI+R(-.35,.35),L=n*R(.26,.4);
    for(let s=0;s<9;s++){const nx=x+Math.cos(d)*L/9,ny=y+Math.sin(d)*L/9,b=L*.3*(1-s/9);g.lineWidth=5*(1-s/11);g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();g.lineWidth=2.4;[-.95,.95].forEach(q=>{g.beginPath();g.moveTo(nx,ny);g.lineTo(nx+Math.cos(d+q)*b,ny+Math.sin(d+q)*b);g.stroke()});x=nx;y=ny;d+=R(-.12,.16)}}
  g.lineWidth=5;for(let k=0;k<6;k++){g.save();g.translate(n/2,n/2);g.rotate(k*Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-46);g.moveTo(0,-26);g.lineTo(-12,-38);g.moveTo(0,-26);g.lineTo(12,-38);g.stroke();g.restore()}
  g.globalCompositeOperation='destination-out';return g}
function wipe(p,x0,y0,x,y){const r=p._cv.getBoundingClientRect(),n=p._cv.width,q=n/(r.width||1),R0=n*.17,ax=(x0-r.left)*q,ay=(y0-r.top)*q,bx=(x-r.left)*q,by=(y-r.top)*q,m=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/(R0*.4)));
  for(let k=0;k<=m;k++){const cx=ax+(bx-ax)*k/m,cy=ay+(by-ay)*k/m,g=p._g.createRadialGradient(cx,cy,R0*.45,cx,cy,R0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');p._g.fillStyle=g;p._g.beginPath();p._g.arc(cx,cy,R0,0,7);p._g.fill()}}
function wallStage(el){const [ox,oy]=box(el.W.hut._k,.5,.7),W=mk('div','wall',el),NEED=46;
  W.style.transformOrigin=`${ox.toFixed(0)}px ${oy.toFixed(0)}px`;mk('div','eave',W);
  const ga=mk('div','garl',W,`<svg viewBox="0 0 960 40" preserveAspectRatio="xMidYMin meet">${Array.from({length:12},(_,i)=>`<path d="M${i*80} 6 q40 26 80 0" stroke="#3f7d4a" stroke-width="4" fill="none"/>${[20,40,60].map((d,j)=>`<g class="lb" style="--i:${i*3+j}"><circle cx="${i*80+d}" cy="${j===1?26:22}" r="9" fill="${NEON[(i*3+j)%6]}" opacity=".35"/><circle cx="${i*80+d}" cy="${j===1?26:22}" r="5" fill="${NEON[(i*3+j)%6]}"/></g>`).join('')}`).join('')}</svg>`);ga.style.cssText='top:max(74px,12vmin);height:9vmin';
  const bank=mk('div','wbank',W,`<svg viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 90 Q120 20 270 70 T560 60 T800 74 T1000 40 V200 H0Z" fill="#dcebfd"/><path d="M0 130 Q200 70 420 118 T760 112 T1000 100 V200 H0Z" fill="#f6fbff"/></svg>`);bank.style.height='17%';
  const PL=[[18,57],[50,57],[82,57]],PP=[[27,36],[73,43],[34,66]];
  const list=ROOM.map((r,i)=>{const p=piece(W,'win toy actor',WINDOW(r,i),[...PL[i],48],[...PP[i],45]);p._r=r;p._cv=mk('canvas','frost',p._k);p._g=frost(p._cv);p._rv=0;p._toy=()=>{jelly(p._s);if(p._rd){r.snd();say(r.say,{soft:true})}};return p});
  const guest=piece(W,'bt toy actor',DRIFT(BUNNY,24),[50,101,20],[76,97,34]);guest.classList.add('on','drift');guest._toy=()=>{hopS(guest._s);SFX.giggle(1.2)};
  const perch=piece(W,'perch toy actor',`<svg viewBox="0 0 90 100"><path d="M14 78 L22 98 M76 78 L68 98" stroke="#5f2f18" stroke-width="6" stroke-linecap="round"/><rect x="4" y="72" width="82" height="9" rx="4" fill="#d9822b"/><path d="M4 74 Q8 62 22 66 Q34 58 46 66 Q60 58 70 66 Q84 62 86 74Z" fill="#fff" stroke="#d5e6fb" stroke-width="1.5"/><g class="finch" transform="translate(10 6)">${FINCH}</g></svg>`,[50,120,16],[80,68,24]);perch._toy=()=>{perch.classList.add('fly');later(()=>perch.classList.remove('fly'),900);hop(perch._k,0,'-12%');twit()};
  W.animate([{transform:'scale(.12)',opacity:0},{opacity:1,offset:.35},{transform:'scale(1)',opacity:1}],{duration:750,easing:'cubic-bezier(.3,.8,.3,1)'});SFX.whoosh();
  const F=new Map();let n=0,snd=0;
  const at=(x,y)=>list.find(p=>{const r=p._cv.getBoundingClientRect();return Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2)<r.width*.62});
  function rub(p,x0,y0,x,y,d){if(p._rd)return;wipe(p,x0,y0,x,y);p._rv=Math.min(1,p._rv+d/NEED);snd+=d;
    if(snd>7){snd=0;tone(R(1100,1700)*(1+p._rv*.4),{f2:R(1700,2300),d:.07,v:.018});hiss({d:.12,v:.07,f:4200,q:.8});burst(x,y,{colors:ICE,shapes:['dot'],n:3,r:7,size:1.5,d:600,g:1})}
    if(p._rv>=1){p._rd=true;p.classList.add('clr');buzz(22);gHop();const [cx,cy]=box(p._cv);ring(cx,cy,'#fff',30);burst(cx,cy,{colors:[...GOLD,p._r.wall],shapes:['star','dot'],n:16,r:24});jelly(p._s);bell(n*2+1);p._r.snd();later(()=>say(p._r.say),250);n++;lookAt(cx,cy,1500);if(n===list.length)stageDone()}}
  return{kind:'rub',miss:0,
    down(e,x,y){const p=at(x,y);if(!p)return false;if(p._rd)return false;F.set(e.pointerId,[x,y]);press(p._s);rub(p,x,y,x+.1,y,NEED*.14);return true},
    move(e,x,y){const o=F.get(e.pointerId);if(!o)return;lastAct=Date.now();const d=Math.hypot(x-o[0],y-o[1])/U();if(d<1)return;const p=at(x,y);if(p)rub(p,o[0],o[1],x,y,Math.min(d,14));F.set(e.pointerId,[x,y])},
    up(e){F.delete(e.pointerId)},dragging(){return F.size>0},relayout(){F.clear()},
    gesture(){const p=list.find(p=>!p._rd);if(!p||F.size)return null;const r=p._cv.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,w=r.width*.27,pts=[];for(let k=0;k<7;k++)pts.push([x+(k%2?w:-w),y+(k-3)*w*.3]);return{t:'drag',pts}},
    end(){F.clear();W.style.pointerEvents='none';W.animate([{transform:'scale(1)',opacity:1},{transform:'scale(.6)',opacity:1,offset:.75},{transform:'scale(.12)',opacity:0}],{duration:600,easing:'ease-in',fill:'forwards'}).onfinish=()=>W.remove()}}}

/* step 2 (dev): roll three balls, big, middle, small. Any finger on the snow leads the ball; a tap gives it a push */
function rollStage(el){yard(el,WATCH);const m=snowman(el),L=mk('div','roll',el),cv=mk('canvas','trail',L);let g=null,k=0,ball=null,D=0,pos=[0,0],v=0,ang=0,id=null,fin=null,off=[0,0],mv=0,raf=0,fly=null,ready=false,walked=0,scr=0;
  const NEED=[150,115,90],S0=[.46,.55,.64],WORD=['Большой ком!','Поменьше!','Самый маленький!'];
  /* where the ball may touch the snow, px */
  const F=()=>{const W=innerWidth,H=innerHeight,p=portrait;return{x0:W*(p?.13:.08),x1:W*(p?.87:.6),y0:H*(p?.79:.74),y1:H*(p?.955:.95)}};
  const unit=()=>m._k.offsetWidth/120;
  const px=()=>{const f=F();return[f.x0+pos[0]*(f.x1-f.x0),f.y0+pos[1]*(f.y1-f.y0)]};
  const toPos=(x,y)=>{const f=F();return[Math.max(0,Math.min(1,(x-f.x0)/(f.x1-f.x0))),Math.max(0,Math.min(1,(y-f.y0)/(f.y1-f.y0)))]};
  const scale=()=>S0[k]+(1-S0[k])*v,rad=()=>D*scale()/2;
  function canvas(){cv.width=innerWidth;cv.height=innerHeight;g=cv.getContext('2d');g.lineCap='round'}
  function size(){D=P[k][2]*2*unit();ball.style.width=ball.style.height=D+'px'}
  function draw(){const [x,y]=px();ball.style.transform=`translate(${(x-D/2).toFixed(1)}px,${(y-D).toFixed(1)}px) scale(${scale().toFixed(3)})`;ball._t.style.transform=`rotate(${ang.toFixed(1)}deg)`}
  function roll(nx,ny){if(!ready)return;const [x,y]=px(),r=rad();pos=toPos(nx,ny+r);const [x2,y2]=px(),dx=x2-x,dy=y2-y,d=Math.hypot(dx,dy);if(d<.5)return;
    ang+=(dx+(Math.abs(dx)<Math.abs(dy)*.3?dy:0))/r*57.3;const u=U();
    g.strokeStyle='#d3e3f8';g.lineWidth=r*1.15;g.beginPath();g.moveTo(x,y-r*.16);g.lineTo(x2,y2-r*.16);g.stroke();g.strokeStyle='#e6f0fd';g.lineWidth=r*.6;g.beginPath();g.moveTo(x,y-r*.1);g.lineTo(x2,y2-r*.1);g.stroke();
    const w0=v;v=Math.min(1,v+d/u/NEED[k]);walked+=d/u;lastAct=Date.now();draw();
    if(walked>8){walked=0;crunch(.1);burst(x2,y2-r*.3,{colors:ICE,shapes:['dot'],n:3,r:8,size:1.7,d:500,g:.6})}
    if(Math.floor(v*5)>Math.floor(w0*5)&&v<1){tone(330*(1+v),{f2:440*(1+v),d:.16,v:.1,type:'triangle'});gHop('-12%');ball._q.animate([{transform:'scale(1)'},{transform:'scale(1.12,.92)'},{transform:'scale(.97,1.05)'},{transform:'scale(1)'}],{duration:320})}
    if(v>=1)launch()}
  /* the ball catches up with a finger that is far away */
  function tick(){raf=0;if(!ready||!fin)return;const l=Math.hypot(off[0],off[1]),lim=id==null?0:Math.min(rad(),6*U());if(l>lim+1){const s=Math.min(l-lim,2.2*U());off[0]*=(l-s)/l;off[1]*=(l-s)/l;roll(fin[0]+off[0],fin[1]+off[1]);raf=requestAnimationFrame(tick)}else if(id==null)fin=null}
  const chase=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  const mid=()=>{const [x,y]=px();return[x,y-rad()]};
  function spawn(){if(ST!==st)return;v=0;ang=0;pos=[k%2?.75:.12,.55];size();draw();ball.style.opacity=1;SFX.boing(1.2);ball._q.animate([{transform:'scale(0)'},{transform:'scale(1.15)',offset:.6},{transform:'scale(1)'}],{duration:450});later(()=>{if(ST===st){ready=true;st.lock=false;lastAct=Date.now();if(k)later(()=>say(WORD[k],{soft:true}),200)}},460);const [x,y]=mid();lookAt(x,y,1500)}
  function target(){const s=m._k.querySelector('svg').getBoundingClientRect(),c=P[k];return[s.left+s.width*c[0]/120,s.top+s.height*c[1]/170]}
  function launch(){ready=false;st.lock=true;id=null;fin=null;const [x,y]=px(),[tx,ty]=target(),A=`translate(${x-D/2}px,${y-D}px)`,B=`translate(${tx-D/2}px,${ty-D/2}px)`,up=Math.min(y-D,ty-D/2)-(k?14:5)*U();buzz(24);SFX.boing(.9);SFX.chime(k+3);
    const tr=ball._t.animate([{transform:`rotate(${ang}deg)`},{transform:`rotate(${ang+540}deg)`}],{duration:900,easing:'ease-out',fill:'forwards'});
    fly=ball.animate([{transform:A,easing:'ease-out'},{transform:`translate(${(x+tx)/2-D/2}px,${up}px)`,offset:.55,easing:'ease-in'},{transform:B}],{duration:900,fill:'forwards'});fly._tr=tr;later(land,900)}
  function land(){if(!fly)return;const [tx,ty]=target();fly.cancel();fly._tr.cancel();fly=null;ball.style.opacity=0;m.classList.add('has'+(k+1));jelly(m._s);snowPuff(tx,ty+D*.4,{n:16,r:20});ring(tx,ty,'#fff',24);crunch(.25);tone(150+k*60,{f2:80+k*40,d:.22,v:.2});bell(k*2+2,.1);numPop(tx,ty-D*.2,k+1);gHop();['bun','peng'].forEach((n,i)=>later(()=>hopS(el.W[n]._s),i*140));
    k++;if(k>2){say('Снеговик!');stageDone()}else later(spawn,900)}
  const st={kind:'roll',miss:0,lock:true,selfHint:true,
    begin(){canvas();ball=mk('div','ball',L,`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="97" rx="40" ry="7" fill="#7f9fdc" opacity=".35"/></svg><div class="q" style="position:absolute;inset:0;transform-origin:50% 90%"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="url(#win-b)"/></svg><div class="tx" style="position:absolute;inset:0"><svg viewBox="0 0 100 100"><g fill="none" stroke="#a9c8f0" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M52 13 q18 3 27 17 M17 58 q3 15 16 24 M30 33 q8 -8 18 -6 M58 52 q10 2 13 11 M42 58 q-8 6 -5 14"/></g><g fill="#c3daf7"><circle cx="19" cy="42" r="5"/><circle cx="70" cy="80" r="6"/><circle cx="84" cy="52" r="3.5"/><circle cx="58" cy="35" r="4.5"/><circle cx="52" cy="80" r="3"/></g></svg></div><svg viewBox="0 0 100 100"><path d="M22 30 Q30 15 46 12" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></svg></div>`);ball._q=ball.querySelector('.q');ball._t=ball.querySelector('.tx');ball.style.opacity=0;later(spawn,800);later(()=>{if(ST===st&&!st.lock&&!v)st.hint()},2300)},
    down(e,x,y){const f=F();if(!ready){return y>f.y0&&!e.target.closest('.t,.toy')&&(snowPuff(x,y,{n:4,r:7,size:1.8}),true)}
      const [bx,by]=mid(),d=Math.hypot(bx-x,by-y),near=d<Math.max(rad(),8*U())+4*U();if(!near&&(e.target.closest('.t,.toy')||y<f.y0-10*U()))return false;
      id=e.pointerId;fin=[x,y];off=[bx-x,by-y];mv=0;scr=near?1:0;SFX.pick();if(near)press(ball._q);else chase();return true},
    move(e,x,y){if(id!==e.pointerId||!fin)return;mv+=Math.hypot(x-fin[0],y-fin[1]);const a=fin;fin=[x,y];if(Math.hypot(off[0],off[1])>rad()+6*U()){chase();roll(x+off[0],y+off[1])}
      else{const n=Math.max(1,Math.ceil(Math.hypot(x-a[0],y-a[1])/(8*U())));for(let i=1;i<=n&&ready;i++)roll(a[0]+(x-a[0])*i/n+off[0],a[1]+(y-a[1])*i/n+off[1])}},
    up(e){if(id!==e.pointerId)return;id=null;if(!ready){fin=null;return}
      if(scr&&mv<3*U()){const s=pos[0]>.5?-1:1,[x,y]=mid(),q=15*U()*s;fin=[x+q,y];off=[-q,0];chase()}else if(!raf)fin=null},
    dragging(){return id!=null},
    gesture(){if(!ready||id!=null||fin)return null;const f=F(),[x,y]=mid(),r=rad(),yy=Math.min(y,f.y1-r),s=pos[0]>.5?[f.x0+r*.2,f.x1]:[f.x1,f.x0+r*.2],pts=[[x,y]];let left=(1-v)*NEED[k]*U(),cx=x;for(let i=0;i<4&&(left>0||!i);i++){const tx=s[i%2];pts.push([tx,yy-(i%2)*2*U()]);left-=Math.abs(tx-cx);cx=tx}return{t:'drag',pts}},
    hint(){const q=st.gesture();if(q)demoGesture({t:'drag',pts:q.pts.slice(0,3)})},
    relayout(){id=null;fin=null;canvas();if(fly)land();else if(ball&&k<3){size();draw()}},
    end(){cancelAnimationFrame(raf);ready=false;id=null;fin=null;ball=ball||mk('div','',L);L.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'}).onfinish=()=>L.remove()}};
  return st}

/* step 3 (dev): dress the snowman */
function dressStage(el){yard(el,WATCH);const m=snowman(el);m.classList.add('has1','has2','has3');const L=mk('div','layer',el);
  const home=(x,y,w)=>{const h=mk('div','home',m._k);h.style.cssText=`left:${x/1.2}%;top:${y/1.7}%;width:${w/1.2}%`;h._k=h;return h};
  const C=[['nose',LEAFY,'#ff8c1a','Морковка',68,48,30,16,20],['scarf',SCARF,'#35c6de','Шарф',60,68,48,18,23],['hat',HAT,'#ff4d6d','Шапка',60,14,50,17,22],['mitt',MITTS,'#9b5de5','Варежки',60,84,50,19,24]];
  const PL=[[9,84],[24,84],[39,84],[54,84]],PP=[[14,86],[38,90],[62,86],[86,90]],spots=[0,1,2,3].sort(()=>Math.random()-.5);
  const items=C.map(([n,svg,color,word,x,y,w,wl,wp],i)=>{const p=piece(L,'wear actor',svg,[...PL[spots[i]],wl],[...PP[spots[i]],wp]);p.animate([{opacity:0,transform:'translate(-50%,-160%) scale(.5)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],{duration:600,delay:spots[i]*140,easing:'cubic-bezier(.34,1.4,.6,1)',fill:'backwards'});return{p,n,color,word,home:{p:home(x,y,w),f:[.5,.5],gw:'100%',color}}});
  return dragStage({items,homes:items.map(i=>i.home),choices:1,R:19,delay:900,
    onPick(it){crunch();say(it.word,{soft:true})},
    onRight(it,h,x,y,i){later(()=>{it.p.classList.add('gone');m.classList.add('w-'+it.n);jelly(m._s);burst(x,y,{colors:[it.color,'#fff','#ffd34d'],shapes:['star','dot'],n:16,r:18,g:.3});bell(i*2+1);SFX.boing(1.1+i*.1)},240);
      if(i===3)later(()=>{m.classList.add('on');hop(m._k,0,'-10%');SFX.giggle(.8);say('Привет!');burst(x,y,{colors:HEARTS,shapes:['heart'],n:12,r:26,g:-.4});later(()=>wink(m),750)},650)}})}

/* step 1 (simple): big snowflakes fall, each one rings */
function flakeStage(el){const L=mk('div','layer',el),n=6,items=[],COL=[['#4d96ff','#3f7fe0'],['#9b5de5','#7b52d6'],['#ff5d8f','#d9508c'],['#21b6cf','#2399c4'],['#ff9f1c','#5f7be0'],['#3ec46d','#3f8fd0']];let got=0,next=0,want=0;
  L.style.zIndex=3;
  function fall(d){const W=innerWidth,H=innerHeight,s=(portrait?21:17)*U(),ln=d._ln,x=W*(ln+.5)/3-s/2,y0=Math.max(66,H*.09),y1=H*(portrait?.86:.8),sw=Math.max(0,Math.min(W/6-s*.62,7*U()));d.style.width=s+'px';if(d._a){d._a.onfinish=null;d._a.cancel()}const kf=[];
    for(let k=0;k<=16;k++){const t=k/16;kf.push({transform:`translate(${(x+Math.sin(t*9+d._i)*sw).toFixed(1)}px,${(y0+(y1-y0)*t).toFixed(1)}px) scale(${k?1:.1})`,opacity:t>.94?(1-t)/.06:k?1:0})}
    d._a=d.animate(kf,{duration:11000,fill:'both'});d._a.onfinish=()=>{if(!d._got&&ST===st){const p=box(d);snowPuff(p[0],p[1],{n:6,r:8});fall(d)}}}
  /* n flakes in all; more() asks for one more */
  const more=ms=>{if(want<n){want++;later(spawn,ms)}};
  function spawn(){if(ST!==st)return;const i=next++,d=mk('div','flk actor',L,`<div class="sq"><div class="k">${FLAKE(...COL[i])}</div></div>`);lively(d);d._i=i;d._ln=[1,0,2,1,2,0][i];d._sq=d.firstChild;d._k=d._sq.firstChild;items.push(d);fall(d)}
  const vis=d=>{const [x,y]=box(d);return!d._got&&y>innerHeight*.2&&y<innerHeight*.76?[x,y]:null};
  const st={kind:'catch',miss:0,selfHint:true,
    begin(){more(0);more(1300);more(2600);later(()=>{if(ST===st&&!got)st.hint()},3600)},
    down(e){const d=e.target.closest('.flk');if(!d||!items.includes(d))return false;if(d._got)return true;d._got=true;d.style.pointerEvents='none';const [x,y]=box(d),s=d.offsetWidth;d._a.onfinish=null;d._a.cancel();const T=(a,b,q)=>`translate(${(a-s/2).toFixed(1)}px,${(b-s/2).toFixed(1)}px) scale(${q})`;d.style.transform=T(x,y,1);buzz(20);gHop();
      bell(got+1);bell(got+3,.12);ring(x,y,'#fff',22);burst(x,y,{colors:['#fff',COL[d._i][0],'#cfe8ff'],shapes:['star','dot'],n:18,r:20});numPop(x,y-6*U(),got+1);
      const f=el.W[['bun','fir','peng','hut','bush','bun'][got]],[fx0,fy0]=box(f._k,.5,.3);
      d.animate([{transform:T(x,y,1)},{transform:T(x,y,1.35),offset:.25},{transform:T(fx0,fy0,.25)}],{duration:1000,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{d.style.opacity=0;jelly(f._s);burst(fx0,fy0,{colors:ICE,shapes:['star'],n:8,r:14})};
      got++;if(got===n)stageDone();else more(500);return true},
    gesture(){for(const d of items){const q=vis(d);if(q)return{t:'tap',x:q[0],y:q[1]}}return null},
    hint(){const d=items.find(vis);if(!d)return;const [x,y]=vis(d);d._a.playbackRate=.12;later(()=>{if(d._a)d._a.playbackRate=1},3000);demoTap(x,y);gPoint(x,y)},
    relayout(){items.forEach(d=>{if(!d._got){const t=d._a.currentTime;fall(d);d._a.currentTime=t}})},
    end(){L.style.pointerEvents='none';L.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'}).onfinish=()=>L.remove()}};
  return st}

/* step 2 (simple): light the balls on the New Year tree, one, two, three... */
const TPOS=[[50,97,60],[50,92,88]],ONE=['Раз!','Два!','Три!','Четыре!','Пять!','Шесть!'];
function bigTree(el,L,PP){if(el.tree)return el.tree;const t=piece(el,'big bt deco actor',TREE,L,PP);el.tree=t;t._s.style.pointerEvents='none';el.orbs=ORBS.map(([x,y],i)=>{const c=NEON[(i*5+1)%6],o=piece(t._k,'orb',ORB(c,i),[x/1.2,y/1.6,0]);o.style.setProperty('--w','24%');o.style.pointerEvents='auto';o._c=c;return o});
  SFX.whoosh();t._k.animate([{transform:'scale(0)'},{transform:'scale(1.07,.94)',offset:.55},{transform:'scale(.97,1.04)',offset:.78},{transform:'scale(1)'}],{duration:900,easing:'ease-out'});return t}
function treeStage(el){const t=bigTree(el,...TPOS),list=[];
  /* friends step aside so nobody stands behind the tree */
  yard(el,{hut:[[12,64,32],[24,46,40]],fir:[[92,62,26],[84,46,32]],bush:[[80,64,20],[12,60,24]],peng:[[89,92,23],[86,99,27]],bun:[[11,92,24],[14,99,27]]},true);
  el.orbs.forEach((o,i)=>{T(o,[.5,.54],(x,y,n)=>{ring(x,y,o._c,24);burst(x,y,{colors:[o._c,'#fff','#ffe9a8'],shapes:['star','dot'],n:14,r:18});bell(n);numPop(x,y-10*U(),n+1);say(ONE[n]);
      if(n===5)later(()=>{t.classList.add('full');jelly(t._s);SFX.fanfare();const [a,b]=box(t._k,.5,.09);ring(a,b,'#ffe27a',34);burst(a,b,{colors:GOLD,shapes:['star'],n:22,r:28})},450)},
    (x,y)=>{wiggle(o._k);bell(i+2);burst(x,y,{colors:[o._c,'#fff'],shapes:['star'],n:7,r:12})},list)});
  const s=tapStage(list);s.lock=true;later(()=>{s.lock=false},850);const g=s.gesture;s.gesture=()=>s.lock?null:g();return s}

/* ---------- the act ---------- */
ACTS.winter={id:'winter',name:'Зима',cheer:'Красота!',tint:'#6257c8',bg:'linear-gradient(#4c3fae,#6a63d6 20%,#5fa9e0 42%,#a5e3ee 60%)',
 icon:`<svg viewBox="0 0 100 100"><path d="M20 78 Q50 98 80 78 L84 92 Q50 108 16 92Z" fill="#35c6de"/><circle cx="50" cy="56" r="34" fill="#fff"/><path d="M18 64 A34 34 0 0 0 82 64 A36 24 0 0 1 18 64Z" fill="#c9dcf8"/><circle cx="37" cy="52" r="5.5" fill="#2b2140"/><circle cx="63" cy="52" r="5.5" fill="#2b2140"/><path d="M46 56 Q50 53 78 66 Q60 72 47 67 Q42 61 46 56Z" fill="#ff8c1a"/><path d="M36 74 Q46 82 58 78" stroke="#2b2140" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M22 36 Q22 8 50 8 Q78 8 78 36Z" fill="#ff4d6d"/><rect x="14" y="31" width="72" height="13" rx="6.5" fill="#ffe3ea"/><circle cx="50" cy="8" r="9" fill="#ffd34d"/></svg>`,
 music:{bpm:92,wave:'sine',
  lead:[79,0,83,86,0,83,79,0, 76,79,83,0,88,0,86,83, 84,0,83,81,79,0,76,79, 81,0,78,74,81,0,0,0],
  bass:[55,0,0,0,62,0,0,0, 52,0,0,0,59,0,0,0, 48,0,0,0,55,0,0,0, 50,0,0,0,57,0,54,0]},
 tell:{dev:['Стряхни снег!','Потри окошки!','Скатай снежный ком!','Наряди снеговика!'],simple:['Стряхни снег!','Лови снежинки!','Зажги ёлочку!']},
 build(el){el.W={};el.man=el.tree=null;
  for(let i=0;i<16;i++){const s=mk('div','tw',el),z=R(.4,.9);s.style.cssText=`left:${R(2,98)}%;top:${R(2,30)}%;width:${z}vmin;height:${z}vmin;animation-delay:${-R(0,3)}s`}
  /* a curtain of light: thin rays, each fades out at both ends */
  const A=(g,f)=>`<svg viewBox="0 0 1000 300" preserveAspectRatio="none">${Array.from({length:56},(_,i)=>{const t=i/56,h=120+46*Math.sin(t*23+f)+26*Math.sin(t*57+f),y=190+44*Math.sin(t*7+f)+16*Math.sin(t*15);return `<rect x="${(t*1000).toFixed(1)}" y="${(y-h).toFixed(1)}" width="18.4" height="${h.toFixed(1)}" fill="url(#${g})" opacity="${(.62+.3*Math.sin(t*41+f*2)).toFixed(2)}"/>`}).join('')}</svg>`;
  mk('div','aur',el,A('win-a',0));mk('div','aur b',el,A('win-c',2.2)).style.top='-5%';
  mk('div','',el,`<svg class="bg" viewBox="0 0 1000 300" preserveAspectRatio="none" style="height:53%">${DEFS}<path d="M0 70 Q150 10 330 52 T700 40 T1000 60 V300 H0Z" fill="#bcd9f5"/><path d="M0 92 Q240 40 520 84 T1000 74 V300 H0Z" fill="url(#win-g)"/><path d="M0 176 Q300 128 620 170 T1000 158 V300 H0Z" fill="#f4f9ff"/></svg>`);
  [[2,57,15,4,53.5,15],[26,55,13,50,52,17],[54,56,16,62,52.5,13],[87,57,20,95,54,19],[78,56,13,96,53,12]].forEach(([a,b,w,c,d,v])=>piece(el,'far bt deco',FARFIR,[a,b,w],[c,d,v]));
  const W=el.W;W.hut=piece(el,'bt',HUT,...YARD.hut);W.fir=piece(el,'bt',FIR,...YARD.fir);W.bush=piece(el,'bt actor',ROWAN,...YARD.bush);W.pond=piece(el,'deco',POND,...YARD.pond);W.peng=piece(el,'bt drift actor',DRIFT(PENG,26),...YARD.peng);W.bun=piece(el,'bt drift actor',DRIFT(BUNNY,24),...YARD.bun);
  const shake=(t,x,y,n)=>{wiggle(t.k,700);slide();snowPuff(x,y,{n:22,r:22});later(()=>{const [a,b]=box(t.k,.5,.9);snowPuff(a,b,{n:10,r:14,g:.2})},600);bell(n,.3)};
  T(W.hut,[.5,.42],(x,y,n,t)=>{shake(t,x,y,n);say('Домик',{soft:true});later(()=>{[.28,.73].forEach(q=>{const [a,b]=box(t.k,q,.7);ring(a,b,'#ffd34d',14)})},450)},(x,y,t)=>{hopS(t.p._s,0,'-6%');tone(180,{d:.12,v:.2,type:'triangle'});tone(180,{t:.16,d:.12,v:.2,type:'triangle'});for(let k=0;k<4;k++){const [a,b]=box(t.k,.73,.02),q=R(3,5)*U();part(a+R(-2,2)*U(),b,q,'dot','#eef3ff',[{transform:'scale(.4)',opacity:.9},{transform:`translate(${R(0,8)*U()}px,${-R(10,18)*U()}px) scale(1.8)`,opacity:0}],1500,k*130)}});
  T(W.fir,[.5,.5],(x,y,n,t)=>{shake(t,x,y,n);say('Ёлочка',{soft:true});for(let k=0;k<5;k++)bell(k+3,.45+k*.09)},(x,y,t)=>{wiggle(t.k);burst(x,y,{colors:NEON,shapes:['star','dot'],n:12,r:20});for(let k=0;k<4;k++)bell(Math.floor(R(1,9)),k*.1)});
  const flap=t=>{t.p.classList.add('fly');later(()=>t.p.classList.remove('fly'),1100)};
  T(W.bush,[.5,.42],(x,y,n,t)=>{shake(t,x,y,n);flap(t);later(twit,350);say('Снегирь',{soft:true})},(x,y,t)=>{flap(t);twit();const f=t.k.querySelector('.finch');f.animate([{transform:'translate(0,0)'},{transform:'translate(-26px,-26px)'},{transform:'translate(0,-40px)'},{transform:'translate(24px,-20px)'},{transform:'translate(0,0)'}],{duration:1100,easing:'ease-in-out'});burst(x,y,{colors:['#ff3b4e','#ff6a55'],shapes:['dot'],n:6,r:12,g:1})});
  const pop=(w,snd)=>[(x,y,n,t)=>{slide();snowPuff(x,y,{n:26,r:24});hopS(t.p._s,120,'-8%');later(snd,300);bell(n,.2);say(w,{soft:true})},(x,y,t)=>{hopS(t.p._s);snd();burst(x,y-8*U(),{colors:HEARTS,shapes:['heart'],n:6,r:14,g:-.4})}];
  T(W.peng,[.5,.6],...pop('Пингвин',quack));T(W.bun,[.5,.6],...pop('Зайка',()=>SFX.giggle(1.2)));
  for(let i=0;i<20;i++){const f=mk('div','fl',el),z=R(.7,1.7),d=R(9,17);f.style.cssText=`left:${R(0,100)}%;width:${z}vmin;height:${z}vmin;opacity:${R(.65,1).toFixed(2)};animation-duration:${d.toFixed(1)}s;animation-delay:${(-R(0,d)).toFixed(1)}s`}},
 ambient(x,y){snowPuff(x,y,{n:8,r:11,size:2});ring(x,y,'#fff',10,500);bell(Math.floor(R(0,9)))},
 g:[[29,17],[50,16]],
 simple:[flakeStage,treeStage],
 dev:[wallStage,rollStage,dressStage],
 finale(el){const simple=!!el.tree,m=snowman(el);
  if(simple){spot(m,[79,97,35],[25,98,40]);spot(el.tree,[50,97,60],[63,85,66]);yard(el,{peng:[[93,96,19],[85,98,26]],bun:[[12,94,22],[57,99,25]],bush:[[27,97,18],[12,60,24]]},true)}else{bigTree(el,[44,92,50],[28,72,56]);yard(el,{peng:[[67,97,18],[82,95,30]],bun:[[22,95,22],[30,96,32]],bush:[[8,95,22],[56,99,24]]},true)}
  dressed(m);if(simple)m._k.animate([{transform:'translateY(30%) scale(0)'},{transform:'scale(1.08,.94)',offset:.6},{transform:'scale(1)'}],{duration:800,easing:'ease-out'});
  el.orbs.forEach((o,i)=>later(()=>{o.classList.add('on');bell(i)},300+i*130));later(()=>el.tree.classList.add('full'),1100);
  later(()=>{m.classList.add('dance');wink(m)},800);['peng','bun','bush','hut','fir'].forEach((n,i)=>{const p=el.W[n];isDone(p._t);for(let k=0;k<4;k++)later(()=>hop(p._k,0,'-16%'),500+i*110+k*760)});
  for(let k=0;k<6;k++)later(()=>snowwork(R(.12,.88)*innerWidth,R(.14,.36)*innerHeight),500+k*560);later(twit,900);later(quack,1500)}
};
})();
