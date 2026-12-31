'use strict';
(()=>{
/* ---------- colours: main, light, dark; m/f are the Russian colour words for a flower and a butterfly ---------- */
const COL=[
  {id:'tulip',c:'#f5333f',l:'#ff8d85',d:'#b8142c',say:'Красный тюльпан',m:'красный',b:'Красная бабочка'},
  {id:'sunfl',c:'#ffc800',l:'#ffe88a',d:'#ee9100',say:'Жёлтый подсолнух',m:'жёлтый',b:'Жёлтая бабочка'},
  {id:'corn',c:'#2468f2',l:'#9cc3ff',d:'#1743ad',say:'Синий василёк',m:'синий',b:'Синяя бабочка'},
  {id:'bell',c:'#a845ea',l:'#dfb5ff',d:'#6d23a6',say:'Фиолетовый колокольчик',m:'фиолетовый',b:'Фиолетовая бабочка'},
  {id:'daisy',c:'#ffffff',l:'#e3eaff',d:'#b4c1ee',say:'Белая ромашка'},
  {id:'peony',c:'#ff6fb5',l:'#ffd0e6',d:'#dc4490',say:'Розовый пион'},
  {id:'lily',c:'#ff8a1f',l:'#ffd09a',d:'#dd6200',say:'Оранжевая лилия'}];
const ringOf=(n,f,a0=0)=>Array.from({length:n},(_,i)=>f(a0+i*360/n)).join('');
const rot=(a,cx=50,cy=55)=>`transform="rotate(${a.toFixed(1)} ${cx} ${cy})"`;

/* ---------- flower heads, centre (50,55) ---------- */
const flowerFace=y=>`<ellipse cx="50" cy="${y+4}" rx="21" ry="17" fill="url(#faceLight)"/>${face(50,y,21,'#361731',false)}`;
const HEAD={
  tulip:()=>paint('tulip',3,9,94,92)+flowerFace(61),
  sunfl:()=>paint('sunfl',3,9,94,92)+flowerFace(55),
  corn:()=>paint('corn',3,9,94,92)+flowerFace(55),
  bell:()=>paint('bell',3,9,94,92)+flowerFace(59),
  daisy:C=>ringOf(11,a=>`<ellipse cx="50" cy="25" rx="9.5" ry="20" fill="${C.d}" ${rot(a)}/>`,16)+ringOf(11,a=>`<ellipse cx="50" cy="25" rx="9.5" ry="21" fill="${C.c}" ${rot(a)}/><path d="M50 32 V18" stroke="${C.l}" stroke-width="3" stroke-linecap="round" ${rot(a)}/>`)+`<circle cx="50" cy="55" r="20" fill="#ffc21a"/><circle cx="50" cy="54" r="17" fill="#ffd94f"/>${face(50,56,18,'#6b3a00',false)}`,
  peony:C=>ringOf(8,a=>`<circle cx="50" cy="29" r="16" fill="${C.d}" ${rot(a)}/>`,22)+ringOf(8,a=>`<circle cx="50" cy="31" r="15.5" fill="${C.c}" ${rot(a)}/>`)+ringOf(7,a=>`<circle cx="50" cy="40" r="11.5" fill="#ff9dce" ${rot(a)}/>`,12)+`<circle cx="50" cy="55" r="19" fill="${C.l}"/>${face(50,56,18,'#7a1745',false)}`,
  lily:C=>ringOf(3,a=>`<path d="M50 56 C30 40 34 16 50 3 C66 16 70 40 50 56Z" fill="${C.d}" ${rot(a)}/>`,60)+ringOf(3,a=>`<path d="M50 56 C28 42 32 16 50 1 C68 16 72 42 50 56Z" fill="${C.c}" ${rot(a)}/>`)+ringOf(6,a=>`<path d="M50 34 V14" stroke="${C.l}" stroke-width="4" stroke-linecap="round" ${rot(a)}/><circle cx="43" cy="28" r="1.7" fill="#a23c00" ${rot(a)}/><circle cx="57" cy="28" r="1.7" fill="#a23c00" ${rot(a)}/>`)+`<circle cx="50" cy="55" r="17.5" fill="#ffe27a"/>${face(50,56,17,'#7a3000',false)}`};
const STEM=`<g class="stem">${paint('stem',4,74,92,95)}</g>`;
const TUFT0=`<path d="M34 169 C33 160 29 155 25 152 C35 153 38 160 39 165 C40 157 43 151 47 147 C46 156 47 162 47 169Z M55 169 C56 162 60 156 66 153 C63 160 63 165 63 169Z" fill="#3fa531"/>`;
/* a sleeping bud: coloured petals wrapped in green, eyes shut */
const BUD=C=>`<g class="bud">${paint('bud'+COL.indexOf(C),12,3,76,94)}<g class="dew"><circle cx="31" cy="42" r="5" fill="#bffbff" opacity=".66"/><circle cx="29" cy="40" r="1.8" fill="white"/><circle cx="38" cy="47" r="2" fill="#fff" opacity=".83"/></g><ellipse cx="50" cy="51" rx="26" ry="17" fill="url(#faceLight)"/>
  <path d="M36 48 q4.5 5 9 0 M55 48 q4.5 5 9 0 M46.5 57 q3.5 3 7 0" stroke="#361838" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="33" cy="54" r="3" fill="#ff7aa8"/><circle cx="67" cy="54" r="3" fill="#ff7aa8"/></g>`;
/* a thirsty seedling: round face, two big leaves, a heap of soil */
const SEED=`<g class="seed"><path d="M50 164 V132" stroke="#3a9a2c" stroke-width="8" stroke-linecap="round"/><path d="M50 128 C40 98 16 92 2 98 C6 118 26 134 50 128Z" fill="#5cc948"/><path d="M42 122 C32 112 22 105 11 102" stroke="#a9ee8b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 128 C60 98 84 92 98 98 C94 118 74 134 50 128Z" fill="#4cb83a"/><path d="M58 122 C68 112 78 105 89 102" stroke="#93e274" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="118" r="21" fill="#8be06a"/><path d="M29 118 A21 21 0 0 0 71 118 A21 15 0 0 1 29 118Z" fill="#4cb83a" opacity=".45"/><path d="M50 98 C46 90 50 84 57 83 C58 90 56 95 50 98Z" fill="#4cb83a"/>${face(50,118,22,'#1f5417',false)}</g>`;
const SOIL=`<g class="soil"><ellipse cx="50" cy="164" rx="42" ry="8" fill="#7d4f2b"/><path d="M12 163 C20 150 36 154 50 151 C64 154 80 150 88 163 Q50 171 12 163Z" fill="#a06a3c"/><circle cx="30" cy="160" r="2.2" fill="#6e4426"/><circle cx="66" cy="162" r="2.6" fill="#6e4426"/><circle cx="74" cy="157" r="1.8" fill="#c08a56"/></g>`;
const FLOWER=(C,seed)=>`<svg viewBox="0 0 100 170">${STEM}${seed?SOIL+SEED:TUFT0+BUD(C)}<g class="bloom">${HEAD[C.id](C)}</g></svg>`;

/* ---------- who lives here ---------- */
const BW=C=>`<g class="gw"><path d="M47 44 C24 42 8 54 14 70 C20 86 42 78 48 50Z" fill="${C.l}" stroke="${C.d}" stroke-width="2.5"/><circle cx="26" cy="65" r="6" fill="${C.c}"/><path d="M48 42 C44 12 18 -4 6 8 C-5 22 6 48 47 46Z" fill="${C.c}" stroke="${C.d}" stroke-width="2.5"/><path d="M41 37 C34 24 24 16 15 16 C10 26 20 38 41 37Z" fill="${C.l}"/><circle cx="19" cy="22" r="3.6" fill="#fff"/><circle cx="28" cy="29" r="2.6" fill="#fff"/><circle cx="10" cy="32" r="2.6" fill="#fff"/></g>`;
const BF=C=>`<svg viewBox="0 0 100 84">${BW(C)}<g transform="matrix(-1 0 0 1 100 0)">${BW(C)}</g><path d="M47 22 C44 10 38 5 32 4 M53 22 C56 10 62 5 68 4" stroke="#4a2c5a" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="32" cy="4" r="3.2" fill="#4a2c5a"/><circle cx="68" cy="4" r="3.2" fill="#4a2c5a"/><rect x="45" y="28" width="10" height="42" rx="5" fill="#4a2c5a"/><path d="M45.5 46 h9 M45.5 54 h9 M46 62 h8" stroke="#8a62a0" stroke-width="2.6"/><circle cx="50" cy="28" r="11" fill="#ffe0b5"/>${face(50,28,13,'#3b2547',false)}</svg>`;
const SUN=toySun(true);
const RAINBOW=`<svg viewBox="0 0 200 104">${['#ff4d6d','#ff9f1c','#ffd23f','#3ec46d','#3a86ff','#9b5de5'].map((c,i)=>{const r=94-i*9;return `<path pathLength="1" d="M${100-r} 102 A${r} ${r} 0 0 1 ${100+r} 102" stroke="${c}" stroke-width="9.5" fill="none" style="transition-delay:${(i*.12).toFixed(2)}s"/>`}).join('')}</svg>`;
const PUFF=(a,b)=>`<g fill="${a}"><circle cx="30" cy="42" r="18"/><circle cx="56" cy="28" r="25"/><circle cx="86" cy="36" r="20"/><circle cx="102" cy="48" r="12"/><rect x="13" y="38" width="101" height="23" rx="11.5"/></g><path d="M16 53 Q60 62 111 53 Q112 61 102 61 H25 Q15 61 16 53Z" fill="${b}"/><ellipse cx="48" cy="14" rx="10" ry="5" fill="#fff" opacity=".5" transform="rotate(-24 48 14)"/>`;
/* grey: 1 a gloomy cloud that turns white while it is being rubbed */
const RCLOUD=`<svg viewBox="0 0 124 66">${paint('cloud',0,0,124,66)}<g class="grey">${PUFF('#8a97b8','#6c7899')}</g><g class="gsad"><g class="eye" data-m="2"><circle cx="50" cy="36" r="4" fill="#26305a"/><circle cx="51.5" cy="34.5" r="1.4" fill="#fff"/></g><g class="eye" data-m="2"><circle cx="74" cy="36" r="4" fill="#26305a"/><circle cx="75.5" cy="34.5" r="1.4" fill="#fff"/></g><path d="M42 31 L52 26 M82 31 L72 26" stroke="#26305a" stroke-width="3" stroke-linecap="round"/><path d="M56 50 Q62 43 68 50" stroke="#26305a" stroke-width="3" fill="none" stroke-linecap="round"/></g><g class="ghap"><path d="M45 37 q5 -7 10 0 M69 37 q5 -7 10 0 M53 43 Q62 55 71 43" stroke="#26305a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="42" cy="45" r="4.5" fill="#ff7aa8" opacity=".6"/><circle cx="82" cy="45" r="4.5" fill="#ff7aa8" opacity=".6"/></g></svg>`;
const WCAN=`<svg viewBox="0 0 110 84">${paint('watering',1,0,108,84)}</svg>`;
const SNAIL=`<svg viewBox="0 0 100 74"><g class="gsn">${paint('snail',3,-4,92,78)}</g></svg>`;
const STONE=`<path d="M4 88 C2 72 18 60 40 62 C62 56 96 64 97 82 Q98 92 86 92 H14 Q5 92 4 88Z" fill="#aab4c8"/><path d="M12 78 C18 68 32 66 44 67" stroke="#dfe5f0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 86 Q50 80 97 84 Q97 92 86 92 H14 Q6 92 6 86Z" fill="#8894ad" opacity=".7"/>`;
const BUGIN=`<g class="gbug">${paint('ladybug',6,3,88,68)}</g>`;
const LADYBUG=`<svg viewBox="0 0 100 94">${STONE}${BUGIN}</svg>`;
const BEE=`<svg viewBox="0 0 100 90"><g class="umb"><path d="M50 40 V4" stroke="#7a4a20" stroke-width="4" stroke-linecap="round"/><path d="M4 14 C10 -22 90 -22 96 14 C88 6 76 6 70 14 C62 6 40 6 32 14 C24 6 12 6 4 14Z" fill="#ff6fb5"/><path d="M32 14 C34 -4 42 -12 50 -13 C58 -12 66 -4 70 14 C62 6 40 6 32 14Z" fill="#fff"/></g>${paint('bee',10,10,84,78)}<g class="bw"><path d="M50 46 Q25 15 14 29 Q7 43 50 46Z" fill="#ffffec" stroke="#ffe2ad" opacity=".72"/></g></svg>`;
const inner=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'');
const HOUSE=`<svg viewBox="0 0 130 124"><g class="smk"><circle cx="97" cy="2" r="6" fill="#fff"/></g><g class="smk s2"><circle cx="97" cy="2" r="6" fill="#fff"/></g>${paint('cottage',0,0,130,124)}
<clipPath id="gdnwin"><rect x="26" y="73" width="25" height="25" rx="8"/></clipPath><rect x="26" y="73" width="25" height="25" rx="8" fill="#6a4a8f"/><g clip-path="url(#gdnwin)"><g class="hb"><g transform="translate(21,68) scale(.35)">${inner(animal('bunny'))}</g></g></g></svg>`;
const TREE=`<svg viewBox="0 0 110 134">${paint('orchard',-7,1,124,132)}</svg>`;
const APPLE1=toySVG('apple');
const TUFT=`<svg viewBox="0 0 60 36"><path d="M8 36 C8 22 4 14 0 9 C12 12 16 24 17 30 C18 16 24 6 32 0 C28 12 28 22 29 30 C32 20 40 13 50 10 C42 18 41 28 42 36Z" fill="#46b037"/></svg>`;
const PEB=`<svg viewBox="0 0 60 26"><ellipse cx="22" cy="16" rx="18" ry="10" fill="#b8c0d2"/><ellipse cx="18" cy="12" rx="8" ry="3.5" fill="#e4e9f3"/><ellipse cx="46" cy="19" rx="11" ry="6.5" fill="#99a4bb"/></svg>`;
const MINI=C=>`<svg viewBox="0 0 40 56"><path d="M20 56 V24" stroke="#2f8f24" stroke-width="4" stroke-linecap="round"/><path d="M20 46 C10 46 6 38 5 33 C14 33 19 38 20 46Z" fill="#46b037"/>${ringOf(6,a=>`<ellipse cx="20" cy="9" rx="5.5" ry="8" fill="${C.c}" transform="rotate(${a} 20 19)"/>`)}<circle cx="20" cy="19" r="6" fill="${C.id==='sunfl'?'#c9823f':'#ffd94f'}"/></svg>`;

/* ---------- little helpers ---------- */
/* 0 on a squarish tablet, 1 on a long phone: sizes are in vmin, so a tablet needs smaller ones to fit */
let K=1;const Z=(a,b)=>+(a+(b-a)*K).toFixed(1);
const petals=(x,y,C,n=22,r=24)=>burst(x,y,{colors:[C.c,C.l,'#ffd54a','#fff'],shapes:['leaf','leaf','dot'],n,r,g:.4,size:3});
const drops=(x,y,n=10,r=16)=>burst(x,y,{colors:['#7fd0ff','#c9ecff','#4fb4ff'],shapes:['dot'],n,r,g:.9,size:2});
function flutter(x,y,C,s=15*U()){const dir=pick([-1,1]),drift=R(60,240),amp=R(20,55),d=mk('i','pt bfly',fx,BF(C)),h=s*.84;
  d.style.cssText=`left:${x-s/2}px;top:${y-h/2}px;width:${s}px;height:${h}px`;
  const kf=[];for(let k=0;k<=10;k++){const p=k/10;kf.push({transform:`translate(${(dir*p*drift+Math.sin(p*9)*amp).toFixed(1)}px,${(-p*(y+s)).toFixed(1)}px) rotate(${(Math.sin(p*9)*14).toFixed(1)}deg) scale(${k?1:.3})`})}
  d.animate(kf,{duration:R(3600,4800),easing:'linear'}).onfinish=()=>d.remove()}
const VOICE={bell(){[0,.16,.32].forEach((t,k)=>{tone(1568-k*180,{t,d:.7,v:.1});tone((1568-k*180)*2.76,{t,d:.3,v:.03})})},
  tulip(){SFX.chime(3)},sunfl(){SFX.chime(1);SFX.chime(4,.1)},corn(){SFX.sparkle()},daisy(){SFX.giggle(1.1)},peony(){SFX.chime(5)},lily(){SFX.chime(6)}};
function greet(p,C,x,y){pick([wiggle,jelly,spinHead])(p._k,650);petals(x,y,C,9,15);VOICE[C.id]();say(C.say,{soft:true})}
function spinHead(k){const b=k.querySelector('.bloom');if(b)b.animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:900,easing:'ease-in-out'})}
/* fly the sun to another place; the place itself stays in data-l / data-p, so rotation works */
function moveSun(el,L,P,ms=1000){const s=el.sun,a=s.getBoundingClientRect();spot(s,L,P);const b=s.getBoundingClientRect(),dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2;
  if(Math.hypot(dx,dy)>2)s.animate([{transform:`translate(-50%,-50%) translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${(a.width/b.width).toFixed(3)})`},{transform:'translate(-50%,-50%)'}],{duration:ms,easing:'cubic-bezier(.4,0,.2,1)'})}
