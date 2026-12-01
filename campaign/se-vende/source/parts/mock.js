/* mockup: cartulinas inside the phones + picks */
document.querySelectorAll('[data-cart]').forEach(el=>{const a=fById[el.dataset.cart];if(a)el.innerHTML=cartulina({...a,sticker:el.classList.contains('mini-cart')?false:a.sticker})});
let picks=new Set();try{picks=new Set(JSON.parse(localStorage.getItem('sevende-mock-picks')||'[]'))}catch(e){}
const boxes=[...document.querySelectorAll('[data-pick]')];
function syncPicks(){document.getElementById('pickCount').textContent=picks.size;try{localStorage.setItem('sevende-mock-picks',JSON.stringify([...picks]))}catch(e){}}
boxes.forEach(b=>{b.checked=picks.has(b.dataset.pick);b.addEventListener('change',()=>{b.checked?picks.add(b.dataset.pick):picks.delete(b.dataset.pick);syncPicks()})});
document.getElementById('pickAll').addEventListener('click',()=>{boxes.forEach(b=>{b.checked=true;picks.add(b.dataset.pick)});syncPicks()});
document.getElementById('pickCopy').addEventListener('click',async()=>{
  const t='Mockup picks:\n'+boxes.filter(b=>b.checked).map(b=>'- '+b.closest('label').textContent.trim()).join('\n');
  try{await navigator.clipboard.writeText(t);toast('Picks copied')}catch(e){toast('Copy failed; select the ticked lines by hand')}});
syncPicks();
/* mockup v2 picks */
document.querySelectorAll('#mock2 [data-cart]').forEach(el=>{const a=fById[el.dataset.cart];if(a)el.innerHTML=cartulina({...a,sticker:false})});
let picks2=new Set();try{picks2=new Set(JSON.parse(localStorage.getItem('sevende-mock2-picks')||'[]'))}catch(e){}
const boxes2=[...document.querySelectorAll('[data-pick2]')];
function syncPicks2(){document.getElementById('pickCount2').textContent=picks2.size;try{localStorage.setItem('sevende-mock2-picks',JSON.stringify([...picks2]))}catch(e){}}
boxes2.forEach(b=>{b.checked=picks2.has(b.dataset.pick2);b.addEventListener('change',()=>{b.checked?picks2.add(b.dataset.pick2):picks2.delete(b.dataset.pick2);syncPicks2()})});
document.getElementById('pickAll2').addEventListener('click',()=>{boxes2.forEach(b=>{b.checked=true;picks2.add(b.dataset.pick2)});syncPicks2()});
document.getElementById('pickCopy2').addEventListener('click',async()=>{
  const t='Mockup v2 picks:\n'+boxes2.filter(b=>b.checked).map(b=>'- '+b.closest('label').textContent.trim()).join('\n');
  try{await navigator.clipboard.writeText(t);toast('Picks copied')}catch(e){toast('Copy failed; select the ticked lines by hand')}});
syncPicks2();
