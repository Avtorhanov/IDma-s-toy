// Start node server.mjs before running node tests/duo.cjs
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  try{
    const errors=[];
    const pages=await Promise.all([{width:1200,height:800},{width:390,height:844}].map(viewport=>browser.newPage({viewport})));
    for(const page of pages)page.on('pageerror',e=>errors.push(e.message));
    const [a,b]=pages;
    await a.goto('http://localhost:3000/?act=night&mute=1');
    await a.click('#duo');
    await a.click('#duoAction');
    await a.waitForSelector('#roomLink:visible');
    const url=await a.inputValue('#roomLink');
    await a.click('#duoClose');
    await b.goto(url);
    const both=f=>Promise.all(pages.map(f));
    await both(p=>p.waitForSelector('#duo.active'));
    const third=await browser.newPage();
    await third.goto(url);
    await third.waitForSelector('#invite[open]');
    assert.match(await third.textContent('#duoNote'),/уже двое/);
    await third.close();
    for(let k=0;k<3;k++){
      if(k===1){
        await b.reload();
        await b.waitForSelector('#duo.active');
      }
      await both(p=>p.waitForFunction(k=>stageIx===k&&!busy&&ST.targetAt(4)!=null,k));
      const hit=(p,i)=>p.evaluate(i=>ST.targetAt(i).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})),i);
      await both(p=>hit(p,0));
      await both(p=>p.waitForFunction(()=>document.querySelectorAll('#nightCount .lit').length===1));
      for(let i=1;i<5;i++)await hit(pages[i%2],i);
      await both(p=>p.waitForFunction(()=>busy));
      console.log('Both reached end of step',k+1);
    }
    await both(p=>p.waitForSelector('#replay.show'));
    await a.click('#advance');
    await both(p=>p.waitForFunction(()=>SC.id==='garden'&&stageIx===0&&!busy&&duo.connected()));
    await both(p=>p.waitForSelector('#duo.active'));
    console.log('Same room next level OK');
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
