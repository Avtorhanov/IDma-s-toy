'use strict';
const $=s=>document.querySelector(s);
const R=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const U=()=>Math.min(innerWidth,innerHeight)/100;
const stage=$('#stage'),fx=$('#fx');
const PAL=['#ff4d6d','#ff9f1c','#ffd23f','#3ec46d','#3a86ff','#9b5de5','#ff6fb5','#4dd8e6'];
const GOLD=['#ffd34d','#fff3b0','#ffffff','#ffb703'];
const HEARTS=['#ff5d8f','#ff8fab','#ff4d6d','#ffc2d6'];
let portrait=innerHeight>innerWidth,cur=0,sel=0,SC=null,SEL=null,targets=[],done=0,busy=false,party=false,started=false,lastAct=0,timers=[],muted=false;
/* every act file adds itself here: ACTS.sea={...}; the order lives in engine.js */
const ACTS={};
const store={get(k,d=null){try{const v=localStorage.getItem('stend-'+k);return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem('stend-'+k,v)}catch(e){}}};

/* ---------- helpers ---------- */
function mk(tag,cls,parent,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(parent)parent.appendChild(e);return e}
function place(e){const v=(portrait?e.dataset.p:e.dataset.l).split(',').map(Number);e.style.setProperty('--x',v[0]+'%');e.style.setProperty('--y',v[1]+'%');if(v[2])e.style.setProperty('--w',v[2]+'vmin')}
function spot(e,L,P){e.dataset.l=L.join(',');e.dataset.p=(P||L).join(',');place(e);return e}
function piece(parent,cls,html,L,P){const p=mk('div','p '+(cls||''),parent);const i=mk('div','in',p);p._s=mk('div','sq',i);p._k=mk('div','k',p._s,html);if(typeof L==='string')p.style.cssText=L;else spot(p,L,P);lively(p);return p}
function lively(e){e.style.setProperty('--bd',(-R(0,6)).toFixed(2)+'s');e.style.setProperty('--bk',R(4,7).toFixed(2)+'s')}
function later(f,ms){const id=setTimeout(f,ms);timers.push(id);return id}
function every(f,ms){const id=setInterval(f,ms);timers.push(id);return id}
function clearTimers(){timers.forEach(id=>{clearTimeout(id);clearInterval(id)});timers=[]}
function box(el,fx0=.5,fy0=.5){const r=el.getBoundingClientRect();return [r.left+r.width*fx0,r.top+r.height*fy0]}
function fpt(t){return box(t.k,t.f[0],t.f[1])}
function buzz(ms){try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
function starPath(cx,cy,r1,r2){let d='';for(let i=0;i<10;i++){const r=i%2?r2:r1,a=-Math.PI/2+i*Math.PI/5;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return d+'Z'}
function face(cx,cy,r,ink,sleepy=true){const e=r*.32,w=(r*.1).toFixed(2),q=(v)=>v.toFixed(1);
  let s='<g>';
  if(sleepy)s+=`<g class="sl"><path d="M${q(cx-e-r*.17)} ${q(cy)} q${q(r*.17)} ${q(r*.17)} ${q(r*.34)} 0 M${q(cx+e-r*.17)} ${q(cy)} q${q(r*.17)} ${q(r*.17)} ${q(r*.34)} 0" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="M${q(cx-r*.1)} ${q(cy+r*.4)} h${q(r*.2)}" stroke="${ink}" stroke-width="${w}" stroke-linecap="round"/></g>`;
  const ey=x=>`<g class="eye" data-m="${q(r*.09)}"><g class="bl"><circle cx="${q(x)}" cy="${q(cy)}" r="${q(r*.154)}" fill="${ink}"/><circle cx="${q(x-r*.05)}" cy="${q(cy+r*.062)}" r="${q(r*.032)}" fill="#ffc5ac"/><circle cx="${q(x+r*.05)}" cy="${q(cy-r*.05)}" r="${q(r*.056)}" fill="#fff"/></g></g>`;
  s+=`<g class="${sleepy?'aw':''}">${ey(cx-e)}${ey(cx+e)}<circle cx="${q(cx-r*.6)}" cy="${q(cy+r*.28)}" r="${q(r*.14)}" fill="#ff7aa8" opacity=".55"/><circle cx="${q(cx+r*.6)}" cy="${q(cy+r*.28)}" r="${q(r*.14)}" fill="#ff7aa8" opacity=".55"/><path d="M${q(cx-r*.24)} ${q(cy+r*.3)} q${q(r*.24)} ${q(r*.28)} ${q(r*.48)} 0" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round"/></g></g>`;
  return s}

/* ---------- sound ---------- */
let AC=null,OUT=null,NB=null;
function audio(){try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();const comp=AC.createDynamicsCompressor();OUT=AC.createGain();OUT.gain.value=.55;OUT.connect(comp);comp.connect(AC.destination);NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(AC.state!=='running'&&!document.hidden)AC.resume().catch(()=>{})}catch(e){}}
function tone(f,o={}){if(!AC||muted)return;const t0=AC.currentTime+(o.t||0),d=o.d||.3,v=o.v||.2;const os=AC.createOscillator(),g=AC.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t0);if(o.f2)os.frequency.exponentialRampToValueAtTime(o.f2,t0+d);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+(o.a||.01));g.gain.exponentialRampToValueAtTime(.0001,t0+d);os.connect(g);g.connect(OUT);os.start(t0);os.stop(t0+d+.05)}
function hiss(o={}){if(!AC||muted)return;const t0=AC.currentTime+(o.t||0),d=o.d||.2;const s=AC.createBufferSource();s.buffer=NB;const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=o.q||1;f.frequency.setValueAtTime(o.f||1500,t0);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t0+d);const g=AC.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(o.v||.3,t0+(o.a||.005));g.gain.exponentialRampToValueAtTime(.0001,t0+d);s.connect(f);f.connect(g);g.connect(OUT);s.start(t0,Math.random()*.8);s.stop(t0+d+.05)}
/* a voiced sound with a mouth: cow, horn, engine... f -> f2 is the pitch glide, lp -> lp2 opens the mouth */
function voice(f,o={}){if(!AC||muted)return;const t0=AC.currentTime+(o.t||0),d=o.d||.6;const os=AC.createOscillator(),g=AC.createGain(),l=AC.createBiquadFilter();os.type=o.type||'sawtooth';os.frequency.setValueAtTime(f,t0);os.frequency.exponentialRampToValueAtTime(o.f2||f,t0+d);
  l.type='lowpass';l.Q.value=o.q||4;l.frequency.setValueAtTime(o.lp||500,t0);l.frequency.exponentialRampToValueAtTime(o.lp2||o.lp||500,t0+d*.6);
  let v=null;if(o.vib){v=AC.createOscillator();const vg=AC.createGain();v.frequency.value=o.vibf||7;vg.gain.value=o.vib;v.connect(vg);vg.connect(os.frequency);v.start(t0);v.stop(t0+d+.1)}
  g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(o.v||.15,t0+(o.a||.05));g.gain.setValueAtTime(o.v||.15,t0+d*.6);g.gain.exponentialRampToValueAtTime(.0001,t0+d);os.connect(l);l.connect(g);g.connect(OUT);os.start(t0);os.stop(t0+d+.05)}
