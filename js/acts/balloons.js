'use strict';
(()=>{
/* a fair in the park: every balloon hides a friend, friends get balloons, and at the end they all fly */

/* ---------- friends: a shared head on a small body ---------- */
const WHO={
  chick:{name:'Цыплёнок',c:'#1fa9e0',pitch:1.5,feet:'#ff8c1a',pat:'dots'},
  frog:{name:'Лягушонок',c:'#ff7a1a',pitch:.85,pat:'stripes'},
  pig:{name:'Поросёнок',c:'#7a5af0',pitch:1,pat:'bib'},
  cat:{name:'Котик',to:'котику',c:'#ee3f55',pitch:1.2,pat:'stripes'},
  bear:{name:'Мишка',to:'мишке',c:'#2f7bff',pitch:.65,pat:'bib'},
  mouse:{name:'Мышка',to:'мышке',c:'#ff5fa8',pitch:1.7,pat:'dots'}};
const TAIL={cat:'<path d="M68 124 C90 126 92 108 84 100" stroke="#a3abc0" stroke-width="7" fill="none" stroke-linecap="round"/>',
  mouse:'<path d="M68 126 C86 132 96 122 92 112" stroke="#ffb0c8" stroke-width="4" fill="none" stroke-linecap="round"/>',
  pig:'<path d="M70 120 q10 2 8 -6 q-6 -4 -7 3 q4 8 14 1" stroke="#ff9db6" stroke-width="3.4" fill="none" stroke-linecap="round"/>'};
const PAT={stripes:'<path d="M31 101 Q50 109 69 101 M29.5 114 Q50 122 70.5 114" stroke="#fff" stroke-width="5" fill="none" opacity=".85"/>',
  dots:'<g fill="#fff" opacity=".85"><circle cx="40" cy="103" r="3.2"/><circle cx="58" cy="100" r="3.2"/><circle cx="50" cy="113" r="3.2"/><circle cx="35" cy="118" r="3.2"/><circle cx="65" cy="117" r="3.2"/></g>',
  bib:'<path d="M39 104 H61 V116 Q50 124 39 116Z" fill="#fff" opacity=".9"/><circle cx="50" cy="111" r="3.6" fill="#ffd23f"/>'};
const HAT=c=>`<g class="hat"><path d="M36 33 L52 -6 L65 32 Q50 40 36 33Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="M41.5 20 Q51 26 61 20 M46.5 8 Q52 11 57 8" stroke="#fff" stroke-width="4" fill="none"/><circle cx="52" cy="-7" r="6" fill="#fff6c4"/></g>`;
function friendArt(kind){const w=WHO[kind],F=AN[kind].fur,c=w.c,ft=w.feet||F,head=animal(kind).replace(/^<svg[^>]*>|<\/svg>$/g,'');
  return `<svg viewBox="0 0 100 150"><ellipse class="shd" cx="50" cy="146" rx="33" ry="5" fill="#0d4a3a" opacity=".22"/>${TAIL[kind]||''}
   <path d="M40 124 V140 M60 124 V140" stroke="${ft}" stroke-width="12" stroke-linecap="round"/><ellipse cx="37" cy="143" rx="10" ry="5.5" fill="${ft}"/><ellipse cx="63" cy="143" rx="10" ry="5.5" fill="${ft}"/>
   <circle cx="18" cy="120" r="6.8" fill="${F}"/><path d="M34 97 Q23 104 20 114" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/>
   <g class="arm"><circle cx="91" cy="73" r="7" fill="${F}"/><path d="M66 98 Q80 95 87 81" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/></g>
   <path d="M33 90 Q50 80 67 90 Q75 110 71.5 127 Q50 137 28.5 127 Q25 110 33 90Z" fill="${c}"/>${PAT[w.pat]}<path d="M28 124 Q50 134 72 124 L71.5 127 Q50 137 28.5 127Z" fill="#2b2140" opacity=".15"/>
   ${head}${HAT(PAL[(kind.length*3+kind.charCodeAt(0))%6])}</svg>`}
function friend(parent,kind,L,P){const f=piece(parent,'friend toy actor',friendArt(kind),L,P),w=WHO[kind];f._kind=kind;f._pitch=w.pitch;f.style.setProperty('--dl',(-R(0,3)).toFixed(2)+'s');
  f._toy=()=>{joy(f,5);say(w.name,{soft:true})};return f}
function hearts(f,n=6){const [x,y]=box(f._k,.5,.15);burst(x,y,{colors:HEARTS,shapes:['heart'],n,r:12,g:-.4})}
function joy(f,n,h='-16%'){hop(f._k,0,h);SFX.giggle(f._pitch);hearts(f,n)}

/* the raised hand is at 91% / 48.7% of the friend: a balloon hung there keeps its place at any size and turn */
function hang(f,html,r,cls=''){return piece(f._k,'held '+cls,html,`--x:91%;--y:${(48.7-r*1.7/1.5*50).toFixed(2)}%;--w:${r*100}%`)}
function give(f,c){if(f._ball)return;f.classList.add('up');f._ball=hang(f,BALLOON(c),1.05);f._ball._k.animate([{transform:'scale(0)'},{transform:'scale(1.15)',offset:.7},{transform:'scale(1)'}],{duration:480,easing:'ease-out'})}

/* ---------- balloons ---------- */
const TAILS='<path d="M50 100 q-8 18 2 36 q10 18 -2 34" stroke="#8a6a9a" stroke-width="2.5" fill="none"/>';
const B_HEART=c=>`<svg viewBox="0 0 100 170">${TAILS}<path d="M50 98 C20 76 5 58 5 35 C5 17 18 6 32 6 C41 6 47 11 50 18 C53 11 59 6 68 6 C82 6 95 17 95 35 C95 58 80 76 50 98Z" fill="${c}"/><path d="M80 10 C98 24 94 58 52 96 C72 72 86 46 80 10Z" fill="#000" opacity=".12"/><ellipse cx="25" cy="29" rx="8" ry="13" fill="#fff" opacity=".55" transform="rotate(30 25 29)"/><path d="M50 95 L43 104 H57Z" fill="${c}"/></svg>`;
const B_STAR=c=>`<svg viewBox="0 0 100 170">${TAILS}<path d="${starPath(50,53,43,24)}" fill="${c}" stroke="${c}" stroke-width="14" stroke-linejoin="round"/><path d="M50 53 L50 10 M50 53 L91 40 M50 53 L75 88 M50 53 L25 88 M50 53 L9 40" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/><ellipse cx="38" cy="36" rx="6" ry="10" fill="#fff" opacity=".6" transform="rotate(25 38 36)"/></svg>`;
const B_WANT=(()=>{const d='M50 4 C76 4 92 26 92 50 C92 78 68 96 50 98 C32 96 8 78 8 50 C8 26 24 4 50 4Z',t='M50 100 q-8 18 2 36 q10 18 -2 34';return `<svg viewBox="0 0 100 170"><path d="${t}" stroke="#fff" stroke-width="3.5" fill="none"/><path d="${d}" fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="8"/><path d="${d}" fill="none" stroke="#ff3d61" stroke-width="4" stroke-dasharray="9 9" stroke-linecap="round"/></svg>`})();
const KINDS3=[BALLOON,B_HEART,B_STAR];
const FLY=['#ff4d6d','#1fae6b','#ffb81f','#3a86ff','#ff7a1a','#8f4be0'],flyC=i=>FLY[i%6],flySvg=i=>KINDS3[i%3](flyC(i));

/* a juicy pop: a flash, rubber scraps, confetti and two rings; s is the size of the balloon in vmin */
function pop(x,y,c,s=18){const k=s/18;
  part(x,y,s*1.3*U(),'star','#fff',[{transform:'scale(.3) rotate(0)',opacity:1},{transform:'scale(1.15) rotate(25deg)',opacity:.95,offset:.45},{transform:'scale(1.4) rotate(40deg)',opacity:0}],300);
  burst(x,y,{colors:[c,c,'#fff'],shapes:['leaf'],n:12,r:20*k,size:4.4*k,g:.9,d:900});
  burst(x,y,{colors:[c,'#fff','#ffd23f',pick(PAL)],shapes:['rect','dot','star','rect'],n:22,r:30*k,g:.7,d:1300});
  ring(x,y,c,s*1.2,650);ring(x,y,'#fff',s*.8,500,70);SFX.pop();tone(150,{f2:60,d:.18,v:.22});later(()=>SFX.sparkle(),120)}
const COUNT=['Один','Два','Три','Четыре','Пять','Шесть'];
function caught(d,x,y,n){const c=flyC(d._i);d.style.visibility='hidden';later(()=>d.remove(),2500);pop(x,y,c,16);numPop(x,y,n+1);SFX.chime(n+2,.1);say(COUNT[n]);
  if(n%2)butterfly(x,y);const f=SEL.friends&&SEL.friends[n%SEL.friends.length];if(f){hop(f._k,120,'-18%');later(()=>SFX.giggle(f._pitch),350)}}
const flyStage=(n,speed)=>catchStage({n,svg:flySvg,size:[15,21],ar:1.7,fy:.3,speed,get area(){return portrait?[.13,.17,.87,.62]:[.07,.31,.93,.62]},onCatch:caught});

/* ---------- step: press and hold to inflate ---------- */
function inflateStage(el){const cs=['#ff4d6d','#ffc21a','#9b5de5'],S0=.42;
  const list=[0,2,4].map(k=>el.friends[k]).filter(Boolean).map((f,i)=>{f.classList.add('up');const p=hang(f,BALLOON(cs[i]),1.2,'air t');p._k.style.transform=`scale(${S0})`;p._f=f;p._c=cs[i];f._ball=p;
    p.animate([{opacity:0},{opacity:1}],{duration:500,delay:300+i*200,fill:'backwards'});return p});
  const st=holdStage({list,dur:1900,f:[.5,.3],
    onStart(){SFX.air()},
    onProg(p,v,now){const q=v*Math.sin(now/45)*.025;p._k.style.transform=`scale(${(S0+(1-S0)*v+q).toFixed(3)},${(S0+(1-S0)*v-q).toFixed(3)})`;if(now-(p._dt||0)>260){p._dt=now;SFX.air()}},
    onDone(p){p._k.style.transform='';p.classList.add('full');const [x,y]=box(p._k,.5,.3);burst(x,y,{colors:[p._c,'#fff','#ffd23f'],shapes:['star','dot'],n:22,r:24});ring(x,y,p._c,24);SFX.boing(p._f._pitch);jelly(p._s);say('Какой большой!',{soft:true});later(()=>joy(p._f,7,'-22%'),350)}});
  const end=st.end;st.end=()=>{end();list.forEach(p=>{p.classList.remove('t');p._k.style.transform=''})};return st}

/* ---------- step: a balloon of the right size for everyone ---------- */
/* everybody hides in the tent, or comes back out of it */
function crowd(el,out){const [dx,dy]=box(el.tent._k,.5,.93);el.friends.forEach((f,i)=>{if(out)f.classList.remove('away');const [x,y]=box(f._k,.5,1),A=`translate(-50%,-100%)`,B=`translate(calc(-50% + ${(dx-x).toFixed(1)}px),calc(-100% + ${(dy-y).toFixed(1)}px)) scale(.2)`;
  if(out){f.animate(EZ([{transform:B,opacity:0},{opacity:1,offset:.2},{transform:A,opacity:1}]),{duration:800,delay:i*80,fill:'backwards'})}
  else f.animate(EZ([{transform:A,opacity:1},{opacity:1,offset:.8},{transform:B,opacity:0}]),{duration:700,delay:i*60,fill:'both'}).onfinish=e=>{f.classList.add('away');e.target.cancel()}})}
function sizeStage(el){const L=mk('div','layer',SEL),RED='#ff3d61';let dr=null,n=0;
  const defs=[['bear','Большой шарик',[56,97,28],[22,96,32],[24,46],[18,27]],['mouse','Маленький шарик',[89,97,12.5],[85,96,14.5],[8,44],[48,29]],['cat','Средний шарик',[74,97,19],[58,96,22],[40,45],[80,26]]];
  const list=defs.map(([kind,name,l,p,bl,bp],i)=>{const f=friend(L,kind,l,p);f.classList.add('up');f._want=hang(f,B_WANT,.8,'want deco');
    const b=piece(L,'sizeb dragit t',BALLOON(RED),[...bl,l[2]*.8],[...bp,p[2]*.8]);b.style.setProperty('--dl',(-R(0,4)).toFixed(2)+'s');
    return {p:b,f,name,size:l[2],ok:false,i}});
  const mid=p=>box(p._k,.5,.3),next=()=>list.find(o=>!o.ok);
  const gap=(r,x,y)=>Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));
  /* whom the balloon was brought to: the friend, or the balloon outline above; the finger counts as well */
  function near(p,x,y){const [bx,by]=mid(p);let best=null,bs=1e9;list.forEach(h=>{const a=h.f._k.getBoundingClientRect(),w=h.f._want._k.getBoundingClientRect(),[wx,wy]=mid(h.f._want);
      const d=Math.min(gap(a,x,y),gap(w,x,y),gap(a,bx,by),gap(w,bx,by));if(d>4*U())return;const s=d*9+Math.min(Math.hypot(wx-bx,wy-by),Math.hypot(a.left+a.width/2-x,a.top+a.height*.4-y))/a.width;if(s<bs){bs=s;best=h}});return best}
  const calm=()=>list.forEach(h=>h.f.classList.remove('near'));
  function back(p){const [ox,oy]=tl(p);p.style.translate='0px 0px';if(ox||oy){SFX.boop();p.animate([{translate:`${ox}px ${oy}px`},{translate:'0px 0px'}],{duration:520,easing:'cubic-bezier(.34,1.4,.64,1)'})._ret=1}}
  function cue(){list.forEach(o=>o.p.classList.remove('cur'));const o=next();if(o)o.p.classList.add('cur')}
  function right(o){const p=o.p,f=o.f,[px,py]=box(p._k);o.ok=true;f._want.style.visibility='hidden';p.style.visibility='hidden';p.classList.remove('dragit','cur');
    const h=hang(f,BALLOON(RED),.8),[hx,hy]=box(h._k),M='translate(-50%,-50%)';f._ball=h;h.animate([{transform:`${M} translate(${(px-hx).toFixed(1)}px,${(py-hy).toFixed(1)}px)`},{transform:M}],{duration:320,easing:'ease-out'});
    buzz(25);gHop();SFX.boing(f._pitch);say(`${o.name} — ${WHO[f._kind].to}!`);later(()=>{joy(f,9,'-14%');const [x,y]=mid(h);burst(x,y,{colors:GOLD,shapes:['star'],n:16,r:o.size});ring(x,y,'#fff',o.size)},330);
    n++;if(n===list.length)later(()=>{list.forEach((q,i)=>hop(q.f._k,i*150,'-14%'));stageDone()},1300);else cue()}
  function wrong(o,h){st.miss++;const big=o.size>h.size;SFX.boing(big?1.4:.8);if(h.ok){joy(h.f,3,'-8%');return}
    say(big?'Ой, большой!':'Ой, маленький!');
    if(big)h.f._k.animate(EZ([{transform:'none'},{transform:'translateY(-34%) rotate(-9deg)',offset:.3},{transform:'translateY(-30%) rotate(9deg)',offset:.55},{transform:'translateY(0) scale(1.12,.88)',offset:.85},{transform:'none'}]),{duration:1100});else wiggle(h.f._k,700)}
  const st={kind:'drag',miss:0,lock:true,selfHint:true,
    begin(){crowd(el,false);const [dx,dy]=box(el.tent._k,.5,.93);
      list.forEach((o,i)=>{const [x,y]=box(o.f._k,.5,1);o.f.animate(EZ([{transform:`translate(calc(-50% + ${(dx-x).toFixed(1)}px),calc(-100% + ${(dy-y).toFixed(1)}px)) scale(.2)`,opacity:0},{opacity:1,offset:.2},{transform:'translate(-50%,-100%)',opacity:1}]),{duration:900,delay:500+i*260,fill:'backwards'});later(()=>{SFX.boing(o.f._pitch);hopS(o.f._s)},1350+i*260);
        o.p.animate([{opacity:0,scale:.2},{opacity:1,scale:1.12,offset:.7},{opacity:1,scale:1}],{duration:500,delay:1500+i*160,fill:'backwards'})});
      later(()=>{st.lock=false;lastAct=Date.now();cue();later(()=>{if(ST===st&&!dr&&!n)st.hint()},500)},2400)},
    down(e,x,y){const p=e.target.closest('.dragit');if(!p)return false;const o=list.find(o=>o.p===p);if(!o||o.ok||dr||st.lock)return true;
      p.getAnimations().forEach(a=>{if(a._ret)a.cancel()});const [ox,oy]=tl(p);dr={o,id:e.pointerId,sx:x,sy:y,ox,oy};p.classList.remove('cur');p.classList.add('dragging');SFX.pick();buzz(12);say(o.name,{soft:true});return true},
    move(e,x,y){if(!dr||e.pointerId!==dr.id)return;const p=dr.o.p;p.style.translate=`${(dr.ox+x-dr.sx).toFixed(1)}px ${(dr.oy+y-dr.sy).toFixed(1)}px`;lastAct=Date.now();const h=near(p,x,y);list.forEach(q=>q.f.classList.toggle('near',q===h&&!q.ok));lookAt(x,y,900)},
    up(e,x,y){if(!dr||e.pointerId!==dr.id)return;const o=dr.o;dr=null;calm();const h=e.type==='pointercancel'?null:near(o.p,x,y);if(h===o){right(o);o.p.classList.remove('dragging');return}
      o.p.classList.remove('dragging');if(h)wrong(o,h);back(o.p);cue()},
    dragging:()=>!!dr,
    gesture(){const o=next();return !o||dr||st.lock?null:{t:'drag',pts:[mid(o.p),mid(o.f._want)]}},
    hint(){const o=next();if(!o||dr||st.lock)return;const [x0,y0]=box(o.p._k),[x1,y1]=box(o.f._want._k);demoDrag(x0,y0,x1,y1,o.p._k.innerHTML,o.p._k.offsetWidth);gPoint(x1,y1)},
    relayout(){if(dr){const p=dr.o.p;dr=null;calm();p.classList.remove('dragging');p.style.translate='0px 0px';cue()}},
    end(){dr=null;crowd(el,true);L.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}).onfinish=()=>L.remove()}};
  return st}

