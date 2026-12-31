'use strict';
// Soft toy parts from the Blender atlas. Keep eyes, gestures and articulated parts live.
const toyImage=(name,x=0,y=0,w=100,h=w)=>`<image href="assets/toys/${name}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
const toySVG=name=>`<svg viewBox="0 0 100 100">${toyImage(name)}</svg>`;
const toySun=(sleepy=false)=>`<svg viewBox="0 0 100 100"><g class="rays">${toyImage('sun',-4,-4,108)}</g>${face(50,52,26,'#7a3b00',sleepy)}</svg>`;

/* ---------- drawings ---------- */
const AN={
  bunny:{fur:'#f6f2f8',ear:'tall',in:'#ffb3c7',nose:'#ff7aa8',muz:'#ffffff'},
  bear:{fur:'#b0703f',ear:'round',in:'#e3b48a',nose:'#3b2547',muz:'#e7c39c'},
  fox:{fur:'#f2862e',ear:'pointy',in:'#ffe1c4',nose:'#3b2547',muz:'#fff4ea'},
  hedgehog:{fur:'#ecd0a8',ear:'spikes',in:'#7a5638',nose:'#3b2547',muz:'#f8e4c6'},
  frog:{fur:'#6fcf5a',ear:'frog',in:'#fff'},
  chick:{fur:'#ffd93b',ear:'tuft',in:'#ffb703',nose:'beak'},
  pig:{fur:'#ffb6c8',ear:'pointy',in:'#ff8fab',nose:'snout'},
  cat:{fur:'#a3abc0',ear:'pointy',in:'#ffc2d4',nose:'#ff7aa8',muz:'#eef0f6',whisk:1},
  panda:{fur:'#ffffff',ear:'round',in:'#2b2b3a',nose:'#2b2b3a',muz:'#f4f4f8',patch:1},
  mouse:{fur:'#b9b3c9',ear:'big',in:'#ffc2d4',nose:'#ff7aa8',muz:'#ebe7f2',whisk:1}
};
function animal(kind){const a=AN[kind],F=a.fur,I=a.in;let s='',ear='';
  const mir=str=>`<g transform="matrix(-1 0 0 1 100 0)">${str}</g>`;
  if(a.ear==='tall')ear=`<ellipse cx="39" cy="20" rx="8.5" ry="21" fill="${F}" transform="rotate(-12 39 20)"/><ellipse cx="39" cy="22" rx="4" ry="15" fill="${I}" transform="rotate(-12 39 22)"/>`;
  if(a.ear==='round')ear=`<circle cx="27" cy="36" r="11" fill="${a.patch?'#2b2b3a':F}"/>`+(a.patch?'':`<circle cx="27" cy="36" r="6" fill="${I}"/>`);
  if(a.ear==='pointy')ear=`<path d="M25 46 L27 14 L48 33Z" fill="${F}" stroke="${F}" stroke-width="5" stroke-linejoin="round"/><path d="M30 39 L30.5 23 L42 33Z" fill="${I}"/>`;
  if(a.ear==='big')ear=`<circle cx="24" cy="35" r="16" fill="${F}"/><circle cx="24" cy="35" r="10" fill="${I}"/>`;
  if(ear){
    const liveEar='<g class="listen">'+ear+'</g>';
    s+=liveEar+mir(liveEar);
  }
  if(a.ear==='spikes'){let d='';for(let i=0;i<=16;i++){const g=Math.PI*(.85+i*1.3/16),r=i%2?45:29;d+=(i?'L':'M')+(50+r*Math.cos(g)).toFixed(1)+' '+(60+r*Math.sin(g)).toFixed(1)}s+=`<path d="${d}Z" fill="${I}" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>`}
  if(a.ear==='tuft')s+=`<path d="M50 32 C46 20 50 14 55 12 M50 32 C52 22 58 18 65 20" stroke="${I}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  s+=`<circle cx="50" cy="60" r="30" fill="${F}"/><path d="M21 64 A30 30 0 0 0 79 64 A32 20 0 0 1 21 64Z" fill="#2b2140" opacity=".08"/><ellipse cx="38" cy="42" rx="9" ry="5" fill="#fff" opacity=".35" transform="rotate(-25 38 42)"/>`;
  if(kind==='cat')s+='<path d="M38 33 Q44 29 45 31 L45 44Z M48 30 H54 L51 46Z M57 31 Q62 31 64 34 L56 43Z" fill="#69779b"/>';
  if(kind==='fox')s+='<path d="M20 61 Q24 49 33 51 Q46 53 50 68 Q54 53 67 51 Q76 49 80 61 Q73 88 50 88 Q27 88 20 61Z" fill="#fff3dc"/>';
  if(kind==='bear'||kind==='bunny')s+=`<path d="M41 34 Q43 26 39 24 Q47 23 50 29 Q54 22 60 24 L56 34Z" fill="${F}"/>`;
  if(a.muz)s+=`<ellipse cx="50" cy="71" rx="14" ry="10" fill="${a.muz}"/>`;
  if(a.patch)s+=`<ellipse cx="39" cy="58" rx="7" ry="9.5" fill="#2b2b3a" transform="rotate(25 39 58)"/><ellipse cx="61" cy="58" rx="7" ry="9.5" fill="#2b2b3a" transform="rotate(-25 61 58)"/>`;
  if(a.ear!=='frog'){if(a.patch)s+=[39,61].map(x=>`<g class="bl"><circle cx="${x}" cy="57" r="4.3" fill="#fff"/><g class="eye" data-m="1.6"><circle cx="${x+.5}" cy="57.5" r="2.2" fill="#2b2140"/></g></g>`).join('');
    else s+=[39,61].map(x=>`<g class="eye" data-m="1.7"><g class="bl"><circle cx="${x}" cy="57" r="4.3" fill="#2b2140"/><circle cx="${x+1.4}" cy="55.6" r="1.5" fill="#fff"/></g></g>`).join('')}
  s+=`<circle cx="31" cy="68" r="4.5" fill="#ff7aa8" opacity=".45"/><circle cx="69" cy="68" r="4.5" fill="#ff7aa8" opacity=".45"/>`;
  const freckles='<path d="M28 66 l-1 3 M32 66 l-1 3 M36 66 l-1 3" fill="none" stroke="#de5375" stroke-width="1.4" stroke-linecap="round" opacity=".65"/>';
  s+=freckles+mir(freckles);
  if(a.nose==='beak')s+=`<path d="M43 65 H57 L50 75Z" fill="#ff8c1a" stroke="#ff8c1a" stroke-width="3" stroke-linejoin="round"/>`;
  else if(a.nose==='snout')s+=`<ellipse cx="50" cy="70" rx="11" ry="8" fill="${I}"/><ellipse cx="46" cy="70" rx="2" ry="3" fill="#c2507a"/><ellipse cx="54" cy="70" rx="2" ry="3" fill="#c2507a"/><path d="M45 81 Q50 85 55 81" stroke="#2b2140" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  else if(a.nose)s+=`<ellipse cx="50" cy="66.5" rx="4" ry="3" fill="${a.nose}"/><path d="M44 71 Q47 75 50 71 Q53 75 56 71" stroke="#2b2140" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  if(a.whisk)s+=`<path d="M20 66 L34 68 M20 72 L34 71 M80 66 L66 68 M80 72 L66 71" stroke="#2b2140" stroke-width="1.4" opacity=".55" stroke-linecap="round"/>`;
  if(a.ear==='frog'){const e=x=>`<circle cx="${x}" cy="36" r="13" fill="${F}"/><g class="bl"><circle cx="${x}" cy="35" r="8.5" fill="#fff"/><g class="eye" data-m="3"><circle cx="${x}" cy="36" r="4.5" fill="#2b2140"/><circle cx="${x+1.5}" cy="34" r="1.6" fill="#fff"/></g></g>`;s+=e(34)+e(66)+`<path d="M36 70 Q50 82 64 70" stroke="#2b2140" stroke-width="2.6" fill="none" stroke-linecap="round"/>`}
  return `<svg viewBox="0 0 100 100">${s}</svg>`}
