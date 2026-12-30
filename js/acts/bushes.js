'use strict';
(()=>{
const BUSH=`<svg viewBox="0 0 120 90"><ellipse cx="60" cy="86" rx="54" ry="5" fill="#000" opacity=".12"/><g fill="#3e9e36"><circle cx="30" cy="58" r="26"/><circle cx="90" cy="58" r="26"/><circle cx="60" cy="44" r="32"/><rect x="8" y="56" width="104" height="30" rx="15"/></g><g fill="#5cc24a"><circle cx="34" cy="54" r="18"/><circle cx="62" cy="38" r="22"/><circle cx="88" cy="56" r="16"/></g><g fill="#ff4d6d"><circle cx="26" cy="68" r="3.5"/><circle cx="82" cy="42" r="3.5"/><circle cx="98" cy="70" r="3.5"/><circle cx="46" cy="26" r="3"/></g><g class="peek"><ellipse cx="60" cy="63" rx="17" ry="10" fill="#2a6e25"/><circle cx="52" cy="63" r="5.5" fill="#fff"/><circle cx="68" cy="63" r="5.5" fill="#fff"/><g class="eye" data-m="2.2"><circle cx="52" cy="63" r="2.8" fill="#2b2140"/></g><g class="eye" data-m="2.2"><circle cx="68" cy="63" r="2.8" fill="#2b2140"/></g></g></svg>`;
const TREE=`<svg viewBox="0 0 80 110"><rect x="34" y="60" width="12" height="48" rx="4" fill="#9a6a3f"/><circle cx="40" cy="40" r="30" fill="#4fae3e"/><circle cx="26" cy="52" r="18" fill="#4fae3e"/><circle cx="54" cy="52" r="18" fill="#4fae3e"/><circle cx="31" cy="30" r="12" fill="#7cd35f"/><circle cx="50" cy="48" r="3.5" fill="#ff4d6d"/><circle cx="28" cy="56" r="3.5" fill="#ff4d6d"/><circle cx="46" cy="26" r="3.5" fill="#ff4d6d"/></svg>`;
/* watch where the animal hides, then find it */
function findStage(el,c){const L=mk('div','layer',SEL),bs=[];let r=0,ans=-1;
  const PL=c.k===2?[[30,68],[70,68]]:[[18,70],[50,74],[82,70]],PP=c.k===2?[[27,72],[73,72]]:[[20,66],[50,84],[80,66]],W=c.k===2?[30,42]:[25,32];
  const leaves=['#3e9e36','#5cc24a','#8fdc6f'];
  const st={kind:'find',miss:0,lock:true,selfHint:true,
    begin(){const old=el._findL;if(old){old.animate([{opacity:1},{opacity:0}],{duration:400,fill:'forwards'}).onfinish=()=>old.remove()}
      else el.bushes.forEach((b,i)=>{b.animate([{opacity:1,transform:'translate(-50%,-50%) scale(1)'},{opacity:0,transform:'translate(-50%,-50%) scale(.7)'}],{duration:450,delay:i*80,fill:'forwards'}).onfinish=()=>{b.style.display='none'}});
      el._findL=L;el._fb=bs;
      PL.forEach((l,i)=>{const p=piece(L,'bush fb actor t',`<div class="ani"></div>${BUSH}`,[...l,W[0]],[...PP[i],W[1]]);p.style.setProperty('--dl',(-i*1.3)+'s');bs.push(p);
        p.animate([{opacity:0,transform:'translate(-50%,-35%) scale(.6)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],{duration:600,delay:500+i*150,easing:'cubic-bezier(.34,1.56,.64,1)',fill:'backwards'})});
      later(round,1500)},
    down(e){const b=e.target.closest('.fb');if(!b||!bs.includes(b))return false;press(b._s);if(st.lock)return true;const [bx,by]=box(b._k);
      if(b===bs[ans]){st.lock=true;b.classList.remove('pk');b.classList.add('on');wiggle(b._k,500);burst(bx,by,{colors:leaves,shapes:['leaf'],n:16,r:20});SFX.rustle();buzz(25);
        later(()=>{const a=b.querySelector('.ani'),[ax,ay]=box(a,.5,.45);burst(ax,ay,{n:16,r:18});ring(ax,ay,'#fff',16);SFX.boing(1.1);later(()=>SFX.giggle(1.1),260);burst(ax,ay,{colors:HEARTS,shapes:['heart'],n:6,r:12,g:-.4});gCheer()},300);
        r++;later(()=>{if(r>=c.rounds.length)stageDone();else{b.classList.remove('on');later(round,600)}},2000)}
      else{st.miss++;wiggle(b._k,500);burst(bx,by,{colors:leaves,shapes:['leaf'],n:9,r:14});SFX.empty();later(()=>{const cb=bs[ans];if(cb&&!st.lock){wiggle(cb._k,700);SFX.rustle()}},700)}
      return true},
    gesture(){if(st.lock||ans<0)return null;const [x,y]=box(bs[ans]._k);return {t:'tap',x,y}},
    hint(){if(st.lock||ans<0)return;const b=bs[ans],[x,y]=box(b._k);wiggle(b._k,700);SFX.rustle();demoTap(x,y);gPoint(x,y)}};
  function round(){if(ST!==st)return;st.lock=true;const kind=c.rounds[r];let a;do{a=Math.floor(Math.random()*c.k)}while(a===ans);ans=a;
    bs.forEach(b=>{b.classList.remove('on','pk');b.querySelector('.ani').innerHTML=''});const b=bs[ans];b.querySelector('.ani').innerHTML=animal(kind);
    const t=piece(L,'deco',animal(kind),[50,32,15],[50,34,22]);L.insertBefore(t,L.firstChild);
    t.animate([{transform:'translate(-50%,-50%) scale(0)'},{transform:'translate(-50%,-50%) scale(1.15)',offset:.6},{transform:'translate(-50%,-50%) scale(1)'}],{duration:500,easing:'ease-out'});SFX.boing(1.2);later(()=>SFX.giggle(1.1),300);
    const [tx0,ty0]=box(t);lookAt(tx0,ty0,1300);
    later(()=>{if(ST!==st)return;const [tx,ty]=box(t),[bx,by]=box(b._k,.5,.6),dx=bx-tx,dy=by-ty;lookAt(bx,by,2200);
      const tr=(a1,b1,s)=>`translate(calc(-50% + ${a1.toFixed(1)}px),calc(-50% + ${b1.toFixed(1)}px)) scale(${s})`;
      t.animate(EZ([{transform:tr(0,0,1)},{transform:tr(0,6,1)+' scaleY(.86)',offset:.14},{transform:tr(dx*.5,Math.min(0,dy)*.5-14*U(),.95),offset:.5},{transform:tr(dx,dy,.7),opacity:1,offset:.85},{transform:tr(dx,dy+4*U(),.5),opacity:0}]),{duration:1150,fill:'forwards'}).onfinish=()=>{
        t.remove();wiggle(b._k,600);const [x,y]=box(b._k);burst(x,y,{colors:leaves,shapes:['leaf'],n:12,r:16});SFX.rustle();if(c.peek)b.classList.add('pk');st.lock=false;lastAct=Date.now();if(r===0)later(()=>st.hint(),900)}},1300)}
  return st}

ACTS.bushes={id:'bushes',name:'Прятки',cheer:'Браво!',tint:'#9fe2ff',bg:'linear-gradient(#8fdcff,#dff6ff 50%)',
 icon:animal('bunny'),
 build(el){
  mk('div','',el,`<svg class="bg" viewBox="0 0 1000 400" preserveAspectRatio="none" style="height:62%"><path d="M0 60 Q200 0 420 50 T820 30 T1000 50 V400 H0Z" fill="#b5e48c"/><path d="M0 120 Q300 60 600 110 T1000 90 V400 H0Z" fill="#76c850"/><path d="M470 400 C520 300 380 230 500 112 L530 112 C440 230 600 300 640 400Z" fill="#ecd9a8"/></svg>`);
  piece(el,'deco',TREE,[7,38,15],[10,31,19]);piece(el,'deco',TREE,[93,34,13],[90,27,17]);
  const kinds=['bunny','hedgehog','fox','bear'],pitch=[1.3,1.1,1,.8];
  const pos=[[[20,50],[28,44]],[[75,46],[72,56]],[[34,80],[30,73]],[[72,82],[70,87]]];
  el.anis=[];el.bushes=[];
  pos.forEach(([L,P],i)=>{const p=piece(el,'bush actor',`<div class="ani">${animal(kinds[i])}</div>${BUSH}`,[...L,25],[...P,38]);p.style.setProperty('--dl',(-i*1.3)+'s');const ani=p.querySelector('.ani');el.anis.push(ani);el.bushes.push(p);
   T(p,[.5,.5],(x,y,n,t)=>{wiggle(t.k,500);burst(x,y,{colors:['#3e9e36','#5cc24a','#8fdc6f'],shapes:['leaf'],n:16,r:20});SFX.rustle();
     later(()=>{const [ax,ay]=box(ani,.5,.45);burst(ax,ay,{n:14,r:18});ring(ax,ay,'#fff',16);SFX.boing(pitch[i]);later(()=>SFX.giggle(pitch[i]),260)},330)},
    (x,y,t)=>{hop(ani.firstChild,0,'-18%');SFX.giggle(pitch[i]);const [ax,ay]=box(ani,.5,.3);burst(ax,ay,{colors:HEARTS,shapes:['heart'],n:5,r:10,g:-.3})})});
 },
 g:[[26,24],[24,20]],
 simple:[el=>findStage(el,{k:2,rounds:['bunny','hedgehog','fox'],peek:true})],
 dev:[el=>findStage(el,{k:2,rounds:['bunny','fox','hedgehog']}),el=>findStage(el,{k:3,rounds:['bear','bunny','fox']})],
 finale(el){let anis=el.anis;if(el._fb){const kk=['bunny','hedgehog','fox','bear'];anis=el._fb.map((b,k)=>{const a=b.querySelector('.ani');if(!a.firstChild)a.innerHTML=animal(kk[k]);b.classList.add('on');return a})}
  anis.forEach((a,i)=>{hop(a.firstChild,300+i*140,'-25%');later(()=>{const [x,y]=box(a,.5,.2);burst(x,y,{colors:HEARTS,shapes:['heart'],n:7,r:14,g:-.4})},i*140)})}
};
})();
