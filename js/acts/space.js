'use strict';
(()=>{
/* ---------- drawings ---------- */
const inner=svg=>svg.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
const INK='#2b1d52';
/* gradients and clips live in one hidden svg inside the scene, so the hint ghost can use them too */
const DEFS=`<svg width="0" height="0" style="position:absolute"><defs>
<radialGradient id="spSh" cx=".34" cy=".3" r=".78"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#1b0f4a" stop-opacity="0"/><stop offset="1" stop-color="#1b0f4a" stop-opacity=".42"/></radialGradient>
<radialGradient id="spSun"><stop offset="0" stop-color="#fff3a6"/><stop offset=".7" stop-color="#ffd23f"/><stop offset="1" stop-color="#ffae2b"/></radialGradient>
<linearGradient id="spHull"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f3ecff"/><stop offset="1" stop-color="#c9b8ee"/></linearGradient>
<clipPath id="spBall"><circle cx="50" cy="50" r="36"/></clipPath><clipPath id="spWin"><circle cx="50" cy="97" r="17"/></clipPath>
<clipPath id="spBack"><rect x="-90" y="-90" width="180" height="90"/></clipPath><clipPath id="spFront"><rect x="-90" y="0" width="180" height="90"/></clipPath>
</defs></svg>`;
const eb=(x,y,r)=>`<g class="bl"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><g class="eye" data-m="${(r*.38).toFixed(1)}"><circle cx="${x}" cy="${y}" r="${(r*.56).toFixed(1)}" fill="${INK}"/><circle cx="${(x+r*.2).toFixed(1)}" cy="${(y-r*.22).toFixed(1)}" r="${(r*.2).toFixed(1)}" fill="#fff"/></g></g>`;
const grin=(x,y,w)=>`<path d="M${x-w} ${y} Q${x} ${y+w*1.5} ${x+w} ${y}Z" fill="#7a1f4d" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
const blush=(a,b,y)=>`<g fill="#ff5d8f" opacity=".4"><circle cx="${a}" cy="${y}" r="5"/><circle cx="${b}" cy="${y}" r="5"/></g>`;
const horn=(x,y,x2,y2,c,b)=>`<path d="M${x} ${y} Q${(x+x2)/2} ${y2+6} ${x2} ${y2}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="6" fill="${b}"/>`;
const blob=c=>`<path d="M50 24 C76 24 85 50 83 74 C82 91 74 96 66 91 C60 87 56 96 50 96 C44 96 40 87 34 91 C26 96 18 91 17 74 C15 50 24 24 50 24Z" fill="${c}"/><ellipse cx="50" cy="80" rx="20" ry="10" fill="#fff" opacity=".22"/><ellipse cx="34" cy="38" rx="8" ry="5" fill="#fff" opacity=".45" transform="rotate(-35 34 38)"/>`;
const AL=[
  horn(50,28,50,7,'#6fc52e','#ffd84a')+blob('#9be84a')+eb(50,50,15)+blush(28,72,67)+grin(50,69,9),
  horn(36,30,26,10,'#e25fae','#fff3b0')+horn(64,30,74,10,'#e25fae','#fff3b0')+blob('#ff8fd0')+eb(32,52,8.5)+eb(50,45,10)+eb(68,52,8.5)+grin(50,67,8),
  horn(40,30,36,8,'#eda91c','#ff6b6b')+horn(60,30,64,8,'#eda91c','#ff6b6b')+blob('#ffd84a')+eb(37,52,10.5)+eb(63,52,10.5)+blush(26,74,66)+grin(50,66,8),
  `<path d="M28 40 L20 12 L44 28Z M72 40 L80 12 L56 28Z" fill="#fff3d0" stroke="#fff3d0" stroke-width="4" stroke-linejoin="round"/>`+blob('#ff9d4a')+eb(38,50,11)+eb(62,50,11)+grin(50,67,10)+`<path d="M44 68 l3 6 l3 -6Z M52 68 l3 6 l3 -6Z" fill="#fff"/>`,
  `<path d="M34 34 V16 M66 34 V16" stroke="#9f73ee" stroke-width="7" stroke-linecap="round"/>`+blob('#c9a2ff')+eb(34,18,12)+eb(66,18,12)+blush(30,70,56)+grin(50,54,11)];
const ALIEN=k=>`<svg viewBox="0 0 100 100">${AL[k%5]}</svg>`;
const UFO=(k,c='#ff6fb5')=>`<svg viewBox="0 0 100 100"><path d="M22 54 A28 30 0 0 1 78 54Z" fill="#d6fbff" opacity=".5"/><g transform="translate(26 16) scale(.48)">${AL[k%5]}</g><path d="M22 54 A28 30 0 0 1 78 54Z" fill="#9ff0ff" opacity=".25" stroke="#fff" stroke-width="2.5"/><path d="M34 36 Q38 29 45 27" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><ellipse cx="50" cy="75" rx="22" ry="7" fill="#5b3cc4"/><ellipse cx="50" cy="63" rx="47" ry="15" fill="${c}"/><path d="M3 63 A47 15 0 0 0 97 63 A47 10 0 0 1 3 63Z" fill="#1b0f4a" opacity=".22"/><ellipse cx="50" cy="55" rx="30" ry="5.5" fill="#fff" opacity=".35"/><g class="lamps" fill="#fff3a6"><circle cx="16" cy="65" r="4"/><circle cx="33" cy="70" r="4.4"/><circle cx="50" cy="72" r="4.6"/><circle cx="67" cy="70" r="4.4"/><circle cx="84" cy="65" r="4"/></g></svg>`;
const BUB=(g,s=.72,y=14)=>`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#bff6ff" opacity=".22"/><g transform="translate(${50-50*s} ${y}) scale(${s})">${g}</g><circle cx="50" cy="50" r="46" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/><ellipse cx="29" cy="27" rx="11" ry="6" fill="#fff" opacity=".75" transform="rotate(-38 29 27)"/></svg>`;

/* planets: 100x100, the ball is r 36 in the middle */
const ball=(name,mid,fc)=>`${paint(name,13,13,74)}<g clip-path="url(#spBall)" opacity=".19">${mid}</g><path d="M20 34 A34 34 0 0 1 46 16 M51 16 L53 16" stroke="#fff" stroke-width="2.5" opacity=".47" stroke-linecap="round" fill="none"/><circle class="shade" cx="50" cy="50" r="36.4" fill="#152457"/><ellipse cx="50" cy="53" rx="24" ry="16" fill="url(#faceLight)"/>${fc}`;
const RING=`<g class="rs"><circle r="53" fill="none" stroke="#ffeab5" stroke-width="13"/><circle r="53" fill="none" stroke="#ff9fc0" stroke-width="13" stroke-dasharray="34 21.5"/><circle r="42" fill="none" stroke="#c58bff" stroke-width="5" stroke-dasharray="40 4"/></g>`;
const ringHalf=s=>`<g transform="translate(50 54) rotate(-14) scale(1 .3)" clip-path="url(#${s})">${RING}</g>`;
const crater=(x,y,r,c)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r*.8).toFixed(1)}" fill="${c}"/>`;
const WHALE=`<g class="whale"><g transform="translate(35 0)"><path d="M0 14 C0 4 10 0 19 1 C28 2 33 8 33 14 C33 20 25 22 16 22 C6 22 0 20 0 14Z" fill="#4d7dff"/><path d="M8 19 C16 23 28 22 32 16 C32 21 24 23 16 22 C12 22 9 21 8 19Z" fill="#d6ecff"/><path d="M2 12 C-4 11 -8 6 -7 1 C-3 2 -1 4 0 7 C2 3 5 2 8 2 C7 7 5 10 2 12Z" fill="#3a63e0"/><circle cx="25" cy="10" r="2" fill="${INK}"/><path d="M20 -1 q-4 -7 -8 -4 M20 -1 q4 -7 8 -4" stroke="#dff8ff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g></g>`;
const PLANETS={
  saturn:{name:'Сатурн',svg:ringHalf('spBack')+ball('saturn',`<path d="M8 34 Q50 46 92 34 V44 Q50 56 8 44Z" fill="#ffb02e"/><path d="M8 70 Q50 84 92 70 V96 H8Z" fill="#f79a2a"/>`,face(50,45,26,INK))+ringHalf('spFront'),
    act(p,x,y){p.querySelectorAll('.rs').forEach(r=>r.animate([{transform:'rotate(0)'},{transform:'rotate(1080deg)'}],{duration:1900,easing:'cubic-bezier(.2,.6,.3,1)'}));wiggle(p._k,900);[0,2,4,6,8].forEach((s,k)=>tone(N[s],{t:k*.07,d:.4,v:.09}));burst(x,y,{colors:['#ffeab5','#ff9fc0','#fff'],shapes:['dot','star'],n:14,r:26,g:0})}},
  mars:{name:'Марс',svg:`<g class="pal"><g transform="translate(27 -18) scale(.46)">${AL[0]}</g></g>`+ball('mars',crater(28,34,7,'#d94b3d')+crater(74,64,9,'#d94b3d')+crater(36,78,6,'#d94b3d')+crater(66,26,4,'#d94b3d'),face(50,52,26,INK)),
    act(p){const a=p.querySelector('.pal');a.animate([{transform:'translateY(38px) scale(.7)'},{transform:'translateY(-12px)',offset:.35},{transform:'translateY(4px)',offset:.55},{transform:'translateY(-7px)',offset:.75},{transform:'none'}],{duration:1100,easing:'ease-out'});SFX.boing(1.4);later(()=>SFX.giggle(1.3),250)}},
  jupiter:{name:'Юпитер',svg:ball('jupiter',`<g class="strp"><path d="M-40 22 q15 -5 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V34 q-15 5 -30 0 t-30 0 t-30 0 t-30 0 t-30 0 t-30 0Z" fill="#f39a55"/><path d="M-40 62 q15 -5 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V73 q-15 5 -30 0 t-30 0 t-30 0 t-30 0 t-30 0 t-30 0Z" fill="#e2744a"/><path d="M-40 80 q15 -4 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V92 H-40Z" fill="#f7b77c"/><ellipse cx="72" cy="68" rx="9" ry="5.5" fill="#ff5a4f"/><ellipse cx="12" cy="68" rx="9" ry="5.5" fill="#ff5a4f"/></g>`,face(50,48,26,INK)),
    act(p){p._k.animate([{transform:'none'},{transform:'scale(1.22,.8) rotate(-7deg)'},{transform:'scale(.84,1.18) rotate(6deg)'},{transform:'scale(1.15,.87) rotate(-5deg)'},{transform:'scale(.92,1.08) rotate(3deg)'},{transform:'scale(1.05,.96)'},{transform:'none'}],{duration:1500,easing:'ease-in-out'});SFX.boing(.7);later(()=>SFX.boing(.9),320);later(()=>SFX.boing(1.1),640)}},
  venus:{name:'Венера',svg:`<path d="M29 24 L40 1 Q50 6 60 1 L71 24 Q50 36 29 24Z" fill="#a52f9d"/><ellipse class="lava" cx="50" cy="2.5" rx="10.5" ry="3.6" fill="#ffe14d"/><path class="lava" d="M42 4 q2 10 5 5 q3 12 6 2 q3 7 5 -7Z" fill="#ffe14d"/>`+ball('venus',`<path d="M10 62 Q30 52 50 64 T94 58 V96 H10Z" fill="#c23fa9"/><circle cx="30" cy="30" r="5" fill="#f58fdb"/><circle cx="73" cy="37" r="4" fill="#f58fdb"/><circle cx="66" cy="78" r="5" fill="#e65fc4"/>`,face(50,51,26,INK)),
    act(p){hopS(p._k,0,'-6%');hiss({d:1,v:.35,f:180,f2:420,q:.6,a:.1});erupt(p,20);later(()=>erupt(p,12),420);[3,5,7,9].forEach((s,k)=>tone(N[s],{t:.15+k*.1,d:.5,v:.08,type:'triangle'}))}},
  earth:{name:'Земля',svg:WHALE+ball('earth',`<path d="M16 34 C24 18 42 14 48 22 C54 30 42 34 40 42 C38 50 26 50 20 46Z M58 60 C66 52 82 54 86 62 C88 72 74 86 66 82 C58 78 52 68 58 60Z M66 18 C74 18 84 28 82 34 C76 36 64 28 66 18Z M24 70 C32 66 40 74 36 82 C30 86 22 78 24 70Z" fill="#4fd06a"/><g class="cl" fill="#fff" opacity=".8"><path d="M4 30 h20 a5 5 0 0 0 -4 -9 a7 7 0 0 0 -12 0 a5 5 0 0 0 -4 9Z M62 82 h22 a5 5 0 0 0 -4 -9 a7 7 0 0 0 -13 0 a5 5 0 0 0 -5 9Z M96 40 h20 a5 5 0 0 0 -4 -9 a7 7 0 0 0 -12 0 a5 5 0 0 0 -4 9Z"/></g>`,face(50,50,26,INK)),
    act(p,x,y){const w=p.querySelector('.whale');w.animate([{transform:'translate(-26px,34px) rotate(-60deg)',opacity:1},{transform:'translate(-16px,-3px) rotate(-32deg)',offset:.28},{transform:'translate(0,-13px) rotate(0)',offset:.5},{transform:'translate(20px,-1px) rotate(34deg)',offset:.72},{transform:'translate(32px,36px) rotate(66deg)',opacity:1}],{duration:1700,easing:'linear'});SFX.bubble();hiss({t:.1,d:.5,v:.16,f:700,f2:2400,q:.6});voice(180,{t:.35,d:.9,f2:330,type:'sine',v:.14,lp:900});burst(x,y-9*U(),{colors:['#dff8ff','#8fd8ff'],shapes:['dot'],n:10,r:14})}}
};
const PSVG=k=>`<svg viewBox="0 0 100 100">${PLANETS[k].svg}</svg>`;
function erupt(p,n){const [x,y]=box(p._k,.5,.03);for(let i=0;i<n;i++){const dx=R(-15,15)*U(),up=R(10,24)*U();part(x,y,R(2.4,4.4)*U(),'star',pick(GOLD.concat('#ff9fe0')),[{transform:'translate(0,0) scale(.3)',opacity:1},{transform:`translate(${dx*.6}px,${-up}px) scale(1) rotate(160deg)`,opacity:1,offset:.45,easing:'ease-in'},{transform:`translate(${dx}px,${R(2,10)*U()}px) scale(.5) rotate(320deg)`,opacity:0}],R(1000,1600),i*22)}}
const SUN=`<svg viewBox="0 0 100 100"><g class="rays">${Array.from({length:12},(_,i)=>`<path d="M44 12 Q50 -6 56 12Z" fill="${i%2?'#ff9f43':'#ffd84a'}" stroke="${i%2?'#ff9f43':'#ffd84a'}" stroke-width="3" stroke-linejoin="round" transform="rotate(${i*30} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="36" fill="url(#spSun)"/>${face(50,51,25,'#7a3b00',false)}</svg>`;

/* the rocket: 100x192, three parts */
const RK={
  fins:{y:132,x:0,w:100,h:60,out:'M24 134 H76 C94 146 99 168 97 189 L74 174 L70 182 H30 L26 174 L3 189 C1 168 6 146 24 134Z',
    art:`<path d="M27 134 C6 146 1 168 3 189 L32 169Z M73 134 C94 146 99 168 97 189 L68 169Z" fill="#ff5a6e"/><path d="M73 134 C94 146 99 168 97 189 L88 183 C90 164 86 148 73 139Z" fill="#c9304f" opacity=".55"/><path d="M34 158 H66 L71 181 H29Z" fill="#5b4b9a"/><path d="M31 172 H69 L71 181 H29Z" fill="#43357c"/><path d="M22 134 H78 L71 161 H29Z" fill="#ffc53d"/><path d="M64 134 H78 L71 161 H60Z" fill="#e59a12" opacity=".5"/><circle cx="50" cy="147" r="5" fill="#fff3b0"/>`},
  body:{y:62,x:14,w:72,h:72,out:'M20 64 H80 C85 88 85 110 79 133 H21 C15 110 15 88 20 64Z',
    art:`<path d="M20 62 H80 C85 88 85 110 79 134 H21 C15 110 15 88 20 62Z" fill="url(#spHull)"/><path d="M20 62 H80 L81.5 70 H18.5Z M19 126 H81 L79 134 H21Z" fill="#16b8a6"/><circle cx="50" cy="97" r="23" fill="#ffc53d"/><circle cx="50" cy="97" r="17" fill="#2c6fae"/><g class="crew" clip-path="url(#spWin)"><rect x="30" y="77" width="40" height="40" fill="#8fe9ff"/><g transform="translate(28.5 77) scale(.43)">${inner(animal('bunny'))}</g></g><path d="M38 90 Q41 83 48 82" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".9"/><g fill="#16b8a6" opacity=".55"><circle cx="24" cy="78" r="1.8"/><circle cx="24" cy="116" r="1.8"/><circle cx="76" cy="78" r="1.8"/><circle cx="76" cy="116" r="1.8"/></g>`},
  nose:{y:-6,x:16,w:68,h:70,out:'M50 2 C68 14 79 38 80 63 H20 C21 38 32 14 50 2Z',
    art:`<circle cx="50" cy="3" r="7" fill="#ffd84a"/><path d="M50 4 C67 14 79 38 80 63 H20 C21 38 33 14 50 4Z" fill="#ff5a6e"/><path d="M50 4 C67 14 79 38 80 63 H66 C66 38 60 16 50 4Z" fill="#c9304f" opacity=".5"/><path d="M29 44 Q32 30 40 21" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".65"/><path d="${starPath(51,45,10,4.6)}" fill="#fff3b0" stroke="#fff3b0" stroke-width="2.5" stroke-linejoin="round"/>`}};
const PARTS=['fins','body','nose'];
const partVB=k=>`viewBox="${RK[k].x} ${RK[k].y} ${RK[k].w} ${RK[k].h}"`;
const PART=k=>`<svg ${partVB(k)}>${RK[k].art}</svg>`;
const FLAME=`<g class="flame"><g class="flk"><path d="M30 180 C24 208 40 226 50 246 C60 226 76 208 70 180Z" fill="#ff7a2f"/><path d="M36 180 C32 202 44 214 50 228 C56 214 68 202 64 180Z" fill="#ffd23f"/><path d="M42 180 C40 194 47 202 50 210 C53 202 60 194 58 180Z" fill="#fff8d6"/></g></g>`;
const ROCKET=`<svg viewBox="0 0 100 192">${FLAME}${PARTS.map(k=>RK[k].art).join('')}</svg>`;
const ASTRO=k=>`<svg viewBox="0 0 100 130"><rect x="22" y="78" width="16" height="30" rx="8" fill="#dcd2f5" transform="rotate(24 30 80)"/><rect x="62" y="78" width="16" height="30" rx="8" fill="#dcd2f5" transform="rotate(-24 70 80)"/><rect x="32" y="104" width="15" height="24" rx="7" fill="#dcd2f5"/><rect x="53" y="104" width="15" height="24" rx="7" fill="#dcd2f5"/><rect x="28" y="74" width="44" height="42" rx="17" fill="#fff"/><rect x="38" y="90" width="24" height="14" rx="5" fill="#16b8a6"/><circle cx="45" cy="97" r="3" fill="#ffd84a"/><circle cx="55" cy="97" r="3" fill="#ff5a6e"/><circle cx="50" cy="44" r="40" fill="#bff6ff" opacity=".3"/><g transform="translate(9 0) scale(.82)">${inner(animal(k))}</g><circle cx="50" cy="44" r="40" fill="none" stroke="#fff" stroke-width="4"/><path d="M20 34 Q26 18 40 12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></svg>`;

const BASE=`<svg viewBox="0 0 160 110"><path d="M120 60 V22" stroke="#e8dcff" stroke-width="5" stroke-linecap="round"/><path d="M106 12 Q112 34 134 30Z" fill="#fff"/><circle class="blip" cx="124" cy="14" r="5" fill="#ff5a6e"/><rect x="92" y="60" width="54" height="42" rx="12" fill="#e8dcff"/><rect x="92" y="60" width="54" height="12" rx="6" fill="#16b8a6"/><circle cx="119" cy="86" r="9" fill="#ffe27a" stroke="#b79df0" stroke-width="4"/><path d="M8 92 A46 50 0 0 1 100 92Z" fill="#b9fbff" opacity=".4"/><g class="res"><g transform="translate(26 40) scale(.56)">${AL[4]}</g></g><path d="M8 92 A46 50 0 0 1 100 92Z" fill="#9ff0ff" opacity=".22" stroke="#fff" stroke-width="3.5"/><path d="M22 70 Q28 56 42 50" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><rect x="2" y="90" width="104" height="14" rx="7" fill="#ffc53d"/><path d="M12 97 h84" stroke="#e59a12" stroke-width="3" stroke-dasharray="8 8" stroke-linecap="round"/></svg>`;
/* ground of a world: the horizon is curved, sides are cropped in portrait */
const pit=(x,y,r,a,b)=>`<ellipse cx="${x}" cy="${y+r*.1}" rx="${r*1.14}" ry="${r*.42}" fill="${b}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.32}" fill="${a}"/>`;
const LAND=(c,lite,dark,pits,extra='')=>`<svg class="grd" viewBox="0 0 1000 300" preserveAspectRatio="xMidYMin slice"><path d="M-60 66 Q500 -50 1060 66 V300 H-60Z" fill="${lite}"/><path d="M-60 78 Q500 -38 1060 78 V300 H-60Z" fill="${c}"/><path d="M-60 170 Q240 110 520 150 T1060 140 V300 H-60Z" fill="${dark}" opacity=".45"/>${pits.map(([x,y,r])=>pit(x,y,r,dark,lite)).join('')}${extra}</svg><div class="pad"></div>`;
const LANDS={
  home:()=>LAND('#8a5fe0','#b993ff','#5f38b8',[[90,86,34],[330,64,26],[655,54,20],[735,104,38],[930,80,30],[420,190,46],[640,240,40],[270,250,30]]),
  moon:()=>LAND('#f1e8c4','#fffbe6','#cbbd8c',[[70,92,34],[290,56,24],[380,120,34],[560,100,18],[860,96,34],[960,84,20],[340,220,44],[600,230,36]],face(710,74,44,'#6b5a2c',false)),
  mars:()=>LAND('#ff7f57','#ffb18c','#c9432f',[[120,86,36],[350,58,24],[600,96,28],[880,92,36],[420,190,40],[640,220,44],[260,150,20]])};

/* ---------- the stage set ---------- */
function show(e,on,d=600,from='scale(.9)'){if(!e||e._off===!on)return;e._off=!on;e.getAnimations().forEach(a=>a._sh&&a.cancel());if(on)e.style.display='';
  const a=e.animate(on?[{opacity:0,transform:from},{opacity:1,transform:'none'}]:[{opacity:1,transform:'none'},{opacity:0,transform:from}],{duration:d,easing:'ease-in-out'});a._sh=1;if(!on)a.onfinish=()=>{e.style.display='none'}}
function mkLand(el,k){const d=mk('div','land '+k,el.ground,LANDS[k]());
  const who=(html,L,P,snd)=>{const p=piece(d,'who toy actor',html,L,P);p._toy=()=>{hop(p._k,0,'-22%');snd?snd():SFX.giggle(R(.9,1.4))};return p};
  d._who=k==='home'?[]:k==='moon'?[who(ASTRO('mouse'),[27,18,17],[16,24,20]),who(ASTRO('cat'),[85,44,17],[86,76,20])]:[who(ALIEN(2),[25,20,17],[15,26,20]),who(ALIEN(3),[75,18,17],[85,24,20]),who(ALIEN(1),[90,52,15],[72,72,17])];
  if(k==='home'){const b=piece(d,'base toy actor',BASE,[14.8,14,31],[16.5,39,30]);b._toy=()=>{b.querySelector('.res').animate([{transform:'translateY(0)'},{transform:'translateY(-34px)',offset:.35},{transform:'translateY(0)',offset:.7},{transform:'translateY(-12px)',offset:.85},{transform:'none'}],{duration:1100,easing:'ease-out'});SFX.giggle(1.2);say('Привет!',{soft:true})};d._who.push(b)}
  return d}
/* one rocket for the whole act: outlines to fill, or ready to fly */
function mkRocket(el,ready){let p=el.rk;
  if(!p){p=el.rk=piece(el,'rk actor',PARTS.map(k=>{const r=RK[k];return `<div class="slot" style="left:${r.x}%;top:${(r.y/1.92).toFixed(2)}%;width:${r.w}%"><div class="sk"><svg ${partVB(k)}><path class="out" d="${r.out}"/><g class="art">${r.art}</g></svg></div></div>`}).join('')+`<div class="full">${ROCKET}</div>`,[50,86],[50,83]);
    p._slots=[...p.querySelectorAll('.slot')];p._slots.forEach(s=>{s._k=s.firstChild});p._fl=p.querySelector('.flame');p._in=p.firstChild}
  if(ready)p.classList.add('built','crewed');return p}
const flame=(rk,v)=>{rk._fl.style.transform=v>0?`scale(${(.55+.5*v).toFixed(3)},${(.15+.95*v).toFixed(3)})`:'scale(0)'};
function smoke(x,y,n=10,c=['#ffffff','#e4d8ff','#c9f5ee']){for(let i=0;i<n;i++){const s=R(4,8)*U(),dx=R(-22,22)*U();part(x+R(-4,4)*U(),y,s,'dot',pick(c),[{transform:'scale(.4)',opacity:.85},{transform:`translate(${dx}px,${-R(0,5)*U()}px) scale(1.5)`,opacity:0}],R(700,1300),R(0,150))}}
/* low engine rumble while the rocket is on */
let RB=null;
function rumble(v){if(!AC||!NB)return;const t=AC.currentTime;if(v<0||muted){if(RB){RB.g.gain.cancelScheduledValues(t);RB.g.gain.setTargetAtTime(.0001,t,.18);RB.s.stop(t+1.2);RB=null}return}
  if(!RB){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;s.loop=true;f.type='lowpass';f.frequency.value=120;g.gain.value=.0001;s.connect(f);f.connect(g);g.connect(OUT);s.start(t);RB={s,f,g}}
  RB.f.frequency.setTargetAtTime(140+620*v,t,.1);RB.g.gain.setTargetAtTime(.1+.38*v,t,.1)}

/* ---------- dev 1: build the rocket ---------- */
const PPOS={fins:[[19,42],[73,23]],body:[[81,33],[23,28]],nose:[[80,68],[75,39.5]]};
function buildStage(el){show(el.sky,false);const rk=mkRocket(el);show(rk._k,true,500,'translateY(-20%)');
  const items=PARTS.map((k,i)=>{const [L,P]=PPOS[k],p=piece(el,'part actor '+k,PART(k),L,P);p._s.animate([{transform:'scale(0) rotate(-30deg)'},{transform:'scale(1.15) rotate(6deg)',offset:.7},{transform:'none'}],{duration:600,delay:200+i*160,fill:'backwards',easing:'ease-out'});return{p,home:{p:rk._slots[i],color:'#fff',f:[.5,.5]}}});
  const lit=i=>rk._slots.forEach((s,k)=>s.classList.toggle('lit',k===i));
  return dragStage({items,homes:items.map(i=>i.home),R:19,delay:1000,onOffer(it){lit(rk._slots.indexOf(it.home.p))},
    onPick(){hiss({d:.12,v:.1,f:3000})},
    onRight(it,h,x,y,i){lit(-1);tone(180,{f2:120,d:.12,v:.3,type:'square'});tone(1240,{t:.08,d:.35,v:.1,type:'triangle'});SFX.chime(i*2+1,.12);ring(x,y,'#9ff7e4',24);burst(x,y,{colors:['#fff3b0','#9ff7e4','#ffffff'],shapes:['star','dot'],n:16,r:22});say(['Мотор!','Окошко!','Нос ракеты!'][rk._slots.indexOf(h.p)],{soft:true});
      later(()=>{h.p.classList.add('full');it.p.style.display='none';jelly(rk._s)},290);if(i===2)later(()=>board(el),520)}})}
function board(el){const rk=el.rk;rk.classList.add('built');flame(rk,0);const s=22*U(),[tx,ty]=box(rk._k,.5,.5),[bx]=box(rk._k,0,1),y0=box(rk._k,.5,1)[1]-s*.7,x0=Math.max(s*.6,bx-20*U());
  const d=mk('div','pt',el,ASTRO('bunny')),tr=(x,y,k=1,r=0)=>`translate(${(x-s/2).toFixed(1)}px,${(y-s*.6).toFixed(1)}px) scale(${k}) rotate(${r}deg)`;d.style.cssText=`left:0;top:0;width:${s}px;height:${s*1.3}px;z-index:4`;
  SFX.boing(1.2);later(()=>SFX.boing(1.5),420);later(()=>SFX.whoosh(),700);
  d.animate([{transform:tr(x0,y0,.2),opacity:0},{transform:tr(x0,y0-8*U(),1.1,-6),opacity:1,offset:.18},{transform:tr(x0,y0),offset:.34},{transform:tr(x0+4*U(),y0-7*U(),1,8),offset:.46},{transform:tr(x0+7*U(),y0,1.05),offset:.58},{transform:tr((x0+tx)/2,ty-10*U(),.9,20),offset:.8},{transform:tr(tx,ty,.42),opacity:1}],{duration:1500,easing:'ease-in-out'}).onfinish=()=>{d.remove();rk.classList.add('crewed');jelly(rk._s);SFX.tada();const [x,y]=box(rk._k,.5,.5);ring(x,y,'#fff3b0',26);burst(x,y,{colors:HEARTS,shapes:['heart'],n:10,r:20,g:-.3});say('Экипаж готов!',{soft:true})}}

/* ---------- dev 2: press and hold, three flights ---------- */
const LEGS=[['moon','Луна!','Летим на Луну!',['venus','saturn']],['mars','Марс!','Летим на Марс!',['jupiter','earth']],['home','Мы дома!','Летим домой!',['mars','venus']]];
function launchStage(el){let leg=0,v=0,h=null,raf=0,rg=null,said=0;const D=2300;show(el.sky,false);const rk=mkRocket(el,true);el.querySelectorAll('.part').forEach(p=>{p.style.display='none'});flame(rk,.12);
  const at=()=>box(rk._k,.5,.5);
  const st={kind:'hold',miss:0,lock:false,
    begin(){later(()=>say(LEGS[0][2],{soft:true}),2600)},
    down(e,x,y){if(e.target.closest('.p')!==rk)return false;if(h||st.lock){if(st.lock&&!h)SFX.giggle(1.2);return true}
      press(rk._s);h={id:e.pointerId,x,y,t:performance.now(),v0:v};const [px,py]=at();rg=holdRing(px,py);buzz(15);tick();return true},
    move(e,x,y){if(h&&e.pointerId===h.id&&Math.hypot(x-h.x,y-h.y)>32*U())stop()},
    up(e){if(h&&e.pointerId===h.id)stop()},
    holding:()=>!!h,
    gesture(){if(h||st.lock)return null;const [x,y]=at();return{t:'hold',x,y,ms:D*(1-v)}},
    end(){stop();cancelAnimationFrame(raf);rumble(-1);shake(0)}};
  function shake(a){const f=()=>(R(-a,a)*U()).toFixed(1);rk._k.style.transform=a?`translate(${f()}px,${f()}px)`:'';el.ground.style.transform=a?`translate(${f()}px,${f()}px)`:''}
  function tick(){if(!h)return;const now=performance.now();v=Math.min(1,v+(now-h.t)/D);h.t=now;lastAct=Date.now();flame(rk,.2+.8*v);rumble(v);shake(.15+.75*v);if(rg)rg._p.style.strokeDashoffset=(1-v).toFixed(3);
    const n=v>.68?3:v>.35?2:v>.02?1:0;if(n>said){said=n;const [x,y]=at(),r=rk._k.getBoundingClientRect();numPop(Math.min(innerWidth-9*U(),x+r.width*.5+13*U()),y-4*U(),4-n);say(['Три!','Два!','Один!'][n-1],{rate:1.15});tone([392,440,523][n-1],{d:.35,v:.16,type:'triangle'})}
    if(Math.random()<.3){const [x,y]=box(rk._k,.5,1.02);smoke(x,y,1)}
    if(v>=1){stop(true);fly();return}raf=requestAnimationFrame(tick)}
  function stop(ok){if(!h)return;cancelAnimationFrame(raf);if(rg){const r=rg;rg=null;r.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}).onfinish=()=>r.remove()}const short=v-h.v0<.25;h=null;shake(0);if(ok)return;rumble(-1);
    if(ST!==st||!started)return;flame(rk,.12+.3*v);const [x,y]=box(rk._k,.5,1);smoke(x,y,6);SFX.puff();if(short)st.miss++;say('Держи!',{soft:true})}
  function fly(){st.lock=true;const [id,nm,,pass]=LEGS[leg],from=el.land,to=el.lands[id]||(el.lands[id]=mkLand(el,id)),[x,y]=box(rk._k,.5,1);
    say('Пуск!');buzz(60);SFX.whoosh();tone(110,{f2:440,d:1.6,v:.2,type:'triangle'});smoke(x,y,26);flame(rk,1.15);rumble(1);
    for(let a=0;a<12;a++)later(()=>shake(a<11?.9-a*.07:0),a*55);
    el.classList.add('aloft');
    if(id==='home')later(()=>el.classList.remove('aloft'),2050);
    to.style.display='none';from.animate([{transform:'none'},{transform:'translateY(135%)'}],{duration:1100,easing:'cubic-bezier(.6,0,.9,.6)'}).onfinish=()=>{from.style.display='none'};
    rk._in.animate(EZ([{transform:'none'},{transform:'translateY(-7vh) scale(.94)',offset:.2},{transform:'translate(1.5vmin,-9vh) scale(.88) rotate(3deg)',offset:.4},{transform:'translate(-1.5vmin,-9vh) scale(.88) rotate(-3deg)',offset:.6},{transform:'translateY(-7vh) scale(.94)',offset:.8},{transform:'none'}]),{duration:3300});
    streaks(el);pass.forEach((k,i)=>later(()=>passBy(el,k,i),350+i*650));
    later(()=>{to.style.display='';to.animate([{transform:'translateY(135%)'},{transform:'none'}],{duration:1200,easing:'cubic-bezier(.1,.5,.3,1)'});rumble(.35);flame(rk,.6)},2050);
    later(()=>{el.land=to;rumble(-1);flame(rk,0);const [a,b]=box(rk._k,.5,1);smoke(a,b,18);SFX.puff();tone(150,{f2:70,d:.25,v:.35,type:'triangle'});jelly(rk._s);buzz(30);gCheer();say(nm);to._who.forEach((p,i)=>later(()=>p._toy(),350+i*260));
      burst(a,b-20*U(),{colors:['#fff3b0','#9ff7e4','#ff9fe0'],shapes:['star'],n:20,r:34});leg++;v=0;said=0},3300);
    later(()=>{if(ST!==st)return;if(leg>=LEGS.length){stageDone();return}st.lock=false;flame(rk,.12);lastAct=Date.now();say(LEGS[leg][2]);later(()=>{if(ST===st&&!h&&!st.lock)hintNow()},900)},leg>=2?4300:5200)}
  return st}
