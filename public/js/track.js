// Canvas race track, car drawing and the animation loop
// Classic script: shares globals with the other files in js/. Load order is set in index.html.
function car(c,x,y,col,label,me){c.save();c.translate(x,y);
 c.fillStyle='#0007';c.beginPath();c.roundRect(2,6,64,26,8);c.fill();
 c.fillStyle='#111';[[10,0],[44,0],[10,26],[44,26]].forEach(([a,b])=>c.fillRect(a,b,14,6));
 c.fillStyle=col;c.beginPath();c.roundRect(0,3,68,26,9);c.fill();
 c.fillStyle='#0a1418cc';c.beginPath();c.roundRect(24,6,22,20,4);c.fill();
 c.fillStyle=col;c.beginPath();c.roundRect(28,8,13,16,3);c.fill();
 c.fillStyle='#fff';c.fillRect(63,6,5,6);c.fillRect(63,20,5,6);c.fillStyle='#f33';c.fillRect(0,6,3,6);c.fillRect(0,20,3,6);
 c.fillStyle='#fff';c.font='bold 11px system-ui';c.fillText((me?'▶ ':'')+label,0,-3);c.restore()}
function draw(cv,rs,sc,lh){const W=760,H=Math.max(rs.length,2)*lh+16;
 if(cv.height!=H*2||cv.width!=W*2){cv.width=W*2;cv.height=H*2}
 const c=cv.getContext('2d');c.setTransform(2,0,0,2,0,0);
 c.fillStyle='#2b343a';c.fillRect(0,0,W,H);c.fillStyle='#ffd23f';c.fillRect(0,0,W,6);c.fillRect(0,H-6,W,6);
 c.fillStyle='#ffffff66';for(let i=1;i<rs.length;i++)for(let x=-(sc%60);x<W;x+=60)c.fillRect(x,8+i*lh-1,30,3);
 for(let y=8;y<H-8;y+=10)for(let k=0;k<2;k++){c.fillStyle=((y/10+k)%2)?'#fff':'#000';c.fillRect(W-24+k*10,y,10,10)}
 rs.forEach((r,i)=>car(c,10+(W-120)*r.p,8+i*lh+(lh-32)/2+4,r.col,r.name,r.me))}
let sc=0,last=performance.now();
function loop(now){const dt=now-last;last=now;
 if(tab=='org'){if(isHost){const ps=S.players||[];sc+=S.status=='racing'?dt*.25:0;
  draw($('ocv'),ps.map((p,i)=>({name:p.name,col:COL[i%10],p:S.text?p.pos/S.text.length:0})),sc,44);if(mirrorId&&!$('mirror').hidden)draw($('mcv'),ps.map((p,i)=>({name:p.name,col:COL[i%10],me:p.id==mirrorId,p:S.text?p.pos/S.text.length:0})),sc,44)}}
 else if(R){const min=R.t0&&R.active?(Date.now()-R.t0)/60000:0,L=R.text.length,rs=[{name,col:COL[0],me:1,p:R.pos/L}];
  if(R.mode=='typa')(S.players||[]).filter(p=>p.id!=myId).forEach((p,i)=>rs.push({name:p.name,col:COL[(i+1)%10],p:p.pos/L}));
  else R.bots.forEach(b=>{const p=Math.min(1,b.wpm*5*min/L);rs.push({name:b.name,col:b.col,p});if(p>=1&&!R.fin.includes(b.name))R.fin.push(b.name)});
  sc+=R.active&&R.t0?dt*(.1+(R.wpm||0)*.006):0;draw($('cv'),rs,sc,52)}
 else draw($('cv'),[{name,col:COL[0],me:1,p:0},{name:'Musa',col:COL[1],p:0},{name:'Ada',col:COL[2],p:0},{name:'Tobi',col:COL[3],p:0}],0,52);
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
