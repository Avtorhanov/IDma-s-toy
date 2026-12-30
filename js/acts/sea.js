'use strict';
(()=>{
/* ---------- colours: every fish has a shell of its own colour ---------- */
const FC=[
  {c:'#ff7a1a',d:'#cf5200',l:'#ffc48f',c2:'#ffffff',fish:'Оранжевая рыбка',shell:'Оранжевая ракушка'},
  {c:'#2f6bf5',d:'#1a3fae',l:'#a9c8ff',c2:'#ffd84a',fish:'Синяя рыбка',shell:'Синяя ракушка'},
  {c:'#ffd021',d:'#d99300',l:'#fff0a3',c2:'#ff9d2e',fish:'Жёлтая рыбка',shell:'Жёлтая ракушка'},
  {c:'#ff5aa8',d:'#c42a78',l:'#ffc2de',c2:'#c07bff',fish:'Розовая рыбка',shell:'Розовая ракушка'}];
const INK='#2b2140';
const f1=v=>v.toFixed(1);

/* ---------- drawings ---------- */
const svg=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}">${s}</svg>`;
const EYE=(x,y,r,m=2.2)=>`<g class="bl"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><g class="eye" data-m="${m}"><circle cx="${x+r*.12}" cy="${y}" r="${f1(r*.56)}" fill="${INK}"/><circle cx="${f1(x+r*.34)}" cy="${f1(y-r*.24)}" r="${f1(r*.2)}" fill="#fff"/></g></g>`;
const CHEEK=(x,y,r=4)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r*.7)}" fill="#ff4d7d" opacity=".5"/>`;
const SMILE=(x,y,w=9)=>`<path d="M${x} ${y} q${f1(w*.5)} ${f1(w*.55)} ${w} 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;

/* four fish, four silhouettes: striped clown, tall angel, prickly ball, long veil. All look to the right */
const FISHES=[
  (o={})=>`<g class="tail" style="transform-origin:26px 40px"><path d="M28 40 C18 24 8 16 3 20 C-1 26 6 34 6 40 C6 46 -1 54 3 60 C8 64 18 56 28 40Z" fill="#ff7a1a"/><path d="M8 24 Q12 32 11 40 Q12 48 8 56" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    <path d="M40 20 Q50 2 70 14Z M44 62 Q52 76 66 66Z" fill="#e65f00"/>
    <path d="M20 40 C30 14 70 6 94 32 Q100 40 94 48 C70 74 30 66 20 40Z" fill="#ff7a1a"/><path d="M22 45 C36 66 74 70 96 45 C78 58 44 58 22 45Z" fill="#cf5200" opacity=".35"/>
    <path d="M36 21.5 Q30 40 36 58.5 L46 62 Q38 40 46 17.5Z M64 14.5 Q58 40 64 65.5 L73 63 Q68 40 73 17Z" fill="#fff"/>
    <g class="fin" style="transform-origin:58px 44px"><path d="M60 42 Q44 44 46 56 Q58 58 62 46Z" fill="#ffb066" stroke="#e65f00" stroke-width="2"/></g>
    ${EYE(82,33,7.5)}${CHEEK(80,45)}${SMILE(85,44,8)}${o.mum?`<path d="M75.5 27 l-5 -4 M79 24.6 l-3 -5.4 M83.5 24.4 l0 -5.6" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><g transform="translate(60 11) rotate(-14)"><path d="M0 0 C-6 -12 -20 -12 -18 0 C-20 11 -6 11 0 0Z M0 0 C6 -12 20 -12 18 0 C20 11 6 11 0 0Z" fill="#ff4d8d"/><path d="M-6 0 h-6 M6 0 h6" stroke="#c92a68" stroke-width="2.4" stroke-linecap="round"/><circle r="5" fill="#ff8ab5"/></g>`:''}`,
  ()=>`<g class="tail" style="transform-origin:32px 40px"><path d="M34 40 L10 22 Q18 40 10 58Z" fill="#ffd84a" stroke="#ffd84a" stroke-width="5" stroke-linejoin="round"/></g>
    <path d="M72 16 C56 6 42 -8 26 -14 C30 0 34 12 42 24Z M72 64 C56 74 42 88 26 94 C30 80 34 68 42 56Z" fill="#ffd84a" stroke="#ffd84a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M30 40 C36 14 72 2 92 28 Q100 38 98 41 Q96 46 92 52 C72 78 36 66 30 40Z" fill="#2f6bf5"/><path d="M31 45 C44 68 78 68 95 47 C78 57 48 57 31 45Z" fill="#12308f" opacity=".35"/>
    <path d="M46 19 Q39 40 46 61 M60 12.5 Q53 40 60 67.5" stroke="#9cc3ff" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <g class="fin" style="transform-origin:66px 46px"><path d="M66 43 Q50 46 54 57 Q66 58 69 47Z" fill="#ffd84a"/></g>${EYE(81,34,7.5)}${CHEEK(79,46)}${SMILE(85,45,8)}`,
  ()=>{let d='';for(let i=0;i<=32;i++){const a=i/32*Math.PI*2,r=i%2?33:38;d+=(i?'L':'M')+f1(56+r*Math.cos(a))+' '+f1(40+r*Math.sin(a))}
    return `<g class="tail" style="transform-origin:24px 40px"><path d="M26 40 Q12 24 4 30 Q8 40 4 50 Q12 56 26 40Z" fill="#ff9d2e"/></g><path d="${d}Z" fill="#f0a500" stroke="#f0a500" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="56" cy="40" r="32" fill="#ffd021"/><path d="M25 46 A32 32 0 0 0 87 46 Q56 64 25 46Z" fill="#fff6cf"/><circle cx="40" cy="22" r="3.4" fill="#ffb01f"/><circle cx="50" cy="16" r="2.6" fill="#ffb01f"/><circle cx="34" cy="32" r="2.6" fill="#ffb01f"/><circle cx="48" cy="28" r="3" fill="#ffb01f"/>
    <g class="fin" style="transform-origin:46px 44px"><path d="M48 40 Q32 40 33 52 Q46 55 50 45Z" fill="#ff9d2e"/></g>${EYE(64,32,8.5)}${EYE(82,32,7)}${CHEEK(62,45,5)}<ellipse cx="77" cy="46" rx="5" ry="3.8" fill="#ff7a5c"/><path d="M73 46 h8" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`},
  ()=>`<g class="tail" style="transform-origin:42px 40px"><path d="M44 40 C30 18 12 8 -2 12 C4 20 0 26 -6 32 C2 36 2 44 -6 50 C0 54 4 62 -2 70 C14 72 30 62 44 40Z" fill="#c07bff"/><path d="M36 40 C24 28 14 22 6 20 M34 40 H2 M36 40 C24 52 14 60 6 62" stroke="#e6cfff" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    <path d="M46 28 C46 10 66 0 80 6 C76 12 80 18 84 26Z M52 54 C46 66 54 76 64 78 C64 70 72 62 76 54Z" fill="#c07bff"/>
    <path d="M36 40 C46 22 78 18 100 36 Q104 40 100 45 C78 62 46 58 36 40Z" fill="#ff5aa8"/><path d="M38 44 C52 58 82 58 101 44 C84 50 56 51 38 44Z" fill="#b31f69" opacity=".3"/>
    <path d="M52 32 q5 4 0 8 M61 30 q5 5 0 10 M52 42 q5 3 1 7 M62 42 q5 3 1 8" stroke="#ffb3d8" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g class="fin" style="transform-origin:70px 46px"><path d="M72 44 Q56 50 62 62 Q74 58 75 47Z" fill="#e0b8ff"/></g>${EYE(87,34.5,7)}${CHEEK(84,45)}${SMILE(90,43.5,7)}`];
const FI=(i,o)=>svg(104,80,FISHES[i](o));
const BABY=svg(84,70,`<g class="tail" style="transform-origin:22px 36px"><path d="M24 36 C16 24 8 18 4 22 C1 27 6 32 6 36 C6 40 1 45 4 50 C8 54 16 48 24 36Z" fill="#ff7a1a"/></g><path d="M34 14 Q42 0 56 9Z" fill="#e65f00"/><path d="M16 36 C20 8 58 0 76 26 Q82 36 76 46 C58 70 20 64 16 36Z" fill="#ff8f33"/><path d="M18 43 C32 64 62 66 79 42 C62 54 36 54 18 43Z" fill="#cf5200" opacity=".3"/><path d="M29 15.5 Q24 36 29 56.5 L37 61 Q31 36 37 10.5Z" fill="#fff"/><g class="fin" style="transform-origin:46px 42px"><path d="M48 40 Q34 42 36 52 Q47 53 50 43Z" fill="#ffc48f" stroke="#e65f00" stroke-width="1.6"/></g>${EYE(62,30,10.5,3)}${CHEEK(56,45,4.6)}${SMILE(64,44,8)}`);

/* a scallop: closed and asleep, or open with a pearl inside */
function fan(cx,cy,rx,ry,n,b){const a0=Math.PI*1.06,a1=Math.PI*1.94,P=(a,k=1)=>`${f1(cx+rx*k*Math.cos(a))} ${f1(cy+ry*k*Math.sin(a))}`;let d=`M${cx-b} ${cy} L${P(a0)}`;for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,z=a0+(a1-a0)*(i+1)/n;d+=` Q${P((a+z)/2,1.17)} ${P(z)}`}return d+` L${cx+b} ${cy}Z`}
function ribs(cx,cy,rx,ry,n){const a0=Math.PI*1.06,a1=Math.PI*1.94;let d='';for(let i=1;i<n;i++){const a=a0+(a1-a0)*i/n;d+=`M${f1(cx+rx*.3*Math.cos(a))} ${f1(cy+ry*.3*Math.sin(a))} L${f1(cx+rx*.96*Math.cos(a))} ${f1(cy+ry*.96*Math.sin(a))}`}return d}
const SHELL=({c,d,l})=>svg(120,110,`<ellipse cx="60" cy="101" rx="52" ry="7" fill="#7a4a10" opacity=".25"/>
  <g class="lo"><path d="${fan(60,78,50,62,7,14)}" fill="${c}"/><path d="${fan(60,78,42,53,7,12)}" fill="${l}"/><path d="${ribs(60,78,42,53,7)}" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".55"/></g>
  <circle class="glow" cx="60" cy="68" r="27" fill="#fff"/><g class="pearl"><circle cx="60" cy="68" r="17" fill="url(#pg)"/><ellipse cx="53" cy="60" rx="4.5" ry="3" fill="#fff"/>${face(60,69,13,'#6b4a8f',false)}</g>
  <path d="M8 74 Q12 100 60 102 Q108 100 112 74 Q60 92 8 74Z" fill="${c}"/><path d="M60 88 V100 M38 87 L42 98 M82 87 L78 98 M22 83 L28 93 M98 83 L92 93" stroke="${d}" stroke-width="3.4" stroke-linecap="round" opacity=".6"/><path d="M8 74 Q60 92 112 74" stroke="${l}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g class="lc"><path d="M8 78 C2 62 8 48 16 42 Q20 28 34 28 Q44 16 60 20 Q76 16 86 28 Q100 28 104 42 C112 48 118 62 112 78 Q60 96 8 78Z" fill="${c}"/><path d="M60 26 V84 M38 32 Q34 56 40 82 M82 32 Q86 56 80 82 M20 46 Q14 62 20 79 M100 46 Q106 62 100 79" stroke="${d}" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".5"/><ellipse cx="32" cy="40" rx="10" ry="5" fill="#fff" opacity=".5" transform="rotate(-32 32 40)"/><path d="M41 60 q6 6 12 0 M67 60 q6 6 12 0 M56 70 q4 4 8 0" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/><ellipse cx="36" cy="68" rx="5" ry="3.4" fill="#fff" opacity=".45"/><ellipse cx="84" cy="68" rx="5" ry="3.4" fill="#fff" opacity=".45"/></g>`);

