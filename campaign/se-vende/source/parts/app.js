
/* ---------- renderer ---------- */
function cartulina(a){
  const r=rng(a.id);
  const L=a.t1.length;
  const t1s=L<=10?10.6:L<=18?9.4:L<=28?8.2:L<=36?7.3:6.6;
  const bl=(a.big||'').length||1;
  const bigS=Math.min(36,(a.unit?40:64)/(bl*.52));
  const rot=(a.rot??(r()*4-2)).toFixed(2);
  const sx=(34+r()*20).toFixed(1), sr=(6+r()*10).toFixed(1);
  const st=a.sticker===true?['¡Sí acepto','tarjeta!']:a.sticker;
  return `<div class="scene scene--cart">
    <div class="scene-photo ph-${a.photo}" style="background-position:${a.pos||'center'}"></div>
    ${a.mount==='pinza'?'<svg class="string" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M-2 2 Q50 15 102 3"/></svg>':''}
    <div class="mount mount--${a.mount}" style="--rot:${rot}deg;--sx:${sx}%;--sr:${sr}deg">
      ${a.mount==='palito'?'<div class="stick"></div>':''}
      <div class="cart c-${a.color}" style="clip-path:${roughClip(r,.9)}">
        <div class="c-t1 mk" style="font-size:${t1s}cqw">${esc(a.t1)}</div>
        ${a.list?`<ul class="c-list">${a.list.map(x=>`<li><span class="who">${esc(x[0])}</span><span class="msg">${esc(x[1])}</span><b>${esc(x[2])}</b></li>`).join('')}</ul>`:''}
        ${a.t2?`<div class="c-t2">${esc(a.t2)}</div>`:''}
        ${a.big?`<div class="c-row"><span class="c-big" style="font-size:${bigS.toFixed(1)}cqw${/[áéíóúÁÉÍÓÚ]/.test(a.big||'')?';margin-top:.16em':''}"><span class="o" aria-hidden="true">${esc(a.big)}</span><span class="f">${esc(a.big)}</span></span>${a.unit?`<span class="c-unit mk">${esc(a.unit)}</span>`:''}</div>`:''}
        <div class="c-rule"></div>
        <div class="c-foot${a.foot?' c-foot--site':''}">${esc(a.foot||'Tu Puesto en miyagisanchez.com')}</div>
      </div>
      ${a.mount==='palito'?'<i class="staple"></i>':''}
      ${a.mount==='pinza'?'<i class="pin"></i>':''}
      ${a.mount==='cinta'?'<i class="tape t1"></i><i class="tape t2"></i>':''}
      ${st?`<div class="sticker"><b>${esc(st[0])}</b>${esc(st[1])}</div>`:''}
    </div>
  </div>`;
}

/* ---------- stars ---------- */
let stars=new Set();
try{stars=new Set(JSON.parse(localStorage.getItem('sevende-puesto-stars')||'[]'))}catch(e){}
function saveStars(){try{localStorage.setItem('sevende-puesto-stars',JSON.stringify([...stars]))}catch(e){}document.getElementById('starCount').textContent=stars.size}

function imageText(a){return [a.t1,...(a.list||[]).map(x=>x.join(' ')),a.t2,`${a.big||''} ${a.unit||''}`.trim(),a.foot].filter(Boolean).join(' / ')}
function copyText(a){return `Texto principal: ${a.primary}\nTítulo: ${a.headline}\nBotón: ${a.cta||'Registrarte'}\nTexto en la imagen: ${imageText(a)}`}

