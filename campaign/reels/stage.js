// The look of every reel, as functions of time. render.mjs calls setup(reel) once, then frame(t) for each 1/30 s.
// Text never sits in the bottom 380 px or the right 140 px (TikTok and Reels put their buttons there).
'use strict';
const $ = s => document.querySelector(s);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const k = (t, t0, d) => cl((t - t0) / d);
const outBack = x => { const c = 1.9; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const outCub = x => 1 - (1 - x) ** 3;
const inOut = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
// a word slamming on: overshoot, settle, slight tilt
const slam = (t, t0, rot = -2, d = .22) => { if (t < t0) return 'opacity:0;'; const p = k(t, t0, d); return `opacity:${cl(p * 3)};transform:scale(${1.6 - .6 * outBack(p)}) rotate(${rot * (1 + (1 - p) * 2)}deg);`; };
const rise = (t, t0, d = .3) => { if (t < t0) return 'opacity:0;'; const p = outCub(k(t, t0, d)); return `opacity:${p};transform:translateY(${(1 - p) * 60}px);`; };
// time since the last beat → a punch that decays in ~0.15 s
const sinceBeat = (t, B, t0 = 0) => { const x = (t - t0) / B; return x < 0 ? 9 : (x - Math.floor(x)) * B; };
const beatNo = (t, B, t0 = 0) => Math.floor((t - t0) / B);
const punch = (t, B, t0 = 0, amt = .045) => 1 + amt * Math.exp(-sinceBeat(t, B, t0) / .12);
const shake = (t, t0, a = 18, d = .18) => { if (t < t0 || t > t0 + d) return ''; const p = 1 - (t - t0) / d; return `translate(${Math.sin(t * 90) * a * p}px,${Math.cos(t * 77) * a * p}px)`; };
const flash = (t, t0, col = '#fff', d = .12) => t >= t0 && t < t0 + d ? `<div class="L" style="background:${col};opacity:${1 - (t - t0) / d};z-index:50"></div>` : '';
const LED = ['var(--l1)', 'var(--l2)', 'var(--l3)', 'var(--l4)'];

let R = null, clipImg = null, frame0 = null;

/* ---------- shared pieces ---------- */
function papel(t, top = 0) {
  const cols = ['#FF2E88', '#FFD400', '#00B8A9', '#7C5CFF', '#FF7A00', '#1C7F47', '#E63B2E', '#2E86DE'];
  let h = `<div class="pp" style="top:${top}px"><div class="str"></div>`;
  for (let i = 0; i < 8; i++) { const sw = Math.sin(t * 2.4 + i * 1.3) * 5; h += `<div class="f" style="left:${i * 142}px;background:${cols[i]};transform:rotate(${sw}deg)"></div>`; }
  return h + '</div>';
}
function towers(t, B, side = 'both', lit = 1) {
  const n = 22, on = beatNo(t, B);
  const col = (i, s) => { const c = LED[(i + on + s) % 4]; const a = ((i + on * 3 + s) % 3 === 0) ? .25 : 1; return `<i style="background:${c};opacity:${a * lit};box-shadow:0 0 18px ${c}"></i>`; };
  const one = (s, left) => `<div class="tw" style="${left ? 'left:0' : 'right:0'}">${Array.from({ length: n }, (_, i) => col(i, s)).join('')}</div>`;
  return (side !== 'right' ? one(0, true) : '') + (side !== 'left' ? one(2, false) : '');
}
function captions(t) {
  const c = (R.captions || []).find(([a, b]) => t >= a && t < b);
  if (!c) return '';
  const p = k(t, c[0], .12);
  return `<div class="cap" style="transform:scale(${.85 + .15 * outBack(p)});opacity:${cl(p * 2)}">${c[2].replace(/(Puesto|Miyagi Sánchez|gratis)/g, '<b>$1</b>')}</div>`;
}
// the sign every reel ends on, with chasing bulbs and the spoken tag under it
function sello(t, t0) {
  const lt = t - t0, p = k(t, t0, .24), bulbs = [];
  const W = 940, H = 560, per = 2 * (W + H), N = 40;
  for (let i = 0; i < N; i++) {
    let d = i / N * per, x, y;
    if (d < W) { x = d; y = 0; } else if (d < W + H) { x = W; y = d - W; } else if (d < 2 * W + H) { x = W - (d - W - H); y = H; } else { x = 0; y = H - (d - 2 * W - H); }
    const lit = (i + Math.floor(lt * 10)) % 3 === 0;
    bulbs.push(`<i style="left:${x + 46}px;top:${y + 46}px;background:${lit ? '#FFF4B0' : '#8a7a3a'};box-shadow:${lit ? '0 0 22px #FFE45C' : 'none'}"></i>`);
  }
  return `<div class="L" style="transform:${shake(t, t0, 22, .2)}">
    <div class="wall"></div>${papel(t, 0)}
    <div class="c" style="top:360px;font:400 104px/1 var(--hand);color:#0F8A8E;${slam(t, t0 + .05, -3)}">¡Pásele!</div>
    <div class="plaque" style="top:540px;height:560px;transform:scale(${(1.5 - .5 * outBack(p)) * (lt > .3 ? punch(t, R.B, t0, .025) : 1)}) rotate(${-2 - (1 - p) * 6}deg);opacity:${cl(p * 3)}">
      <div class="bulbs">${bulbs.join('')}</div>
      <div class="c ro" style="top:92px;font-size:150px">ABRE TU<br>PUESTO</div>
    </div>
    <div class="c" style="top:1110px;font:400 150px/1 var(--hand);color:var(--pink);-webkit-text-stroke:4px #fff;paint-order:stroke fill;${slam(t, t0 + .45, 3)}">gratis</div>
    <div class="c" style="top:1310px;${rise(t, t0 + .8)}"><span class="chip">★ link en el perfil ★</span></div>
    <div class="c" style="top:1440px;font:400 46px/1 var(--disp);letter-spacing:6px;color:var(--ink);${rise(t, t0 + 1.0)}">MIYAGI SÁNCHEZ</div>
  </div>${flash(t, t0, '#fff', .1)}`;
}

/* ---------- the reels ---------- */
const DRAW = {};

// «La Llama llegó al tianguis»
DRAW.bot01 = t => {
  const { drop, freeze, sello: S, B } = R;
  if (t >= S) return sello(t, S);
  if (t < drop) {   // the breakdown: lights and the call to the barrio
    return `<div class="L" style="background:radial-gradient(ellipse at 50% 60%,#2a1440,#0E0B14 70%)"></div>${towers(t, B / 2, 'both', .9)}
      <div class="c neon" style="top:560px;font-size:118px;color:var(--l3);text-shadow:0 0 30px var(--l3),8px 8px 0 rgba(124,92,255,.6);${slam(t, .08, -3)}">¡ATENCIÓN,</div>
      <div class="c neon" style="top:710px;font-size:118px;color:var(--l2);text-shadow:0 0 30px var(--l2),8px 8px 0 rgba(255,46,136,.6);${slam(t, .88, 3)}">ATENCIÓN,</div>
      <div class="c neon" style="top:880px;font-size:178px;color:var(--l1);text-shadow:0 0 40px var(--l1),10px 10px 0 rgba(255,212,0,.5),20px 20px 0 rgba(0,224,198,.35);${slam(t, 1.24, -4)}">BARRIO!</div>`;
  }
  const frozen = t >= freeze;
  const z = frozen ? 1.06 + .1 * inOut(k(t, freeze, S - freeze)) : (t < drop + .3 ? 1.16 - .16 * outCub(k(t, drop, .3)) : punch(t, B, drop, .05));
  const hit4 = !frozen && beatNo(t, B, drop) % 4 === 0 && sinceBeat(t, B, drop) < .1;
  clipImg.style.transform = `scale(${z}) ${hit4 ? `translateX(${Math.sin(t * 120) * 14}px)` : ''}`;
  clipImg.style.filter = frozen ? 'grayscale(1) contrast(1.5) brightness(1.1)' : hit4 ? 'saturate(1.7) contrast(1.15)' : 'saturate(1.12) contrast(1.04)';
  let h = '';
  if (R.scratch <= t && t < R.scratch + B / 2) {   // the scratch: the picture tears sideways for a quarter beat
    const o = Math.sin((t - R.scratch) * 60) * 40;
    h += `<div class="L" style="background:url(${clipImg.src}) center/cover;clip-path:inset(30% 0 52% 0);transform:translateX(${o}px) scale(${z})"></div>
          <div class="L" style="background:url(${clipImg.src}) center/cover;clip-path:inset(62% 0 20% 0);transform:translateX(${-o}px) scale(${z})"></div>`;
  }
  if (!frozen) {
    // the title, painted like a lámina, slammed on with the words
    h += `<div class="c" style="top:150px">
      <div style="display:inline-block;background:var(--pink);padding:26px 34px 34px;border:8px solid #fff;box-shadow:12px 14px 0 rgba(0,0,0,.35);transform:rotate(-2.5deg);${t < drop + .5 ? slam(t, drop + .02, -2.5) : ''}">
        <div class="ro" style="font-size:96px;${slam(t, drop + .5, 0)}">¡LLEGÓ LA LLAMA</div>
        <div class="ro" style="font-size:118px;margin-top:6px;${slam(t, drop + 1.6, 0)}">AL TIANGUIS!</div>
      </div></div>`;
    h += `<div style="position:absolute;left:60px;top:560px;font:400 44px/1 var(--sign);color:#fff;background:#000c;padding:10px 18px;border-radius:8px;display:flex;align-items:center;gap:12px;${rise(t, drop + 2.4)}">${ART.speaker()}SONIDO MIYAGI</div>`;
  } else {
    h += `<div class="L" style="background:linear-gradient(160deg,rgba(255,46,136,.75),rgba(255,212,0,.55));mix-blend-mode:multiply"></div><div class="halftone"></div>
      <div class="c ro" style="top:330px;font-size:190px;${slam(t, freeze + .02, -3)}">¿Y TÚ</div>
      <div class="c ro" style="top:540px;font-size:150px;${slam(t, freeze + B, 2)}">QUÉ VENDES?</div>`;
  }
  return h + flash(t, drop, '#fff', .14) + flash(t, freeze, '#FFD400', .12) + captions(t);
};

// the rig's marquee, shared by the sonidero reels
function marquee(t, B) {
  const bl = Math.floor(t * 8);
  return `<div class="c" style="top:150px"><div style="display:inline-block;padding:22px 40px;border-radius:24px;background:#140c1c;border:6px solid #FFD400;box-shadow:0 0 40px rgba(255,212,0,.5);transform:scale(${punch(t, B, 0, .03)})">
     <div class="neon" style="font-size:96px;color:var(--yel);text-shadow:0 0 24px var(--yel)">SONIDO MIYAGI</div>
     <div style="font:400 34px/1 var(--hand);color:var(--l3);margin-top:6px">el marketplace del barrio</div>
     <div style="display:flex;justify-content:space-between;margin-top:14px">${Array.from({ length: 14 }, (_, i) => `<i style="width:16px;height:16px;border-radius:50%;background:${(i + bl) % 2 ? '#FFF4B0' : '#6b5a1f'}"></i>`).join('')}</div></div></div>`;
}
function night(t, B, S) {
  clipImg.style.transform = `scale(${(1.06 + .1 * (t / S)) * punch(t, B, 0, .012)})`;
  clipImg.style.filter = 'brightness(.42) saturate(1.1) blur(2px)';
  const sw = (Math.sin(t * 1.3) + 1) / 2;
  return `<div class="L" style="background:radial-gradient(circle at ${20 + 60 * sw}% 30%,rgba(255,46,136,.4),transparent 45%),radial-gradient(circle at ${80 - 60 * sw}% 70%,rgba(0,224,198,.34),transparent 45%);mix-blend-mode:screen"></div>
    <div class="L" style="background:linear-gradient(rgba(14,11,20,.5),rgba(14,11,20,.15) 40%,rgba(14,11,20,.65))"></div>${towers(t, B, 'both', .8)}`;
}
const neonLine = (txt, top, size, col, extra = '') => `<div class="c neon" style="top:${top}px;padding:0 100px;font-size:${size}px;color:${col};-webkit-text-stroke:14px #140c1c;paint-order:stroke fill;filter:drop-shadow(0 0 22px ${col});${extra}">${txt}</div>`;

// «Pase de lista»: question → the trade's drawing slams in → «¡Abre tu Puesto!» stamps it and the awning drops over it
DRAW.lista01 = t => {
  const { B, sello: S, trades, intro: I, close: C, closeAt: CA } = R;
  if (t >= S) return sello(t, S);
  let h = night(t, B, S) + marquee(t, B);
  if (t < trades[0].at) {   // «¡Atención, comerciantes! ¡Abrió el nuevo marketplace del barrio: Miyagi Sánchez!»
    const out = trades[0].at - t < .2 ? cl((trades[0].at - t) / .2) : 1;
    h += `<div class="L" style="opacity:${out}">
      ${neonLine('¡ATENCIÓN,', 480, 128, 'var(--l3)', slam(t, I.at + .02, -3))}
      ${neonLine('COMERCIANTES!', 640, 104, 'var(--l2)', slam(t, I.comerciantes, 2))}
      <div class="c" style="top:880px;font:700 64px/1.15 var(--body);color:#fff;padding:0 110px;${rise(t, I.abrio)}">Abrió el nuevo marketplace del barrio:</div>
      <div class="c" style="top:1060px;${slam(t, I.miyagi, -2)}"><span style="display:inline-block;background:var(--pink);padding:18px 34px 26px;border:8px solid #fff;box-shadow:12px 14px 0 rgba(0,0,0,.35)"><span class="ro" style="font-size:104px">MIYAGI SÁNCHEZ</span></span></div>
    </div>`;
    return h + flash(t, 0, '#fff', .1) + captions(t);
  }
  trades.forEach((x, i) => {
    const next = trades[i + 1]?.at ?? C;
    if (t < x.at - .01 || t >= next) return;
    const lt = t - x.at, leave = next - t < .22 ? outCub(1 - (next - t) / .22) : 0;
    const lines = x.ask.split('|'), col = ['var(--l2)', 'var(--l3)', 'var(--l1)'][i % 3];
    const p = k(t, x.at + .08, .3), bob = Math.sin((t - x.at) / B * Math.PI) * 6;
    const hp = k(t, x.hook, .28), stamped = t >= x.hook;
    h += `<div class="L" style="transform:translateX(${-leave * 1200}px)">
      <div style="opacity:${stamped ? 1 - k(t, x.hook, .15) : 1}">${lines.map((l, j) => neonLine(l, 420 + j * 116, lines.length > 1 ? 96 : 118, col, slam(t, x.at + j * .35, j ? 2 : -2))).join('')}</div>
      <div style="position:absolute;left:110px;width:860px;top:${lines.length > 1 ? 720 : 650}px;filter:drop-shadow(16px 18px 0 rgba(14,11,20,.45));
        transform:translateY(${bob}px) scale(${t < x.at + .08 ? 0 : (.4 + .6 * outBack(p)) * (stamped ? punch(t, B, x.hook, .04) : 1)}) rotate(${(1 - p) * -10}deg)">${ART[x.art]()}
        ${stamped ? `<div style="position:absolute;left:-40px;right:-40px;top:-150px;transform:translateY(${(1 - outBack(hp)) * -700}px)">${ART.awning()}</div>` : ''}
      </div>
      <div class="c" style="top:1150px;${stamped ? slam(t, x.hook, -5, .2) : 'opacity:0;'}"><span style="display:inline-block;background:var(--yel);border:10px solid var(--navy);border-radius:18px;padding:16px 34px 22px;box-shadow:12px 14px 0 rgba(0,0,0,.4)"><span style="font:400 92px/1 var(--sign);color:var(--navy);text-shadow:5px 5px 0 var(--red)">¡ABRE TU PUESTO!</span></span></div>
    </div>${flash(t, x.hook, '#FFD400', .1)}`;
    if (stamped && t - x.hook < .2) h = `<div class="L" style="transform:${shake(t, x.hook, 16, .2)}">${h}</div>`;
  });
  if (t >= C) {   // «Es gratis. ¡Empieza a vender hoy!»
    h += `<div class="c ro" style="top:520px;font-size:200px;${slam(t, CA.gratis, -3)}">ES GRATIS</div>
      ${neonLine('¡EMPIEZA A', 1010, 124, 'var(--l3)', slam(t, CA.empieza, 2))}
      ${neonLine('VENDER HOY!', 1150, 124, 'var(--l1)', slam(t, CA.empieza + .45, -2))}`;
  }
  return h + captions(t);
};

// «Rótulo en vivo»
DRAW.rot01 = t => {
  const { B, shrink, sello: S, paint } = R;
  if (t >= S) return sello(t, S);
  const doc = frame0.contentDocument;
  let brush = null;
  for (const [sel, a, b] of paint) {
    const el = doc.querySelector(sel); if (!el) continue;
    const ta = a * B, tb = b * B;
    // strokes: within each beat the brush moves fast, then rests, so it reads as hand work on the music
    let p = 0;
    if (t >= tb) p = 1; else if (t > ta) { const x = (t - ta) / B, n = b - a; p = cl((Math.floor(x) + outCub(cl((x % 1) / .6))) / n); }
    if (sel === '.b-plaque') { el.style.clipPath = `inset(0 ${100 - p * 100}% 0 0 round 30px)`; doc.querySelector('.b-mega').style.visibility = t < paint[2][1] * B ? 'hidden' : 'visible'; }
    else el.style.clipPath = `inset(-20% ${100 - p * 100}% -20% -5%)`;
    if (p > 0 && p < 1) { const r = el.getBoundingClientRect(); brush = { x: r.left + r.width * p, y: r.top + r.height / 2, sel }; }
  }
  const sh = k(t, shrink, S - shrink - .2), sc = 1 - .48 * inOut(sh);
  frame0.style.transform = `scale(${sc}) translateY(${inOut(sh) * 60}px)`;
  frame0.style.borderRadius = `${inOut(sh) * 90}px`;
  frame0.style.boxShadow = sh > 0 ? `0 0 0 ${inOut(sh) * 34}px #111, 0 0 0 ${inOut(sh) * 40}px #333, 0 60px 90px rgba(0,0,0,${.45 * inOut(sh)})` : 'none';
  let h = '';
  // the sun crossing the wall while it is painted (the time-lapse)
  if (t < shrink) h += `<div class="L" style="background:linear-gradient(100deg,transparent ${-40 + 140 * t / shrink}%,rgba(255,236,190,.35) ${-25 + 140 * t / shrink}%,transparent ${-10 + 140 * t / shrink}%);mix-blend-mode:soft-light"></div>`;
  if (brush) {
    const bob = Math.sin(t * 30) * 10;
    h += `<div style="position:absolute;left:${brush.x - 38}px;top:${brush.y - 470 + bob}px;width:76px;height:520px;transform:rotate(16deg);transform-origin:50% 100%;filter:drop-shadow(10px 14px 6px rgba(0,0,0,.35))">
      <div style="height:300px;margin:0 14px;background:linear-gradient(90deg,#7a4a20,#d39a58 45%,#7a4a20);border-radius:24px 24px 8px 8px"></div>
      <div style="height:70px;background:linear-gradient(90deg,#8d8d8d,#f2f2f2 45%,#8d8d8d);border-radius:4px"></div>
      <div style="height:150px;background:linear-gradient(90deg,#c9b38a,#efe2c4 50%,#c9b38a);border-radius:0 0 44px 44px;position:relative;overflow:hidden"><i style="position:absolute;left:0;right:0;bottom:0;height:70px;background:${brush.sel === '.b-script' ? '#0F8A8E' : brush.sel === '.b-sub' ? '#0F8A8E' : brush.sel === '.b-bottom' ? '#1B3FA6' : brush.sel === '.b-mega' ? '#FFD400' : '#2EC4C9'}"></i></div></div>`;
  }
  if (t < shrink) h += `<div style="position:absolute;left:60px;top:170px;font:400 40px/1 var(--sign);color:#fff;background:var(--pink);padding:12px 20px;border-radius:8px;transform:rotate(-2deg);display:flex;align-items:center;gap:12px;${rise(t, .3)}">${ART.brush()}ROTULANDO…</div>`;
  if (sh > 0) {
    h = `<div class="L" style="background:var(--pink);opacity:${inOut(sh)};z-index:-1"></div>` + h;
    $('#bg').style.background = `rgba(214,20,95,${inOut(sh)})`;
    h += `${papel(t, 0)}<div class="c" style="top:240px;font:400 96px/1 var(--hand);color:#fff;-webkit-text-stroke:3px var(--navy);paint-order:stroke fill;${rise(t, shrink + .5)}">…y ahora en tu cel</div>`;
  }
  return h + captions(t);
};

/* ---------- entry points ---------- */
window.setup = async (reel, assets) => {
  R = reel; const bg = $('#bg'); bg.innerHTML = ''; bg.style.background = '';
  if (reel.clip || reel.still) {
    clipImg = new Image(); clipImg.src = assets.first; bg.appendChild(clipImg); await clipImg.decode();
  }
  if (reel.art) {
    frame0 = document.createElement('iframe');
    frame0.src = `../barrio/render.html#${reel.art}`;
    bg.appendChild(frame0);
    await new Promise(ok => frame0.onload = ok);
    const d = frame0.contentDocument;
    // the sign is drawn 4:5; a reel is 9:16, so the wall grows taller (sky and ground stretch, the paint stays centred)
    const st = d.createElement('style');
    st.textContent = '#out,#out .scene{width:1080px!important;height:1920px!important;aspect-ratio:auto!important}';
    d.head.appendChild(st);
    await d.fonts.ready;
  }
  await document.fonts.ready;
  for (const f of ['400 40px Bungee', '400 40px Anton', '400 40px "Kaushan Script"', '700 40px "Instrument Sans"']) await document.fonts.load(f);
};
window.frame = async (t, src) => {
  if (src && clipImg && clipImg.src !== src) { clipImg.src = src; await clipImg.decode(); }
  $('#fx').innerHTML = DRAW[R.id](t);
  if (R.art) await new Promise(r => requestAnimationFrame(() => r()));
};
