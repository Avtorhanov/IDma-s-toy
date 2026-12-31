'use strict';
/* ---------- life: squash, eyes, guide, hand ---------- */
let stages=[],stageIx=0,ST=null,mode='dev';
const EZ=kf=>kf.map(k=>Object.assign({easing:'ease-in-out'},k));
const press=s=>s&&s.animate([{transform:'scale(1)'},{transform:'scale(1.1,.88)',offset:.35},{transform:'scale(.96,1.05)',offset:.7},{transform:'scale(1)'}],{duration:360,easing:'ease-out'});
const jelly=s=>s&&s.animate([{transform:'scale(1)'},{transform:'scale(1.14,.86)',offset:.18},{transform:'scale(.92,1.09)',offset:.38},{transform:'scale(1.05,.96)',offset:.58},{transform:'scale(.98,1.02)',offset:.78},{transform:'scale(1)'}],{duration:900,easing:'ease-out'});
const hopS=(s,delay=0,h='-14%')=>s&&s.animate([{transform:'translateY(0)'},{transform:'translateY(0) scale(1.08,.9)',offset:.15},{transform:`translateY(${h}) scale(.95,1.06)`,offset:.45},{transform:'translateY(0) scale(1.1,.9)',offset:.75},{transform:'translateY(0) scale(1)'}],{duration:600,delay,easing:'ease-out'});

/* eyes follow the finger (or whatever is interesting right now) */
let gz=null,gzU=0,eyeRaf=0;
function lookAt(x,y,ms=2000){gz=[x,y];gzU=Date.now()+ms;if(!eyeRaf)eyeRaf=requestAnimationFrame(()=>{eyeRaf=0;eyes()})}
function eyes(){const on=gz&&Date.now()<gzU,lim=6*U();
  document.querySelectorAll('#stage .eye,#guide .eye').forEach(e=>{
    if(!on){if(e._o){e.style.transform='';e._o=0}return}
    const r=e.getBoundingClientRect();if(!r.width)return;
    let dx=gz[0]-(r.left+r.width/2),dy=gz[1]-(r.top+r.height/2);const d=Math.hypot(dx,dy)||1,m=(+e.dataset.m||1.5)*Math.min(1,d/lim);
    if(e.closest('.flip'))dx=-dx;
    e.style.transform=`translate(${(dx/d*m).toFixed(2)}px,${(dy/d*m).toFixed(2)}px)`;e._o=1})}
setInterval(()=>{if(started)eyes()},180);

/* the guide: a little star that travels through every act */
const G=$('#guide'),GK=G.querySelector('.gk');GK.innerHTML=GUIDE;lively(G);
let gA=null,gx=0,gy=0,gRet=0;
const GT=(x,y)=>{const w=G.offsetWidth||60;return `translate(${(x-w/2).toFixed(1)}px,${(y-w/2).toFixed(1)}px)`};
function gpos(){const r=G.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}
function gfly(x,y,dur=850){const [cx,cy]=gA?gpos():[gx,gy];if(gA){gA.cancel();gA=null}G.style.transform=GT(x,y);gx=x;gy=y;if(dur<=0)return;
  gA=G.animate(EZ([{transform:GT(cx,cy)},{transform:GT((cx+x)/2,Math.min(cy,y)-7*U())},{transform:GT(x,y)}]),{duration:dur});gA.onfinish=()=>{gA=null}}
function ghomeXY(){const g=(SC&&SC.g)||[[30,15],[50,14]],v=g[portrait?1:0];return [v[0]*innerWidth/100,Math.max(v[1]*innerHeight/100,$('#nightHud').getBoundingClientRect().bottom+G.offsetHeight*.47)]}
function ghome(d=900){clearTimeout(gRet);const [x,y]=ghomeXY();gfly(x,y,d)}
function gHop(h='-25%'){hop(GK,0,h)}
function gSpin(){GK.animate([{transform:'rotate(0) scale(1)'},{transform:'rotate(200deg) scale(1.25)',offset:.5},{transform:'rotate(360deg) scale(1)'}],{duration:900,easing:'ease-in-out'})}
function gCheer(){gSpin();const [x,y]=gpos();setTimeout(()=>burst(x,y,{colors:HEARTS,shapes:['heart'],n:8,r:14,g:-.4}),300)}
function gDance(){[0,380,760,1140].forEach((d,i)=>setTimeout(()=>{if(started)i%2?gSpin():gHop('-35%')},d))}
function gPoint(x,y){if(!started)return;clearTimeout(gRet);const [hx,hy]=ghomeXY();const vx=hx-x,vy=hy-y,d=Math.hypot(vx,vy)||1,k=Math.min(d,17*U());
  gfly(x+vx/d*k,y+vy/d*k,700);lookAt(x,y,2800);gRet=setTimeout(()=>{if(started)ghome()},3000)}

