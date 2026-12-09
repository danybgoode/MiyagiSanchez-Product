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
  return `<div class="cap" style="${R.capTop ? `top:${R.capTop}px;` : ''}transform:scale(${.85 + .15 * outBack(p)});opacity:${cl(p * 2)}">${c[2].replace(/(Puesto|Miyagi Sánchez|gratis)/g, '<b>$1</b>')}</div>`;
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
    const IC = R.introCopy;
    h += IC ? `<div class="L" style="opacity:${out}">
      ${neonLine(IC.l1, 480, 128, 'var(--l3)', slam(t, I.at + .02, -3))}
      ${neonLine(IC.l2, 640, 104, 'var(--l2)', slam(t, I.comerciantes, 2))}
      <div class="c" style="top:900px;${slam(t, I.abrio, -2)}"><span style="display:inline-block;background:var(--pink);padding:18px 34px 26px;border:8px solid #fff;box-shadow:12px 14px 0 rgba(0,0,0,.35)"><span class="ro" style="font-size:84px">${IC.sub.toUpperCase().replace("|", "<br>")}</span></span></div>
    </div>` : `<div class="L" style="opacity:${out}">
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
      <div style="opacity:${stamped ? 1 - k(t, x.hook, .15) : 1}">${lines.map((l, j) => neonLine(l, 420 + j * (lines.length > 2 ? 100 : 116), lines.length > 2 ? 86 : lines.length > 1 ? 96 : 118, col, slam(t, x.at + j * .35, j ? 2 : -2))).join('')}</div>
      <div style="position:absolute;left:110px;width:860px;top:${lines.length > 2 ? 760 : lines.length > 1 ? 720 : 650}px;filter:drop-shadow(16px 18px 0 rgba(14,11,20,.45));
        transform:translateY(${bob}px) scale(${t < x.at + .08 ? 0 : (.4 + .6 * outBack(p)) * (stamped ? punch(t, B, x.hook, .04) : 1)}) rotate(${(1 - p) * -10}deg)">${ART[x.art]()}
        ${stamped ? `<div style="position:absolute;left:-40px;right:-40px;top:-150px;transform:translateY(${(1 - outBack(hp)) * -700}px)">${ART.awning()}</div>` : ''}
      </div>
      <div class="c" style="top:1150px;${stamped ? slam(t, x.hook, -5, .2) : 'opacity:0;'}"><span style="display:inline-block;background:var(--yel);border:10px solid var(--navy);border-radius:18px;padding:16px 34px 22px;box-shadow:12px 14px 0 rgba(0,0,0,.4)"><span style="font:400 92px/1 var(--sign);color:var(--navy);text-shadow:5px 5px 0 var(--red)">¡ABRE TU PUESTO!</span></span></div>
    </div>${flash(t, x.hook, '#FFD400', .1)}`;
    if (stamped && t - x.hook < .2) h = `<div class="L" style="transform:${shake(t, x.hook, 16, .2)}">${h}</div>`;
  });
  if (t >= C && R.closeCopy) {   // wave 3: «Recibe pedidos desde hoy. ¡Es gratis!»
    const CC = R.closeCopy;
    h += `${neonLine(CC.l1, 480, 80, 'var(--l3)', slam(t, CA.l1, -2))}${neonLine(CC.l2, 590, 124, 'var(--l1)', slam(t, CA.l2, 2))}
      <div class="c" style="top:880px;${slam(t, CA.big, -4)}"><span style="display:inline-block;background:var(--yel);border:10px solid var(--navy);border-radius:18px;padding:16px 34px 22px;box-shadow:12px 14px 0 rgba(0,0,0,.4)"><span style="font:400 120px/1 var(--sign);color:var(--navy);text-shadow:6px 6px 0 var(--red)">${CC.big}</span></span></div>`;
  } else if (t >= C) {   // «Es gratis. ¡Empieza a vender hoy!»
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
  if (R.cut != null && t >= R.cut) return cutaway(t);
  const painted = paint[paint.length - 1][2] * B, endPaint = shrink ?? painted;
  const sh = shrink == null ? 0 : k(t, shrink, S - shrink - .2), sc = 1 - .48 * inOut(sh);
  // rot02: the wall pushes in while the MC reads it · rot03: the wall shakes on the scratch and punches on the drop
  const push = R.read != null ? 1 + .12 * inOut(k(t, R.read, S - R.read)) : 1;
  const hit = R.drop != null && t >= R.drop ? punch(t, B, R.drop, .03) : 1;
  // R.pan = [[t, y px], …]: the camera tilts along the wall (rot05 starts low and ends looking up at the roofline)
  let pan = 0;
  if (R.pan) { const P = R.pan; pan = P[0][1]; for (let i = 1; i < P.length; i++) if (t >= P[i - 1][0]) pan = P[i - 1][1] + (P[i][1] - P[i - 1][1]) * inOut(k(t, P[i - 1][0], P[i][0] - P[i - 1][0])); }
  frame0.style.transform = `scale(${sc * push * hit * (R.zoom || 1)}) translateY(${inOut(sh) * 60 + pan}px) ${R.scratch != null ? shake(t, R.scratch, 22, .4) : ''}`;
  frame0.style.borderRadius = `${inOut(sh) * 90}px`;
  frame0.style.boxShadow = sh > 0 ? `0 0 0 ${inOut(sh) * 34}px #111, 0 0 0 ${inOut(sh) * 40}px #333, 0 60px 90px rgba(0,0,0,${.45 * inOut(sh)})` : 'none';
  let h = '';
  // the sun crossing the wall while it is painted (the time-lapse)
  if (t < endPaint) h += `<div class="L" style="background:linear-gradient(100deg,transparent ${-40 + 140 * t / endPaint}%,rgba(255,236,190,.35) ${-25 + 140 * t / endPaint}%,transparent ${-10 + 140 * t / endPaint}%);mix-blend-mode:soft-light"></div>`;
  if (brush) {
    const bob = Math.sin(t * 30) * 10;
    h += `<div style="position:absolute;left:${brush.x - 38}px;top:${brush.y - 470 + bob}px;width:76px;height:520px;transform:rotate(16deg);transform-origin:50% 100%;filter:drop-shadow(10px 14px 6px rgba(0,0,0,.35))">
      <div style="height:300px;margin:0 14px;background:linear-gradient(90deg,#7a4a20,#d39a58 45%,#7a4a20);border-radius:24px 24px 8px 8px"></div>
      <div style="height:70px;background:linear-gradient(90deg,#8d8d8d,#f2f2f2 45%,#8d8d8d);border-radius:4px"></div>
      <div style="height:150px;background:linear-gradient(90deg,#c9b38a,#efe2c4 50%,#c9b38a);border-radius:0 0 44px 44px;position:relative;overflow:hidden"><i style="position:absolute;left:0;right:0;bottom:0;height:70px;background:${brush.sel === '.b-script' ? '#0F8A8E' : brush.sel === '.b-sub' ? '#0F8A8E' : brush.sel === '.b-bottom' ? '#1B3FA6' : brush.sel === '.b-mega' ? '#FFD400' : '#2EC4C9'}"></i></div></div>`;
  }
  // R.torch = [t0, t1]: a night wall seen by flashlight while it is painted; the light follows the brush, then the
  // street lights come on with the drop at t1
  // night walls: the lamp's pool, cool shadows and a vignette, so the approved night look reads as night in motion
  if (R.night) h += `<div class="L" style="background:radial-gradient(ellipse at 50% 42%,transparent 62%,rgba(6,4,14,.32) 100%)"></div>`;
  if (R.torch && t < R.torch[1] + .25) {
    const on = k(t, R.torch[1], .25), wx = 540 + Math.sin(t * 1.7) * 260, wy = 900 + Math.cos(t * 1.1) * 220;
    const x = brush ? brush.x : wx, y = brush ? brush.y : wy;
    h += `<div class="L" style="background:radial-gradient(circle 330px at ${x}px ${y}px,rgba(255,240,200,.10) 0,rgba(5,4,12,.25) 45%,rgba(5,4,12,.93) 100%);opacity:${1 - on}"></div>`;
  }
  // R.spots = [t0, t1]: two stage spotlights sweep the wall (the clóset's «feria»), under a dark wash
  if (R.spots && t >= R.spots[0] && t < R.spots[1]) {
    const a = Math.sin(t * 2.1) * 22, b = Math.sin(t * 1.6 + 1) * 22, f = Math.min(k(t, R.spots[0], .3), 1 - k(t, R.spots[1] - .3, .3));
    h += `<div class="L" style="background:rgba(8,5,16,${.32 * f})"></div>
      <div class="L" style="opacity:${f};mix-blend-mode:screen;background:conic-gradient(from ${180 + a - 9}deg at 18% -4%,rgba(255,236,170,.55) 0deg 18deg,transparent 18deg),conic-gradient(from ${180 + b - 9}deg at 82% -4%,rgba(255,180,230,.5) 0deg 18deg,transparent 18deg)"></div>`;
  }
  if (R.chip && t < R.chip.until) h += `<div style="position:absolute;left:60px;top:170px;font:400 40px/1 var(--sign);color:${R.chip.color || '#111'};background:${R.chip.bg || 'var(--yel)'};padding:12px 20px;border-radius:8px;transform:rotate(-2deg) scale(${punch(t, B, 0, .05)});display:flex;align-items:center;gap:12px;${rise(t, .2)}">${ART[R.chip.icon || 'megaphone'](R.chip.iconColor || '#E63B2E')}${R.chip.text}</div>`;
  else if (R.pregon && t < R.scratch + .2) h += `<div style="position:absolute;left:60px;top:170px;font:400 40px/1 var(--sign);color:#111;background:var(--yel);padding:12px 20px;border-radius:8px;transform:rotate(-2deg) scale(${punch(t, .5, R.pregon[0], .06)});display:flex;align-items:center;gap:12px;${rise(t, .2)}">${ART.megaphone('#E63B2E')}SE COMPRAN…</div>`;
  else if (t < endPaint) h += `<div style="position:absolute;left:60px;top:170px;font:400 40px/1 var(--sign);color:#fff;background:var(--pink);padding:12px 20px;border-radius:8px;transform:rotate(-2deg);display:flex;align-items:center;gap:12px;${rise(t, .3)}">${ART.brush()}ROTULANDO…</div>`;
  if (sh > 0) {
    h = `<div class="L" style="background:var(--pink);opacity:${inOut(sh)};z-index:-1"></div>` + h;
    $('#bg').style.background = `rgba(214,20,95,${inOut(sh)})`;
    h += `${papel(t, 0)}<div class="c" style="top:240px;font:400 96px/1 var(--hand);color:#fff;-webkit-text-stroke:3px var(--navy);paint-order:stroke fill;${rise(t, shrink + .5)}">…y ahora en tu cel</div>`;
  }
  if (R.drop != null) h += flash(t, R.drop, '#fff', .12);
  if (R.torch) h += flash(t, R.torch[1], '#FFF4C8', .14);
  return h + captions(t);
};
// rot07: after the wall is painted, the cut to the dancing botarga («la despedida»), with the MC's line slammed on
function cutaway(t) {
  const { B, cut, sello: S } = R;
  frame0.style.opacity = 0;
  const z = t < cut + .3 ? 1.18 - .18 * outCub(k(t, cut, .3)) : punch(t, B, cut, .05);
  const hit4 = beatNo(t, B, cut) % 4 === 0 && sinceBeat(t, B, cut) < .1;
  clipImg.style.transform = `scale(${z}) ${hit4 ? `translateX(${Math.sin(t * 120) * 14}px)` : ''}`;
  clipImg.style.filter = hit4 ? 'saturate(1.7) contrast(1.15)' : 'saturate(1.15) contrast(1.05)';
  const L = R.cutCopy;
  return `<div class="L" style="background:linear-gradient(rgba(14,11,20,.35),transparent 30%,transparent 60%,rgba(14,11,20,.55))"></div>
    <div class="c" style="top:150px"><div style="display:inline-block;background:var(--pink);padding:22px 30px 28px;border:8px solid #fff;box-shadow:12px 14px 0 rgba(0,0,0,.35);transform:rotate(-2.5deg);${slam(t, cut + .02, -2.5)}"><div class="ro" style="font-size:78px">${L.title[0]}</div><div class="ro" style="font-size:78px;margin-top:4px">${L.title[1]}</div></div></div>
    ${neonLine(L.a, 400, 88, 'var(--l3)', slam(t, L.at[0], -2))}
    <div class="c" style="top:1250px;${slam(t, L.at[1], 3)}"><span style="display:inline-block;background:var(--yel);border:10px solid var(--navy);border-radius:18px;padding:14px 30px 20px;box-shadow:12px 14px 0 rgba(0,0,0,.4)"><span style="font:400 80px/1 var(--sign);color:var(--navy);text-shadow:5px 5px 0 var(--red)">${L.b}</span></span></div>
    ${flash(t, cut, '#fff', .14)}`;
}
DRAW.rot02 = DRAW.rot01; DRAW.rot03 = DRAW.rot01; DRAW.lista02 = DRAW.lista01;
DRAW.rot04 = DRAW.rot05 = DRAW.rot06 = DRAW.rot07 = DRAW.rot01; DRAW.lista03 = DRAW.lista04 = DRAW.lista01;
// (pas02 is drawn by DRAW.pas01, defined below)

