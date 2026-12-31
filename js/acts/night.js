'use strict';
(()=>{
/* ---------- drawings ---------- */
const COL=[['#ffd34d','#ffbe1a','Жёлтая'],['#ff9fcb','#ff7db6','Розовая'],['#8fe3ff','#5fcdf5','Голубая'],['#ffb066','#ff9440','Оранжевая'],['#b8ee8c','#93dc5f','Зелёная']];
const NUM=['Один','Два','Три','Четыре','Пять','Шесть'];
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
 <radialGradient id="night-halo"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset=".45" stop-color="#ffe27a" stop-opacity=".5"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>
 <radialGradient id="night-win" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#ffc94a"/></radialGradient>
 <linearGradient id="night-tail" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient></defs></svg>`;
const model=(name,x=0,y=0,w=100)=>`<image href="assets/night/${name}.webp" x="${x}" y="${y}" width="${w}" height="${w}"/>`;
const smile=(r,cy,awake=false)=>`<g class="expression">${face(50,cy,r,'#422137',!awake)}${awake?'':`<path class="sl" d="M46 ${cy+7} q4 4 8 0" fill="none" stroke="#542137" stroke-width="2.1" stroke-linecap="round"/>`}</g>`;
const STAR=i=>`<svg viewBox="0 0 100 100"><circle class="halo" cx="50" cy="56" r="66" fill="url(#night-halo)"/>${model('star'+i,-8,-6,116)}${smile(32,55)}<g class="cap">${model('cap'+i,0,-29)}</g></svg>`;
/* idleLife() in core animates _s, which is a number on a caught thing: keep those out of its list */
const FALL=i=>{later(()=>document.querySelectorAll('.night .cat.actor').forEach(d=>d.classList.remove('actor')),0);return `<svg viewBox="0 0 100 100"><g class="tail"><path d="M36 30 L112 -44 L66 58Z" fill="url(#night-tail)" opacity=".7"/><path d="M52 34 L104 -8 M62 50 L112 14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/></g><circle cx="50" cy="55" r="56" fill="url(#night-halo)" opacity=".7"/>${model('star'+i%5,-6,-3,112)}${smile(32,56,true)}</svg>`};
const crown=[205,232,335,2,29,56].map((a,i)=>{const r=a*Math.PI/180,x=50+53*Math.cos(r),y=50+53*Math.sin(r);return `<path class="cr" d="${starPath(x,y,8.5,4.3)}" fill="${COL[i%5][0]}" stroke="${COL[i%5][1]}" stroke-width="2.5" stroke-linejoin="round"/>`}).join('');
const MOON=`<svg viewBox="0 0 100 100"><circle class="mg" cx="50" cy="50" r="92" fill="url(#night-halo)" opacity=".28"/>${model('moon',-10,-10,120)}${smile(31,53)}${crown}<g class="zz"><text class="z" x="2" y="26">z</text><text class="z" x="-8" y="14" style="animation-delay:1.2s">z</text></g></svg>`;

/* the village: a neighbour sleeps behind every window */
const HOUSES=[
 {k:'bunny',n:'Зайка',at:[[25,91],[33,88]]},
 {k:'bear',n:'Мишка',at:[[42,98],[46.5,99]]},
 {k:'cat',n:'Котик',at:[[59,91],[60,88]]},
 {k:'mouse',n:'Мышка',at:[[76,98],[75,99]]},
 {k:'frog',n:'Лягушка',at:[[91.5,91],[87,88]]}];
const MEW=[()=>SFX.giggle(1.2),()=>voice(130,{f2:98,d:.5,lp:320,lp2:520,v:.16}),()=>voice(540,{f2:350,d:.5,lp:700,lp2:1900,v:.08}),()=>[0,.12].forEach(t=>tone(1700,{t,f2:2300,d:.09,v:.08})),()=>[0,.2].forEach(t=>voice(180,{t,f2:150,d:.15,lp:800,vib:26,vibf:32,v:.12}))];
const inner=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'');
const HOUSE=(h,i)=>`<svg viewBox="0 0 100 110"><ellipse cx="50" cy="105" rx="52" ry="6" fill="#17124a" opacity=".23"/>
 <g class="smoke"><circle cx="75" cy="8" r="5"/><circle cx="75" cy="8" r="4"/></g>${model('house'+i,-10,-4,120)}
 <circle class="wg" cx="50" cy="75" r="50" fill="url(#night-halo)"/>
 <rect class="wl" x="28" y="58" width="44" height="36" rx="4" fill="url(#night-win)"/>
 <path class="cur" stroke="#a2b3ff" stroke-width="2.5" opacity=".55" d="M50 58V94M28 75H72"/>
 <clipPath id="night-w${i}"><rect x="8" y="20" width="84" height="76"/></clipPath><g clip-path="url(#night-w${i})"><g class="who"><g transform="translate(17 35) scale(.66)">${inner(animal(h.k))}</g></g></g>
 </svg>`;
const OWL=`<svg viewBox="0 0 100 100">${model('owl')}</svg>`;

function village(el){
  const hill=(name,d,top,base)=>mk('div','',el,`<svg class="bg ${name}" viewBox="0 0 1000 200" preserveAspectRatio="none">
    <linearGradient id="hill-${name}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${base}"/></linearGradient>
    <path d="${d} V201H0Z" fill="url(#hill-${name})"/><path d="${d}" stroke="#fff" stroke-opacity=".46" stroke-width="4" fill="none"/></svg>`);
  const fir=(x,y,w,i)=>{const a=mk('img','fir',el);a.src='assets/night/fir'+i+'.webp';a.style.cssText=`left:${x}%;bottom:${y}%;width:${w}vmin`};
  hill('ridge','M0 64 Q97 -12 230 62 T500 72 T790 64 T1000 24','#b498fc','#504ebc');
  for(let i=0;i<36;i++)fir(i*2.9,14+2*sinWave(i),7+4*sinWave(4*i)+3,2);
  hill('far','M0 32 Q120 20 290 59 T624 51 T1000 38','#b7d3ff','#6263d2');
  [[0,7,33],[8,8,24],[19,10,19],[32,9,24],[36,8,15],[50,8,20],[68,9,26],[72,9,17],[83,9,19],[99,8,33]].forEach(([x,y,w],i)=>fir(x,y,w,i%2));
  el.houses=[];
  const add=i=>{
    const h=HOUSES[i],p=piece(el,'house toy actor',HOUSE(h,i),[...h.at[0],20],[...h.at[1],22]);
    el.houses[i]=p;
    p._toy=()=>{peek(p);const [x,y]=win(p);ring(x,y,'#ffe27a',18);MEW[i]();say(h.n,{soft:true})};
  };
  [0,2,4].forEach(add);
  hill('near','M0 54 Q180 10 420 55 T760 48 T1000 72','#dbebff','#8896ec');
  [1,3].forEach(add);
  [[1,-6,23],[6,-4,16],[96,-6,16],[100,-5,24]].forEach(([x,y,w],i)=>fir(x,y,w,i%2));
  el.owl=piece(el,'owl toy actor',OWL,[13,88,16],[15,88,23]);
  el.owl._toy=()=>{hoot();flap(el.owl);say('Сова',{soft:true})};
}
const sinWave=i=>Math.sin(i*1.94);
/* pictures that hide in the stars: points are in a 100x100 frame, the last one closes the line */
const EYE=(x,y,r,m=2)=>`<g class="bl"><g class="eye" data-m="${m}"><circle cx="${x}" cy="${y}" r="${r}" fill="#2b2140"/><circle cx="${x+r*.33}" cy="${y-r*.35}" r="${r*.36}" fill="#fff"/></g></g>`;
const PIX=[
 {n:'Лисичка',pts:[[12,18],[88,18],[50,90],[12,18]],
  art:(()=>{const h=`<g class="ear"><path d="M12 18 L42 32 L18 56Z" fill="#f58a35" stroke="#f58a35" stroke-width="7" stroke-linejoin="round"/><path d="M16 24 L36 33 L20 50Z" fill="#6b3050"/></g>`,ch=`<path d="M11 50 C26 48 38 58 42 74 L50 90 L26 71 C16 64 11 58 11 50Z" fill="#fff4e4"/>`,m=s=>`<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;
   return h+m(h)+`<path d="M50 28 C74 26 90 38 89 50 C88 60 82 66 74 72 L50 90 L26 72 C18 66 12 60 11 50 C10 38 26 26 50 28Z" fill="#f58a35" stroke="#f58a35" stroke-width="4" stroke-linejoin="round"/>${ch}${m(ch)}<path d="M42 31 Q50 42 58 31" fill="#ffb066"/>${EYE(35,54,6.8)}${EYE(65,54,6.8)}<circle cx="24" cy="63" r="4.5" fill="#ff7aa8" opacity=".6"/><circle cx="76" cy="63" r="4.5" fill="#ff7aa8" opacity=".6"/><ellipse cx="50" cy="84" rx="7" ry="5.5" fill="#2b2140"/><ellipse cx="48" cy="82" rx="2" ry="1.3" fill="#fff" opacity=".8"/>`})()},
 {n:'Рыбка',pts:[[92,50],[56,18],[10,80],[10,20],[56,82],[92,50]],
  art:`<g class="ftail"><path d="M36 50 L10 20 Q22 50 10 80Z" fill="#ff8fc0" stroke="#ff8fc0" stroke-width="8" stroke-linejoin="round"/><path d="M30 50 H18 M29 45 L17 34 M29 55 L17 66" stroke="#fff" stroke-width="2.5" opacity=".6" stroke-linecap="round"/></g><path d="M44 24 Q56 4 72 22Z" fill="#ff8fc0" stroke="#ff8fc0" stroke-width="5" stroke-linejoin="round"/><path d="M92 50 C88 28 74 17 57 17 C43 18 34 34 29 50 C34 66 43 82 57 83 C74 83 88 72 92 50Z" fill="#54d3e6"/><path d="M31 56 C38 74 47 82 57 83 C74 83 88 72 92 50 C82 68 52 74 31 56Z" fill="#1f9fc4" opacity=".45"/><path d="M50 19 Q40 50 50 81 M63 18 Q55 34 56 46" stroke="#fff3b0" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/><g class="fin"><path d="M56 56 Q42 60 44 72 Q58 72 62 62Z" fill="#ff8fc0"/></g><circle cx="76" cy="42" r="9.5" fill="#fff"/>${EYE(77,42,5.8,3)}<circle cx="72" cy="58" r="4.5" fill="#ff7aa8" opacity=".6"/><path d="M89 57 Q83 64 77 61" stroke="#2b2140" stroke-width="2.6" fill="none" stroke-linecap="round"/>`}];

/* ---------- small helpers ---------- */
/* a light flies along an arc, then cb */
function fly(x0,y0,x1,y1,c,cb,dur=700){const mx=(x0+x1)/2,my=Math.min(y0,y1)-8*U(),kf=[];for(let k=0;k<=10;k++){const t=k/10,q=1-t,x=q*q*x0+2*q*t*mx+t*t*x1,y=q*q*y0+2*q*t*my+t*t*y1;kf.push({transform:`translate(${(x-x0).toFixed(1)}px,${(y-y0).toFixed(1)}px) rotate(${k*50}deg) scale(${(1.3-t*.5).toFixed(2)})`})}
  part(x0,y0,5*U(),'star',c,kf,dur,0,'ease-in');later(cb,dur)}
function wink(p){const b=p._k.querySelectorAll('.aw .bl');if(b[1])b[1].animate([{transform:'scaleY(1)'},{transform:'scaleY(.08)',offset:.2},{transform:'scaleY(.08)',offset:.7},{transform:'scaleY(1)'}],{duration:900})}
function hoot(){tone(430,{f2:370,d:.24,a:.05,v:.16});tone(410,{t:.32,f2:330,d:.5,a:.06,v:.18})}
function flap(o,n=1){for(let k=0;k<n;k++)hopS(o._s,k*560,'-16%')}
/* a neighbour looks out of the window, then goes back to sleep unless the light has to stay */
function peek(h,keep){if(keep)h._keep=true;h.classList.add('on');clearTimeout(h._off);if(!h._keep)h._off=later(()=>{if(!h._keep)h.classList.remove('on')},2800)}
const win=h=>box(h._k,.5,.66);

// Separate flight paths in normalized coordinates for differently sized screens.
function flight(i){
  const [x,y]=[[.18,.34],[.32,.56],[.49,.28],[.65,.53],[.81,.39]][i];
  return Array.from({length:73},(_,j)=>{
    const t=j*Math.PI/36+i*1.6;
    return [x+.088*Math.sin(2*t),y+.104*Math.cos(3*t),8*Math.sin(t)];
  });
}

/* ---------- a caught star flies to the moon and stays there ---------- */
const catchStar=el=>(d,x,y,i)=>{const c=COL[d._i%5];burst(x,y,{colors:[c[0],c[1],'#fff'],shapes:['star','dot'],n:18,r:20});ring(x,y,c[0],20);SFX.chime(i+3);numPop(x,y-11*U(),i+1);say(NUM[i],{soft:true});
  const [mx,my]=box(el.moon._k),s=d._s,t=d.querySelector('.tail');if(t)t.style.opacity=0;
  d.animate([{transform:d.style.transform},{transform:`${d.style.transform} scale(1.35) rotate(90deg)`,offset:.25,easing:'cubic-bezier(.5,0,.8,.6)'},{transform:`translate(${(mx-s/2).toFixed(1)}px,${(my-s/2).toFixed(1)}px) scale(.2) rotate(360deg)`,opacity:.5}],{duration:1000,fill:'forwards'}).onfinish=()=>{d.style.visibility='hidden';
    const cr=el.moon.querySelectorAll('.cr')[i%6];if(cr)cr.classList.add('lit');hop(el.moon._k,0,'-7%');const [a,b]=box(el.moon._k);ring(a,b,'#fff6cf',22);SFX.sparkle();flap(el.owl)}};

/* ---------- join the dots, one picture after another ---------- */
function skyPicture(el,ix,done){const P=PIX[ix],n=P.pts.length,p=piece(el,'cst deco',`<svg viewBox="0 0 100 100"><g class="pic">${P.art}</g><path class="nx" d=""/><path class="ln g" d=""/><path class="ln" d=""/>${P.pts.slice(0,-1).map(([x,y])=>`<g transform="translate(${x} ${y})"><g class="dt"><circle class="h" r="17" fill="url(#night-halo)"/><path d="${starPath(0,.6,8.2,4.4)}" stroke-width="3.6" stroke-linejoin="round"/></g></g>`).join('')}</svg>`,[48,44,54],[50,49,76]);
  p._k.animate([{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1)'}],{duration:600,easing:'ease-out'});
  const S=p._k.firstChild,ln=S.querySelectorAll('.ln'),nx=S.querySelector('.nx'),dots=[...S.querySelectorAll('.dt')],D=a=>a.length?'M'+a.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L'):'';let got=0;
  const show=()=>dots.forEach((d,k)=>{d.classList.toggle('lit',k<got);d.classList.toggle('next',k===got%(n-1)&&got<n)});
  const pts=()=>{const r=p._k.getBoundingClientRect();return P.pts.map(([x,y])=>[r.left+r.width*x/100,r.top+r.height*y/100])};
  show();nx.setAttribute('d',D(P.pts));
  const T0=traceStage({R:10,pts,
    onReach(i,x,y){got=i+1;nightUI.progress(ix+(got===n?1:0));show();SFX.chime(i+(ix?1:2));burst(x,y,{colors:GOLD,shapes:['star','dot'],n:12,r:14});ring(x,y,'#ffe27a',18);const d=dots[i%(n-1)];if(d)d.animate([{transform:'scale(1)'},{transform:'scale(1.9) rotate(70deg)',offset:.4},{transform:'scale(1) rotate(144deg)'}],{duration:600,easing:'ease-out'})},
    onLine(a,f){const L=P.pts.slice(0,a.length);nx.setAttribute('d',D(P.pts.slice(Math.max(0,L.length-1))));
      if(f&&L.length&&L.length<n){const r=p._k.getBoundingClientRect();L.push([(f[0]-r.left)/r.width*100,(f[1]-r.top)/r.height*100])}ln.forEach(l=>l.setAttribute('d',D(L)))},
    /* busy keeps traceStage from closing the step: the picture has to come alive first */
    onDone(){busy=true;later(()=>alive(p,P),350);later(done,3400)}});
  T0.pic=p;T0.goal=()=>got<n?pts()[got]:null;T0.slip=(x,y)=>{const Q=pts();let b=-1,bd=11*U();Q.slice(0,-1).forEach(([a,c],k)=>{const d=Math.hypot(a-x,c-y);if(d<bd){bd=d;b=k}});if(b<0)return false;
    SFX.boop();dots[b].animate([{transform:'rotate(0)'},{transform:'rotate(-25deg) scale(1.2)'},{transform:'rotate(22deg) scale(1.2)'},{transform:'rotate(0)'}],{duration:450});const q=dots[got%(n-1)];later(()=>q.animate([{transform:'scale(1)'},{transform:'scale(1.8)'},{transform:'scale(1)'}],{duration:600}),300);return true};
  return T0}
function alive(p,P){p.classList.remove('deco');p.classList.add('alive','actor','toy');const pic=p.querySelector('.pic');
  pic.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.5},{transform:'scale(.96)',offset:.75},{transform:'scale(1)',opacity:1}],{duration:800,easing:'ease-out'});
  const [x,y]=box(p._k);SFX.bloom(5);SFX.tada();burst(x,y,{colors:GOLD,shapes:['star'],n:30,r:40});ring(x,y,'#fff3b0',50,900);later(()=>say(P.n),500);
  p._toy=()=>{const [a,b]=box(p._k);say(P.n,{soft:true});if(P===PIX[1]){bubbles(a,b,6);SFX.bubble()}else{SFX.giggle(1.1);burst(a,b,{colors:HEARTS,shapes:['heart'],n:8,r:16,g:-.4})}hop(p._k,0,'-10%')};
  later(()=>{const [a,b]=box(p._k,.5,.3);if(P===PIX[1]){const m=box(p._k,.92,.55);bubbles(m[0],m[1],9);SFX.bubble()}else{burst(a,b,{colors:HEARTS,shapes:['heart'],n:12,r:26,g:-.5});SFX.giggle(1.1)}hopS(p._s,0,'-9%')},1200)}
/* the finished picture becomes small and stays in the sky */
function settle(p,to){const a=p._k.getBoundingClientRect();spot(p,...to);const b=p._k.getBoundingClientRect(),dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2,k=a.width/b.width;
  p._k.animate([{transform:`translate(${dx}px,${dy}px) scale(${k})`},{transform:'translate(0,0) scale(1)'}],{duration:1100,easing:'ease-in-out'});SFX.whoosh()}
function joinStage(el){let k=0,T0=null,lx=0,ly=0,id=null;el.classList.remove('dim');el.classList.add('sky');el.stars.forEach((p,i)=>p.style.transitionDelay=i*60+'ms');
  const st={kind:'trace',miss:0,
    /* a start close to the next star counts as a start on it */
    down(e,x,y){const q=T0.dragging()?null:T0.goal();if(q&&Math.hypot(q[0]-x,q[1]-y)<15*U()&&T0.down(e,q[0],q[1])){if(T0.dragging()){id=e.pointerId;lx=x;ly=y}return true}
      if(T0.down(e,x,y)){if(T0.dragging()&&id==null){id=e.pointerId;lx=x;ly=y}return true}if(T0.slip(x,y)){st.miss++;return true}return false},
    /* a quick finger jumps over the dots: walk its way in small steps */
    move(e,x,y){if(e.pointerId!==id)return;const m=Math.min(40,Math.max(1,Math.ceil(Math.hypot(x-lx,y-ly)/(4*U())))),x0=lx,y0=ly;lx=x;ly=y;for(let j=1;j<=m&&T0.dragging();j++)T0.move(e,x0+(x-x0)*j/m,y0+(y-y0)*j/m)},
    up(e){if(e.pointerId===id)id=null;T0.up(e)},
    dragging(){return T0.dragging()},relayout(){T0.relayout()},gesture(){return st.lock?null:T0.gesture()}};
  const next=()=>{const p=T0.pic;id=null;if(k+1<PIX.length){el.fox=p;settle(p,[[13.5,34,24],[15,17.5,19]]);k++;later(()=>{T0=skyPicture(el,k,next);ready();busy=false;lastAct=Date.now();say('Ещё одна картинка!');const s=T0;later(()=>{if(T0===s&&ST===st&&!s.dragging()&&!busy)hintNow()},1300)},900)}else{el.fish=p;busy=false;stageDone()}};
  const ready=()=>{st.lock=true;later(()=>{st.lock=false},650)};
  T0=skyPicture(el,0,next);ready();return st}

/* ---------- light the windows (simple mode) ---------- */
function windowStage(el){el.classList.add('town');const L=[];el.houses.forEach((h,i)=>{h._keep=false;h.classList.remove('on','toy');
   T(h,[.5,.66],(x,y,n)=>{peek(h,true);burst(x,y,{colors:GOLD,shapes:['star','dot'],n:20,r:22});ring(x,y,'#ffe27a',24);SFX.chime(n+2);later(()=>{MEW[i]();say(HOUSES[i].n)},260);hop(h.querySelector('.who'),350,'-12%');flap(el.owl)},
    ()=>{hop(h.querySelector('.who'),0,'-16%');MEW[i]();say(HOUSES[i].n,{soft:true})},L)});return tapStage(L)}

let tapN=0,tapT=0,tx=0,ty=0;
ACTS.night={id:'night',progress:n=>nightUI.progress(n),name:'Звёздочки',cheer:'Ура!',tint:'#262d80',bg:'radial-gradient(ellipse at 98% 63%,#ff90d569,transparent 46%),radial-gradient(ellipse at 2% 48%,#2578dba6,transparent 51%),linear-gradient(#121244,#242576 31%,#5554bc 58%,#e997d4 79%,#ffc3ac)',
 guide:`<svg viewBox="0 0 100 100"><g fill="#e7edff"><ellipse cx="19" cy="36" rx="19" ry="10" transform="rotate(32 19 36)"/><ellipse cx="81" cy="36" rx="19" ry="10" transform="rotate(-32 81 36)"/></g>${model('star1',0,1)}${face(50,53,28,'#582041',false)}</svg>`,
 icon:`<svg viewBox="0 0 100 100"><path d="${starPath(50,54,44,20)}" fill="#ffd34d" stroke="#ffc21a" stroke-width="8" stroke-linejoin="round"/></svg>`,
 /* a lullaby: a two-bar question (C, Am) and a two-bar answer (F, G-C) */
 music:{bpm:66,wave:'sine',
  lead:[67,0,72,0,76,0,74,72, 69,0,72,0,76,0,0,0, 77,0,76,74,72,0,69,0, 71,0,74,0,72,0,0,0],
  bass:[48,0,0,0,55,0,52,0, 45,0,0,0,52,0,0,0, 41,0,0,0,48,0,45,0, 43,0,0,0,48,0,0,0]},
 tell:{dev:['Разбуди звёздочки!','Кто подмигивает?','Лови звёздочки!','Соедини звёздочки!'],simple:['Разбуди звёздочки!','Лови звёздочки!','Зажги окошки!']},
 build(el){
  mk('div','',el,DEFS);
  // Curved, fading stardust trails behind the toys
  mk('div','ribbons',el,`<svg viewBox="0 0 1000 800" preserveAspectRatio="none">
    <defs><linearGradient id="veil"><stop stop-color="#6ce2ff" stop-opacity=".04"/><stop offset=".5" stop-color="#99e2ff" stop-opacity=".55"/><stop offset="1" stop-color="#f8a6ff" stop-opacity=".04"/></linearGradient></defs>
    <g fill="none" stroke="url(#veil)" stroke-linecap="round">
      <path d="M-50 260 Q300 690 1050 20" stroke-width="2.8" stroke-dasharray=".1 12"/>
      <path d="M-50 258 Q300 697 1050 20" stroke-width="1" opacity=".53"/>
      <path d="M-80 142 Q440 772 1040 175" stroke-dasharray=".1 15" stroke-width="3" opacity=".62"/>
    </g></svg>`);
  let dust='';for(let i=0;i<220;i++){const x=R(0,1000),y=100+(R(-1,1)+R(-1,1)+R(-1,1))*34;dust+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${R(.35,1.1).toFixed(1)}" fill="${pick(['#fff','#fff','#ffd9f2','#cfe4ff'])}" opacity="${R(.3,.9).toFixed(2)}"/>`}
  mk('div','mw',el,`<svg viewBox="0 0 1000 200">${dust}</svg>`);
  for(let i=0;i<78;i++){const big=i<14,s=big?R(10,21):R(1,3.8);mk('i','tw'+(big?' tw4':''),el).style.cssText=`left:${R(1,99)}%;top:${R(1,74)}%;width:${s}px;height:${s}px;animation-duration:${R(1.8,4)}s;animation-delay:${-R(0,4)}s`}
  el.moon=piece(el,'moon toy actor',MOON,[86,25,20],[76,20,28]);
  el.moon._toy=()=>{const m=el.moon;SFX.boing(.7);wiggle(m._k,700);m.classList.add('on');later(()=>{if(!el.fin)m.classList.remove('on')},2400);const [x,y]=box(m._k);burst(x,y,{colors:GOLD,shapes:['star'],n:10,r:22});say('Луна',{soft:true})};
  village(el);
  for(let i=0;i<7;i++){const f=mk('i','ff',el);f.style.cssText=`left:${R(6,96)}%;top:${R(78,97)}%;animation-duration:${R(6,11)}s;animation-delay:${-R(0,9)}s`}
  const pos=[[[14,35],[23,28]],[[31,56],[71,39]],[[47,32],[29,48]],[[64,50],[75,59]],[[84,56],[42,64]]];
  el.stars=[];
  pos.forEach(([L,P],i)=>{const c=COL[i],p=piece(el,'nstar actor',STAR(i),[...L,22],[...P,31]);p.style.setProperty('--dl',(-i*.7)+'s');p._c=c;el.stars.push(p);
   T(p,[.5,.56],(x,y,n,t)=>{t.k.animate([{transform:'scale(1) rotate(0)'},{transform:'scale(.8,.7) rotate(0)',offset:.12},{transform:'scale(1.5) rotate(180deg)',offset:.45},{transform:'scale(.9) rotate(340deg)',offset:.75},{transform:'scale(1) rotate(360deg)'}],{duration:950,easing:'ease-out'});burst(x,y,{colors:[c[0],c[1],'#fff'],shapes:['star','star','dot'],n:26,r:25});ring(x,y,c[0],24);ring(x,y,'#fff',18,700,140);SFX.chime(n);numPop(x,y-12*U(),n+1);say(NUM[n],{soft:true});flap(el.owl);later(()=>wink(p),1300)},
    (x,y,t)=>{spinK(t.k);burst(x,y,{colors:[c[0],'#fff'],shapes:['star'],n:10,r:15});SFX.chime(Math.floor(R(0,10)));say(c[2],{soft:true})})});
 },
 /* the sky: a new little star, joined to the last one by a thin line; the ground: fireflies */
 ambient(x,y){const el=SEL,now=Date.now();if(y>innerHeight*.84){SFX.rustle();[0,.07,.14].forEach(t=>tone(3100,{t:t+.1,d:.05,v:.025}));
    for(let i=0;i<7;i++){const dx=R(-9,9)*U(),up=R(12,34)*U();part(x+R(-3,3)*U(),y,R(1.3,2.2)*U(),'dot night-ff','',[{transform:'translate(0,0) scale(.2)',opacity:0},{transform:`translate(${dx}px,${-up*.5}px) scale(1)`,opacity:1,offset:.35},{transform:`translate(${-dx*.4}px,${-up*.8}px)`,opacity:.4,offset:.7},{transform:`translate(${dx}px,${-up}px) scale(.5)`,opacity:0}],R(1700,2900),i*50,'ease-out')}return}
  const s=5.2*U(),c=pick(COL)[0],m=mk('i','mini',el);m.style.cssText=`left:calc(${(x/innerWidth*100).toFixed(2)}% - 2.6vmin);top:calc(${(y/innerHeight*100).toFixed(2)}% - 2.6vmin);width:5.2vmin;height:5.2vmin;background:${c}`;
  m.animate([{transform:'scale(0) rotate(0)'},{transform:'scale(1.9) rotate(90deg)',offset:.5},{transform:'scale(1) rotate(144deg)'}],{duration:550,easing:'ease-out'});const all=el.querySelectorAll('.mini');if(all.length>24)all[0].remove();
  if(now-tapT<4000){const d=Math.hypot(x-tx,y-ty);if(d>s&&d<70*U()){const l=mk('i','pt night-ln',fx);l.style.cssText=`left:${tx}px;top:${ty-.25*U()}px;width:${d}px;height:${.5*U()}px`;const a=Math.atan2(y-ty,x-tx);l.animate([{transform:`rotate(${a}rad) scaleX(0)`,opacity:.9},{transform:`rotate(${a}rad) scaleX(1)`,opacity:.9,offset:.2},{transform:`rotate(${a}rad) scaleX(1)`,opacity:0}],{duration:2200,easing:'ease-out'}).onfinish=()=>l.remove()}else tapN=0}else tapN=0;
  tapT=now;tx=x;ty=y;ring(x,y,c,9,500);burst(x,y,{colors:[c,'#fff'],shapes:['dot'],n:5,r:8,size:1.4,d:600});SFX.chime(tapN%10);tapN++;if(tapN%5===0){comet();SFX.whoosh()}},
 g:[[27,18],[47,18]],
 simple:[el=>{el.classList.add('dim');return catchStage({n:5,flight:nightUI.connected()?flight:null,svg:FALL,size:[17,22],speed:19,area:[.1,.17,.9,.7],onCatch:catchStar(el)})},
  el=>{el.classList.remove('dim');return windowStage(el)}],
 dev:[el=>{el.classList.add('winky');return orderStage({list:el.stars,count:6,f:[.5,.56],
   onActive:p=>{const [x,y]=box(p._k,.5,.56);wink(p);later(()=>wink(p),1100);ring(x,y,'#fff',22,900);ring(x,y,p._c[0],22,900,300);SFX.sparkle()},
   onRight:(p,x,y,i)=>{spinK(p._k);burst(x,y,{colors:[p._c[0],p._c[1],'#fff'],shapes:['star'],n:22,r:22});ring(x,y,p._c[0],24);SFX.chime(i+2);say(p._c[2],{soft:true});
     const h=el.houses[[1,3,0,4,2,1][i%6]],[hx,hy]=win(h);fly(x,y,hx,hy,p._c[0],()=>{peek(h);const [a,b]=win(h);ring(a,b,'#ffe27a',18);MEW[el.houses.indexOf(h)]()})},
   onWrong:(p,x,y)=>{wiggle(p._k,500);SFX.giggle(.8);burst(x,y,{colors:[p._c[0],'#fff'],shapes:['dot'],n:7,r:12})}})},
  el=>{el.classList.remove('winky');el.classList.add('dim');return catchStage({n:6,svg:FALL,size:[14.5,19],speed:12,area:[.07,.16,.93,.72],onCatch:catchStar(el)})},
  joinStage],
 finale(el){el.fin=true;el.classList.remove('dim','winky');el.classList.add('fin');const m=el.moon;m.classList.add('on');hop(m._k,0,'-12%');later(()=>wiggle(m._k,900),900);const [x,y]=box(m._k);burst(x,y,{n:34,r:38,colors:GOLD,shapes:['star']});SFX.whoosh();
  /* the fish swims away over the village, the big stars come back and dance */
  if(el.fish){const f=el.fish,u=U();f.animate(EZ([{translate:'0 0',scale:1},{translate:`${-8*u}px ${4*u}px`,scale:.8,offset:.12},{translate:`${innerWidth*.42}px ${-6*u}px`,scale:.5,offset:.5},{translate:`${innerWidth*.8}px ${-14*u}px`,scale:.45}]),{duration:3600,fill:'forwards'})}
  if(el.fox&&!portrait)settle(el.fox,[[48.5,58,17],[15,17.5,19]]);
  later(()=>{el.classList.remove('sky');el.stars.forEach((p,i)=>{later(()=>{spinK(p._k);const [a,b]=box(p._k);ring(a,b,p._c[0],24);SFX.chime(i+3)},300+i*220);later(()=>hop(p._k,0,'-22%'),2000+i*140)})},el.fish?700:0);
  el.houses.forEach((h,i)=>later(()=>{peek(h,true);h.querySelector('.who')&&hop(h.querySelector('.who'),300,'-14%');hopS(h._s,900+i*90,'-8%')},250+i*200));
  flap(el.owl,6);later(hoot,1500);[300,900,1500,2300].forEach(d=>later(comet,d));later(()=>firework(innerWidth*.22,innerHeight*.3),1300);later(()=>firework(innerWidth*.7,innerHeight*.42),2200)}
};
})();
