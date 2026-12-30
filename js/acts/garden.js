'use strict';
(()=>{
const SUN=`<svg viewBox="0 0 100 100"><g class="rays">${Array.from({length:12},(_,i)=>`<rect x="46.5" y="-3" width="7" height="18" rx="3.5" fill="#ffb703" transform="rotate(${i*30} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="32" fill="#ffd23f"/><path d="M50 18 A32 32 0 0 1 50 82 A24 32 0 0 0 50 18Z" fill="#ffb703" opacity=".35"/>${face(47,54,22,'#7a3b00',false)}</svg>`;
const RAINBOW=`<svg viewBox="0 0 200 104">${['#ff4d6d','#ff9f1c','#ffd23f','#3ec46d','#3a86ff','#9b5de5'].map((c,i)=>{const r=94-i*9;return `<path pathLength="1" d="M${100-r} 102 A${r} ${r} 0 0 1 ${100+r} 102" stroke="${c}" stroke-width="9.5" fill="none" style="transition-delay:${(i*.12).toFixed(2)}s"/>`}).join('')}</svg>`;
const FLOWER=(c,c2)=>`<svg viewBox="0 0 100 170"><path d="M50 168 C46 140 56 110 50 62" stroke="#3f9d2f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50 132 C30 128 20 112 18 102 C34 102 46 114 50 132Z" fill="#4cb83a"/><path d="M50 118 C68 112 80 98 84 88 C66 88 54 100 50 118Z" fill="#4cb83a"/><g class="bud"><path d="M50 22 C64 36 66 56 50 66 C34 56 36 36 50 22Z" fill="#5cc24a"/><path d="M50 27 C56 38 56 54 50 62Z" fill="#94df73"/></g><g class="bloom">${[0,60,120,180,240,300].map(a=>`<ellipse cx="50" cy="31" rx="15" ry="22" fill="${c}" transform="rotate(${a} 50 55)"/>`).join('')}${[30,90,150,210,270,330].map(a=>`<ellipse cx="50" cy="38" rx="8" ry="12" fill="${c2}" transform="rotate(${a} 50 55)"/>`).join('')}<circle cx="50" cy="55" r="17" fill="#ffd54a"/>${face(50,57,14,'#6b3a00',false)}</g></svg>`;
const WCAN=`<svg viewBox="0 0 100 80"><path d="M62 42 L94 18 L99 24 L68 52Z" fill="#2f6fd6"/><ellipse cx="96.5" cy="21" rx="4" ry="6" fill="#1f56b0" transform="rotate(-36 96.5 21)"/><rect x="16" y="30" width="52" height="42" rx="11" fill="#4d96ff"/><path d="M24 31 Q42 4 60 31" stroke="#2f6fd6" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="22" y="36" width="40" height="8" rx="4" fill="#fff" opacity=".3"/>${face(42,56,13,'#173c80',false)}</svg>`;
const MOUND=`<svg viewBox="0 0 100 30"><ellipse cx="50" cy="20" rx="48" ry="10" fill="#8a5a33"/><ellipse cx="50" cy="16" rx="40" ry="7" fill="#a86f40"/><circle cx="30" cy="15" r="2" fill="#6e4426"/><circle cx="64" cy="18" r="2.4" fill="#6e4426"/></svg>`;

const catchBfly=el=>(d,x,y,i)=>{const fc=el.fcols[d._i%4];burst(x,y,{colors:['#fff','#ffd54a',...fc],shapes:['leaf','dot'],n:16,r:16,g:.3});SFX.bloom(i);d.classList.add('bfly','rest');
  const f=el.flowers[d._i%4],[fx0,fy0]=box(f._k,.5,.3),s=d._s;
  d.animate([{transform:d.style.transform},{transform:`translate(${(fx0-s/2).toFixed(1)}px,${(fy0-s*d._ar/2-2*U()).toFixed(1)}px) scale(.7)`}],{duration:1000,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{jelly(f._s);d.animate([{opacity:1},{opacity:1,offset:.6},{opacity:0}],{duration:1500,fill:'forwards'}).onfinish=()=>d.remove()}};
function sproutStage(el){const L=mk('div','layer',SEL),cols=[['#ffd23f','#fff3b0'],['#4dd8e6','#c9f6ff'],['#ff6fb5','#ffd0e6']],PL=[[27,83],[50,85],[73,83]],PP=[[50,61],[50,76],[50,91]];let can=null;
  const list=cols.map(([c,c2],i)=>{const p=piece(L,'flower sprout actor t',FLOWER(c,c2),[...PL[i],13],[...PP[i],16]);mk('div','mound',p,MOUND);p._k.style.transform='scale(.42)';p._c=[c,c2];p.style.setProperty('--dl',(-i*1.3)+'s');
    p.animate([{opacity:0},{opacity:1}],{duration:500,delay:300+i*200,fill:'backwards'});return p});
  function canOff(){if(can){const c0=can;can=null;c0.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).onfinish=()=>c0.remove()}}
  return holdStage({list,dur:1700,f:[.5,.5],
    onStart(p){canOff();const r=p.getBoundingClientRect(),w=18*U(),h=w*.8,sx=r.left+r.width*.5-2*U(),sy=r.top-1*U(),lx=sx-w*.97,ly=sy-h*.25;
      can=mk('div','can',fx,WCAN);can.style.width=w+'px';can.style.transform=`translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px) rotate(28deg)`;
      can.animate([{transform:`translate(${(lx-6*U()).toFixed(1)}px,${(ly-6*U()).toFixed(1)}px) rotate(0deg)`,opacity:0},{transform:`translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px) rotate(28deg)`,opacity:1}],{duration:300,easing:'ease-out'});can._sx=sx;can._sy=sy;p._dt=0},
    onProg(p,v,now){p._k.style.transform=`scale(${(.42+.58*v).toFixed(3)})`;
      if(can&&now-p._dt>90){p._dt=now;const kr=p._k.getBoundingClientRect(),ty=kr.top+kr.height*.15,dx=R(-1.5,1.5)*U();
        part(can._sx+dx,can._sy,1.5*U(),'dot','#7fd0ff',[{transform:'translate(0,0)',opacity:1},{transform:`translate(${dx.toFixed(1)}px,${Math.max(10,ty-can._sy).toFixed(1)}px)`,opacity:.8}],380,0,'ease-in');if(Math.random()<.3)SFX.drop()}},
    onStop(){canOff()},
    onDone(p,x,y,i){canOff();p._k.style.transform='';p.classList.add('on');later(()=>{const [hx,hy]=box(p._k,.5,.33);burst(hx,hy,{colors:[...p._c,'#ffd54a','#fff'],shapes:['leaf','dot'],n:24,r:22,g:.3});butterfly(hx,hy);jelly(p._s)},150);SFX.bloom(i+2)}})}
function bflyStage(el){const L=mk('div','layer',SEL),PL=[[42,24],[57,20],[72,24],[87,20]],PP=[[18,30],[39,26],[61,30],[82,26]];
  const homes=el.flowers.map((f,i)=>({p:f,color:el.fcols[i][0],f:[.5,.33],gw:'80%'}));
  const items=el.fcols.map(([c,c2],i)=>({p:piece(L,'bfly actor',BFLY(c,c2),[...PL[i],14],[...PP[i],17]),color:c,home:homes[i]}));
  items.forEach((it,i)=>it.p.animate([{opacity:0,transform:'translate(-50%,-20%) scale(.4)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],{duration:700,delay:i*150,fill:'backwards'}));
  items.sort(()=>Math.random()-.5);
  return dragStage({items,homes,choices:2,R:14,landY:3,delay:1000,
    onPick(){SFX.sparkle()},
    onRight(it,h,x,y,i){it.p.classList.add('rest');burst(x,y,{colors:[it.color,'#fff','#ffd54a'],shapes:['leaf','dot'],n:18,r:18,g:.3});SFX.bloom(i);jelly(h.p._s)},
    onWrong(it,h){wiggle(h.p._k,500)}})}

ACTS.garden={id:'garden',name:'Цветочки',cheer:'Ого!',tint:'#7fd0ff',bg:'linear-gradient(#64c4ff,#bfeaff 60%)',
 icon:`<svg viewBox="0 0 100 100">${[0,60,120,180,240,300].map(a=>`<ellipse cx="50" cy="24" rx="15" ry="22" fill="#ff5d8f" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="17" fill="#ffd54a"/></svg>`,
 build(el){
  el.rb=piece(el,'rainbow deco',RAINBOW,[50,41,100],[50,48,98]);
  [[12,70,26,26],[38,48,32,22],[70,90,20,30]].forEach(([top,dur,w,o])=>{const c=mk('div','cloud',el,CLOUD);c.style.cssText=`top:${top/5}%;width:${w}vmin;animation-duration:${dur}s;animation-delay:${-dur*o/100}s`});
  el.sun=piece(el,'sun deco actor',SUN,[11,17,20],[18,10,26]);
  mk('div','',el,`<svg class="bg" viewBox="0 0 1000 300" preserveAspectRatio="none" style="height:42%"><path d="M0 70 Q260 0 540 60 T1000 40 V300 H0Z" fill="#9edc72"/><path d="M0 130 Q320 60 640 120 T1000 100 V300 H0Z" fill="#62c043"/></svg>`);
  const cols=[['#ff5d8f','#ffc2d6'],['#9b5de5','#dcc4ff'],['#ff8c1a','#ffd29b'],['#e63946','#ffa3ab']];
  const pos=[[[15,71],[27,64]],[[38,77],[73,66]],[[62,69],[28,87]],[[85,76],[72,88]]];
  el.flowers=[];el.fcols=cols;
  pos.forEach(([L,P],i)=>{const [c,c2]=cols[i];const p=piece(el,'flower actor',FLOWER(c,c2),[...L,19],[...P,27]);p.style.setProperty('--dl',(-i*1.1)+'s');el.flowers.push(p);
   T(p,[.5,.33],(x,y,n,t)=>{t.k.animate([{transform:'scale(1,1)'},{transform:'scale(1.1,.85)',offset:.2},{transform:'scale(.92,1.12)',offset:.5},{transform:'scale(1,1)'}],{duration:700,easing:'ease-out'});later(()=>{burst(x,y,{colors:[c,c2,'#ffd54a','#fff'],shapes:['leaf','dot'],n:22,r:22,g:.3});butterfly(x,y)},260);SFX.bloom(n)},
    (x,y,t)=>{wiggle(t.k);burst(x,y,{colors:[c,c2],shapes:['leaf'],n:8,r:14});SFX.chime(n+3)})});
 },
 g:[[33,14],[60,24]],
 simple:[el=>catchStage({n:5,svg:i=>BFLY(...el.fcols[i%4]),size:[12,17],ar:50/60,speed:16,area:[.1,.12,.9,.5],onCatch:catchBfly(el)})],
 dev:[el=>sproutStage(el),el=>bflyStage(el)],
 finale(el){el.rb.classList.add('on');hop(el.sun._k,0,'-15%');for(let k=0;k<6;k++)later(()=>butterfly(R(.1,.9)*innerWidth,innerHeight*R(.7,.9)),k*260)}
};
})();
