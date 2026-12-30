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
function renderFs(){const f=!!fsEl();$('#fs').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="#3b1d5e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${f?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'}"/></svg>${f?'Обычный экран':'На весь экран'}`;
  $('#fs').style.display=standalone?'none':'';$('#fsbtn').setAttribute('aria-label',f?'Выйти из полного экрана: удерживайте':'Полный экран')}
function fsSync(){document.body.classList.toggle('full',!!fsEl());renderFs()}
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,fsSync));
$('#fs').addEventListener('click',()=>{audio();if(fsEl())fsExit();else fsEnter()});
const fb=$('#fsbtn');
holdBtn(fb,1000,()=>fsExit(),()=>!!fsEl());
fb.addEventListener('click',()=>{if(fsEl()||Date.now()-(fb._fired||0)<1500)return;fsEnter()});

/* ---------- home ---------- */
$('#play').innerHTML=`<svg viewBox="0 0 100 100"><path d="${starPath(50,54,46,23)}" fill="#fff8d6" stroke="#fff8d6" stroke-width="8" stroke-linejoin="round"/>${face(50,58,20,'#7a3b00',false)}</svg>`;
[[7,11,11,STAR_I,''],[92,13,10,BALLOON('#3a86ff'),''],[8,86,13,FISH('#ffd23f','#ff8c1a',0),''],[91,85,12,GIFT('#3ec46d','#ff4d6d'),''],[12,48,11,SCENES[1].icon,' side'],[88,46,12,animal('bunny'),' side']].forEach(([x,y,w,svg,c],i)=>{const d=mk('div','hdeco'+c,$('#home'),`<div class="in" style="animation-delay:${-i*.7}s">${svg}</div>`);d.style.cssText=`left:${x}%;top:${y}%;width:${w}vmin`});
function renderChips(){$('#chips').innerHTML=SCENES.map((s,k)=>`<button class="chip${k===sel?' sel':''}" data-i="${k}" aria-label="Акт ${k+1}: ${s.name}" title="Акт ${k+1}: ${s.name}">${s.icon}</button>`).join('')}
$('#chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;sel=+b.dataset.i;renderChips();audio();SFX.chime(sel)});
function renderSnd(){$('#snd').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="#3b1d5e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#3b1d5e"/>${muted?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12"/>'}</svg>${muted?'Звук выключен':'Звук включён'}`}
$('#snd').addEventListener('click',()=>{muted=!muted;renderSnd();audio();SFX.chime(4)});
function renderModes(){document.querySelectorAll('#modes button').forEach(b=>{const on=b.dataset.m===mode;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)})}
$('#modes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;try{localStorage.setItem('stend-mode',mode)}catch(err){}renderModes();audio();SFX.chime(mode==='dev'?6:2)});
/* the title: «Игрушка» plus the child's name, e.g. «Игрушка Айдимы» */
let kid='';
const fullName=()=>'Игрушка'+(kid?' '+kid:'');
function renderName(){$('#ttl').textContent=fullName();document.title=fullName();document.querySelector('meta[name=apple-mobile-web-app-title]').content=fullName();$('#namebtn').setAttribute('aria-label',kid?'Изменить имя в названии':'Добавить имя в название')}
function nameEdit(on){$('.ttl').hidden=on;$('#nameform').hidden=!on;if(on){$('#nameinp').value=kid;$('#nameinp').focus()}}
function nameSave(){kid=$('#nameinp').value.replace(/\s+/g,' ').trim().slice(0,24);try{localStorage.setItem('stend-name',kid)}catch(err){}renderName();nameEdit(false);$('#nameinp').blur()}
$('#namebtn').addEventListener('click',()=>{audio();nameEdit(true)});
$('#nameform').addEventListener('submit',e=>{e.preventDefault();nameSave();audio();SFX.chime(5)});
$('#play').addEventListener('click',()=>{if(!$('#nameform').hidden)nameSave();audio();SFX.chime(5);$('#fsnote').hidden=true;$('#home').classList.add('hide');started=true;document.body.classList.add('playing');G.style.display='block';gfly(innerWidth/2,innerHeight*.78,0);build(sel)});

/* for development and tests: index.html?act=sea&step=2&mode=dev&mute=1 opens a step right away */
function start(){const q=new URLSearchParams(location.search);
  mode=(q.get('mode')||store.get('mode'))==='simple'?'simple':'dev';kid=(store.get('name')||'').slice(0,24);muted=q.has('mute');
  sel=Math.max(0,SCENES.findIndex(s=>s.id===q.get('act')));
  renderChips();renderSnd();renderModes();renderFs();renderName();
  if(q.has('act')){$('#play').click();const k=Math.min(stages.length-1,+q.get('step')||0);if(k>0){clearTimers();skipTo(k)}}}
start();