/* ---------- step (taps only): three taps and the balloon bursts into party hats ---------- */
function growStage(el){const L=mk('div','layer',SEL),S=[.58,.78,1,1.16],cs=['#ff4d6d','#3a86ff','#ffc21a'],pos=[[[19,42],[20,32]],[[50,50],[50,47]],[[81,42],[80,32]]];
  const list=pos.map(([l,p],i)=>{const b=piece(L,'grow t actor',KINDS3[i](cs[i]),[...l,24],[...p,27]);b._n=0;b._c=cs[i];b._i=i;b.style.setProperty('--s',S[0]);b.style.setProperty('--dl',(-R(0,4)).toFixed(2)+'s');b.animate([{opacity:0},{opacity:1}],{duration:450,delay:i*180,fill:'backwards'});return b});
  const left=()=>list.filter(b=>b._n<3),at=b=>box(b._k,.5,.3);let done=0;
  function bang(b){const [x,y]=at(b);b.style.visibility='hidden';pop(x,y,b._c,27);rain(22);say('Бах!');buzz(35);[b._i*2,b._i*2+1].forEach((k,j)=>{const f=el.friends[k];if(f)later(()=>{f.classList.add('hatted');joy(f,5);SFX.chime(k+2)},450+j*260)});
    if(++done===list.length)later(stageDone,900)}
  return{kind:'grow',miss:0,
    targetAt:i=>list[Math.floor(i/3)],
    targetIndex(e){const b=e.target.closest('.grow');return list.includes(b)&&b._n<3?b._i*3+b._n:-1},
    down(e){const b=e.target.closest('.grow');if(!b||!list.includes(b))return false;if(b._n>=3)return true;b._n++;duo.progress(list.reduce((sum,q)=>sum+q._n,0));b.style.setProperty('--s',S[b._n]);const [x,y]=at(b);SFX.air();tone(260*(1+b._n*.3),{f2:420*(1+b._n*.4),d:.28,v:.14,type:'triangle'});ring(x,y,'#fff',12+b._n*5,500);buzz(15);
      if(b._n<3){jelly(b._s);gHop();say(b._n===1?'Больше!':'Ещё больше!',{soft:true});burst(x,y,{colors:[b._c,'#fff'],shapes:['dot'],n:6,r:10+b._n*4,size:1.8,d:600})}else{b._s.animate([{transform:'rotate(0)'},{transform:'rotate(-5deg)'},{transform:'rotate(5deg)'},{transform:'rotate(-5deg)'},{transform:'rotate(5deg)'}],{duration:380});later(()=>bang(b),380)}return true},
    gesture(){const b=left().sort((a,b)=>b._n-a._n)[0];if(!b)return null;const [x,y]=at(b);return {t:'tap',x,y}},
    end(){L.remove()}}}

