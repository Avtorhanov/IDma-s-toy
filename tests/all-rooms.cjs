// Run with the local server. Two players perform alternate gestures on different screens.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
require('../js/rules.js');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 try{
  for(const id of process.argv.length>2?process.argv.slice(2):Object.keys(duoRules)){
    const errors=[];
    const pages=await Promise.all([{width:860,height:580},{width:375,height:740}].map(viewport=>browser.newPage({viewport,serviceWorkers:'block'})));
    for(const p of pages)p.on('pageerror',e=>errors.push(e.message));
    const [a,b]=pages;
    const both=f=>Promise.all(pages.map(f));
    try{
      await a.goto('http://localhost:3000/?act='+id+'&mode=simple&mute=1');
      await a.click('#duo');
      await a.click('#duoAction');
      await a.waitForSelector('#roomLink:visible');
      const url=await a.inputValue('#roomLink');
      await a.click('#duoClose');
      await b.goto(url);
      await both(p=>p.waitForSelector('#duo.active'));
      for(let k=0;k<3;k++){
        for(let i=0;i<duoRules[id][k];i++){
          const p=pages[i%2];
          await p.waitForFunction(([k,i])=>stageIx===k&&!busy&&!ST.lock&&ST.targetAt(i)&&document.querySelectorAll('#nightCount .lit').length===i,[k,i],{timeout:14000});
          const hit=q=>q.evaluate(i=>ST.targetAt(i).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})),i);
          if(!i&&!k)await both(hit);
          else await hit(p);
        }
        await both(p=>p.waitForFunction(k=>stageIx>k||busy,k,{timeout:15000}));
      }
      await both(p=>p.waitForFunction(id=>won.has(id),id));
      assert.deepEqual(errors,[]);
      console.log('ok',id);
    }catch(e){
      console.error('FAIL',id,e.message,errors,await both(p=>p.evaluate(()=>[SC?.id,stageIx,ST?.kind,ST?.lock,busy,document.querySelectorAll('#nightCount .lit').length])));
      process.exitCode=1;
    }finally{await both(p=>p.close())}
  }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
