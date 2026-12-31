'use strict';
/* ---------- steps inside an act ----------
   A step is an object:
   {begin(),end(),down(e,x,y)->true if handled,move(e,x,y),up(e,x,y),
    gesture()-> what the child should do right now, in viewport px, or null while the step is locked:
      {t:'tap',x,y} | {t:'hold',x,y,ms} | {t:'drag',pts:[[x,y],...]}
      (the hint hand and the automatic test both follow it),
    hint() optional, own hint instead of demoGesture(gesture()),
    lock,miss,selfHint,dragging(),holding(),relayout()} */
function stageDone(){if(busy)return;busy=true;sceneryCheer(SEL);
  if(stageIx>=stages.length-1){later(complete,1100);return}
  later(()=>{rain(36);SFX.tada();gCheer();renderDots(false,true);say(pick(PRAISE))},700);
  later(()=>{busy=false;startStage(stageIx+1)},2700)}
function hintNow(){if(!ST)return;if(ST.hint)ST.hint();else if(ST.gesture)demoGesture(ST.gesture())}
/* act.tell={dev:[...],simple:[...]}: what the voice asks for at the start of each step */
function tell(k){const t=SC&&SC.tell&&SC.tell[mode];if(t&&t[k])later(()=>say(t[k]),k?500:900)}
function startStage(k){if(ST&&ST.end)ST.end();stageIx=k;ST=k?stages[k](SEL):tapStage(targets);renderDots();lastAct=Date.now();if(ST.begin)ST.begin();tell(k);duo.progress(0);
  if(!k){lastAct=Date.now()-4600;return}
  gHop('-30%');
  if(!ST.selfHint){const s0=ST;later(()=>{if(ST===s0&&!busy&&!s0.lock){hintNow();lastAct=Date.now()}},1500)}}

/* tap everything, any order */
function tapStage(list){let n=0;return{kind:'tap',miss:0,
  targetAt:i=>list[i]?.p,
  targetIndex:e=>list.findIndex(t=>t.p===e.target.closest('.t')&&!t.done),
  down(e){const el=e.target.closest('.t'),t=el&&el._t;if(!t||!list.includes(t))return false;press(t.p._s);const [x,y]=fpt(t);
    if(t.done){t.again&&t.again(x,y,t);return true}
    t.done=true;t.p.classList.add(t.cls||'on');buzz(18);t.tap(x,y,n,t);n++;duo.progress(n);
    list.forEach((o,j)=>{if(o.done&&o!==t)later(()=>hopS(o.p._s,0,'-8%'),160+j*70)});
    if(n===list.length){gDance();stageDone()}else gHop(n%2?'-20%':'-30%');return true},
  gesture(){const t=list.find(t=>!t.done);if(!t)return null;const [x,y]=fpt(t);return {t:'tap',x,y}},
  hint(){const left=list.filter(t=>!t.done);if(!left.length)return;const t=pick(left),[x,y]=fpt(t);demoTap(x,y);gPoint(x,y);wiggle(t.k,800)}}}

/* tap the one that winks */
function orderStage(c){let i=0,act=null,prev=null;const fp=p=>box(p._k,c.f[0],c.f[1]);
  const st={kind:'order',miss:0,
    begin(){later(next,500);every(()=>{if(ST===st&&act&&!busy)c.onActive(act)},3200)},
    down(e){const p=e.target.closest('.p');if(!p||!c.list.includes(p))return false;press(p._s);if(!act)return true;const [x,y]=fp(p);
      if(p===act){p.classList.remove('act');act=null;c.onRight(p,x,y,i);i++;duo.progress(i);buzz(18);gHop();if(i>=c.count)stageDone();else later(next,750)}
      else{st.miss++;c.onWrong(p,x,y);later(()=>{if(act){wiggle(act._k,600);c.onActive(act)}},350)}return true},
    gesture(){if(!act)return null;const [x,y]=fp(act);return {t:'tap',x,y}},
    hint(){if(!act)return;const [x,y]=fp(act);demoTap(x,y);gPoint(x,y)},
    end(){c.list.forEach(q=>q.classList.remove('act'))}};
  function next(){if(ST!==st)return;act=prev=pick(c.list.filter(p=>p!==prev));act.classList.add('act');c.onActive(act);const [x,y]=fp(act);lookAt(x,y,1800)}
  return st}