/* the hand that shows the gesture */
/* near the bottom edge the hand comes from the side, so it is never cut off */
function handEl(x=0,y=0){const h=mk('div','hand',fx,HAND),w=Math.max(56,13*U());h.style.width=w+'px';h._w=w;h._h=w*84/64;h._r=y+h._h*.8>innerHeight?(x>innerWidth*.6?100:-100):0;h.style.transformOrigin='46% 5%';return h}
const HT=(h,x,y,s=1)=>`translate(${(x-h._w*.46).toFixed(1)}px,${(y-h._h*.05).toFixed(1)}px) rotate(${h._r}deg) scale(${s})`;
function demoTap(x,y){const h=handEl(x,y),sx=x+10*U(),sy=y+13*U();
  h.animate(EZ([{transform:HT(h,sx,sy),opacity:0},{transform:HT(h,x,y),opacity:1,offset:.28},{transform:HT(h,x,y,.82),offset:.38},{transform:HT(h,x,y),offset:.48},{transform:HT(h,x,y,.82),offset:.6},{transform:HT(h,x,y),offset:.7},{transform:HT(h,x,y),opacity:1,offset:.84},{transform:HT(h,sx,sy),opacity:0}]),{duration:2100}).onfinish=()=>h.remove();
  ring(x,y,'#fff',16,600,800);ring(x,y,'#fff',16,600,1260)}
function holdRing(x,y){const s=20*U(),d=mk('div','hring',fx,`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="9"/><circle class="hp" cx="50" cy="50" r="44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 50 50)"/></svg>`);d.style.cssText=`width:${s}px;height:${s}px;transform:translate(${(x-s/2).toFixed(1)}px,${(y-s/2).toFixed(1)}px)`;d._p=d.querySelector('.hp');return d}
function demoHold(x,y){const h=handEl(x,y),sx=x+10*U(),sy=y+13*U(),rg=holdRing(x,y);rg.style.opacity=0;
  h.animate(EZ([{transform:HT(h,sx,sy),opacity:0},{transform:HT(h,x,y),opacity:1,offset:.22},{transform:HT(h,x,y,.84),offset:.3},{transform:HT(h,x,y,.84),offset:.8},{transform:HT(h,x,y),opacity:1,offset:.86},{transform:HT(h,sx,sy),opacity:0}]),{duration:2900}).onfinish=()=>h.remove();
  rg.animate([{opacity:0},{opacity:1,offset:.28},{opacity:1,offset:.82},{opacity:0}],{duration:2900}).onfinish=()=>rg.remove();
  rg._p.animate([{strokeDashoffset:1},{strokeDashoffset:1,offset:.3},{strokeDashoffset:0,offset:.8},{strokeDashoffset:0}],{duration:2900})}
function demoDrag(x0,y0,x1,y1,html,w){const h=handEl((x0+x1)/2,Math.max(y0,y1)),g=mk('div','ghost',fx,html);g.style.width=w+'px';const gh=g.offsetHeight||w;
  const GG=(x,y)=>`translate(${(x-w/2).toFixed(1)}px,${(y-gh/2).toFixed(1)}px)`,sx=x0+10*U(),sy=y0+13*U();
  h.animate(EZ([{transform:HT(h,sx,sy),opacity:0},{transform:HT(h,x0,y0),opacity:1,offset:.2},{transform:HT(h,x0,y0,.84),offset:.28},{transform:HT(h,x1,y1,.84),offset:.72},{transform:HT(h,x1,y1),opacity:1,offset:.8},{transform:HT(h,x1+6*U(),y1+9*U()),opacity:0}]),{duration:3200}).onfinish=()=>h.remove();
  g.animate(EZ([{transform:GG(x0,y0),opacity:0},{transform:GG(x0,y0),opacity:0,offset:.26},{transform:GG(x0,y0),opacity:.6,offset:.3},{transform:GG(x1,y1),opacity:.6,offset:.72},{transform:GG(x1,y1),opacity:0,offset:.86},{transform:GG(x1,y1),opacity:0}]),{duration:3200}).onfinish=()=>g.remove()}