/* sea friends, each with its own trick */
const OCTO=()=>{const arm=(x,d,i)=>`<g class="arm" style="transform-origin:${x}px 84px;animation-delay:${-i*.37}s"><path d="${d}" stroke="currentColor" stroke-width="13" fill="none" stroke-linecap="round"/></g>`;
  return svg(140,140,`<g>${arm(46,'M46 82 C34 100 22 104 12 96 C6 90 10 82 16 84',0)}${arm(94,'M94 82 C106 100 118 104 128 96 C134 90 130 82 124 84',1)}${arm(54,'M54 86 C48 110 38 122 24 122',2)}${arm(86,'M86 86 C92 110 102 122 116 122',3)}${arm(64,'M64 88 C62 112 60 124 50 132',4)}${arm(76,'M76 88 C78 112 80 124 90 132',5)}</g>
  <path d="M70 8 C104 8 116 34 112 58 C110 76 100 84 98 92 Q70 106 42 92 C40 84 30 76 28 58 C24 34 36 8 70 8Z" fill="currentColor"/><path d="M42 92 Q70 106 98 92 Q102 82 108 74 Q70 96 32 74 Q38 82 42 92Z" fill="#000" opacity=".12"/>
  <ellipse cx="50" cy="26" rx="13" ry="7" fill="#fff" opacity=".4" transform="rotate(-28 50 26)"/><circle cx="92" cy="24" r="5" fill="#fff" opacity=".25"/><circle cx="101" cy="36" r="3.4" fill="#fff" opacity=".25"/><circle cx="84" cy="14" r="3" fill="#fff" opacity=".25"/>
  ${EYE(55,56,11,3.4)}${EYE(85,56,11,3.4)}<ellipse cx="42" cy="72" rx="6" ry="4" fill="#ff5d8f" opacity=".6"/><ellipse cx="98" cy="72" rx="6" ry="4" fill="#ff5d8f" opacity=".6"/><path d="M60 73 q10 11 20 0" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`)};
const CRAB=(()=>{const leg=(x,y,s,i)=>`<path class="leg" style="transform-origin:${x}px ${y}px;animation-delay:${-i*.13}s" d="M${x} ${y} q${s*14} -4 ${s*20} 14" stroke="#d93a2b" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const claw=(m,k)=>`<g ${m}><g class="claw ${k}"><path d="M34 62 Q16 60 18 42" stroke="#d93a2b" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M18 46 C2 42 0 22 10 12 C12 22 16 26 20 26 C22 20 26 14 32 12 C38 26 32 42 18 46Z" fill="#ff5a48"/></g></g>`;
  return svg(140,110,`<ellipse cx="70" cy="103" rx="46" ry="5" fill="#7a4a10" opacity=".22"/>${leg(38,82,-1,0)}${leg(42,88,-1,1)}${leg(50,92,-.8,2)}${leg(102,82,1,3)}${leg(98,88,1,4)}${leg(90,92,.8,5)}
  ${claw('','cl')}${claw('transform="matrix(-1 0 0 1 140 0)"','cr')}
  <path d="M55 52 V34 M85 52 V34" stroke="#d93a2b" stroke-width="6" stroke-linecap="round"/><path d="M28 74 C26 50 48 44 70 44 C92 44 114 50 112 74 C110 94 90 100 70 100 C50 100 30 94 28 74Z" fill="#ff5a48"/><path d="M29 80 C40 98 100 98 111 80 C108 95 90 100 70 100 C50 100 32 95 29 80Z" fill="#b82417" opacity=".4"/><ellipse cx="48" cy="56" rx="11" ry="5" fill="#fff" opacity=".35" transform="rotate(-16 48 56)"/><circle cx="90" cy="58" r="3" fill="#ffb3a8"/><circle cx="98" cy="66" r="2.4" fill="#ffb3a8"/>
  ${EYE(55,30,10,3)}${EYE(85,30,10,3)}${CHEEK(48,78,6)}${CHEEK(92,78,6)}<path d="M59 74 q11 12 22 0" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`)})();
const STARF=(()=>{let s='';for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*.4;[24,34].forEach((r,k)=>{s+=`<circle cx="${f1(60+r*1.05*Math.cos(a))}" cy="${f1(64+r*1.05*Math.sin(a))}" r="${k?2.6:3.4}" fill="#ffe0a8"/>`})}
  return svg(120,120,`<path d="${starPath(60,64,46,24)}" fill="#f0661a" stroke="#f0661a" stroke-width="20" stroke-linejoin="round"/><path d="${starPath(60,62,45,23)}" fill="#ff9340" stroke="#ff9340" stroke-width="16" stroke-linejoin="round"/>${s}${EYE(50,59,7.5,2.4)}${EYE(70,59,7.5,2.4)}${CHEEK(43,70,4.5)}${CHEEK(77,70,4.5)}<path d="M53 71 q7 8 14 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`)})();
