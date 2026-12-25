// Daily goal and streak
// Classic script: shares globals with the other files in js/. Load order is set in index.html.
const today=()=>new Date().toLocaleDateString('en-CA');
function dget(){let d={};try{d=JSON.parse(ls('tt_daily')||'{}')}catch(e){}d=Object.assign({streak:0,last:'',day:'',w:[],hist:[]},d);if(d.day!=today()){d.day=today();d.w=[]}return d}
function dailyDone(wpm){const d=dget();if(d.w.length>=3)return '';d.w.push(wpm);let m='';
 if(d.w.length==3){const y=new Date(Date.now()-864e5).toLocaleDateString('en-CA'),avg=Math.round(d.w.reduce((a,b)=>a+b)/3);
  d.streak=d.last==y?d.streak+1:1;d.last=today();d.hist.push({d:today(),a:avg});d.hist=d.hist.slice(-7);
  m=` Daily goal complete! Today's average: ${avg} WPM. Streak: ${d.streak} day${d.streak>1?'s':''}.`}
 ls('tt_daily',JSON.stringify(d));return m}
function renderDaily(){const d=dget(),n=d.w.length,L=['Home row','Common words','Sentences'];
 $('stk').textContent='🔥 '+d.streak;
 $('dinfo').innerHTML=`<b>Today's goal: 3 lessons</b> ${L.map((l,i)=>`<span class="chip ${i<n?'ok':''}">${i<n?'✓ '+d.w[i]+' WPM':l}</span>`).join(' ')}
 <div style="margin-top:6px">${n>=3?`Goal complete. Today's average: <b>${Math.round(d.w.reduce((a,b)=>a+b)/3)} WPM</b>.`:`Next: lesson ${n+1}, ${L[n]}.`}</div>
 <div style="margin-top:6px;opacity:.8">Streak: <b>${d.streak}</b> days. Daily averages: ${d.hist.length?d.hist.map(h=>`${h.d.slice(5)}: ${h.a}`).join(' | '):'none yet'}</div>`;
 $('dstart').hidden=n>=3}
$('dstart').onclick=()=>{if(!name)return gate();const n=dget().w.length;if(n>=3)return;begin('daily',mk(n),bots(22));$('msg').textContent=`Lesson ${n+1} of 3. The race starts on your first key.`};
