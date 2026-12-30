'use strict';
(()=>{
const SHELL=`<svg viewBox="0 0 120 100"><ellipse cx="60" cy="94" rx="50" ry="6" fill="#000" opacity=".15"/><path d="M8 60 Q60 116 112 60Z" fill="#ff8fa8"/><path d="M60 62 L30 72 M60 62 L46 84 M60 62 L74 84 M60 62 L90 72" stroke="#ff6f91" stroke-width="3" stroke-linecap="round"/><circle class="glow" cx="60" cy="62" r="22" fill="#fff"/><circle class="pearl" cx="60" cy="64" r="12" fill="url(#pg)"/><g class="lid"><path d="M8 60 C8 20 112 20 112 60 Q60 52 8 60Z" fill="#ffb3c4"/><path d="M60 57 L22 40 M60 57 L37 29 M60 57 L60 25 M60 57 L83 29 M60 57 L98 40" stroke="#ff8fa8" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="38" cy="38" rx="9" ry="4" fill="#fff" opacity=".4" transform="rotate(-20 38 38)"/></g></svg>`;
const WHALE=`<svg viewBox="0 0 200 110"><g class="spout"><path d="M150 24 q-10 -16 -20 -12 M150 24 q0 -18 0 -22 M150 24 q10 -16 20 -12" stroke="#d6f6ff" stroke-width="5" fill="none" stroke-linecap="round"/></g><path d="M24 62 C10 50 4 34 6 22 C16 28 22 38 26 48 C30 38 38 30 50 28 C42 40 36 52 24 62Z" fill="#3570d4"/><path d="M20 60 C20 30 60 20 110 24 C160 28 186 50 186 70 C186 92 150 102 100 102 C60 102 30 90 20 60Z" fill="#3d7be0"/><path d="M60 86 C90 98 150 98 180 80 C174 96 142 102 100 102 C80 102 66 96 60 86Z" fill="#a9d4ff"/><g class="eye" data-m="2"><g class="bl"><circle cx="152" cy="58" r="5" fill="#2b2140"/><circle cx="153.5" cy="56.5" r="1.6" fill="#fff"/></g></g><path d="M160 74 q10 6 18 -2" stroke="#2b2140" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="140" cy="70" r="6" fill="#ff7aa8" opacity=".5"/></svg>`;
function whale(el){const W=innerWidth,s=46*U();const d=mk('div','',el,WHALE);d.style.cssText=`position:absolute;left:0;top:${portrait?32:26}%;width:${s}px;pointer-events:none`;d.firstChild.style.cssText='width:100%;display:block;overflow:visible';
  d.animate([{transform:`translate(${-s}px,0)`},{transform:`translate(${W*.3}px,-3vmin)`,offset:.33},{transform:`translate(${W*.62}px,2vmin)`,offset:.66},{transform:`translate(${W+10}px,0)`}],{duration:6500,easing:'linear'}).onfinish=()=>d.remove()}

const BFISH=[['#ff8c1a','#ffffff',0],['#3a86ff','#ffd23f',1],['#ffd23f','#ff8c1a',0],['#ff9ec4','#ff5d8f',1],['#3ec46d','#ffffff',0]];
const fishInner=(c,c2,r)=>FISH(c,c2,r).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
function bubbleFish(i){const [c,c2,r]=BFISH[i%5];return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.9)" stroke-width="3"/><g transform="translate(17 31) scale(.66)">${fishInner(c,c2,r)}</g><ellipse cx="33" cy="27" rx="11" ry="6" fill="#fff" opacity=".7" transform="rotate(-32 33 27)"/></svg>`}
function freeFish(d,x,y){bubbles(x,y,12);SFX.pop();SFX.bubble();ring(x,y,'#fff',18);const [c,c2,r]=BFISH[d._i%5],s=d._s*.7,f=mk('div','pt',fx,FISH(c,c2,r));f.style.cssText=`left:0;top:0;width:${s}px;height:${s*.6}px`;d.remove();
  f.animate(EZ([{transform:`translate(${x-s/2}px,${y-s*.3}px) scale(.8)`},{transform:`translate(${x-s/2+3*U()}px,${y-s*.3-5*U()}px) scale(1.15)`,offset:.15},{transform:`translate(${innerWidth+s}px,${y-s*.3-R(4,16)*U()}px) scale(1)`}]),{duration:2300}).onfinish=()=>f.remove()}
function fishOut(el,stagger=200){el.shells.forEach(s=>s.classList.add('on'));let k=0;
  el.fish.forEach(f=>{if(f.style.display!=='none')return;const j=k++;f.style.display='';f.style.translate='0px 0px';f.getAnimations().forEach(a=>a.cancel());
    const sh=el.shells[f._home],[sx,sy]=box(sh._k,.5,.62),[fx0,fy0]=box(f),tr=(a,b,s)=>`translate(calc(-50% + ${a.toFixed(1)}px),calc(-50% + ${b.toFixed(1)}px)) scale(${s})`;
    f.animate([{transform:tr(sx-fx0,sy-fy0,.2),opacity:0},{transform:tr((sx-fx0)*.4,(sy-fy0)*.4-20,.9),opacity:1,offset:.5},{transform:tr(0,0,1),opacity:1}],{duration:1100,delay:j*stagger,easing:'ease-in-out',fill:'backwards'});
    later(()=>{bubbles(sx,sy,6);SFX.bubble()},j*stagger)})}
function fishStage(el,choices){const homes=el.shells.map((s,i)=>({p:s,color:el.fcols[i][0],f:[.5,.62],gw:'78%'}));
  const items=el.fish.map(f=>({p:f,color:el.fcols[f._home][0],home:homes[f._home]}));
  if(choices>1)items.sort(()=>Math.random()-.5);
  return dragStage({items,homes,choices,R:15,delay:choices>1?1500:700,
    begin(){fishOut(el)},
    onPick(it){const [x,y]=box(it.p._k);bubbles(x,y,4);SFX.bubble(.06)},
    onRight(it,h,x,y,i){const f=it.p;later(()=>{f.animate([{opacity:1,scale:'1'},{opacity:0,scale:'.3'}],{duration:350,fill:'forwards'}).onfinish=()=>{f.style.display='none'}},200);
      later(()=>{h.p.classList.remove('on');jelly(h.p._s);bubbles(x,y,10);SFX.bubble();SFX.chime(i+3);burst(x,y-6*U(),{colors:HEARTS,shapes:['heart'],n:6,r:12,g:-.4})},450)},
    onWrong(it,h){wiggle(h.p._k,500)}})}

ACTS.sea={id:'sea',name:'Море',cheer:'Класс!',tint:'#1e88d6',bg:'linear-gradient(#5fd0f5,#1e88d6 50%,#0b4f9c)',
 icon:FISH('#ff8c1a','#ffffff',0),
 build(el){
  [8,38,70].forEach((x,i)=>{const r=mk('div','ray',el);r.style.left=x+'%';r.style.animationDelay=(-i*1.7)+'s'});
  mk('div','',el,`<svg class="bg" viewBox="0 0 1000 200" preserveAspectRatio="none" style="height:27%"><path d="M0 60 Q120 20 260 50 T540 40 T820 55 T1000 40 V200 H0Z" fill="#f6d38b"/><path d="M0 120 Q200 86 420 112 T1000 100 V200 H0Z" fill="#ebbd6c"/></svg>`);
  [[3,14,11],[25,18,8],[50,10,9],[77,16,8],[94,12,11]].forEach(([x,b,w],i)=>{const d=mk('div','weed',el,`<svg viewBox="0 0 40 120"><path d="M20 120 C5 95 35 80 20 55 C8 35 30 20 20 0" stroke="${i%2?'#2fb36b':'#23935a'}" stroke-width="9" fill="none" stroke-linecap="round"/></svg>`);d.style.cssText=`left:${x}%;bottom:${b}%;width:${w}vmin;animation-delay:${-i*.8}s`});
  const fishes=[['#ff8c1a','#ffffff',0],['#3a86ff','#ffd23f',0],['#ffd23f','#ff8c1a',0],['#ff9ec4','#ff5d8f',1]];
  const pos=[[[16,82],[27,75]],[[39,88],[72,73]],[[62,81],[30,90]],[[85,88],[72,91]]];
  const rest=[[[18,25],[28,17]],[[44,42],[70,28]],[[67,22],[30,42]],[[86,45],[70,54]]];
  el.fish=[];el.shells=[];el.fcols=fishes;
  every(()=>{if(Math.random()<.7)bubble(R(.05,.95)*innerWidth,innerHeight*.86,R(1.5,3.5)*U(),R(2600,4200),innerHeight*R(.5,.85))},700);
  pos.forEach(([L,P],i)=>{const p=piece(el,'shell',SHELL,[...L,20],[...P,28]);el.shells.push(p);
   T(p,[.5,.62],(x,y,n,t)=>{t.k.animate([{transform:'scale(1)'},{transform:'scale(1.12,.9)',offset:.3},{transform:'scale(.96,1.06)',offset:.6},{transform:'scale(1)'}],{duration:600});burst(x,y,{colors:['#fff','#ffe3f1','#e9d6ff','#ffd23f'],n:18,r:18});bubbles(x,y,10);SFX.bubble();SFX.chime(n,.15);
     later(()=>{const [c,c2,rd]=fishes[i],[RL,RP]=rest[i];const f=piece(el,'fishy toy actor',`<div class="dir">${FISH(c,c2,rd)}</div>`,[...RL,15],[...RP,23]);f.style.setProperty('--dl',(-i*.9)+'s');el.fish.push(f);f._home=i;
       const [fx0,fy0]=box(f),dx=x-fx0,dy=y-fy0;if(dx>0){const dd=f.querySelector('.dir');dd.style.transform='scaleX(-1)';dd.classList.add('flip')}
       const tr=(a,b,s)=>`translate(calc(-50% + ${a}px),calc(-50% + ${b}px)) scale(${s})`;
       f.animate([{transform:tr(dx,dy,.2),opacity:0},{transform:tr(dx,dy-20,.8),opacity:1,offset:.15},{transform:tr(dx*.5,dy*.5+30,1),offset:.55},{transform:tr(0,0,1)}],{duration:1400,easing:'ease-in-out'});
       f._toy=()=>{spinK(f._k);const [bx,by]=box(f._k);bubbles(bx,by,6);SFX.bubble()}},350)},
    (x,y,t)=>{burst(x,y,{colors:['#fff','#ffe3f1','#ffd23f'],shapes:['star'],n:10,r:12});bubbles(x,y,5);SFX.chime(Math.floor(R(3,10)))})});
 },
 ambient(x,y){bubbles(x,y,5);SFX.bubble(.06)},
 g:[[30,13],[50,11]],
 simple:[el=>catchStage({n:5,svg:i=>bubbleFish(i),size:[14,19],speed:16,area:[.1,.14,.9,.62],onCatch:freeFish})],
 dev:[el=>fishStage(el,1),el=>fishStage(el,2)],
 finale(el){fishOut(el);whale(el);el.fish.forEach((f,i)=>later(()=>spinK(f._k),i*180));for(let k=0;k<26;k++)bubble(R(0,1)*innerWidth,innerHeight,R(2,6)*U(),R(1800,3200),innerHeight*R(.6,1))}
};
})();
