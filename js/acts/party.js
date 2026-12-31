'use strict';
(()=>{
/* ---------- drawings ---------- */
const CC=['#4cc3ff','#5fd068','#ffa62b'];
const NUM=['Один','Два','Три','Четыре','Пять','Шесть'];
const q=v=>v.toFixed(1);
const CANDLE=c=>`<svg viewBox="0 0 30 80"><g class="flame"><ellipse class="gl" cx="15" cy="16" rx="16" ry="19" fill="#ffd23f" opacity=".3"/><g class="fl"><path d="M15 -2 C27 12 25 25 15 30 C5 25 3 12 15 -2Z" fill="#ff9f1c"/><path d="M15 9 C21 17 21 25 15 28 C9 25 9 17 15 9Z" fill="#fff0a0"/></g></g><path d="M15 27 V34" stroke="#3b2547" stroke-width="2.2" stroke-linecap="round"/><path d="M7 37 Q7 32 12 32 H18 Q23 32 23 37 V79 H7Z" fill="${c}"/><path d="M7 45 L23 38 V44 L7 51Z M7 70 L23 63 V69 L7 76Z" fill="#fff" opacity=".85"/><path d="M19 32 Q23 32 23 37 V79 H18.5Z" fill="#1b1040" opacity=".1"/>${face(15,55,13,'#3b2547',false)}</svg>`;

/* the cake: units are 200 x 150, decorations are stored in the same units */
function cakeSvg(){let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;const cols=['#ffd23f','#3a86ff','#3ec46d','#ff4d6d','#9b5de5'];
  const arc=(cx,rx,ry)=>x=>ry*Math.sqrt(Math.max(0,1-((x-cx)/rx)**2));
  /* icing: a lid with drops running down the front */
  const icing=(rx,y,ry,n,len,col,sh)=>{const a=arc(100,rx,ry),r=rx*2/n/4;let x=100+rx,d=`M${100-rx} ${y} A${rx} ${ry} 0 0 1 ${100+rx} ${y}`;
    for(let i=0;i<n;i++){const L=len*(.55+rnd()*.75);d+=` V${q(y+a(x-r)+L)} a${q(r)} ${q(r)} 0 0 1 ${q(-2*r)} 0`;x-=2*r;d+=` V${q(y+a(x-r)+4)} a${q(r)} ${q(r)} 0 0 0 ${q(-2*r)} 0`;x-=2*r}
    return `<path d="${d}Z" fill="${sh}" transform="translate(0 2.2)"/><path d="${d}Z" fill="${col}"/>`};
  const pearls=(rx,y,ry,n,r,col)=>{const a=arc(100,rx,ry);let s='';for(let i=0;i<=n;i++){const x=100-rx+rx*2*i/n;s+=`<circle cx="${q(x)}" cy="${q(y+a(x))}" r="${r}" fill="${col}"/><circle cx="${q(x-r*.3)}" cy="${q(y+a(x)-r*.35)}" r="${q(r*.32)}" fill="#fff"/>`}return s};
  const sprinkle=(rx,y,ry,n)=>{let s='';for(let i=0;i<n;i++){const t=rnd()*6.28,k=Math.sqrt(rnd())*.86,x=100+rx*k*Math.cos(t),yy=y+ry*k*Math.sin(t);s+=`<rect x="${q(x-2.4)}" y="${q(yy-.9)}" width="4.8" height="1.8" rx=".9" fill="${cols[i%5]}" transform="rotate(${q(rnd()*180)} ${q(x)} ${q(yy)})"/>`}return s};
  const tier=(rx,y0,y1,ry,id)=>`<path d="M${100-rx} ${y0} V${y1} A${rx} ${ry} 0 0 0 ${100+rx} ${y1} V${y0}Z" fill="url(#${id})"/><path d="M${100+rx*.62} ${y0} V${q(y1+ry*.78)} Q${100+rx} ${y1+ry*.4} ${100+rx} ${y1} V${y0}Z" fill="#5a1450" opacity=".09"/><path d="M${100-rx+7} ${y0+12} V${y1-6}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>`;
  return `<svg viewBox="0 0 200 150"><defs><linearGradient id="pcA"><stop stop-color="#ce477c"/><stop offset=".25" stop-color="#ffb5ce"/><stop offset=".6" stop-color="#ff86b4"/><stop offset="1" stop-color="#d94a88"/></linearGradient><linearGradient id="pcB"><stop stop-color="#f0a441"/><stop offset=".3" stop-color="#fff1cd"/><stop offset=".62" stop-color="#ffda87"/><stop offset="1" stop-color="#efac49"/></linearGradient></defs>
   <ellipse cx="100" cy="143" rx="99" ry="9.5" fill="#1b1040" opacity=".2"/><ellipse cx="100" cy="138" rx="99" ry="11" fill="#d9ccf5"/><ellipse cx="100" cy="136" rx="99" ry="11" fill="#fff"/><ellipse cx="100" cy="136" rx="91" ry="9" fill="#efe7ff"/>
   ${tier(84,84,130,10,'pcA')}${icing(84,84,10,11,13,'#ffffff','#f3b0d0')}${sprinkle(84,84,9,26)}${pearls(83,131,10,17,4.6,'#fff3fa')}
   ${tier(60,36,82,7.5,'pcB')}${icing(60,36,7.5,8,12,'#ff6fa5','#e0a64a')}${sprinkle(60,36,6.5,16)}${pearls(59,82,7.5,13,4,'#ffe3f0')}
   ${[56,100,144].map(x=>`<ellipse cx="${x}" cy="37.5" rx="11" ry="4.6" fill="#ffd9e8"/><ellipse cx="${x}" cy="36" rx="9" ry="3.8" fill="#fff"/>`).join('')}</svg>`}

const PO='stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"';
const TREATS=[
 {n:'Клубничка',c:'#ff3b5c',s:`<path d="M30 55 C16 48 8 34 11 24 C14 15 24 15 30 18 C36 15 46 15 49 24 C52 34 44 48 30 55Z" fill="#ff3b5c" ${PO}/><path d="M41 18 C50 20 50 30 46 38 C42 46 36 52 30 55 C40 42 44 30 41 18Z" fill="#b3123a" opacity=".25"/><g fill="#ffe08a"><ellipse cx="21" cy="29" rx="1.6" ry="2.4"/><ellipse cx="31" cy="27" rx="1.6" ry="2.4"/><ellipse cx="40" cy="30" rx="1.6" ry="2.4"/><ellipse cx="25" cy="38" rx="1.6" ry="2.4"/><ellipse cx="35" cy="38" rx="1.6" ry="2.4"/><ellipse cx="30" cy="46" rx="1.6" ry="2.4"/></g><path d="M30 20 L16 21 L22 13 L18 7 L27 10 L31 3 L34 10 L43 7 L38 13 L45 21Z" fill="#3ec46d" stroke="#3ec46d" stroke-width="2.5" stroke-linejoin="round"/>`},
 {n:'Вишенка',c:'#e0123f',s:`<g fill="none" stroke-linecap="round"><path d="M19 38 Q22 18 36 9 Q38 24 42 36" stroke="#fff" stroke-width="8"/><path d="M19 38 Q22 18 36 9 Q38 24 42 36" stroke="#2f9e52" stroke-width="3.6"/></g><path d="M36 10 Q46 0 56 8 Q48 18 36 10Z" fill="#4ed07a" ${PO}/><circle cx="18" cy="42" r="12.5" fill="#e0123f" ${PO}/><circle cx="42" cy="42" r="12.5" fill="#f0284f" ${PO}/><circle cx="18" cy="42" r="12.5" fill="#e0123f"/><ellipse cx="14" cy="37" rx="3.4" ry="4.6" fill="#fff" opacity=".7" transform="rotate(30 14 37)"/><ellipse cx="38" cy="37" rx="3.4" ry="4.6" fill="#fff" opacity=".7" transform="rotate(30 38 37)"/>`},
 {n:'Звёздочка',c:'#ffd23f',s:`<path d="${starPath(30,32,25,13)}" fill="#ffc928" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path d="${starPath(30,32,25,13)}" fill="#ffc928" stroke="#ffc928" stroke-width="5" stroke-linejoin="round"/><path d="${starPath(30,32,15,8)}" fill="#ffe680"/>${face(30,34,13,'#8a4b00',false)}`},
 {n:'Шоколадка',c:'#7a4222',s:`<path d="M33 6 C31 20 53 28 53 42 C53 53 42 55 30 55 C18 55 7 53 7 42 C7 28 27 24 27 12 C27 8 31 5 33 6Z" fill="#7a4222" ${PO}/><path d="M31 14 C30 26 14 30 14 42" stroke="#c98a5c" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M12 47 Q30 56 48 47" stroke="#4e2510" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`},
 {n:'Сердечко',c:'#ff4d8d',s:`<path d="M30 54 C14 42 6 34 6 22 A12.5 12.5 0 0 1 30 17 A12.5 12.5 0 0 1 54 22 C54 34 46 42 30 54Z" fill="#e63b9b" ${PO}/><path d="M46 13 C56 24 48 40 30 54 C46 42 54 34 54 22 Q53 15 46 13Z" fill="#7d0f56" opacity=".25"/><ellipse cx="17" cy="20" rx="4.5" ry="6.5" fill="#fff" opacity=".65" transform="rotate(35 17 20)"/>`},
 {n:'Цветочек',c:'#7c6cf0',s:`${[0,72,144,216,288].map(a=>`<circle cx="${q(30+15*Math.sin(a*Math.PI/180))}" cy="${q(30-15*Math.cos(a*Math.PI/180))}" r="11.5" fill="#7c6cf0" ${PO}/>`).join('')}${[0,72,144,216,288].map(a=>`<circle cx="${q(30+15*Math.sin(a*Math.PI/180))}" cy="${q(30-15*Math.cos(a*Math.PI/180))}" r="11.5" fill="#8d7ff5"/><circle cx="${q(30+18*Math.sin(a*Math.PI/180))}" cy="${q(30-18*Math.cos(a*Math.PI/180))}" r="4" fill="#c5bcff"/>`).join('')}<circle cx="30" cy="30" r="8.5" fill="#ffd23f"/><circle cx="27.5" cy="27.5" r="2.4" fill="#fff" opacity=".8"/>`}];
const TSVG=i=>`<svg viewBox="0 0 60 60">${TREATS[i].s}</svg>`;

/* guests: a head from art.js, a body, a party hat and an instrument that appears when the band plays */
const HEADIN=k=>animal(k).replace(/^<svg[^>]*>|<\/svg>$/g,'');
const HAT=(c,c2,x=50,y=36,a=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><g class="hat"><path d="M-15 0 L0 -35 L15 0 Q0 7 -15 0Z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><path d="M-10.6 -10 L-7.4 -17.5 Q2 -13 9.4 -13 L11.8 -7 Q0 -5 -10.6 -10Z M-3.8 -26 L0 -35 L4.6 -24 Q0 -23.5 -3.8 -26Z" fill="${c2}"/><circle cx="0" cy="-37" r="6" fill="#fff"/></g></g>`;
const INS={
 drum:{n:'Барабан',s:`<path d="M26 112 V134 Q50 146 74 134 V112Z" fill="#e8344e"/><path d="M28 134 L37 117 L46 138 L55 118 L64 137 L72 117" stroke="#ffd23f" stroke-width="3" fill="none" stroke-linejoin="round"/><ellipse cx="50" cy="112" rx="25" ry="8" fill="#ffd23f"/><ellipse cx="50" cy="111" rx="21.5" ry="6" fill="#fff"/>`,
   a:(f,s)=>`<g class="pl"><path d="M28 100 L20 112" stroke="${s}" stroke-width="12" stroke-linecap="round"/><path d="M20 111 L42 104" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><circle cx="43" cy="103.5" r="4" fill="#ffe9c7"/><circle cx="19" cy="112" r="8" fill="${f}"/></g><g class="pr"><path d="M72 100 L80 112" stroke="${s}" stroke-width="12" stroke-linecap="round"/><path d="M80 111 L58 104" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><circle cx="57" cy="103.5" r="4" fill="#ffe9c7"/><circle cx="81" cy="112" r="8" fill="${f}"/></g>`},
 maracas:{n:'Маракасы',s:'',a:(f,s)=>{const m=(x,c)=>`<path d="M${x} 88 V70" stroke="#8a5a2b" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="${x}" cy="62" rx="10" ry="12.5" fill="${c}"/><path d="M${x-9.6} 60 Q${x} 66 ${x+9.6} 60" stroke="#fff" stroke-width="3.4" fill="none"/><ellipse cx="${x-3.6}" cy="55" rx="2.4" ry="3.4" fill="#fff" opacity=".7"/>`;
   return `<g class="pl"><path d="M28 103 L10 92" stroke="${s}" stroke-width="12" stroke-linecap="round"/>${m(8,'#ffb01f')}<circle cx="8" cy="89" r="8" fill="${f}"/></g><g class="pr"><path d="M72 103 L90 92" stroke="${s}" stroke-width="12" stroke-linecap="round"/>${m(92,'#35c37a')}<circle cx="92" cy="89" r="8" fill="${f}"/></g>`}},
 guitar:{n:'Гитара',s:'',a:(f,s)=>`<g class="pr"><path d="M56 116 L90 95" stroke="#6b3d1c" stroke-width="7" stroke-linecap="round"/><path d="M86 90 L97 90 L94 100Z" fill="#4e2510" stroke="#4e2510" stroke-width="3" stroke-linejoin="round"/><circle cx="54" cy="115" r="12" fill="#ff8f2e"/><circle cx="39" cy="124" r="16" fill="#ff8f2e"/><circle cx="37" cy="122" r="11" fill="#ffb35c" opacity=".6"/><circle cx="46" cy="120" r="5.5" fill="#5a2c10"/><path d="M34 127 L88 95" stroke="#fff" stroke-width="1.4"/><path d="M72 101 L80 105" stroke="${s}" stroke-width="12" stroke-linecap="round"/><circle cx="79" cy="102" r="7.5" fill="${f}"/></g><g class="pl"><path d="M28 101 L30 116" stroke="${s}" stroke-width="12" stroke-linecap="round"/><circle cx="33" cy="120" r="8" fill="${f}"/></g>`},
 trumpet:{n:'Труба',s:'',a:(f,s)=>`<path d="M28 101 L48 104" stroke="${s}" stroke-width="12" stroke-linecap="round"/><path d="M72 101 L66 100" stroke="${s}" stroke-width="12" stroke-linecap="round"/><g class="pt1"><path d="M46 76 V84" stroke="#e39a00" stroke-width="5" stroke-linecap="round"/><path d="M48 80 H80" stroke="#ffc928" stroke-width="7" stroke-linecap="round"/><rect x="56" y="80" width="18" height="15" rx="7" fill="none" stroke="#ffc928" stroke-width="5"/><path d="M76 76 Q92 76 101 62 V98 Q92 84 76 84Z" fill="#ffc928" stroke="#ffc928" stroke-width="3" stroke-linejoin="round"/><ellipse cx="101" cy="80" rx="4.5" ry="18.5" fill="#e39a00"/><path d="M60 72 V77 M66 72 V77 M72 72 V77" stroke="#fff3b0" stroke-width="4" stroke-linecap="round"/><circle cx="54" cy="92" r="8" fill="${f}"/><circle cx="68" cy="93" r="8" fill="${f}"/></g>`}
};
const GUESTS=[
 {k:'fox',n:'Лисичка',i:'trumpet',c:'#8f6bf2',d:'#6d48d6',h:['#5fd068','#ffffff',50,34,-8,.95],p:.95},
 {k:'bunny',n:'Зайка',i:'maracas',c:'#ff7ab0',d:'#e0528e',h:['#4dd8e6','#ffffff',50,33,0,.82],p:1.25},
 {k:'cat',n:'Кошечка',i:'guitar',c:'#34c38f',d:'#1f9d70',h:['#ff6fb5','#ffe27a',50,34,6,.95],p:1.1},
 {k:'bear',n:'Мишка',i:'drum',c:'#3a86ff',d:'#2563cf',h:['#ffd23f','#ff4d6d',50,34,8,1],p:.72}];
function guestSvg(g){const F=AN[g.k].fur,I=INS[g.i],arm=m=>`<g class="arm ${m?'ar':'al'}"><g ${m?'transform="matrix(-1 0 0 1 100 0)"':''}><path d="M29 102 L21 124" stroke="${g.d}" stroke-width="13" stroke-linecap="round"/><circle cx="20.5" cy="127" r="8.5" fill="${F}"/></g></g>`;
  return `<svg viewBox="0 0 100 140"><path d="M22 230 V114 Q22 86 50 86 Q78 86 78 114 V230Z" fill="${g.c}"/><path d="M36 87 Q50 104 64 87 Q50 82 36 87Z" fill="${F}"/><circle cx="50" cy="106" r="2.6" fill="#fff" opacity=".9"/><circle cx="50" cy="118" r="2.6" fill="#fff" opacity=".9"/><circle cx="50" cy="130" r="2.6" fill="#fff" opacity=".9"/>
   ${arm(0)}${arm(1)}<g class="hd">${HEADIN(g.k)}${HAT(...g.h)}</g><g class="ins">${I.s}${I.a(F,g.d)}</g></svg>`}
/* friends from the gifts: head, shoulders and paws that hold the edge of the box */
const palSvg=(k,c,h)=>`<svg viewBox="0 0 100 100"><path d="M24 150 V108 Q24 86 50 86 Q76 86 76 108 V150Z" fill="${c}"/>${HEADIN(k)}${HAT(...h)}</svg>`;
const paws=k=>`<svg class="paws" viewBox="0 0 100 100"><g fill="${AN[k].fur}"><ellipse cx="29" cy="43" rx="7.5" ry="6.5"/><ellipse cx="71" cy="43" rx="7.5" ry="6.5"/></g></svg>`;
const HEDGE=(()=>{let s='<svg viewBox="0 0 200 90"><g fill="#1f6b62">',f='',l='';for(let i=0;i<9;i++){const x=12+i*22,y=22+(i%2?0:7);s+=`<circle cx="${x}" cy="${y}" r="17"/>`;l+=`<circle cx="${x-3}" cy="${y-2}" r="11"/>`}
  [[14,34,0],[40,18,1],[62,36,2],[86,16,3],[112,30,4],[134,14,0],[158,34,1],[184,22,2]].forEach(([x,y,c])=>{f+=`<g fill="${['#ff8fc8','#ffe27a','#ffffff','#ffb3d1','#8fe3ff'][c]}">${[0,72,144,216,288].map(a=>`<circle cx="${q(x+3.4*Math.sin(a*Math.PI/180))}" cy="${q(y-3.4*Math.cos(a*Math.PI/180))}" r="2.7"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="2" fill="#ffb01f"/>`});
  return s+`<rect y="22" width="200" height="140"/></g><g fill="#2a8272">${l}</g>${f}</svg>`})();
const PAL2=['#ffd23f','#4dd8e6','#ff6fb5','#5fd068','#ff9f1c','#b48bff'];
const NOTE=c=>`<svg viewBox="0 0 30 40"><g stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"><path d="M12 32 V6 L27 2 V11 L16 14 V32Z" fill="${c}"/><ellipse cx="10" cy="32" rx="7.5" ry="6" fill="${c}"/></g></svg>`;
const TREE=`<svg viewBox="0 0 120 170"><rect x="53" y="90" width="14" height="80" rx="5" fill="#2a1450"/><g fill="#3c1f73"><circle cx="60" cy="52" r="42"/><circle cx="30" cy="78" r="29"/><circle cx="90" cy="78" r="29"/></g><g fill="#4d2a8c"><circle cx="50" cy="42" r="26"/><circle cx="84" cy="66" r="15"/><circle cx="26" cy="70" r="14"/></g>${[[30,60],[52,34],[78,48],[64,72],[94,82],[38,88],[72,22],[16,84]].map(([x,y],i)=>`<circle class="lamp" cx="${x}" cy="${y}" r="3.6" fill="${PAL2[i%6]}" style="animation-delay:${-(i*.37).toFixed(2)}s"/>`).join('')}</svg>`;
const MOON=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#fff3c4" opacity=".14"/><circle cx="50" cy="50" r="38" fill="#ffeeb0"/><circle cx="68" cy="34" r="5" fill="#f3d67e" opacity=".7"/><circle cx="32" cy="72" r="4" fill="#f3d67e" opacity=".7"/>${face(50,50,27,'#8a5b1c',false)}</svg>`;

/* ---------- music: an own tune in C, question in bars 1-2, answer in bars 3-4 ---------- */
const TUNE={bpm:104,wave:'triangle',
  lead:[67,0,72,72,76,0,72,0, 77,0,76,74,72,0,69,0, 71,0,74,74,79,0,77,0, 76,0,74,71,72,0,0,0],
  bass:[48,0,55,0,52,0,55,0, 53,0,57,0,53,0,57,0, 43,0,50,0,47,0,50,0, 48,0,43,0,48,0,0,0]};
const HUSH={bpm:84,lead:[],bass:[48,0,0,0,0,0,0,0,55,0,0,0,0,0,0,0]};   /* almost silent while the candles sing */
const GRAND={bpm:116,wave:'triangle',
  lead:[72,0,76,79,84,0,79,76, 77,0,81,81,84,0,81,0, 79,0,83,83,86,0,83,79, 84,0,83,86,84,0,79,0],
  bass:[48,55,52,55,48,55,52,55, 53,57,60,57,53,57,60,57, 43,50,47,50,43,50,47,50, 48,55,43,47,48,0,48,0]};
const CHORD=[[60,64,67],[60,65,69],[59,62,67],[60,64,67]];

/* the band follows the clock of the music, so everybody plays in time */
let bi=0;
function bandHit(i,t=0,m=0){const L=mus&&mus.lead?mus.lead:[];
  if(i==='drum'){const s=m%8;if(s===0||s===4){tone(130,{t,f2:52,d:.2,v:.3})}else if(s===2||s===6)hiss({t,d:.12,v:.14,f:1900,q:.7});else if(s===7)tone(150,{t,f2:80,d:.1,v:.1})}
  else if(i==='maracas')hiss({t,d:.05,v:m%2?.05:.1,f:6200,q:1.2});
  else if(i==='guitar'){if(m%4===2||m%8===0)CHORD[Math.floor(m/8)%4].forEach((n,k)=>tone(midi(n),{t:t+k*.016,d:.32,v:.045,type:'triangle'}))}
  else if(L.length&&L[m%L.length])voice(midi(L[m%L.length]),{t,d:.22,v:.05,lp:900,lp2:2200,q:1,a:.02})}
function bandTick(el){if(!AC||muted||!mus||!musT||AC.state!=='running')return;const st=30/mus.bpm,now=AC.currentTime;if(bi>musI||bi<musI-8)bi=musI;
  for(;bi<musI;bi++){const t=musT-(musI-bi)*st-now;if(t>0)el.guests.forEach(p=>{if(p.classList.contains('play'))bandHit(p._g.i,t,bi)})}}
function solo(i){if(i==='drum')[0,.13,.26,.4].forEach((t,k)=>k%2?hiss({t,d:.12,v:.18,f:1900,q:.7}):tone(130,{t,f2:52,d:.2,v:.3}));
  else if(i==='maracas')for(let k=0;k<6;k++)hiss({t:k*.09,d:.05,v:.16,f:6200,q:1.2});
  else if(i==='guitar')[60,64,67,72,76].forEach((n,k)=>tone(midi(n),{t:k*.05,d:.6,v:.09,type:'triangle'}));
  else [67,72,76].forEach((n,k)=>voice(midi(n),{t:k*.13,d:k===2?.45:.16,v:.09,lp:900,lp2:2400,q:1,a:.02}))}
function notes(p,n=1){const [x,y]=box(p._k,.5,.25);for(let k=0;k<n;k++){const s=R(5,7)*U(),d=part(x+R(-8,8)*U(),y,s,'','',[{transform:'translate(0,0) scale(.2)',opacity:0},{transform:`translate(${q(R(-4,4)*U())}px,${q(-9*U())}px) scale(1) rotate(-12deg)`,opacity:1,offset:.3},{transform:`translate(${q(R(-9,9)*U())}px,${q(-24*U())}px) scale(.9) rotate(14deg)`,opacity:0}],R(1300,1900),k*120,'ease-out',s*1.33);d.innerHTML=NOTE(pick(PAL2))}}

/* ---------- guests' tricks ---------- */
const EO='ease-in-out';
const AL=p=>p._k.querySelector('.al'),AR=p=>p._k.querySelector('.ar');
function applause(ms=900){for(let k=0,t=0;t<ms/1000;k++,t+=R(.05,.1))hiss({t,d:.035,v:R(.05,.13),f:R(1100,2300),q:1.4})}
function clapG(p,n=4){const kf=s=>{const f=[{transform:'rotate(0)'}];for(let i=0;i<n;i++)f.push({transform:`rotate(${s*62}deg)`},{transform:`rotate(${s*34}deg)`});f.push({transform:'rotate(0)'});return f};AL(p).animate(kf(-1),{duration:180*(n*2+1),easing:EO});AR(p).animate(kf(1),{duration:180*(n*2+1),easing:EO})}
function handsUp(p,d=1100){const kf=s=>[{transform:'rotate(0)'},{transform:`rotate(${s*150}deg)`,offset:.2},{transform:`rotate(${s*122}deg)`,offset:.4},{transform:`rotate(${s*150}deg)`,offset:.6},{transform:`rotate(${s*122}deg)`,offset:.8},{transform:'rotate(0)'}];AL(p).animate(kf(1),{duration:d,easing:EO});AR(p).animate(kf(-1),{duration:d,easing:EO});hopS(p._s,0,'-10%')}
function nod(p,d=0){p._k.querySelector('.hd').animate([{transform:'rotate(0)'},{transform:'rotate(-7deg)'},{transform:'rotate(6deg)'},{transform:'rotate(0)'}],{duration:620,delay:d,easing:EO})}
function hatJump(p){p._k.querySelector('.hat').animate([{transform:'translateY(0) rotate(0)'},{transform:'translateY(-26px) rotate(180deg)',offset:.5},{transform:'translateY(0) rotate(360deg)'}],{duration:760,easing:EO});SFX.boing(p._g.p)}
function guestToy(p){const [x,y]=box(p._k,.5,.4),r=p._n=(p._n||0)+1;if(p.classList.contains('play')){solo(p._g.i);notes(p,3);hop(p._k,0,'-9%');return}
  if(r%3===1){handsUp(p);SFX.giggle(p._g.p)}else if(r%3===2){clapG(p,3);applause(600)}else hatJump(p);
  burst(x,y,{colors:HEARTS,shapes:['heart'],n:5,r:13,g:-.4});say(p._g.n,{soft:true})}
function allClap(el,n=3,ms=700){el.guests.forEach((p,i)=>later(()=>{clapG(p,n);nod(p)},i*70));applause(ms)}
function yum(p){const [x,y]=box(p._k,.5,.52);p._k.querySelector('.hd').animate([{transform:'scale(1)'},{transform:'scale(1.06,.92)'},{transform:'scale(.98,1.04)'},{transform:'scale(1.06,.92)'},{transform:'scale(.98,1.04)'},{transform:'scale(1)'}],{duration:760});burst(x,y,{colors:['#fff','#ffc2d6','#ffd97a'],shapes:['dot'],n:8,r:9,size:1.6,d:700});[0,.2,.4].forEach(t=>hiss({t,d:.07,v:.16,f:900,q:1}));say('Ням-ням!',{soft:true})}

/* ---------- candles ---------- */
function light(el){el.halo.style.opacity=.25+.25*el.candles.filter(p=>p.classList.contains('on')&&!p.classList.contains('out')).length}
function blowOut(el,p,x,y){p.classList.add('out');light(el);SFX.puff();for(let k=0;k<7;k++)part(x+R(-1,1)*U(),y,R(2,3.5)*U(),'dot','rgba(255,255,255,.75)',[{transform:'translate(0,0) scale(.5)',opacity:.9},{transform:`translate(${q(R(-3,3)*U())}px,${q(-R(8,14)*U())}px) scale(1.6)`,opacity:0}],R(900,1300),k*60,'ease-out')}
function relight(el,p,x,y){p.classList.remove('out');light(el);burst(x,y,{colors:['#ffd23f','#ff9f1c','#fff3b0'],shapes:['star','dot'],n:12,r:12});SFX.flame(2)}
const flare=(p,s=1.7,d=500)=>p._k.querySelector('.flame').animate([{transform:'scale(1)'},{transform:`scale(${s})`},{transform:'scale(1)'}],{duration:d});

/* ---------- decorating ---------- */
const DW=13.5;                                         /* width of a decoration, % of the cake */
const ZONE=[[25,82,175,130],[48,38,152,82]];           /* where its centre may be, cake units */
const cakeXY=(el,u,v)=>{const r=el.cake.getBoundingClientRect(),h=r.width*.75;return [r.left+u/200*r.width,r.top+v/150*h]};
function onCake(el,x,y){const r=el.cake.getBoundingClientRect(),u=(x-r.left)/r.width*200,v=(y-r.top)/(r.width*.75)*150;let best=null,bd=22;
  ZONE.forEach(([a,b,c,d])=>{const m=Math.min(c,Math.max(a,u)),n=Math.min(d,Math.max(b,v)),e=Math.hypot(m-u,n-v);if(e<bd){bd=e;best=[m,n]}});return best}
function freeSpot(el){let best=[100,108],bd=-1;for(let k=0;k<40;k++){const c=Math.random()<.6?[R(32,168),R(100,124)]:[R(58,142),R(56,72)];
    const d=Math.min(60,...el.decs.concat(el.air).map(o=>Math.hypot(o._u-c[0],(o._v-c[1])*1.2)));if(d>bd){bd=d;best=c}}return best}
function setDec(d,u,v){d._u=u;d._v=v;d.style.left=q(u/2)+'%';d.style.top=(v/1.5).toFixed(1)+'%'}
function addDec(el,i,u,v){const d=mk('div','dec toy',el.cake._k,`<div class="dk">${TSVG(i)}</div>`);d._i=i;d.style.width=DW+'%';d.style.rotate=q(R(-14,14))+'deg';setDec(d,u,v);el.decs.push(d);
  d._toy=()=>{hop(d.firstChild,0,'-45%');SFX.chime(i+2);say(TREATS[i].n,{soft:true})};return d}
const plop=d=>d.firstChild.animate([{transform:'scale(1.5)'},{transform:'scale(.8,1.15)',offset:.35},{transform:'scale(1.15,.88)',offset:.6},{transform:'scale(1)'}],{duration:480,easing:'ease-out'});

function decorateStage(el){let n=0,over=false,next=0;const NEED=6,held=new Map(),trays=[],treats=[];let spot=null;
  const st={kind:'decorate',miss:0,lock:true,selfHint:true,
    begin(){later(()=>{st.lock=false;lastAct=Date.now()},1100);el.classList.add('decor');for(let k=0;k<2;k++){const t=mk('div','tray tray'+k,el);trays.push(t);
        for(let j=0;j<3;j++){const i=k*3+j,b=mk('div','treat',t,`<div class="sq"><div class="k">${TSVG(i)}</div></div>`);b._i=i;b._s=b.firstChild;b._k=b._s.firstChild;treats.push(b);b._s.animate([{transform:'scale(0)'},{transform:'scale(1.2)',offset:.7},{transform:'scale(1)'}],{duration:480,delay:350+i*110,easing:'ease-out',fill:'backwards'});later(()=>SFX.tick(),350+i*110)}}
      later(()=>{if(ST===st&&!held.size&&!n)st.hint()},1700);
      every(()=>{if(ST===st&&!busy&&!held.size&&Date.now()-lastAct>1500)hopS(pick(treats)._s,0,'-16%')},2300)},
    down(e,x,y){const b=e.target.closest('.treat'),d=!b&&e.target.closest('.dec');if(!b&&!d)return false;if(held.has(e.pointerId)||held.size>4)return true;
      if(d){if([...held.values()].some(h=>h.d===d))return true;const [cx,cy]=box(d);held.set(e.pointerId,{d,i:d._i,x,y,ox:cx-x,oy:cy-y,u:d._u,v:d._v,t:Date.now()});d.classList.add('lift');SFX.pick();return true}
      const [cx,cy]=box(b),i=b._i,s=el.cake.offsetWidth*DW/100*1.3,c=mk('div','held',fx,TSVG(i));c.style.width=s+'px';press(b._s);SFX.pick();buzz(12);say(TREATS[i].n,{soft:true});
      const h={c,b,i,x,y,ox:cx-x,oy:cy-y,s,t:Date.now()};held.set(e.pointerId,h);put(h,x,y);c.firstChild.animate([{transform:'scale(.7)'},{transform:'scale(1.15)',offset:.6},{transform:'scale(1)'}],{duration:260});b.classList.add('gone');return true},
    move(e,x,y){const h=held.get(e.pointerId);if(!h)return;lastAct=Date.now();h.m=Math.max(h.m||0,Math.hypot(x-h.x,y-h.y));if(h.d){if(h.m>3*U()){const p=onCake(el,x+h.ox,y+h.oy);if(p)setDec(h.d,...p)}}
      else{put(h,x,y);el.cake.classList.toggle('near',!!onCake(el,h.cx,h.cy))}lookAt(x,y,900)},
    up(e,x,y){const h=held.get(e.pointerId);if(!h)return;held.delete(e.pointerId);if(!held.size)el.cake.classList.remove('near');lastAct=Date.now();
      if(h.d){h.d.classList.remove('lift');if((h.m||0)<3*U())h.d._toy();else{plop(h.d);SFX.boing(1.3)}return}
      h.b.classList.remove('gone');
      if(e.type==='pointercancel'){back(h);return}
      if((h.m||0)<4*U()){fly(h,freeSpot(el));return}                /* a tap: it jumps onto the cake by itself */
      const p=onCake(el,h.cx,h.cy);if(p){land(h,p);return}
      const g=el.guests.find(g=>{const r=g._k.getBoundingClientRect();return h.cx>r.left&&h.cx<r.right&&h.cy>r.top-2*U()&&h.cy<r.bottom});
      if(g){const [gx,gy]=box(g._k,.5,.5);h.c.animate([{transform:tr(h,h.cx,h.cy)},{transform:tr(h,gx,gy)+' scale(.2)'}],{duration:260,fill:'forwards'}).onfinish=()=>h.c.remove();later(()=>yum(g),220);return}
      st.miss++;back(h)},
    dragging:()=>held.size>0,
    relayout(){spot=null;held.forEach(h=>{if(h.d)h.d.classList.remove('lift');else{h.c.remove();h.b.classList.remove('gone')}});held.clear();el.cake.classList.remove('near')},
    gesture(){if(st.lock||over||held.size||!treats.length)return null;if(!spot)spot=freeSpot(el);return {t:'drag',pts:[box(treats[next%6]),cakeXY(el,...spot)]}},
    hint(){const g=st.gesture();if(!g)return;const [[x0,y0],[x1,y1]]=g.pts;demoDrag(x0,y0,x1,y1,TSVG(next%6),el.cake.offsetWidth*DW/100*1.3);gPoint(x1,y1)},
    end(){st.relayout();el.classList.remove('decor');trays.forEach(t=>t.classList.add('bye'))}};
  const tr=(h,x,y)=>`translate(${q(x-h.s/2)}px,${q(y-h.s/2)}px)`;
  function put(h,x,y){h.cx=x+h.ox;h.cy=y+h.oy;h.c.style.transform=tr(h,h.cx,h.cy)}
  function back(h){SFX.boop();const [x,y]=box(h.b);h.c.animate([{transform:tr(h,h.cx,h.cy)},{transform:tr(h,x,y)+' scale(.7)'}],{duration:420,easing:'cubic-bezier(.3,1.2,.5,1)',fill:'forwards'}).onfinish=()=>{h.c.remove();wiggle(h.b._k,450)}}
  function fly(h,p){const [x,y]=cakeXY(el,...p),x0=h.cx,y0=h.cy,kf=[];for(let k=0;k<=10;k++){const t=k/10;kf.push({transform:`${tr(h,x0+(x-x0)*t,y0+(y-y0)*t-Math.sin(t*Math.PI)*16*U())} rotate(${(t*360).toFixed(0)}deg)`})}
    SFX.boing(1.2);h.c.animate(kf,{duration:560,easing:'ease-in-out',fill:'forwards'});const a={_u:p[0],_v:p[1]};el.air.push(a);later(()=>{el.air=el.air.filter(o=>o!==a);land(h,p)},560)}
  function land(h,p){h.c.remove();const d=addDec(el,h.i,...p);plop(d);next=(h.i+1)%6;spot=null;n++;buzz(20);gHop();SFX.pop();SFX.chime(n+1,.08);jelly(el.cake._s);
    const [x,y]=cakeXY(el,...p);ring(x,y,TREATS[h.i].c,12);burst(x,y,{colors:[TREATS[h.i].c,'#fff','#ffd23f'],n:10,r:13,size:1.9,d:800});
    if(n<=NEED){numPop(x,y-10*U(),n);if(n<NEED){const g=el.guests[(n-1)%4];n%2?clapG(g,2):handsUp(g,800)}}
    if(n>=NEED&&!over){over=true;allClap(el,5,1600);el.guests.forEach((g,i)=>later(()=>handsUp(g),1900+i*90));el.pals.forEach(a=>hop(a,200,'-18%'));stageDone()}}
  return st}

/* ---------- finale ---------- */
const RIDE=['hedgehog','pig','panda','chick','fish','star','frog'];
function rider(el,i,x){const w=(portrait?20:17)*U(),k=RIDE[i%RIDE.length],d=mk('div','rider',el.sky,BALLOON(PAL2[i%6])+`<div class="rd">${k==='fish'?FISH('#ff9f1c','#ffd23f',true):k==='star'?STAR_I:animal(k)}</div>`),H=innerHeight;
  d.style.cssText=`width:${w}px;left:${q(x*innerWidth-w/2)}px`;d.animate([{transform:`translate(0,${H}px) rotate(-5deg)`},{transform:`translate(${q(R(2,6)*U())}px,${H*.62}px) rotate(5deg)`},{transform:`translate(${q(R(-6,-2)*U())}px,${H*.25}px) rotate(-5deg)`},{transform:`translate(0,${-w*2.4}px) rotate(5deg)`}],{duration:R(6500,8500),easing:'linear'}).onfinish=()=>d.remove()}
const rx=r=>{const v=portrait?R(.07,.13):R(.05,.32);return r?1-v:v};
function sparks(el,big){el.candles.forEach(p=>{const [x,y]=box(p._k,.5,.12);burst(x,y,{colors:GOLD,shapes:['star','dot'],n:big?7:3,r:big?17:9,size:1.5,d:800,g:.7})})}

ACTS.party={id:'party',name:'Праздник',cheer:'Ура-а-а!',tint:'#5a2a9c',bg:'linear-gradient(#2a1a6e,#5a2a9c 38%,#b0449f 66%,#ff8f8f)',
 icon:GIFT('#3a86ff','#ffd23f'),music:TUNE,
 tell:{dev:['Зажги свечки и открой подарки!','Нажми на сверкающую свечку!','Укрась торт!','Повтори мелодию свечек!'],
  simple:['Зажги свечки и открой подарки!','Задуй свечки!','Собери весёлый оркестр!']},
 build(el){el.decs=[];el.air=[];el.candles=[];el.guests=[];el.pals=[];bi=0;
  for(let i=0;i<22;i++){const s=R(2,4);mk('i','tw',el).style.cssText=`left:${q(R(0,100))}%;top:${q(R(9,48))}%;width:${s}px;height:${s}px;background:${pick(['#fff','#ffe27a','#ffc2d6'])};animation-delay:${-R(0,3)}s`}
  const moon=piece(el,'moon toy',MOON,'');moon._toy=(x,y)=>{hop(moon._k,0,'-14%');SFX.giggle(.8);burst(x,y,{colors:GOLD,shapes:['star'],n:8,r:14});say('Луна',{soft:true})};
  mk('div','hills',el,`<svg viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 90 Q170 10 380 80 T760 60 T1000 80 V200 H0Z" fill="#7c3390"/><path d="M0 130 Q250 70 500 120 T1000 110 V200 H0Z" fill="#5d2a86"/></svg>`);
  piece(el,'tree tree0 deco',TREE,'');piece(el,'tree tree1 deco',TREE,'');
  el.sky=mk('div','sky',el);
  /* lights and flags hang below the buttons */
  const gl=mk('div','garland',el,`<svg viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 0 Q25 20 50 0 Q75 20 100 0" vector-effect="non-scaling-stroke"/></svg>`);
  for(let i=0;i<20;i++){const x=2.5+i*5,t=(x%50)/50,s=mk('i',i%2?'bulb':'flag',gl);s.style.cssText=`left:${x}%;top:${(400*t*(1-t)*.96).toFixed(0)}%;--c:${PAL2[(i>>1)%6]};animation-delay:${(-(i%6)*.3).toFixed(1)}s`}
  ['#ff4d6d','#ffd23f'].forEach((c,i)=>{const b=piece(el,'bal toy bal'+i,BALLOON(c),'');b._toy=(x,y)=>{if(b._off)return;b._off=1;const [bx,by]=box(b._k,.5,.3);SFX.pop();burst(bx,by,{colors:[c,'#fff'],n:18,r:20});b._k.style.opacity=0;later(()=>{b._off=0;b._k.style.opacity=1;b._k.animate([{transform:'scale(0)'},{transform:'scale(1.15)',offset:.7},{transform:'scale(1)'}],{duration:600});SFX.boing(1.1)},2200)}});
  GUESTS.forEach((g,i)=>{const p=piece(el,'guest actor toy guest'+i,guestSvg(g),'');p._g=g;p._toy=()=>guestToy(p);el.guests.push(p)});
  piece(el,'hedge deco',HEDGE,'');
  mk('div','table',el,'<i class="hem"></i>');el.halo=mk('div','halo',el);
  const cake=el.cake=piece(el,'cake toy',cakeSvg(),'');cake._toy=(x,y)=>{jelly(cake._s);SFX.boing(.7);burst(x,y,{colors:['#fff','#ffc2d6','#ff8fb8'],shapes:['dot'],n:7,r:9,size:1.8,d:700});say('Торт',{soft:true})};
  if(mode!=='dev')[[0,48,112],[5,76,116],[2,100,118],[4,126,115],[1,153,111],[3,72,64],[0,100,67],[5,129,63]].forEach(([i,u,v])=>addDec(el,i,u,v));
  CC.forEach((c,i)=>{const p=piece(cake._k,'candle',CANDLE(c),`--x:${28+i*22}%;--y:3.6%;--w:12.4%`);el.candles.push(p);p._c=c;
   T(p,[.5,.2],(x,y,n,t)=>{hop(t.k,0,'-8%');light(el);burst(x,y,{colors:['#ffd23f','#ff9f1c','#fff3b0','#fff'],shapes:['star','dot'],n:16,r:16});ring(x,y,'#ffd23f',14);SFX.flame(n);say('Свечка',{soft:true});nod(el.guests[i])},
    (x,y)=>{flare(p,1.6);burst(x,y,{colors:['#ffd23f','#ff9f1c'],n:8,r:10});SFX.chime(Math.floor(R(4,10)))})});
  [['#3a86ff','#ffd23f','frog','Лягушонок'],['#ff9f1c','#ff4d6d','mouse','Мышонок']].forEach(([c,r,kind,name],i)=>{const p=piece(el,'gift actor gift'+i,`<div class="ani">${palSvg(kind,i?'#5b6ee8':'#ffd23f',[i?'#9b5de5':'#ff6fb5','#ffe27a',50,34,i?-6:6,.85])}</div>${GIFT(c,r)}${paws(kind)}`,'');const ani=p.querySelector('.ani');el.pals.push(ani.firstChild);
   T(p,[.5,.62],(x,y,n,t)=>{t.k.querySelector('.lid').animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${i?10:-10}px,-70px) rotate(${i?160:-160}deg)`,opacity:1,offset:.6},{transform:`translate(${i?16:-16}px,-110px) rotate(${i?260:-260}deg)`,opacity:0}],{duration:900,easing:'cubic-bezier(.2,.8,.4,1)',fill:'forwards'});
     burst(x,y-4*U(),{shapes:['rect','star','dot'],n:28,r:26});SFX.pop();say(name,{soft:true});allClap(el,2,500);later(()=>{SFX.boing(i?1.2:.9);const [ax,ay]=box(ani,.5,.4);ring(ax,ay,'#fff',16)},350)},
    ()=>{hop(ani.firstChild,0,'-20%');SFX.giggle(i?1.2:.9);const [ax,ay]=box(ani,.5,.3);burst(ax,ay,{colors:HEARTS,shapes:['heart'],n:5,r:10,g:-.3})})});
  light(el);every(()=>bandTick(el),90);
  every(()=>{const b=el.guests.filter(p=>p.classList.contains('play'));if(b.length)notes(pick(b))},620);
 },
 g:[[31,21],[50,13]],
 ambient(x,y){sparkleAt(x,y);if(y<innerHeight*.5){burst(x,y,{colors:PAL2,shapes:['star','dot'],n:10,r:14,d:900});SFX.chime(Math.floor(R(0,8)))}},
 simple:[
  el=>tapStage(el.candles.map((p,i)=>{const t=T(p,[.5,.2],(x,y,n)=>{blowOut(el,p,x,y);SFX.chime(n+4);numPop(x,y-7*U(),n+1);say(NUM[n]);clapG(el.guests[i],2)},(x,y)=>{p.classList.contains('out')?relight(el,p,x,y):blowOut(el,p,x,y)},[]);t.cls='out';return t})),
  el=>tapStage(el.guests.map(p=>{const t=T(p,[.5,.42],(x,y)=>{solo(p._g.i);notes(p,4);hop(p._k,0,'-10%');ring(x,y,'#fff',20);burst(x,y,{colors:[p._g.c,'#fff','#ffd23f'],n:14,r:18});say(INS[p._g.i].n,{soft:true})},()=>guestToy(p),[]);t.cls='play';return t}))],
 dev:[
  el=>orderStage({list:el.candles,count:6,f:[.5,.2],
   onActive:p=>{const [x,y]=box(p._k,.5,.2);ring(x,y,'#fff',16,800);burst(x,y-4*U(),{colors:GOLD,shapes:['star'],n:8,r:9,size:2,d:800});SFX.sparkle()},
   onRight:(p,x,y,i)=>{if(p.classList.contains('out'))relight(el,p,x,y);else blowOut(el,p,x,y);numPop(x,y-7*U(),i+1);say(NUM[i]);SFX.note(i);i%2?clapG(el.guests[i%4],2):handsUp(el.guests[i%4],800);if(i===5)allClap(el,3,900)},
   onWrong:p=>{wiggle(p._k,450);flare(p,1.4,400);SFX.boop()}}),
  decorateStage,
  el=>simonStage({list:el.candles,f:[.5,.2],rounds:[2,2,3],begin(){musicPlay(HUSH);el.candles.forEach(p=>p.classList.remove('out'));light(el)},
   flash:(p,i)=>{const [x,y]=box(p._k,.5,.2);hop(p._k,0,'-12%');flare(p,1.8);ring(x,y,p._c,20,700);burst(x,y,{colors:[p._c,'#fff','#ffd23f'],n:10,r:12,size:1.8,d:700});SFX.note(i);nod(el.guests[[0,1,3][i]])}})],
 finale(el){el.classList.add('fin');el.candles.forEach(c=>c.classList.remove('out'));light(el);musicPlay(GRAND);bi=0;applause(2600);
  el.candles.forEach((c,i)=>later(()=>flare(c,1.9,600),i*150));
  el.guests.forEach((p,i)=>{handsUp(p,900);later(()=>{p.classList.add('play');solo(p._g.i);notes(p,3);hop(p._k,0,'-10%')},900+i*260)});
  el.decs.forEach((d,i)=>later(()=>hop(d.firstChild,0,'-50%'),700+i*110));
  for(let k=0;k<13;k++)later(()=>firework(R(.1,.9)*innerWidth,R(.13,.42)*innerHeight),400+k*430);
  for(let k=0;k<16;k++)later(()=>sparks(el,true),700+k*280);
  RIDE.forEach((_,k)=>later(()=>rider(el,k,rx(k%2)),500+k*750));
  later(()=>riseBalloons(8),1800);later(()=>rain(60),3000);later(()=>say('Вот это праздник!'),3300);
  /* and the party goes on until the child leaves */
  later(()=>{let k=0;every(()=>{k++;sparks(el);if(k%2)rider(el,k,rx(k%4>1));if(k%3===0)firework(R(.1,.9)*innerWidth,R(.14,.4)*innerHeight);const p=pick(el.guests);hop(p._k,0,'-8%');el.pals.forEach(a=>hop(a,R(0,300),'-16%'))},1900)},7000)}
};
})();