function streaks(el){const L=mk('div','strk',el);el.insertBefore(L,el.rk);for(let i=0;i<20;i++){const s=mk('i','',L),d=R(380,760);s.style.cssText=`left:${R(1,99)}%;height:${R(10,30)}vmin;width:${R(.4,1)}vmin;background:linear-gradient(transparent,${pick(['#fff','#9ff7e4','#ffc3ee'])})`;s.animate([{transform:'translateY(-40vh)'},{transform:'translateY(130vh)'}],{duration:d,delay:-R(0,d),iterations:Infinity})}
  L.animate([{opacity:0},{opacity:.75,offset:.2},{opacity:.75,offset:.7},{opacity:0}],{duration:3000}).onfinish=()=>L.remove()}
function passBy(el,k,i){const d=mk('div','pass on',el,PSVG(k));el.insertBefore(d,el.rk);d.style.left=(i?80:8)+'%';d.animate([{transform:'translate(-20%,-60vh) rotate(-10deg)'},{transform:'translate(-20%,130vh) rotate(14deg)'}],{duration:1900,easing:'linear'}).onfinish=()=>d.remove()}

/* ---------- dev 3: big, middle, small ---------- */
const SZ=[{k:'mars',w:22,nm:'Маленькая планета!',L:[36,43],P:[24,39],c:'#ff9f8a'},{k:'earth',w:31,nm:'Средняя планета!',L:[56,43],P:[74,39],c:'#8fd8ff'},{k:'jupiter',w:43,nm:'Большая планета!',L:[82,43],P:[40,59],c:'#ffe2b8'}];
function sizeStage(el){el.classList.add('aloft');show(el.sky,false);if(el.rk)el.rk._in.animate([{transform:'none'},{transform:'translateY(-130vh)'}],{duration:900,easing:'ease-in'}).onfinish=()=>{el.rk.style.display='none'};
  if(el.land)el.land.animate([{transform:'none'},{transform:'translateY(135%)'}],{duration:900,easing:'ease-in'}).onfinish=()=>{el.land.style.display='none'};
  const S=el.solar=mk('div','layer solar',el),orb=mk('div','orb',S);const sun=el.sun=piece(S,'sun toy actor',SUN,[13,43,34],[21,19,33]);sun._toy=(x,y)=>{spinK(sun._k);burst(x,y,{colors:GOLD,shapes:['star','dot'],n:14,r:20});SFX.chime(6)};
  sun._s.animate([{transform:'scale(0)'},{transform:'scale(1.12)',offset:.7},{transform:'none'}],{duration:800,easing:'ease-out'});
  const homes=SZ.map(z=>({p:piece(S,'hole deco',`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="37" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-width="${(76/z.w).toFixed(1)}" stroke-dasharray="${(37*6.2832/16*.6).toFixed(2)} ${(37*6.2832/16*.4).toFixed(2)}" stroke-linecap="round"/></svg>`,[...z.L,z.w],[...z.P,z.w]),color:z.c,f:[.5,.5],gw:'80%'}));
  const X=[[20,82,17,85],[50,82,47,85],[80,82,80,85]].sort(()=>Math.random()-.5);
  const items=SZ.map((z,i)=>{const [a,b,c,d]=X[i],p=piece(S,'pl actor on',PSVG(z.k),[a,b,z.w],[c,d,z.w]);p._s.animate([{transform:'scale(0)'},{transform:'scale(1.12)',offset:.7},{transform:'none'}],{duration:600,delay:500+i*150,fill:'backwards',easing:'ease-out'});return{p,z,home:homes[i]}}).sort(()=>Math.random()-.5);
  function orbits(){const [cx,cy]=box(sun._k);orb.innerHTML=`<svg width="${innerWidth}" height="${innerHeight}">${homes.map(h=>{const [x,y]=box(h.p._k);return `<circle cx="${cx}" cy="${cy}" r="${Math.hypot(x-cx,y-cy).toFixed(1)}"/>`}).join('')}</svg>`}
  orbits();
  const st=dragStage({items,homes,choices:3,R:17,delay:1300,
    onPick(it){say(it.z.nm,{soft:true});tone(it.z.w>40?220:it.z.w>30?392:660,{d:.35,v:.14,type:'triangle'})},
    onRight(it,h,x,y,i){SFX.chime(i*2+1);ring(x,y,'#fff',it.z.w*.9);burst(x,y,{colors:[it.z.c,'#fff','#fff3b0'],shapes:['star','dot'],n:18,r:it.z.w});h.p.style.opacity=0;later(()=>{jelly(it.p._s);say(it.z.nm)},300);if(i===2)later(()=>revolve(el,items),650)},
    onWrong(it,h){const z=SZ[homes.indexOf(h)];wiggle(h.p._k,500);say(z.w<it.z.w?'Тесно!':'Слишком просторно!',{soft:true});SFX.boing(z.w<it.z.w?.8:1.4)}});
  const rl=st.relayout;st.relayout=()=>{rl();if(el.spin)revolve(el,items);else orbits()};return st}
