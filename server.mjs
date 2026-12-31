// Optional server for the two-player night level. No accounts or persistent data.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {randomBytes} from 'node:crypto';

const rooms=new Map();
const types={html:'text/html',css:'text/css',js:'text/javascript',woff2:'font/woff2',png:'image/png',svg:'image/svg+xml',webp:'image/webp',webmanifest:'application/manifest+json'};
const token=()=>randomBytes(16).toString('hex');
const expire=()=>{for(const [id,r] of rooms)if(Date.now()-r.last>600000)rooms.delete(id)};
setInterval(expire,60000).unref();

// Keep at most one waiting request per player. Taps and presence changes
// wake both clients immediately, including when a second phone joins.
function changed(room){
  room.version++;
  for(const respond of room.waiting.values())respond();
}
function sync(req,res){
  const send=(status,data={})=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
  if(req.method!=='POST'||req.headers['content-type']!=='application/json')return send(405);
  let body='';
  req.on('data',chunk=>{
    body+=chunk;
    if(body.length>1024)req.destroy();
  });
  req.on('end',()=>{
    let msg;
    try{msg=JSON.parse(body)}catch{return send(400)}
    if(!msg||typeof msg!=='object')return send(400);
    const {create,room,player,step,target,leave}=msg;
    if(create){
      if(rooms.size>=500)return send(503);
      const id=token();
      rooms.set(id,{round:1,version:0,waiting:new Map(),events:[],players:new Map(),last:Date.now()});
      return send(201,{room:id});
    }
    const r=rooms.get(room);
    if(!r)return send(404);
    if(typeof player!=='string'||!/^[a-f0-9]{32}$/.test(player))return send(400);
    const now=Date.now();
    for(const [id,time] of r.players)if(now-time>20000){r.players.delete(id);changed(r)}
    if(leave){if(r.players.delete(player))changed(r);return send(200)}
    if(!r.players.has(player)&&r.players.size>=2)return send(409);
    const joined=!r.players.has(player);
    r.players.set(player,now);
    if(joined)changed(r);
    if(msg.replay&&msg.round===r.round&&r.events.length===15){
      r.round++;
      r.events=[];
      changed(r);
    }
    r.last=now;
    // Each of the three steps has five unique targets. Reject stale taps.
    if(msg.round===r.round&&Number.isInteger(target)&&target>=0&&target<5&&step<3&&
       step===Math.floor(r.events.length/5)&&!r.events.slice(step*5).includes(target)){
      r.events.push(target);
      changed(r);
    }
    const respond=()=>{
      cleanup();
      send(200,{round:r.round,version:r.version,events:r.events,online:r.players.size});
    };
    let timer;
    function cleanup(){
      clearTimeout(timer);
      if(r.waiting.get(player)===respond)r.waiting.delete(player);
    }
    if(msg.waitFor!==r.version)return respond();
    r.waiting.get(player)?.();
    r.waiting.set(player,respond);
    timer=setTimeout(respond,4500);
    res.on('close',cleanup);
  });
}
createServer(async(req,res)=>{
  const path=req.url.split('?')[0];
  if(path==='/api/night')return sync(req,res);
  const file=path==='/'?'/index.html':path;
  const type=types[file.split('.').pop()];
  if(req.method==='GET'&&type&&/^\/(?:(?:js|css|fonts|assets)(?:\/[\w-]+)*\/)?[\w-]+\.\w+$/.test(file)){
    try{
      let data=await readFile(new URL('.'+file,import.meta.url));
      if(file==='/index.html')data=data.toString().replace('<html ','<html data-rooms ');
      res.writeHead(200,{'Content-Type':type});
      return res.end(data);
    }catch{}
  }
  res.writeHead(404);res.end();
}).listen(Number(process.env.PORT||3000),'0.0.0.0');
