'use strict';
(()=>{
const STAR=`<svg viewBox="0 0 100 100"><circle class="halo" cx="50" cy="56" r="50" fill="#ffe27a"/><path class="sb" d="${starPath(50,57,46,22)}" stroke-width="10" stroke-linejoin="round"/>${face(50,61,19,'#2d2a5a')}</svg>`;
const MOON=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#fff6cf" opacity=".16"/><circle cx="50" cy="50" r="41" fill="#fff1b5"/><path d="M50 9 A41 41 0 0 1 50 91 A30 41 0 0 0 50 9Z" fill="#e8cd6e" opacity=".45"/><circle cx="31" cy="31" r="5" fill="#efdc94"/><circle cx="70" cy="72" r="4" fill="#efdc94"/><circle cx="66" cy="25" r="3" fill="#efdc94"/>${face(45,55,24,'#5a4320')}<g class="zz"><text class="z" x="80" y="22">z</text><text class="z" x="88" y="10" style="animation-delay:1.2s">z</text></g></svg>`;

const catchStar=el=>(d,x,y,i)=>{burst(x,y,{colors:GOLD,shapes:['star'],n:18,r:18});ring(x,y,'#ffe27a',18);SFX.chime(i+3);const [mx,my]=box(el.moon._k),s=d._s;
  d.animate([{transform:d.style.transform},{transform:`translate(${(mx-s/2).toFixed(1)}px,${(my-s/2).toFixed(1)}px) scale(.2)`,opacity:.3}],{duration:900,easing:'cubic-bezier(.5,0,.8,.6)',fill:'forwards'}).onfinish=()=>{d.remove();hop(el.moon._k,0,'-6%');ring(mx,my,'#fff6cf',20);SFX.sparkle()}};

ACTS.night={id:'night',name:'Звёздочки',cheer:'Ура!',tint:'#262d80',bg:'linear-gradient(#0c1450,#262d80 55%,#4d3c90)',
 icon:`<svg viewBox="0 0 100 100"><path d="${starPath(50,54,44,20)}" fill="#ffd34d" stroke="#ffc21a" stroke-width="8" stroke-linejoin="round"/></svg>`,
 build(el){
  for(let i=0;i<55;i++){const s=R(2,4.5);mk('i','tw',el).style.cssText=`left:${R(0,100)}%;top:${R(0,80)}%;width:${s}px;height:${s}px;animation-duration:${R(1.6,3.6)}s;animation-delay:${-R(0,3)}s`}
  mk('div','',el,`<svg class="bg" viewBox="0 0 1000 200" preserveAspectRatio="none" style="height:20%"><path d="M0 110 Q160 40 330 100 T660 80 T1000 90 V200 H0Z" fill="#2c2470"/><path d="M0 160 Q220 100 440 150 T1000 135 V200 H0Z" fill="#1d1856"/></svg>`);
  el.moon=piece(el,'moon deco actor',MOON,[83,22,26],[67,15,32]);
  const pos=[[[12,30],[25,30]],[[32,62],[73,38]],[[52,26],[27,54]],[[68,66],[71,66]],[[89,58],[34,79]]];
  el.stars=[];
  pos.forEach(([L,P],i)=>{const p=piece(el,'nstar actor',STAR,[...L,19],[...P,27]);p.style.setProperty('--dl',(-i*.7)+'s');el.stars.push(p);
   T(p,[.5,.56],(x,y,n,t)=>{t.k.animate([{transform:'scale(1) rotate(0)'},{transform:'scale(1.5) rotate(180deg)',offset:.4},{transform:'scale(.9) rotate(330deg)',offset:.7},{transform:'scale(1) rotate(360deg)'}],{duration:900,easing:'ease-out'});burst(x,y,{colors:GOLD,shapes:['star','star','dot'],n:24,r:24});ring(x,y,'#ffe27a',24);SFX.chime(n)},
    (x,y,t)=>{spinK(t.k);burst(x,y,{colors:GOLD,shapes:['star'],n:10,r:14});SFX.chime(Math.floor(R(0,10)))})});
 },
 ambient(x,y){const el=$('.scene'),s=4.5*U();const m=mk('i','mini',el);m.style.left=(x-s/2)+'px';m.style.top=(y-s/2)+'px';m.animate([{transform:'scale(0) rotate(0)'},{transform:'scale(1.6) rotate(90deg)',offset:.5},{transform:'scale(1) rotate(144deg)'}],{duration:500,easing:'ease-out'});const all=el.querySelectorAll('.mini');if(all.length>30)all[0].remove();ring(x,y,'#ffe27a',8,500);SFX.sparkle()},
 g:[[32,14],[36,15]],
 simple:[el=>catchStage({n:5,svg:()=>STAR_I,size:[15,21],speed:17,area:[.1,.16,.9,.7],onCatch:catchStar(el)})],
 dev:[el=>orderStage({list:el.stars,count:6,f:[.5,.56],
   onActive:p=>{const [x,y]=box(p._k,.5,.56);ring(x,y,'#fff',22,900);ring(x,y,'#ffe27a',22,900,300);SFX.sparkle()},
   onRight:(p,x,y,i)=>{spinK(p._k);burst(x,y,{colors:GOLD,shapes:['star'],n:22,r:22});ring(x,y,'#ffe27a',24);SFX.chime(i+2);later(comet,250)},
   onWrong:p=>{wiggle(p._k,500);SFX.boop()}}),
  el=>catchStage({n:6,svg:()=>STAR_I,size:[12,17],speed:10,area:[.06,.14,.94,.72],onCatch:catchStar(el)})],
 finale(el){const m=el.moon;m.classList.add('on');hop(m._k,0,'-12%');const [x,y]=box(m._k);burst(x,y,{n:30,r:34,colors:GOLD,shapes:['star']});SFX.whoosh();[300,900,1500].forEach(d=>later(comet,d))}
};
})();