/* the sun moves to the middle and the planets circle it, in front and behind */
function revolve(el,items){const first=!el.spin;el.spin=true;const W=innerWidth,H=innerHeight,cx=W/2,cy=H*.54,S=el.solar,O=S.querySelector('.orb');
  const RX=(portrait?[.25,.33,.38]:[.16,.27,.38]).map(v=>v*W),RY=(portrait?[.1,.2,.29]:[.17,.24,.3]).map(v=>v*H);
  O.innerHTML=`<svg width="${W}" height="${H}">${RX.map((r,i)=>`<ellipse cx="${cx}" cy="${cy}" rx="${r.toFixed(1)}" ry="${RY[i].toFixed(1)}"/>`).join('')}</svg>`;O.animate([{opacity:0},{opacity:1}],{duration:900});
  const go=(p,pts,dur,k)=>{p.getAnimations().forEach(a=>{if(a._rv||a._mv)a.cancel()});const r=p.getBoundingClientRect(),[tx,ty]=tl(p),bx=r.left+r.width/2-tx,by=r.top+r.height/2-ty;
    /* .p is centred by its own transform, so scaling also moves it: compensate */const q=z=>1+z*.1,kf=pts.map(([x,y,z])=>({translate:`${(x-bx-(1-k*q(z))*p.offsetWidth/2).toFixed(1)}px ${(y-by-(1-k*q(z))*p.offsetHeight/2).toFixed(1)}px`,scale:`${(k*q(z)).toFixed(3)}`,zIndex:z>0?4:1}));
    const run=()=>{const a=p.animate(kf,{duration:dur,iterations:Infinity});a._rv=1};
    if(!first){run();return}const m=p.animate([{translate:`${tx}px ${ty}px`,scale:'1'},kf[0]],{duration:800,easing:'ease-in-out'});m._mv=1;m.onfinish=run};
  go(el.sun,[[cx,cy,0],[cx,cy,0]],1000,.9);el.sun.style.zIndex=2;
  items.forEach(it=>{const i=SZ.indexOf(it.z),pts=[];for(let k=0;k<=40;k++){const a=k/40*6.2832+i*2.1;pts.push([cx+RX[i]*Math.cos(a),cy+RY[i]*Math.sin(a),Math.sin(a)])}go(it.p,pts,[3600,5200,7200][i],.72)});
  if(first){SFX.melody();gDance()}}