/* press and hold until it grows */
function holdStage(c){let n=0,h=null,raf=0,rg=null;const fp=p=>box(p._k,c.f[0],c.f[1]);
  const st={kind:'hold',miss:0,
    down(e,x,y){const p=e.target.closest('.p');if(!p||!c.list.includes(p))return false;if(p._hd){press(p._s);jelly(p._s);SFX.chime(Math.floor(R(3,9)));return true}if(h)return true;
      press(p._s);p._v=p._v||0;h={p,id:e.pointerId,x,y,t:performance.now()};const [px,py]=fp(p);rg=holdRing(px,py);if(c.onStart)c.onStart(p);tick();return true},
    move(e,x,y){if(h&&e.pointerId===h.id&&Math.hypot(x-h.x,y-h.y)>25*U())stop()},
    up(e){if(h&&e.pointerId===h.id)stop()},
    gesture(){const p=c.list.find(p=>!p._hd);if(!p||h)return null;const [x,y]=fp(p);return {t:'hold',x,y,ms:c.dur}},
    hint(){if(h)return;const left=c.list.filter(p=>!p._hd);if(!left.length)return;const [x,y]=fp(left[0]);demoHold(x,y);gPoint(x,y)},
    end(){stop()}};
  st.holding=()=>!!h;
  function tick(){if(!h)return;const now=performance.now(),p=h.p;p._v=Math.min(1,p._v+(now-h.t)/c.dur);h.t=now;lastAct=Date.now();c.onProg(p,p._v,now);holdSnd(p._v);if(rg)rg._p.style.strokeDashoffset=(1-p._v).toFixed(3);
    if(p._v>=1){p._hd=true;stop(true);const [x,y]=fp(p);c.onDone(p,x,y,n);n++;buzz(30);gHop();if(n===c.list.length)stageDone();return}
    raf=requestAnimationFrame(tick)}
  function stop(ok){if(!h)return;cancelAnimationFrame(raf);holdSnd(-1);if(rg){const r=rg;rg=null;r.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}).onfinish=()=>r.remove()}const p=h.p;h=null;if(!ok&&c.onStop)c.onStop(p)}
  return st}

