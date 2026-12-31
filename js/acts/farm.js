'use strict';
(()=>{
const INK='#2b2140';
/* ---------- animals: every head is drawn around 0,0, every body stands in a 120x110 box, feet at 106 ---------- */
const smile=(y,w=6)=>`<path d="M${-w} ${y} Q0 ${y+w*.9} ${w} ${y}" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
const mouth=(y,rx=5,ry=5)=>`<g class="mo"><ellipse cx="50" cy="${y}" rx="${rx}" ry="${ry}" fill="#7a2440"/><ellipse cx="50" cy="${y+ry*.45}" rx="${rx*.6}" ry="${ry*.4}" fill="#ff7a90"/></g>`;
const legs=(xs,y,w,c,hoof,h=106)=>xs.map(x=>`
  <g transform="translate(${x} ${h}) scale(${w/12} ${(h-y)/28})">
    <path d="M-7 -28 Q-7 -18 -5 -12 L-5 -3 H5 L5 -10 Q6 -13 7 -28Z" fill="${c}" stroke="#70382c" stroke-opacity=".35"/>
    <path d="M-6 -22 Q-5 -12 -3 -9 L-4 -5 H5 V-8 Q1 -7 -6 -22" fill="#792d18" opacity=".16"/>
    <path d="M-5 -7 Q0 -5 5 -7 Q9 -4 7 -1 Q3 1 -5 0 Q-8 -1 -5 -7Z" fill="${hoof}"/>
    <path d="M1 -4 Q4 -5 5 -3" fill="none" stroke="#ffe0bd" stroke-width="1.3" stroke-linecap="round" opacity=".6"/>
  </g>`).join('');
const PATCH='#7a4e38';
function farmHead(kind,s,mouthY){
  return `<g transform="scale(${s}) translate(-50 -56)">${portraitArt(kind)}${mouth(mouthY)}</g>`;
}
const HEAD={
  cow:calf=>farmHead(calf?'calf':'cow',.82,78),
  horse:()=>farmHead('horse',.84,80),sheep:()=>farmHead('sheep',.76,75),
  pig:()=>farmHead('piglet',.76,79),hen:()=>farmHead('hen',.69,72),duck:()=>farmHead('duck',.68,75)
};
const hd=(k,x,y,s=1,a)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="hd">${HEAD[k](a)}</g></g>`;
const shade=(d)=>`<path d="${d}" fill="${INK}" opacity=".08"/>`;
const cowBody=calf=>{const c=calf?'#d99a5e':PATCH;return `<g class="tl"><path d="M20 54 C6 56 8 70 7 80" stroke="${c}" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cx="7" cy="85" rx="5" ry="8" fill="${c}"/></g>${legs([33,72],78,12,'#efe2d3','#5a3b2c',104)}${legs([24,82],78,13,'#fffaf2','#5a3b2c')}${calf?'':'<ellipse cx="50" cy="90" rx="11" ry="7.5" fill="#ffb3b8"/>'}${paint('hide',12,40,85,54)}`};
const sheepBody=`${legs([38,72],82,9,'#c79a7c','#6b4a3a',104)}${legs([29,82],82,10,'#dcb193','#6b4a3a')}<g class="tl"><circle cx="13" cy="62" r="8" fill="#fff3e2"/></g>${paint('wool',8,33,91,62)}`;
const BODY={
  cow:()=>cowBody(0)+`<path d="M70 66 Q88 78 106 66" stroke="#e23b3b" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#ffc52e"><path d="M81 74 q7 -8 14 0 l2 9 h-18Z"/><circle cx="88" cy="85" r="3" fill="#c98a00"/></g>`+hd('cow',88,42),
  horse:()=>`<g class="tl"><path d="M20 50 C4 50 4 74 8 92 C16 88 20 74 24 62Z" fill="#6e3d22"/></g>${legs([34,70],74,11,'#a8602c','#5a3420',104)}${legs([25,80],74,12,'#c87a3e','#5a3420')}${paint('chestnut',12,39,82,49)}<path d="M66 59 L74 24 L96 30 L90 65Z" fill="#b86a31"/>`+hd('horse',90,36),
  sheep:()=>sheepBody+hd('sheep',86,46),
  pig:()=>`<g class="tl"><path d="M17 60 C6 60 4 48 12 48 C18 48 16 58 8 56" stroke="#ff93af" stroke-width="4" fill="none" stroke-linecap="round"/></g>${legs([36,70],84,12,'#f593ac','#c9587a',104)}${legs([27,80],84,13,'#ffb8ca','#c9587a')}${paint('rose',13,39,82,57)}`+hd('pig',85,50),
  hen:()=>`<g fill="#8f3f1e"><ellipse cx="20" cy="42" rx="8" ry="19" transform="rotate(-34 20 42)"/><ellipse cx="14" cy="54" rx="7" ry="17" transform="rotate(-62 14 54)"/></g><ellipse cx="29" cy="38" rx="8" ry="19" fill="#b5532a" transform="rotate(-14 29 38)"/><path d="M46 90 V104 M38 105 H54 M64 90 V104 M56 105 H72" stroke="#ffa62e" stroke-width="4.5" stroke-linecap="round" fill="none"/><ellipse cx="54" cy="68" rx="35" ry="27" fill="#cf6a35"/><path d="M62 88 C60 60 62 34 72 30 H94 C100 48 96 76 80 86Z" fill="#cf6a35"/><ellipse cx="78" cy="68" rx="12" ry="14" fill="#e98e55"/>${shade('M20 74 A35 27 0 0 0 88 74 A38 18 0 0 1 20 74Z')}${paint('redPlume',17,39,78,58)}<g class="wg"><path d="M28 60 C40 50 62 56 64 68 C62 82 40 84 30 74 C36 74 28 70 28 66 C32 66 26 62 28 60Z" fill="#a84a22"/></g>`+hd('hen',81,33),
  duck:(swim)=>`${swim?'':`<path d="M44 90 V102 M64 90 V102" stroke="#ff9a1f" stroke-width="5" stroke-linecap="round"/><path d="M36 106 q8 -8 18 0Z M56 106 q8 -8 18 0Z" fill="#ff9a1f" stroke="#ff9a1f" stroke-width="2.5" stroke-linejoin="round"/>`}<path d="M10 52 C16 56 22 56 30 54 C44 50 56 52 66 50 C68 40 70 34 72 30 H92 C98 44 98 58 94 70 C88 88 72 94 54 94 C28 94 12 78 10 52Z" fill="#fff"/>${shade('M13 68 C20 88 36 94 54 94 C74 94 90 86 95 66 C84 84 34 88 13 68Z')}${paint('down',14,48,82,47)}<g class="wg"><path d="M24 64 Q50 52 66 66 Q65 83 39 81 L43 78 Q34 79 30 74 L34 72 Q28 71 24 64Z" fill="#fffdf3" stroke="#bdad9e"/><path d="M35 67 Q42 71 50 68 M42 73 Q51 76 56 71" fill="none" stroke="#dfccae" stroke-width="1.6"/></g><path d="M66 50 Q82 60 96 50 L97 57 Q82 67 65 57Z" fill="#7cc4ee"/>`+hd('duck',83,34)
};
const wrap=(s,cls='')=>`<svg class="${cls}" viewBox="0 0 120 110"><ellipse class="shd" cx="56" cy="106" rx="44" ry="4.5" fill="#5a3b00" opacity=".16"/>${s}</svg>`;
const beast=(k,a)=>k==='duck'&&a?`<svg viewBox="0 0 120 110">${BODY.duck(1)}</svg>`:wrap(BODY[k](a));
const FACE=k=>`<svg viewBox="-40 -42 80 80">${HEAD[k]()}</svg>`;
const CHICK=`<svg viewBox="0 0 100 100">
  <path d="M40 82 V95 M34 97 Q40 93 46 97 M60 82 V95 M54 97 Q60 93 66 97" fill="none" stroke="#ed821d" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="50" cy="68" rx="29" ry="24" fill="#ffc632" stroke="#c06c19" stroke-width="1.4"/>
  <ellipse cx="50" cy="76" rx="19" ry="15" fill="#ffefac"/>
  ${[1,-1].map(m=>`<g transform="translate(50 0) scale(${m} 1)"><g class="wg">
    <path d="M-21 56 Q-43 63 -40 80 L-35 77 Q-35 86 -27 80 Q-19 76 -19 61Z" fill="#ffcd3f" stroke="#d67921" stroke-width="1.6"/>
    <path d="M-35 74 Q-32 67 -27 67" stroke="#fff5a2" stroke-width="3" fill="none" stroke-linecap="round"/>
  </g></g>`).join('')}
  <g transform="translate(0 -18)">${portraitArt('chick')}${mouth(73,4,3)}</g>
</svg>`;
const CALF=wrap(`<g transform="translate(12 28) scale(.74)">${cowBody(1)}</g>`+hd('cow',80,46,1.05,1));
const LAMB=wrap(`<g transform="translate(14 28) scale(.74)">${sheepBody}</g>`+hd('sheep',80,50,1.1));
/* the unshorn sheep: a huge ball of wool with a fringe over the eyes; under it a neat sheep with a scarf */
const SHAGGY=c=>wrap(`${sheepBody}<g class="scarf"><path d="M66 62 Q86 78 106 62 L107 71 Q86 88 65 71Z" fill="${c}"/><path d="M68 72 L60 94 H72 L78 76Z" fill="${c}"/><path d="M61 90 H73 M64 82 H75" stroke="#fff" stroke-width="2.6" opacity=".75"/></g><g transform="translate(86 46)"><g class="hd">${HEAD.sheep()}</g></g><g class="shag">${paint('wool',-3,13,121,91)}</g>
  <g class="fringe">${paint('wool',56,5,60,50)}</g><g transform="translate(86 46)"><ellipse cx="0" cy="13" rx="9" ry="6.5" fill="#fbd9bd"/><ellipse cx="0" cy="10" rx="4" ry="2.8" fill="#e08a8f"/>${smile(14.5,5)}</g>`);
const SHEARS=`<svg viewBox="0 0 100 100"><g class="sa"><path d="M50 52 L38 6 Q50 2 57 14 L59 50Z" fill="#8fa9c4"/><circle cx="64" cy="78" r="14" fill="none" stroke="#ff5d6c" stroke-width="9"/></g><g class="sb"><path d="M50 52 L62 6 Q50 2 43 14 L41 50Z" fill="#b9cbdd"/><circle cx="36" cy="78" r="14" fill="none" stroke="#ff5d6c" stroke-width="9"/></g><circle cx="50" cy="52" r="5" fill="#ffc52e"/></svg>`;

/* ---------- farmyard ---------- */
const DOOR=(x)=>`<rect x="${x}" y="104" width="36" height="82" fill="#c23527"/><path d="M${x+3} 107 H${x+33} V183 H${x+3}Z M${x+3} 107 L${x+33} 183 M${x+33} 107 L${x+3} 183" stroke="#fff3e4" stroke-width="5" fill="none" stroke-linejoin="round"/>`;
const BARN=`<svg viewBox="0 0 200 190">${paint('barn',8,9,184,179)}
  <path d="M100 13 V-6" stroke="#7d3b46" stroke-width="3.5"/><g class="vane"><path d="M86 -6 H108 L104 -10 M108 -6 L104 -2" stroke="#7d3b46" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M92 -8 q2 -12 10 -10 q4 1 3 6 l-3 4Z" fill="#ffc52e"/></g><circle cx="100" cy="68" r="22" fill="#fff3e4"/><circle cx="100" cy="68" r="18" fill="#5b2230"/><path d="M59 186 V104 Q59 99 64 99 H136 Q141 99 141 104 V186Z" fill="#fff3e4"/><rect x="64" y="104" width="72" height="82" fill="#5b2230"/><path d="M64 186 Q100 172 136 186Z" fill="#f2bd45"/></svg>`;
const BARN_FRONT=`<svg viewBox="0 0 200 190"><g class="half"><rect x="62" y="148" width="76" height="38" rx="2" fill="#c23527"/><path d="M66 152 H134 V182 H66Z M66 152 L134 182 M134 152 L66 182" stroke="#fff3e4" stroke-width="5" fill="none" stroke-linejoin="round"/></g><g class="dl">${DOOR(64)}</g><g class="dr">${DOOR(100)}</g></svg>`;
const HAY_B=`<svg viewBox="0 0 160 112"><ellipse cx="80" cy="106" rx="78" ry="6" fill="#5a3b00" opacity=".16"/></svg>`;
const HAY_F=`<svg viewBox="0 0 160 112">${paint('hay',6,1,148,106)}</svg>`;
const FENCE_B=`<svg viewBox="0 0 170 112"><ellipse cx="85" cy="104" rx="80" ry="6" fill="#5a3b00" opacity=".16"/></svg>`;
const FENCE_F=`<svg viewBox="0 0 170 112">${paint('fence',0,14,170,91)}</svg>`;
const TROUGH_B=`<svg viewBox="0 0 170 112"><ellipse cx="90" cy="102" rx="82" ry="10" fill="#9a6338"/><ellipse cx="84" cy="100" rx="66" ry="6" fill="#b57a4a"/></svg>`;
const APPLE=(x,y,r,c='#ff4b4b')=>`<path d="M${x} ${y-r*.8} q1 ${-r*.5} ${r*.4} ${-r*.8}" stroke="#7a4a28" stroke-width="${r*.22}" fill="none" stroke-linecap="round"/><path d="M${x} ${y-r*.75} C${x+r*1.2} ${y-r*1.4} ${x+r*1.4} ${y+r*.9} ${x} ${y+r} C${x-r*1.4} ${y+r*.9} ${x-r*1.2} ${y-r*1.4} ${x} ${y-r*.75}Z" fill="${c}"/><ellipse cx="${x-r*.45}" cy="${y-r*.2}" rx="${r*.2}" ry="${r*.32}" fill="#fff" opacity=".6"/>`;
const TROUGH_F=`<svg viewBox="0 0 170 112">${paint('trough',5,33,160,71)}</svg>`;
const reed=(x,y,h,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">
  <path d="M0 0 Q-3 -18 0 ${-h-16}" stroke="#476728" stroke-width="3" fill="none"/>
  <g transform="translate(0 ${-h})">
    <rect x="-4" y="-13" width="8" height="24" rx="4" fill="#803819" stroke="#532815"/>
    <path d="M-1 -10 L-1 -3 M-1 0 V2" stroke="#df8b42" stroke-width="2" stroke-linecap="round"/>
  </g></g>`;
const POND_B=`<svg viewBox="0 0 210 120">${paint('pond',0,0,210,120)}</svg>`;
const POND_F=`<svg viewBox="0 0 210 120">${reed(22,100,56,-8)}${reed(38,104,70,-2)}${reed(56,106,54,4)}${reed(74,104,64,9)}
  ${[-30,-14,9,24,48].map((r,i)=>`<g transform="translate(${27+i*8} 104) rotate(${r}) scale(1 ${i%2?.94:.76})">
    <path d="M0 4 Q-14 -26 -7 -64 Q3 -48 5 -21 L5 3Z" fill="${i%2?'#689520':'#9db723'}" stroke="#45611b"/>
    <path d="M0 2 Q-6 -30 -7 -56 Q1 -34 3 -12Z" fill="#c6d548"/>
  </g>`).join('')}
  ${paint('leaf',20,90,58,25)}</svg>`;
const MILL=`<svg viewBox="0 0 120 170">${paint('mill',12,25,96,142)}<g class="blades">${[0,90,180,270].map(a=>`<g transform="rotate(${a} 60 58)"><path d="M60 58 V6" stroke="#a8643a" stroke-width="4" stroke-linecap="round"/><path d="M62 10 H78 V46 H62Z" fill="#ffe08a"/><path d="M70 10 V46 M62 22 H78 M62 34 H78" stroke="#d99a3a" stroke-width="2.4"/></g>`).join('')}<circle cx="60" cy="58" r="6" fill="#7d3b46"/></g></svg>`;
const SUN=toySun();
const NOTE=c=>`<svg viewBox="0 0 40 48"><path d="M14 38 V10 L34 5 V32" stroke="${c}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="9.5" cy="39" rx="7.5" ry="6" fill="${c}"/><ellipse cx="29.5" cy="34" rx="7.5" ry="6" fill="${c}"/></svg>`;
const DAISY=c=>`<svg viewBox="-24 -24 48 60"><path d="M0 0 V34" stroke="#6da63a" stroke-width="4" stroke-linecap="round"/>${[0,60,120,180,240,300].map(a=>`<ellipse cx="0" cy="-12" rx="7" ry="10" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="#ffb01f"/></svg>`;

/* ---------- voices: p is pitch, short ones are for the dance ---------- */
const VO={
  cow(p=1,q){const d=q?.42:1.15;voice(150*p,{f2:q?170*p:118*p,d,lp:260,lp2:950,q:3,a:.12,v:.26,vib:2,vibf:5});voice(300*p,{f2:q?340*p:236*p,d,lp:400,lp2:900,q:2,a:.14,v:.07,type:'triangle'})},
  horse(p=1,q){const d=q?.4:1.05;voice(880*p,{f2:(q?620:400)*p,d,lp:1500,lp2:2400,q:2,a:.04,v:.085,vib:70*p,vibf:12});voice(440*p,{f2:(q?310:200)*p,d,lp:900,lp2:1400,q:2,a:.05,v:.06,vib:36,vibf:12});if(!q){hiss({t:1.05,d:.16,f:700,q:.8,v:.12});hiss({t:1.22,d:.2,f:600,q:.8,v:.1})}},
  sheep(p=1,q){const d=q?.36:.85;voice(330*p,{f2:290*p,d,lp:800,lp2:1900,q:3,a:.04,v:.13,vib:34*p,vibf:q?11:8.5});voice(660*p,{f2:580*p,d,lp:1400,lp2:2200,q:2,a:.05,v:.03,vib:60*p,vibf:q?11:8.5})},
  pig(p=1,q){(q?[0]:[0,.24,.5]).forEach((t,i)=>{voice(190*p,{t,f2:(i===2?420:300)*p,d:i===2?.22:.15,lp:600,lp2:1700,q:6,a:.02,v:.14});hiss({t,d:.13,f:480,f2:900,q:2.5,v:.22})})},
  hen(p=1,q){(q?[0,.13]:[0,.17,.34,.54]).forEach((t,i,a)=>{const l=i===a.length-1;voice((l?560:430)*p,{t,f2:(l?860:560)*p,d:l?.24:.09,type:'square',lp:1100,lp2:2000,q:3,a:.012,v:.075})})},
  duck(p=1,q){(q?[0]:[0,.24,.48]).forEach((t,i)=>{voice((430-i*22)*p,{t,f2:(300-i*14)*p,d:.19,lp:900,lp2:2300,q:7,a:.015,v:.12});hiss({t,d:.08,f:1600,q:2,v:.05})})},
  chick(p=1,q){(q?[0]:[0,.14,.3]).forEach(t=>tone(2050*p,{t,f2:2800*p,d:.09,v:.07}))}};
VO.calf=(p=1,q)=>VO.cow(1.75*p,q);VO.lamb=(p=1,q)=>VO.sheep(1.5*p,q);
/* every animal moves in its own way; k is the .k box with its svg */
const an=(k,sel,kf,o)=>k.querySelectorAll(sel).forEach(e=>e.animate(kf,Object.assign({easing:'ease-in-out'},o)));
const MV={
  cow(k){an(k,'.hd',[{transform:'none'},{transform:'translateY(3px) rotate(4deg)',offset:.15},{transform:'translateY(-6px) rotate(-7deg) scale(1.06)',offset:.4},{transform:'translateY(-6px) rotate(-7deg) scale(1.06)',offset:.75},{transform:'none'}],{duration:1200});an(k,'.tl',[{transform:'rotate(0)'},{transform:'rotate(22deg)'},{transform:'rotate(-14deg)'},{transform:'rotate(0)'}],{duration:600,iterations:2})},
  horse(k){k.animate([{transform:'none'},{transform:'rotate(4deg) scale(1.04,.96)',offset:.12},{transform:'translateY(-8%) rotate(-15deg)',offset:.35},{transform:'translateY(-7%) rotate(-12deg)',offset:.6},{transform:'none',offset:.85},{transform:'none'}],{duration:1100,easing:'ease-in-out'});an(k,'.hd',[{transform:'rotate(0)'},{transform:'rotate(-8deg)'},{transform:'rotate(7deg)'},{transform:'rotate(-6deg)'},{transform:'rotate(0)'}],{duration:900})},
  sheep(k){k.animate([0,-9,0,-9,0].map((y,i)=>({transform:`translateY(${y}%) scale(${i%2?.97:1.03},${i%2?1.04:.97})`})).concat({transform:'none'}),{duration:900,easing:'ease-in-out'});an(k,'.hd',[{transform:'rotate(0)'},{transform:'rotate(-6deg)'},{transform:'rotate(6deg)'},{transform:'rotate(0)'}],{duration:450,iterations:2})},
  pig(k){k.animate([{transform:'none'},{transform:'rotate(-7deg) translateX(-4%)'},{transform:'rotate(7deg) translateX(4%)'},{transform:'rotate(-6deg) translateX(-3%)'},{transform:'rotate(5deg) translateX(2%)'},{transform:'none'}],{duration:850,easing:'ease-in-out'});an(k,'.tl',[{transform:'rotate(0) scale(1)'},{transform:'rotate(180deg) scale(1.3)'},{transform:'rotate(360deg) scale(1)'}],{duration:700})},
  hen(k){an(k,'.hd',[0,1,0,1,0,1,0].map(v=>({transform:v?'translate(5px,6px) rotate(9deg)':'none'})),{duration:800});an(k,'.wg',[0,1,0,1,0,1,0].map(v=>({transform:v?'rotate(-24deg) scaleY(1.25)':'none'})),{duration:800});hop(k,120,'-10%')},
  duck(k){k.animate([{transform:'none'},{transform:'rotate(-9deg) translate(-3%,-3%)'},{transform:'rotate(8deg) translate(3%,0)'},{transform:'rotate(-7deg) translate(-2%,-3%)'},{transform:'none'}],{duration:900,easing:'ease-in-out'});an(k,'.wg',[0,1,0,1,0].map(v=>({transform:v?'rotate(-28deg) scaleY(1.3)':'none'})),{duration:800})},
  chick(k){hop(k,0,'-22%');an(k,'.wg',[0,1,0,1,0].map(v=>({transform:v?'rotate(26deg)':'none'})),{duration:600})}};
MV.calf=MV.cow;MV.lamb=MV.sheep;
const NAME={cow:'Корова. Му-у!',horse:'Лошадка. И-го-го!',sheep:'Овечка. Бе-е!',pig:'Свинка. Хрю-хрю!',hen:'Курочка. Ко-ко-ко!',duck:'Уточка. Кря-кря!'};
const LONG={cow:1100,horse:1000,sheep:850,pig:700,hen:750,duck:680,chick:380,calf:1000,lamb:800};
let lastV=0;
/* the animal calls: voice, open mouth, own movement, a couple of notes */
function call(kind,k,o={}){const now=Date.now(),L=LONG[kind];if(now-lastV>140||o.force){lastV=now;VO[kind](o.p||1,o.q)}MV[kind](k);
  an(k,'.mo',[{opacity:0,transform:'scaleY(.3)'},{opacity:1,transform:'scaleY(1)',offset:.15},{opacity:1,transform:'scaleY(.6)',offset:.45},{opacity:1,transform:'scaleY(1)',offset:.75},{opacity:0,transform:'scaleY(.3)'}],{duration:L});
  if(!o.quiet){const [x,y]=box(k,.72,.12);notes(x,y,o.n||2)}}
function notes(x,y,n=2){for(let i=0;i<n;i++){const s=R(5,7)*U(),d=mk('i','pt',fx,NOTE(pick(['#ff5d6c','#ffffff','#9b5de5','#2f9ee0','#ff8c1a'])));d.style.cssText=`left:${(x-s/2).toFixed(1)}px;top:${(y-s/2).toFixed(1)}px;width:${s.toFixed(1)}px;height:${(s*1.2).toFixed(1)}px`;const dx=R(-9,9)*U(),dy=-R(10,18)*U();
  d.animate([{transform:'translate(0,0) scale(.3)',opacity:0},{transform:`translate(${dx*.3}px,${dy*.3}px) scale(1.1) rotate(-12deg)`,opacity:1,offset:.2},{transform:`translate(${dx*.8}px,${dy*.7}px) scale(1) rotate(12deg)`,opacity:1,offset:.7},{transform:`translate(${dx}px,${dy}px) scale(.8) rotate(-8deg)`,opacity:0}],{duration:R(1200,1700),delay:i*160,easing:'ease-out',fill:'backwards'}).onfinish=()=>d.remove()}}
const straw=(x,y,n=16)=>burst(x,y,{colors:['#ffd23f','#f2a72e','#fff0b0'],shapes:['rect'],n,r:18,g:.6});
const hearts=(x,y,n=8)=>burst(x,y,{colors:HEARTS,shapes:['heart'],n,r:14,g:-.4});

/* ---------- helpers for the steps ---------- */
/* put the previous step's things away: hidden, not removed, so that a finger that still holds one stays valid */
function clearYard(el){(el.gone||[]).forEach(p=>{if(p._gone)return;p._gone=1;p.style.pointerEvents='none';p.animate([{opacity:1,scale:'1'},{opacity:0,scale:'.5'}],{duration:420,easing:'ease-in',fill:'forwards'}).onfinish=()=>{p.style.display='none'}});el.gone=[];
  el.barn.classList.add('open0');el.barn.classList.remove('shut')}
const yard=el=>{clearYard(el);const L=mk('div','layer yard',el);el.gone=[L];return L};
function enter(p,i=0,d=250){p.animate([{transform:'translate(-50%,10%) scale(0)',opacity:0},{transform:'translate(-50%,-62%) scale(1.1,.94)',opacity:1,offset:.6},{transform:'translate(-50%,-47%) scale(1.04,.95)',offset:.8},{transform:'translate(-50%,-50%) scale(1)'}],{duration:620,delay:d+i*130,easing:'ease-out',fill:'backwards'})}
/* the barn steps back to make room, or comes closer */
function barnTo(el,L,P){const b=el.barn,r0=b.getBoundingClientRect();spot(b,L,P);const r1=b.getBoundingClientRect(),dx=r0.left+r0.width/2-r1.left-r1.width/2,dy=r0.top+r0.height/2-r1.top-r1.height/2;
  b.animate([{transform:`translate(-50%,-50%) translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${(r0.width/r1.width).toFixed(3)})`},{transform:'translate(-50%,-50%)'}],{duration:800,easing:'cubic-bezier(.5,0,.3,1)'})}
const FAR=[[13,43,34],[25,30,40]];
const flip=(s,f)=>f?`<div class="flip" style="transform:scaleX(-1)">${s}</div>`:s;
/* an animal on its own piece: can always be tapped */
function mkBeast(L,kind,html,Lp,Pp,i,f){const p=piece(L,'beast actor toy '+kind,flip(html,f),Lp,Pp);p._kind=kind;p._toy=()=>{call(kind,p._k);say(NAME[kind],{soft:true})};enter(p,i);return p}

/* step 0: somebody peeks from every corner of the yard */
function hideout(el,kind,cls,back,front,svg,g,L,P){const tr=v=>`translate(${v[0]}%,${v[1]}%) scale(${v[2]})`;
  const p=piece(el,'spot actor '+cls,`<div class="back">${back}</div><div class="bst" style="left:${g.x}%;top:${g.y}%;width:${g.w}%;transform:${tr(g.peek)}"><div class="bq"><div class="bk">${svg}</div></div></div><div class="front">${front}</div>`,L,P);
  const b=p.querySelector('.bst'),k=p.querySelector('.bk');p._s=p.querySelector('.bq');p._bst=b;p._bk=k;
  const t=T(p,g.f||[.55,.42],(x,y,n)=>{SFX.boing(1.1);SFX.chime(n);g.fx(x,y);const mid=[(g.peek[0]+g.out[0])/2,Math.min(g.peek[1],g.out[1])-(g.up||45),(g.peek[2]+g.out[2])/2];
      b.style.transform=tr(g.out);b.animate([{transform:tr(g.peek)},{transform:tr(mid),offset:.42,easing:'ease-in'},{transform:tr([g.out[0],g.out[1],g.out[2]]),offset:.8},{transform:tr(g.out)}],{duration:760,easing:'ease-out'});
      later(()=>{b.style.zIndex=3},300);later(()=>{call(kind,k);const [hx,hy]=box(k,.7,.3);hearts(hx,hy,4);if(g.land)g.land(...box(k,.5,.95))},640);later(()=>say(NAME[kind],{soft:true}),900)},
    ()=>{if(stageIx===0&&!busy||!g.barn)call(kind,k);else g.barn()});
  t.k=k;p._t0=t;return p}
const splash=(x,y,c,n=14)=>{burst(x,y,{colors:c,shapes:['dot'],n,r:14,g:.9,size:2})};

/* dev 1: hold a woolly sheep, the shears run over it, eyes appear, the wool becomes a scarf */
function shearStage(el){barnTo(el,...FAR);const L=yard(el),PL=[[21,73],[51,78],[80,73]],PP=[[31,49],[69,67],[31,85]],C=['#ff5d6c','#3a9be8','#9b5de5'];let tool=null,sn=0;
  const list=C.map((c,i)=>{const p=piece(L,'beast shaggy actor t',SHAGGY(c),[...PL[i],32],[...PP[i],40]);p._sh=p.querySelector('.shag');p._fr=p.querySelector('.fringe');enter(p,i);return p});
  const off=()=>{if(tool){const t=tool;tool=null;t.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}).onfinish=()=>t.remove()}};
  const st=holdStage({list,dur:2000,f:[.5,.55],
    onStart(){off();tool=mk('div','shears',fx,SHEARS);tool.style.width=17*U()+'px';tool.animate([{opacity:0},{opacity:1}],{duration:200});sn=0},
    onProg(p,v,now){p._sh.style.transform=`scale(${(1-.27*v).toFixed(3)})`;p._fr.style.transform=`translateY(${(-9*v).toFixed(1)}px) scale(${(1-.5*v).toFixed(3)})`;
      const r=p._k.getBoundingClientRect(),a=now/260,x=r.left+r.width*(.5+.36*Math.cos(a)),y=r.top+r.height*(.42+.24*Math.sin(a*1.6)),w=17*U();
      if(tool)tool.style.transform=`translate(${(x-w/2).toFixed(1)}px,${(y-w*.2).toFixed(1)}px) rotate(${(Math.sin(a)*25-20).toFixed(0)}deg)`;
      if(now-sn>150){sn=now;hiss({d:.07,f:4200,f2:2600,q:1.5,v:.07});const s=R(4,7)*U(),dx=R(-16,16)*U();part(x,y,s,'dot',pick(['#fff3df','#f3e5cd','#e9d8bd']),[{transform:'translate(0,0) scale(.4)',opacity:1},{transform:`translate(${dx*.7}px,${-9*U()}px) scale(1)`,opacity:1,offset:.35},{transform:`translate(${dx}px,${12*U()}px) scale(.7)`,opacity:0}],R(900,1300))}},
    onStop(){off()},
    onDone(p,x,y,i){off();p.classList.add('on');jelly(p._s);call('sheep',p._k,{p:1+i*.08});SFX.bloom(i+3);burst(x,y,{colors:['#fff','#fff3df','#f3e5cd'],shapes:['dot'],n:22,r:22,size:4,g:.4});later(()=>{const [hx,hy]=box(p._k,.7,.4);hearts(hx,hy,6);say(['Тёплый шарфик!','Красивая овечка!','Вот какая красота!'][i%3],{soft:true})},550)}});
  const e0=st.end;st.end=()=>{e0();off()};return st}

/* dev 2: somebody calls from the barn; who is it? a wrong animal answers with its own voice and laughs */
function whoStage(el){barnTo(el,[18,47,42],[30,36.5,53]);el.mill.classList.add('away');const L=yard(el),barn=el.barn,PL=[[42,76],[65,72],[88,76]],PP=[[20,66],[50,84],[80,66]],kinds=Object.keys(NAME).sort(()=>Math.random()-.5).slice(0,3),order=[0,1,2].sort(()=>Math.random()-.5);
  later(()=>barn.classList.add('shut'),250);
  const list=kinds.map((k,i)=>mkBeast(L,k,beast(k),[...PL[i],27],[...PP[i],k==='hen'||k==='duck'?31:34],i,i===2));
  const bub=piece(L,'bubb toy',`<svg viewBox="0 0 130 110"><path d="M26 74 Q14 92 2 98 Q26 102 46 90Z" fill="#fff"/><ellipse cx="70" cy="50" rx="58" ry="46" fill="#fff"/></svg><div class="nt">${NOTE('#ff5d6c')}</div><div class="who"></div>`,[41,34,26],[77,29,36]);
  const friend=mk('div','friend',barn._k);let r=0,ans=null,tries=0,rid=0;
  const fp=p=>box(p._k,.5,.55);
  const st={kind:'who',miss:0,lock:true,selfHint:true,
    begin(){later(round,1100);every(()=>{if(ST===st&&!st.lock&&!busy&&Date.now()-lastAct>4200)sing()},5200)},
    down(e){const p=e.target.closest('.p');if(p===barn||p===bub){press(p===bub?bub._s:barn._k);if(!st.lock){lastAct=Date.now();sing();show()}return true}
      if(!p||!list.includes(p))return false;press(p._s);if(st.lock){MV[p._kind](p._k);SFX.tick();return true}
      if(p===ans)right(p);else{st.miss++;tries++;st.lock=true;call(p._kind,p._k);later(()=>{SFX.giggle(1.1);wiggle(p._s,500)},LONG[p._kind]*.8);later(()=>{if(ST!==st)return;st.lock=false;lastAct=Date.now();show();sing()},LONG[p._kind]+500)}return true},
    gesture(){if(st.lock||!ans)return null;const [x,y]=fp(ans);return {t:'tap',x,y}},
    hint(){if(st.lock||!ans)return;show();sing();const [x,y]=fp(ans);later(()=>{if(ST===st&&!st.lock){demoTap(x,y);gPoint(x,y)}},700)},
    end(){barn.classList.remove('shut');friend.style.display='none';el.mill.classList.remove('away')}};
  function sing(){if(!ans)return;const k=ans._kind;lastV=Date.now();VO[k](.96);[0,300,600].forEach(d=>later(()=>{if(ST===st){const [x,y]=box(barn._k,.5,.62);notes(x,y,1)}},d));barn._k.animate([{transform:'rotate(0)'},{transform:'rotate(-1.6deg) scale(1.02,.99)'},{transform:'rotate(1.6deg) scale(1,1.02)'},{transform:'rotate(-1deg)'},{transform:'rotate(0)'}],{duration:640,easing:'ease-in-out'});jelly(bub._s)}
  function show(){if(bub.classList.contains('see'))return;bub.classList.add('see');SFX.pop()}
  function round(){if(ST!==st)return;ans=list[order[r]];tries=0;bub.classList.remove('see');bub.classList.add('up');bub.querySelector('.who').innerHTML=FACE(ans._kind);barn.classList.add('shut');const id=++rid;
    later(()=>{if(ST!==st)return;sing();const [x,y]=box(bub);lookAt(x,y,1600)},350);later(()=>{if(ST===st&&rid===id){st.lock=false;lastAct=Date.now()}},900);
    later(()=>{if(ST===st&&rid===id&&!st.lock)show()},2300);if(!r)later(()=>{if(ST===st&&rid===id&&!st.lock)st.hint()},4200)}
  function right(p){st.lock=true;buzz(20);gHop();const k=p._kind;show();call(k,p._k,{n:3});const [x,y]=fp(p);burst(x,y,{colors:GOLD,shapes:['star','dot'],n:18,r:20});SFX.chime(r+3);
    later(()=>{if(ST!==st)return;barn.classList.remove('shut');SFX.tada();friend.innerHTML=beast(k);friend.style.display='';friend.animate([{transform:'translateY(30%) scale(.2)',opacity:0},{transform:'translateY(-14%) scale(1.12)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:600,easing:'ease-out'});const [bx,by]=box(barn._k,.5,.7);straw(bx,by,12);hearts(bx,by,8);hopS(p._s,0,'-22%');say(NAME[k].split('.')[0]+'!',{soft:true})},700);
    later(()=>{if(ST===st){an(barn,'.friend .hd',[{transform:'none'},{transform:'rotate(-9deg)'},{transform:'rotate(9deg)'},{transform:'none'}],{duration:700});VO[k](1.1,1);MV[k](p._k)}},1450);
    r++;if(r>=3){later(()=>{bub.classList.remove('up')},1500);later(()=>{if(ST===st)stageDone()},1300);return}
    later(()=>{if(ST!==st)return;bub.classList.remove('up','see');friend.animate([{transform:'none',opacity:1},{transform:'translateY(10%) scale(.6)',opacity:0}],{duration:300}).onfinish=()=>{friend.style.display='none'};barn.classList.add('shut')},2500);later(round,3000)}
  friend.style.display='none';return st}

/* dev 3: bring the babies to their mothers */
function babyStage(el){barnTo(el,...FAR);const L=yard(el);
  const M=[['cow',[41,50,30],[21,53,38],'#ff5d6c',[.24,.8]],['hen',[65,51,25],[50,71,30],'#ff9f1c',[.2,.86]],['sheep',[88,50,29],[78,53,36],'#9b5de5',[.24,.82]]];
  const homes=M.map(([k,l,p,color,f],i)=>({p:mkBeast(L,k,beast(k),l,p,i),color,f,gw:'86%',k}));
  const B=[['calf',CALF,[23,25],0],['chick',CHICK,[16,20],1],['lamb',LAMB,[22,25],2]],s=pick([[1,2,0],[2,0,1]]),XL=[41,65,88],XP=[18,50,82];
  const items=B.map(([k,svg,w,h],i)=>{const n=s[i],p=piece(L,'baby actor '+k,svg,[XL[n],84,w[0]],[XP[n],88,w[1]]);p._kind=k;enter(p,i+3);return {p,color:homes[h].color,home:homes[h],k}}).sort(()=>Math.random()-.5);
  const WITH={calf:'Телёнок с мамой!',chick:'Цыплёнок с мамой!',lamb:'Ягнёнок с мамой!'};
  return dragStage({items,homes,choices:3,R:15,delay:1300,
    onPick(it){VO[it.k](1.05,1);an(it.p._k,'.mo',[{opacity:1},{opacity:1},{opacity:0}],{duration:400})},
    onRight(it,h,x,y,i){SFX.chime(i+3);straw(x,y,8);later(()=>{call(h.k,h.p._k,{force:1});const [hx,hy]=box(h.p._k,.5,.4);hearts(hx,hy,12);
        it.p._s.animate([{transform:'rotate(0)'},{transform:'rotate(10deg) translateX(8%)'},{transform:'rotate(4deg) translateX(3%)'},{transform:'rotate(10deg) translateX(8%)'},{transform:'rotate(0)'}],{duration:1100,easing:'ease-in-out'})},260);
      later(()=>call(it.k,it.p._k,{force:1,quiet:1}),1100);later(()=>say(WITH[it.k],{soft:true}),700)},
    onWrong(it,h){call(h.k,h.p._k);later(()=>SFX.giggle(1.15),LONG[h.k]*.7)}})}

/* simple 1: tap a nest, the hen hops off, the egg cracks, a chick is born */
const NEST_F=`<svg viewBox="0 0 140 130"><path d="M10 92 C14 84 126 84 130 92 C128 118 108 126 70 126 C32 126 12 118 10 92Z" fill="#b66a24"/>
  ${[0,1,2].map(row=>`<g transform="translate(70 ${94+row*8}) scale(${1-row*.11} .95)">
    <path d="M-58 0 Q0 21 58 0" fill="none" stroke="#643617" stroke-width="9" stroke-linecap="round"/>
    ${Array.from({length:15},(_,i)=>{const x=(i-7)*7.6;return `<path transform="translate(${x} ${10-x*x/350}) rotate(${-x/3})" d="M-7 3 Q-6 -3 0 -4 L7 -3 Q6 3 0 4Z" fill="${['#e69332','#f3b34d','#d28228'][(i+row)%3]}" stroke="#96511c" stroke-width=".8"/>`}).join('')}
  </g>`).join('')}
  <path d="M12 96 C30 106 110 106 128 96" stroke="#f9c95a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M8 90 l-7 -5 M132 90 l8 -6 M18 116 l-8 4 M122 114 l8 5" stroke="#b87420" stroke-width="4" stroke-linecap="round"/></svg>`;
const NEST_B=`<svg viewBox="0 0 140 130"><ellipse cx="70" cy="124" rx="64" ry="5" fill="#5a3b00" opacity=".18"/><ellipse cx="70" cy="92" rx="58" ry="12" fill="#a8671c"/></svg>`;
const EGG=`<svg viewBox="0 0 60 76"><g class="eb"><path d="M4 44 L13 37 L21 45 L30 37 L39 45 L47 37 L56 44 C56 64 44 74 30 74 C16 74 4 64 4 44Z" fill="#fff6e6"/><path d="M8 54 C12 68 24 74 34 73 C22 70 14 62 8 54Z" fill="#e6cfa8" opacity=".6"/></g><g class="et"><path d="M4 45 C4 22 18 2 30 2 C42 2 56 22 56 45 L47 38 L39 46 L30 38 L21 46 L13 38Z" fill="#fffaf0"/><ellipse cx="20" cy="22" rx="4.5" ry="8" fill="#fff" transform="rotate(20 20 22)"/><circle cx="38" cy="26" r="3" fill="#f3d3a2"/><circle cx="28" cy="34" r="2.2" fill="#f3d3a2"/><circle cx="44" cy="36" r="2" fill="#f3d3a2"/></g></svg>`;
function nestStage(el){barnTo(el,...FAR);const L=yard(el),PL=[[15,73],[38,77],[62,77],[85,73]],PP=[[27,54],[73,54],[27,81],[73,81]],list=[];
  const CNT=['Один цыплёнок!','Два цыплёнка!','Три цыплёнка!','Четыре цыплёнка!'];
  PL.forEach((l,i)=>{const p=piece(L,'nest actor',`<div class="back">${NEST_B}</div><div class="hen">${flip(`<div class="hk">${beast('hen')}</div>`,i%2)}</div><div class="egg">${EGG}</div><div class="chk"><div class="ck">${CHICK}</div></div><div class="front">${NEST_F}</div>`,[...l,25],[...PP[i],36]);
    const hen=p.querySelector('.hen'),hk=p.querySelector('.hk'),egg=p.querySelector('.egg'),ck=p.querySelector('.ck'),side=i%2?1:-1;enter(p,i);
    T(p,[.5,.5],(x,y,n)=>{straw(x,y,10);call('hen',hk,{p:1+n*.05,n:1});hen.style.transform=`translate(${side*36}%,-30%) scale(.86)`;hen.animate([{transform:'none'},{transform:`translate(${side*20}%,-70%) scale(1)`,offset:.45},{transform:`translate(${side*36}%,-30%) scale(.86)`}],{duration:560,easing:'ease-out'});
      egg.animate([{transform:'rotate(0)'},{transform:'rotate(-12deg)'},{transform:'rotate(12deg)'},{transform:'rotate(-14deg)'},{transform:'rotate(10deg)'},{transform:'rotate(0)'}],{duration:460,delay:380});later(()=>SFX.tick(),480);later(()=>SFX.tick(),620);
      later(()=>{p.classList.add('born');const [ex,ey]=box(egg,.5,.4);hiss({d:.07,f:3000,v:.3});SFX.pop();burst(ex,ey,{colors:['#fffaf0','#fff','#ffdc3e'],shapes:['dot','star'],n:16,r:16});SFX.chime(n+3);later(()=>{call('chick',ck,{force:1});numPop(ex,ey-13*U(),n+1);say(CNT[n],{soft:true})},260)},880)},
    ()=>{if(p.classList.contains('born'))call('chick',ck,{p:R(.9,1.15)});call('hen',hk,{quiet:1})},list)});
  return tapStage(list)}

/* simple 2: tap a bowl, the treat flies into the mouth behind it */
const BOWL=c=>`<svg viewBox="0 0 100 60"><ellipse cx="50" cy="55" rx="40" ry="5" fill="#5a3b00" opacity=".18"/><path d="M6 20 H94 C92 44 80 55 50 55 C20 55 8 44 6 20Z" fill="${c}"/><ellipse cx="50" cy="20" rx="44" ry="8" fill="#fff" opacity=".45"/><path d="M20 36 Q50 46 80 36" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/></svg>`;
const FOOD={
  cow:`<svg viewBox="0 0 100 80"><g stroke-linecap="round" stroke-width="7" fill="none"><path d="M50 78 C46 50 34 34 20 28 M50 78 C50 44 48 28 46 12 M50 78 C54 50 66 34 82 26" stroke="#5fae3a"/><path d="M50 78 C48 56 36 48 26 50 M50 78 C54 58 66 52 76 52" stroke="#7fcb4e"/></g><g fill="#ff7ab0"><circle cx="20" cy="26" r="10"/><circle cx="46" cy="12" r="11"/><circle cx="82" cy="24" r="10"/></g><g fill="#ffd0e4"><circle cx="18" cy="22" r="3.4"/><circle cx="44" cy="8" r="3.8"/><circle cx="80" cy="20" r="3.4"/></g></svg>`,
  horse:`<svg viewBox="0 0 100 80"><g transform="rotate(24 50 40)"><path d="M58 18 C64 4 76 2 80 -4 M54 16 C54 2 62 -4 60 -12 M62 22 C74 14 82 16 90 12" stroke="#5fae3a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M46 16 C58 8 72 22 66 34 C56 54 36 76 26 80 C22 70 32 30 46 16Z" fill="#ff8a24"/><path d="M44 30 l12 5 M38 44 l10 4 M34 58 l7 3" stroke="#e06a00" stroke-width="4" stroke-linecap="round"/></g></svg>`,
  pig:`<svg viewBox="0 0 100 80">${APPLE(34,50,24)}${APPLE(68,54,21,'#ffb82e')}<path d="M44 26 q12 -14 22 -8 q-6 12 -22 8Z" fill="#6dbb45"/></svg>`,
  hen:`<svg viewBox="0 0 100 80"><g transform="rotate(12 50 40)"><path d="M50 0 C70 6 74 56 50 78 C26 56 30 6 50 0Z" fill="#ffd23f"/><g fill="#f2ab1c">${[16,30,44,58].map(y=>`<circle cx="41" cy="${y}" r="4"/><circle cx="51" cy="${y-5}" r="4"/><circle cx="60" cy="${y}" r="4"/>`).join('')}</g><path d="M50 80 C24 74 22 48 28 34 C40 48 46 62 50 80Z M50 80 C76 74 78 48 72 34 C60 48 54 62 50 80Z" fill="#7cc24a"/></g></svg>`};
function feedStage(el){barnTo(el,...FAR);const L=yard(el),K=['cow','pig','horse','hen'],XL=[15,38,62,85],PP=[[26,43],[74,43],[26,73],[74,73]],C=['#3a9be8','#ff5d6c','#9b5de5','#2fa88a'],list=[];
  const EAT=['Ням-ням!','Вкусно!','Спасибо!','Ам!'];
  K.forEach((k,i)=>{const b=mkBeast(L,k,beast(k),[XL[i],55,k==='hen'?25:28],[...PP[i],k==='hen'?25:29],i,i%2),fl=!!(i%2);
    const p=piece(L,'bowl actor',`<div class="fd">${FOOD[k]}</div>${BOWL(C[i])}`,[XL[i],85,17],[PP[i][0],PP[i][1]+14,20]),fd=p.querySelector('.fd');enter(p,i+2);
    T(p,[.5,.4],(x,y,n)=>{SFX.pick();const [mx,my]=box(b._k,fl?.29:.71,.5),[fx0,fy0]=box(fd),dx=mx-fx0,dy=my-fy0;p.style.zIndex=5;
      fd.animate([{transform:'none'},{transform:`translate(${(dx*.5).toFixed(1)}px,${(dy-9*U()).toFixed(1)}px) rotate(-20deg) scale(1.15)`,offset:.5,opacity:1},{transform:`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) rotate(10deg) scale(.5)`,opacity:1,offset:.95},{transform:`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(.2)`,opacity:0}],{duration:620,easing:'ease-in-out',fill:'forwards'});
      an(b,'.mo',[{opacity:0},{opacity:1,offset:.3},{opacity:1,offset:.9},{opacity:0}],{duration:650});
      later(()=>{const [cx,cy]=box(b._k,fl?.29:.71,.5);[0,170,340,510].forEach(t=>later(()=>{hiss({d:.08,f:1100,f2:600,q:1.2,v:.28});burst(cx,cy,{colors:[['#5fae3a','#ff7ab0'],['#ff4b4b','#ffb82e'],['#ff8a24','#ffb25e'],['#ffd23f','#f2ab1c']][i],shapes:['dot'],n:4,r:9,g:1,size:1.6,d:600})},t));
        an(b,'.hd',[0,1,0,1,0,1,0,1,0].map(v=>({transform:v?'translateY(4px) scale(1.05,.94)':'none'})),{duration:700})},600);
      later(()=>{SFX.chime(n+3);const [hx,hy]=box(b._k,.5,.2);hearts(hx,hy,7);call(k,b._k,{n:1});say(EAT[n%4],{soft:true})},1330)},
    ()=>{call(k,b._k)},list)});
  return tapStage(list)}

/* finale: everybody dances, voices on the beat */
function dance(el){barnTo(el,[50,38,44],[50,33,52]);const L=yard(el),beat=290;
  const D=[['cow',beast('cow'),[13,60,28],[20,60,34]],['horse',beast('horse'),[87,60,29],[80,60,35]],['pig',beast('pig'),[31,74,25],[50,66,30]],['sheep',beast('sheep'),[69,74,26],[20,81,32]],['hen',beast('hen'),[50,66,20],[80,81,28]],['duck',beast('duck'),[50,88,20],[50,84,26]],['chick',CHICK,[18,87,10],[33,93,12]],['chick',CHICK,[82,87,10],[66,94,12]],['calf',CALF,[33,91,15],[8,93,16]],['lamb',LAMB,[66,91,15],[90,94,15]]];
  const P=D.map(([k,s,l,p],i)=>{const q=piece(L,'beast actor '+k,flip(s,i%2),l,p);q._kind=k;enter(q,i*.4,100);return q});
  P.forEach((p,i)=>{p._s.animate([{transform:'translateY(0) rotate(0) scale(1.05,.94)'},{transform:'translateY(-17%) rotate(-7deg) scale(.96,1.05)',offset:.25},{transform:'translateY(0) rotate(0) scale(1.05,.94)',offset:.5},{transform:'translateY(-17%) rotate(7deg) scale(.96,1.05)',offset:.75},{transform:'translateY(0) rotate(0) scale(1.05,.94)'}],{duration:beat*4,delay:700+(i%2)*beat,iterations:Infinity,easing:'ease-in-out'})});
  const S=[['cow',1],['hen',1],['pig',1],['duck',1],['cow',1.12],['sheep',1],['hen',1.12],['horse',1],['cow',1.26],['pig',1.2],['duck',1.2],['sheep',1.2]];
  S.forEach(([k,p],i)=>later(()=>{const b=P.find(q=>q._kind===k);VO[k](p,1);an(b,'.mo',[{opacity:1},{opacity:1},{opacity:0}],{duration:380});const [x,y]=box(b._k,.6,.1);notes(x,y,1);hiss({d:.05,f:i%2?5200:1800,v:i%2?.08:.14,q:.8});tone(i%2?147:98,{d:.16,v:.16})},900+i*beat));
  [600,1800,3000].forEach((d,i)=>later(()=>{const x=innerWidth*[.25,.75,.5][i],y=innerHeight*.3;straw(x,y,22);hearts(x,y,8)},d));el.mill.classList.add('fast')}

let bird=0;
ACTS.farm={id:'farm',name:'Ферма',cheer:'Му-у-у!',tint:'#ffae4d',bg:'linear-gradient(#ff9a4a,#ffc46b 30%,#ffe6a6 58%)',
 icon:`<svg viewBox="-42 -42 84 84">${HEAD.cow()}</svg>`,
 /* G major, a hoedown in two answers; the bass walks root - fifth */
 music:{bpm:112,wave:'triangle',
  lead:[74,0,71,74,76,74,71,0, 69,71,72,69,71,0,67,0, 74,0,71,74,76,0,79,0, 78,76,74,72,71,69,67,0],
  bass:[43,0,50,0,43,0,50,0, 45,0,50,0,43,0,47,0, 43,0,50,0,48,0,52,0, 50,0,45,0,43,0,43,0]},
 tell:{dev:['Кто живёт на ферме?','Держи пальчик, стриги овечку!','Кто это зовёт?','Отведи малышей к мамам!'],simple:['Кто живёт на ферме?','Кто там в гнёздышке?','Накорми зверят!']},
 build(el){
  const sun=piece(el,'sun toy actor',SUN,[82,27,22],[61,17,23]);sun._toy=()=>{spinK(sun._k);const [x,y]=box(sun._k);burst(x,y,{colors:GOLD,n:10,r:16});SFX.chime(6)};
  el.mill=piece(el,'mill toy',MILL,[62,36,25],[84,31.5,27]);el.mill._toy=()=>{el.mill.classList.toggle('fast');SFX.whoosh();const [x,y]=box(el.mill._k,.5,.34);burst(x,y,{colors:GOLD,n:8,r:14})};
  mk('div','rail',el,Array.from({length:4},()=>`<svg viewBox="0 0 200 50"><rect x="0" y="14" width="200" height="6" fill="#fff3dd"/><rect x="0" y="30" width="200" height="6" fill="#fff3dd"/>${[20,70,120,170].map(x=>`<rect x="${x-5}" y="4" width="10" height="44" rx="4" fill="#fff9ee"/>`).join('')}</svg>`).join(''));
  const G0=[[6,93],[29,88],[52,96],[71,64],[93,92],[37,60],[95,72]];G0.forEach(([x,y],i)=>{const d=mk('div','tuft',el,i%3?`<svg viewBox="0 0 40 24"><path d="M4 24 q2 -16 8 -20 q0 12 2 20 q3 -18 8 -22 q0 14 1 22 q5 -14 11 -16 q-3 10 -4 16Z" fill="${i%2?'#8aa832':'#d9d768'}"/></svg>`:DAISY('#fff'));d.style.cssText=`left:${x}%;top:${y}%`});
  /* who hides where */
  const moo=()=>{const b=el.barn;press(b._k);SFX.boop();VO.horse(1);an(b,'.loft .hd',[{transform:'none'},{transform:'rotate(-12deg)'},{transform:'rotate(10deg)'},{transform:'none'}],{duration:800})};
  el.barn=hideout(el,'cow','barn',BARN+`<div class="loft"><svg viewBox="-40 -42 80 80"><g class="hd">${HEAD.horse()}</g></svg></div>`,BARN_FRONT,beast('cow'),{x:26,y:49,w:48,peek:[0,6,.86],out:[4,54,1.3],up:26,f:[.6,.36],fx:(x,y)=>straw(x,y),barn:moo},[19,49,46],[30,35.5,53]);
  const spots=[
   hideout(el,'hen','hay',HAY_B,HAY_F,beast('hen'),{x:26,y:-22,w:50,peek:[0,2,1],out:[0,58,1.12],fx:(x,y)=>straw(x,y,22)},[41,55,28],[79,50,37]),
   hideout(el,'sheep','fence',FENCE_B,FENCE_F,beast('sheep'),{x:18,y:-18,w:62,peek:[0,-15,1],out:[2,44,1.12],fx:(x,y)=>burst(x,y,{colors:['#8fbf3f','#ffb01f','#fff'],shapes:['leaf'],n:16,r:18})},[86,56,31],[25,69,42]),
   hideout(el,'pig','trough',TROUGH_B,TROUGH_F,beast('pig'),{x:20,y:-26,w:58,peek:[0,-4,1],out:[2,50,1.16],fx:(x,y)=>burst(x,y,{colors:['#ff4b4b','#ffb82e','#8fce3f'],shapes:['dot'],n:14,r:18}),land:(x,y)=>splash(x,y,['#9a6338','#b57a4a'])},[49,85,31],[75,70.5,42]),
   hideout(el,'duck','pond',POND_B,POND_F,beast('duck',1),{x:2,y:2,w:40,peek:[0,-6,1],out:[88,8,1.12],up:30,fx:(x,y)=>splash(x,y,['#fff','#bfeaff','#7fd3f0'],18),land:(x,y)=>{splash(x,y,['#fff','#bfeaff']);ring(x,y,'#fff',22);SFX.bubble(.07)}},[81,85,42],[50,88.5,54])];
  el.gone=[el.barn._bst,...spots];
 },
 ambient(x,y){lookAt(x,y,1500);if(y>innerHeight*.5){const s=9*U(),d=mk('i','pt',fx,DAISY(pick(['#fff','#ff9ec4','#ffe27a','#ffb3b8'])));d.style.cssText=`left:${x-s/2}px;top:${y-s*.45}px;width:${s}px;height:${s*1.25}px;transform-origin:50% 95%`;
    d.animate([{transform:'scale(0) rotate(-30deg)'},{transform:'scale(1.15) rotate(8deg)',offset:.14},{transform:'scale(1) rotate(0)',offset:.22},{transform:'scale(1) rotate(0)',opacity:1,offset:.85},{transform:'scale(.6)',opacity:0}],{duration:2600,easing:'ease-out'}).onfinish=()=>d.remove();SFX.chime(Math.floor(R(0,6)))}
   else{burst(x,y,{colors:['#fff','#fff0b0','#ffd23f'],n:8,r:12});if(Date.now()-bird>1200){bird=Date.now();butterfly(x,y);VO.chick(1.2)}}},
 g:[[34,15],[36,15]],
 simple:[el=>nestStage(el),el=>feedStage(el)],
 dev:[el=>shearStage(el),el=>whoStage(el),el=>babyStage(el)],
 finale:dance
};
})();
