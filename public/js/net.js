// WebSocket client for the Typathon (player side)
// Classic script: shares globals with the other files in js/. Load order is set in index.html.
function connect(){if(ws&&ws.readyState<2)return;
 if(location.protocol=='file:'||!location.host){const t='Multiplayer needs the Typathon server. Run "node server.js" on the organizer laptop and open its address.';$('net').textContent=$('onet').textContent=t;return}
 ws=new WebSocket('ws://'+location.host);
 ws.onopen=()=>{$('net').textContent=$('onet').textContent='Connected to the Typathon server.';const pn=ss('tt_pin');if(pn)sendj({t:'host',pin:pn});if(joined)join()};
 ws.onclose=()=>{$('net').textContent=$('onet').textContent='Disconnected. Reconnecting...';setTimeout(connect,2000)};
 ws.onmessage=e=>net(JSON.parse(e.data))}
const sendj=o=>ws&&ws.readyState==1&&ws.send(JSON.stringify(o));
function join(){joined=true;ss('tt_j','1');sendj({t:'join',name,tok})}
$('join').onclick=()=>{if(!name)return gate();join();$('msg').textContent='Joined. Waiting for the organizer to start.'};
$('opin').onclick=()=>{ss('tt_pin',$('pin').value.trim());sendj({t:'host',pin:$('pin').value.trim()})};
$('ostart').onclick=()=>sendj({t:'start',text:mk(+$('olevel').value),rounds:+$('orounds').value});
$('ocutb').onclick=()=>confirm('Eliminate everyone outside the top '+$('ocut').value+'?')&&sendj({t:'cut',n:+$('ocut').value});
$('oclear').onclick=()=>confirm('Clear all scores and start a new event?')&&sendj({t:'clear'});
$('opod').onclick=()=>openPodium();$('ocsv').onclick=()=>exportCSV();
$('oend').onclick=()=>sendj({t:'end'});$('oreset').onclick=()=>sendj({t:'reset'});
function net(m){if(m.t=='you')myId=m.id;
 else if(m.t=='hosted'){isHost=true;$('pinbox').hidden=true;$('dash').hidden=false}
 else if(m.t=='badpin'){ss('tt_pin','');$('onet').textContent='Wrong PIN. Check the server window.'}
 else if(m.t=='state'){S=m;renderOrg();if(joined&&tab=='typa')lobbyState()}}
function lobbyState(){$('lobby').textContent=S.players.length+' player(s) in the lobby';
 const me=S.players.find(p=>p.id==myId);
 if(me&&me.out){if(R)stop();$('msg').textContent='You are out of this Typathon. Watch the projector and cheer on the finalists!'}
 else if(S.status=='countdown'){if(!R||R.mode!='typa'||R.text!=S.text){begin('typa',S.text);R.active=false}$('msg').textContent='Get ready... '+S.cd}
 else if(S.status=='racing'&&(!R||R.mode!='typa')&&me&&me.pos>0&&!me.done){begin('typa',S.text);Object.assign(R,{started:1,active:true,pos:me.pos,hits:me.pos,keys:Math.round(me.pos/Math.max(me.acc,1)*100),t0:Date.now()-S.el});txt();mark(S.text[R.pos]);$('msg').textContent='Reconnected. Keep typing!'}
 else if(S.status=='racing'&&R&&R.mode=='typa'&&!R.started&&!R.done){R.started=R.active=true;R.t0=Date.now();$('msg').textContent='Go!';$('in').focus()}
 else if(S.status=='finished'&&R&&R.mode=='typa'){if(!R.done){R.active=false;R.done=1;sendj({t:'prog',pos:R.pos,wpm:R.wpm,acc:R.acc||0,done:1})}
  if(me&&me.done){const pos=[...S.players].sort((a,b)=>b.score-a.score).findIndex(p=>p.id==myId)+1;$('msg').textContent=`Round ${S.round}: #${me.rank}, ${me.wpm} WPM, ${me.acc}% accuracy. Total ${me.score} pts, position ${pos} of ${S.players.length}.`}}
 else if(S.status=='lobby'&&R&&R.mode=='typa'){stop();$('msg').textContent='Waiting for the organizer to start the next race.'}}
