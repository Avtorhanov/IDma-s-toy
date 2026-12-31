'use strict';
/* ---------- full screen ---------- */
const DE=document.documentElement;
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
const fsAPI=!!(DE.requestFullscreen||DE.webkitRequestFullscreen);
const fsEnabled=()=>!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
const inFrame=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const isIOS=/iP(hone|od|ad)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const standalone=(()=>{try{return matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}})();
const PAGES='https://avtorhanov.github.io/IDma-s-toy/';
document.body.classList.toggle('fsok',fsAPI&&fsEnabled()&&!standalone);
function fsNote(){const n=$('#fsnote');
  if(!fsAPI&&isIOS)n.innerHTML='На iPhone полный экран включается так: в Safari нажмите «Поделиться», затем «На экран „Домой“». С этой иконки игрушка открывается без панелей браузера.';
  else if(inFrame)n.innerHTML=`Здесь браузер не разрешает полный экран. Откройте игрушку отдельно: <a href="${PAGES}" target="_blank" rel="noopener">${PAGES.replace('https://','').replace(/\/$/,'')}</a>, там кнопка работает.`;
  else n.innerHTML='Браузер не разрешил полный экран. Добавьте игрушку на главный экран: с иконки она открывается без панелей.';
  n.hidden=false}
function fsEnter(){$('#fsnote').hidden=true;if(!fsAPI||!fsEnabled()){fsNote();return}
  try{const r=DE.requestFullscreen?DE.requestFullscreen({navigationUI:'hide'}):DE.webkitRequestFullscreen();if(r&&r.catch)r.catch(()=>fsNote())}catch(e){fsNote();return}
  setTimeout(()=>{if(!fsEl()&&!started)fsNote()},900)}