/* ---------- scenery ---------- */
const TENT=(()=>{const A='#ff86a6',B='#fff1ea',X=[8,37,66,95,125,154,183,212];let roof='',wall='',val='';
  for(let i=0;i<7;i++){const a=X[i],b=X[i+1],c=i%2?B:A,q=v=>(110+(v-110)*.36).toFixed(1);roof+=`<path d="M110 20 Q${q(a)} 62 ${a} 88 H${b} Q${q(b)} 62 110 20Z" fill="${c}"/>`;val+=`<path d="M${a} 87 H${b} V93 A${(b-a)/2} 10 0 0 1 ${a} 93Z" fill="${i%2?A:B}"/>`}
  for(let i=0;i<9;i++)wall+=`<rect x="${20+i*20}" y="88" width="20.5" height="80" fill="${i%2?'#ffe3da':'#ffa3ba'}"/>`;
  return `<svg viewBox="0 0 220 170"><defs><clipPath id="blDoor"><path d="M80 168 Q88 118 110 106 Q132 118 140 168Z"/></clipPath></defs><path d="M110 22 V2" stroke="#b5668a" stroke-width="3" stroke-linecap="round"/><g class="flag"><path d="M111 2 Q124 -3 138 5 Q126 9 111 15Z" fill="#ffc21a"/></g>${wall}<path d="M80 168 Q88 118 110 106 Q132 118 140 168Z" fill="#8f4a7d"/><g clip-path="url(#blDoor)"><g class="peek"><g transform="translate(86,120) scale(.48)">${animal('fox').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></g></g><path d="M110 106 Q88 118 80 168 H72 Q74 120 110 106Z M110 106 Q132 118 140 168 H148 Q146 120 110 106Z" fill="#ffd36b"/>${roof}${val}</svg>`})();
