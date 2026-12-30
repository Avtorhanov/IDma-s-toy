'use strict';
(()=>{

function popBalloon(d,x,y){const c=PAL[(d._i*3)%8];d.remove();burst(x,y,{colors:[c,c,'#fff','#ffd23f'],shapes:['rect','dot','star'],n:28,r:26});ring(x,y,c,20);SFX.pop()}
function inflateStage(el){const L=mk('div','layer',SEL),fr=[0,2,4].map(k=>el.friends[k]).filter(Boolean);
  const list=fr.map((f,i)=>{const c=PAL[[0,4,5][i]],p=piece(L,'bal2 actor t',BALLOON(c),[f._sx,66,14],[f._sx,72,19]);p._k.style.transform='scale(.36)';p._f=f;p._c=c;
    p.animate([{opacity:0},{opacity:1}],{duration:500,delay:200+i*200,fill:'backwards'});return p});
  return holdStage({list,dur:1900,f:[.5,.3],
    onStart(){SFX.air()},
    onProg(p,v,now){p._k.style.transform=`scale(${(.36+.64*v).toFixed(3)})`;if(now-(p._dt||0)>260){p._dt=now;SFX.air()}},
    onDone(p){p._k.style.transform='';p.classList.add('full');const [bx,by]=box(p._k,.5,.3);burst(bx,by,{colors:[p._c,'#fff','#ffd23f'],shapes:['star','dot'],n:20,r:22});ring(bx,by,p._c,20);SFX.boing(p._f._pitch);hop(p._f._k,0,'-60%');hop(p._k,0,'-14%');
      later(()=>{SFX.giggle(p._f._pitch);const [hx,hy]=box(p._f._k,.5,.2);burst(hx,hy,{colors:HEARTS,shapes:['heart'],n:6,r:12,g:-.4})},400)}})}

ACTS.balloons={id:'balloons',name:'Шарики',cheer:'Ух ты!',tint:'#ffc6dd',bg:'linear-gradient(#ffc4de,#ffe9c7)',
 icon:BALLOON('#ff4d6d'),
 build(el){
  [[10,80,24,40],[30,100,18,75]].forEach(([top,dur,w,o])=>{const c=mk('div','cloud',el,CLOUD);c.style.cssText=`top:${top}%;width:${w}vmin;opacity:.85;animation-duration:${dur}s;animation-delay:${-dur*o/100}s`});
  mk('div','',el,`<svg class="bg" viewBox="0 0 1000 120" preserveAspectRatio="none" style="height:16%"><path d="M0 30 Q500 -10 1000 30 V120 H0Z" fill="#7ccf5b"/><path d="M0 62 Q500 26 1000 62 V120 H0Z" fill="#5cb847"/></svg>`);
  const cols=['#ff4d6d','#ff9f1c','#ffd23f','#3ec46d','#3a86ff','#9b5de5'],kinds=['chick','frog','pig','cat','panda','mouse'],pitch=[1.4,.8,1,1.2,.9,1.6];
  const L=[[17,25],[50,19],[83,26],[22,56],[52,53],[80,58]],P=[[28,17],[72,22],[28,40],[72,45],[30,63],[70,67]],slots=[9,25,41,58,75,91];
  el.friends=[];
  cols.forEach((c,i)=>{const p=piece(el,'bal',BALLOON(c),[...L[i],17],[...P[i],24]);p.style.setProperty('--d',R(3.4,4.8).toFixed(2)+'s');p.style.setProperty('--dl',(-R(0,4)).toFixed(2)+'s');
   T(p,[.5,.29],(x,y,n,t)=>{t.k.animate([{transform:'scale(1)'},{transform:'scale(1.25)'}],{duration:90,fill:'forwards'}).onfinish=()=>{p.style.visibility='hidden'};
    burst(x,y,{colors:[c,c,'#fff','#ffd23f'],shapes:['rect','dot','star'],n:30,r:28});ring(x,y,c,20);SFX.pop();
    const fr=piece(el,'friend toy actor',animal(kinds[i]),[slots[n],87,13],[slots[n],90,15]);fr.style.setProperty('--dl',(-R(0,3)).toFixed(2)+'s');el.friends.push(fr);fr._sx=slots[n];fr._pitch=pitch[i];
    const [fx0,fy0]=box(fr),dx=x-fx0,dy=y-fy0,tr=(a,b,s)=>`translate(calc(-50% + ${a}px),calc(-50% + ${b}px)) scale(${s})`;
    fr.animate([{transform:tr(dx,dy,0)},{transform:tr(dx,dy,1.25),offset:.16},{transform:tr(dx,dy,1),offset:.28,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:tr(0,0,1),offset:.72},{transform:tr(0,-0.06*innerHeight,1),offset:.84},{transform:tr(0,0,1)}],{duration:1500});
    later(()=>SFX.boing(pitch[i]),1050);
    fr._toy=()=>{hop(fr._k);SFX.giggle(pitch[i]);const [hx,hy]=box(fr._k,.5,.2);burst(hx,hy,{colors:HEARTS,shapes:['heart'],n:5,r:10,g:-.3})}},null)});
 },
 g:[[66,38],[50,31]],
 simple:[el=>catchStage({n:5,svg:i=>BALLOON(PAL[(i*3)%8]),size:[11,15],ar:1.7,fy:.3,speed:16,area:[.1,.14,.9,.6],onCatch:popBalloon})],
 dev:[el=>inflateStage(el),el=>catchStage({n:6,svg:i=>BALLOON(PAL[(i*3)%8]),size:[10,14],ar:1.7,fy:.3,speed:10,area:[.08,.12,.92,.62],onCatch:popBalloon})],
 finale(el){el.friends.forEach((f,i)=>{hop(f._k,i*120,'-45%');later(()=>{const [x,y]=box(f._k,.5,.1);burst(x,y,{colors:HEARTS,shapes:['heart'],n:6,r:12,g:-.4})},i*120)});riseBalloons(9)}
};
})();
