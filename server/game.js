// Typathon game state: players, rounds, scoring, elimination. Knows nothing about HTTP.
const crypto=require('crypto');
const cfg=require('./config'),ws=require('./websocket');

const PIN=String(1000+crypto.randomInt(9000));
const sockets=new Set(),owner={}; // owner[playerId] = the player's current socket
let S,P={}; // S = round state, P = players by id

function fresh(){
  if(S)clearInterval(S.iv);
  S={status:'lobby',text:'',cd:0,fin:0,iv:null,round:0,rounds:3,hist:[],scored:0,t0:0};
}
fresh();

const avg=p=>p.rc?p.wsum/p.rc:0;
const racers=()=>Object.values(P).filter(p=>!p.out);
const newPlayer=name=>({name:String(name||'Player').slice(0,cfg.MAX_NAME),pos:0,wpm:0,acc:100,done:0,rank:0,bad:'',score:0,wsum:0,rc:0,off:0,out:0});

// hostView=true also includes the per-round history (used for the CSV export).
function view(hostView){
  return JSON.stringify({t:'state',status:S.status,text:S.text,cd:S.cd,round:S.round,rounds:S.rounds,
    el:S.status=='racing'?Date.now()-S.t0:0,hist:hostView?S.hist:undefined,
    players:Object.entries(P).map(([id,p])=>({id,...p}))});
}
function broadcast(){
  const a=view(false),b=view(true);
  sockets.forEach(s=>ws.sendRaw(s,s.host?b:a));
}
function resetPlayers(){
  S.fin=0;
  Object.values(P).forEach(p=>Object.assign(p,{pos:0,wpm:0,acc:100,done:0,rank:0,bad:''}));
}
function endRound(){
  if(S.scored)return;
  S.scored=1;S.status='finished';
  const rows=racers().sort((a,b)=>(b.done-a.done)||(a.rank-b.rank)||(b.pos-a.pos)).map(p=>{
    const pts=p.done?(cfg.POINTS[p.rank-1]||cfg.POINTS[cfg.POINTS.length-1]):0;
    p.score+=pts;p.wsum+=p.wpm;p.rc++;
    return{name:p.name,rank:p.done?p.rank:0,wpm:p.wpm,acc:p.acc,pts};
  });
  S.hist.push({round:S.round,rows});
  broadcast();
}

const handlers={
  join(s,m){
    const id=String(m.tok||crypto.randomUUID()).replace(/[^\w-]/g,'').slice(0,40)||crypto.randomUUID();
    s.id=id;owner[id]=s;
    if(P[id]){P[id].off=0;P[id].name=String(m.name||P[id].name).slice(0,cfg.MAX_NAME)} // reconnect keeps score and progress
    else P[id]=newPlayer(m.name);
    ws.send(s,{t:'you',id});broadcast();
  },
  host(s,m){
    if(m.pin===PIN){s.host=true;ws.send(s,{t:'hosted'});ws.sendRaw(s,view(true))}
    else ws.send(s,{t:'badpin'});
  },
  prog(s,m){
    const p=P[s.id];
    if(!p||S.status!='racing'||p.done||p.out)return;
    Object.assign(p,{pos:Math.min(+m.pos||0,S.text.length),wpm:+m.wpm||0,acc:+m.acc||0,bad:String(m.bad||'').slice(0,1)});
    if(m.done){p.done=1;p.rank=++S.fin}
    if(racers().filter(q=>!q.off).every(q=>q.done))endRound();else broadcast();
  }
};
const hostHandlers={
  start(m){
    if(S.status!='lobby'&&S.status!='finished')return;
    clearInterval(S.iv);
    S.text=String(m.text||'').slice(0,cfg.MAX_TEXT);
    S.rounds=Math.min(cfg.MAX_ROUNDS,Math.max(1,+m.rounds||S.rounds));
    S.round++;S.scored=0;resetPlayers();
    S.status='countdown';S.cd=cfg.COUNTDOWN_SECONDS;broadcast();
    S.iv=setInterval(()=>{S.cd--;if(S.cd<=0){clearInterval(S.iv);S.status='racing';S.t0=Date.now()}broadcast()},1000);
  },
  reset(){
    clearInterval(S.iv);
    if(S.status=='countdown')S.round--;
    if(S.status=='racing')endRound();
    S.status='lobby';S.text='';resetPlayers();broadcast();
  },
  end(){if(S.status=='racing')endRound()},
  cut(m){ // keep the top N by points (ties: average WPM); everyone else is out
    const n=Math.max(1,+m.n||1);
    Object.values(P).filter(p=>!p.out).sort((a,b)=>b.score-a.score||avg(b)-avg(a)).slice(n).forEach(p=>p.out=1);
    broadcast();
  },
  clear(){ // new event: keep players, wipe scores and history
    const keep=P;fresh();
    Object.values(keep).forEach(p=>Object.assign(p,{score:0,wsum:0,rc:0,out:0}));
    resetPlayers();broadcast();
  }
};

function message(s,m){
  if(!m||typeof m!='object')return;
  if(handlers[m.t])return handlers[m.t](s,m);
  if(s.host&&hostHandlers[m.t])hostHandlers[m.t](m);
}
function connect(s){sockets.add(s)}
function disconnect(s){
  sockets.delete(s);
  if(s.id&&owner[s.id]===s&&P[s.id]){P[s.id].off=1;broadcast()} // keep the player so they can reconnect
}
module.exports={PIN,connect,message,disconnect};