// «¡Pásele, pásele!»: a stall in the tianguis; each item drops onto the crate and gets its price; then the three moves
DRAW.pas01 = t => {
  const { B, sello: S, items, b, beats: BT } = R;
  if (t >= S) return sello(t, S);
  clipImg.style.transform = `scale(${1.12 + .05 * (t / S)})`;
  clipImg.style.filter = 'blur(14px) brightness(.55) saturate(1.25)';
  let h = `<div class="L" style="background:radial-gradient(ellipse at 50% 55%,rgba(255,170,60,.28),transparent 60%)"></div>
    <div style="position:absolute;left:-60px;right:-60px;top:70px;filter:drop-shadow(0 14px 0 rgba(0,0,0,.3))">${ART.awning()}</div>${papel(t, 0)}
    <div style="position:absolute;left:90px;right:90px;top:1110px;height:150px;border:9px solid var(--navy);border-radius:10px;background:repeating-linear-gradient(0deg,#C98B4E 0 40px,#A86E37 40px 46px);box-shadow:0 18px 0 rgba(0,0,0,.35)"></div>`;
  if (t < items[0].at) {
    const IC = R.introCopy || { l1: '¡PÁSELE,', l2: 'PÁSELE!', sub: '¿QUÉ VA A VENDER, JOVEN?', at: [.1, .72, 1.4] };
    h += `<div class="c ro" style="top:440px;font-size:150px;${slam(t, IC.at[0], -3)}">${IC.l1}</div>
      <div class="c ro" style="top:610px;font-size:150px;${slam(t, IC.at[1], 2)}">${IC.l2}</div>
      ${neonLine(IC.sub, 840, 76, 'var(--l3)', slam(t, IC.at[2], -1))}`;
    return h + flash(t, 0, '#fff', .1) + captions(t);
  }
  const cur = items.filter(it => t >= it.at - .02).pop(), last = cur === items[items.length - 1];
  items.forEach((it, i) => {
    const next = items[i + 1]?.at ?? Infinity;
    if (t < it.at - .02 || (t >= next + .25)) return;
    const leaving = t >= next ? outCub(k(t, next, .25)) : 0, p = k(t, it.at, .3);
    const y = (1 - outBack(p)) * -900;
    // every item in the same box, standing on the crate; the sticker always in the same corner
    h += `<div style="position:absolute;left:0;right:0;top:650px;height:500px;display:flex;justify-content:center;align-items:flex-end;transform:translate(${-leaving * 1100}px,${y}px) rotate(${(1 - p) * 8 - leaving * 20}deg)">
      <div style="height:100%;width:760px;display:flex;justify-content:center;align-items:flex-end;filter:drop-shadow(16px 18px 0 rgba(14,11,20,.45))">${ART[it.art]().replace('<svg ', '<svg style="max-height:100%;max-width:100%;height:100%" ')}</div>
      ${t >= it.tag ? `<div style="position:absolute;right:110px;top:-60px;width:230px;height:230px;border-radius:50%;background:var(--yel);border:10px solid var(--navy);display:flex;align-items:center;justify-content:center;transform:rotate(12deg) scale(${1.5 - .5 * outBack(k(t, it.tag, .2))});box-shadow:10px 12px 0 rgba(0,0,0,.35)"><span style="font:400 ${it.price.length > 4 ? 54 : 66}px/1 var(--sign);color:var(--red)">${it.price}</span></div>` : ''}
    </div>`;
  });
  if (t >= b) {   // «¡Tómele foto, póngale precio, y a vender!»
    const vf = t >= BT.foto, c = 'border-color:#fff;border-style:solid;position:absolute;width:120px;height:120px';
    if (vf) h += `<div class="L" style="pointer-events:none"><i style="${c};left:110px;top:520px;border-width:12px 0 0 12px"></i><i style="${c};right:110px;top:520px;border-width:12px 12px 0 0"></i>
      <i style="${c};left:110px;top:1060px;border-width:0 0 12px 12px"></i><i style="${c};right:110px;top:1060px;border-width:0 12px 12px 0"></i></div>`;
    h += `<div class="c" style="top:380px;${slam(t, b, -2)}"><span style="display:inline-block;background:#fff;color:var(--navy);font:400 70px/1 var(--sign);padding:16px 28px;border-radius:14px;border:8px solid var(--navy)">TÓMELE FOTO</span></div>
      <div class="c" style="top:1300px;${slam(t, BT.precio, 3)}"><span style="display:inline-block;background:var(--pink);color:#fff;font:400 66px/1 var(--sign);padding:16px 28px;border-radius:14px;border:8px solid #fff">PÓNGALE PRECIO</span></div>
      <div class="c" style="top:1430px;${slam(t, BT.vender, -4)}"><span style="display:inline-block;background:var(--yel);border:10px solid var(--navy);border-radius:18px;padding:12px 30px 18px"><span style="font:400 84px/1 var(--sign);color:var(--navy);text-shadow:5px 5px 0 var(--red)">¡Y A VENDER!</span></span></div>`
      + flash(t, BT.foto, '#fff', .16);
  }
  return h + captions(t);
};