const WHEEL_IN=(()=>{const cs=['#ff8fa9','#ffc06b','#ffe07a','#8fdcab','#8fb8ff','#c3a2f2','#ff9fd0','#8fe3ea'];let sp='',cb='';
  for(let i=0;i<8;i++){const a=i*Math.PI/4,x=50+42*Math.cos(a),y=50+42*Math.sin(a);sp+=`M50 50 L${x.toFixed(1)} ${y.toFixed(1)} `;cb+=`<div class="cab" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%"><svg viewBox="0 0 40 40"><path d="M20 2 V10" stroke="#a58bc9" stroke-width="3"/><path d="M4 20 Q20 0 36 20Z" fill="${cs[i]}"/><path d="M5 24 H35 V30 Q35 38 27 38 H13 Q5 38 5 30Z" fill="${cs[i]}"/><path d="M7 19 V26 M33 19 V26" stroke="#fff" stroke-width="2.5"/></svg></div>`}
  return `<svg class="stand" viewBox="0 0 100 118"><path d="M50 50 L28 117 M50 50 L72 117" stroke="#c4a9e0" stroke-width="4.5" stroke-linecap="round"/><path d="M38 88 H62" stroke="#c4a9e0" stroke-width="3"/></svg><div class="rim"><svg viewBox="0 0 100 100"><path d="${sp}" stroke="#e6d2f5" stroke-width="1.8"/><circle cx="50" cy="50" r="42" fill="none" stroke="#cdb3ea" stroke-width="3"/><circle cx="50" cy="50" r="33" fill="none" stroke="#e6d2f5" stroke-width="1.6"/></svg>${cb}</div><svg class="hub" viewBox="0 0 20 20"><path d="${starPath(10,10.5,8,4)}" fill="#ffd36b" stroke="#ffd36b" stroke-width="3" stroke-linejoin="round"/></svg>`})();