/* the hand slides along a path: rub, trace, lead */
function demoPath(pts){const h=handEl(pts[0][0],Math.max(...pts.map(p=>p[1]))),n=pts.length,[x0,y0]=pts[0],[x1,y1]=pts[n-1];const kf=[{transform:HT(h,x0+10*U(),y0+13*U()),opacity:0},{transform:HT(h,x0,y0),opacity:1,offset:.16}];
  pts.forEach(([x,y],i)=>kf.push({transform:HT(h,x,y,.84),offset:.22+.6*(n>1?i/(n-1):0)}));kf.push({transform:HT(h,x1,y1),opacity:1,offset:.88},{transform:HT(h,x1+6*U(),y1+9*U()),opacity:0});
  h.animate(kf,{duration:1500+Math.min(2600,n*450),easing:'linear'}).onfinish=()=>h.remove()}
/* show the hand for whatever ST.gesture() describes */
function demoGesture(g){if(!g)return;if(g.t==='tap')demoTap(g.x,g.y);else if(g.t==='hold')demoHold(g.x,g.y);else demoPath(g.pts);const e=g.t==='drag'?g.pts[g.pts.length-1]:[g.x,g.y];gPoint(e[0],e[1])}
function numPop(x,y,n){const d=mk('div','num',fx);d.textContent=n;const w=d.offsetWidth,h=d.offsetHeight,P=(dy,s)=>`translate(${(x-w/2).toFixed(1)}px,${(y-h/2+dy).toFixed(1)}px) scale(${s})`;d.style.transform=P(0,1);
  d.animate([{transform:P(0,0),opacity:0},{transform:P(0,1.25),opacity:1,offset:.25},{transform:P(-2*U(),1),opacity:1,offset:.6},{transform:P(-8*U(),.9),opacity:0}],{duration:1300,easing:'ease-out',fill:'forwards'}).onfinish=()=>d.remove()}

/* idle life: someone hops, blinks twice, wobbles, or looks at a neighbour */
function idleLife(){if(!started||busy||!SEL||Date.now()-lastAct<1800)return;if(ST&&((ST.dragging&&ST.dragging())||(ST.holding&&ST.holding())))return;
  const acts=[...SEL.querySelectorAll('.actor')].filter(a=>a.offsetParent!==null);if(!acts.length)return;
  if(Math.random()<.35){const a=pick(acts),r=a.getBoundingClientRect();lookAt(r.left+r.width/2,r.top+r.height/2,1600)}
  if(Math.random()<.6){const a=pick(acts),s=a._sq||a._s;if(s){const r=Math.random();
    if(r<.38)hopS(s);else if(r<.66)jelly(s);else if(r<.82)wiggle(s,700);else a.querySelectorAll('.bl').forEach(b=>b.animate([{transform:'scaleY(1)'},{transform:'scaleY(.1)'},{transform:'scaleY(1)'},{transform:'scaleY(.1)'},{transform:'scaleY(1)'}],{duration:520}))}}
  if(Math.random()<.12)Math.random()<.5?gSpin():gHop()}
setInterval(idleLife,1700);

/* a soft tone that rises while a finger holds */
let HS=null;
function holdSnd(v){if(!AC)return;const t=AC.currentTime;
  if(v<0||muted){if(HS){HS.g.gain.cancelScheduledValues(t);HS.g.gain.setTargetAtTime(.0001,t,.05);HS.o.stop(t+.4);HS.l.stop(t+.4);HS=null}return}
  if(!HS){const o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type='triangle';l.frequency.value=6;lg.gain.value=14;l.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06,t+.1);o.connect(g);g.connect(OUT);o.start(t);l.start(t);HS={o,g,l}}
  HS.o.frequency.setTargetAtTime(240+560*v,t,.06)}