/* drag one thing home; with choices:2 a second home glows in another colour */
function tl(p){const v=(p.style.translate||'').split(' ').map(parseFloat);return [v[0]||0,v[1]||0]}
function glow(h){if(h._g)return;const g=mk('div','hglow',h.p);g.style.setProperty('--gc',h.color);g.style.setProperty('--gy',(h.f[1]*100)+'%');if(h.gw)g.style.setProperty('--gw',h.gw);h._g=g}
function unglow(h){if(h._g){h._g.remove();h._g=null}h.p.classList.remove('near')}
function dragStage(c){let ci=0,cur=null,dr=null,cands=[];const won=[];const RR=()=>(c.R||15)*U(),hp=h=>box(h.p._k,h.f[0],h.f[1]);
  const st={kind:'drag',miss:0,lock:true,selfHint:true,
    begin(){c.items.forEach(it=>it.p.classList.add('dragit','t'));if(c.begin)c.begin();later(present,c.delay||700)},
    down(e,x,y){const p=e.target.closest('.dragit');if(!p)return false;if(dr)return true;
      /* the child may take any thing that is left, not only the one on offer */
      if(!st.lock&&cur&&p!==cur.p){const k=c.items.findIndex((it,j)=>j>ci&&it.p===p);if(k>0){[c.items[ci],c.items[k]]=[c.items[k],c.items[ci]];cur.p.classList.remove('cur');cands.forEach(unglow);offer()}}
      if(st.lock||!cur||p!==cur.p){press(p._s);wiggle(p._k,400);SFX.tick();return true}
      p.getAnimations().forEach(a=>{if(a._ret){a.cancel()}});
      const [ox,oy]=tl(p);dr={id:e.pointerId,sx:x,sy:y,ox,oy};p.classList.add('dragging');SFX.pick();buzz(12);if(c.onPick)c.onPick(cur);return true},
    move(e,x,y){if(!dr||e.pointerId!==dr.id)return;const p=cur.p;p.style.translate=`${(dr.ox+x-dr.sx).toFixed(1)}px ${(dr.oy+y-dr.sy).toFixed(1)}px`;lastAct=Date.now();
      const [px,py]=box(p._k);cands.forEach(h=>{const [hx,hy]=hp(h);h.p.classList.toggle('near',Math.hypot(px-hx,py-hy)<RR())});lookAt(px,py,900)},
    up(e){if(!dr||e.pointerId!==dr.id)return;dr=null;const it=cur,p=it.p;p.classList.remove('dragging');const [px,py]=box(p._k);
      let best=null,bd=1e9;cands.forEach(h=>{h.p.classList.remove('near');const [hx,hy]=hp(h),d=Math.hypot(px-hx,py-hy);if(d<bd){bd=d;best=h}});
      if(best&&bd<RR()){if(best===it.home){win(it,best,px,py);return}st.miss++;if(c.onWrong)c.onWrong(it,best)}
      back(p)},
    gesture(){if(!cur||dr||st.lock)return null;return {t:'drag',pts:[box(cur.p._k),hp(cur.home)]}},
    relayout(){if(dr){dr=null;cur.p.classList.remove('dragging');cur.p.style.translate='0px 0px'}won.forEach(([it,h])=>{const [px,py]=box(it.p._k),[hx,hy]=hp(h),[ox,oy]=tl(it.p);it.p.style.translate=`${(ox+hx-px).toFixed(1)}px ${(oy+hy-py-(c.landY||0)*U()).toFixed(1)}px`})},
    hint(){if(!cur||dr||st.lock)return;const [x0,y0]=box(cur.p._k),[x1,y1]=hp(cur.home),r=cur.p._k.getBoundingClientRect();demoDrag(x0,y0,x1,y1,cur.p._k.innerHTML,r.width);gPoint(x1,y1)},
    end(){cands.forEach(unglow);c.items.forEach(it=>it.p.classList.remove('cur','dragging'))}};
  st.dragging=()=>!!dr;
  function offer(){cur=c.items[ci];cands=[cur.home];if(c.choices>1){const o=c.homes.filter(h=>h!==cur.home);while(o.length&&cands.length<c.choices)cands.push(o.splice(Math.floor(Math.random()*o.length),1)[0])}
    cands.forEach(glow);cur.p.classList.add('cur');if(c.onOffer)c.onOffer(cur)}
  function present(){if(ST!==st)return;offer();st.lock=false;const [x,y]=box(cur.p._k);lookAt(x,y,1500);SFX.boing(1.3);hopS(cur.p._s);lastAct=Date.now();if(ci===0)later(()=>{if(ST===st&&!dr)st.hint()},900)}
  function back(p){const [ox,oy]=tl(p);if(!ox&&!oy)return;SFX.boop();p.style.translate='0px 0px';const a=p.animate([{translate:`${ox}px ${oy}px`},{translate:'0px 0px'}],{duration:520,easing:'cubic-bezier(.34,1.4,.64,1)'});a._ret=1}
  function win(it,h,px,py){const p=it.p,[hx,hy]=hp(h),[ox,oy]=tl(p),nx=ox+hx-px,ny=oy+hy-py-(c.landY||0)*U();
    p.animate([{translate:`${ox}px ${oy}px`},{translate:`${nx}px ${ny}px`}],{duration:280,easing:'ease-out'});p.style.translate=`${nx.toFixed(1)}px ${ny.toFixed(1)}px`;
    won.push([it,h]);cands.forEach(unglow);p.classList.remove('cur','dragit');st.lock=true;buzz(25);gHop();c.onRight(it,h,hx,hy,ci);ci++;
    if(ci>=c.items.length)later(stageDone,900);else later(present,1300)}
  return st}