const N=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760];
const SFX={
  tick(){tone(pick(N)/2,{d:.2,v:.08,type:'triangle'})},
  chime(i=0,t=0){const f=N[i%N.length];tone(f,{t,d:1.1,v:.2});tone(f*2,{t,d:.6,v:.05,type:'triangle'});tone(f*3.01,{t,d:.35,v:.025})},
  sparkle(){for(let k=0;k<4;k++)tone(pick(N)*2,{t:k*.06,d:.25,v:.04})},
  pop(){hiss({d:.09,v:.6,f:1600,q:.6});tone(600,{f2:90,d:.14,v:.3,type:'triangle'})},
  boing(p=1){tone(200*p,{f2:700*p,d:.22,v:.2});tone(700*p,{t:.16,f2:350*p,d:.22,v:.13})},
  giggle(p=1){[0,1,0,1,2].forEach((s,k)=>tone(N[s+3]*p,{t:k*.07,d:.09,v:.08,type:'triangle'}))},
  bloom(i){tone(260,{f2:820,d:.3,v:.12,type:'triangle'});SFX.chime(i,.18)},
  bubble(v=.12){for(let k=0;k<4;k++){const f=R(380,700);tone(f,{t:k*.08,f2:f*2.4,d:.09,v})}},
  whoosh(){hiss({d:.9,v:.18,f:500,f2:3500,q:.7,a:.3})},
  rustle(){hiss({d:.3,v:.22,f:3200,q:.4})},
  flame(i){hiss({d:.25,v:.16,f:900,f2:2400,q:.5});SFX.chime(i+2,.12)},
  fanfare(){[0,2,3,5].forEach((s,k)=>tone(N[s],{t:k*.13,d:.4,v:.12,type:'triangle'}));[5,7,8].forEach(s=>tone(N[s],{t:.55,d:1.2,v:.07,type:'triangle'}));tone(N[5]/2,{t:.55,d:1.2,v:.1})},
  firework(){tone(500,{f2:1500,d:.45,v:.03});hiss({t:.5,d:.7,v:.4,f:260,q:.4});for(let k=0;k<6;k++)hiss({t:.62+k*.07,d:.05,v:.1,f:5000,q:1})},
  pick(){tone(420,{f2:780,d:.14,v:.12,type:'triangle'})},
  boop(){tone(340,{f2:190,d:.24,v:.12,type:'triangle'})},
  empty(){tone(392,{d:.18,v:.1,type:'triangle'});tone(294,{t:.17,d:.3,v:.1,type:'triangle'})},
  tada(){[0,2,4,7].forEach((s,k)=>tone(N[s],{t:k*.09,d:.4,v:.1,type:'triangle'}))},
  puff(){hiss({d:.4,v:.3,f:800,f2:250,q:.5,a:.03})},
  drop(){const f=R(1000,1400);tone(f,{f2:f*.45,d:.09,v:.04})},
  air(){hiss({d:.18,v:.08,f:2600,q:.6})},
  note(i){const f=[N[0],N[2],N[4],N[5]][i%4];tone(f,{d:.6,v:.16,type:'triangle'});tone(f*2,{d:.35,v:.04})},
  melody(){let t=0;[[3,.18],[4,.18],[5,.36],[4,.18],[5,.18],[6,.18],[7,.5],[5,.18],[7,.18],[8,.9]].forEach(([s,d])=>{tone(N[s],{t,d:d+.25,v:.12,type:'triangle'});tone(N[s]/2,{t,d:d+.2,v:.05});t+=d})}
};

