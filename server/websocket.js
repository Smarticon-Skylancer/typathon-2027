// Minimal WebSocket (RFC 6455) implementation: text frames only, no dependencies.
const crypto=require('crypto');
const GUID='258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

function sendRaw(socket,str){
  const body=Buffer.from(str);let head;
  if(body.length<126)head=Buffer.from([0x81,body.length]);
  else if(body.length<65536){head=Buffer.alloc(4);head[0]=0x81;head[1]=126;head.writeUInt16BE(body.length,2)}
  else{head=Buffer.alloc(10);head[0]=0x81;head[1]=127;head.writeBigUInt64BE(BigInt(body.length),2)}
  try{socket.write(Buffer.concat([head,body]))}catch(e){}
}
const send=(socket,obj)=>sendRaw(socket,JSON.stringify(obj));

function parse(socket,chunk,onMessage){
  socket.buf=Buffer.concat([socket.buf||Buffer.alloc(0),chunk]);
  while(socket.buf.length>=2){
    const op=socket.buf[0]&15;let len=socket.buf[1]&127,off=2;
    if(len==126){if(socket.buf.length<4)return;len=socket.buf.readUInt16BE(2);off=4}
    else if(len==127){if(socket.buf.length<10)return;len=Number(socket.buf.readBigUInt64BE(2));off=10}
    if(socket.buf.length<off+4+len)return;
    const mask=socket.buf.slice(off,off+4),data=Buffer.from(socket.buf.slice(off+4,off+4+len));
    for(let i=0;i<len;i++)data[i]^=mask[i&3];
    socket.buf=socket.buf.slice(off+4+len);
    if(op==8)return socket.end();
    if(op==1)try{onMessage(socket,JSON.parse(data.toString()))}catch(e){}
  }
}

// Completes the handshake and wires the socket to the given handlers.
function accept(req,socket,{onOpen,onMessage,onClose}){
  const key=req.headers['sec-websocket-key'];
  if(!key){socket.destroy();return}
  const accept=crypto.createHash('sha1').update(key+GUID).digest('base64');
  socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+accept+'\r\n\r\n');
  socket.on('data',d=>parse(socket,d,onMessage));
  socket.on('error',()=>{});
  socket.on('close',()=>onClose(socket));
  onOpen(socket);
}
module.exports={accept,send,sendRaw};