function fsExit(){try{const r=document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen&&document.webkitExitFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
const opt=(id,d,txt,on)=>{const b=$(id);b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="#3b1d5e" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${d}${on===false?'<path d="M4 4l16 16" stroke="#fff" stroke-width="6"/><path d="M4 4l16 16" stroke="#d6336c"/>':''}</svg>${txt}`;if(on!==undefined)b.setAttribute('aria-pressed',on)};
function renderFs(){const f=!!fsEl();opt('#fs',`<path d="${f?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'}"/>`,f?'Уменьшить':'Экран');$('#fs').setAttribute('aria-label',f?'Обычный экран':'На весь экран');
  $('#fs').style.display=standalone?'none':'';$('#fsbtn').setAttribute('aria-label',f?'Выйти из полного экрана: удерживайте':'Полный экран')}
function fsSync(){document.body.classList.toggle('full',!!fsEl());renderFs()}
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,fsSync));
$('#fs').addEventListener('click',()=>{audio();if(fsEl())fsExit();else fsEnter()});
const fb=$('#fsbtn');
holdBtn(fb,1000,()=>fsExit(),()=>!!fsEl());
fb.addEventListener('click',()=>{if(fsEl()||Date.now()-(fb._fired||0)<1500)return;fsEnter()});

/* ---------- home ---------- */
$('#play').innerHTML=`<svg viewBox="0 0 100 100"><path d="M34 22Q27 18 27 28V72Q27 82 35 78L79 55Q86 50 79 45Z" fill="#fffdf3"/></svg>`;
const covers={garden:'sunfl',balloons:'balloon0',bushes:'bunny',farm:'cow',sea:'fish0',train:'train',winter:'snowman',space:'rocket',party:'cake'};
[[9,16,14,toySVG('rocket'),''],[91,13,13,toySVG('balloon3'),''],[8,88,14,toySVG('penguin'),' side'],[92,89,13,toySVG('mushroom'),' side'],[9,51,13,toySVG('tulip'),' side'],[91,51,14,toySVG('fish0'),' side']].forEach(([x,y,w,svg,c],i)=>{const d=mk('div','hdeco'+c,null,`<div class="in" style="animation-delay:${-i*.7}s">${svg}</div>`);$('#home').prepend(d);d.style.cssText=`left:${x}%;top:${y}%;width:${w}vmin`});
/* a card opens its act right away */
function renderChips(){$('#chips').innerHTML=SCENES.map((s,k)=>`<button type="button" class="chip${k===sel?' sel':''}${won.has(s.id)?' won':''}" data-i="${k}" aria-label="${s.name}${won.has(s.id)?', пройдено':''}"><i style="background:${s.bg}">${s.id==='night'?s.guide:s.id==='farm'?s.icon:toySVG(covers[s.id])}</i><b>${s.name}</b></button>`).join('')}
$('#chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;sel=+b.dataset.i;renderChips();play()});
function renderSnd(){
  opt('#snd','<path d="M4 9h4l5-4v14l-5-4H4z" fill="#3b1d5e"/><path d="M17 8.5a5 5 0 0 1 0 7"/>','Звук',!muted);
  opt('#mus','<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5" fill="#3b1d5e"/><circle cx="16.5" cy="16" r="2.5" fill="#3b1d5e"/>','Музыка',musicOn&&!muted);
  opt('#voc','<path d="M4 5h16v11h-9l-4 4v-4H4z"/><path d="M8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01" stroke-width="3"/>','Голос',voiceOn&&!muted);
  $('#voc').style.display=SS?'':'none'}
const saveSnd=()=>{store.set('sound',+!muted);store.set('music',+musicOn);store.set('voice',+voiceOn);renderSnd();audio();SFX.chime(4)};
$('#snd').addEventListener('click',()=>{muted=!muted;saveSnd()});
/* turning music or voice on also brings the sound back */
$('#mus').addEventListener('click',()=>{if(muted){muted=false;musicOn=true}else musicOn=!musicOn;saveSnd()});
$('#voc').addEventListener('click',()=>{if(muted){muted=false;voiceOn=true}else voiceOn=!voiceOn;saveSnd()});
function renderModes(){document.querySelectorAll('#modes button').forEach(b=>{const on=b.dataset.m===mode;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});
  $('#mnote').textContent=(mode==='dev'?'Нажимать, держать, тащить, искать, повторять.':'Только нажатия, для самых маленьких.')+' Чтобы выйти в меню, удерживайте домик в углу.'}
$('#modes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;store.set('mode',mode);renderModes();audio();SFX.chime(mode==='dev'?6:2)});
/* the title: «Игрушка» plus the child's name, e.g. «Игрушка Айдимы» */
let kid='';
const fullName=()=>'Игрушка'+(kid?' '+kid:'');
function renderName(){$('#ttl').textContent=fullName();document.title=fullName();document.querySelector('meta[name=apple-mobile-web-app-title]').content=fullName();$('#namebtn').setAttribute('aria-label',kid?'Изменить имя в названии':'Добавить имя в название')}
function nameEdit(on){$('.ttl').hidden=on;$('#nameform').hidden=!on;if(on){$('#nameinp').value=kid;$('#nameinp').focus()}}
function nameSave(){kid=$('#nameinp').value.replace(/\s+/g,' ').trim().slice(0,24);store.set('name',kid);renderName();nameEdit(false);$('#nameinp').blur()}
$('#namebtn').addEventListener('click',()=>{audio();nameEdit(true)});
$('#nameform').addEventListener('submit',e=>{e.preventDefault();nameSave();audio();SFX.chime(5)});
function play(){if(started)return;if(!$('#nameform').hidden)nameSave();audio();SFX.chime(5);$('#fsnote').hidden=true;$('#home').classList.add('hide');started=true;document.body.classList.add('playing');G.style.display='block';gfly(innerWidth/2,innerHeight*.78,0);awake();build(sel)}
$('#play').addEventListener('click',play);

/* for development and tests: index.html?act=sea&step=2&mode=dev&mute=1 opens a step right away */
function start(){const q=new URLSearchParams(location.search);
  mode=(q.get('mode')||store.get('mode'))==='simple'?'simple':'dev';kid=(store.get('name')||'').slice(0,24);muted=q.has('mute')||store.get('sound')==='0';musicOn=store.get('music')!=='0';voiceOn=store.get('voice')!=='0';
  sel=Math.max(0,SCENES.findIndex(s=>s.id===(q.get('act')||store.get('last'))));
  renderChips();renderSnd();renderModes();renderFs();renderName();
  const room=location.hash.match(/^#room=([a-f0-9]{32})$/);
  if(room&&document.documentElement.hasAttribute('data-rooms')){
    mode='simple';renderModes();play();duo.join(room[1]);return;
  }
  if(q.has('act')){play();const k=Math.min(stages.length-1,+q.get('step')||0);if(k>0){clearTimers();skipTo(k)}}}
start();
/* works without the internet after the first visit */
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
