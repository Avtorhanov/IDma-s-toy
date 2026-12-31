'use strict';
// Room events refer to targets, not screen coordinates. Both orientations work together.
const nightUI=(()=>{
  const dialog=$('#invite'),note=$('#duoNote'),link=$('#roomLink'),action=$('#duoAction'),button=$('#duo');
  const label=button.querySelector('span');
  let session=null;
  function progress(n){
    const count=mode==='simple'?5:[5,6,6,2][stageIx];
    $('#nightGoal').textContent=SC.tell[mode][stageIx].replace('!','');
    $('#nightCount').innerHTML=Array.from({length:count},(_,i)=>
      `<svg viewBox="0 0 100 100" class="${i<n?'lit':''}"><path d="${starPath(50,53,44,24)}"/></svg>`).join('');
  }
  function finish(){$('#nightGoal').textContent='Все проснулись!'}
  async function request(data){
    const res=await fetch('api/night',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data),signal:AbortSignal.timeout(9000)});
    if(!res.ok)throw res.status;
    return res.json();
  }
  function status(text,state=''){
    button.className=state;
    label.textContent=text;
    button.setAttribute('aria-label',text);
  }
  function leave(){
    dialog.close();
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
    link.hidden=!session;
    if(session){
      note.textContent='Откройте ссылку на втором устройстве. Вместе разбудите звёздочки, поймайте их и зажгите окошки.';
      link.value=location.href;
      action.textContent='Копировать ссылку';
    }else{
      note.textContent='Начать «Звёздочки» заново в простом режиме? Вы получите ссылку для второго игрока.';
      action.textContent='Создать комнату';
    }
    dialog.showModal();
  }
  button.onclick=invite;
  $('#duoClose').onclick=()=>dialog.close();
  link.onclick=()=>link.select();
  async function create(){
    action.disabled=true;
    try{
      const data=await request({create:true});
      if(!dialog.open)return;
      const url=new URL(location.pathname,location.origin);
      url.search='?act=night&mode=simple';
      url.hash='room='+data.room;
      goHome();
      history.replaceState(null,'',url);
      mode='simple';
      sel=0;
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
    while(s.applied<s.events.length&&!busy&&stageIx===Math.floor(s.applied/5)){
      const target=ST.targetAt(s.events[s.applied]);
      if(!target)return;
      lastAct=Date.now();
      ST.down({target});
      s.applied++;
    }
  }
  async function sync(s,tap={}){
    try{
      const data=await request({...s.auth,...tap});
      if(session!==s)return;
      if(data.version<s.version)return;
      if(s.round&&s.round!==data.round){
        s.applied=0;
        build(0);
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
    const target=ST.targetIndex(e);
    if(target<0)return false;
    if(session.round)sync(session,{round:session.round,step:stageIx,target});
    else session.pending.add(target);
    return true;
  }
  function replay(){
    if(!session)return false;
    sync(session,{replay:true,round:session.round});
    return true;
  }
  return {progress,finish,send,leave,replay,join,connected:()=>!!session};
})();
