'use strict';
// The menu also uses a few of the original Blender models.
const toySVG=name=>`<svg viewBox="0 0 100 100">${sprites.has(name)?paint(name):`<image href="assets/toys/${name}.webp" width="100" height="100"/>`}</svg>`;
const toySun=(sleepy=false)=>`<svg viewBox="0 0 100 100"><g class="rays">${paint('sun')}</g>${face(50,52,26,'#7a3b00',sleepy)}</svg>`;
const AN={
  bunny:{fur:'#fff0df'},bear:{fur:'#b0703f'},fox:{fur:'#f2862e'},hedgehog:{fur:'#ecd0a8'},
  frog:{fur:'#97c445'},chick:{fur:'#ffd93b'},pig:{fur:'#ffb6c8'},cat:{fur:'#a3abc0'},
  panda:{fur:'#ffffff'},mouse:{fur:'#b9b3c9'}
};
const animal=kind=>`<svg viewBox="0 0 100 100">${portraitArt(kind)}</svg>`;
const HEART=c=>`<svg viewBox="0 0 24 22"><path d="M12 21C5 15 1 11 1 6.5A5.5 5.5 0 0 1 12 4a5.5 5.5 0 0 1 11 2.5C23 11 19 15 12 21z" fill="${c}"/></svg>`;
const STAR_I=`<svg viewBox="0 0 100 100"><path d="${starPath(50,54,44,20)}" fill="#fff3b0" stroke="#fff3b0" stroke-width="8" stroke-linejoin="round"/>${face(50,58,18,'#7a3b00',false)}</svg>`;
const CLOUD=`<svg viewBox="0 0 120 64">${paint('cloud',0,0,120,64)}</svg>`;
const WING=(c,c2)=>`<g class="w"><path d="M30 24 C22 2 2 2 5 18 C7 28 20 29 30 24Z" fill="${c}"/><path d="M30 26 C22 32 10 46 18 47 C26 48 30 38 30 26Z" fill="${c2}"/><circle cx="16" cy="15" r="3.5" fill="#fff" opacity=".7"/></g>`;
const BFLY=(c,c2)=>`<svg viewBox="0 0 60 50">${WING(c,c2)}<g transform="matrix(-1 0 0 1 60 0)">${WING(c,c2)}</g><rect x="28" y="13" width="4" height="26" rx="2" fill="#3b2547"/><path d="M30 14 Q26 4 22 3 M30 14 Q34 4 38 3" stroke="#3b2547" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
const HAND=(()=>{const sh=`<rect x="23" y="4" width="13" height="42" rx="6.5"/><rect x="12" y="32" width="42" height="38" rx="14"/><circle cx="41" cy="36" r="7"/><circle cx="49" cy="40" r="6"/><ellipse cx="14" cy="50" rx="7" ry="11" transform="rotate(-28 14 50)"/>`;
  return `<svg viewBox="0 0 64 84"><g fill="#5b3cc4" stroke="#5b3cc4" stroke-width="7" stroke-linejoin="round">${sh}</g><g fill="#fff">${sh}</g><path d="M36 40 v8 M45 44 v6" stroke="#d9cff5" stroke-width="2.4" stroke-linecap="round"/><rect x="17" y="66" width="32" height="14" rx="5" fill="#ffd34d" stroke="#5b3cc4" stroke-width="3"/></svg>`})();
const GUIDE=`<svg viewBox="0 0 100 100"><g fill="#fff" opacity=".92"><ellipse cx="20" cy="40" rx="20" ry="12" transform="rotate(-30 20 40)"/><ellipse cx="80" cy="40" rx="20" ry="12" transform="rotate(30 80 40)"/></g><g fill="#c9e9ff"><ellipse cx="20" cy="40" rx="12" ry="6" transform="rotate(-30 20 40)"/><ellipse cx="80" cy="40" rx="12" ry="6" transform="rotate(30 80 40)"/></g><path d="${starPath(50,56,42,20)}" fill="#ff8fc8" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>${face(50,60,18,'#6b1f4f',false)}</svg>`;
const balloonColors=[['#ff4d6d','#ff3d61','#ff6fb5'],['#ff8c1a','#ff7a1a','#ff9f1c'],['#ffc21a','#ffb81f','#ffd23f'],['#22b573','#1fae6b','#3ec46d'],['#2f7bff','#3a86ff','#4dd8e6'],['#9b5de5','#8f4be0']];
const BALLOON=c=>`<svg viewBox="0 0 100 170"><path class="balloon-string" d="M50 100 q-8 18 2 36 q10 18 -2 34" stroke="#8a6a9a" stroke-width="2" fill="none"/>${paint('balloon'+Math.max(0,balloonColors.findIndex(row=>row.includes(c))),9,0,82,101)}
  <path d="M22 51 Q30 74 50 76 T78 51" fill="none" stroke="#fff6cb" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 7" opacity=".7"/>
  <path class="ink-spark" d="M63 18 Q64 27 72 28 Q64 29 63 38 Q62 29 54 28 Q62 27 63 18Z" fill="#fff"/>
  <path d="M50 99 Q29 84 36 100 Q40 105 50 99 Q70 84 64 100 Q60 105 50 99 L44 112 M50 99 L57 109" stroke="#ab3c67" stroke-width="2.7" fill="#ffc15a" stroke-linejoin="round"/></svg>`;
const FISH=(c,c2,round)=>`<svg viewBox="0 0 100 60"><path class="tail-fin" d="M20 30 L2 12 Q-1 30 2 48Z" fill="${c2}" stroke="${c2}" stroke-width="3" stroke-linejoin="round"/><path d="M44 10 Q56 -2 68 9Z" fill="${c2}"/>${round?`<circle cx="56" cy="31" r="26" fill="${c}"/><circle cx="44" cy="40" r="3" fill="${c2}"/><circle cx="56" cy="47" r="3" fill="${c2}"/><circle cx="66" cy="42" r="3" fill="${c2}"/>`:`<ellipse cx="54" cy="30" rx="38" ry="22" fill="${c}"/><path d="M40 10 Q33 30 40 50" stroke="${c2}" stroke-width="6" fill="none"/><path d="M60 9 Q55 30 60 51" stroke="${c2}" stroke-width="5" fill="none" opacity=".8"/>`}<ellipse class="paddle-fin" cx="48" cy="40" rx="7" ry="4" fill="${c2}" opacity=".8" transform="rotate(20 48 40)"/><g class="bl"><circle cx="76" cy="25" r="6.5" fill="#fff"/><g class="eye" data-m="2.4"><circle cx="77" cy="25" r="3.4" fill="#2b2140"/><circle cx="78" cy="23.6" r="1.2" fill="#fff"/></g></g><path d="M86 36 q-4 4 -9 2" stroke="#2b2140" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;
const GIFT=c=>{
  const i=c==='#ff9f1c'?1:0;
  return `<svg viewBox="0 0 100 100">${paint('box'+i,3,55,94,43)}<g class="lid">${paint('lid'+i,3,1,94,55)}</g></svg>`;
};
