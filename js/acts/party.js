'use strict';
(()=>{
const CANDLE=c=>`<svg viewBox="0 0 30 80"><g class="flame"><ellipse class="gl" cx="15" cy="17" rx="14" ry="17" fill="#ffd23f" opacity=".3"/><g class="fl"><path d="M15 1 C25 13 24 25 15 30 C6 25 5 13 15 1Z" fill="#ff9f1c"/><path d="M15 11 C20 18 20 25 15 28 C10 25 10 18 15 11Z" fill="#ffe66d"/></g></g><path d="M15 26 V33" stroke="#3b2547" stroke-width="2" stroke-linecap="round"/><rect x="8" y="32" width="14" height="46" rx="3" fill="${c}"/><path d="M8 43 L22 37 M8 55 L22 49 M8 67 L22 61" stroke="#fff" stroke-width="3.5" opacity=".75"/></svg>`;
function cakeSvg(){let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  let s=`<svg viewBox="0 0 200 200"><ellipse cx="100" cy="194" rx="92" ry="5" fill="#000" opacity=".15"/><ellipse cx="100" cy="186" rx="96" ry="10" fill="#fff"/><rect x="20" y="118" width="160" height="66" rx="12" fill="#ff8fb8"/><path d="M152 118 H168 Q180 118 180 130 V172 Q180 184 168 184 H152Z" fill="#c2185b" opacity=".12"/>`;
  const cols=['#ffd23f','#3a86ff','#3ec46d','#ffffff','#9b5de5'];
  for(let i=0;i<18;i++){const x=28+rnd()*140,y=140+rnd()*36;s+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="7" height="2.6" rx="1.3" fill="${cols[i%5]}" transform="rotate(${(rnd()*180).toFixed(0)} ${(x+3.5).toFixed(1)} ${(y+1.3).toFixed(1)})"/>`}
  s+=`<rect x="16" y="110" width="168" height="18" rx="9" fill="#fff"/>`;
  for(let x=26;x<180;x+=16)s+=`<rect x="${x-4}" y="118" width="8" height="${(8+rnd()*12).toFixed(1)}" rx="4" fill="#fff"/>`;
  s+=`<rect x="48" y="70" width="104" height="50" rx="10" fill="#ffe08a"/><path d="M128 70 H142 Q152 70 152 80 V110 Q152 120 142 120 H128Z" fill="#b8860b" opacity=".12"/><rect x="44" y="62" width="112" height="16" rx="8" fill="#ff6fa5"/>`;
  for(let x=54;x<152;x+=14)s+=`<rect x="${x-3.5}" y="70" width="7" height="${(6+rnd()*10).toFixed(1)}" rx="3.5" fill="#ff6fa5"/>`;
  return s+'</svg>'}
function buntSvg(){const cols=['#ffd23f','#4dd8e6','#ff6fb5','#3ec46d','#ff9f1c'];let s='<svg class="bunt" viewBox="0 0 1000 100" preserveAspectRatio="none"><path d="M0 8 Q250 56 500 8 Q750 56 1000 8" stroke="#fff" stroke-opacity=".7" stroke-width="3" fill="none"/>';
  for(let i=0;i<16;i++){const x=31+i*62.5,t=(x%500)/500,y=8+96*t*(1-t)*.5;s+=`<path d="M${(x-24).toFixed(1)} ${y.toFixed(1)} L${(x+24).toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y+46).toFixed(1)}Z" fill="${cols[i%5]}"/>`}
  return s+'</svg>'}

function blowOut(p,x,y){p.classList.add('out');SFX.puff();for(let k=0;k<7;k++)part(x+R(-1,1)*U(),y,R(2,3.5)*U(),'dot','rgba(255,255,255,.75)',[{transform:'translate(0,0) scale(.5)',opacity:.9},{transform:`translate(${(R(-3,3)*U()).toFixed(1)}px,${(-R(8,14)*U()).toFixed(1)}px) scale(1.6)`,opacity:0}],R(900,1300),k*60,'ease-out')}
function relight(p,x,y){p.classList.remove('out');burst(x,y,{colors:['#ffd23f','#ff9f1c','#fff3b0'],shapes:['star','dot'],n:12,r:12});SFX.flame(2)}

ACTS.party={id:'party',name:'Праздник',cheer:'Ура-а-а!',tint:'#a23b9b',bg:'linear-gradient(#4b2382,#9c3a9e 55%,#e0618e)',
 icon:GIFT('#3a86ff','#ffd23f'),
 build(el){
  for(let i=0;i<24;i++){const s=R(2,4);mk('i','tw',el).style.cssText=`left:${R(0,100)}%;top:${R(10,70)}%;width:${s}px;height:${s}px;background:${pick(['#fff','#ffe27a','#ffc2d6'])};animation-delay:${-R(0,3)}s`}
  mk('div','',el,buntSvg());mk('div','table',el);
  const cake=piece(el,'cake',cakeSvg(),[50,63,50],[50,62,74]);
  el.candles=[];
  [['#6ad1ff',34],['#8ee07a',50],['#ffb3d1',66]].forEach(([c,x],i)=>{const p=piece(cake._k,'candle',CANDLE(c),`--x:${x}%;--y:16.5%;--w:13%`);el.candles.push(p);p._c=c;
   T(p,[.5,.2],(x,y,n,t)=>{hop(t.k,0,'-8%');burst(x,y,{colors:['#ffd23f','#ff9f1c','#fff3b0','#fff'],shapes:['star','dot'],n:16,r:16});ring(x,y,'#ffd23f',14);SFX.flame(n)},
    (x,y,t)=>{t.k.querySelector('.flame').animate([{transform:'scale(1)'},{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:500});burst(x,y,{colors:['#ffd23f','#ff9f1c'],n:8,r:10});SFX.chime(Math.floor(R(4,10)))})});
  [['#3a86ff','#ffd23f','panda',[15,76,20],[24,88,30]],['#3ec46d','#ff4d6d','cat',[85,76,20],[76,88,30]]].forEach(([c,r,kind,L,P],i)=>{const p=piece(el,'gift actor',`<div class="ani">${animal(kind)}</div>${GIFT(c,r)}`,L,P);const ani=p.querySelector('.ani');
   T(p,[.5,.55],(x,y,n,t)=>{t.k.querySelector('.lid').animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${i?10:-10}px,-70px) rotate(${i?160:-160}deg)`,opacity:1,offset:.6},{transform:`translate(${i?16:-16}px,-110px) rotate(${i?260:-260}deg)`,opacity:0}],{duration:900,easing:'cubic-bezier(.2,.8,.4,1)',fill:'forwards'});
     burst(x,y-4*U(),{shapes:['rect','star','dot'],n:28,r:26});SFX.pop();later(()=>{SFX.boing(i?1.2:.9);const [ax,ay]=box(ani,.5,.4);ring(ax,ay,'#fff',16)},350)},
    (x,y,t)=>{hop(ani.firstChild,0,'-20%');SFX.giggle(i?1.2:.9);const [ax,ay]=box(ani,.5,.3);burst(ax,ay,{colors:HEARTS,shapes:['heart'],n:5,r:10,g:-.3})})});
 },
 g:[[22,34],[20,30]],
 simple:[el=>tapStage(el.candles.map(p=>{const t=T(p,[.5,.2],(x,y,n)=>{blowOut(p,x,y);SFX.chime(n+4)},(x,y)=>{relight(p,x,y)},[]);t.cls='out';return t}))],
 dev:[el=>orderStage({list:el.candles,count:6,f:[.5,.2],
   onActive:p=>{const [x,y]=box(p._k,.5,.2);ring(x,y,'#fff',16,800);burst(x,y-5*U(),{colors:GOLD,shapes:['star'],n:6,r:7,size:1.8,d:700});SFX.sparkle()},
   onRight:(p,x,y,i)=>{if(p.classList.contains('out'))relight(p,x,y);else blowOut(p,x,y);numPop(x,y-9*U(),i+1);SFX.note(i)},
   onWrong:p=>{wiggle(p._k,450);SFX.boop()}}),
  el=>simonStage({list:el.candles,f:[.5,.2],rounds:[2,2,3],begin(){el.candles.forEach(p=>p.classList.remove('out'))},flash:(p,i)=>{const [x,y]=box(p._k,.5,.2);hop(p._k,0,'-12%');p._k.querySelector('.flame').animate([{transform:'scale(1)'},{transform:'scale(1.8)'},{transform:'scale(1)'}],{duration:500});ring(x,y,p._c,20,700);burst(x,y,{colors:[p._c,'#fff','#ffd23f'],n:10,r:12,size:1.8,d:700});SFX.note(i)}})],
 finale(el){el.candles.forEach(c=>c.classList.remove('out'));el.candles.forEach((c,i)=>later(()=>c._k.querySelector('.flame').animate([{transform:'scale(1)'},{transform:'scale(1.7)'},{transform:'scale(1)'}],{duration:600}),i*150));
  for(let k=0;k<9;k++)later(()=>firework(R(.12,.88)*innerWidth,R(.12,.45)*innerHeight),400+k*380);later(SFX.melody,900)}
};
})();