// «El regalo de tu tía»
DRAW.bot02 = t => {
  const { drop, freeze, sello: S, B } = R;
  if (t >= S) return sello(t, S);
  if (t < drop) {   // the gift shakes harder and harder until the drop opens it
    const wob = Math.sin(t * (14 + t * 10)) * (2 + 6 * t / drop);
    return `<div class="L" style="background:radial-gradient(ellipse at 50% 58%,#7a1840,#2a0c1c 70%)"></div>${papel(t, 0)}
      <div class="c ro" style="top:300px;font-size:104px;${slam(t, .25, -2)}">¿QUÉ TE REGALÓ</div>
      <div class="c ro" style="top:430px;font-size:118px;${slam(t, .95, 2)}">TU TÍA?</div>
      <div style="position:absolute;left:290px;width:500px;top:720px;transform:rotate(${wob}deg) translateY(${Math.abs(Math.sin(t * 9)) * -18 * t / drop}px);filter:drop-shadow(18px 22px 0 rgba(0,0,0,.4))">${ART.regalo()}</div>
      ${captions(t)}`;
  }
  const frozen = t >= freeze;
  const z = frozen ? 1.06 + .1 * inOut(k(t, freeze, S - freeze)) : (t < drop + .3 ? 1.16 - .16 * outCub(k(t, drop, .3)) : punch(t, B, drop, .045));
  clipImg.style.transform = `scale(${z})`;
  clipImg.style.filter = frozen ? 'grayscale(1) contrast(1.5) brightness(1.1)' : 'saturate(1.12) contrast(1.04)';
  let h = '';
  if (t < drop + .7) {   // the gift bursts: paper and ribbon flying out
    const q = k(t, drop, .7);
    for (let i = 0; i < 26; i++) { const a = i * 2.39, r = 120 + 900 * outCub(q) * (.5 + (i % 5) / 8);
      h += `<i style="position:absolute;left:${540 + Math.cos(a) * r}px;top:${960 + Math.sin(a) * r + 600 * q * q}px;width:${30 + (i % 3) * 14}px;height:${16 + (i % 4) * 8}px;background:${['#E63B2E', '#FFD400', '#FF2E88', '#2EC4C9'][i % 4]};transform:rotate(${a * 57 + q * 720}deg);opacity:${1 - q}"></i>`; }
  }
  if (!frozen) {
    h += `<div class="c" style="top:150px"><div style="display:inline-block;background:var(--pink);padding:22px 30px 28px;border:8px solid #fff;box-shadow:12px 14px 0 rgba(0,0,0,.35);transform:rotate(-2.5deg);${t < drop + .5 ? slam(t, drop + .02, -2.5) : ''}"><div class="ro" style="font-size:88px">EL REGALO</div><div class="ro" style="font-size:88px;margin-top:4px">DE TU TÍA</div></div></div>`;
    const label = (at, txt, x, y, ax, ay) => t < at ? '' : `<svg style="position:absolute;inset:0;width:1080px;height:1920px;overflow:visible"><path d="M${x + 150} ${y + 110} Q${(x + ax) / 2 + 60} ${(y + ay) / 2} ${ax} ${ay}" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="${900 * outCub(k(t, at, .3))} 900" stroke-linecap="round"/><circle cx="${ax}" cy="${ay}" r="14" fill="#fff"/></svg>
      <div style="position:absolute;left:${x}px;top:${y}px;background:#fff;border:8px solid var(--navy);border-radius:14px;padding:12px 22px;transform:rotate(-4deg);${slam(t, at, -4)}"><span style="font:400 60px/1 var(--hand);color:var(--red)">${txt}</span></div>`;
    h += label(R.sueter, 'suéter nº 3', 640, 640, 560, 940) + label(R.termo, 'termo nº 4', 90, 1310, 320, 1150);
  } else {
    h += `<div class="L" style="background:linear-gradient(160deg,rgba(255,46,136,.75),rgba(255,212,0,.55));mix-blend-mode:multiply"></div><div class="halftone"></div>
      <div class="c ro" style="top:380px;font-size:150px;${slam(t, freeze + .02, -3)}">¡VÉNDELO!</div>
      <div class="c" style="top:600px;font:400 110px/1 var(--hand);color:#fff;-webkit-text-stroke:4px var(--navy);paint-order:stroke fill;${slam(t, freeze + .55, 2)}">en tu Puesto</div>`;
  }
  return h + flash(t, drop, '#fff', .14) + flash(t, freeze, '#FFD400', .12) + captions(t);
};

