'use strict';
// Room events refer to targets, not screen coordinates. Both orientations work together.
const duo=(()=>{
  const dialog=$('#invite'),note=$('#duoNote'),link=$('#roomLink'),action=$('#duoAction'),button=$('#duo');
  const label=button.querySelector('span');
  const together=$('#together'),server=document.documentElement.hasAttribute('data-rooms');
  let session=null,local=false;
  const offset=k=>duoRules[SC.id].slice(0,k).reduce((a,b)=>a+b,0);
  function progress(n){
    const simple=mode==='simple';
    const count=simple?duoRules[SC.id][stageIx]:SC.id==='night'?[5,6,6,2][stageIx]:!stageIx?targets.length:stages.length;
    const steps=!simple&&SC.id!=='night'&&stageIx>0;
    const done=steps?stageIx:n;
    const title=SC.tell[mode][stageIx].replace(/!$/,'');
    $('#nightGoal').textContent=title;
    $('#nightGoal').classList.toggle('long',title.length>21);
    $('#nightCount').innerHTML=Array.from({length:count},(_,i)=>
      `<svg viewBox="0 0 100 100" class="${i<done?'lit':''} ${local?(i+offset(stageIx))%2?'pink':'blue':''}"><path d="${starPath(50,53,44,24)}"/></svg>`).join('');
    if(local){
      const second=(offset(stageIx)+n)%2;
      status(second?'Зайка':'Пингвин',second?'pink':'blue');
    }
  }
  function finish(){
    $('#nightGoal').textContent=SC.cheer;
    if(local)status('Вместе','active');
    $('#nightCount').querySelectorAll('svg').forEach(star=>star.classList.add('lit'));
  }
  async function request(data){
    const res=await fetch('api/room',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data),signal:AbortSignal.timeout(9000)});
    if(!res.ok)throw res.status;
    return res.json();
  }
  function status(text,state=''){
    button.className=state;
    label.textContent=text;
    button.setAttribute('aria-label',text);
  }
  function closeInvite(){dialog.close()}
  function leave(){
    dialog.close();
    if(local){local=false;status('Вдвоём')}
    if(!session)return;
    const s=session;
    session=null;
    clearInterval(s.timer);
    clearTimeout(s.retry);
    request({...s.auth,leave:true}).catch(()=>{});
    status('Вдвоём');
    history.replaceState(null,'',location.pathname);
  }
  function invite(){
    action.onclick=copyOrCreate;
    action.hidden=!server;
    together.hidden=!!session;
    together.textContent=local?'Начать одному':'На одном экране';
    link.hidden=!session;
    if(session){
      note.textContent='Откройте ссылку на втором устройстве. Оба игрока выполняют задания вместе.';
      link.value=location.href;
      action.textContent='Копировать ссылку';
    }else{
      note.textContent=local?'Ходите по очереди. Цвет и зверёк в углу показывают, чей ход.':
        `Начните «${SC.name}» заново в простом режиме. На одном экране ходите по очереди за пингвина и зайку.`+
        (server?' Для второго устройства создайте комнату.':'');
      action.textContent='Создать комнату';
    }
    dialog.showModal();
  }
  together.onclick=()=>{
    const shared=!local;
    goHome();
    local=shared;
    mode='simple';
    renderModes();
    play();
  };
  button.onclick=invite;
  $('#duoClose').onclick=()=>dialog.close();
  link.onclick=()=>link.select();
  async function create(){
    action.disabled=true;
    try{
      const scene=SC;
      const data=await request({create:true,act:scene.id});
      if(!dialog.open||SC!==scene)return;
      const url=new URL(location.pathname,location.origin);
      url.search='?act='+SC.id+'&mode=simple';
      url.hash='room='+data.room;
      goHome();
      history.replaceState(null,'',url);
      mode='simple';
      renderModes();
      play();
      join(data.room);
      invite();
    }catch{note.textContent='Сервер недоступен. Проверьте подключение и попробуйте ещё раз.'}
    finally{action.disabled=false}
  }
  async function copyOrCreate(){
    if(!session)return create();
    try{await navigator.clipboard.writeText(link.value);action.textContent='Скопировано!'}
    catch{link.select();note.textContent='Скопируйте выделенную ссылку вручную.'}
  }
  // Replay only accepted taps, waiting for local transitions and staggered spawns.
  function apply(s){
    while(s.applied<s.events.length&&!busy&&!ST.lock&&s.applied>=offset(stageIx)&&s.applied<offset(stageIx+1)){
      const target=ST.targetAt(s.events[s.applied]);
      if(!target)return;
      lastAct=Date.now();
      if(!ST.down({target}))return;
      s.applied++;
    }
  }
  async function sync(s,tap={}){
    try{
      const data=await request({...s.auth,...tap});
      if(session!==s)return;
      if(data.version<s.version)return;
      if(SC.id!==data.act||(s.round&&s.round!==data.round)){
        s.applied=0;
        s.pending.clear();
        const url=new URL(location.href);
        url.searchParams.set('act',data.act);
        history.replaceState(history.state,'',url);
        build(ORDER.indexOf(data.act));
      }
      s.version=data.version;
      s.round=data.round;
      s.events=data.events;
      // Preserve first touches while the room handshake is in flight.
      for(const target of s.pending)sync(s,{round:s.round,step:0,target});
      s.pending.clear();
      status(data.online===2?'Вместе':'Пригласить',data.online===2?'active':'');
    }catch(err){
      if(session!==s)return;
      if(err===404||err===409){
        leave();
        invite();
        note.textContent=err===409?'В комнате уже двое. Можно играть здесь одному.':'Комната закрыта. Можно играть одному или создать новую.';
      }else{
        status('Нет связи','offline');
        if(tap.replay)$('#replay').classList.add('show');
        await new Promise(resolve=>setTimeout(resolve,1200));
      }
    }
  }
  function join(room){
    const player=history.state?.player||Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
    history.replaceState({player},'');
    const s=session={auth:{room,player},pending:new Set(),events:[],applied:0,version:-1,round:0};
    status('Входим…');
    async function poll(){
      if(session!==s)return;
      if(!document.hidden)await sync(s,{waitFor:s.version});
      if(session===s)s.retry=setTimeout(poll,document.hidden?800:40);
    }
    poll();
    s.timer=setInterval(()=>apply(s),60);
  }
  function send(e){
    if(!session)return false;
    if(ST.lock)return true;
    const target=ST.targetIndex(e);
    if(target<0)return false;
    if(session.round)sync(session,{round:session.round,step:stageIx,target});
    else session.pending.add(target);
    return true;
  }
  function replay(next=false){
    if(local){
      $('#advance').hidden=true;
      $('#replay').classList.remove('show');
      go(next?(cur+1)%ORDER.length:cur);
      return true;
    }
    if(!session)return false;
    sync(session,{replay:true,next,round:session.round});
    return true;
  }
  return {progress,finish,send,leave,closeInvite,replay,join,local:()=>local,seed:()=>parseInt(session.auth.room[0],16)+session.round,connected:()=>!!session};
})();