/* ---------- simple 1: aliens ---------- */
const CROWD=[[[29,87],[12,89]],[[39,91],[88,89]],[[62,91],[31,92]],[[72,87],[69,92]],[[88,90],[50,92.5]]];
const UC=['#ff6fb5','#ff9d3c','#ffd23f'];
function alienStage(el){show(el.sky,false);return catchStage({n:5,svg:i=>i%2?UFO(i,UC[i%3]):BUB(AL[i]),size:[21,27],speed:19,area:[.08,.17,.92,.72],onCatch:(d,x,y,i)=>{const k=d._i;
    burst(x,y,{colors:['#fff','#9ff7e4','#ffc3ee','#fff3b0'],shapes:['dot','star'],n:20,r:24});ring(x,y,'#fff',24);SFX.pop();SFX.giggle(R(.9,1.5));SFX.chime(i+2,.2);say(['Привет!','Ку-ку!','Хи-хи!','Ой!','Ура!'][i%5],{soft:true});
    d._sq.animate([{opacity:1},{opacity:0,transform:'scale(1.4)'}],{duration:260,fill:'forwards'}).onfinish=()=>{d.style.pointerEvents='none'};later(()=>d.remove(),1500);
    const [L,P]=CROWD[k],p=piece(el,'crowd toy actor',ALIEN(k),[...L,16],[...P,20]);el.crowd.push(p);p._toy=()=>{hop(p._k);SFX.giggle(R(.9,1.5))};const [hx,hy]=box(p),dx=x-hx,dy=y-hy;
    p._k.animate([{transform:`translate(${dx}px,${dy}px) scale(.8)`},{transform:`translate(${dx}px,${dy-6*U()}px) scale(1.35) rotate(-14deg)`,offset:.18},{transform:`translate(${dx}px,${dy-3*U()}px) scale(1.25) rotate(14deg)`,offset:.36},{transform:`translate(${dx*.4}px,${dy*.5-10*U()}px) scale(1.1) rotate(200deg)`,offset:.68},{transform:'none'}],{duration:1500,easing:'ease-in-out'});
    later(()=>{jelly(p._s);SFX.boing(1.3)},1480)}})}

