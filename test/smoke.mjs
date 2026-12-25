// Smoke test: starts the server, plays two rounds with simulated players. Needs Node 22+ (built-in WebSocket).
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
const PORT=4310,wait=ms=>new Promise(r=>setTimeout(r,ms));
const srv=spawn('node',['server/index.js'],{env:{...process.env,PORT}});
let log='';srv.stdout.on('data',d=>log+=d);
await wait(800);
const PIN=log.match(/PIN: (\d+)/)[1];
const open=()=>new Promise(r=>{const w=new WebSocket('ws://localhost:'+PORT);w.last={};w.onmessage=e=>{const m=JSON.parse(e.data);if(m.t=='state')w.last=m};w.onopen=()=>r(w)});
const send=(w,o)=>w.send(JSON.stringify(o));
try{
  const host=await open(),ada=await open(),bo=await open();
  send(host,{t:'host',pin:PIN});send(ada,{t:'join',name:'Ada',tok:'ta'});send(bo,{t:'join',name:'Bo',tok:'tb'});await wait(200);
  assert.equal(host.last.players.length,2,'two players joined');
  send(host,{t:'start',text:'hello world',rounds:2});await wait(4500);
  assert.equal(host.last.status,'racing','race started after countdown');
  send(ada,{t:'prog',pos:5,wpm:40,acc:98});ada.close();await wait(200);
  const ada2=await open();send(ada2,{t:'join',name:'Ada',tok:'ta'});await wait(200);
  const a=host.last.players.find(p=>p.id=='ta');
  assert.equal(a.pos,5,'reconnect keeps progress');assert.equal(a.off,0,'reconnected player is online');
  send(bo,{t:'prog',pos:11,wpm:55,acc:100,done:1});send(ada2,{t:'prog',pos:11,wpm:40,acc:98,done:1});await wait(300);
  assert.equal(host.last.status,'finished','round ends when everyone finishes');
  const score=n=>host.last.players.find(p=>p.name==n).score;
  assert.equal(score('Bo'),10);assert.equal(score('Ada'),8);
  assert.equal(host.last.hist.length,1,'round history recorded');
  send(host,{t:'cut',n:1});await wait(200);
  assert.equal(host.last.players.find(p=>p.name=='Ada').out,1,'bottom player eliminated');
  assert.equal(ada2.last.hist,undefined,'players do not receive host-only history');
  console.log('All smoke tests passed.');
}catch(e){console.error('FAILED:',e.message);process.exitCode=1}
finally{srv.kill();setTimeout(()=>process.exit(),100)}