DRAW.pas02 = DRAW.pas01;

// wave 3 · wrapped candies raining down after the piñata breaks (drawn: an oval with twisted ends, posada colours)
function candy(t, t0, n = 46) {
  if (t < t0) return '';
  const cols = ['#FF2E88', '#FFD400', '#2EC4C9', '#7C5CFF', '#FF7A00', '#E63B2E', '#1C7F47', '#FFFFFF'];
  let h = '';
  for (let i = 0; i < n; i++) {
    const r1 = (Math.sin(i * 91.7) + 1) / 2, r2 = (Math.sin(i * 37.3 + 1) + 1) / 2, d = (i % 7) * .09;
    const lt = (t - t0 - d) * (R.slow && t < R.slow[1] ? .55 : 1);
    if (lt < 0) continue;
    const x = 520 + (r1 - .5) * 980 * Math.min(1, lt * 1.6), y = 160 + (r2 * 140) - 900 * lt + 2600 * lt * lt * .5 + 1100 * lt * .3;
    if (y > 2000) continue;
    const c = cols[i % cols.length], rot = lt * (300 + r2 * 500) * (i % 2 ? 1 : -1), s = .8 + r1 * .7;
    h += `<svg style="position:absolute;left:${x}px;top:${y}px;width:${70 * s}px;height:${40 * s}px;transform:rotate(${rot}deg);filter:drop-shadow(4px 6px 0 rgba(0,0,0,.3))" viewBox="0 0 70 40"><g stroke="#1B2A6B" stroke-width="3.5" stroke-linejoin="round"><path d="M18 20 L3 8 L5 32 Z" fill="${c}"/><path d="M52 20 L67 8 L65 32 Z" fill="${c}"/><ellipse cx="35" cy="20" rx="19" ry="14" fill="${c}"/><path d="M26 12 Q35 8 44 12" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/></g></svg>`;
  }
  return h;
}
// a question slammed on the lower half (the botarga is the hero up top), with the trade's drawing as a sticker
function askLow(t, at, until, txt, art, col) {
  if (t < at - .01 || t >= until) return '';
  const lines = txt.split('|'), out = until - t < .15 ? cl((until - t) / .15) : 1;
  return `<div class="L" style="opacity:${out}">
    <div style="position:absolute;left:70px;top:1010px;width:250px;height:190px;background:#fff;border:8px solid var(--navy);border-radius:20px;padding:12px;transform:rotate(-6deg) scale(${.5 + .5 * outBack(k(t, at + .05, .25))});box-shadow:10px 12px 0 rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center">${ART[art]().replace('<svg ', '<svg style="max-width:100%;max-height:100%" ')}</div>
    ${lines.map((l, j) => neonLine(l, 1200 + j * 108, 92, col, slam(t, at + j * .3, j ? 2 : -2))).join('')}</div>`;
}
const lamina = (t, at, l1, l2, size = 84) => `<div class="c" style="top:150px"><div style="display:inline-block;background:var(--pink);padding:20px 30px 26px;border:8px solid #fff;box-shadow:12px 14px 0 rgba(0,0,0,.35);transform:rotate(-2.5deg);${slam(t, at, -2.5)}"><div class="ro" style="font-size:${size}px">${l1}</div>${l2 ? `<div class="ro" style="font-size:${size}px;margin-top:4px">${l2}</div>` : ''}</div></div>`;
const stamp = (t, at, txt, top, size = 92) => `<div class="c" style="top:${top}px;${slam(t, at, -5, .2)}"><span style="display:inline-block;background:var(--yel);border:10px solid var(--navy);border-radius:18px;padding:16px 34px 22px;box-shadow:12px 14px 0 rgba(0,0,0,.4)"><span style="font:400 ${size}px/1 var(--sign);color:var(--navy);text-shadow:5px 5px 0 var(--red)">${txt}</span></span></div>`;
function freezeCard(t, F) {   // the comic-book freeze every botarga reel lands on
  return `<div class="L" style="background:linear-gradient(160deg,rgba(255,46,136,.75),rgba(255,212,0,.55));mix-blend-mode:multiply"></div><div class="halftone"></div>`;
}