const HORSE=svg(110,160,`<g class="fin2" style="transform-origin:34px 84px"><path d="M36 70 C14 62 6 78 12 88 C8 98 22 106 38 98Z" fill="#ff9d2e"/><path d="M34 78 L18 76 M34 85 L15 87 M35 92 L22 97" stroke="#ffd59a" stroke-width="3" stroke-linecap="round"/></g>
  <path d="M46 112 C48 130 34 134 30 144 C28 154 42 158 50 150 C55 144 50 137 45 141" stroke="#ffd021" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M34 34 C28 54 26 70 30 88 C32 104 38 114 46 122 C60 118 74 100 72 82 C70 68 60 62 60 50Z" fill="#ffd021" stroke="#ffd021" stroke-width="6" stroke-linejoin="round"/><path d="M58 62 C74 74 72 100 50 118 C52 100 48 78 58 62Z" fill="#fff3b8"/><path d="M57 76 H68 M55 87 H68 M53 98 H63" stroke="#f0b93a" stroke-width="3" stroke-linecap="round"/>
  <path d="M26 20 L20 8 L34 12 L38 0 L48 10 L58 2 L58 18Z" fill="#ff9d2e" stroke="#ff9d2e" stroke-width="5" stroke-linejoin="round"/><path d="M28 44 l-9 3 l7 7 M27 60 l-8 3 l7 6" stroke="#ff9d2e" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="46" cy="32" r="22" fill="#ffd021"/><path d="M58 32 H90" stroke="#ffd021" stroke-width="16" stroke-linecap="round"/><ellipse cx="96" cy="32" rx="6" ry="10" fill="#ffb01f"/><ellipse cx="97" cy="32" rx="2.6" ry="5" fill="#8a4b00" opacity=".6"/>${EYE(52,27,10,3)}${CHEEK(50,43,6)}<path d="M62 42 q6 5 12 1" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
const JELLY=(()=>{const t=(x,i,c)=>`<g class="arm" style="transform-origin:${x}px 62px;animation-delay:${-i*.45}s"><path d="M${x} 60 q-9 13 0 26 q9 13 0 26 q-6 9 0 ${16+i%3*5}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  return svg(120,150,`<circle class="aura" cx="60" cy="46" r="56" fill="#fff"/>${t(28,0,'#ff9ad5')}${t(44,1,'#d7a6ff')}${t(60,2,'#ffc2e6')}${t(76,3,'#d7a6ff')}${t(92,4,'#ff9ad5')}<path d="M10 60 C8 24 32 6 60 6 C88 6 112 24 110 60 Q101 72 93 62 Q85 74 76 63 Q68 75 60 63 Q52 75 44 63 Q35 74 27 62 Q19 72 10 60Z" fill="#ff8ccf"/><path d="M20 54 C20 28 38 14 60 14 C46 20 32 32 30 56Z" fill="#fff" opacity=".35"/><circle cx="80" cy="22" r="4.5" fill="#fff" opacity=".5"/><circle cx="92" cy="33" r="3" fill="#fff" opacity=".5"/>${face(60,42,23,INK,false)}`)})();
const TURTLE=svg(140,100,`<g class="flip2" style="transform-origin:42px 68px"><path d="M46 62 C30 66 18 80 22 92 C38 94 52 82 58 70Z" fill="#5cc46a"/></g><g class="flip1" style="transform-origin:88px 66px"><path d="M80 62 C84 78 76 94 66 98 C88 102 104 84 102 64Z" fill="#7ad97f"/></g><path d="M22 60 L8 66 L22 72Z" fill="#5cc46a" stroke="#5cc46a" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="114" cy="50" r="21" fill="#7ad97f"/><path d="M18 64 C18 30 44 14 66 14 C90 14 108 32 108 64 Q62 80 18 64Z" fill="#2f9e5b"/><path d="M52 24 L74 22 L84 40 L68 54 L48 46Z M24 54 L38 42 L46 60 L30 64Z M90 44 L100 48 L102 60 L84 64 L76 58Z" fill="#8fe08a"/><path d="M16 64 Q62 82 110 64" stroke="#ffe08a" stroke-width="8" fill="none" stroke-linecap="round"/>${EYE(118,43,8.5,2.6)}${CHEEK(112,57,5)}<path d="M120 57 q5 4 10 -1" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
const WHALE=svg(220,130,`<g class="spout"><path d="M132 26 q-12 -22 -28 -14 M132 26 q0 -20 0 -30 M132 26 q12 -22 28 -14" stroke="#e3faff" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <g class="tail" style="transform-origin:40px 78px"><path d="M44 84 C22 74 14 60 14 50 C2 48 -4 36 0 26 C12 26 20 32 24 42 C30 32 40 26 52 28 C54 40 46 50 34 52 C34 60 42 68 56 72Z" fill="#3164cc"/></g>
  <path d="M34 72 C34 40 74 24 126 26 C180 28 210 54 210 82 C210 110 170 124 114 124 C68 124 34 106 34 72Z" fill="#4384ee"/><path d="M62 104 C100 120 172 116 208 90 C202 112 166 124 114 124 C92 124 74 118 62 104Z" fill="#cfe8ff"/><path d="M96 113 v8 M112 115 v8 M128 115.5 v7 M144 114.5 v7 M160 112 v6" stroke="#9cc6f5" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="104" cy="40" rx="26" ry="6" fill="#fff" opacity=".25" transform="rotate(-8 104 40)"/><g class="fin" style="transform-origin:112px 96px"><path d="M104 92 C96 110 100 124 114 130 C128 122 132 106 128 94Z" fill="#3164cc"/></g>
  ${EYE(170,68,9.5,3)}<ellipse cx="160" cy="86" rx="9" ry="6" fill="#ff7aa8" opacity=".6"/><path d="M178 88 q12 8 24 -5" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`);

/* the reef */
const CORAL=(c,l)=>svg(110,130,`<path d="M54 126 V74 M54 104 Q26 98 24 62 M25 78 Q8 74 8 52 M54 90 Q84 86 86 46 M85 64 Q102 60 101 38 M54 76 Q50 48 58 22 M56 48 Q40 42 40 26" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 118 V80 M22 84 V64 M84 60 V48 M54 40 L56 26 M6 60 V54 M99 50 V40" stroke="${l}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`);
const TUBES=(c,d,l)=>svg(110,110,[[26,46,13],[82,56,12],[54,22,16]].map(([x,y,r])=>`<path d="M${x-r} ${y} L${x-r*.8} 112 H${x+r*.8} L${x+r} ${y}Z" fill="${c}"/><path d="M${x+r*.35} ${y} L${x+r*.3} 112 H${x+r*.8} L${x+r} ${y}Z" fill="${d}" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r*.45)}" fill="${l}"/><ellipse cx="${x}" cy="${y+.6}" rx="${f1(r*.62)}" ry="${f1(r*.24)}" fill="${d}"/>`).join(''));
const BRAIN=(c,d)=>svg(120,70,`<path d="M4 72 C2 28 30 6 60 6 C90 6 118 28 116 72Z" fill="${c}"/><path d="M18 56 q8 -14 18 -4 t18 -2 t18 4 t18 -4 t14 6 M26 36 q10 -12 18 -2 t18 -4 t18 4 t14 4 M46 18 q8 -6 14 0 t16 0" stroke="${d}" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".6"/>`);
const FANC=(c,l)=>svg(130,120,`<path d="M65 116 C20 104 0 70 10 44 C14 32 24 34 28 24 C34 8 50 14 60 6 C72 -2 84 10 94 16 C104 20 104 32 114 38 C132 60 112 102 65 116Z" fill="${c}" opacity=".45"/><path d="M65 120 V60 M65 100 C44 92 24 76 20 54 M50 90 C42 72 40 52 46 34 M65 96 C90 88 108 72 110 52 M80 88 C92 70 92 50 84 30 M65 70 Q58 40 64 18 M34 78 Q24 72 14 72 M96 78 Q106 74 116 76 M45 60 Q34 50 32 40 M88 60 Q98 48 98 38" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M65 60 V36 M46 48 V40 M84 40 L82 32 M21 60 L20 55 M109 58 L110 52" stroke="${l}" stroke-width="4" fill="none" stroke-linecap="round"/>`);
const ANEM=(c,l)=>{let s='';for(let i=0;i<9;i++){const x=20+i*10,k=(i-4)*5;s+=`<g class="arm" style="transform-origin:${x}px 70px;animation-delay:${-i*.31}s"><path d="M${60+(x-60)*.7} 74 Q${x} 50 ${x+k} ${26+Math.abs(i-4)*5}" stroke="${i%2?c:l}" stroke-width="9" fill="none" stroke-linecap="round"/></g>`}return svg(120,84,s+`<path d="M28 68 H92 L98 86 H22Z" fill="${c}"/>`)};
const WEED=c=>`<svg viewBox="0 0 60 150"><path d="M30 150 C12 120 48 100 30 74 C14 50 44 30 30 6" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M27 124 q-20 -2 -22 -18 q18 0 23 12 M34 96 q20 -2 22 -18 q-18 0 -23 12 M26 62 q-18 -2 -20 -16 q16 0 21 10 M34 38 q16 -2 18 -16 q-14 0 -19 10" fill="${c}"/></svg>`;
const SHIP=`<svg viewBox="0 0 320 240"><g transform="rotate(-9 160 180)"><path d="M112 156 V26 M196 156 V52" stroke="#0c4a93" stroke-width="9" stroke-linecap="round"/><path d="M118 34 C158 46 162 84 156 112 L144 100 L132 118 L118 104Z M202 60 C232 70 236 96 232 124 L218 112 L202 126Z" fill="#13599f"/><path d="M112 26 l-30 9 l30 11Z" fill="#13599f"/><path d="M92 154 L42 142 M92 60 H136 M180 78 H216" stroke="#0c4a93" stroke-width="6" stroke-linecap="round"/><path d="M28 148 H66 V162 H252 L290 138 C290 180 270 226 236 240 H84 C48 226 30 190 28 148Z" fill="#0c4a93"/><path d="M44 186 H276" stroke="#13599f" stroke-width="5"/><g fill="#1c6fb8"><circle cx="92" cy="202" r="10"/><circle cx="134" cy="204" r="10"/><circle cx="218" cy="202" r="10"/></g><path d="M162 196 l10 -8 l10 10 l-4 16 l-14 0Z" fill="#083a78"/></g></svg>`;
const SCHOOL=c=>{let s='';[[14,30],[44,12],[48,46],[78,28],[104,8],[108,50],[138,30]].forEach(([x,y])=>{s+=`<path d="M${x} ${y} l-9 -6 q3 6 0 12Z M${x-2} ${y} q10 -9 20 0 q-10 9 -20 0Z"/>`});return `<svg viewBox="0 0 164 60" fill="${c}">${s}</svg>`};

