// Player name gate
// Classic script: shares globals with the other files in js/. Load order is set in index.html.
function gate(){$('gate').hidden=!!name;$('who').textContent=name}
$('go').onclick=()=>{const v=$('nm').value.trim().slice(0,16);if(!v)return;name=v;ls('tt_name',v);gate()};
$('nm').onkeydown=e=>{if(e.key=='Enter')$('go').click()};
$('chg').onclick=()=>{name='';$('nm').value='';gate()};