const SUNHOME=()=>[[11,Z(23,25),Z(20,25)],[Z(18,20),Z(20,14),Z(22,29)]];
function toy(p,f){p.classList.add('toy');p._toy=f;return p}

/* ---------- the sprouts, shared by both modes ---------- */
function sprouts(el,L){const PL=[25,47,68.5],PP=[57,73.5,90];
  return [4,5,6].map((ci,i)=>{const C=COL[ci],p=piece(L,'flower sprout actor t',FLOWER(C,true),[PL[i],Z(82,81),Z(17,20)],[50,PP[i],Z(16,21)]);p._c=C;p.style.setProperty('--dl',(-i*1.3)+'s');
    p._t={p,k:p._k,f:[.5,.33],done:true,again:(x,y)=>{if(p.classList.contains('on'))greet(p,C,x,y);else{wiggle(p._k,500);SFX.drop()}}};
    p._k.animate([{transform:'translateY(30%) scale(.2)',opacity:0},{transform:'translateY(0) scale(1.1)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],{duration:700,delay:250+i*220,easing:'ease-out',fill:'backwards'});el.flowers.push(p);return p})}
function grow(p,i){p.style.setProperty('--v',1);p.classList.add('on');SFX.bloom(i+2);say(p._c.say,{soft:true});later(()=>{const [x,y]=box(p._k,.5,.33);petals(x,y,p._c);flutter(x,y,pick(COL),12*U());jelly(p._s)},260)}

/* dev 1: hold a finger on a sprout, the can waters it */
function waterStage(el){const L=mk('div','layer',SEL),list=sprouts(el,L),F=[.5,.62];let can=null;
  function canOff(){if(can){const c0=can;can=null;c0.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).onfinish=()=>c0.remove()}}
  const st=holdStage({list,dur:1700,f:F,
    onStart(p){canOff();const [cx,cy]=box(p._k,...F),w=Z(22,26)*U(),h=w*84/110,sx=cx-1*U(),sy=cy-Z(15,19)*U(),lx=sx-w*.93,ly=sy-h*.24;
      can=mk('div','can',fx,WCAN);can.style.width=w+'px';can.style.transform=`translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px) rotate(26deg)`;
      can.animate([{transform:`translate(${(lx-6*U()).toFixed(1)}px,${(ly-6*U()).toFixed(1)}px) rotate(0deg)`,opacity:0},{transform:`translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px) rotate(26deg)`,opacity:1}],{duration:300,easing:'ease-out'});can._sx=sx;can._sy=sy+2*U();can._ty=cy-4*U();p._dt=0;p.classList.add('drink')},
    onProg(p,v,now){p.style.setProperty('--v',v.toFixed(3));
      if(can&&now-p._dt>70){p._dt=now;const dx=R(-3.5,3.5)*U();
        part(can._sx+dx*.5,can._sy,R(1.6,2.4)*U(),'dot','#6cc8ff',[{transform:'translate(0,0)',opacity:1},{transform:`translate(${dx.toFixed(1)}px,${(can._ty-can._sy).toFixed(1)}px)`,opacity:.85}],340,0,'ease-in');
        if(Math.random()<.25)SFX.drop();if(Math.random()<.12)ring(can._sx+dx,can._ty,'#c9ecff',6,350)}},
    onStop(p){canOff();p.classList.remove('drink')},
    onDone(p,x,y,i){canOff();p.classList.remove('drink');grow(p,i)}});
  st.relayout=()=>st.end();return st}

/* dev 2: grey clouds hide the sun, rub them away */
function cloudStage(el){const gloom=mk('div','gloom',SEL),L=mk('div','layer storm-l',SEL);
  const PL=[[38,32],[62,32],[50,45]],PP=[[27,20],[73,22],[50,32]];
  const list=PL.map((a,i)=>{const p=piece(L,'rcl actor',RCLOUD,[...a,Z(34,44)],[...PP[i],Z(46,54)]);p.style.setProperty('--dl',(-i*1.1)+'s');
    p.animate([{translate:(i===1?90:-90)+'vw 0'},{translate:'0 0'}],{duration:900+i*200,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'});return p});
  let left=list.length,rt=0;
  const st=rubStage({list,need:46,R:15,f:[.5,.55],
    onRub(p,v,x,y){p.style.setProperty('--v',v.toFixed(3));p.classList.toggle('tick',v>.35);const n=performance.now();if(n-rt<110)return;rt=n;drops(x,y,3,10);tone(420+520*v,{f2:560+620*v,d:.1,v:.06,type:'triangle'});if(Math.random()<.4)hiss({d:.12,v:.08,f:2400,q:.6})},
    onDone(p,x,y,i){left--;p.classList.add('gone');gloom.style.opacity=left/3;SFX.puff();SFX.giggle(1.2);drops(x,y,18,24);
      for(let k=0;k<5;k++)part(x+R(-10,10)*U(),y+R(-4,4)*U(),R(6,11)*U(),'dot','rgba(255,255,255,.9)',[{transform:'scale(.5)',opacity:.95},{transform:`translate(${(R(-20,20)*U()).toFixed(0)}px,${(R(-16,-4)*U()).toFixed(0)}px) scale(1.3)`,opacity:0}],R(700,1100));
      if(!left){el.classList.remove('storm');say('Солнышко!');later(shine,350)}}});
  function shine(){const [x,y]=box(el.sun._k);el.sun.classList.add('on');burst(x,y,{colors:GOLD,shapes:['star','dot'],n:34,r:44,g:.1,size:3.4,d:1400});ring(x,y,'#ffe27a',44,900);ring(x,y,'#fff',60,1100,150);spinK(el.sun._k);SFX.sparkle();SFX.chime(7,.2);el.flowers.forEach((f,i)=>hopS(f._s,300+i*90,'-12%'))}
  st.lock=true;
  st.begin=()=>{el.classList.add('storm');el.sun.classList.remove('on');requestAnimationFrame(()=>{gloom.style.opacity=1});moveSun(el,[50,Z(38,36),Z(32,38)],[50,25,Z(44,52)]);hiss({d:1.1,v:.12,f:160,f2:90,q:.8,a:.2});
    later(()=>{st.lock=false},1000);
    every(()=>{if(ST!==st)return;list.forEach(p=>{if(p._rd||Math.random()<.2)return;const r=p._k.getBoundingClientRect(),x=r.left+r.width*R(.14,.86),y=r.top+r.height*.95,h=innerHeight*R(.72,.96)-y,s=R(1,1.5)*U();
      if(h>0)part(x,y,s,'gdrop','#8fd2ff',[{transform:'translate(0,0)',opacity:.95},{transform:`translate(${(-h*.06).toFixed(0)}px,${h.toFixed(0)}px)`,opacity:.8}],620,0,'ease-in',s*3)})},80);
    every(()=>{if(ST===st&&left){hiss({d:.6,v:.02*left,f:5200,q:.4,a:.2});if(Math.random()<.5)SFX.drop()}},480)};
  st.end=()=>{el.classList.remove('storm');gloom.style.opacity=0;moveSun(el,...SUNHOME(),1200)};
  return st}

/* dev 3: every butterfly goes to the flower of its colour */
function matchStage(el){const L=mk('div','layer',SEL),PL=[[34,27],[49.5,31],[65,27],[80.5,31]],PP=[[33,26],[74,26],[31,39.5],[71,39.5]];
  const four=el.flowers.slice(0,4),homes=four.map((f,i)=>({p:f,color:COL[i].c,f:[.5,.33],gw:'112%',C:COL[i]}));
  el.classList.add('noclouds');const at=[0,1,2,3].sort(()=>Math.random()-.5);
  const items=homes.map((h,i)=>({p:piece(L,'bfly actor',BF(h.C),[...PL[at[i]],Z(19,24)],[...PP[at[i]],Z(22,28)]),color:h.color,home:h,C:h.C}));
  items.forEach((it,i)=>{it.p.style.setProperty('--dl',(-i*.8)+'s');it.p.animate([{opacity:0,translate:pick([-40,40])+'vw -30vh'},{opacity:1,translate:'0 0'}],{duration:900,delay:i*140,easing:'ease-out',fill:'backwards'})});
  items.sort(()=>Math.random()-.5);
  return dragStage({items,homes,choices:2,R:17,landY:7,delay:1100,
    onPick(it){SFX.sparkle();say(it.C.b,{soft:true})},
    onRight(it,h,x,y,i){it.p.classList.add('rest');petals(x,y,h.C,20,20);SFX.bloom(i);later(()=>VOICE[h.C.id](),350);jelly(h.p._s);say(h.C.say)},
    onWrong(it,h){wiggle(h.p._k,500);SFX.giggle(.8);say('Ищи '+it.C.m+' цветок!',{soft:true})}})}

/* simple 1: butterflies are caught and rest on their flower */
/* a floating thing keeps its size in _s, which idleLife takes for an element: keep it out of the idle games */
const calm=()=>SEL.querySelectorAll('.cat.actor').forEach(d=>d.classList.remove('actor'));
function catchBf(el){return catchStage({n:5,svg:i=>{later(calm,0);return BF(COL[i%4])},size:[Z(20,24),Z(24,30)],ar:.84,speed:17,get area(){return portrait?[.1,.17,.9,.5]:[.2,.26,.97,.6]},
  onCatch(d,x,y,i){const C=COL[d._i%4],f=el.flowers[d._i%4],[fx0,fy0]=box(f._k,.5,.33),s=d._s,tx=fx0-s/2,ty=fy0-s*d._ar/2-7*U();petals(x,y,C,16,18);SFX.bloom(i);d.classList.add('bfly','rest');say(C.b,{soft:true});
    d.animate([{transform:d.style.transform},{transform:`translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(.72)`}],{duration:900,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{jelly(f._s);VOICE[C.id]();
      d.animate([{transform:`translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(.72)`},{transform:`translate(${(tx+R(-90,90)).toFixed(1)}px,${(-s*1.4).toFixed(1)}px) scale(.9)`}],{duration:2200,delay:1300,easing:'ease-in',fill:'forwards'}).onfinish=()=>{d.style.visibility='hidden'}}}})}

/* simple 2: tap a cloud, it flies to a sprout and rains on it */
function rainStage(el){const L=mk('div','layer',SEL),sp=sprouts(el,L),list=[],PL=[[27,31],[48,29],[69,31]],PP=[[29,21],[72,24],[34,36]];el.classList.add('noclouds');
  PL.forEach((a,i)=>{const p=piece(L,'rcl rainy actor',RCLOUD,[...a,Z(27,38)],[...PP[i],Z(38,44)]);p.style.setProperty('--dl',(-i*1.1)+'s');p.animate([{translate:'0 -60vh'},{translate:'0 0'}],{duration:900,delay:i*160,easing:'cubic-bezier(.3,1.3,.5,1)',fill:'backwards'});
    T(p,[.5,.55],(x,y,n)=>{const s=sp[i],[sx,sy]=box(s._k,.5,.4),dx=sx-x,dy=Math.min(sy-Z(17,20)*U(),innerHeight*.9)-y,to=`${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      SFX.whoosh();say('Дождик',{soft:true});p.classList.add('tick');
      p.animate([{translate:'0 0',easing:'ease-in-out'},{translate:to,offset:.2},{translate:to,offset:.62,easing:'ease-in-out'},{translate:'0 0'}],{duration:2100});
      for(let k=0;k<9;k++)later(()=>{const [cx,cy]=box(p._k,.5,.9),[,gy]=box(s._k,.5,.72);for(let q=0;q<3;q++){const w=R(1.1,1.7)*U();part(cx+R(-11,11)*U(),cy,w,'gdrop','#5cbcff',[{transform:'translate(0,0)',opacity:1},{transform:`translate(0,${Math.max(20,gy-cy).toFixed(0)}px)`,opacity:.85}],300,0,'ease-in',w*3)}SFX.drop();s.style.setProperty('--v',k/9)},400+k*65);
      later(()=>{grow(s,n);p.style.setProperty('--v',1)},1000)},
     (x,y)=>{wiggle(p._k,500);drops(x,y+8*U(),7,14);SFX.giggle(1.1)},list)});
  const st=tapStage(list);st.end=()=>el.classList.remove('noclouds');return st}

ACTS.garden={id:'garden',name:'Цветочки',cheer:'Ого!',tint:'#7fd0ff',bg:'linear-gradient(#4fb8ff,#bfeaff 58%)',
 icon:`<svg viewBox="0 0 100 100">${[0,60,120,180,240,300].map(a=>`<ellipse cx="50" cy="24" rx="15" ry="22" fill="#ff5d8f" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="17" fill="#ffd54a"/></svg>`,
 /* a spring tune in G: question, answer */
 music:{bpm:88,wave:'triangle',
  lead:[67,0,71,74,72,0,71,69,71,0,67,0,69,0,0,0, 67,0,71,74,76,0,74,71,72,71,69,66,67,0,0,0],
  bass:[55,0,62,0,48,0,55,0,55,0,62,0,50,0,57,0, 55,0,62,0,48,0,55,0,50,0,57,0,55,0,50,0]},
 tell:{dev:['Разбуди цветочки!','Полей росточки!','Разгони тучки!','Найди бабочке цветок!'],simple:['Разбуди цветочки!','Поймай бабочек!','Нажми на тучку!']},
 build(el){
  K=Math.max(0,Math.min(1,(Math.max(innerWidth,innerHeight)/Math.min(innerWidth,innerHeight)-1.33)/.7));
  el.rb=piece(el,'rainbow deco',RAINBOW,[50,Z(40,39),Z(100,112)],[50,Z(36,37),98]);
  [[[31,29,26],[68,20,30]],[[74,24,22],[26,32,24]]].forEach(([L,P],i)=>{const c=piece(el,'gcl deco',`<svg viewBox="0 0 124 66">${paint('cloud',0,0,124,66)}</svg>`,L,P);c.style.setProperty('--dl',(-i*9)+'s')});
  el.sun=piece(el,'sun actor on',SUN,...SUNHOME());
  const tree=piece(el,'tree actor',TREE,[4.5,Z(46,46),Z(22,30)],[11,Z(43,45),Z(27,34)]),house=piece(el,'house actor',HOUSE,[Z(92,92.5),Z(44,43),Z(24,32)],[82,Z(43,44.5),Z(28,38)]);
  [[[27,66],[37,55]],[[50,60],[62,79]],[[68,60],[95,95]],[[6,74],[6,82]],[[74,63],[37,69]]].forEach(([L,P],i)=>piece(el,'tuft deco',i%3===2?PEB:TUFT,[...L,8],[...P,9]));
  const snail=piece(el,'snail actor',SNAIL,[Z(6,6.5),91,Z(14,17)],[12,Z(74,73),Z(16,19)]),bug=piece(el,'bug actor',LADYBUG,[94,90,Z(14,17)],[90,Z(73,72.5),Z(15,18)]),bee=piece(el,'bee actor',BEE,[25,Z(47,49),Z(11,13)],[50,Z(45,46),Z(12,15)]);

  /* toys that always answer */
  toy(el.sun,()=>{const [x,y]=box(el.sun._k);spinK(el.sun._k);burst(x,y,{colors:GOLD,shapes:['star','dot'],n:14,r:26,g:.1});SFX.giggle(.9);say('Солнышко',{soft:true})});
  toy(tree,()=>{const r=tree._k.getBoundingClientRect(),s=6.5*U();wiggle(tree._k,700);SFX.rustle();say('Яблонька',{soft:true});burst(r.left+r.width/2,r.top+r.height*.4,{colors:['#63cb4e','#3fae3a'],shapes:['leaf'],n:10,r:18});
    [.3,.72].forEach((f,i)=>{const d=mk('i','pt',fx,APPLE1),h=r.height*R(.45,.56);d.style.cssText=`left:${r.left+r.width*f-s/2}px;top:${r.top+r.height*.45-s/2}px;width:${s}px;height:${s}px`;later(()=>tone(240,{f2:120,d:.12,v:.12,type:'triangle'}),430+i*120);
      d.animate([{transform:'translateY(0)',easing:'ease-in'},{transform:`translateY(${h}px)`,offset:.35,easing:'ease-out'},{transform:`translate(${s*.6}px,${h*.68}px) rotate(120deg)`,offset:.55,easing:'ease-in'},{transform:`translate(${s*1.2}px,${h}px) rotate(260deg)`,offset:.75,opacity:1},{transform:`translate(${s*1.4}px,${h}px) rotate(290deg)`,opacity:0}],{duration:1200,delay:i*120,fill:'backwards'}).onfinish=()=>d.remove()})});
  let pk=0;el.peek=(ms=2600)=>{house.classList.add('peek');clearTimeout(pk);pk=later(()=>house.classList.remove('peek'),ms)};
  toy(house,()=>{const was=house.classList.contains('peek');el.peek();SFX.boing(1.2);say(was?'Привет!':'Зайка',{soft:true})});
  toy(snail,()=>{if(snail._z)return;snail._z=1;snail.classList.add('hid');SFX.boop();say('Улитка',{soft:true});later(()=>{snail.classList.remove('hid');SFX.boing(1.5);jelly(snail._s);snail._z=0},1300)});
  toy(bug,()=>{if(bug._z)return;bug._z=1;const g=bug._k.querySelector('.gbug');bug.classList.add('fly');say('Божья коровка',{soft:true});hiss({d:1.5,v:.05,f:240,f2:420,q:3,a:.2});
    g.animate([{transform:'translate(0,0)'},{transform:'translate(-30px,-70px) rotate(-14deg)',offset:.25},{transform:'translate(-80px,-120px) rotate(10deg)',offset:.5},{transform:'translate(-20px,-110px) rotate(16deg)',offset:.72},{transform:'translate(0,0)'}],{duration:1900,easing:'ease-in-out'}).onfinish=()=>{bug._z=0;bug.classList.remove('fly');jelly(bug._s)}});
  toy(bee,()=>{if(bee._z)return;bee._z=1;say('Пчёлка',{soft:true});voice(210,{f2:330,d:.9,v:.05,lp:900,vib:18,vibf:26});
    bee._k.animate([{transform:'translate(0,0)'},{transform:'translate(90%,-60%) rotate(20deg)',offset:.25},{transform:'translate(0,-120%) rotate(0)',offset:.5},{transform:'translate(-90%,-60%) rotate(-20deg)',offset:.75},{transform:'translate(0,0)'}],{duration:1300,easing:'linear'}).onfinish=()=>{bee._z=0}});

  const pos=[[[14.5,63],[22,62]],[[36,65],[78,63]],[[57.5,63.5],[23,86]],[[78.5,65.5],[78,86.5]]];
  el.flowers=[];
  pos.forEach(([L,P],i)=>{const C=COL[i],p=piece(el,'flower actor',FLOWER(C),[...L,Z(21,24)],[...P,Z(22,29)]);p.style.setProperty('--dl',(-i*1.1)+'s');el.flowers.push(p);
   T(p,[.5,.36],(x,y,n,t)=>{t.k.animate([{transform:'scale(1,1)'},{transform:'scale(1.12,.82)',offset:.2},{transform:'scale(.9,1.14)',offset:.5},{transform:'scale(1,1)'}],{duration:700,easing:'ease-out'});later(()=>{petals(x,y,C);ring(x,y,C.l,24,700);flutter(x,y,C,13*U())},260);SFX.bloom(n);if(C.id==='bell')later(VOICE.bell,350);say(C.say,{soft:true})},
    (x,y)=>greet(p,C,x,y))});
 },
 g:[[24,13],[69,13.5]],
 simple:[el=>catchBf(el),el=>rainStage(el)],
 dev:[el=>waterStage(el),el=>cloudStage(el),el=>matchStage(el)],
 finale(el){el.rb.classList.add('on');el.classList.add('dance');el.peek(9000);spinK(el.sun._k);
  el.flowers.forEach((f,i)=>later(()=>{const [x,y]=box(f._k,.5,.33);petals(x,y,f._c||COL[i],12,20)},500+i*170));
  for(let k=0;k<9;k++)later(()=>flutter(R(.08,.92)*innerWidth,innerHeight*R(.62,.95),COL[k%4],R(13,19)*U()),k*260)},
 /* grass grows a small flower under the finger, the sky answers with a puff of petals */
 ambient(x,y){if(y<innerHeight*(portrait?.53:.58)){sparkleAt(x,y);return}
  const ms=SEL.querySelectorAll('.gmini');if(ms.length>9)ms[0].remove();
  const C=pick(COL),d=mk('div','gmini',SEL,MINI(C));d.style.left=x/innerWidth*100+'%';d.style.top=y/innerHeight*100+'%';SFX.chime(Math.floor(R(2,9)));burst(x,y-5*U(),{colors:[C.c,C.l,'#fff'],shapes:['leaf','dot'],n:6,r:9});
  d.animate([{transform:'translate(-50%,-92%) scale(0)'},{transform:'translate(-50%,-92%) scale(1.2)',offset:.6},{transform:'translate(-50%,-92%) scale(1)'}],{duration:480,easing:'ease-out'})}
};
})();