const HEART=c=>`<svg viewBox="0 0 24 22"><path d="M12 21C5 15 1 11 1 6.5A5.5 5.5 0 0 1 12 4a5.5 5.5 0 0 1 11 2.5C23 11 19 15 12 21z" fill="${c}"/></svg>`;
const STAR_I=`<svg viewBox="0 0 100 100"><path d="${starPath(50,54,44,20)}" fill="#fff3b0" stroke="#fff3b0" stroke-width="8" stroke-linejoin="round"/>${face(50,58,18,'#7a3b00',false)}</svg>`;
const CLOUD=`<svg viewBox="0 0 120 64"><g fill="#fff"><circle cx="34" cy="40" r="18"/><circle cx="60" cy="30" r="25"/><circle cx="88" cy="40" r="17"/><rect x="18" y="38" width="86" height="22" rx="11"/></g><path d="M22 52 H100 Q104 60 94 60 H28 Q18 60 22 52Z" fill="#dcebf8"/></svg>`;
const WING=(c,c2)=>`<g class="w"><path d="M30 24 C22 2 2 2 5 18 C7 28 20 29 30 24Z" fill="${c}"/><path d="M30 26 C22 32 10 46 18 47 C26 48 30 38 30 26Z" fill="${c2}"/><circle cx="16" cy="15" r="3.5" fill="#fff" opacity=".7"/></g>`;
const BFLY=(c,c2)=>`<svg viewBox="0 0 60 50">${WING(c,c2)}<g transform="matrix(-1 0 0 1 60 0)">${WING(c,c2)}</g><rect x="28" y="13" width="4" height="26" rx="2" fill="#3b2547"/><path d="M30 14 Q26 4 22 3 M30 14 Q34 4 38 3" stroke="#3b2547" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
const HAND=(()=>{const sh=`<rect x="23" y="4" width="13" height="42" rx="6.5"/><rect x="12" y="32" width="42" height="38" rx="14"/><circle cx="41" cy="36" r="7"/><circle cx="49" cy="40" r="6"/><ellipse cx="14" cy="50" rx="7" ry="11" transform="rotate(-28 14 50)"/>`;
  return `<svg viewBox="0 0 64 84"><g fill="#5b3cc4" stroke="#5b3cc4" stroke-width="7" stroke-linejoin="round">${sh}</g><g fill="#fff">${sh}</g><path d="M36 40 v8 M45 44 v6" stroke="#d9cff5" stroke-width="2.4" stroke-linecap="round"/><rect x="17" y="66" width="32" height="14" rx="5" fill="#ffd34d" stroke="#5b3cc4" stroke-width="3"/></svg>`})();
const GUIDE=`<svg viewBox="0 0 100 100"><g fill="#fff" opacity=".92"><ellipse cx="20" cy="40" rx="20" ry="12" transform="rotate(-30 20 40)"/><ellipse cx="80" cy="40" rx="20" ry="12" transform="rotate(30 80 40)"/></g><g fill="#c9e9ff"><ellipse cx="20" cy="40" rx="12" ry="6" transform="rotate(-30 20 40)"/><ellipse cx="80" cy="40" rx="12" ry="6" transform="rotate(30 80 40)"/></g><path d="${starPath(50,56,42,20)}" fill="#ff8fc8" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>${face(50,60,18,'#6b1f4f',false)}</svg>`;
const balloonColors=[['#ff4d6d','#ff3d61','#ff6fb5'],['#ff8c1a','#ff7a1a','#ff9f1c'],['#ffc21a','#ffb81f','#ffd23f'],['#22b573','#1fae6b','#3ec46d'],['#2f7bff','#3a86ff','#4dd8e6'],['#9b5de5','#8f4be0']];
const BALLOON=c=>`<svg viewBox="0 0 100 170"><path class="balloon-string" d="M50 100 q-8 18 2 36 q10 18 -2 34" stroke="#8a6a9a" stroke-width="2" fill="none"/>${toyImage('balloon'+Math.max(0,balloonColors.findIndex(row=>row.includes(c))),-8,-4,116,111)}
  <path d="M22 51 Q30 74 50 76 T78 51" fill="none" stroke="#fff6cb" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 7" opacity=".7"/>
  <path class="ink-spark" d="M63 18 Q64 27 72 28 Q64 29 63 38 Q62 29 54 28 Q62 27 63 18Z" fill="#fff"/>
  <path d="M50 99 Q29 84 36 100 Q40 105 50 99 Q70 84 64 100 Q60 105 50 99 L44 112 M50 99 L57 109" stroke="#ab3c67" stroke-width="2.7" fill="#ffc15a" stroke-linejoin="round"/></svg>`;
const FISH=(c,c2,round)=>`<svg viewBox="0 0 100 60"><path class="tail-fin" d="M20 30 L2 12 Q-1 30 2 48Z" fill="${c2}" stroke="${c2}" stroke-width="3" stroke-linejoin="round"/><path d="M44 10 Q56 -2 68 9Z" fill="${c2}"/>${round?`<circle cx="56" cy="31" r="26" fill="${c}"/><circle cx="44" cy="40" r="3" fill="${c2}"/><circle cx="56" cy="47" r="3" fill="${c2}"/><circle cx="66" cy="42" r="3" fill="${c2}"/>`:`<ellipse cx="54" cy="30" rx="38" ry="22" fill="${c}"/><path d="M40 10 Q33 30 40 50" stroke="${c2}" stroke-width="6" fill="none"/><path d="M60 9 Q55 30 60 51" stroke="${c2}" stroke-width="5" fill="none" opacity=".8"/>`}<ellipse class="paddle-fin" cx="48" cy="40" rx="7" ry="4" fill="${c2}" opacity=".8" transform="rotate(20 48 40)"/><g class="bl"><circle cx="76" cy="25" r="6.5" fill="#fff"/><g class="eye" data-m="2.4"><circle cx="77" cy="25" r="3.4" fill="#2b2140"/><circle cx="78" cy="23.6" r="1.2" fill="#fff"/></g></g><path d="M86 36 q-4 4 -9 2" stroke="#2b2140" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;
const GIFT=(c,r)=>`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="96" rx="42" ry="4.5" fill="#000" opacity=".15"/>${toyImage(c==='#ff9f1c'?'gift1':'gift0',-4,9,108,97)}<g class="lid"><rect x="6" y="30" width="88" height="16" rx="5" fill="${c}"/><rect x="44" y="30" width="12" height="16" fill="${r}"/><path d="M50 30 C38 10 22 14 29 25 C33 31 44 31 50 30Z M50 30 C62 10 78 14 71 25 C67 31 56 31 50 30Z" fill="${r}"/><circle cx="50" cy="29" r="5" fill="${r}"/></g></svg>`;