const AIR=(()=>{const w=['#ff9a76','#fff1d6','#ffc55c','#fff1d6','#ff9a76'],e=[8,24,40,60,76,92];let g='';for(let i=0;i<5;i++)g+=`<path d="M50 2 C${e[i]-(i<2?6:0)} 6 ${e[i]-4} 58 ${40+i*4} 92 H${44+i*4} C${e[i+1]+4} 58 ${e[i+1]+(i>2?6:0)} 6 50 2Z" fill="${w[i]}"/>`;
  return `<svg viewBox="0 0 100 150"><path d="M42 92 L40 120 M58 92 L60 120" stroke="#a9744f" stroke-width="2"/><path class="fire" d="M50 92 Q43 102 50 108 Q57 102 50 92Z" fill="#ffb703"/><g transform="translate(29,92) scale(.42)">${animal('bunny').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g><path d="M50 2 C78 2 96 22 96 46 C96 66 74 82 60 93 H40 C26 82 4 66 4 46 C4 22 22 2 50 2Z" fill="#ff9a76"/><path d="M50 2 C22 8 18 60 42 93 H58 C82 60 78 8 50 2Z" fill="#fff1d6"/><path d="M50 2 C38 10 36 62 47 93 H53 C64 62 62 10 50 2Z" fill="#ffc55c"/><ellipse cx="24" cy="30" rx="6" ry="12" fill="#fff" opacity=".45" transform="rotate(25 24 30)"/><path d="M36 122 H64 L61 143 Q60 147 56 147 H44 Q40 147 39 143Z" fill="#c98a55"/><path d="M35 120 H65 V126 H35Z" fill="#e3ab74"/><path d="M38 133 H62" stroke="#a9744f" stroke-width="2"/></svg>`})();
