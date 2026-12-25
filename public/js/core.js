// Shared helpers, storage and global state
// Classic script: shares globals with the other files in js/. Load order is set in index.html.
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){}};
const COL=['#ffd23f','#5cc8ff','#ff8fab','#9be564','#ff9f43','#b38cff','#2ed1b2','#ff5d5d','#7aa2ff','#f1f1f1'];
const ss=(k,v)=>{try{return v===undefined?sessionStorage.getItem(k):sessionStorage.setItem(k,v)}catch(e){}};
const tok=(()=>{let t=ss('tt_tok');if(!t){t=Math.random().toString(36).slice(2)+Date.now().toString(36);ss('tt_tok',t)}return t})();
let name=ls('tt_name')||'',tab='solo',R=null,best=+ls('tt_best')||0,ws,S={players:[],status:'lobby'},myId=null,joined=ss('tt_j')=='1',isHost=false;
$('best').textContent=best;