// «La posada»: misses, misses, the smash on the drop (the music opens, candy in slow motion), then who sold it all
DRAW.bot03 = t => {
  const { smash, freeze, sello: S, B, q, alguien, hook } = R;
  if (t >= S) return sello(t, S);
  const frozen = t >= freeze, slow = R.slow && t >= R.slow[0] && t < R.slow[1];
  const z = frozen ? 1.06 + .1 * inOut(k(t, freeze, S - freeze)) : t < smash ? 1.04 + .05 * (t / smash) : (t < smash + .3 ? 1.2 - .14 * outCub(k(t, smash, .3)) : 1.06 * punch(t, B, smash, .04));
  clipImg.style.transformOrigin = '45% 40%';
  clipImg.style.transform = `scale(${z}) ${shake(t, smash, 26, .3)}`;
  clipImg.style.filter = frozen ? 'grayscale(1) contrast(1.5) brightness(1.1)' : slow ? 'saturate(1.45) contrast(1.12) brightness(1.06)' : t < smash ? 'saturate(1.05) brightness(.92)' : 'saturate(1.2) contrast(1.06)';
  let h = `<div class="L" style="background:radial-gradient(ellipse at 50% 45%,transparent 40%,rgba(10,4,18,${slow ? .55 : .35}) 100%)"></div>`;
  if (slow) h += `<div style="position:absolute;right:70px;top:420px;font:400 34px/1 var(--sign);color:#fff;background:#000a;padding:8px 14px;border-radius:6px;letter-spacing:4px;opacity:${.6 + .4 * Math.sin(t * 14)}">● CÁMARA LENTA</div>`;
  if (t < smash) h += lamina(t, .1, '¡A ROMPER', 'LA PIÑATA!', 80);
  if (!frozen) {
    h += askLow(t, q[0].at, q[1].at, '¿QUIÉN HIZO|LOS TAMALES?', 'tamales', 'var(--l3)');
    h += askLow(t, q[1].at, smash, '¿QUIÉN VENDIÓ|LA PIÑATA?', 'pinata', 'var(--l2)');
    h += askLow(t, q[2].at, alguien, '¿QUIÉN RENTÓ|LAS SILLAS?', 'rentas', 'var(--l1)');
    if (t >= alguien) h += `<div class="c" style="top:1180px;${slam(t, alguien, -3)}"><span style="display:inline-block;background:var(--pink);padding:18px 34px 26px;border:8px solid #fff;box-shadow:12px 14px 0 rgba(0,0,0,.35)"><span class="ro" style="font-size:96px">¡ALGUIEN<br>DEL BARRIO!</span></span></div>`;
  }
  // (the clip's own candy does the work: drawn candy on top of real footage looked pasted on)
  if (frozen) {
    h += freezeCard(t) + `<div class="c ro" style="top:330px;font-size:170px;${slam(t, freeze + .02, -3)}">¿Y TÚ</div>
      <div class="c ro" style="top:520px;font-size:118px;${slam(t, freeze + .5, 2)}">QUÉ VENDES?</div>${stamp(t, hook, '¡ABRE TU PUESTO!', 1180)}`;
  }
  return h + flash(t, smash, '#fff', .16) + flash(t, freeze, '#FFD400', .12) + (frozen && t - hook < .2 && t >= hook ? `<div class="L" style="transform:${shake(t, hook, 14, .2)}"></div>` : '');
};