function card(a){
  const el=document.createElement('article');
  el.className='adcard'+(a.hero?' is-hero':'')+(stars.has(a.id)?' starred':'');
  el.dataset.line=a.line;el.id='ad-'+a.id;
  const tool=a.tool&&TOOLS[a.tool];
  el.innerHTML=`${cartulina(a)}
  <div class="admeta">
    <div class="adtop">${a.hero?'<span class="tag hero">Hero</span>':''}${a.isNew?'<span class="tag new">New</span>':''}<span class="tag">${esc(a.line)}</span><span class="sp"></span>
      <button class="icon-btn star" aria-pressed="${stars.has(a.id)}" aria-label="Star this card">★</button>
      <button class="icon-btn copy">Copy text</button></div>
    <p class="primary">${esc(a.primary)}</p>
    <dl class="kv"><dt>Title</dt><dd>${esc(a.headline)}</dd><dt>Button</dt><dd>${esc(a.cta||'Registrarte')}</dd><dt>Audience</dt><dd>${esc(a.aud)}</dd>${tool?`<dt>Sells</dt><dd>${esc(tool.name)} <span class="st ${tool.st}">${tool.st==='exists'?'Exists':tool.st==='partial'?'Partial':'Build'}</span></dd>`:''}</dl>
    ${a.alts?`<div class="alts"><b>Other chasers</b><ul>${a.alts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
    <p class="why">${a.why}</p>
  </div>`;
  el.querySelector('.star').addEventListener('click',e=>{const b=e.currentTarget;if(stars.has(a.id))stars.delete(a.id);else stars.add(a.id);b.setAttribute('aria-pressed',stars.has(a.id));el.classList.toggle('starred',stars.has(a.id));saveStars()});
  el.querySelector('.copy').addEventListener('click',async()=>{const t=copyText(a);try{await navigator.clipboard.writeText(t);toast('Copied')}catch(e){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Copied')}catch(_){toast('Select and copy the text by hand')}ta.remove()}});
  return el;
}
let tt;function toast(m){const t=document.getElementById('toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,1600)}

/* ---------- assemble ---------- */
NEW_ADS.forEach(a=>{a.isNew=true;a.style='cartulina'});
const LINES=['Rentas','Hecho a mano','Tu Puesto','Casa y mudanza','Clóset','Deportes','Temporada','Bebé','Autos','Videojuegos'];
const ALL=[...OLD_ADS.filter(a=>!a.retired),...NEW_ADS].sort((a,b)=>LINES.indexOf(a.line)-LINES.indexOf(b.line)||(b.hero?1:0)-(a.hero?1:0));
const grid=document.getElementById('grid-cartulina');
ALL.forEach(a=>grid.appendChild(card(a)));
OLD_ADS.filter(a=>a.retired).forEach(a=>document.getElementById('grid-retired').appendChild(card(a)));
document.getElementById('adCount').textContent=ALL.length;

/* filters */
const fb=document.getElementById('filters');
const counts=Object.fromEntries(LINES.map(l=>[l,ALL.filter(a=>a.line===l).length]));
let cur='Todo';
function mk(label,n){const b=document.createElement('button');b.className='filter';b.type='button';b.innerHTML=`${esc(label)} <span>${n}</span>`;b.setAttribute('aria-pressed',label===cur);
  b.addEventListener('click',()=>{cur=label;fb.querySelectorAll('.filter').forEach(x=>x.setAttribute('aria-pressed',x===b));grid.querySelectorAll('.adcard').forEach(c=>{c.hidden=!(cur==='Todo'||c.dataset.line===cur)})});return b}
fb.appendChild(mk('Todo',ALL.length));
LINES.filter(l=>counts[l]).forEach(l=>fb.appendChild(mk(l,counts[l])));

/* street refs */
STREET.cart.forEach(it=>{const f=document.createElement('figure');f.innerHTML=`<img src="${PHOTOS[it.img]}" alt="" loading="lazy"><figcaption>${it.cap}</figcaption>`;document.getElementById('street-cart').appendChild(f)});

/* field notes */
const byId=Object.fromEntries([...OLD_ADS,...NEW_ADS].map(a=>[a.id,a]));
document.getElementById('notes').innerHTML=NOTES.map((n,i)=>`<article class="note"><span class="n">${String(i+1).padStart(2,'0')}</span>
  <p class="seen">${n.seen}</p><p class="means">${n.means}</p>
  <div class="fed">${n.fed.map(id=>byId[id]?`<a href="#ad-${id}">${esc(byId[id].t1)}</a>`:'').join('')}</div></article>`).join('');

/* tool table */
document.getElementById('toolRows').innerHTML=Object.entries(TOOLS).map(([k,t])=>{
  const cs=ALL.filter(a=>a.tool===k);
  return `<tr><td><b>${esc(t.name)}</b></td><td>${cs.length?cs.map(a=>`<a href="#ad-${a.id}">${esc(a.t1)}</a>`).join(' · '):'<span class="muted">All of them</span>'}</td><td><span class="st ${t.st}">${t.st==='exists'?'Exists':t.st==='partial'?'Partial':'Build'}</span></td><td>${t.take}</td></tr>`}).join('');

/* hero: three cartulinas */
const HERO=[byId.sigue,byId.santa,byId.pinatas];
document.getElementById('heroRow').innerHTML=HERO.map(a=>`<figure>${cartulina(a)}<figcaption>${esc(a.line)} · ${esc(TOOLS[a.tool].name)}</figcaption></figure>`).join('');

/* only starred */
const ob=document.getElementById('onlyStars');
ob.addEventListener('click',()=>{const on=ob.getAttribute('aria-pressed')!=='true';ob.setAttribute('aria-pressed',on);document.body.classList.toggle('only-stars',on)});
saveStars();
