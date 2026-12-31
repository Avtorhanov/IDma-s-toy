/* Plays the game like a child would: follows ST.gesture() of every step until the act is finished.
   node tests/play.mjs                         every act, both modes, phone portrait and landscape
   node tests/play.mjs sea                     one act
   node tests/play.mjs sea --mode=dev --view=phone-p --shots=/some/dir   with a screenshot of every step
   --any takes things in a random order.  --jobs=8 pages at once.  Views: phone-p phone-l small-p tablet-p tablet-l desktop */
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const require=createRequire(import.meta.url);
let pw;try{pw=require('playwright')}catch(e){const {execSync}=await import('child_process');pw=require(path.join(execSync('npm root -g').toString().trim(),'playwright'))}
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const VIEWS={'phone-p':[390,844],'phone-l':[844,390],'small-p':[320,568],'tablet-p':[768,1024],'tablet-l':[1024,768],desktop:[1440,900]};
const args=process.argv.slice(2),opt=(k,d)=>{const a=args.find(a=>a.startsWith('--'+k+'='));return a?a.split('=')[1]:d};
const only=args.filter(a=>!a.startsWith('--')),modes=opt('mode','dev,simple').split(','),views=opt('view','phone-p,phone-l').split(','),shots=opt('shots',''),any=args.includes('--any');
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});fs.createReadStream(f).pipe(r)}).listen(0);
const URL0=`http://localhost:${srv.address().port}/`;
const br=await pw.chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});let bad=0;const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function act(id,mode,view){const [width,height]=VIEWS[view],tag=`${id} ${mode} ${view}`,errs=[];
  const pg=await br.newPage({viewport:{width,height},serviceWorkers:'block'});pg.on('pageerror',e=>errs.push(e.message));
  pg.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))errs.push(m.text())});
  await pg.goto(`${URL0}?act=${id}&mode=${mode}&mute=1`);const t0=Date.now();let last=-1,seen=0,steps=0,off=0,since=Date.now(),snapped=false,touched=false,fail='';
  for(;;){const s=await pg.evaluate(()=>{if(!SC)return null;const g=!busy&&ST&&ST.gesture&&!ST.lock?ST.gesture():null;return{ix:stageIx,n:stages.length,g,noGesture:!!ST&&!ST.gesture,won:won.has(SC.id),id:SC.id}});
    if(!s){fail='did not start';break}if(s.won||s.id!==id){if(s.won&&shots)await wait(900),await pg.screenshot({path:path.join(shots,`${id}-${mode}-${view}-finale.png`)});break}
    if(s.ix!==last){last=s.ix;since=Date.now();steps=s.n;snapped=false}
    if(s.noGesture){fail=`step ${s.ix}: no gesture()`;break}
    if(Date.now()-since>60000){fail=`stuck on step ${s.ix}`;break}
    if(!s.g){await wait(120);continue}
    if(!snapped&&shots){snapped=true;await wait(1200);await pg.screenshot({path:path.join(shots,`${id}-${mode}-${view}-${s.ix}.png`)});continue}
    /* --any: first touch some other thing, as a child would; it must become the one on offer */
    if(any&&s.g.t==='drag'&&!touched){touched=true;const o=await pg.evaluate(()=>{const q=[...document.querySelectorAll('#stage .dragit:not(.cur)')];return q.length?box(pick(q)._k):null});if(o){await pg.mouse.click(...o);await wait(700);continue}}
    touched=false;const P=s.g.t==='drag'?s.g.pts:[[s.g.x,s.g.y]];
    const out=P.some(([x,y])=>!(x>=0&&y>=0&&x<=width&&y<=height));if(out&&Date.now()-since<2500){await wait(150);continue} /* still flying in */
    for(const [x,y] of P)if(!(x>=0&&y>=0&&x<=width&&y<=height)){off++;if(off<4)errs.push(`step ${s.ix}: target off screen ${x|0},${y|0}`)}
    const [x,y]=P[0];await pg.mouse.move(x,y);await pg.mouse.down();
    if(s.g.t==='hold')await wait((s.g.ms||1500)+300);
    if(s.g.t==='drag')for(const [a,b] of P.slice(1))await pg.mouse.move(a,b,{steps:8});
    await pg.mouse.up();seen++;await wait(200)}
  await pg.close();if(fail)errs.unshift(fail);if(errs.length)bad++;
  console.log(`${errs.length?'FAIL':'ok  '} ${tag}: ${steps} steps, ${seen} gestures, ${((Date.now()-t0)/1000).toFixed(0)}s${errs.length?'\n     '+[...new Set(errs)].slice(0,6).join('\n     '):''}`)}
if(shots)fs.mkdirSync(shots,{recursive:true});
let ids=only;if(!ids.length){const pg=await br.newPage();await pg.goto(URL0);ids=await pg.evaluate(()=>SCENES.map(s=>s.id));await pg.close()}
const jobs=[];for(const id of ids)for(const m of modes)for(const v of views)jobs.push([id,m,v]);
await Promise.all(Array.from({length:+opt('jobs',8)},async()=>{while(jobs.length)await act(...jobs.shift())}));
await br.close();srv.close();process.exit(bad?1:0);