/* ---------- particles ---------- */
function part(x,y,s,cls,color,kf,dur,delay=0,ease='cubic-bezier(.15,.7,.3,1)',h){
  const d=document.createElement('i');d.className='pt '+cls;const hh=h||(cls==='rect'?s*.55:s);
  let css=`left:${x-s/2}px;top:${y-hh/2}px;width:${s}px;height:${hh}px;`;
  if(cls==='ring')css+=`border-color:${color};`;else if(cls==='heart')d.innerHTML=HEART(color);else if(color)css+=`background:${color};`;
  d.style.cssText=css;if(fx.childElementCount>320)return d;fx.appendChild(d);
  d.animate(kf,{duration:dur,delay,easing:ease,fill:'backwards'}).onfinish=()=>d.remove();return d}
function burst(x,y,o={}){const n=o.n||18,cols=o.colors||PAL,shapes=o.shapes||['dot','star'],rad=(o.r||22)*U(),sz=(o.size||2.6)*U(),g=o.g??.5;
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,r=rad*R(.45,1),dx=Math.cos(a)*r,dy=Math.sin(a)*r,s=sz*R(.6,1.3),rot=R(-360,360);
    part(x,y,s,pick(shapes),pick(cols),[{transform:'translate(0,0) scale(.3)',opacity:1},{transform:`translate(${dx*.75}px,${dy*.75}px) scale(1) rotate(${rot/2}deg)`,opacity:1,offset:.45},{transform:`translate(${dx}px,${dy+rad*g}px) scale(.4) rotate(${rot}deg)`,opacity:0}],(o.d||1000)*R(.75,1.25))}}
