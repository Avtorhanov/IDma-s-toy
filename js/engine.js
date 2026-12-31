'use strict';
/* ---------- engine ---------- */
const ORDER=Object.keys(duoRules);
const SCENES=ORDER.map(id=>ACTS[id]).filter(Boolean);
/* acts the child has finished: they get a star in the menu */
const won=new Set((store.get('won')||'').split(',').filter(Boolean));
function renderDots(fin,sf){$('#dots').innerHTML=SCENES.map((s,k)=>`<i class="${k<cur||(fin&&k===cur)?'d':k===cur?'c':''}"></i>`).join('');
  $('#sub').innerHTML=stages.map((_,k)=>`<i class="${k<stageIx||fin||(sf&&k===stageIx)?'d':k===stageIx?'c':''}"></i>`).join('')}
function build(i){duo.closeInvite();$('#advance').hidden=true;clearTimers();holdSnd(-1);if(ST&&ST.end)ST.end();ST=null;party=false;busy=false;$('#replay').classList.remove('show');cur=i;targets=[];fx.innerHTML='';stage.innerHTML='';hush();
  const s=SCENES[i];SC=s;GK.innerHTML=ACTS.night.guide;document.body.classList.add('starry');document.body.dataset.act=s.id;fx.className=s.id;SEL=mk('div','scene '+s.id,stage);SEL.style.background=s.bg;document.querySelector('meta[name=theme-color]').content=s.tint;paintScene(SEL,s.id);s.build(SEL);musicPlay(s.music);store.set('last',s.id);
  stages=[null,...(mode==='dev'?s.dev:s.simple)];startStage(0);ghome()}
/* for tests: finish the first step at once, then open step k */
function skipTo(k){targets.forEach((t,n)=>{t.done=true;t.p.classList.add(t.cls||'on');const [x,y]=fpt(t);t.tap(x,y,n,t)});busy=true;later(()=>{busy=false;startStage(k)},2600)}
function go(i){const ir=$('#iris');ir.getAnimations().forEach(a=>a.cancel());ir.style.background=SCENES[i].tint;ir.style.display='block';ir.style.opacity=1;SFX.whoosh();
  clearTimeout(gRet);gfly(innerWidth/2,innerHeight*.45,650);setTimeout(gSpin,150);
  ir.animate([{transform:'translate(-50%,-50%) scale(0)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:650,easing:'cubic-bezier(.6,0,.4,1)',fill:'forwards'}).onfinish=()=>{if(started)build(i);
   ir.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'}).onfinish=()=>{ir.style.display='none';ir.getAnimations().forEach(a=>a.cancel())}}}
function complete(){const s=SCENES[cur],last=cur===SCENES.length-1;if(ST&&ST.end)ST.end();s.finale(SEL);rain(last?110:70);SFX.fanfare();cheer(s.cheer);say(s.cheer);won.add(s.id);store.set('won',[...won].join(','));renderDots(true);gDance();
  duo.finish();
  if(last||duo.connected()||duo.local()){later(()=>{party=true;$('#replay').classList.add('show');$('#advance').hidden=!(duo.local()||duo.connected())},2800);return}
  later(()=>go(cur+1),4600)}
/* hint: the hand shows the gesture after a pause; sooner if the child keeps missing */
setInterval(()=>{if(!started||busy||!ST||ST.lock||(ST.dragging&&ST.dragging())||(ST.holding&&ST.holding()))return;const d=ST.miss>=2?3800:6500;
  if(Date.now()-lastAct>d){hintNow();lastAct=Date.now()-d+4500}},400);

stage.addEventListener('pointerdown',e=>{if(!started)return;e.preventDefault();audio();lastAct=Date.now();const x=e.clientX,y=e.clientY;lookAt(x,y,2200);
  if(!busy&&ST&&duo.send(e))return;
  if(!busy&&ST&&ST.down&&ST.down(e,x,y))return;
  const tEl=e.target.closest('.t');if(tEl&&tEl._t){const t=tEl._t;press(t.p._s);if(t.done&&t.again){const [fx0,fy0]=fpt(t);t.again(fx0,fy0,t)}return}
  const toy=e.target.closest('.toy');if(toy&&toy._toy){press(toy._s);toy._toy(x,y);return}
  if(party){firework(x,y);return}
  if(SC&&SC.ambient)SC.ambient(x,y);else sparkleAt(x,y)});
document.addEventListener('pointermove',e=>{if(!started)return;const x=e.clientX,y=e.clientY;if(e.pointerType==='mouse'||e.buttons)lookAt(x,y,1500);if(ST&&ST.move)ST.move(e,x,y)},{passive:true});
document.addEventListener('pointerup',e=>{audio();if(started&&ST&&ST.up)ST.up(e,e.clientX,e.clientY)});
document.addEventListener('pointercancel',e=>{if(started&&ST&&ST.up)ST.up(e,e.clientX,e.clientY)});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault());
/* no zoom: a second tap within 380 ms never reaches the browser's double-tap zoom; pinch and scroll are blocked */
let lastTE=0;
document.addEventListener('touchend',e=>{const n=Date.now();if(n-lastTE<380&&!e.target.closest('button,input'))e.preventDefault();lastTE=n},{passive:false});
document.addEventListener('touchstart',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault());
/* safety net: if the page did get zoomed (iOS may ignore user-scalable=no), snap back to 100% */
const VM=document.querySelector('meta[name=viewport]'),VC=VM.content;
function unzoom(){if(window.visualViewport&&visualViewport.scale>1.01){VM.content=VC+',minimum-scale=1';setTimeout(()=>{VM.content=VC},80)}}
if(window.visualViewport)visualViewport.addEventListener('resize',unzoom);
addEventListener('resize',()=>{const p=innerHeight>innerWidth;if(p!==portrait){portrait=p;document.querySelectorAll('[data-l]').forEach(place)}if(ST&&ST.relayout)ST.relayout();if(started)ghome(0)});

$('#advance').onclick=()=>{audio();duo.replay(true)};
$('#replay').addEventListener('click',()=>{audio();$('#replay').classList.remove('show');party=false;if(!duo.replay())go(0)});
/* corner buttons: hold 1 s so a toddler can't leave by accident */
function holdBtn(b,ms,fn,cond){let t=null;b.addEventListener('pointerdown',e=>{e.preventDefault();if(cond&&!cond())return;b.classList.add('hold');clearTimeout(t);t=setTimeout(()=>{b.classList.remove('hold');b._fired=Date.now();fn()},ms)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{clearTimeout(t);b.classList.remove('hold')}))}
holdBtn($('#homebtn'),1000,()=>goHome());
function goHome(){$('#advance').hidden=true;duo.leave();document.body.classList.remove("starry");started=false;clearTimers();holdSnd(-1);if(ST&&ST.end)ST.end();ST=null;party=false;sel=cur;musicPlay(null);hush();fx.innerHTML='';relax();renderChips();document.body.classList.remove('playing');G.style.display='none';$('#home').classList.remove('hide')}

/* keep the screen awake while playing; go quiet when the tab is hidden */
let WL=null;
function awake(){try{if(started&&!WL&&navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{WL=l;l.addEventListener('release',()=>{WL=null});if(!started)relax()}).catch(()=>{})}catch(e){}}
function relax(){if(WL){const l=WL;WL=null;l.release().catch(()=>{})}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();holdSnd(-1);if(AC)AC.suspend().catch(()=>{})}else{if(AC)AC.resume().catch(()=>{});lastAct=Date.now();awake()}});
