// Mode tabs (Practice, Daily, Typathon, Organizer)
// Classic script: shares globals with the other files in js/. Load order is set in index.html.
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>show(b.dataset.t));
function show(t){tab=t;stop();['solo','daily','typa','org'].forEach(x=>$('p-'+x).hidden=x!=t);
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));
 $('race').hidden=t=='org';if(t=='typa'||t=='org')connect();if(t=='daily')renderDaily();
 $('msg').textContent=t=='typa'?'Join, then wait for the organizer to start.':'Press start when you are ready.'}
$('start').onclick=()=>{if(!name)return gate();begin('solo',mk(+$('level').value),bots(+$('diff').value));$('msg').textContent='Type the highlighted letters. The race starts on your first key.'};