const BUNT=(()=>{const c=['#ff8fa9','#ffd36b','#8fb8ff','#8fdcab','#c3a2f2'];let f='';const y=t=>8+56*t+92*t*(1-t)*.9;for(let i=0;i<10;i++){const t=(i+.55)/10,x=t*400,yy=y(t),r=Math.atan2(y(t+.02)-y(t-.02),16)*57.3;f+=`<path d="M-13 0 H13 L0 27Z" fill="${c[i%5]}" transform="translate(${x.toFixed(1)},${yy.toFixed(1)}) rotate(${r.toFixed(1)})"/>`}let d='M0 8';for(let i=1;i<=20;i++)d+=`L${i*20} ${y(i/20).toFixed(1)}`;return `<svg viewBox="0 0 400 110"><path d="${d}" stroke="#d58bab" stroke-width="2.5" fill="none"/>${f}</svg>`})();
const FLOWER=(x,y,c)=>`<g transform="translate(${x},${y})"><g fill="${c}"><circle cx="-4" cy="0" r="3.6"/><circle cx="4" cy="0" r="3.6"/><circle cx="0" cy="-4" r="3.6"/><circle cx="0" cy="4" r="3.6"/></g><circle r="2.8" fill="#ffd23f"/></g>`;

function scenery(el){
  mk('div','sun',el);
  [[13,90,24,30],[27,115,17,80]].forEach(([top,dur,w,o])=>{const c=mk('div','cloud',el,CLOUD);c.style.cssText=`top:${top}%;width:${w}vmin;opacity:.9;animation-duration:${dur}s;animation-delay:${-dur*o/100}s`});
  const hb=mk('div','drifter',el),h=piece(hb,'hab toy',AIR,'');h._toy=()=>{hop(h._k,0,'-22%');hiss({d:.7,v:.25,f:500,q:.5,a:.05});h._k.querySelector('.fire').animate([{transform:'scale(1)'},{transform:'scale(2.2)'},{transform:'scale(1)'}],{duration:700});const [x,y]=box(h._k,.5,.75);burst(x,y,{colors:HEARTS,shapes:['heart'],n:6,r:12,g:-.4});say('Зайка летит!',{soft:true})};
  mk('div','hills',el,'<svg viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M0 70 Q160 0 330 52 T640 40 T1000 46 V120 H0Z" fill="#b9e4b4"/><path d="M0 92 Q240 34 480 78 T1000 70 V120 H0Z" fill="#8fd3a0"/></svg>');
  mk('div','bunt l',el,BUNT);mk('div','bunt r',el,BUNT);
  const w=el.wheel=piece(el,'wheel toy',WHEEL_IN,[82,43,56],[78,53,56]),rim=w._k.querySelector('.rim');w._toy=(x,y)=>{SFX.whoosh();sparkleAt(x,y);const sp=v=>rim.getAnimations({subtree:true}).forEach(a=>{a.playbackRate=v});sp(9);clearTimeout(w._tm);w._tm=later(()=>sp(1),1800)};
  const t=el.tent=piece(el,'tent toy',TENT,[33,83,62],[33,72,66]);t._toy=()=>{jelly(t._s);SFX.boing(1.1);const p=t._k.querySelector('.peek');p.animate(EZ([{transform:'translateY(60px)'},{transform:'translateY(0)',offset:.2},{transform:'translateY(0)',offset:.8},{transform:'translateY(60px)'}]),{duration:1900});say('Ку-ку!',{soft:true})};
  mk('div','ground',el,'<svg viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 26 Q500 -20 1000 26 V200 H0Z" fill="#46b685"/><path d="M0 74 Q500 26 1000 74 V200 H0Z" fill="#33a273"/><path d="M-40 176 Q500 84 1040 176 V200 H-40Z" fill="#ffe3b0" opacity=".9"/></svg>');
  [[4,82,'#fff'],[17,90,'#ffc2dc'],[60,80,'#fff'],[95,86,'#ffe27a'],[72,91,'#ffc2dc'],[40,80,'#ffe27a']].forEach(([x,y,c])=>piece(el,'flw deco',`<svg viewBox="-9 -9 18 18">${FLOWER(0,0,c)}</svg>`,[x,y,4.4],[x,y-5,5]));
  [[11,78],[29,86],[49,85],[67,77],[86,81],[78,90],[54,93]].forEach(([x,y],i)=>piece(el,'tuft deco',`<svg viewBox="0 0 30 18"><path d="M4 17 Q4 8 0 4 M11 17 Q11 6 9 0 M18 17 Q18 7 22 1 M25 17 Q25 10 30 6" stroke="${i%2?'#7fd49a':'#23875f'}" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>`,[x,y,4.5],[x,y-4,6]));
}

