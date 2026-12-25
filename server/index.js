// NACOS FUBK Typathon server: serves the game from /public and relays race progress over WebSocket.
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const {PORT}=require('./config'),ws=require('./websocket'),game=require('./game');

const ROOT=path.join(__dirname,'..','public');
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.ico':'image/x-icon','.png':'image/png'};

const server=http.createServer((req,res)=>{
  let p;
  try{p=decodeURIComponent(new URL(req.url,'http://x').pathname)}catch(e){res.writeHead(400);return res.end('Bad request')}
  if(p.endsWith('/'))p+='index.html';
  const file=path.normalize(path.join(ROOT,p));
  if(!file.startsWith(ROOT)){res.writeHead(403);return res.end('Forbidden')}
  fs.readFile(file,(err,body)=>{
    if(err){res.writeHead(404);return res.end('Not found')}
    res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream'});res.end(body);
  });
});
server.on('upgrade',(req,socket)=>ws.accept(req,socket,{onOpen:game.connect,onMessage:game.message,onClose:game.disconnect}));

server.listen(PORT,'0.0.0.0',()=>{
  console.log('\nNACOS FUBK TYPATHON SERVER RUNNING\nOrganizer PIN: '+game.PIN+'\nPlayers open one of these on the same wifi:');
  Object.values(os.networkInterfaces()).flat().filter(i=>i&&i.family=='IPv4'&&!i.internal)
    .forEach(i=>console.log('  http://'+i.address+':'+PORT));
  console.log('\nOn this computer you can also use http://localhost:'+PORT);
});
