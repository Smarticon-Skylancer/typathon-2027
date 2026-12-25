// Organizer dashboard, podium, CSV export and player mirror
// Classic script: shares globals with the other files in js/. Load order is set in index.html.
let autoPod=0;const avg=p=>p.rc?Math.round(p.wsum/p.rc):0,standings=()=>[...S.players].sort((a,b)=>b.score-a.score||avg(b)-avg(a));
function renderOrg(){if(!isHost)return;const ps=[...S.players],t=S.text||'';
 $('ostat').textContent=({lobby:'Lobby',countdown:'Starting in '+S.cd,racing:'Race in progress',finished:'Round finished'})[S.status]+` · Round ${S.round} of ${S.rounds} · ${ps.length} players`;
 $('cards').innerHTML=ps.sort((a,b)=>b.pos-a.pos).map(p=>{const a=Math.max(0,p.pos-26);
  return `<div class=pc data-id="${p.id}" style="${p.out||p.off?'opacity:.55':''}"><b>${esc(p.name)}</b> ${p.done?'🏁 #'+p.rank:''}${p.off?' (offline)':''}${p.out?' (out)':''}<div class=bar><i style="width:${t?Math.round(p.pos/t.length*100):0}%"></i></div>
  <small>${p.wpm} WPM · ${p.acc}% accuracy · ${p.score} pts</small><div class=mir><span class=d>${esc(t.slice(a,p.pos))}</span><span class=c>${esc(t[p.pos]||' ')}</span>${esc(t.slice(p.pos+1,p.pos+22))}</div></div>`}).join('');
 if(S.status=='finished'&&S.round>=S.rounds&&autoPod!=S.round){autoPod=S.round;openPodium()}
 if(!$('podium').hidden)renderPodium();if(mirrorId&&!$('mirror').hidden)renderMirror()}
function openPodium(){$('podium').hidden=false;renderPodium()}
function renderPodium(){const st=standings(),top=st.slice(0,3);
 $('pdm').innerHTML='<div class=pod>'+[1,0,2].map(i=>top[i]?`<div class="step s${i}"><b>${['🥇','🥈','🥉'][i]}</b><div>${esc(top[i].name)}</div><small>${top[i].score} pts · ${avg(top[i])} WPM</small></div>`:'').join('')+'</div>';
 $('ptab').innerHTML=`<table><tr><th>#<th>Name<th>Points<th>Avg WPM<th>Rounds</tr>${st.map((p,i)=>`<tr><td>${i+1}<td>${esc(p.name)}${p.out?' (out)':''}<td>${p.score}<td>${avg(p)}<td>${p.rc}</tr>`).join('')}</table>`}
function exportCSV(){const q=v=>{let s=String(v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 const r=[['Round','Rank','Name','WPM','Accuracy %','Points']];(S.hist||[]).forEach(x=>x.rows.forEach(w=>r.push([x.round,w.rank||'DNF',w.name,w.wpm,w.acc,w.pts])));
 r.push([]);r.push(['Overall','Position','Name','Total points','Average WPM','Rounds']);standings().forEach((p,i)=>r.push(['',i+1,p.name,p.score,avg(p),p.rc]));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([r.map(x=>x.map(q).join(',')).join('\n')],{type:'text/csv'}));a.download='nacos-fubk-typathon-results.csv';a.click()}
let mirrorId=null;
function openMirror(id){mirrorId=id;$('mirror').hidden=false;renderMirror()}
function stepMirror(d){const ps=S.players;if(!ps.length)return;const i=ps.findIndex(p=>p.id==mirrorId);mirrorId=ps[(i+d+ps.length)%ps.length].id;renderMirror()}
function renderMirror(){const p=S.players.find(x=>x.id==mirrorId);if(!p){$('mname').textContent='Player left';return}
 const t=S.text||'';$('mname').textContent=p.name+(p.done?' 🏁 #'+p.rank:'');
 $('mstat').textContent=`${p.wpm} WPM · ${p.acc}% accuracy · ${t?Math.round(p.pos/t.length*100):0}%`;
 $('mtext').innerHTML=`<span class=d>${esc(t.slice(0,p.pos))}</span><span class="c${p.bad?' e':''}">${esc(t[p.pos]||'')}</span>${esc(t.slice(p.pos+1))}`;
 mark(t[p.pos],p.bad,$('mkb'))}
$('cards').onclick=e=>{const c=e.target.closest('.pc');if(c)openMirror(c.dataset.id)};
$('px').onclick=()=>{$('podium').hidden=true;if(document.fullscreenElement)document.exitFullscreen()};
$('pfs').onclick=()=>$('podium').requestFullscreen&&$('podium').requestFullscreen();
$('mx').onclick=()=>{$('mirror').hidden=true;mirrorId=null;if(document.fullscreenElement)document.exitFullscreen()};
$('mfs').onclick=()=>$('mirror').requestFullscreen&&$('mirror').requestFullscreen();
$('mprev').onclick=()=>stepMirror(-1);$('mnext').onclick=()=>stepMirror(1);
