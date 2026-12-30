'use strict';
(()=>{
/* ---------- who lives here ---------- */
const KIND={
  bunny:{n:'зайка',N:'Зайка',p:1.3,body:'#f6f2f8',belly:'#ffffff',foot:'#e6deee',scarf:'#3a9bff',eats:'Зайка ест морковку!'},
  bear:{n:'мишка',N:'Мишка',p:.8,body:'#b0703f',belly:'#e7c39c',foot:'#8f5930',scarf:'#ff4d6d',eats:'Мишка ест мёд!'},
  fox:{n:'лисичка',N:'Лисичка',p:1,body:'#f2862e',belly:'#fff4ea',foot:'#6b3a24',scarf:'#1fb5a8',eats:''},
  hedgehog:{n:'ёжик',N:'Ёжик',p:1.12,body:'#ecd0a8',belly:'#f8e4c6',foot:'#c79a6a',scarf:'#ffb703',eats:'Ёжик ест яблоко!'}
};
const ALL=['bunny','bear','fox','hedgehog'];
const LEAVES=['#3e9e36','#5cc24a','#8fdc6f'];
const inner=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'');
/* the whole animal: head from art.js, body, paws, scarf; 100 x 140 */
function critter(kind){const K=KIND[kind],F=K.body;let back='';
  if(kind==='bunny')back=`<circle cx="76" cy="122" r="9" fill="#fff"/>`;
  if(kind==='bear')back=`<circle cx="75" cy="122" r="6" fill="${K.foot}"/>`;
  if(kind==='fox')back=`<g class="tail"><path d="M66 126 C92 132 104 108 93 86 C84 92 80 104 62 112Z" fill="${F}"/><path d="M93 86 C99 97 98 108 92 116 C88 108 84 104 82 101 C86 96 89 90 93 86Z" fill="#fff4ea"/></g>`;
  if(kind==='hedgehog'){let d='';for(let i=0;i<=22;i++){const g=Math.PI*(.72+i*1.56/22),r=i%2?39:30;d+=(i?'L':'M')+(50+r*Math.cos(g)).toFixed(1)+' '+(108+r*Math.sin(g)).toFixed(1)}back=`<path d="${d}Z" fill="#7a5638" stroke="#7a5638" stroke-width="3" stroke-linejoin="round"/>`}
  const arm=(c,x,s)=>`<g class="arm ${c}"><path d="M${x} 99 q${s*9} 5 ${s*12} 15" stroke="${F}" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="${x+s*12}" cy="115" r="6.6" fill="${kind==='fox'?K.foot:F}"/><circle cx="${x+s*12.4}" cy="116.5" r="2.8" fill="${K.belly}" opacity=".8"/></g>`;
  return `<svg class="cr" viewBox="0 0 100 140">${back}<ellipse cx="38" cy="134" rx="12" ry="6.5" fill="${K.foot}"/><ellipse cx="62" cy="134" rx="12" ry="6.5" fill="${K.foot}"/><path d="M50 82 C70 82 78 104 75 120 C73 133 62 136 50 136 C38 136 27 133 25 120 C22 104 30 82 50 82Z" fill="${F}"/><ellipse cx="50" cy="115" rx="15" ry="17" fill="${K.belly}"/>${arm('l',30,-1)}${arm('r',70,1)}<g class="hd">${inner(animal(kind))}<g class="om"><ellipse cx="50" cy="76" rx="9" ry="8" fill="#8e2242"/><ellipse cx="50" cy="80.5" rx="6" ry="3.4" fill="#ff7a94"/></g></g><path d="M29 87 Q50 101 71 87 L72 94 Q50 109 28 94Z" fill="${K.scarf}"/><path d="M59 98 L70 95 L72 112 L62 114Z" fill="${K.scarf}"/><path d="M59 98 L70 95 L70.6 100 L60 103Z" fill="#000" opacity=".12"/></svg>`}

/* ---------- places to hide; 120 x 90, a back half and a front half with the animal in between ---------- */
const PEEK=(y,hole)=>`<g class="peek">${hole?`<ellipse cx="60" cy="${y}" rx="22" ry="12.5" fill="${hole}"/>`:''}${[50,70].map(x=>`<g class="bl"><circle cx="${x}" cy="${y}" r="7.6" fill="#fff"/><g class="eye" data-m="3"><circle cx="${x}" cy="${y}" r="4" fill="#2b2140"/><circle cx="${x+1.4}" cy="${y-1.5}" r="1.4" fill="#fff"/></g></g>`).join('')}</g>`;
const SH=`<ellipse cx="60" cy="87" rx="58" ry="5.5" fill="#1d5a1a" opacity=".2"/>`;
const berry=(x,y,r=3.4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ff4d6d"/><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.3}" fill="#fff" opacity=".8"/>`;
const daisy=(x,y,s=1,c='#fff')=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse cy="-3.4" rx="2.3" ry="3.4" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="2.2" fill="#ffc21a"/></g>`;
const shroom=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0 Q-2 -8 -2.6 -10 H2.6 Q2 -8 3 0 Q0 1.6 -3 0Z" fill="#fff3e0"/><path d="M-9 -9 Q-8 -19 0 -19 Q8 -19 9 -9 Q0 -6 -9 -9Z" fill="#ff5346"/><circle cx="-3.4" cy="-13" r="1.6" fill="#fff"/><circle cx="3" cy="-15" r="1.4" fill="#fff"/><circle cx="4.6" cy="-10.6" r="1.2" fill="#fff"/></g>`;
const blade=(b,tx,ty,w,c)=>`<path d="M${b-w} 88 Q${((b*1.5+tx*.5)/2-w*.7).toFixed(1)} ${((88+ty)/2).toFixed(1)} ${tx} ${ty} Q${((b*1.5+tx*.5)/2+w).toFixed(1)} ${((88+ty)/2+4).toFixed(1)} ${b+w} 88Z" fill="${c}"/>`;
const HIDES={
 bush:{word:'Кустик',w:'#8fdc6f',top:-62,
  back:`${SH}<g fill="#2f8a33"><circle cx="34" cy="36" r="25"/><circle cx="86" cy="36" r="25"/><circle cx="60" cy="28" r="24"/><circle cx="16" cy="58" r="16"/><circle cx="104" cy="58" r="16"/></g>${berry(30,18)}${berry(92,20)}${berry(62,10)}`,
  front:`<g fill="#43a53b"><circle cx="24" cy="60" r="23"/><circle cx="96" cy="60" r="23"/><circle cx="44" cy="56" r="25"/><circle cx="76" cy="56" r="25"/><rect x="3" y="58" width="114" height="30" rx="15"/></g><g fill="#66c84e"><circle cx="24" cy="54" r="15"/><circle cx="96" cy="54" r="15"/><circle cx="46" cy="50" r="17"/><circle cx="74" cy="50" r="17"/></g><g stroke="#9be07c" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M16 46 q5 -5 11 -4M40 38 q6 -4 12 -2M70 37 q6 -3 11 1M94 43 q5 0 9 4"/></g>${berry(14,68)}${berry(33,76)}${berry(90,74)}${berry(106,66)}${berry(80,44)}${berry(36,48,3)}${daisy(100,80)}${daisy(22,82)}${PEEK(64,'#1f6424')}`},
 stump:{word:'Пенёк',w:'#e8bb7e',top:-55,
  back:`${SH}<ellipse cx="60" cy="25" rx="42" ry="13" fill="#c98f52"/><ellipse cx="60" cy="25" rx="33" ry="9.5" fill="#432515"/>`,
  front:`<path d="M18 25 A42 13 0 0 0 102 25 L99 58 Q100 76 117 86 Q92 91 80 83 Q61 93 42 84 Q28 91 3 86 Q20 76 21 58Z" fill="#a8693a"/><path d="M92 33 Q98 29 102 25 L99 58 Q100 76 117 86 Q99 90 88 86 Q90 60 92 33Z" fill="#7d4a28" opacity=".45"/><g stroke="#7d4a28" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M29 44 Q31 58 27 72M84 45 Q82 54 85 62M36 74 Q37 80 32 84M88 72 Q90 78 95 82"/></g><path d="M18 25 A42 13 0 0 0 102 25 L93 25 A33 9.5 0 0 1 27 25Z" fill="#f0c78c"/><path d="M21 58 Q20 76 3 86 Q20 90 33 87 Q30 82 34 77 Q26 74 28 66 Q22 66 21 58Z" fill="#6fbf4b"/><path d="M19 29 Q30 38 42 37 Q41 45 36 45 Q33 51 29 44 Q22 46 20 38Z" fill="#6fbf4b"/>${shroom(103,87,1.05)}${shroom(113,89,.7)}<path d="M100 40 q10 -2 13 -12 q-13 0 -13 12Z" fill="#5cc24a"/><ellipse cx="60" cy="62" rx="25" ry="15.5" fill="#7d4a28"/><ellipse cx="60" cy="62" rx="22" ry="12.8" fill="#432515"/>${PEEK(62)}`},
 burrow:{word:'Норка',w:'#d9a566',top:-25,
  back:`${SH}<path d="M3 88 C6 40 28 8 60 8 C92 8 114 40 117 88Z" fill="#3f9a3d"/><path d="M10 74 C14 34 33 12 60 12 C76 12 90 20 99 33 C84 22 68 20 54 24 C34 30 19 48 10 74Z" fill="#74cd58"/><path d="M19 82 V70 C18 38 36 22 60 22 C84 22 102 38 101 70 V82Z" fill="#a36b3c"/><path d="M25 82 V70 C25 42 40 29 60 29 C80 29 95 42 95 70 V82Z" fill="#3b2214"/>${daisy(36,14,1.1)}${daisy(82,14,1.1,'#ffd0e6')}`,
  front:`<path d="M3 88 C4 74 8 64 14 62 Q21 59 27 65 Q34 72 42 70 Q50 77 60 74 Q71 77 78 70 Q87 72 93 65 Q99 59 106 62 C112 65 116 76 117 88 Q60 94 3 88Z" fill="#b87b47"/><path d="M3 88 C4 77 8 70 14 69 Q24 82 42 80 Q60 88 80 80 Q98 80 107 69 C113 72 116 80 117 88 Q60 94 3 88Z" fill="#8f5c33" opacity=".55"/><g fill="#d9a566"><circle cx="24" cy="70" r="2.4"/><circle cx="49" cy="78" r="2"/><circle cx="88" cy="76" r="2.6"/><circle cx="70" cy="80" r="1.7"/></g><g fill="#3f9a3d"><path d="M0 89 Q2 74 7 68 Q8 76 11 78 Q15 72 18 71 Q18 80 21 90Z"/><path d="M120 89 Q118 74 113 68 Q112 76 109 78 Q105 72 102 71 Q102 80 99 90Z"/></g>${PEEK(54)}`},
 grass:{word:'Травка',w:'#8fdc6f',top:-58,
  back:`${SH}<path d="M30 88 Q26 40 24 6M94 88 Q97 44 99 2" stroke="#3b8f3a" stroke-width="2.6" fill="none"/><rect x="20" y="-10" width="7.6" height="21" rx="3.8" fill="#8a5230" transform="rotate(-3 24 0)"/><rect x="95.6" y="-13" width="7.6" height="21" rx="3.8" fill="#8a5230" transform="rotate(3 99 -3)"/>${[[14,2,34],[26,12,16],[38,30,8],[50,46,2],[62,64,-1],[74,84,6],[86,104,14],[100,114,30]].map(([b,x,y])=>blade(b,x,y,8,'#2f9040')).join('')}`,
  front:`${[[10,-3,48],[22,8,28],[34,22,20],[88,100,20],[100,112,28],[110,123,46],[44,38,32],[78,84,30],[56,52,38],[66,70,36]].map(([b,x,y],i)=>blade(b,x,y,9.5,i%2?'#4fb548':'#63c653')).join('')}${[[14,10,56],[28,24,46],[42,47,48],[56,60,46],[72,68,50],[86,92,44],[102,108,54]].map(([b,x,y],i)=>blade(b,x,y,8.5,i%2?'#86d864':'#74cd58')).join('')}<path d="M4 88 Q60 76 116 88 Q60 94 4 88Z" fill="#4fb548"/>${daisy(20,66,1.25)}${daisy(98,68,1.25,'#ffd23f')}${daisy(36,82,1,'#ffb3d6')}${daisy(86,82,1)}${PEEK(66,'#23713a')}`}
};
const FOOD={
 carrot:`<svg viewBox="0 0 100 100"><g transform="rotate(32 50 50)"><path d="M50 30 C40 14 30 8 24 8 C28 16 34 26 46 32ZM50 30 C46 10 48 2 52 -3 C57 6 57 18 54 31ZM52 31 C60 16 70 9 77 10 C73 20 66 28 55 33Z" fill="#46b03c"/><path d="M50 27 C70 25 74 38 69 54 C65 70 58 90 50 104 C42 90 35 70 31 54 C26 38 30 25 50 27Z" fill="#ff8a1f"/><path d="M50 27 C70 25 74 38 69 54 C65 70 58 90 50 104 C60 76 62 44 50 27Z" fill="#e86d0b" opacity=".5"/><path d="M33 44 h14M66 56 h-12M38 68 h11M59 78 h-8" stroke="#d65f05" stroke-width="3" stroke-linecap="round"/><ellipse cx="39" cy="38" rx="4" ry="7" fill="#fff" opacity=".45" transform="rotate(20 39 38)"/></g></svg>`,
 honey:`<svg viewBox="0 0 100 100"><path d="M18 40 C6 62 14 92 34 96 H66 C86 92 94 62 82 40Z" fill="#e8823a"/><path d="M70 40 H82 C94 62 86 92 66 96 H56 C78 88 80 60 70 40Z" fill="#b95a1d" opacity=".5"/><rect x="13" y="22" width="74" height="20" rx="10" fill="#f59b4f"/><path d="M20 25 Q50 8 80 25 V38 Q80 52 74 52 Q68 52 68 42 Q66 36 62 42 V56 Q62 66 55 66 Q48 66 48 56 V42 Q44 35 40 42 Q40 50 34 50 Q28 50 28 40 Q20 38 20 30Z" fill="#ffc928"/><path d="M28 24 Q48 14 66 19" stroke="#fff3b0" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M50 73 l8 4.6 v9.2 l-8 4.6 l-8 -4.6 v-9.2Z" fill="#ffc928" stroke="#fff3b0" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
 apple:`<svg viewBox="0 0 100 100"><path d="M50 30 C50 18 54 10 60 6" stroke="#7a4a26" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M56 22 C62 8 80 6 88 12 C82 26 68 30 56 22Z" fill="#54bb42"/><path d="M50 30 C62 20 92 24 92 54 C92 80 72 97 60 95 Q50 91 40 95 C28 97 8 80 8 54 C8 24 38 20 50 30Z" fill="#f5333f"/><path d="M78 31 C94 42 95 72 76 88 C68 95 62 96 58 94.500 C80 82 86 54 78 31Z" fill="#a90f2b" opacity=".4"/><ellipse cx="27" cy="46" rx="7" ry="13" fill="#fff" opacity=".55" transform="rotate(20 27 46)"/></svg>`
};

/* ---------- the forest ---------- */
/* same trees every time, so the scene does not jump around between visits */
function rnd(seed){let s=seed;return(a=0,b=1)=>{s=(s*16807)%2147483647;return a+(s-1)/2147483646*(b-a)}}
const fir=(x,y,h,c,c2)=>{const w=h*.27,f=v=>v.toFixed(0);let s=`<rect x="${f(x-h*.03)}" y="${f(y-h*.16)}" width="${f(h*.06)}" height="${f(h*.17)}" fill="#7a5236"/>`;[[.1,1,.5],[.36,.8,.76],[.6,.58,1]].forEach(([b,k,t])=>{s+=`<path d="M${f(x-w*k)} ${f(y-h*b)} Q${f(x)} ${f(y-h*b+h*.07)} ${f(x+w*k)} ${f(y-h*b)} L${f(x)} ${f(y-h*t)}Z" fill="${c}" stroke="${c}" stroke-width="${f(h*.03)}" stroke-linejoin="round"/>`;if(c2)s+=`<path d="M${f(x-w*k*.8)} ${f(y-h*b-h*.01)} L${f(x-w*.04)} ${f(y-h*t+h*.05)} L${f(x-w*k*.15)} ${f(y-h*b-h*.01)}Z" fill="${c2}" opacity=".5"/>`});return s};
const oak=(x,y,h,c,c2)=>{const r=h*.25,f=v=>v.toFixed(0),C=(a,b,k,q)=>`<circle cx="${f(x+a*r)}" cy="${f(y-h*.64+b*r)}" r="${f(r*k)}" fill="${q}"/>`;return `<rect x="${f(x-h*.045)}" y="${f(y-h*.45)}" width="${f(h*.09)}" height="${f(h*.46)}" rx="${f(h*.02)}" fill="#8a5f3e"/>`+C(-.75,.35,.8,c)+C(.75,.35,.8,c)+C(0,-.35,1,c)+(c2?C(-.6,.1,.5,c2)+C(.1,-.6,.55,c2):'')};
function woods(W,H,o){const r=rnd(o.seed),hz=o.hz*H,n=v=>v.toFixed(0);let far='',mid='',near='',bits='';
  for(let x=-20;x<W+60;x+=r(46,74))far+=r()<.55?fir(x,hz+24,r(.2,.29)*o.t,'#a6dcc9'):oak(x,hz+24,r(.19,.25)*o.t,'#b4e3c6');
  for(let x=-10;x<W+60;x+=r(66,104))mid+=r()<.5?fir(x,hz+28,r(.19,.27)*o.t,'#74c4a0','#93d6b2'):oak(x,hz+28,r(.17,.23)*o.t,'#86cf94','#a5dfa6');
  for(let x=10;x<W;x+=r(100,170)){const k=Math.abs(x-o.px)<o.gap?0:1;if(k)near+=r()<.45?fir(x,hz+r(26,46),r(.2,.3)*o.t,'#3f9d63','#6cc07f'):oak(x,hz+r(26,46),r(.18,.25)*o.t,r()<.5?'#55b254':'#48a65c','#86d06a')}
  for(let k=0;k<o.n;k++){const x=r(20,W-20),y=r(o.sy+90,H-14),s=.8+(y/H)*1.5;if(Math.abs(x-o.px)<150)continue;const c=r();
    bits+=c<.6?`<path d="M${n(x)} ${n(y)} q${n(-9*s)} ${n(-8*s)} ${n(-11*s)} ${n(-18*s)} M${n(x)} ${n(y)} q0 ${n(-12*s)} ${n(1*s)} ${n(-24*s)} M${n(x)} ${n(y)} q${n(8*s)} ${n(-8*s)} ${n(12*s)} ${n(-16*s)}" stroke="#4aa63a" stroke-width="${(3.6*s).toFixed(1)}" stroke-linecap="round" fill="none" opacity=".6"/>`:daisy(n(x),n(y),(1.7*s).toFixed(2),['#fff','#ffd23f','#ffb3d6','#c9b6ff'][Math.floor(r(0,3.99))])}
  const y=o.sy,wv=(a,d)=>{let s=`M-20 ${n(a)}`;for(let x=-20;x<W;x+=220)s+=` q55 ${d} 110 0 t110 0`;return s},px=o.px,id=o.id;
  return `<svg class="bg wd ${o.id}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9e878"/><stop offset=".4" stop-color="#93d960"/><stop offset="1" stop-color="#6cc24c"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8be0ff"/><stop offset="1" stop-color="#48b9ee"/></linearGradient><linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e6b4"/><stop offset="1" stop-color="#ecd294"/></linearGradient></defs>
  <g opacity=".85">${far}</g>${mid}<path d="M-10 ${n(hz+14)} Q${n(W*.25)} ${n(hz-14)} ${n(W*.5)} ${n(hz+12)} T${W+10} ${n(hz+6)} V${H+10} H-10Z" fill="url(#${id}g)"/>${near}
  <path d="M${px-26} ${n(hz+22)} Q${px} ${n(hz+14)} ${px+22} ${n(hz+22)} Q${px+20} ${n(y-20)} ${px+48} ${n(y)} H${px-48} Q${px-22} ${n(y-20)} ${px-26} ${n(hz+22)}Z" fill="#f6e6b4"/>
  <path d="${wv(y-9,-14)} V${n(y+58)} H-20Z" fill="#7cc653"/><path d="${wv(y,-14)} V${n(y+50)} H-20Z" fill="url(#${id}s)"/><path d="${wv(y+50,-14)} V${H+10} H-20Z" fill="url(#${id}g)"/>
  <g class="fl" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75">${Array.from({length:Math.round(W/110)},(_,i)=>`<path d="M${i*110+r(0,60)|0} ${n(y+r(8,32))} h${n(r(20,46))}"/>`).join('')}</g>
  <path d="M${px-62} ${n(y+44)} H${px+62} C${px+70} ${n(y+(H-y)*.3)} ${px+190} ${n(y+(H-y)*.38)} ${px+120} ${n(y+(H-y)*.62)} C${px+80} ${n(y+(H-y)*.78)} ${px+110} ${n(H-60)} ${px+190} ${H+10} H${px-170} C${px-190} ${n(H-90)} ${px-150} ${n(y+(H-y)*.72)} ${px-80} ${n(y+(H-y)*.56)} C${px-10} ${n(y+(H-y)*.42)} ${px-60} ${n(y+(H-y)*.25)} ${px-62} ${n(y+44)}Z" fill="url(#${id}p)"/>
  <g transform="translate(${px} ${n(y+20)})"><path d="M-84 36 Q0 -8 84 36 V50 Q0 8 -84 50Z" fill="#8a5a33"/><path d="M-78 -8 Q0 -46 78 -8 L84 36 Q0 -8 -84 36Z" fill="#d39a5e"/><g stroke="#a8713f" stroke-width="4">${[-54,-28,0,28,54].map(x=>`<path d="M${x} ${n(-28+x*x*.0048)} L${n(x*1.08)} ${n(14+x*x*.0044)}"/>`).join('')}</g><g stroke="#8a5a33" stroke-width="9" stroke-linecap="round" fill="none"><path d="M-84 36 V0M84 36 V0M0 13 V-24"/><path d="M-84 2 Q0 -42 84 2" stroke="#b97b45"/></g></g>
  ${bits}</svg>`}
/* big trees that frame the scene; they stand on their base point */
const TREE=`<svg viewBox="0 0 100 150"><ellipse cx="50" cy="147" rx="34" ry="5" fill="#1d5a1a" opacity=".2"/><path d="M40 70 H60 Q58 120 72 147 Q60 149 54 143 Q47 151 28 147 Q42 120 40 70Z" fill="#96613a"/><path d="M54 70 H60 Q58 120 72 147 Q62 149 56 145 Q58 110 54 70Z" fill="#6f4426" opacity=".5"/><path d="M50 96 Q70 92 84 82" stroke="#96613a" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#3d9c45"><circle cx="24" cy="58" r="22"/><circle cx="76" cy="56" r="22"/><circle cx="50" cy="66" r="24"/><circle cx="36" cy="32" r="25"/><circle cx="66" cy="32" r="24"/><circle cx="50" cy="22" r="20"/></g><g fill="#63c653"><circle cx="28" cy="50" r="14"/><circle cx="42" cy="26" r="17"/><circle cx="68" cy="30" r="14"/><circle cx="60" cy="56" r="13"/></g><g fill="#93de75"><circle cx="38" cy="18" r="7"/><circle cx="66" cy="23" r="5"/><circle cx="24" cy="44" r="5"/></g></svg>`;
const OWL=`<svg viewBox="0 0 100 110"><path d="M22 30 L18 6 L42 20ZM78 30 L82 6 L58 20Z" fill="#8a5f46"/><path d="M50 12 C82 12 90 40 86 66 C82 94 66 104 50 104 C34 104 18 94 14 66 C10 40 18 12 50 12Z" fill="#a4745a"/><path d="M50 56 C70 56 72 72 68 86 C64 98 56 100 50 100 C44 100 36 98 32 86 C28 72 30 56 50 56Z" fill="#f3dcc0"/><path d="M40 74 q4 5 8 0M52 74 q4 5 8 0M46 85 q4 5 8 0" stroke="#c49a76" stroke-width="3" fill="none" stroke-linecap="round"/><g class="wl"><path d="M15 50 C4 66 8 86 24 92 C28 76 26 60 15 50Z" fill="#7d5340"/></g><g class="wr"><path d="M85 50 C96 66 92 86 76 92 C72 76 74 60 85 50Z" fill="#7d5340"/></g>${[33,67].map(x=>`<circle cx="${x}" cy="40" r="18" fill="#f3dcc0"/><g class="bl"><circle cx="${x}" cy="40" r="12.500" fill="#fff"/><g class="eye" data-m="5"><circle cx="${x}" cy="40" r="7" fill="#2b2140"/><circle cx="${x+2.4}" cy="37" r="2.4" fill="#fff"/></g></g>`).join('')}<path d="M44 48 H56 L50 60Z" fill="#ffb703" stroke="#ffb703" stroke-width="3" stroke-linejoin="round"/><path d="M38 104 v4M44 104 v4M56 104 v4M62 104 v4" stroke="#ffb703" stroke-width="4" stroke-linecap="round"/></svg>`;
const SHROOMS=`<svg viewBox="0 0 60 50"><ellipse cx="30" cy="47" rx="26" ry="3" fill="#1d5a1a" opacity=".2"/>${shroom(23,46,2.1)}${shroom(47,47,1.25)}</svg>`;
const NOTE=c=>`<svg viewBox="0 0 30 34"><path d="M10 27 V6 L26 3 V23" stroke="${c}" stroke-width="4" fill="none" stroke-linejoin="round"/><ellipse cx="7" cy="28" rx="6" ry="4.6" fill="${c}"/><ellipse cx="23" cy="24" rx="6" ry="4.600" fill="${c}"/></svg>`;
const CLOTH=(()=>{let s='';const X=(u,v)=>(16+(168-0)*u)+(u-.5)*30*v,Y=v=>4+34*v;for(let j=0;j<3;j++)for(let i=0;i<10;i++)if((i+j)%2){const a=i/10,b=(i+1)/10,v=j/3,w=(j+1)/3;s+=`<path d="M${X(a,v).toFixed(1)} ${Y(v).toFixed(1)} L${X(b,v).toFixed(1)} ${Y(v).toFixed(1)} L${X(b,w).toFixed(1)} ${Y(w).toFixed(1)} L${X(a,w).toFixed(1)} ${Y(w).toFixed(1)}Z"/>`}
  return `<svg viewBox="0 0 200 44"><path d="M12 8 L188 8 L203 42 L-3 42Z" fill="#1d5a1a" opacity=".18"/><path d="M16 4 H184 L199 38 H1Z" fill="#fff8ee" stroke="#fff8ee" stroke-width="3" stroke-linejoin="round"/><g fill="#ff8fa6" opacity=".85">${s}</g></svg>`})();
const APPLETREE=`<svg viewBox="0 0 100 108"><ellipse cx="50" cy="103" rx="40" ry="4.500" fill="#1d5a1a" opacity=".2"/><path d="M42 54 H58 Q57 84 68 103 Q50 107 32 103 Q43 84 42 54Z" fill="#96613a"/><path d="M53 54 H58 Q57 84 68 103 Q60 105 54 104 Q56 80 53 54Z" fill="#6f4426" opacity=".5"/><g fill="#3d9c45"><circle cx="18" cy="40" r="17"/><circle cx="82" cy="40" r="17"/><circle cx="34" cy="22" r="19"/><circle cx="66" cy="22" r="19"/><circle cx="50" cy="15" r="15"/><circle cx="36" cy="50" r="15"/><circle cx="64" cy="50" r="15"/><rect x="20" y="20" width="60" height="38" rx="16"/></g><g fill="#5fc251"><circle cx="17" cy="35" r="11"/><circle cx="33" cy="17" r="13"/><circle cx="62" cy="16" r="13"/><circle cx="82" cy="35" r="11"/><circle cx="50" cy="38" r="15"/></g><g fill="#93de75"><circle cx="28" cy="9" r="3.600"/><circle cx="60" cy="7" r="3.200"/><circle cx="11" cy="28" r="3"/><circle cx="87" cy="28" r="2.600"/></g></svg>`;
const BASK_B=`<svg viewBox="0 0 60 36"><ellipse cx="30" cy="11" rx="28" ry="6.500" fill="#8a5a2c"/></svg>`;
const BASK_F=`<svg viewBox="0 0 60 36"><path d="M2 11 Q30 22 58 11 L51 32 Q30 38 9 32Z" fill="#d99a4e"/><g stroke="#b0722f" stroke-width="1.700" fill="none"><path d="M4 18 Q30 29 56 18M6.500 25 Q30 36 53.500 25"/><path d="M13 15 L17 34M22 17 L24 35M30 17.500 V36M38 17 L36 35M47 15 L43 34"/></g><path d="M2 11 Q30 23 58 11" stroke="#f0bd77" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;

/* ---------- voices ---------- */
function cry(kind){if(kind==='bear'){voice(120,{f2:95,d:.5,lp:350,lp2:800,v:.13,vib:5});later(()=>SFX.giggle(.75),420)}
  else if(kind==='fox'){voice(520,{f2:760,d:.14,lp:1200,lp2:2400,v:.07});voice(560,{t:.18,f2:820,d:.16,lp:1200,lp2:2600,v:.07});later(()=>SFX.giggle(1),380)}
  else if(kind==='hedgehog'){[0,.12,.24].forEach(t=>hiss({t,d:.09,v:.16,f:2400,f2:3600,q:1.4}));later(()=>SFX.giggle(1.12),380)}
  else{SFX.boing(1.4);later(()=>SFX.giggle(1.35),260)}}
const crunch=()=>{hiss({d:.08,v:.3,f:1700,q:.8});hiss({t:.07,d:.06,v:.2,f:2600,q:.8});tone(210,{d:.07,v:.05,type:'triangle'})};
const hoot=()=>{[[0,.2],[.3,.5]].forEach(([t,d])=>voice(390,{t,d,f2:350,type:'sine',lp:900,v:.16,a:.05}))};
const leaves=(x,y,n=14,r=18)=>burst(x,y,{colors:LEAVES,shapes:['leaf'],n,r});
const hearts=(x,y,n=6)=>burst(x,y,{colors:HEARTS,shapes:['heart'],n,r:13,g:-.4,size:3});
/* everybody is happy in their own way; k is the element with the drawing */
function react(kind,k,full){if(kind==='bunny'){hop(k,0,full?'-24%':'-16%');hop(k,640,full?'-14%':'-9%')}
  else if(kind==='bear')k.animate([{transform:'rotate(0)'},{transform:'rotate(-9deg) translateY(-3%)'},{transform:'rotate(9deg)'},{transform:'rotate(-9deg) translateY(-3%)'},{transform:'rotate(7deg)'},{transform:'rotate(0)'}],{duration:1100,easing:'ease-in-out'});
  else if(kind==='fox'&&full)k.animate([{transform:'translateY(0) scaleX(1)'},{transform:'translateY(-18%) scaleX(-1)',offset:.3},{transform:'translateY(0) scaleX(1)',offset:.6},{transform:'translateY(-6%) scale(1.04)',offset:.8},{transform:'translateY(0) scaleX(1)'}],{duration:1000,easing:'ease-in-out'});
  else if(kind==='hedgehog'&&full)k.animate([{transform:'rotate(0) scale(1)'},{transform:'rotate(180deg) scale(.86)',offset:.4},{transform:'rotate(360deg) scale(1)',offset:.8},{transform:'rotate(360deg) scale(1.06,.94)',offset:.9},{transform:'rotate(360deg) scale(1)'}],{duration:950,easing:'ease-in-out'});
  else k.animate([{transform:'translate(0,0)'},{transform:'translate(-4%,-7%) rotate(-7deg)'},{transform:'translate(4%,0) rotate(7deg)'},{transform:'translate(-3%,-5%) rotate(-5deg)'},{transform:'translate(0,0)'}],{duration:800,easing:'ease-in-out'})}

/* ---------- moving pieces around ---------- */
/* put a piece somewhere: it jumps there from where it stands, or pops up if it was not on the screen */
function put(p,L,P,delay=0){const was=p.style.display!=='none'&&!p._gone;p._gone=false;p.getAnimations().forEach(a=>{if(a._my)a.cancel()});let a;
  if(was){const [x0,y0]=box(p);spot(p,L,P);const [x1,y1]=box(p),dx=x0-x1,dy=y0-y1;
    a=p.animate(EZ([{translate:`${dx.toFixed(1)}px ${dy.toFixed(1)}px`},{translate:`${(dx/2).toFixed(1)}px ${(dy/2-9*U()).toFixed(1)}px`},{translate:'0px 0px'}]),{duration:700,delay,fill:'backwards'})}
  else{p.style.display='';spot(p,L,P);a=p.animate([{opacity:0,scale:'.3'},{opacity:1,scale:'1.1',offset:.65},{opacity:1,scale:'1'}],{duration:480,delay,easing:'ease-out',fill:'backwards'})}
  a._my=1}
function away(p,delay=0){if(p._gone||p.style.display==='none')return;p._gone=true;const a=p.animate([{opacity:1,scale:'1'},{opacity:0,scale:'.5'}],{duration:320,delay,easing:'ease-in',fill:'forwards'});a._my=1;a.onfinish=()=>{if(p._gone)p.style.display='none';a.cancel()}}
/* what the previous step left behind */
function tidy(el){if(el._tidy){const f=el._tidy;el._tidy=null;f()}}
function dropLayer(L){L.style.pointerEvents='none';L.classList.add('off');L.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}).onfinish=()=>{L.style.display='none'}}
function fill(h,kind){h._kind=kind;h.style.setProperty('--fur',KIND[kind].body);h._ani.innerHTML=critter(kind);return h}
function friend(el,kind){let p=el.fr[kind];if(p)return p;p=el.fr[kind]=piece(el.fl,'fr toy actor',critter(kind),[50,50,10],[50,50,10]);p.style.display='none';p._kind=kind;p._cr=p._k.firstChild;
  p._toy=()=>{react(kind,p._k,true);cry(kind);say(KIND[kind].N,{soft:true});const [x,y]=box(p._k,.5,.2);hearts(x,y,5)};return p}
function popOut(h,x,y){const K=KIND[h._kind];wiggle(h._k,500);leaves(x,y,14,20);SFX.rustle();h.classList.remove('pk');h.classList.add('on');
  later(()=>{const [ax,ay]=box(h._ani,.5,.4);ring(ax,ay,'#fff',18);burst(ax,ay,{n:10,r:18});cry(h._kind);later(()=>{const c=h._ani.firstChild;if(c)react(h._kind,c)},350)},240);return K}

/* ---------- watch where the friend hides, then find it ---------- */
function findStage(el,c){const L=mk('div','layer trav',SEL),bs=c.use.map(k=>el.hides[k]);SEL.insertBefore(L,el.hides[c.use[0]]);let r=0,ans=-1,t=null;
  const n=bs.length,PL=n===2?[[27,72,36],[73,72,36]]:[[17,67,33],[50,80,33],[83,67,33]],PP=n===2?[[27,68,45],[73,68,45]]:[[27,57,42],[73,63,42],[42,84,42]];
  const st={kind:'find',miss:0,lock:true,selfHint:true,
    begin(){tidy(el);Object.values(el.hides).forEach(h=>{h.classList.remove('pk','on')});
      later(()=>{let k=0;for(const n in el.hides)if(!bs.includes(el.hides[n]))away(el.hides[n],k++*70);bs.forEach((b,i)=>put(b,PL[i],PP[i],120+i*90))},150);
      later(round,1050)},
    down(e){const b=e.target.closest('.hid');if(!b||!bs.includes(b))return false;press(b._s);if(st.lock){if(b.classList.contains('on')){react(b._kind,b._ani.firstChild);SFX.giggle(KIND[b._kind].p)}else SFX.tick();return true}const [bx,by]=box(b._k);
      if(b===bs[ans]){st.lock=true;const K=popOut(b,bx,by);buzz(25);later(()=>say('Вот '+K.n+'!'),200);later(()=>{const [ax,ay]=box(b._ani,.5,.2);hearts(ax,ay,8);gCheer()},450);
        r++;if(r>=c.rounds.length)later(stageDone,900);else later(()=>{if(ST!==st)return;b.classList.remove('on');SFX.rustle();later(round,200)},1500)}
      else{st.miss++;wiggle(b._k,500);leaves(bx,by,9,14);SFX.empty();later(()=>{if(ST===st)butterfly(bx,by-5*U())},120);later(()=>{const cb=bs[ans];if(ST===st&&cb&&!st.lock){wiggle(cb._k,700);SFX.rustle()}},800)}
      return true},
    gesture(){if(st.lock||ans<0)return null;const [x,y]=box(bs[ans]._k);return {t:'tap',x,y}},
    hint(){if(st.lock||ans<0)return;const b=bs[ans],[x,y]=box(b._k);wiggle(b._k,700);SFX.rustle();demoTap(x,y);gPoint(x,y)},
    end(){bs.forEach(b=>b.classList.remove('pk'));if(t){t.remove();t=null}later(()=>L.remove(),50)}};
  function round(){if(ST!==st)return;st.lock=true;const kind=c.rounds[r],K=KIND[kind];let a;do{a=Math.floor(Math.random()*n)}while(a===ans);ans=a;
    const b=bs[ans];bs.forEach(b=>b.classList.remove('on','pk'));
    t=piece(L,'deco trv',critter(kind),[50,40,24],[50,37,32]);const t0=t;
    t.animate([{scale:'0'},{scale:'1.15',offset:.6},{scale:'1'}],{duration:380,easing:'ease-out'});SFX.boing(K.p);say(K.N,{soft:true});
    const [tx0,ty0]=box(t);lookAt(tx0,ty0,900);
    later(()=>{if(ST!==st)return;const [tx,ty]=box(t0),[bx,by]=box(b._k,.5,.42),dx=bx-tx,dy=by-ty;lookAt(bx,by,2200);SFX.whoosh();
      const V=(x,y)=>`${x.toFixed(1)}px ${y.toFixed(1)}px`;
      t0.animate([{translate:V(0,0),scale:'1',easing:'ease-out'},{translate:V(0,0),scale:'1.1 .84',offset:.16,easing:'ease-out'},{translate:V(dx*.55,Math.min(0,dy)*.5-13*U()),scale:'.94',offset:.56,easing:'ease-in'},{translate:V(dx,dy),scale:'.62',opacity:1,offset:.93},{translate:V(dx,dy+3*U()),scale:'.5',opacity:0}],{duration:900,fill:'forwards'}).onfinish=()=>{
        t0.remove();if(t===t0)t=null;if(ST!==st)return;fill(b,kind);wiggle(b._k,600);press(b._s);const [x,y]=box(b._k);leaves(x,y,12,17);SFX.rustle();if(c.peek)b.classList.add('pk');st.lock=false;lastAct=Date.now();
        say('Где '+K.n+'?',{soft:true});if(r===0)later(()=>{if(ST===st&&!st.lock)st.hint()},1100)}},800)}
  return st}

/* ---------- feed the friends ---------- */
function feedStage(el){const L=mk('div','layer',SEL),
    who=[['bunny','carrot','#ff9f1c'],['bear','honey','#ffd23f'],['hedgehog','apple','#ff4d6d']],
    FL=[[19,71,30],[50,71,30],[81,71,30]],FP=[[27,48,40],[73,48,40],[50,74,40]],XL=[34,50,66],XP=[20,50,80],words={carrot:'Морковка',honey:'Мёд',apple:'Яблоко'};
  const cloth=piece(L,'deco cloth',CLOTH,[50,88,104],[50,88,94]);cloth.animate([{opacity:0,scale:'.6'},{opacity:1,scale:'1'}],{duration:450,delay:350,easing:'ease-out',fill:'backwards'});
  const homes=who.map(([k,f,color])=>{const p=friend(el,k);if(!p._think)p._think=mk('div','think',p._k);p._think.innerHTML=`<svg viewBox="0 0 60 56"><g fill="#fff"><ellipse cx="33" cy="23" rx="27" ry="24"/><circle cx="10" cy="46" r="5"/><circle cx="4" cy="54" r="3"/></g></svg><div>${FOOD[f]}</div>`;return{p,color,f:[.5,.52],gw:'92%',food:f}});
  const spots=[0,1,2].sort(()=>Math.random()-.5);
  const items=who.map(([k,f],i)=>({p:piece(L,'food',FOOD[f],[XL[spots[i]],85,18],[XP[spots[i]],86,21]),home:homes[i],food:f}));
  items.forEach((it,i)=>it.p.animate([{opacity:0,scale:'.2'},{opacity:1,scale:'1.15',offset:.7},{opacity:1,scale:'1'}],{duration:450,delay:600+i*120,easing:'ease-out',fill:'backwards'}));
  items.sort(()=>Math.random()-.5);
  el._tidy=()=>{dropLayer(L);homes.forEach(h=>h.p.classList.remove('want','chew'))};
  const c={items,homes,choices:2,R:18,landY:0,delay:1300,
    begin(){SEL.classList.add('crowd');el.bare();Object.values(el.hides).forEach((h,i)=>{h.classList.remove('on','pk');away(h,i*60)});homes.forEach((h,i)=>{const p=h.p;p.style.setProperty('--h','17vh');later(()=>{put(p,FL[i],FP[i]);SFX.boing(KIND[p._kind].p);p.classList.add('want')},250+i*160)})},
    onPick(it){say(words[it.food],{soft:true});wiggle(it.home.p._think,600)},
    onWrong(it,h){const p=h.p,hd=p._cr.querySelector('.hd');hd.animate([{transform:'rotate(0)'},{transform:'rotate(-9deg) translateX(-3px)'},{transform:'rotate(9deg) translateX(3px)'},{transform:'rotate(-7deg) translateX(-2px)'},{transform:'rotate(5deg)'},{transform:'rotate(0)'}],{duration:900,easing:'ease-in-out'});SFX.giggle(KIND[p._kind].p);wiggle(p._think,700);
      later(()=>{if(ST===st&&!it.p._ate){hopS(it.home.p._s);wiggle(it.home.p._think,700);it.home.p.classList.add('call');later(()=>it.home.p.classList.remove('call'),1300)}},700)},
    onRight(it,h,x,y){const p=h.p,k=p._kind,cr=[['#ff8a1f','#ffb066'],['#ffc928','#fff3b0'],['#f5333f','#fff3d6']][['carrot','honey','apple'].indexOf(it.food)];it.p._ate=true;it.p.style.pointerEvents='none';c.choices=3;p.classList.remove('want');p.classList.add('chew');say(KIND[k].eats);
      it.p._k.animate([{transform:'scale(1)',opacity:1},{transform:'scale(.95)',offset:.2},{transform:'scale(.72) rotate(-8deg)',offset:.25},{transform:'scale(.72) rotate(-8deg)',offset:.48},{transform:'scale(.45) rotate(8deg)',offset:.54},{transform:'scale(.45) rotate(8deg)',opacity:1,offset:.78},{transform:'scale(0)',opacity:0,offset:.84},{transform:'scale(0)',opacity:0}],{duration:1150,delay:200,fill:'forwards'});
      [400,730,1080].forEach(d=>later(()=>{crunch();const [mx,my]=box(p._k,.5,.53);burst(mx,my,{colors:cr,shapes:['dot'],n:7,r:9,size:1.7,d:600})},d));
      later(()=>{p.classList.remove('chew');react(k,p._k,true);cry(k);const [hx,hy]=box(p._k,.5,.25);hearts(hx,hy,9)},1350)}};
  const st=dragStage(c);
  /* the hand alone: the little star would cover the thought bubble */
  st.hint=()=>{const g=st.gesture(),p=L.querySelector('.cur');if(!g||!p)return;const [[x0,y0],[x1,y1]]=g.pts;demoDrag(x0,y0,x1,y1,p._k.innerHTML,p._k.getBoundingClientRect().width);lookAt(x1,y1,2400);items.forEach(it=>{if(it.p===p)wiggle(it.home.p._think,800)})};
  return st}

/* ---------- pick apples and count them ---------- */
const COUNT=['Один!','Два!','Три!','Четыре!','Пять!'];
function appleStage(el){const L=mk('div','layer',SEL),list=[],slots=[];
  const tree=piece(L,'atree toy',APPLETREE,[50,56,76],[50,49,94]);tree._toy=(x,y)=>{wiggle(tree._k,500);leaves(x,y,7,12);SFX.rustle()};
  const bk=mk('div','bask',tree._k),bb=mk('div','bb',bk,BASK_B);[[30,30],[66,30],[48,18],[22,10],[74,10]].forEach(([x,y],i)=>{const s=mk('div','bs',bk,FOOD.apple);s.style.left=x+'%';s.style.top=y+'%';s.style.zIndex=5-i;slots.push(s)});slots.unshift(...slots.splice(0,3));mk('div','bf',bk,BASK_F);
  [[17,36],[36,17],[50,41],[64,17],[83,36]].forEach(([x,y],i)=>{const p=piece(tree._k,'ap',FOOD.apple,`left:${x}%;top:${y*100/108}%;width:19.5%`);p.style.setProperty('--dl',(-i*.7)+'s');
    T(p,[.5,.55],(ax,ay,n,t)=>{leaves(ax,ay-4*U(),7,11);SFX.pick();const s=slots[n],[sx,sy]=box(s),[x0,y0]=box(t.k),dx=sx-x0,dy=sy-y0,V=(a,b,q='')=>`translate(${a.toFixed(1)}px,${b.toFixed(1)}px) ${q}`;
      p.style.zIndex=6;t.k.animate([{transform:V(0,0),easing:'ease-out'},{transform:V(dx*.12,-3*U(),'rotate(-14deg) scale(1.12)'),offset:.28,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:V(dx,dy,'rotate(30deg) scale(.86)')}],{duration:560,fill:'forwards'}).onfinish=()=>{p.style.opacity=0;s.classList.add('in1');if(!SEL||!SEL.contains(tree))return;
        const [bx,by]=box(bk,.5,.1);jelly(bk);SFX.chime(n);ring(bx,by,'#fff',16);numPop(bx,by-9*U(),n+1);say(COUNT[n]);[a,b].forEach((q,j)=>hop(q._k,j*90,'-12%'))}},()=>{},list)});
  const a=friend(el,'bunny'),b=friend(el,'hedgehog');el._tidy=()=>dropLayer(L);
  /* the hand alone: the little star would sit on the next apple */
  const st=tapStage(list);st.hint=()=>{const t=pick(list.filter(t=>!t.done));if(!t)return;const [x,y]=fpt(t);demoTap(x,y);lookAt(x,y,2400);wiggle(t.k,800)};st.begin=()=>{SEL.classList.add('crowd');el.bare();Object.values(el.hides).forEach((h,i)=>{h.classList.remove('on','pk');away(h,i*60)});
    tree.animate([{opacity:0,transform:'translate(-50%,-30%) scale(.5)'},{opacity:1,transform:'translate(-50%,-52%) scale(1.04)',offset:.7},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],{duration:650,delay:200,easing:'ease-out',fill:'backwards'});SFX.whoosh();
    [a,b].forEach(p=>p.style.setProperty('--h','15vh'));later(()=>{put(a,[13,94,27],[17,95,32]);SFX.boing(1.3)},500);later(()=>{put(b,[87,94,27],[83,95,32]);SFX.boing(1.1)},650)};
  return st}

/* ---------- the act ---------- */
ACTS.bushes={id:'bushes',name:'Прятки',cheer:'Браво!',tint:'#9fe2ff',bg:'linear-gradient(#7fd3ff,#d8f5ff 34%,#f3fbe6 46%)',
 icon:animal('bunny'),
 /* tiptoe up, look around, tiptoe further, found you! */
 music:{bpm:96,wave:'triangle',
  lead:[67,0,72,0, 76,0,72,0, 74,76,77,74, 71,0,67,0,  67,0,72,0, 76,0,79,0, 81,79,77,74, 76,0,0,0,
        81,0,77,0, 72,0,77,0, 79,0,76,0, 72,0,76,0,  74,0,77,76, 74,0,71,0, 72,0,79,0, 72,0,0,0],
  bass:[48,0,55,0, 52,0,55,0, 43,0,50,0, 47,0,50,0,  48,0,55,0, 52,0,55,0, 41,0,43,0, 48,0,55,0,
        41,0,48,0, 45,0,48,0, 48,0,55,0, 52,0,55,0,  43,0,50,0, 47,0,43,0, 48,0,43,0, 48,0,0,0]},
 tell:{dev:['Кто там спрятался?','Смотри, кто прячется!','А теперь три домика!','Накорми друзей!'],simple:['Кто там спрятался?','Найди глазки!','Собери яблоки!']},
 build(el){
  mk('div','',el,woods(2200,1000,{id:'bwl',seed:77,hz:.4,t:1000,sy:478,px:1100,gap:90,n:70})+woods(1200,1600,{id:'bwp',seed:41,hz:.33,t:900,sy:600,px:600,gap:80,n:60}));
  [[7,80,30,24],[17,56,22,55]].forEach(([top,dur,w,o])=>{const c=mk('div','cloud',el,CLOUD);c.style.cssText=`top:${top}%;width:${w}vmin;animation-duration:${dur}s;animation-delay:${-dur*o/100}s`;el.insertBefore(c,el.firstChild)});
  const tl0=piece(el,'deco tree',TREE,[6,60,34],[9,45,46]);piece(el,'deco tree',TREE,[95,57,31],[92,43,41]);
  const owl=piece(tl0._k,'toy actor owl',OWL,'left:74%;top:42%;width:36%');owl._toy=()=>{hop(owl._k,0,'-22%');hoot();say('Сова',{soft:true});owl.classList.add('flapit');later(()=>owl.classList.remove('flapit'),900)};
  el.extra=[[[18,93,15],[13,93,18]],[[67,93,14],[91,96,12]]].map(([l,p],i)=>{const m=piece(el,'toy actor',SHROOMS,l,p);m._toy=(x,y)=>{jelly(m._s);SFX.boing(1.5+i*.3);burst(x,y,{n:8,r:10,colors:['#ff5346','#fff','#ffd0c8'],shapes:['dot'],size:1.8});say('Грибок',{soft:true})};return m});
  el.bare=()=>el.extra.forEach((m,i)=>away(m,i*80));
  el.hides={};el.fr={};
  [['bush','bunny',[17,65],[27,50]],['stump','bear',[40,82],[72,59]],['burrow','hedgehog',[63,65],[29,76]],['grass','fox',[86,81],[72,86]]].forEach(([k,kind,l,q],i)=>{const H=HIDES[k];
   const p=el.hides[k]=piece(el,'hid actor pk '+k,`<svg class="hb" viewBox="0 0 120 90">${H.back}</svg><div class="ani"></div><svg class="hf" viewBox="0 0 120 90">${H.front}<g class="paw"><ellipse cx="42" cy="${H.top+94}" rx="7.500" ry="5.600"/><path d="M39.800 ${H.top+99} v-3.200M44.200 ${H.top+99} v-3.200"/></g></svg>`,[...l,33],[...q,42]);
   p.style.setProperty('--dl',(-i*1.3)+'s');p.style.setProperty('--at',(H.top/.9).toFixed(1)+'%');p._ani=p.querySelector('.ani');fill(p,kind);
   T(p,[.5,.5],(x,y)=>{const K=popOut(p,x,y);later(()=>say(K.N+'!'),200)},
    (x,y)=>{react(p._kind,p._ani.firstChild);cry(p._kind);say(KIND[p._kind].N,{soft:true});const [ax,ay]=box(p._ani,.5,.25);hearts(ax,ay,5)})});
  el.fl=mk('div','layer',el);
 },
 g:[[32,17],[50,17]],
 simple:[el=>findStage(el,{use:['bush','burrow'],rounds:['bunny','hedgehog','fox'],peek:true}),appleStage],
 dev:[el=>findStage(el,{use:['bush','stump'],rounds:['bunny','fox','hedgehog']}),el=>findStage(el,{use:['burrow','grass','stump'],rounds:['bear','bunny','fox']}),feedStage],
 /* a flower grows where the child touches the grass */
 ambient(x,y){if(y<innerHeight*(portrait?.45:.55)){sparkleAt(x,y);return}const s=9*U(),d=mk('i','pt',fx,`<svg viewBox="-8 -8 16 24"><path d="M0 0 Q1 8 0 15" stroke="#3f9d2f" stroke-width="1.800" fill="none" stroke-linecap="round"/>${daisy(0,0,1.1,pick(['#fff','#ffd23f','#ffb3d6','#c9b6ff']))}</svg>`);
  d.style.cssText=`left:${x-s/2}px;top:${y-s}px;width:${s}px;height:${s*1.5}px;transform-origin:50% 95%`;SFX.chime(Math.floor(R(2,8)));
  d.animate([{transform:'scale(0)'},{transform:'scale(1.2,1.3)',offset:.08},{transform:'scale(1)',offset:.14},{transform:'scale(1) rotate(5deg)',offset:.5},{transform:'scale(1) rotate(-4deg)',opacity:1,offset:.85},{transform:'scale(.4)',opacity:0}],{duration:3600,easing:'ease-out'}).onfinish=()=>d.remove()},
 finale(el){tidy(el);el.classList.remove('crowd');el.bare();Object.values(el.hides).forEach(h=>{h.classList.remove('on','pk');away(h)});
  const DL={bunny:[16,96],bear:[39,97],fox:[61,97],hedgehog:[84,96]},DP={bunny:[28,72],bear:[72,72],hedgehog:[28,96],fox:[72,96]};
  ALL.forEach((k,i)=>{const p=friend(el,k);p.style.setProperty('--h','16.5vh');p.style.setProperty('--dl',(i%2?-.45:0)+'s');put(p,[...DL[k],30],[...DP[k],42],i*70);later(()=>p.classList.add('dance'),760+i*40);
    later(()=>react(k,p._k,true),2300+i*170);[900,1700,2700,3500].forEach(d=>later(()=>{const [x,y]=box(p._k,.5,.1);if((d/100+i)%2)hearts(x,y,4);const s=6*U(),n=mk('i','pt',fx,NOTE(pick(PAL)));n.style.cssText=`left:${x-s/2}px;top:${y-s}px;width:${s}px;height:${s*1.15}px`;const q=R(-9,9)*U();
      n.animate([{transform:'translate(0,0) scale(.2)',opacity:0},{transform:`translate(${(q*.4).toFixed(0)}px,${(-6*U()).toFixed(0)}px) scale(1.1) rotate(-10deg)`,opacity:1,offset:.3},{transform:`translate(${q.toFixed(0)}px,${(-24*U()).toFixed(0)}px) scale(.9) rotate(12deg)`,opacity:0}],{duration:1700,easing:'ease-out'}).onfinish=()=>n.remove()},d+i*150))});
  later(()=>SFX.melody(),1500)}
};
})();