/* catch things that float around */
function catchStage(c){let n=0;const L=mk('div','layer',SEL),items=[];
  const st={kind:'catch',miss:0,selfHint:true,
    targetAt:i=>items[i],
    targetIndex:e=>items.findIndex(d=>d===e.target.closest('.cat')&&!d._got),
    begin(){for(let i=0;i<c.n;i++)later(()=>spawn(i),i*500)},
    down(e){const d=e.target.closest('.cat');if(!d||!items.includes(d))return false;if(d._got)return true;d._got=true;d.style.pointerEvents='none';const r=d.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*(c.fy||.5);
      if(d._a){d._a.cancel();d._a=null}d.style.transform=`translate(${(cx-d._s/2).toFixed(1)}px,${(r.top+r.height/2-d._s*d._ar/2).toFixed(1)}px)`;
      press(d._sq);buzz(18);gHop();c.onCatch(d,cx,cy,n);n++;duo.progress(n);if(n===c.n)stageDone();return true},
    gesture(){const d=items.find(d=>!d._got&&d._a);if(!d)return null;const r=d.getBoundingClientRect();return {t:'tap',x:r.left+r.width/2,y:r.top+r.height*(c.fy||.5)}},
    hint(){const left=items.filter(d=>!d._got&&d._a);if(!left.length)return;const d=pick(left);d._a.playbackRate=.15;later(()=>{if(d._a)d._a.playbackRate=1},3200);
      const r=d.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height*(c.fy||.5);demoTap(x,y);gPoint(x,y)},
    relayout(){items.forEach(d=>{if(!d._got){if(d._a)d._a.cancel();d._s=(portrait?c.size[1]:c.size[0])*U();d.style.width=d._s+'px';path(d)}})}};
  function spawn(i){if(ST!==st)return;const d=mk('div','cat actor',L,`<div class="sq"><div class="k">${c.svg(i)}</div></div>`);lively(d);d._i=i;d._ar=c.ar||1;d._s=(portrait?c.size[1]:c.size[0])*U();d.style.width=d._s+'px';d._sq=d.firstChild;d._k=d._sq.firstChild;items.push(d);path(d);
    d.animate([{opacity:0},{opacity:1}],{duration:600});if(i===0)later(()=>{if(ST===st&&!n)st.hint()},1300)}
  /* of a few random places take the one farthest from the others, so targets don't pile up */
  function spread(d,rnd){let best=null,bd=-1;for(let k=0;k<10;k++){const q=rnd(),m=Math.min(1e9,...items.filter(o=>o!==d&&!o._got&&o._c).map(o=>Math.hypot(o._c[0]-q[0],o._c[1]-q[1])));if(m>bd){bd=m;best=q}}return d._c=best}
  function path(d){
    if(duo.connected()){
      // Keep the five toys in the same lanes on both devices, within this act's safe area.
      const [x0,y0,x1,y1]=c.area;
      const points=Array.from({length:73},(_,j)=>{
        const t=j*Math.PI/36+d._i*1.6;
        const x=x0+(x1-x0)*(.1+d._i*.2+.091*Math.sin(2*t));
        const y=y0+(y1-y0)*([.32,.72,.24,.68,.39][d._i]+.19*Math.cos(3*t));
        return {transform:`translate(${x*innerWidth-d._s/2}px,${y*innerHeight-d._s*d._ar/2}px) rotate(${8*Math.sin(t)}deg)`};
      });
      d._a=d.animate(points,{duration:c.speed*1000,iterations:Infinity});
      return;
    }
    const W=innerWidth,H=innerHeight,s=d._s,h=s*d._ar,[x0,y0,x1,y1]=c.area,ax=R(.1,.2)*W,ay=R(.06,.13)*H,
      [cx,cy]=spread(d,()=>[R(x0*W+ax,Math.max(x0*W+ax,x1*W-ax)),R(y0*H+ay,Math.max(y0*H+ay,y1*H-ay))]),f1=pick([1,2]),f2=pick([1,2,3]),p1=R(0,6.28),p2=R(0,6.28),kf=[];
    for(let k=0;k<=36;k++){const t=k/36*Math.PI*2,x=cx+ax*Math.sin(f1*t+p1),y=cy+ay*Math.sin(f2*t+p2);kf.push({transform:`translate(${(x-s/2).toFixed(1)}px,${(y-h/2).toFixed(1)}px) rotate(${(Math.sin(t*3+p1)*7).toFixed(1)}deg)`})}
    d._a=d.animate(kf,{duration:c.speed*1000*R(.85,1.2),iterations:Infinity})}
  return st}


/* listen, then repeat */
function simonStage(c){let r=0,seq=[],pos=0;const fp=p=>box(p._k,c.f[0],c.f[1]);
  const st={kind:'simon',miss:0,lock:true,selfHint:true,
    begin(){if(c.begin)c.begin();later(round,900)},
    down(e){const p=e.target.closest('.p');if(!p||!c.list.includes(p))return false;press(p._s);if(st.lock)return true;const ix=c.list.indexOf(p);c.flash(p,ix);lastAct=Date.now();
      if(ix===seq[pos]){pos++;if(pos===seq.length){st.lock=true;r++;gCheer();const [x,y]=fp(p);later(()=>{burst(x,y-4*U(),{colors:GOLD,shapes:['star'],n:20,r:22});SFX.tada()},300);if(r>=c.rounds.length)later(stageDone,800);else later(round,1900)}}
      else{st.miss++;st.lock=true;later(()=>{SFX.boop();wiggle(p._k,450)},250);later(play,1300)}return true},
    gesture(){if(st.lock||pos>=seq.length)return null;const [x,y]=fp(c.list[seq[pos]]);return {t:'tap',x,y}},
    hint(){if(st.lock)return;const p=c.list[seq[pos]],[x,y]=fp(p);demoTap(x,y);gPoint(x,y)}};
  function round(){if(ST!==st)return;seq=[];for(let k=0;k<c.rounds[r];k++){let v;do{v=Math.floor(Math.random()*c.list.length)}while(k&&v===seq[k-1]);seq.push(v)}play()}
  function play(){if(ST!==st)return;st.lock=true;pos=0;gHop('-15%');seq.forEach((ix,k)=>later(()=>{const p=c.list[ix];c.flash(p,ix);const [x,y]=fp(p);lookAt(x,y,800)},500+k*800));
    later(()=>{st.lock=false;lastAct=Date.now();gHop('-25%');if(r===0)later(()=>{if(!st.lock&&pos===0)st.hint()},600)},500+seq.length*800)}
  return st}