function ring(x,y,c='#fff',size=18,d=700,delay=0){part(x,y,size*U(),'ring',c,[{transform:'scale(.3)',opacity:.95},{transform:'scale(1.6)',opacity:0}],d,delay,'ease-out')}
function bubble(x,y,s,dur,rise){part(x,y,s,'bub','',[{transform:'translate(0,0) scale(.4)',opacity:0},{transform:`translate(${R(-10,10)}px,${-rise*.15}px) scale(1)`,opacity:1,offset:.15},{transform:`translate(${R(-30,30)}px,${-rise}px) scale(1.1)`,opacity:0}],dur,0,'ease-in')}
function bubbles(x,y,n=8){for(let k=0;k<n;k++)bubble(x+R(-4,4)*U(),y,R(2,5)*U(),R(1300,2200),innerHeight*R(.25,.5))}
function rain(n=70){const W=innerWidth,H=innerHeight;for(let i=0;i<n;i++){const dx=R(-60,60),rot=R(360,1080);part(R(0,W),-20,R(1.6,2.8)*U(),pick(['rect','rect','dot','star']),pick(PAL),[{transform:'translate(0,0) rotate(0)'},{transform:`translate(${dx}px,${H*.5}px) rotate(${rot/2}deg)`,offset:.5},{transform:`translate(${-dx}px,${H+40}px) rotate(${rot}deg)`}],R(2200,3600),R(0,700),'linear')}}
function firework(x,y){const H=innerHeight,c=pick(PAL),c2=pick(PAL);
  part(x,H+10,1.4*U(),'dot','#fff',[{transform:'translate(0,0)',opacity:1},{transform:`translate(0,${y-H-10}px)`,opacity:.9}],520,0,'cubic-bezier(.2,.6,.4,1)');
  setTimeout(()=>{burst(x,y,{n:34,colors:[c,c2,'#fff'],r:30,g:.35,d:1400,size:2.1});ring(x,y,c,26,800)},500);SFX.firework()}
function cheer(txt){const c=mk('div','cheer',fx);c.textContent=txt;c.animate([{transform:'translate(-50%,-50%) scale(0) rotate(-12deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1.15) rotate(4deg)',opacity:1,offset:.12},{transform:'translate(-50%,-50%) scale(1) rotate(0)',opacity:1,offset:.2},{transform:'translate(-50%,-50%) scale(1) rotate(0)',opacity:1,offset:.85},{transform:'translate(-50%,-50%) scale(1.3)',opacity:0}],{duration:2600,easing:'ease-out'}).onfinish=()=>c.remove()}
function butterfly(x,y){const c=pick(PAL),c2=pick(PAL),s=9*U(),dir=pick([-1,1]),drift=R(80,220),amp=R(30,70);
  const d=mk('i','pt',fx,BFLY(c,c2));
  d.style.cssText=`left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s*50/60}px`;
  const kf=[];for(let k=0;k<=8;k++){const p=k/8;kf.push({transform:`translate(${dir*p*drift+Math.sin(p*9)*amp}px,${-p*(y+120)}px) rotate(${Math.sin(p*9)*15}deg)`})}
  d.animate(kf,{duration:R(3200,4200),easing:'linear'}).onfinish=()=>d.remove()}
function comet(){const W=innerWidth,H=innerHeight,len=26*U(),x0=R(-.1,.4)*W,y0=R(.02,.2)*H,dx=W*.9,dy=H*.45,a=Math.atan2(dy,dx);
  const d=mk('i','pt comet',fx);d.style.cssText=`left:${-len}px;top:0;width:${len}px;height:${1.2*U()}px`;
  d.animate([{transform:`translate(${x0}px,${y0}px) rotate(${a}rad)`,opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.8},{transform:`translate(${x0+dx}px,${y0+dy}px) rotate(${a}rad)`,opacity:0}],{duration:1300,easing:'ease-in'}).onfinish=()=>d.remove()}