/* home of the clown family: a pink castle, babies look out of its windows */
const CASTLE=(()=>{const tower=(x,y,w,c,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${194-y}" rx="6" fill="${c}"/><path d="M${x-7} ${y+4} L${x+w/2} ${y-40} L${x+w+7} ${y+4}Z" fill="${r}" stroke="${r}" stroke-width="6" stroke-linejoin="round"/>`;
  const flag=(x,y,c)=>`<path d="M${x} ${y} v-22" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M${x+1} ${y-22} l18 7 l-18 7Z" fill="${c}"/>`;
  const win=(x,y,i)=>`<g class="win"><circle cx="${x}" cy="${y}" r="15" fill="#6a2f86"/><circle class="lit" cx="${x}" cy="${y}" r="15" fill="#fff3b0"/><g class="peek" style="transform-origin:${x}px ${y+10}px"><path d="M${x-13} ${y+7} A15 15 0 0 0 ${x+13} ${y+7} Q${x+13} ${y-9} ${x} ${y-9} Q${x-13} ${y-9} ${x-13} ${y+7}Z" fill="#ff8f33"/>${EYE(x-5,y,4.2,1.2)}${EYE(x+5,y,4.2,1.2)}<path d="M${x-3} ${y+7} q3 3 6 0" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/></g><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#fff" stroke-width="4"/></g>`;
  return svg(220,200,`<ellipse cx="110" cy="193" rx="106" ry="9" fill="#7a4a10" opacity=".2"/>${flag(39,34,'#ffd34d')}${flag(181,34,'#4dd8e6')}${flag(110,16,'#ff4d8d')}
  ${tower(80,56,60,'#ffa3cb','#9b5de5')}${tower(16,74,46,'#ff8fbd','#ff9f1c')}${tower(158,74,46,'#ff8fbd','#3ec4c0')}<path d="M44 118 h14 v10 h14 v-10 h14 v10 h14 v-10 h20 v10 h14 v-10 h14 v10 h14 v-10 h14 V194 H44Z" fill="#ffb8d8"/>
  <path d="M16 170 Q110 186 204 170 V194 H16Z" fill="#e06aa5" opacity=".35"/><path d="M70 196 V166 A40 40 0 0 1 150 166 V196Z" fill="#fff"/><path d="M78 196 V167 A32 32 0 0 1 142 167 V196Z" fill="#5a2a78"/><path class="lit door" d="M78 196 V167 A32 32 0 0 1 142 167 V196Z" fill="#fff0a0"/>
  ${win(39,104,0)}${win(181,104,1)}${win(98,86,2)}${win(125,86,3)}<g fill="#fff" opacity=".7"><circle cx="58" cy="146" r="4"/><circle cx="162" cy="146" r="4"/><circle cx="54" cy="160" r="3"/><circle cx="167" cy="161" r="3"/></g>`)})();
/* ---------- sounds and small reactions ---------- */
const peep=(k=0)=>{const f=880*Math.pow(1.122,k*2);tone(f,{f2:f*1.5,d:.09,v:.09,type:'triangle'});tone(f*1.2,{t:.11,f2:f*1.8,d:.1,v:.08,type:'triangle'})};
const blub=()=>{[0,.09,.18].forEach((t,k)=>tone(150+k*40,{t,f2:320+k*70,d:.11,v:.18}))};
const whaleSong=()=>{tone(170,{f2:330,d:.9,v:.16,a:.2});tone(330,{t:.8,f2:210,d:1.1,v:.14,a:.15});tone(340,{t:.05,f2:660,d:.9,v:.03,a:.2})};
const hearts=(x,y,n=6)=>burst(x,y,{colors:HEARTS,shapes:['heart'],n,r:13,g:-.4,size:3});
const go2=(p,kf,o)=>p.animate(kf,Object.assign({easing:'ease-in-out'},o));

/* a tapped fish answers in its own way */
const FTOY=[
  p=>{spinK(p._k)},
  p=>{const d=-9*U();go2(p._k,[{transform:'translate(0,0)'},{transform:`translate(${-d*.3}px,0) scale(.9,1.08)`,offset:.2},{transform:`translate(${-d}px,${d*.6}px) rotate(-14deg)`,offset:.45},{transform:`translate(${d*.5}px,${d*.3}px) rotate(8deg)`,offset:.75},{transform:'translate(0,0)'}],{duration:1000});SFX.whoosh()},
  p=>{go2(p._k,[{transform:'scale(1)'},{transform:'scale(.86)',offset:.15},{transform:'scale(1.55)',offset:.4},{transform:'scale(1.48) rotate(5deg)',offset:.55},{transform:'scale(1.55) rotate(-5deg)',offset:.7},{transform:'scale(.92)',offset:.88},{transform:'scale(1)'}],{duration:1500});tone(190,{f2:520,d:.45,v:.14,type:'triangle'});later(()=>SFX.puff(),1000)},
  p=>{const [x,y]=box(p._k);go2(p._k,[{transform:'rotateY(0)'},{transform:'rotateY(360deg) scale(1.15)',offset:.5},{transform:'rotateY(720deg)'}],{duration:1300});hearts(x,y);SFX.giggle()}];
function fishToy(p){const [x,y]=box(p._k);FTOY[p._home](p);bubbles(x,y,5);SFX.bubble(.08);say(FC[p._home].fish,{soft:true})}

/* tricks of the sea friends */
const OC=['#a66bff','#ff6fa5','#ff9a2e','#2fc4a0','#ff5a5a'];
const TRICK={
  octo(p){const [x,y]=box(p._k,.5,.7);p._c=((p._c||0)+1)%OC.length;p.style.color=OC[p._c];blub();SFX.puff();
    for(let i=0;i<16;i++){const a=R(.1,Math.PI-.1)*(1),r=R(8,22)*U(),s=R(5,11)*U();part(x+R(-6,6)*U(),y,s,'dot',pick(['#4b2a86','#5f3aa3','#3a2170']),[{transform:'translate(0,0) scale(.2)',opacity:.85},{transform:`translate(${Math.cos(a)*r*.8}px,${Math.sin(a)*r*.7}px) scale(1)`,opacity:.7,offset:.4},{transform:`translate(${Math.cos(a)*r*1.3}px,${Math.sin(a)*r-6*U()}px) scale(1.7)`,opacity:0}],R(1100,1900),i*14)}
    go2(p._k,[{transform:'scale(1)'},{transform:'scale(1.16,.8)',offset:.15},{transform:'translateY(-26%) scale(.86,1.16)',offset:.42},{transform:'translateY(-20%) rotate(7deg)',offset:.62},{transform:'translateY(0) scale(1.08,.9)',offset:.85},{transform:'scale(1)'}],{duration:1500});say('Осьминог',{soft:true})},
  crab(p){p.classList.add('snap');later(()=>p.classList.remove('snap'),1900);
    go2(p._k,[{transform:'translateX(0)'},{transform:'translateX(-20%) rotate(-7deg)',offset:.16},{transform:'translateX(-20%) translateY(-9%)',offset:.26},{transform:'translateX(20%) rotate(7deg)',offset:.5},{transform:'translateX(20%) translateY(-9%)',offset:.6},{transform:'translateX(-9%) rotate(-5deg)',offset:.8},{transform:'translateX(0)'}],{duration:1900});
    [0,.18,.36,.45,.54,.9,1.08,1.26,1.35,1.44].forEach((t,k)=>{hiss({t,d:.05,v:.22,f:k%2?2600:3400,q:3});tone(k%2?660:880,{t,d:.06,v:.05,type:'triangle'})});say('Краб',{soft:true})},
  star(p){const [x,y]=box(p._k);go2(p._k,[{transform:'rotate(0) scale(1)'},{transform:'rotate(0) scale(1.12,.84)',offset:.12},{transform:'translateY(-42%) rotate(360deg) scale(1.1)',offset:.5},{transform:'translateY(0) rotate(720deg) scale(1.12,.86)',offset:.85},{transform:'rotate(720deg) scale(1)'}],{duration:1500});
    burst(x,y-6*U(),{colors:GOLD,shapes:['star'],n:16,r:24});[0,2,4,5,7].forEach((s,k)=>SFX.chime(s,k*.11));say('Морская звезда',{soft:true})},
  horse(p){const [x,y]=box(p._k,.93,.2);go2(p._k,[{transform:'translateY(0)'},{transform:'translateY(-15%) rotate(-9deg)',offset:.18},{transform:'translateY(3%) rotate(7deg)',offset:.38},{transform:'translateY(-15%) rotate(-9deg)',offset:.58},{transform:'translateY(3%) rotate(6deg)',offset:.78},{transform:'translateY(0)'}],{duration:1700});
    [[392,0],[523,.2],[659,.4],[784,.6],[659,.85],[784,1.02]].forEach(([f,t],k)=>{tone(f,{t,d:k>4?.6:.2,v:.13,type:'triangle'});tone(f*2,{t,d:.15,v:.03,type:'square'})});for(let k=0;k<9;k++)later(()=>bubble(x,y,R(2.5,5.5)*U(),1700,innerHeight*R(.2,.4)),k*130);say('Морской конёк',{soft:true})},
  jelly(p){const [x,y]=box(p._k,.5,.35);p.classList.add('lights');later(()=>p.classList.remove('lights'),2200);['#ff9ad5','#ffd23f','#7fe7ff','#c9a4ff'].forEach((c,k)=>ring(x,y,c,24,900,k*180));
    go2(p._k,[{transform:'scale(1)'},{transform:'scale(1.2,.76)',offset:.12},{transform:'translateY(-34%) scale(.84,1.2)',offset:.36},{transform:'translateY(-30%) scale(1.06,.95)',offset:.55},{transform:'translateY(0) scale(1)'}],{duration:2000});[0,1,2,3,4,5,6,7].forEach((s,k)=>tone(N[s],{t:k*.07,d:.7,v:.07}));say('Медуза',{soft:true})}};
const ART={octo:OCTO,crab:()=>CRAB,star:()=>STARF,horse:()=>HORSE,jelly:()=>JELLY};
function friend(el,kind,L,P,cls=''){const p=piece(el,`${kind} toy actor ${cls}`,ART[kind](),L,P);p._toy=()=>TRICK[kind](p);return p}

/* ---------- fish and shells ---------- */
const fpos=(a,b,s)=>`translate(calc(-50% + ${f1(a)}px),calc(-50% + ${f1(b)}px)) scale(${s})`;
function newFish(el,i,x,y){const [L,P]=el.rest[i],f=piece(el,'fishy toy actor',`<div class="dir">${FI(i)}</div>`,[...L,20],[...P,26]);f.style.setProperty('--dl',(-i*.9)+'s');el.fish.push(f);f._home=i;
  const [fx0,fy0]=box(f),dx=x-fx0,dy=y-fy0;
  f.animate([{transform:fpos(dx,dy,.2),opacity:0},{transform:fpos(dx,dy-24,.85),opacity:1,offset:.18},{transform:fpos(dx*.5+4*U(),dy*.5+20,1.05),offset:.58},{transform:fpos(0,0,1)}],{duration:1500,easing:'ease-in-out'});
  f._toy=()=>fishToy(f)}
/* all hidden fish swim out of from(i) (their shells by default) */
function fishOut(el,from,stagger=200){if(!from)el.shells.forEach(s=>s.classList.add('on'));let k=0;
  el.fish.forEach(f=>{if(f.style.display!=='none'&&!f._hid)return;const j=k++;f._hid=0;f.getAnimations().forEach(a=>a.cancel());f.style.display='';f.style.translate='0px 0px';
    const [sx,sy]=from?from(f._home):box(el.shells[f._home]._k,.5,.6),[fx0,fy0]=box(f);
    f.animate([{transform:fpos(sx-fx0,sy-fy0,.2),opacity:0},{transform:fpos((sx-fx0)*.4,(sy-fy0)*.4-20,.9),opacity:1,offset:.5},{transform:fpos(0,0,1),opacity:1}],{duration:1100,delay:j*stagger,easing:'ease-in-out',fill:'backwards'});
    later(()=>{bubbles(sx,sy,6);SFX.bubble()},j*stagger)})}
function fishHide(el,stagger=0){el.fish.forEach((f,i)=>{if(f.style.display==='none')return;f._hid=1;
  later(()=>{const [x,y]=box(f._k);bubbles(x,y,4);SFX.bubble(.06);f.animate([{scale:'1',opacity:1},{scale:'1.12',opacity:1,offset:.3},{scale:'.2',opacity:0}],{duration:420,easing:'ease-in',fill:'forwards'}).onfinish=()=>{if(f._hid)f.style.display='none'}},i*stagger)})}
/* things leave the stage by sinking into the sand */
function sink(list){list.forEach((s,i)=>{s.classList.remove('on');s.animate([{translate:'0 0',opacity:1},{translate:'0 -2vmin',opacity:1,offset:.25},{translate:'0 16vmin',opacity:0}],{duration:650,delay:i*80,easing:'ease-in',fill:'forwards'}).onfinish=()=>{s.style.display='none'}})}
const comeUp=(p,delay=0)=>p.animate([{translate:'0 14vmin',scale:'.2',opacity:0},{translate:'0 -3vmin',scale:'1.1',opacity:1,offset:.6},{translate:'0 0',scale:'1',opacity:1}],{duration:750,delay,easing:'ease-out',fill:'backwards'});

function homeStage(el,choices){const homes=el.shells.map((s,i)=>({p:s,ix:i,color:FC[i].c,f:[.5,.6],gw:'92%'}));
  const items=el.fish.map(f=>({p:f,ix:f._home,color:FC[f._home].c,home:homes[f._home]}));
  if(choices>1)items.sort(()=>Math.random()-.5);
  return dragStage({items,homes,choices,R:17,delay:choices>1?1600:700,
    begin(){fishOut(el)},
    onPick(it){const [x,y]=box(it.p._k);bubbles(x,y,4);SFX.bubble(.06);say(FC[it.ix].fish,{soft:true})},
    onRight(it,h,x,y,i){const f=it.p;say(FC[h.ix].shell,{soft:true});later(()=>{f.animate([{opacity:1,scale:'1'},{opacity:0,scale:'.3'}],{duration:350,fill:'forwards'}).onfinish=()=>{f.style.display='none'}},200);
      later(()=>{h.p.classList.remove('on');jelly(h.p._s);bubbles(x,y,10);SFX.bubble();SFX.chime(i+3);hearts(x,y-6*U(),8)},450)},
    /* someone else's shell plays peekaboo and tells its colour */
    onWrong(it,h){const s=h.p;if(s._pk)return;s._pk=1;s.classList.toggle('on');wiggle(s._k,500);SFX.giggle();later(()=>{s.classList.toggle('on');s._pk=0},650);say(FC[h.ix].shell,{soft:true})}})}

/* ---------- bubbles with somebody inside ---------- */
const inner=i=>i>3?TURTLE:FI(i);
const nest=(s,x,y,w)=>s.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
const bubbleArt=i=>svg(100,100,`<circle cx="50" cy="50" r="46" fill="rgba(255,255,255,.2)"/>${nest(inner(i),18,18,64)}<circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="3.4"/><path d="M18 62 A35 35 0 0 0 60 84" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/><ellipse cx="29" cy="25" rx="11" ry="6" fill="#fff" opacity=".85" transform="rotate(-40 29 25)"/><circle cx="43" cy="15" r="3" fill="#fff" opacity=".8"/>`);
function freed(d,x,y,n){const i=d._i%5,s=d._s*(i>3?.95:.85),h=s*(i>3?100/140:80/104),W=innerWidth,u=U(),f=mk('div','pt',fx,`<div class="dir">${inner(i)}</div>`);
  /* the popped bubble only turns invisible: the finger may still be on it */
  d.style.opacity=0;d.style.pointerEvents='none';
  bubbles(x,y,9);SFX.pop();SFX.bubble();ring(x,y,'#fff',22);SFX.chime(n+2,.1);say(i>3?'Черепашка':FC[i].fish,{soft:true});
  f.style.cssText=`left:0;top:0;width:${s}px;height:${h}px`;const T=(a,b,r,k=1)=>`translate(${f1(x-s/2+a*u)}px,${f1(y-h/2+b*u)}px) rotate(${r}deg) scale(${k})`;
  f.animate([{transform:T(0,0,0,.8)},{transform:T(2,-6,-10,1.2),offset:.1},{transform:T(12,-9,20,1.1),offset:.2},{transform:T(17,1,120),offset:.3},{transform:T(8,7,215),offset:.4},{transform:T(2,-2,325),offset:.5},{transform:T(12,-7,362),offset:.6},{transform:`translate(${W+s}px,${f1(y-h/2-R(2,14)*u)}px) rotate(352deg) scale(1)`}],{duration:3000,easing:'linear'}).onfinish=()=>f.remove();
  later(()=>hearts(x+6*u,y-4*u,5),500)}
function bubbleStage(el){const st=catchStage({n:5,svg:bubbleArt,size:[23,29],speed:19,area:[.08,.17,.92,.64],onCatch:freed}),b0=st.begin;st.begin=()=>{fishHide(el,130);b0();
  /* a floating .cat keeps its size in _s, which idleLife() takes for its squash layer: keep idle life away from them */
  every(()=>el.querySelectorAll('.cat.actor').forEach(d=>d.classList.remove('actor')),250)};return st}

/* ---------- friends with tricks ---------- */
function trickStage(el){const list=[],t=(kind,L,P)=>{const p=friend(el,kind,L,P);T(p,[.5,.5],()=>TRICK[kind](p),()=>TRICK[kind](p),list);return p};
  el.pals=[t('jelly',[48,37,18],[50,58,24]),t('octo',[15,58,30],[27,36,39]),t('horse',[82,58,20],[78,35,26]),t('crab',[34,83,25],[27,80,34]),t('star',[62,82,22],[75,80,30])];
  const st=tapStage(list),d0=st.down;st.lock=true;st.down=(e,x,y)=>st.lock||d0(e,x,y);st.begin=()=>{later(()=>{st.lock=false;lastAct=Date.now()},1500);fishHide(el);sink([...el.shells,el.walker,el.sstar]);el.pals.forEach((p,i)=>comeUp(p,300+i*170));SFX.bubble()};return st}

/* ---------- mother fish gathers her babies ----------
   She swims to the finger wherever it is, so any touch is right. Babies hang on her trail like a train. */
const NUM=['Раз!','Два!','Три!','Четыре!'];
function trainStage(el){
  const home=piece(el,'castle toy actor',CASTLE+'<div class="halo"></div>',[83,70,39],[59,81,52]);home._toy=()=>{jelly(home._s);SFX.chime(Math.floor(R(2,8)));const [x,y]=door();bubbles(x,y,5)};
  const WAIT=[[[41,33],[22,29]],[[24,74],[24,57]],[[60,64],[77,51]],[[70,30],[77,27]]],START=[[20,42],[48,40]];
  const babies=WAIT.map((w,i)=>{const p=piece(el,'baby swim wait actor',`<div class="dir">${BABY}</div>`,[0,0,15],[0,0,20]);p.style.setProperty('--dl',(-i*.4)+'s');return{p,i,x:0,y:0,f:1,a:0,got:false}});
  const mp=piece(el,'mum swim actor',`<div class="dir">${FI(0,{mum:1})}</div>`,[0,0,25],[0,0,34]);
  const m={p:mp,x:-20*U(),y:innerHeight*.5,f:1,a:0},line=[],downs=new Set();
  let W=innerWidth,H=innerHeight,tgt=[0,0],trail=[],id=null,raf=0,t0=0,ready=false,bubT=0,knock=0,alive=false;
  const at=v=>[v[portrait?1:0][0]*W/100,v[portrait?1:0][1]*H/100],door=()=>box(home._k,.5,.8),dist=(a,b,x,y)=>Math.hypot(a-x,b-y);
  const lay=()=>babies.forEach(b=>{if(!b.got)[b.x,b.y]=at(WAIT[b.i])});
  const aim=(x,y)=>{tgt=[Math.max(11*U(),Math.min(W-11*U(),x)),Math.max(Math.min(66+8*U(),H*.3),Math.min(H-9*U(),y))]};
  const put=(o,face,tilt,dt)=>{const k=1-Math.exp(-dt*9);o.f+=(face-o.f)*k;o.a+=(tilt-o.a)*k;const d=o.d||(o.d=o.p.querySelector('.dir'));o.p.style.translate=`${f1(o.x)}px ${f1(o.y)}px`;d.style.transform=`scaleX(${o.f.toFixed(3)}) rotate(${f1(o.a)}deg)`;d.classList.toggle('flip',o.f<0)};
  const st={kind:'train',miss:0,lock:true,
    begin(){alive=true;fishHide(el);sink([...el.shells,el.walker,el.sstar]);comeUp(home,350);lay();aim(...at(START));trail=[[m.x,m.y],[m.x-60*U(),m.y]];
      babies.forEach((b,i)=>{put(b,1,0,0);b.p.animate([{scale:'0'},{scale:'1.2',offset:.7},{scale:'1'}],{duration:500,delay:700+i*200,easing:'ease-out',fill:'backwards'});later(()=>{bubbles(b.x,b.y,4);peep(i)},700+i*200)});
      SFX.whoosh();raf=requestAnimationFrame(t=>{t0=t;tick(t)});later(()=>{st.lock=false;lastAct=Date.now()},1300);
      /* lost babies call for mother one by one */
      let c=0;every(()=>{if(ST!==st||st.lock)return;const L=babies.filter(b=>!b.got);if(!L.length)return;const b=L[c++%L.length];hopS(b.p._s);if(id==null){peep(b.i);ring(b.x,b.y,'#fff',16,800)}},2300)},
    down(e,x,y){if(st.lock)return false;downs.add(e.pointerId);id=e.pointerId;aim(x,y);buzz(10);SFX.bubble(.05);ring(x,y,'rgba(255,255,255,.8)',9,500);press(mp._s);
      const toy=e.target.closest('.toy'),b=babies.find(b=>b.p.contains(e.target));if(toy&&toy._toy){press(toy._s);toy._toy(x,y)}if(b){wiggle(b.p._k,500);peep(b.i)}return true},
    move(e,x,y){if(st.lock||!downs.has(e.pointerId))return;if(id==null)id=e.pointerId;if(id!==e.pointerId)return;lastAct=Date.now();aim(x,y)},
    up(e){downs.delete(e.pointerId);if(id===e.pointerId)id=null},
    dragging(){return id!=null},
    gesture(){if(st.lock||id!=null)return null;let g;if(babies.every(b=>b.got)){if(!ready)return null;g=door()}else{const b=babies.filter(b=>!b.got).sort((a,b)=>dist(a.x,a.y,m.x,m.y)-dist(b.x,b.y,m.x,m.y))[0];g=[b.x,b.y]}
      const cx=v=>Math.max(4,Math.min(W-4,v)),cy=v=>Math.max(4,Math.min(H-4,v)),mx=(m.x+g[0])/2,my=(m.y+g[1])/2-5*U();return{t:'drag',pts:[[cx(m.x),cy(m.y)],[cx(mx),cy(my)],[cx(g[0]),cy(g[1])]]}},
    relayout(){const kx=innerWidth/W,ky=innerHeight/H;W=innerWidth;H=innerHeight;[m,...babies].forEach(o=>{o.x*=kx;o.y*=ky});trail=trail.map(([x,y])=>[x*kx,y*ky]);aim(tgt[0]*kx,tgt[1]*ky);lay()},
    end(){alive=false;cancelAnimationFrame(raf)}};
  function tick(now){if(!alive)return;const dt=Math.min(.05,Math.max(0,(now-t0)/1000)),u=U();t0=now;
    const dx=tgt[0]-m.x,dy=tgt[1]-m.y,d=Math.hypot(dx,dy),v=Math.min(d*5,125*u),k=d>.5?Math.min(1,v*dt/d):0;m.x+=dx*k;m.y+=dy*k;
    if(Math.abs(dx)>2*u)m.fw=Math.sign(dx);put(m,m.fw||1,v>6*u?Math.max(-24,Math.min(24,Math.atan2(dy,Math.abs(dx)+6*u)*57)):0,dt);
    if(v>45*u&&now-bubT>170){bubT=now;bubble(m.x-(m.fw||1)*11*u,m.y,R(1.5,3)*u,R(900,1500),R(8,18)*u)}
    if(dist(trail[0][0],trail[0][1],m.x,m.y)>u)trail.unshift([m.x,m.y]);if(trail.length>160)trail.length=160;
    /* followers sit at even distances along the trail */
    const bw=portrait?20:15,mw=portrait?34:25;let need=(mw*.5+bw*.42)*u,run=0,p0=[m.x,m.y],j=0,pr=m;
    line.forEach((b,n)=>{let q=null;while(j<trail.length){const s=dist(p0[0],p0[1],trail[j][0],trail[j][1]);if(run+s>=need){const z=(need-run)/s;q=[p0[0]+(trail[j][0]-p0[0])*z,p0[1]+(trail[j][1]-p0[1])*z];break}run+=s;p0=trail[j++]}
      if(!q)q=p0;const e=1-Math.exp(-dt*6),wy=Math.sin(now/230-n*1.1)*1.3*u;const oy=b.y;b.x+=(q[0]-b.x)*e;b.y+=(q[1]+wy-b.y)*e;
      const ax=pr.x-b.x;if(Math.abs(ax)>3*u)b.fw=Math.sign(ax);put(b,b.fw||1,Math.max(-22,Math.min(22,(b.y-oy)/Math.max(dt,.008)/u*.5)),dt);pr=b;need+=bw*.86*u});
    babies.forEach(b=>{if(!b.got)put(b,Math.sign(m.x-b.x)||1,0,dt)});
    if(!st.lock){for(const b of babies)if(!b.got&&dist(b.x,b.y,m.x,m.y)<18*u)take(b);
      const [hx,hy]=door();if(dist(hx,hy,m.x,m.y)<19*u){if(ready){goIn();return}if(!knock){knock=1;jelly(home._s);SFX.boing(.8)}}else knock=0}
    raf=requestAnimationFrame(tick)}
  function take(b){b.got=true;line.push(b);const n=line.length;b.p.classList.remove('wait');spinK(b.p._k);hopS(mp._s);buzz(22);hearts(b.x,b.y,7);numPop(b.x,Math.max(b.y-10*U(),90),n);SFX.chime(n*2-2);peep(n);say(NUM[n-1]);gHop();lastAct=Date.now();
    line.forEach((o,i)=>{if(o!==b)hopS(o.p._s,120+i*90)});
    if(n===babies.length)later(()=>{ready=true;home.classList.add('ready');jelly(home._s);SFX.sparkle();SFX.tada();say('Теперь домой!');lastAct=Date.now()-3500;const [x,y]=door();gPoint(x,y);ring(x,y,'#fff3b0',30,900)},900)}
  /* one by one through the door; each lights a window */
  function goIn(){st.lock=true;id=null;alive=false;const [x,y]=door(),wins=[...home.querySelectorAll('.win')];
    [...line,m].forEach((o,i)=>{const p=o.p,far=Math.min(520,240+dist(o.x,o.y,x,y)*1.2);p.animate([{translate:`${f1(o.x)}px ${f1(o.y)}px`,scale:'1',opacity:1},{translate:`${f1(x)}px ${f1(y-2*U())}px`,scale:'.5',opacity:1,offset:.8},{translate:`${f1(x)}px ${f1(y)}px`,scale:'.2',opacity:0}],{duration:far,delay:i*330,easing:'ease-in',fill:'forwards'}).onfinish=()=>{p.style.display='none'};
      later(()=>{jelly(home._s);SFX.chime(i+2);if(wins[i])wins[i].classList.add('in-home')},i*330+far)});
    later(()=>{const [a,b]=box(home._k,.5,.3);hearts(a,b,14);gCheer();stageDone()},line.length*330+800)}
  el.castle=home;return st}

/* ---------- finale: the whale comes with everybody ---------- */
function parade(el){const W=innerWidth,H=innerHeight,s=(portrait?74:58)*U(),h=s*130/220,q=mk('div','parade',el);q.style.cssText=`width:${s}px;height:${h}px;top:${portrait?47:45}%`;
  const add=(art,l,t,w,dl)=>{const d=mk('div','bobber',q,art);d.style.cssText=`left:${l}%;top:${t}%;width:${w}%;height:auto;animation-delay:${-dl}s`;return d};
  add(TURTLE,-52,-14,44,.4);add(BABY,-24,52,20,.9);add(FI(3),-50,66,22,1.6);add(JELLY,106,-6,17,.2);add(STARF,26,-15,20,0);const wh=add(WHALE,0,0,100,0);
  const spout=()=>{const [x,y]=box(wh,.6,.1);burst(x,y-8*U(),{colors:[...HEARTS,'#fff','#d6f6ff'],shapes:['heart','dot','star'],n:22,r:26,g:.5,size:3});for(let k=0;k<8;k++)bubble(x+R(-3,3)*U(),y,R(2,5)*U(),1500,H*R(.2,.4));whaleSong()};
  wh.classList.add('toy');wh._toy=spout;q.animate([{transform:`translateX(${f1(-s*1.3)}px)`},{transform:`translateX(${f1(W/2-s*.56)}px)`,offset:.3},{transform:`translateX(${f1(W/2-s*.36)}px)`,offset:.68},{transform:`translateX(${f1(W+s*.6)}px)`}],{duration:7200,easing:'ease-in-out',fill:'both'}).onfinish=()=>q.remove();
  later(whaleSong,300);later(spout,2300);later(spout,3500);later(()=>say('Кит!',{soft:true}),2400)}

ACTS.sea={id:'sea',name:'Море',cheer:'Класс!',tint:'#1e88d6',bg:'linear-gradient(#6fdcf7,#2a9be0 38%,#0f5fb0 78%,#0b4f9c)',
 icon:FISH('#ff8c1a','#ffffff',0),
 /* a barcarolle in C: the bass rocks like a wave, the melody asks and answers */
 music:{bpm:78,wave:'sine',
  lead:[64,0,67,0,72,0,71,67, 69,0,0,72,76,0,74,72, 77,0,76,0,72,0,69,0, 74,0,71,0,67,0,0,0],
  bass:[48,0,55,0,60,0,55,0, 45,0,52,0,57,0,52,0, 41,0,48,0,53,0,48,0, 43,0,50,0,55,0,50,0]},
 tell:{dev:['Открой ракушки!','Отведи рыбок домой!','Какая ракушка подходит?','Мама-рыбка ищет малышей!'],simple:['Открой ракушки!','Лопни пузыри!','Поиграй с морскими друзьями!']},
 build(el){
  [6,34,66].forEach((x,i)=>{const r=mk('div','ray',el);r.style.left=x+'%';r.style.animationDelay=(-i*1.7)+'s'});
  mk('div','',el,`<svg class="surf" viewBox="0 0 1000 60" preserveAspectRatio="none"><path d="M0 0 H1000 V26 Q960 44 910 28 T810 30 T700 26 T600 32 T490 26 T390 32 T280 26 T180 32 T80 28 Q30 40 0 28Z" fill="#fff" opacity=".22"/></svg>`);
  [[38,'rgba(16,86,170,.5)',30,46,0],[52,'rgba(16,86,170,.38)',24,38,1],[22,'rgba(255,255,255,.28)',20,58,0]].forEach(([y,c,w,d,b],i)=>{const s=mk('div','school'+(b?' back':''),el,SCHOOL(c));s.style.cssText=`top:${y}%;width:${w}vmin;animation-duration:${d}s;animation-delay:${-d*(.2+i*.27)}s`});
  piece(el,'deco ship',SHIP,[33,50,58],[36,52,74]);
  mk('div','',el,`<svg class="bg hills" viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 60 Q60 10 130 44 Q190 6 250 60 Q330 96 420 78 Q520 40 600 74 Q690 100 760 46 Q830 0 900 40 Q950 20 1000 50 V200 H0Z" fill="#1667b3" opacity=".7"/><path d="M0 104 Q90 60 190 96 T420 104 T640 92 T840 88 T1000 84 V200 H0Z" fill="#1b7fb8" opacity=".75"/></svg>`);
  const weed=(L,P,c,i)=>{const p=piece(el,'deco weed',WEED(c),L,P);p.style.setProperty('--dl',(-i*.9)+'s')};
  weed([25,64,11],[22,64,15],'#1f9a78',0);weed([72,62,12],[82,62.5,17],'#1f9a78',1);
  /* corals ring like bells */
  const coral=(art,L,P,n)=>{const p=piece(el,'coral toy',art,L,P);p._toy=(x,y)=>{wiggle(p._k,700);SFX.chime(n);bubbles(x,y,3)}};
  coral(FANC('#8f5be8','#c9a4ff'),[51,68,21],[50,67,25],4);
  coral(CORAL('#ff6fa5','#ffc2dc'),[4,65,22],[7,64.5,27],0);coral(TUBES('#ffb84d','#b85c00','#ffe0a0'),[96,69,19],[95,67,22],5);
  coral(BRAIN('#4fd1a5','#1f8f6c'),[11,71.5,13],[27,66.6,18],2);coral(ANEM('#ff8a5c','#ffd9bd'),[77,70,15],[74,66.4,18],3);
  weed([1,88,11],[-1,84,15],'#2fb36b',2);weed([99,88,11],[101,84,15],'#2fb36b',3);
  mk('div','',el,`<svg class="bg sand" viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 34 C120 18 220 20 320 32 S520 42 640 30 S880 18 1000 30 V200 H0Z" fill="#f9dc9a"/><path d="M0 96 C160 78 300 80 460 94 S800 96 1000 80 V200 H0Z" fill="#f1c878"/><path d="M0 158 C200 138 380 140 560 152 S860 150 1000 140 V200 H0Z" fill="#e8b861"/><path d="M90 66 q40 -10 80 0 M330 72 q36 -9 72 0 M640 62 q40 -10 80 0 M200 128 q40 -9 80 0 M560 122 q36 -9 72 0 M820 116 q40 -9 80 0" stroke="#dba94f" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/></svg>`);
  el.walker=friend(el,'crab',[20,74,12],[42,69,15],'walker');el.sstar=friend(el,'star',[50.5,92,10],[50,80,13]);
  el.rest=[[[16,32],[28,20]],[[40,45],[71,29]],[[62,30],[29,39]],[[85,44],[71,49]]];el.fish=[];el.shells=[];
  every(()=>{if(Math.random()<.7)bubble(R(.05,.95)*innerWidth,innerHeight*.8,R(1.5,3.5)*U(),R(2600,4200),innerHeight*R(.4,.7))},900);
  [[[16,82],[26,72.5]],[[38.5,86],[74,71]],[[62.5,82],[27,90]],[[85,86],[75,89.5]]].forEach(([L,P],i)=>{const p=piece(el,'shell actor',SHELL(FC[i]),[...L,23],[...P,28]);el.shells.push(p);
   T(p,[.5,.6],(x,y,n,t)=>{t.k.animate([{transform:'scale(1)'},{transform:'scale(1.14,.86)',offset:.25},{transform:'scale(.94,1.1)',offset:.55},{transform:'scale(1)'}],{duration:650});burst(x,y,{colors:['#fff',FC[i].l,FC[i].c,'#ffd23f'],n:18,r:20});bubbles(x,y,9);SFX.bubble();SFX.chime(n*2,.15);say(FC[i].fish,{soft:true});
     later(()=>newFish(el,i,x,y),320)},
    (x,y,t)=>{burst(x,y,{colors:['#fff',FC[i].l,'#ffd23f'],shapes:['star'],n:10,r:14});bubbles(x,y,5);jelly(t.p._s);SFX.chime(Math.floor(R(3,10)));const f=el.fish.find(f=>f._home===i);if(f&&f.style.display!=='none')hopS(f._s,150,'-22%')})});
 },
 /* an empty spot: bubbles, and now and then a tiny fish darts away */
 ambient(x,y){bubbles(x,y,5);SFX.bubble(.06);if(Math.random()<.45){const s=7*U(),k=x>innerWidth/2?-1:1,f=mk('div','pt',fx,`<div class="dir" style="transform:scaleX(${k})">${FI(Math.floor(R(0,4)))}</div>`);f.style.cssText=`left:${x-s/2}px;top:${y-s/3}px;width:${s}px;height:${s*.77}px`;
   f.animate([{transform:'scale(.2)'},{transform:`translate(${-k*2*U()}px,0) scale(1.1)`,offset:.2},{transform:`translate(${k*(innerWidth*.7)}px,${-R(3,16)*U()}px)`}],{duration:1500,easing:'ease-in'}).onfinish=()=>f.remove()}},
 g:[[30,13],[50,14.5]],
 simple:[bubbleStage,trickStage],
 dev:[el=>homeStage(el,1),el=>homeStage(el,2),trainStage],
 finale(el){const W=innerWidth,H=innerHeight;if(el.castle){fishOut(el,()=>box(el.castle._k,.5,.8),160);jelly(el.castle._s);[900,2300,3700].forEach(d=>later(()=>{jelly(el.castle._s);const [x,y]=box(el.castle._k,.5,.2);hearts(x,y,7)},d))}
  else{const F=[[[29,27],[26,19]],[[68,27],[75,18]],[[93,32],[86,61]],[[35,55],[15,60]]];el.fish.forEach(f=>{const [L,P]=F[f._home];spot(f,[...L,18],[...P,22])});fishOut(el,i=>[W*(i%2?1.1:-.1),H*(.3+i*.1)],160)}
  (el.pals||[]).forEach((p,i)=>later(()=>TRICK[['jelly','octo','horse','crab','star'][i]](p),500+i*750));
  parade(el);el.fish.forEach((f,i)=>later(()=>FTOY[i%4===2?2:0](f),1500+i*260));for(let k=0;k<26;k++)bubble(R(0,1)*W,H,R(2,6)*U(),R(1800,3200),H*R(.6,1))}
};
})();