/* glide a finger through the points in order: join the dots.
   {pts:()=>[[x,y],...] viewport px, R (vmin), onReach(i,x,y), onLine(ptsReached,fingerXY|null), onDone()} */
function traceStage(c){let i=0,id=null;const RR=()=>(c.R||9)*U();
  const reach=(x,y)=>{const P=c.pts();while(i<P.length&&Math.hypot(P[i][0]-x,P[i][1]-y)<RR()){const [a,b]=P[i];i++;buzz(12);gHop();if(c.onReach)c.onReach(i-1,a,b);if(i>=P.length){id=null;if(c.onLine)c.onLine(P,null);if(c.onDone)c.onDone();stageDone();return}}
    if(c.onLine)c.onLine(P.slice(0,i),i?[x,y]:null)};
  return{kind:'trace',miss:0,
    begin(){if(c.begin)c.begin()},
    down(e,x,y){if(i>=c.pts().length||id!=null)return true;const P=c.pts();if(i?Math.min(Math.hypot(P[i-1][0]-x,P[i-1][1]-y),Math.hypot(P[i][0]-x,P[i][1]-y))>RR()*2:Math.hypot(P[0][0]-x,P[0][1]-y)>RR()*1.6)return false;id=e.pointerId;reach(x,y);return true},
    move(e,x,y){if(id!==e.pointerId)return;lastAct=Date.now();reach(x,y)},
    up(e){if(id!==e.pointerId)return;id=null;if(c.onLine)c.onLine(c.pts().slice(0,i),null)},
    dragging(){return id!=null},
    relayout(){if(c.onLine)c.onLine(c.pts().slice(0,i),null)},
    gesture(){const P=c.pts();return i>=P.length||id!=null?null:{t:'drag',pts:P.slice(Math.max(0,i-1))}}}}
/* rub things until they are clean: frost, clouds, dust.
   {list:[pieces], need (rubs per piece, in vmin of finger travel), R (vmin), f:[fx,fy], onRub(p,v 0..1,x,y), onDone(p,x,y,i)} */
function rubStage(c){let n=0;const at=new Map(),f=c.f||[.5,.5],RR=()=>(c.R||12)*U(),fp=p=>box(p._k,f[0],f[1]);
  const rub=(x,y,add)=>c.list.forEach(p=>{if(p._rd)return;const [px,py]=fp(p);if(Math.hypot(px-x,py-y)>RR())return;p._rv=Math.min(1,(p._rv||0)+add/(c.need||40));if(c.onRub)c.onRub(p,p._rv,x,y);if(p._rv>=1){p._rd=true;p.style.pointerEvents='none';buzz(20);gHop();if(c.onDone)c.onDone(p,px,py,n);n++;if(n===c.list.length)stageDone()}});
  return{kind:'rub',miss:0,
    down(e,x,y){if(n>=c.list.length)return false;at.set(e.pointerId,[x,y]);rub(x,y,(c.need||40)*.12);return true},
    move(e,x,y){const q=at.get(e.pointerId);if(!q)return;const d=Math.hypot(x-q[0],y-q[1])/U();if(d<1)return;lastAct=Date.now();at.set(e.pointerId,[x,y]);rub(x,y,d)},
    up(e){at.delete(e.pointerId)},
    dragging(){return at.size>0},
    gesture(){const p=c.list.find(p=>!p._rd);if(!p||at.size)return null;const [x,y]=fp(p),w=RR()*.6,pts=[];for(let k=0;k<7;k++)pts.push([x+(k%2?w:-w),y+(k-3)*w*.12]);return {t:'drag',pts}}}}

/* a spot to tap in the first step */
function T(p,f,tap,again,list){const t={p,k:p._k,f,tap,again,done:false};p._t=t;p.classList.add('t');(list||targets).push(t);return t}
