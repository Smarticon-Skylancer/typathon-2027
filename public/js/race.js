// Typing engine: input handling and finishing a race
// Classic script: shares globals with the other files in js/. Load order is set in index.html.
function txt(err){const t=R.text,p=R.pos;$('text').innerHTML=`<span class=d>${esc(t.slice(0,p))}</span><span class="c${err?' e':''}">${esc(t[p]||'')}</span>${esc(t.slice(p+1))}`}
function begin(mode,text,bots){R={mode,text,pos:0,hits:0,keys:0,t0:0,active:true,bots:bots||[],fin:[],wpm:0};
 $('in').disabled=false;$('in').value='';$('in').focus();$('wpm').textContent=0;$('acc').textContent=100;txt();mark(text[0])}
function stop(){R=null;$('in').disabled=true;$('text').textContent='';mark()}
function bots(w){return[['Musa',COL[1],.8],['Ada',COL[2],1],['Tobi',COL[3],1.2]].map(b=>({name:b[0],col:b[1],wpm:w*b[2]}))}
$('in').oninput=e=>{const v=e.target.value;e.target.value='';if(!R||!R.active||e.inputType=='insertFromPaste')return;
 for(const ch of v){if(!R.t0)R.t0=Date.now();R.keys++;const ok=ch===R.text[R.pos];if(ok){R.hits++;R.pos++}
  const min=(Date.now()-R.t0)/60000;R.wpm=min>.01?Math.round(R.pos/5/min):0;R.acc=Math.round(R.hits/R.keys*100);
  $('wpm').textContent=R.wpm;$('acc').textContent=R.acc;mark(R.text[R.pos],ok?null:ch);txt(!ok);
  if(R.mode=='typa'&&ws)ws.send(JSON.stringify({t:'prog',pos:R.pos,wpm:R.wpm,acc:R.acc,bad:ok?'':ch}));
  if(R.pos==R.text.length)return finish()}};
function finish(){if(!R||R.done)return;R.done=1;R.active=false;
 const wpm=Math.round(R.pos/5/((Date.now()-R.t0)/60000))||0,acc=Math.round(R.hits/Math.max(R.keys,1)*100);$('wpm').textContent=wpm;
 if(R.mode=='typa'){ws.send(JSON.stringify({t:'prog',pos:R.pos,wpm,acc,done:1}));$('msg').textContent=`Finished at ${wpm} WPM. Waiting for the results...`;return}
 let m=(['You won! ','2nd place. ','3rd place. ','Last place. '][R.fin.length]||'')+`${wpm} WPM at ${acc}% accuracy.`;
 if(R.mode=='solo'&&acc>=90&&wpm>best){best=wpm;ls('tt_best',best);$('best').textContent=best}
 if(R.mode=='daily')m+=dailyDone(wpm);$('msg').textContent=m;if(R.mode=='daily')renderDaily()}
