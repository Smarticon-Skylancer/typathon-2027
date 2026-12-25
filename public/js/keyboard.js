// On-screen keyboard and key highlighting
// Classic script: shares globals with the other files in js/. Load order is set in index.html.
const FM={};'1qaz|2wsx|3edc|4rfv5tgb|6yhn7ujm|8ik,|9ol.|0p;\'-/'.split('|').forEach((s,i)=>[...s].forEach(c=>FM[c]=i));FM[' ']=8;
const rows=['1234567890-','qwertyuiop','asdfghjkl;\'','zxcvbnm,./'],pad=[0,18,30,0];
$('kb').innerHTML=rows.map((r,i)=>{let h=`<div class=krow style="padding-left:${pad[i]}px">`;
 if(i==3)h+='<i class="key w" data-k="shiftL">⇧</i>';
 h+=[...r].map(k=>`<i class=key data-k="${k}" style="--fc:var(--f${FM[k]})">${k}</i>`).join('');
 if(i==3)h+='<i class="key w" data-k="shiftR">⇧</i>';return h+'</div>'}).join('')+'<div class=krow style="justify-content:center"><i class="key sp" data-k=" " style="--fc:var(--f8)">space</i></div>';
document.querySelector('[data-k=shiftL]').style.setProperty('--fc','var(--f0)');document.querySelector('[data-k=shiftR]').style.setProperty('--fc','var(--f7)');
$('mkb').innerHTML=$('kb').innerHTML;
function mark(next,typed,root=$('kb')){const ks=[...root.querySelectorAll('.key')];ks.forEach(k=>k.classList.remove('on','bad'));
 const f=c=>ks.find(e=>e.dataset.k===c),on=c=>{const e=f(c);e&&e.classList.add('on')};
 if(next){const lo=next.toLowerCase();on(lo);if(next!==lo)on(FM[lo]<4?'shiftR':'shiftL')}
 if(typed){const e=f(typed.toLowerCase());e&&e.classList.add('bad')}}