/* where friends stand: feet at x%, y%; in portrait they make two rows */
const SLOTS=[0,1,2,3,4,5].map(i=>[[8.5+i*16.4,i%2?98.5:96,16],[13+i*14.6,i%2?98.5:87.5,23]]);

ACTS.balloons={id:'balloons',name:'Шарики',cheer:'Ух ты!',tint:'#ff9cc6',bg:'linear-gradient(#ff9cc8,#ffc3cf 38%,#ffe9c0 72%)',
 icon:BALLOON('#ff4d6d'),
 /* a music-box waltz, one step per beat: 8 bars of 3 */
 music:{bpm:82,wave:'triangle',
  lead:[79,0,76, 72,76,79, 81,0,77, 79,0,0, 77,79,77, 76,0,72, 74,77,71, 72,0,0],
  bass:[48,55,52, 48,55,52, 41,53,48, 48,55,52, 43,50,53, 48,55,52, 43,50,53, 48,55,0]},
 tell:{dev:['Лопни шарики!','Держи и надувай!','Кому какой шарик?','Поймай шарики!'],simple:['Лопни шарики!','Поймай шарики!','Нажимай ещё и ещё!']},
 build(el){scenery(el);
  const cols=['#ff4d6d','#ff8c1a','#ffc21a','#22b573','#2f7bff','#9b5de5'],kinds=['chick','frog','pig','cat','bear','mouse'];
  const L=[[9,35],[24,47],[39,35],[61,35],[76,47],[91,35]],P=[[18,25],[50,32],[82,25],[18,49],[50,56],[82,49]];
  el.friends=[];
  cols.forEach((c,i)=>{const p=piece(el,'bal actor',BALLOON(c),[...L[i],20],[...P[i],25]);p.style.setProperty('--d',R(3.4,4.8).toFixed(2)+'s');p.style.setProperty('--dl',(-R(0,4)).toFixed(2)+'s');
   T(p,[.5,.29],(x,y,n,t)=>{t.k.animate([{transform:'scale(1)'},{transform:'scale(.88,1.08)',offset:.4},{transform:'scale(1.3)'}],{duration:120,fill:'forwards'}).onfinish=()=>{p.style.visibility='hidden'};
    later(()=>pop(x,y,c,portrait?25:20),90);
    const w=WHO[kinds[i]],fr=friend(el,kinds[i],...SLOTS[n]);el.friends.push(fr);
    const [fx0,fy0]=box(fr._k),dx=x-fx0,dy=y-fy0,tr=(a,b,s,r=0)=>`translate(calc(-50% + ${a.toFixed(1)}px),calc(-100% + ${b.toFixed(1)}px)) scale(${s}) rotate(${r}deg)`,j=-.07*innerHeight;
    fr.animate([{transform:tr(dx,dy,0),opacity:0},{transform:tr(dx,dy,0),opacity:1,offset:.06},{transform:tr(dx,dy-3*U(),1.15,-8),offset:.2},{transform:tr(dx,dy,1,6),offset:.32,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:tr(0,0,1),offset:.7,easing:'ease-out'},{transform:tr(0,j,1,-4),offset:.83,easing:'ease-in'},{transform:tr(0,0,1)}],{duration:1550});
    fr.classList.add('up');later(()=>{SFX.boing(w.pitch);jelly(fr._s);const [a,b]=box(fr._k,.5,.98);burst(a,b,{colors:['#fff','#ffe3b0'],shapes:['dot'],n:8,r:9,g:.1,size:2,d:550});say(w.name,{soft:true})},1080);
    later(()=>{if(!fr._ball)fr.classList.remove('up')},1900)},null)});
 },
 g:[[50,26],[50,13.5]],
 simple:[()=>flyStage(5,17),el=>growStage(el)],
 dev:[el=>inflateStage(el),el=>sizeStage(el),()=>flyStage(6,11)],
 /* everyone gets a balloon and the whole company takes off */
 finale(el){el.friends.forEach((f,i)=>{f.classList.remove('away');give(f,PAL[(i*3+1)%8]);hearts(f,4);
   later(()=>{f.classList.add('fly');SFX.boing(f._pitch);const up=portrait?(i%2?29:50)+(i%3)*3:(i%2?40:30)+(i%3)*4,at=(k,r)=>`translate(-50%,calc(-100% - ${(up*k).toFixed(1)}vh)) rotate(${r}deg)`;
     f.animate(EZ([{transform:at(0,0)},{transform:at(-.02,0),offset:.06},{transform:at(.45,6),offset:.36},{transform:at(.8,-6),offset:.66},{transform:at(1,3)}]),{duration:3600,fill:'forwards'})},500+i*130)});
  SFX.whoosh();later(()=>riseBalloons(8),500)}
};
})();
