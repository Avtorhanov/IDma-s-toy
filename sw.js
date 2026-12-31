/* Offline copy: fresh files from the network, the saved copy when there is no connection (or it is very slow). */
const C='igrushka-6';
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(C),html=await (await fetch('index.html',{cache:'no-cache'})).text();
  const list=[...html.matchAll(/(?:src|href)="((?!https?:|#|data:)[^"]+)"/g)].map(m=>m[1]);
  for(const name of ['faces','sky','garden','town','woods','coast','details'])list.push('assets/paint/'+name+'.webp');
  for(const name of 'night garden balloons bushes farm sea train winter space party'.split(' '))list.push('assets/scenes/'+name+'.webp');
  for(const name of ['swallow','fish','leaf','meteor','moth'])list.push('assets/scenes/'+name+'.svg');
  for(const name of ['moon','owl','fir0','fir1','fir2',...['star','house','cap'].flatMap(k=>[0,1,2,3,4].map(i=>k+i))])list.push('assets/night/'+name+'.webp');
  for(const name of 'balloon0 balloon1 balloon2 balloon3 balloon4 balloon5 bud0 bud1 bud2 bud3 shell0 shell1 shell2 shell3 saturn mars earth venus jupiter wagon0 wagon1 wagon2 wheel gift0 gift1 tree0 tree1 mushroom apple hay mill fir penguin bunny sun snowman flower rocket train cow fish cake'.split(' '))list.push('assets/toys/'+name+'.webp');
  /* one missing picture must not cancel the whole offline copy */
  await Promise.allSettled([...new Set(['./','index.html','fonts/nunito-cyrillic-wght-normal.woff2','fonts/nunito-latin-wght-normal.woff2',...list])].map(u=>c.add(new Request(u,{cache:'no-cache'}))));
  self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('igrushka-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),old=()=>c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&r.status===200&&!u.search)c.put(e.request,r.clone());return r});
    const slow=new Promise(r=>setTimeout(async()=>{const o=await old();if(o)r(o)},4000));
    try{return await Promise.race([net,slow])}catch(err){return (await old())||Response.error()}})())});