// «El Rey Mago»: the rosca is cut to T3; the muñeco comes up, the tape stops, crash zoom in silence: «¿Te salió el
// muñeco?»; «¡Ya debes los tamales!» drops T1 (the remix), and the freeze: «¿Los haces tú? ¡Véndelos en tu Puesto!»
DRAW.bot04 = t => {
  const { reveal, tam, freeze, sello: S, B, B2, vende } = R;
  if (t >= S) return sello(t, S);
  const frozen = t >= freeze, held = t >= reveal && t < tam;
  let z, origin = '50% 50%';
  if (held) { origin = '73% 44%'; z = 1.04 + .62 * outCub(k(t, reveal, .22)) + .04 * (t - reveal); }
  else if (frozen) z = 1.06 + .1 * inOut(k(t, freeze, S - freeze));
  else if (t >= tam) z = (t < tam + .3 ? 1.3 - .24 * outCub(k(t, tam, .3)) : 1.06 * punch(t, B2, tam, .05));
  else z = 1.03 + .04 * (t / reveal) * punch(t, B, 0, .012);
  clipImg.style.transformOrigin = origin;
  clipImg.style.transform = `scale(${z}) ${shake(t, tam, 24, .25)}`;
  clipImg.style.filter = frozen ? 'grayscale(1) contrast(1.5) brightness(1.1)' : held ? 'saturate(.9) contrast(1.15) brightness(.95)' : 'saturate(1.15) contrast(1.04)';
  let h = '';
  if (t < reveal) h += lamina(t, .1, '¡DÍA DE REYES!', '', 86);
  if (held) {   // the silence: a dark vignette, the circle drawn round the muñeco, the question
    const c = outCub(k(t, reveal + .12, .35));
    h += `<div class="L" style="background:radial-gradient(circle 240px at 73% 44%,transparent 60%,rgba(8,4,14,.72) 100%)"></div>
      <svg style="position:absolute;inset:0;width:1080px;height:1920px"><circle cx="788" cy="845" r="170" fill="none" stroke="#FFD400" stroke-width="12" stroke-linecap="round" stroke-dasharray="${1194 * c} 1194" transform="rotate(-100 788 845)" style="filter:drop-shadow(0 0 14px #FFD400)"/></svg>
      ${neonLine('¿TE SALIÓ', 250, 124, 'var(--l3)', slam(t, R.ask, -3))}${neonLine('EL MUÑECO?', 390, 124, 'var(--l2)', slam(t, R.ask + .45, 2))}`;
  }
  if (t >= tam && !frozen) {
    h += `<div class="c ro" style="top:230px;font-size:126px;${slam(t, tam, -3)}">¡YA DEBES</div>
      <div class="c" style="top:390px;${slam(t, tam + .35, 2)}"><span style="display:inline-block;background:var(--pink);padding:16px 34px 24px;border:8px solid #fff;box-shadow:12px 14px 0 rgba(0,0,0,.35)"><span class="ro" style="font-size:110px">LOS TAMALES!</span></span></div>
      <div style="position:absolute;left:60px;top:1060px;width:330px;transform:rotate(-8deg) scale(${.4 + .6 * outBack(k(t, tam + .6, .3))});filter:drop-shadow(12px 14px 0 rgba(0,0,0,.4));opacity:${t >= tam + .6 ? 1 : 0}">${ART.tamales()}</div>
      <div style="position:absolute;right:170px;top:1090px;width:220px;background:#fff;border:8px solid var(--navy);border-radius:14px;text-align:center;transform:rotate(7deg);overflow:hidden;box-shadow:10px 12px 0 rgba(0,0,0,.35);${slam(t, tam + 1.0, 7)}"><div style="background:var(--red);color:#fff;font:400 34px/1 var(--sign);padding:10px 0">FEBRERO</div><div style="font:400 120px/1.1 var(--disp);color:var(--navy)">2</div></div>`;
  }
  if (frozen) {
    h += freezeCard(t) + `${neonLine('¿LOS HACES TÚ?', 320, 84, '#fff', slam(t, freeze + .02, -2))}
      <div class="c ro" style="top:470px;font-size:150px;${slam(t, vende, -3)}">¡VÉNDELOS!</div>
      <div class="c" style="top:680px;font:400 110px/1 var(--hand);color:#fff;-webkit-text-stroke:4px var(--navy);paint-order:stroke fill;${slam(t, vende + .4, 2)}">en tu Puesto</div>`;
  }
  return h + flash(t, reveal, '#fff', .08) + flash(t, tam, '#FFD400', .14) + flash(t, freeze, '#fff', .1);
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
    if (reel.zoom) frame0.style.transformOrigin = '50% 88%';   // the sign grows upwards, away from the captions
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
