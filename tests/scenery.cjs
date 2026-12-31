// Run with server.mjs, optionally passing a deployed subdirectory URL.
// One online visit must cache even the illustrations we haven't seen yet.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const root=process.argv[2]||'http://localhost:3000/';
const shots=process.env.SHOTS;
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  try{
    const page=await browser.newPage({viewport:{width:960,height:540}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(root);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.goto(root+'?act=night&mute=1');
    const order=await page.evaluate(()=>ORDER);
    for(const [index,id] of order.entries()){
      const urls=await page.evaluate(async index=>{
        build(index);
        const layer=SEL.querySelector('.painting');
        const bg=layer.querySelector('.panorama i')||layer;
        const urls=[bg,...layer.querySelectorAll('.cycle')].map(e=>{
          const css=getComputedStyle(e,SC.id==='space'&&e===bg?'::before':null).backgroundImage;
          return css.match(/^url\("(.+)"\)$/)[1];
        });
        await Promise.all([...new Set(urls)].map(src=>{
          const img=new Image();
          img.src=src;
          return img.decode();
        }));
        return urls;
      },index);
      assert.ok(urls[0].endsWith('/assets/scenes/'+id+'.webp'),id);
      for(const [width,height] of [[960,540],[390,844]]){
        await page.setViewportSize({width,height});
        await page.waitForFunction(()=>document.querySelector('.painting').clientWidth===innerWidth);
        if(shots){
          await page.waitForTimeout(600);
          await page.screenshot({path:shots+'/'+(width>height?'wide':'phone')+'/'+id+'.png'});
        }
      }
      console.log('ok offline',id);
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await page.evaluate(()=>{build(0);return SEL.querySelectorAll('.flight').length}),0);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