function riseBalloons(n=8){const H=innerHeight;for(let i=0;i<n;i++){const s=R(7,11)*U();const d=mk('i','pt',fx,BALLOON(pick(PAL)));d.style.cssText=`left:${R(.05,.95)*innerWidth-s/2}px;top:${H}px;width:${s}px;height:${s*1.7}px`;d.animate([{transform:'translate(0,0)'},{transform:`translate(${R(-40,40)}px,${-(H+s*2)}px)`}],{duration:R(3500,5500),delay:R(0,900),easing:'ease-in',fill:'backwards'}).onfinish=()=>d.remove()}}
const hop=(k,delay=0,h='-30%')=>k.animate([{transform:'translateY(0)'},{transform:'translateY(0) scale(1.1,.88)',offset:.13},{transform:`translateY(${h}) scale(.94,1.08)`,offset:.45},{transform:'translateY(0) scale(1.12,.88)',offset:.78},{transform:'translateY(0) scale(1)'}],{duration:640,delay,easing:'ease-out'});
const spinK=k=>k.animate([{transform:'rotate(0) scale(1)'},{transform:'rotate(200deg) scale(1.2)',offset:.5},{transform:'rotate(360deg) scale(1)'}],{duration:800,easing:'ease-in-out'});
const wiggle=(k,d=600)=>k.animate([{transform:'rotate(0)'},{transform:'rotate(-8deg) scale(1.06)'},{transform:'rotate(7deg) scale(1.08)'},{transform:'rotate(-4deg)'},{transform:'rotate(0)'}],{duration:d,easing:'ease-in-out'});
function sparkleAt(x,y){ring(x,y,'#fff',10,500);burst(x,y,{n:7,r:8,size:1.6,d:600});SFX.tick()}

/* ---------- music and speech ---------- */
/* music:{bpm,lead:[...],bass:[...],wave}: MIDI notes, one per eighth, 0 = rest; loops quietly under the act */
let musicOn=true,voiceOn=true,MG=null,mus=null,musT=0,musI=0,talk=0;
const midi=m=>440*Math.pow(2,(m-69)/12);
function musicPlay(m){mus=m||null;musI=0;musT=0;if(MG&&AC){MG.gain.cancelScheduledValues(AC.currentTime);MG.gain.setTargetAtTime(.0001,AC.currentTime,.08);MG=null}}
function musNote(f,t,d,v,type){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.05)}
setInterval(()=>{if(!AC||AC.state!=='running'||document.hidden)return;
  if(!mus||muted||!musicOn||!started){if(MG){MG.gain.setTargetAtTime(.0001,AC.currentTime,.08);MG=null;musT=0}return}
  if(!MG){MG=AC.createGain();MG.gain.value=.0001;MG.connect(OUT);musT=0}
  MG.gain.setTargetAtTime(talk?.25:.8,AC.currentTime,.25);
  const st=30/(mus.bpm||84),now=AC.currentTime;if(musT<now)musT=now+.06;
  while(musT<now+.35){const L=mus.lead||[],B=mus.bass||[],bar=Math.floor(musI/16),l=L.length?L[musI%L.length]:0,b=B.length?B[musI%B.length]:0;
    if(l&&!(bar%4===3&&musI%2)){musNote(midi(l),musT,st*2.6,.075,mus.wave||'triangle');musNote(midi(l+12),musT,st*1.4,.012,'sine')}
    if(b)musNote(midi(b),musT,st*3.4,.07,'sine');musT+=st;musI++}},110);
/* say('Зайка'): a Russian voice, if the device has one. {soft:true} stays silent while something else is being said */
const SS=window.speechSynthesis||null;let ruV=null;
function findVoice(){if(!SS)return;const vs=SS.getVoices().filter(v=>/^ru/i.test(v.lang));ruV=vs.find(v=>/milena|google|premium|enhanced|natural/i.test(v.name))||vs[0]||null}
if(SS){findVoice();SS.addEventListener&&SS.addEventListener('voiceschanged',findVoice)}
function say(txt,o={}){if(!SS||muted||!voiceOn||!started||!txt)return;if(!ruV)findVoice();if(!ruV)return;if(talk){if(o.soft)return;SS.cancel()}
  const u=new SpeechSynthesisUtterance(txt),id=Date.now();u.voice=ruV;u.lang=ruV.lang;u.rate=o.rate||.9;u.pitch=o.pitch||1.25;u.volume=.9;talk=id;const off=()=>{if(talk===id)talk=0};u.onend=off;u.onerror=off;setTimeout(off,6000);
  try{SS.speak(u)}catch(e){talk=0}}
function hush(){talk=0;if(SS)try{SS.cancel()}catch(e){}}
const PRAISE=['Молодец!','Умница!','Здорово!','Получилось!','Отлично!'];