/* ---------- simple 2: the buttons ---------- */
const BI={note:'<path d="M40 66 V32 L68 26 V60" stroke="#fff" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="32" cy="67" rx="10" ry="8" fill="#fff"/><ellipse cx="60" cy="61" rx="10" ry="8" fill="#fff"/>',
  lamp:'<path d="M50 22 C66 22 74 34 72 46 C70 55 62 58 61 66 H39 C38 58 30 55 28 46 C26 34 34 22 50 22Z" fill="#fff"/><path d="M41 73 H59" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
  star:`<path d="${starPath(50,50,25,12)}" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>`,
  fire:'<path d="M50 20 C54 34 72 40 70 58 C69 72 60 78 50 78 C40 78 31 72 30 58 C30 50 36 46 38 38 C42 42 44 44 45 47 C50 40 51 30 50 20Z" fill="#fff"/>'};
const BTN=(c,d,i)=>`<svg viewBox="0 0 100 100"><circle class="gl" cx="50" cy="50" r="49" fill="${c}"/><circle cx="50" cy="55" r="42" fill="#2b1d52" opacity=".35"/><circle cx="50" cy="51" r="42" fill="#f3ecff"/><circle cx="50" cy="54" r="35" fill="${d}"/><g class="cap"><circle cx="50" cy="48" r="35" fill="${c}"/><ellipse cx="38" cy="26" rx="13" ry="5.5" fill="#fff" opacity=".4" transform="rotate(-22 38 26)"/><g transform="translate(50 49) scale(.8) translate(-50 -50)">${BI[i]}</g></g></svg>`;
const KEYS=[['note','#2fc46e','#1b8f4c',[13,40],[14,31]],['lamp','#ffb21f','#cf7f00',[29,58],[38,24]],['star','#3f8cff','#1f5fcb',[71,58],[62,33]],['fire','#ff4f64','#bf2440',[87,40],[86,26]]];
function keyStage(el){show(el.sky,false);const rk=mkRocket(el,true);show(rk._k,true,700,'translateY(-60%)');const list=[],top=()=>box(rk._k,.5,.1);let n=0;
  const fire=(k,x,y)=>{const [rx,ry]=box(rk._k,.5,.5);
    if(k==='note'){SFX.melody();rk._k.animate(EZ([{transform:'none'},{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'},{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'},{transform:'none'}]),{duration:1700});for(let i=0;i<7;i++){const [a,b]=top();part(a+R(-14,14)*U(),b+R(0,14)*U(),R(3,5)*U(),pick(['heart','star']),pick(PAL),[{transform:'translateY(0) scale(.4)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${R(-8,8)}vmin,-18vmin) scale(1)`,opacity:0}],1500,i*140)}}
    if(k==='lamp'){rk.classList.add('lights');ring(rx,ry,'#fff3a6',36,900);ring(rx,ry,'#fff3a6',36,900,250);SFX.chime(4);SFX.chime(6,.15);SFX.chime(8,.3)}
    if(k==='star'){const [a,b]=top();burst(a,b,{colors:GOLD.concat('#9ff7e4','#ffc3ee'),shapes:['star'],n:30,r:34});SFX.firework();hopS(rk._s)}
    if(k==='fire'){const [a,b]=box(rk._k,.5,1);flame(rk,.6);smoke(a,b,14);hiss({d:.9,v:.4,f:240,f2:600,q:.5});hop(rk._k,0,'-9%');later(()=>{if(n<4)flame(rk,.3)},800)}};
  KEYS.forEach(([k,c,d,L,P],i)=>{const p=piece(el,'key actor',BTN(c,d,k),[...L,22],[...P,23]);p._s.animate([{transform:'scale(0)'},{transform:'scale(1.15)',offset:.7},{transform:'none'}],{duration:500,delay:300+i*120,fill:'backwards',easing:'ease-out'});
    T(p,[.5,.5],(x,y)=>{n++;tone(N[i*2],{d:.2,v:.16,type:'square'});ring(x,y,c,22);burst(x,y,{colors:[c,'#fff'],n:12,r:16});fire(k,x,y);say(['Музыка!','Свет!','Салют!','Огонь!'][i],{soft:true});
      if(n===KEYS.length)later(()=>liftOff(el),500)},(x,y)=>{ring(x,y,c,18);fire(k,x,y)},list)});
  return tapStage(list)}
function liftOff(el){const rk=el.rk,[x,y]=box(rk._k,.5,1);flame(rk,1.2);smoke(x,y,24);say('Пуск!');SFX.whoosh();tone(110,{f2:520,d:1.4,v:.22,type:'triangle'});hiss({d:1.3,v:.45,f:200,f2:900,q:.5});
  rk._in.animate([{transform:'none'},{transform:'translateY(2%) scale(1.05,.94)',offset:.15},{transform:'translateY(-140vh)'}],{duration:1050,easing:'cubic-bezier(.6,0,.9,.5)'}).onfinish=()=>{rk.style.display='none'}}

/* ---------- finale ---------- */
function parade(el){const W=innerWidth,H=innerHeight,r=Math.min(H*.23,W*.27),bx=W*.5,by=H*.52+r*.7,P=[];
  const quad=(a,b,c,n,skip)=>{for(let k=skip?1:0;k<=n;k++){const t=k/n,u=1-t;P.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]])}};
  quad([-W*.25,H*.45],[W*.15,by],[bx,by],16);for(let k=1;k<=30;k++){const a=Math.PI/2-k/30*Math.PI*2;P.push([bx+r*Math.cos(a),by-r+r*Math.sin(a)])}quad([bx,by],[W*.88,by],[W*1.3,H*.2],16,true);
  const len=[0];for(let i=1;i<P.length;i++)len.push(len[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const all=len[len.length-1];
  let pa=0;const ang=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];let g=Math.atan2(b[1]-a[1],b[0]-a[0]);while(g-pa>Math.PI)g-=6.28318;while(g-pa<-Math.PI)g+=6.28318;return pa=g});
  const L=mk('div','par on',el);
  [[ROCKET,17,192/100,1],[UFO(0),17,1,0],[BUB(inner(animal('cat')),.8,6),14,1,0],[UFO(1,'#ffd23f'),17,1,0],[BUB(inner(animal('bear')),.8,6),14,1,0],[BUB(AL[2]),14,1,0]].forEach(([svg,w,ar,lead],i)=>{const s=(portrait?w*1.25:w)*U(),d=mk('div','rider'+(lead?' lead crewed lights':''),L,svg);d.style.width=s+'px';if(lead)d.querySelector('.flame').style.transform='scale(1,1.1)';
    d.animate(P.map((p,k)=>({offset:len[k]/all,transform:`translate(${(p[0]-s/2).toFixed(1)}px,${(p[1]-s*ar/2).toFixed(1)}px) rotate(${(lead?ang[k]*57.296+90:Math.sin(k*.5)*10).toFixed(1)}deg)`})),{duration:4000,delay:i*340+(i?170:0),fill:'both'})});
  later(()=>SFX.giggle(1.3),900);later(()=>SFX.whoosh(),1300);later(()=>SFX.giggle(1.1),2200)}
function meteors(n){for(let i=0;i<n;i++)later(()=>{const W=innerWidth,H=innerHeight,c=pick(['#9ff7e4','#ffc3ee','#fff3b0','#a9d4ff']),l=R(14,26)*U(),x=R(.1,1.2)*W,y=-10*U(),dx=-W*.55,dy=H*1.1,a=Math.atan2(dy,dx),d=mk('i','pt met',fx);d.style.cssText=`left:${-l}px;top:0;width:${l}px;height:${R(.8,1.5)*U()}px;color:${c}`;
    d.animate([{transform:`translate(${x}px,${y}px) rotate(${a}rad)`,opacity:1},{transform:`translate(${x+dx}px,${y+dy}px) rotate(${a}rad)`,opacity:.7}],{duration:R(900,1500),easing:'ease-in'}).onfinish=()=>d.remove()},i*170)}

/* ---------- extras ---------- */
/* a diagonal band of glowing gas, plain gradients without blur */
const NEB=`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs>${[['spA','#3dffc0'],['spB','#ff7fdc'],['spC','#58d8ff'],['spD','#b46bff']].map(([i,c])=>`<radialGradient id="${i}"><stop offset="0" stop-color="${c}" stop-opacity=".62"/><stop offset=".45" stop-color="${c}" stop-opacity=".24"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>${[['spA',14,44,40,20,-28],['spA',42,26,34,13,-20],['spC',58,42,36,13,-26],['spB',80,20,30,17,-30],['spB',66,60,34,11,-24],['spD',94,48,30,24,-20],['spA',34,62,26,9,-22],['spD',24,82,36,16,-12]].map(([g,x,y,a,b,t])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${g})" transform="rotate(${t} ${x} ${y})"/>`).join('')}</svg>`;
const SAT=`<svg viewBox="0 0 100 60"><g transform="rotate(-12 50 30)"><rect x="2" y="18" width="30" height="24" rx="3" fill="#3f8cff"/><rect x="68" y="18" width="30" height="24" rx="3" fill="#3f8cff"/><path d="M12 18 V42 M22 18 V42 M2 30 H32 M78 18 V42 M88 18 V42 M68 30 H98" stroke="#bfe0ff" stroke-width="2"/><path d="M32 30 H68" stroke="#fff" stroke-width="5"/><rect x="38" y="14" width="24" height="32" rx="8" fill="#ffc53d"/><circle cx="45" cy="28" r="3" fill="${INK}"/><circle cx="55" cy="28" r="3" fill="${INK}"/><path d="M45 35 Q50 40 55 35" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M50 14 V6" stroke="#fff" stroke-width="3"/><circle cx="50" cy="4" r="4" fill="#ff5a6e"/></g></svg>`;
const TWK=`<svg viewBox="0 0 40 40"><path d="M20 0 Q22 18 40 20 Q22 22 20 40 Q18 22 0 20 Q18 18 20 0Z" fill="currentColor"/></svg>`;
let taps=0;
function ufoPass(el){if(stageIx||busy||party)return;const s=15*U(),dir=pick([1,-1]),W=innerWidth,y=(portrait?.13:.2)*innerHeight,d=mk('div','p toy ufo',el.sky,`<div class="in"><div class="sq"><div class="k">${UFO(pick([1,2,3]),pick(UC))}</div></div></div>`);d._k=d.querySelector('.k');d._s=d.querySelector('.sq');d.style.setProperty('--w',s+'px');
  const at=(x,dy,r)=>`translate(${x.toFixed(0)}px,${(y+dy).toFixed(0)}px) rotate(${r}deg)`,a=dir>0?-s:W+s,b=dir>0?W+s:-s;
  const an=d.animate([{transform:at(a,0,0)},{transform:at(a+(b-a)*.3,-3*U(),dir*8),offset:.3},{transform:at(a+(b-a)*.6,3*U(),-dir*6),offset:.6},{transform:at(b,-2*U(),dir*6)}],{duration:11000});an.onfinish=()=>d.remove();
  d._toy=(x,y)=>{spinK(d._k);SFX.giggle(1.4);tone(500,{f2:1400,d:.5,v:.08});burst(x,y,{colors:['#9ff7e4','#ffc3ee','#fff3b0'],n:12,r:16});an.playbackRate=2.2}}

ACTS.space={id:'space',name:'Космос',cheer:'Полетели!',tint:'#0f6f74',
 bg:'linear-gradient(160deg,#024653,#07666c 32%,#33389a 68%,#6d2aa6)',
 icon:`<svg viewBox="0 0 100 100"><g transform="rotate(38 50 50)"><path d="M41 78 Q50 108 59 78Z" fill="#ff9f1c"/><path d="M33 56 C16 62 14 76 16 88 L36 76Z M67 56 C84 62 86 76 84 88 L64 76Z" fill="#ff4d6d"/><path d="M50 -4 C70 12 74 44 66 80 H34 C26 44 30 12 50 -4Z" fill="#fff" stroke="#c9b8ee" stroke-width="2"/><path d="M50 -4 C61 5 67 17 69 30 H31 C33 17 39 5 50 -4Z" fill="#ff4d6d"/><circle cx="50" cy="48" r="12" fill="#5ec4ff" stroke="#0f8f86" stroke-width="5"/></g></svg>`,
 music:{bpm:70,wave:'sine',lead:[69,0,72,76,0,74,72,0, 67,0,0,71,0,72,74,0, 77,0,76,74,0,72,69,0, 71,0,74,0,67,0,0,0],bass:[53,0,60,0,65,0,60,0, 52,0,59,0,64,0,59,0, 50,0,57,0,62,0,57,0, 55,0,62,0,67,0,62,0]},
 tell:{dev:['Разбуди планеты!','Построй ракету!','Нажми на ракету и держи!','Большая, средняя, маленькая!'],simple:['Разбуди планеты!','Поймай инопланетян!','Нажимай на кнопки!']},
 build(el){taps=0;mk('div','',el,DEFS);mk('div','neb',el,NEB);
  const sk=mk('div','stars',el);for(let i=0;i<34;i++){const s=mk('i','',sk,TWK);s.style.cssText=`left:${R(0,100)}%;top:${R(0,78)}%;width:${R(1.2,3.4)}vmin;color:${pick(['#fff','#bffbe9','#ffd3f3','#fff'])};animation-duration:${R(2,4.5)}s;animation-delay:${-R(0,4)}s`}
  piece(el,'gal deco',`<svg viewBox="0 0 100 100"><g transform="rotate(-24 50 50) scale(1 .5) translate(0 50)"><g class="gsp"><path d="M50 50 C60 34 84 44 80 64 C76 86 42 90 26 72 M50 50 C40 66 16 56 20 36 C24 14 58 10 74 28" stroke="#ffc3ee" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/><path d="M50 50 C66 44 74 66 60 74 M50 50 C34 56 26 34 40 26" stroke="#bffbe9" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="50" cy="50" r="10" fill="#fff"/></g></g></svg>`,[70,17,17],[86,13,19]);
  el.ground=mk('div','ground',el);el.lands={};el.land=el.lands.home=mkLand(el,'home');el.crowd=[];el.spin=false;
  el.sky=mk('div','layer sky',el);el.planets=[];
  [['saturn',[12.8,41,29],[27,25,39]],['mars',[31,64,28],[73,32,34]],['earth',[50,38,28],[26,45.5,34]],['venus',[69,65,28],[74,56,34]],['jupiter',[88,41,31],[34,65,38]]].forEach(([k,L,P],i)=>{const d=PLANETS[k],p=piece(el.sky,'pl actor '+k,PSVG(k),L,P);p.style.setProperty('--dl',(-i*.8)+'s');el.planets.push(p);
    T(p,[.5,.5],(x,y,n)=>{burst(x,y,{colors:['#fff','#9ff7e4','#ffc3ee','#fff3b0'],shapes:['star','dot'],n:18,r:24});ring(x,y,'#fff',26);SFX.chime(n);say(d.name,{soft:true});d.act(p,x,y)},
     (x,y)=>{SFX.chime(Math.floor(R(2,9)));say(d.name,{soft:true});d.act(p,x,y)})});
  every(()=>{const v=el.planets[3];if(v.classList.contains('on')&&!el.sky._off&&Math.random()<.6)erupt(v,4)},1900);
  later(()=>ufoPass(el),5000);every(()=>ufoPass(el),15000)},
 ambient(x,y){taps++;if(taps%4===0){const s=17*U(),d=mk('i','pt',fx,SAT),dir=x>innerWidth/2?-1:1;d.style.cssText=`left:${x-s/2}px;top:${y-s*.3}px;width:${s}px;height:${s*.6}px`;[0,.12,.24].forEach(t=>tone(1318,{t,d:.08,v:.06,type:'square'}));
    d.animate([{transform:'scale(0)'},{transform:'scale(1.15)',offset:.1},{transform:'scale(1)',offset:.16},{transform:`translate(${dir*(innerWidth*.6+s)}px,${-R(8,24)*U()}px) rotate(${dir*50}deg)`}],{duration:4200,easing:'ease-in'}).onfinish=()=>d.remove();return}
   const c=pick(['#fff','#9ff7e4','#ffc3ee','#fff3b0']),s=R(9,14)*U();part(x,y,s,'twk','',[{transform:'scale(0) rotate(-40deg)',opacity:1},{transform:'scale(1.2) rotate(0)',opacity:1,offset:.35},{transform:'scale(.8) rotate(20deg)',opacity:.9,offset:.7},{transform:'scale(0) rotate(60deg)',opacity:0}],1100).innerHTML=`<span style="color:${c}">${TWK}</span>`;ring(x,y,c,10,500);SFX.sparkle()},
 g:[[31,20],[50,14.5]],
 simple:[alienStage,keyStage],
 dev:[buildStage,launchStage,sizeStage],
 finale(el){const solar=!!el.solar;
  if(!solar){show(el.sky,true);el.querySelectorAll('.key').forEach(k=>show(k,false,400,'translate(-50%,-50%) scale(.2)'))}
  el.planets.forEach((p,i)=>{p.classList.add('on');if(!solar)for(let k=0;k<3;k++)later(()=>k===1?spinK(p._k):hop(p._k),i*140+k*1300)});
  el.crowd.forEach((p,i)=>{for(let k=0;k<4;k++)later(()=>hop(p._k),i*120+k*900)});
  parade(el);meteors(16);SFX.whoosh();later(()=>meteors(8),3000)}
};
})();
