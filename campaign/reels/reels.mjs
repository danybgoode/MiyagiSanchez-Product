// The reels, as data: track, where it starts, the beat, the clip, every voice and sound cue, and the captions.
// render.mjs mixes the sound from this; stage.js draws the picture from the same object (passed into the page), so a
// cue moved here moves in both. Times are seconds of the reel. The look lives in stage.js.
const REF = new URL('../../references/videocampaign/', import.meta.url).pathname;

export const TRACKS = {          // tempo from beats.mjs (Despacho's detector), drops found from the energy envelope
  T1: { file: `${REF}T1.mp3`, bpm: 103.5, phase: 0.313, drops: [12.487, 47.849] },   // cumbia sonidera
  T2: { file: `${REF}T2.mp3`, bpm: 80.75, phase: 0.023, drops: [11.912, 23.8] },    // cumbia rebajada
  T3: { file: `${REF}T3.mp3`, bpm: 107.75, phase: 0.279, drops: [3.62, 16.427] },    // tropical, brass
  T4: { file: `${REF}t4.mp3`, bpm: 117.5, phase: 0.174, drops: [5.28, 30.302] },
};
export const CLIPS = {
  sonidero: { file: `${REF}Llama_dances_at_market_stall_9857593c.mp4`, seconds: 7.93 },
  tia: { file: `${REF}Llama_mascot_dances_cumbia_step_9cf11aba.mp4`, seconds: 7.93 },
  pinata: { file: `${REF}Llama_mascot_smashes_piñata_49427480.mp4`, seconds: 7.93 },   // misses twice, smashes at 4.56 s
  rosca: { file: `${REF}Llama_finds_figurine_in_rosca_c42c2aa8.mp4`, seconds: 7.93 },    // the muñeco is up from 3.9 s
};
export const STILLS = {
  sonidero: `${REF}Gemini_Generated_Image_r5ukugr5ukugr5uk.jpeg`,
  tia: `${REF}Gemini_Generated_Image_l2q6ujl2q6ujl2q6.jpeg`,
  posada: `${REF}ChatGPT Image Dec 8, 2026 at 08_02_42 PM.png`,
  rosca: `${REF}Festive Llama Presents Rosca de Reyes.png`,
};
// music treatments (render.mjs): rate < 1 slows and lowers the track (a rebajada); muffle = [from, to] in reel seconds,
// the track heard through a wall until the door opens; at = reel second the music starts. Beds: [name, at, dur, gain].
import fs from 'node:fs';
const VO = new URL('./vo/', import.meta.url).pathname;
const line = id => JSON.parse(fs.readFileSync(`${VO}${id}.json`, 'utf8'));
const words = id => line(id).words;
const speech = id => { const w = words(id); return w[w.length - 1].end; };   // seconds until the last word ends
const beatOf = (track, k, from) => { const B = 60 / TRACKS[track].bpm; return +(from + k * B).toFixed(3); };

// Every reel ends on the same sign (the sello) and the same spoken tag: the brand's sound.
const SELLO = 3.5;
const upTo = B => x => +(Math.ceil(x / B - 1e-6) * B).toFixed(3);   // the next beat at or after x
const END = [[0, 0, '¡Abre tu Puesto gratis!'], [0, 0, 'Miyagi Sánchez']];
const endCaps = sello => [[sello + 0.15, sello + 1.4, END[0][2]], [sello + 2.4, sello + 9, END[1][2]]];
const brand = sello => [['zap', sello - 0.05, 0.7], ['slam', sello, 0.8]];

// «Pase de lista», as a recipe (wave 3): the roll call's timing from the recorded lines, snapped to the track's beat
function lista({ id, title, track, from, rate = 1, a = 0.12, intro, trades, hook, close, closeCopy, introCopy, still, music, beds = [], open = [], cover, caption }) {
  const B = 60 / (TRACKS[track].bpm * rate), up = upTo(B);
  let t = up(a + speech(intro) + 0.2);
  for (const x of trades) { x.at = t; x.hook = up(t + speech(x.q) + 0.1); t = up(x.hook + speech(hook) + 0.2); }
  const c = t, sello = up(c + speech(close) + 0.4), end = +(sello + 8 * B).toFixed(3);
  const aw = words(intro).map(w => +(a + w.start).toFixed(3)), cw = words(close).map(w => +(c + w.start).toFixed(3));
  const M = { ...(typeof music === 'function' ? music(trades) : music), ...(rate !== 1 ? { rate } : {}) };
  return {
    id, title, track, from, B, dur: end, sello, still, trades, close: c,
    intro: { at: a, comerciantes: aw[1] ?? a + 1, abrio: aw[2] ?? a + 2.2, miyagi: null }, introCopy,
    closeAt: { l1: cw[0] ?? c, l2: cw[2] ?? c + .6, big: cw[4] ?? c + 1.2 }, closeCopy,
    music: M, beds,
    voice: [[intro, a], ...trades.flatMap(x => [[x.q, x.at], [hook, x.hook]]), [close, c], ['tag', sello + 0.08, 1.12]],
    sfx: [...open, ...trades.flatMap(x => [['whoosh', x.at - 0.12, 0.5], ['zap', x.hook - 0.05, 0.7], ['slam', x.hook, 0.85]]), ['slam', cw[4] ?? c + 1.2, 0.7], ...brand(sello)],
    captions: endCaps(sello), cover, ai: true, caption,
  };
}
// a barda painted on the beat, then the MC's one line (wave 3): paint = [[layer, from beat, to beat]]
function rotulo({ id, title, track, from, rate = 1, brushGain = 0.5, voices = [], art, paint, line, lineCaps, lead = 0, extra = {}, beds = [], sfx = [], music, cover, caption }) {
  const B = 60 / (TRACKS[track].bpm * rate), up = upTo(B);
  const painted = Math.max(...paint.map(p => p[2])) * B, read = up(painted + 0.15 + lead);
  const lw = words(line).map(w => +(read + w.start).toFixed(3)), sello = up(read + speech(line) + 0.4), end = +(sello + 8 * B).toFixed(3);
  const caps = lineCaps.map(([i, j, txt], n) => [lw[i] ?? read, n < lineCaps.length - 1 ? (lw[lineCaps[n + 1][0]] ?? sello) - 0.03 : sello, txt]);
  const R = {
    id, title, track, from, B, dur: end, sello, art, paint, read, shrink: null, zoom: 1.2, capTop: 1420,
    music: { ...(music || {}), ...(rate !== 1 ? { rate } : {}) }, beds,
    voice: [...voices, [line, read], ['tag', sello + 0.08, 1.12]],
    sfx: [...sfx, ['zap', read - 0.05, 0.4], ...brand(sello)],
    captions: [...caps, ...endCaps(sello)], cover, ai: true, caption, ...extra,
  };
  for (const [, a, b] of paint) for (let k = Math.ceil(a); k < b; k++) R.sfx.push(['brush', +(k * B).toFixed(3), brushGain]);
  return R;
}
const ROT_PAINT = [['.b-event', 0.5, 2.5], ['.b-plaque', 2.5, 3.5], ['.b-mega', 3.5, 7], ['.b-sub', 7, 9], ['.b-bottom', 9, 10.5]];

export const REELS = {
  // «La Llama llegó al tianguis»: the hero. Breakdown → drop on the cut to the dancing botarga → scratch → freeze → sign.
  bot01: (() => {
    const tr = 'T1', B = 60 / TRACKS[tr].bpm, from = +(TRACKS[tr].drops[1] - 3 * B).toFixed(3);   // 3 beats of breakdown first
    const drop = +(3 * B).toFixed(3), scratch = +(drop + 6 * B).toFixed(3), freeze = +(drop + 13 * B).toFixed(3), sello = +(drop + 16 * B).toFixed(3);
    const end = +(drop + 24 * B).toFixed(3);   // 8 beats of sign: the spoken tag (sped up 12%) fits, and no longer
    return {
      id: 'bot01', title: 'La Llama llegó al tianguis', track: tr, from, B, dur: end, drop, scratch, freeze, sello,
      clip: 'sonidero', clipGain: 0.22,
      // clip time for reel time t: plays from the drop, scratches back a quarter of a beat on «scratch», runs 1.2× to
      // land on the point at the camera, then holds (the freeze)
      clipMap: [[drop, 0, 1], [scratch, scratch - drop, -1.5], [scratch + B / 2, scratch - drop - 1.5 * B / 2, 1.2]],
      voice: [['bot01-a', 0.06], ['bot01-b', 5.8], ['tag', sello + 0.08, 1.12]],
      sfx: [['horn', 0.0, 0.5], ['zap', drop - 0.05, 0.9], ['slam', drop, 0.8], ['scratch', scratch, 0.7], ['slam', freeze, 0.9], ['zap', sello - 0.05, 0.7], ['slam', sello, 0.8]],
      captions: [
        [0.08, 0.86, '¡Atención,'], [0.88, 1.22, 'atención,'], [1.24, 2.1, 'barrio!'],
        [2.3, 2.9, '¡Llegó la'], [2.98, 3.46, 'llama al'], [3.54, 4.9, 'tianguis!'],
        [5.86, 6.62, '¡Saludos pa\' todos'], [6.62, 7.36, 'los que ya abrieron'], [7.6, 9.0, 'su Puesto!'],
        [sello + 0.15, sello + 1.4, '¡Abre tu Puesto gratis!'], [sello + 2.4, sello + 9, 'Miyagi Sánchez'],
      ],
      cover: 2.2, ai: true,
      caption: 'Llegó la llama al tianguis 🔊 ¿Y tú qué vendes?\n\nAbre tu Puesto gratis: foto, precio y trato directo. Link en el perfil.\n\n#sonidero #cumbia #tianguis #emprendedoresmexicanos #cdmx',
    };
  })(),

  // «Pase de lista»: the MC calls the trades one by one, and the answer is always the same: «¡Abre tu Puesto!».
  // Owner's pick (8 Dec 2026, concept A). Cues come from the recorded lines (vo/*.json), snapped up to the beat, so a
  // re-recorded line cannot push the picture off the music.
  lista01: (() => {
    const tr = 'T3', B = 60 / TRACKS[tr].bpm, from = +(TRACKS[tr].drops[0] - 0.02).toFixed(3);
    const up = x => +(Math.ceil(x / B - 1e-6) * B).toFixed(3);          // next beat at or after x
    const A_TEMPO = 1.18, a = 0.15, aEnd = a + speech('lista-a') / A_TEMPO;
    const trades = [
      { q: 'lista-q1', ask: '¿Rentas mesas,|sillas y tablones?', art: 'rentas' },
      { q: 'lista-q2', ask: '¿Vendes ropa?', art: 'ropa' },
      { q: 'lista-q3', ask: '¿Haces postres?', art: 'postres' },
    ];
    let t = up(aEnd + 0.2);
    for (const tr of trades) { tr.at = t; tr.hook = up(t + speech(tr.q) + 0.1); t = up(tr.hook + speech('lista-hook') + 0.2); }
    const close = t, sello = up(close + speech('lista-close') + 0.35), end = +(sello + 8 * B).toFixed(3);
    const aw = words('lista-a').map(w => +(a + w.start / A_TEMPO).toFixed(3)), cw = words('lista-close').map(w => +(close + w.start).toFixed(3));
    return {
      id: 'lista01', title: 'Pase de lista', track: 'T3', from, B, dur: end, sello, still: 'sonidero', trades, close,
      intro: { at: a, comerciantes: aw[1] ?? a + .7, abrio: aw[2] ?? a + 2.1, miyagi: aw[aw.length - 2] ?? a + 4.6 },
      closeAt: { gratis: cw[0] ?? close, empieza: cw[2] ?? close + 1 },
      voice: [['lista-a', a, A_TEMPO], ...trades.flatMap(x => [[x.q, x.at], ['lista-hook', x.hook]]), ['lista-close', close], ['tag', sello + 0.08, 1.12]],
      sfx: [['horn', 0.0, 0.45], ...trades.flatMap(x => [['whoosh', x.at - 0.12, 0.5], ['zap', x.hook - 0.05, 0.7], ['slam', x.hook, 0.85]]), ['slam', close, 0.6], ['zap', sello - 0.05, 0.7], ['slam', sello, 0.8]],
      captions: [[sello + 0.15, sello + 1.4, '¡Abre tu Puesto gratis!'], [sello + 2.4, sello + 9, 'Miyagi Sánchez']],
      cover: 10.6, ai: true,   // the table under the awning, stamped
      caption: '¡Atención, comerciantes! Abrió el nuevo marketplace del barrio.\n\n¿Rentas mesas, sillas y tablones? ¿Vendes ropa? ¿Haces postres? Abre tu Puesto gratis y empieza a vender hoy. Link en el perfil.\n\n#comerciantes #tianguis #emprendedoresmexicanos #sonidero #cdmx',
    };
  })(),

  // «Rótulo en vivo»: the barda gets painted on the beat, then the wall shrinks into a phone («…y ahora en tu cel»).
  rot01: (() => {
    const tr = 'T2', B = 60 / TRACKS[tr].bpm, from = +(TRACKS[tr].drops[0] - 0.01).toFixed(3);
    const shrink = +(11 * B).toFixed(3), sello = +(14 * B).toFixed(3), end = +(20 * B).toFixed(3);
    return {
      id: 'rot01', title: 'Rótulo en vivo: el marketplace del barrio', track: tr, from, B, dur: end, shrink, sello, art: 'b-volvio',
      // which layer of the barda is painted between which beats
      paint: [['.b-script', 0.5, 3], ['.b-plaque', 3, 4], ['.b-mega', 4, 7.5], ['.b-sub', 7.5, 9.5], ['.b-bottom', 9.5, 10.6]],
      voice: [['tag', sello + 0.08, 1.12]],
      sfx: [['whoosh', shrink - 0.1, 0.6], ['zap', sello - 0.05, 0.7], ['slam', sello, 0.8]],
      captions: [[sello + 0.15, sello + 1.4, '¡Abre tu Puesto gratis!'], [sello + 2.4, sello + 9, 'Miyagi Sánchez']],
      cover: 9.0, ai: true,   // the spoken tag is a synthetic voice: labelled
      caption: 'Volvió el marketplace del barrio… y ahora en tu cel 🖌️\n\nTómale foto a lo que ya no usas, ponle precio y trata directo. Tu Puesto es gratis: link en el perfil.\n\n#rotulos #rotulosmexicanos #arteurbano #emprendedoresmexicanos #cdmx',
    };
  })(),

  // «¡Pásele, pásele!»: the tianguis patter. Items drop onto the crate one per call, each gets its price sticker and the
  // register rings; then «tómele foto (flash), póngale precio (sticker), y a vender (stamp)». T1 slowed into a rebajada.
  pas01: (() => {
    const tr = 'T1', rate = 0.84, B = 60 / (TRACKS[tr].bpm * rate), up = x => +(Math.ceil(x / B - 1e-6) * B).toFixed(3);
    const from = +(TRACKS[tr].drops[0] - 2 * 60 / TRACKS[tr].bpm).toFixed(3), drop = +(2 * B).toFixed(3);
    const a = 0.1, items = [
      { v: 'pas-i1', art: 'bici', price: '$1,800' }, { v: 'pas-i2', art: 'licuadora', price: '$350' },
      { v: 'pas-i3', art: 'ropa', price: '$80' }, { v: 'pas-i4', art: 'caminadora', price: '$2,500' }];
    let t = up(Math.max(drop, a + speech('pas-a') + 0.05));
    for (const it of items) { it.at = t; it.tag = +(t + speech(it.v) + 0.05).toFixed(3); t = up(it.tag + 0.25); }
    const b = t, bw = words('pas-b').map(w => +(b + w.start).toFixed(3));
    const sello = up(b + speech('pas-b') + 0.45), end = +(sello + Math.ceil(4.45 / B) * B).toFixed(3);
    return {
      id: 'pas01', title: '¡Pásele, pásele!', track: tr, from, B, dur: end, drop, sello, still: 'tia', items, b,
      beats: { foto: bw[1] ?? b + .4, precio: bw[3] ?? b + 1.2, vender: bw[6] ?? b + 1.9 },
      music: { rate },
      beds: [['crowd', 0, sello, 0.22]],
      voice: [['pas-a', a], ...items.map(it => [it.v, it.at]), ['pas-b', b], ['tag', sello + 0.08, 1.12]],
      sfx: [['airhorn', 0.0, 0.32], ...items.flatMap(it => [['whoosh', it.at - .1, .45], ['slam', it.at + .12, .6], ['register', it.tag, .7]]),
        ['zap', (bw[1] ?? b + .4) - .02, .5], ['slam', bw[3] ?? b + 1.2, .6], ['slam', bw[6] ?? b + 1.9, .9], ['zap', sello - 0.05, 0.7], ['slam', sello, 0.8]],
      captions: [[a, a + 1.2, '¡Pásele, pásele!'], [a + 1.25, items[0].at, '¿Qué va a vender, joven?'],
        [sello + 0.15, sello + 1.4, '¡Abre tu Puesto gratis!'], [sello + 2.4, sello + 9, 'Miyagi Sánchez']],
      cover: 2.6, ai: true,   // «¡Pásele, pásele! ¿Qué va a vender, joven?»
      caption: '¡Pásele, pásele! ¿Qué va a vender, joven?\n\nLa bici, la licuadora, la ropa que ya no usas, la caminadora: tómele foto, póngale precio y a vender. Tu Puesto es gratis. Link en el perfil.\n\n#tianguis #pasele #emprendedoresmexicanos #cdmx #ventas',
    };
  })(),

  // «Pase de lista: posadas»: the approved format, the season's trades. t4, muffled until the first question.
  lista02: (() => {
    const tr = 'T4', B = 60 / TRACKS[tr].bpm, up = x => +(Math.ceil(x / B - 1e-6) * B).toFixed(3);
    const from = +(TRACKS[tr].drops[0] - 4 * B).toFixed(3), a = 0.12, aEnd = a + speech('lista2-a');
    const trades = [
      { q: 'lista2-q1', ask: '¿Haces tamales?', art: 'tamales' },
      { q: 'lista2-q2', ask: '¿Vendes piñatas?', art: 'pinata' },
      { q: 'lista2-q3', ask: '¿Vendes juguetes|para Reyes?', art: 'juguetes' },
    ];
    let t = up(aEnd + 0.2);
    for (const x of trades) { x.at = t; x.hook = up(t + speech(x.q) + 0.1); t = up(x.hook + speech('lista-hook') + 0.2); }
    const close = t, sello = up(close + speech('lista-close') + 0.35), end = +(sello + 9 * B).toFixed(3);
    const aw = words('lista2-a').map(w => +(a + w.start).toFixed(3)), cw = words('lista-close').map(w => +(close + w.start).toFixed(3));
    return {
      id: 'lista02', title: 'Pase de lista: posadas', track: tr, from, B, dur: end, sello, still: 'sonidero', trades, close,
      intro: { at: a, comerciantes: aw[1] ?? a + 1, abrio: aw[2] ?? a + 2.2, miyagi: null },
      introCopy: { l1: '¡ATENCIÓN,', l2: 'COMERCIANTES!', sub: '¡Ya vienen las posadas!' },
      closeAt: { gratis: cw[0] ?? close, empieza: cw[2] ?? close + 1 },
      music: { muffle: [0, trades[0].at] },
      voice: [['lista2-a', a], ...trades.flatMap(x => [[x.q, x.at], ['lista-hook', x.hook]]), ['lista-close', close], ['tag', sello + 0.08, 1.12]],
      sfx: [['airhorn', 0.0, 0.35], ['cheer', trades[0].at - 0.1, 0.35], ...trades.flatMap(x => [['whoosh', x.at - 0.12, 0.5], ['zap', x.hook - 0.05, 0.7], ['slam', x.hook, 0.85]]), ['slam', close, 0.6], ['zap', sello - 0.05, 0.7], ['slam', sello, 0.8]],
      captions: [[sello + 0.15, sello + 1.4, '¡Abre tu Puesto gratis!'], [sello + 2.4, sello + 9, 'Miyagi Sánchez']],
      cover: 3.6, ai: true,   // «¡Atención, comerciantes! ¡Ya vienen las posadas!»
      caption: '¡Atención, comerciantes! Ya vienen las posadas.\n\n¿Haces tamales? ¿Vendes piñatas? ¿Vendes juguetes para Reyes? Abre tu Puesto gratis y empieza a vender hoy. Link en el perfil.\n\n#posadas #tamales #piñatas #emprendedoresmexicanos #cdmx',
    };
  })(),

  // «Gran venta de aguinaldo»: the barda painted over the market's murmur, then the MC reads it as the wall pushes in.
  rot02: (() => {
    const tr = 'T3', B = 60 / TRACKS[tr].bpm, up = x => +(Math.ceil(x / B - 1e-6) * B).toFixed(3);
    const from = +(TRACKS[tr].drops[1] - 0.02).toFixed(3);
    const paint = [['.b-event', 0.5, 2.5], ['.b-plaque', 2.5, 3.5], ['.b-mega', 3.5, 7], ['.b-sub', 7, 9], ['.b-bottom', 9, 10.5]];
    const read = up(10.5 * B + 0.1), sello = up(read + speech('rot02-a') + 0.35), end = +(sello + 8 * B).toFixed(3);
    return {
      id: 'rot02', title: 'Rótulo: gran venta de aguinaldo', track: tr, from, B, dur: end, sello, art: 'b-aguinaldo', paint, read, shrink: null, zoom: 1.1, capTop: 1420,
      beds: [['crowd', 0, sello, 0.3]],
      voice: [['rot02-a', read], ['tag', sello + 0.08, 1.12]],
      sfx: [['zap', read - 0.05, 0.4], ['zap', sello - 0.05, 0.7], ['slam', sello, 0.8]],
      captions: [[read, read + 1.85, '¡Gran venta de aguinaldo!'], [read + 1.9, read + 3.25, 'Lo que ya no usas,'], [read + 3.3, read + 5.6, 'que alguien más lo estrene'],
        [sello + 0.15, sello + 1.4, '¡Abre tu Puesto gratis!'], [sello + 2.4, sello + 9, 'Miyagi Sánchez']],
      cover: 6.5, ai: true,
      caption: 'Gran venta de aguinaldo Lo que ya no usas, que alguien más lo estrene.\n\nTómale foto, ponle precio y véndelo en tu Puesto. Es gratis: link en el perfil.\n\n#aguinaldo #posadas #rotulos #emprendedoresmexicanos #cdmx',
    };
  })(),

  // «Mejor véndalo usted»: the street pregonero over the crowd (no music), the record scratch, then the drop and the MC.
  rot03: (() => {
    const tr = 'T2', B = 60 / TRACKS[tr].bpm, up = x => +(Math.ceil(x / B - 1e-6) * B).toFixed(3);
    const p0 = 0.35, pw = words('rot03-pregon').map(w => +(p0 + w.start).toFixed(3));
    const scratch = +(p0 + speech('rot03-pregon') + 0.1).toFixed(3), drop = +(scratch + 0.45).toFixed(3);
    const from = +(TRACKS[tr].drops[1] - 0.01).toFixed(3), dropB = k => +(drop + k * B).toFixed(3);
    const a = +(drop + 0.05).toFixed(3), sello = +(drop + Math.ceil((speech('rot03-a') + 0.5) / B) * B).toFixed(3), end = +(sello + 6 * B).toFixed(3);
    // the script line is painted while the pregón plays; the rest on the beat after the drop
    const paint = [['.b-script', p0 / B, (pw[pw.length - 1] + 0.3) / B], ['.b-plaque', drop / B, drop / B + 1], ['.b-mega', drop / B + 1, drop / B + 3.5],
      ['.b-sub', drop / B + 3.5, drop / B + 4.6], ['.b-bottom', drop / B + 4.6, drop / B + 5.4]];
    return {
      id: 'rot03', title: 'Rótulo: mejor véndalo usted', track: tr, from, B, dur: end, sello, art: 'b-fierro', paint, scratch, drop, pregon: pw, shrink: null, zoom: 1.1, capTop: 1420,
      music: { at: drop },
      beds: [['crowd', 0, drop + 0.6, 0.45]],
      voice: [['rot03-pregon', p0], ['rot03-a', a], ['tag', sello + 0.08, 1.12]],
      sfx: [['recscratch', scratch, 0.9], ['slam', drop, 0.9], ['airhorn', drop + 0.02, 0.3], ['zap', sello - 0.05, 0.7], ['slam', sello, 0.8]],
      captions: [[p0, scratch, 'Se compran colchones, tambores, refrigeradores…'], [a, a + 1.35, '¡Mejor véndalo usted!'], [a + 1.4, sello, 'Y póngale usted el precio'],
        [sello + 0.15, sello + 1.4, '¡Abre tu Puesto gratis!'], [sello + 2.4, sello + 9, 'Miyagi Sánchez']],
      cover: 9.5, ai: true,
      caption: 'Se compran colchones, tambores, refrigeradores… ¿o mejor lo vende usted?\n\nEn tu Puesto tú pones el precio y tratas directo. Es gratis: link en el perfil.\n\n#fierroviejo #cdmx #rotulos #emprendedoresmexicanos #ventas',
    };
  })(),

  // «El regalo de tu tía»: the gift shakes, the drop bursts it into the botarga in its tía outfit, labels point at the
  // sweater and the thermos, freeze on the point: «¡Véndelo!». For 26 Dec.
  bot02: (() => {
    const tr = 'T1', B = 60 / TRACKS[tr].bpm, from = +(TRACKS[tr].drops[0] - 4 * B).toFixed(3);
    const drop = +(4 * B).toFixed(3), labels = +(drop + 2 * B).toFixed(3), freeze = +(drop + 11 * B).toFixed(3), sello = +(drop + 15 * B).toFixed(3), end = +(sello + 8 * B).toFixed(3);
    const bw = words('bot02-b').map(w => +(labels + w.start).toFixed(3));
    return {
      id: 'bot02', title: 'El regalo de tu tía', track: tr, from, B, dur: end, drop, freeze, sello, clip: 'tia', clipGain: 0.18,
      clipMap: [[drop, 0, 1.0]], sueter: bw[1] ?? labels + .4, termo: bw[3] ?? labels + 1.6,
      music: { muffle: [0, drop] },
      voice: [['bot02-a', 0.25], ['bot02-b', labels], ['bot02-c', freeze + 0.05], ['tag', sello + 0.08, 1.12]],
      sfx: [['zap', drop - 0.05, 0.8], ['slam', drop, 0.9], ['cheer', drop, 0.35], ['slam', bw[1] ?? labels + .4, .5], ['slam', bw[3] ?? labels + 1.6, .5], ['recscratch', freeze - 0.05, 0.6], ['slam', freeze, 0.9], ['zap', sello - 0.05, 0.7], ['slam', sello, 0.8]],
      captions: [[0.25, drop, '¿Qué te regaló tu tía este año?'], [labels, labels + 1.05, '¿Otro suéter?'], [labels + 1.1, labels + 2.4, '¿Otro termo?'],
        [freeze + 0.05, sello, '¡Véndelo en tu Puesto!'], [sello + 0.15, sello + 1.4, '¡Abre tu Puesto gratis!'], [sello + 2.4, sello + 9, 'Miyagi Sánchez']],
      cover: 4.5, ai: true,
      caption: '¿Qué te regaló tu tía este año? ¿Otro suéter? ¿Otro termo?\n\nVéndelo en tu Puesto: tómale foto, ponle precio y que lo estrene alguien más. Gratis, link en el perfil.\n\n#regalodenavidad #intercambio #emprendedoresmexicanos #cdmx',
    };
  })(),

  // ───────────────────────── wave 3 (8 Dec 2026): the owner picked option A for every reel ─────────────────────────
  // «Pase de lista: la cena de Nochebuena» — food sellers, a week ahead. T2 sped up 10% (a cumbia acelerada, the
  // sonidero style; T3 is only 32 s long), the posada courtyard behind.
  lista03: lista({
    id: 'lista03', title: 'Pase de lista: la cena de Nochebuena', track: 'T2', rate: 1.1, from: +(TRACKS.T2.drops[1] - 0.02).toFixed(3), still: 'posada',
    intro: 'lista3-a', hook: 'lista-hook', close: 'lista3-close',
    trades: [{ q: 'lista3-q1', ask: '¿Haces bacalao?', art: 'bacalao' }, { q: 'lista3-q2', ask: '¿Haces romeritos?', art: 'romeritos' }, { q: 'lista3-q3', ask: '¿Vendes ponche?', art: 'ponche' }],
    introCopy: { l1: '¡ATENCIÓN,', l2: 'COMERCIANTES!', sub: '¡Ya viene la cena|de Nochebuena!' },
    closeCopy: { l1: 'RECIBE PEDIDOS', l2: 'DESDE HOY', big: '¡ES GRATIS!' },
    open: [['bells', 0.0, 0.7], ['airhorn', 0.05, 0.25]],
    cover: 3.6,   // «¡Atención, comerciantes! ¡Ya viene la cena de Nochebuena!»
    caption: '¡Atención, comerciantes! Ya viene la cena de Nochebuena.\n\n¿Haces bacalao? ¿Romeritos? ¿Vendes ponche? Abre tu Puesto gratis y recibe pedidos desde hoy. Link en el perfil.\n\n#nochebuena #bacalao #romeritos #ponche #emprendedoresmexicanos #cdmx',
  }),

  // «Pase de lista: Día de Reyes» — opens on sleigh bells and kids, no music; t4's second drop lands on the first trade
  lista04: lista({
    id: 'lista04', title: 'Pase de lista: Día de Reyes', track: 'T4', from: +(TRACKS.T4.drops[1] - 0.02).toFixed(3), still: 'rosca',
    intro: 'lista4-a', hook: 'lista4-hook', close: 'lista4-close',
    trades: [{ q: 'lista4-q1', ask: '¿Haces roscas?', art: 'rosca' }, { q: 'lista4-q2', ask: '¿Vendes juguetes?', art: 'juguetes' }, { q: 'lista4-q3', ask: '¿Haces|chocolate|y tamales?', art: 'chocolate' }],
    introCopy: { l1: '¡ATENCIÓN,', l2: 'COMERCIANTES!', sub: '¡Ya vienen|los Reyes!' },
    closeCopy: { l1: 'RECIBE PEDIDOS', l2: 'DESDE HOY', big: '¡ES GRATIS!' },
    music: trades => ({ at: +(trades[0].at - 0.02).toFixed(3) }),
    beds: [['crowd', 0, 4, 0.3]],
    open: [['bells', 0.0, 0.8], ['kids', 0.1, 0.35], ['bells', 1.4, 0.5]],
    cover: 3.8,   // «¡Atención, comerciantes! ¡Ya vienen los Reyes!»
    caption: '¡Atención, comerciantes! Ya vienen los Reyes.\n\n¿Haces roscas? ¿Vendes juguetes? ¿Haces chocolate y tamales? Abre tu Puesto gratis y recibe pedidos desde hoy. Link en el perfil.\n\n#diadereyes #roscadereyes #juguetes #emprendedoresmexicanos #cdmx',
  }),

  // «El regalo del intercambio» — the night barda painted by flashlight over crickets; t4 slowed into a rebajada drops
  // and the street lights come on at once
  rot04: (() => {
    const rate = 0.86, B = 60 / (TRACKS.T4.bpm * rate), drop = +(3.5 * B).toFixed(3);
    return rotulo({
      id: 'rot04', title: 'Rótulo: el regalo del intercambio', track: 'T4', rate, from: +(TRACKS.T4.drops[1] - 0.01).toFixed(3), art: 'b-intercambio',
      paint: ROT_PAINT, line: 'rot04-a', lineCaps: [[0, 0, '¿No era para ti?'], [4, 0, '¡Véndelo en tu Puesto!']],
      music: { at: drop }, extra: { night: true, torch: [0, drop], drop, chip: { text: 'DE NOCHE…', icon: 'brush', iconColor: '#FFFFFF', bg: '#1B2A6B', color: '#fff', until: drop } },
      beds: [['crickets', 0, drop + 0.8, 0.55]], sfx: [['slam', drop, 0.9], ['bells', drop, 0.6], ['cheer', drop + 0.02, 0.2]],
      cover: 7.5,
      caption: 'El regalo del intercambio que no era para ti. Sin preguntas, sin rencores.\n\nTómale foto, ponle precio y véndelo en tu Puesto. Es gratis: link en el perfil.\n\n#intercambio #posadas #rotulos #emprendedoresmexicanos #cdmx',
    });
  })(),

  // «Tu vecino lo anda buscando» — a dog, crickets, music from a neighbour's house (muffled) that opens on the big
  // words; the camera starts on the sidewalk and tilts up the wall towards the azotea
  rot05: (() => {
    const B = 60 / TRACKS.T1.bpm;
    return rotulo({
      // T1 is 61.9 s long: its second drop, timed to land as the big words are painted (the door opens)
      id: 'rot05', title: 'Rótulo: tu vecino lo anda buscando', track: 'T1', from: +(TRACKS.T1.drops[1] - 3.5 * B).toFixed(3), art: 'b-vecino',
      paint: ROT_PAINT, line: 'rot05-a', lineCaps: [[0, 0, '¡Bájalo de la azotea'], [4, 0, 'y véndelo en tu Puesto!']],
      music: { muffle: [0, 3.5 * B] },
      extra: { night: true, zoom: 1.24, drop: +(3.5 * B).toFixed(3), pan: [[0, 240], [3.5 * B, 120], [10.5 * B, -170], [11.5 * B, -170]], chip: { text: 'AVISO', icon: 'megaphone', until: 10.5 * B } },
      beds: [['crickets', 0, 3.5 * B + 0.6, 0.5]], sfx: [['dog', 0.15, 0.55], ['dog', 1.5, 0.35], ['slam', 3.5 * B, 0.8], ['cheer', 3.5 * B, 0.18]],
      cover: 8.0,
      caption: 'Aviso a la colonia: tu vecino anda buscando eso que tienes en la azotea.\n\nBájalo, tómale foto, ponle precio y véndelo en tu Puesto. Es gratis: link en el perfil.\n\n#azotea #vecinos #rotulos #emprendedoresmexicanos #cdmx',
    });
  })(),

  // «Feria anual del clóset» — staged like a función: drumroll, spotlights, the megaphone announcer while the top is
  // painted; T3 drops with the air horn when «LA ROPA DE "POR SI ACASO"» goes up, then the MC
  rot06: (() => {
    const tr = 'T3', B = 60 / TRACKS[tr].bpm, p0 = 0.3, pend = p0 + speech('rot06-pregon');
    const drop = +(Math.ceil((pend + 0.15) / B) * B).toFixed(3), db = drop / B;
    const paint = [['.b-event', 0.5, 2.5], ['.b-plaque', db - 1, db], ['.b-mega', db, db + 3], ['.b-sub', db + 3, db + 4.5], ['.b-bottom', db + 4.5, db + 5.5], ['.b-pre', 2.5, db - 1]];
    return rotulo({
      // the brush is noise around 1.8 kHz, inside the megaphone's band: quieter, so the announcer reads
      id: 'rot06', title: 'Rótulo: feria anual del clóset', track: tr, brushGain: 0.22, from: +(TRACKS[tr].drops[0] - 0.02).toFixed(3), art: 'b-porsiacaso',
      paint, voices: [['rot06-pregon', p0]], line: 'rot06-a', lineCaps: [[0, 0, '¿Vendes ropa?'], [2, 0, '¡Abre tu Puesto!'], [5, 0, 'Y la del «por si acaso», también']],
      music: { at: drop }, extra: { night: true, spots: [0, drop], drop, chip: { text: 'FERIA ANUAL', icon: 'megaphone', until: drop } },
      beds: [['drumroll', 0, drop, 0.2], ['crowd', 0, drop + 0.5, 0.12]],   // under the announcer: beds do not duck, so keep them low
      sfx: [['airhorn', drop, 0.4], ['slam', drop, 0.9], ['cheer', drop + 0.05, 0.3]],
      cover: 9.0,
      caption: 'Feria anual del clóset: se presenta la ropa de «por si acaso» (el acaso nunca llegó).\n\n¿Vendes ropa? Abre tu Puesto gratis. Y la del por si acaso, también. Link en el perfil.\n\n#ropa #closet #rotulos #emprendedoresmexicanos #cdmx',
    });
  })(),

  // «Despedida de la caminadora» — painted on T1's build-up; the drop lands on the cut to the botarga dancing the
  // treadmill's farewell, and the MC's new-year line
  rot07: (() => {
    const tr = 'T1', B = 60 / TRACKS[tr].bpm, cut = +(11 * B).toFixed(3);
    const lw = words('rot07-a').map(w => +(cut + 0.12 + w.start).toFixed(3));
    const sello = +(cut + Math.ceil((0.12 + speech('rot07-a') + 0.9) / B) * B).toFixed(3), end = +(sello + 8 * B).toFixed(3);
    const R = {
      id: 'rot07', title: 'Rótulo: despedida de la caminadora', track: tr, from: +(TRACKS[tr].drops[1] - cut).toFixed(3), B, dur: end, sello,
      art: 'b-caminadora', paint: ROT_PAINT, shrink: null, cut, clip: 'sonidero', clipGain: 0, clipMap: [[cut, 0, 1]],
      cutCopy: { title: ['¡GRAN BAILE', 'DE DESPEDIDA!'], a: 'AÑO NUEVO,<br>PROPÓSITO NUEVO:', b: '¡VENDE LO QUE<br>NO USAS!', at: [lw[0] ?? cut + .2, lw[4] ?? cut + 1.6] },
      voice: [['rot07-a', cut + 0.12], ['tag', sello + 0.08, 1.12]],
      sfx: [['whoosh', cut - 0.4, 0.6], ['airhorn', cut, 0.35], ['slam', cut, 0.9], ['cheer', cut + 0.05, 0.3], ...brand(sello)],
      captions: endCaps(sello), cover: 8.2, ai: true,
      caption: 'Gran baile de despedida de la caminadora: tres años de perchero.\n\nAño nuevo, propósito nuevo: tómale foto, ponle precio y véndela en tu Puesto. Gratis, link en el perfil.\n\n#añonuevo #propositos #caminadora #emprendedoresmexicanos #cdmx',
    };
    for (const [, a, b] of ROT_PAINT) for (let k = Math.ceil(a); k < b; k++) R.sfx.push(['brush', +(k * B).toFixed(3), 0.5]);
    return R;
  })(),

  // «¡Gran remate del cuarto de tiliches!» — the patter again, new items; T3 slowed a little, the camera shutter on «foto»
  pas02: (() => {
    const tr = 'T3', rate = 0.92, B = 60 / (TRACKS[tr].bpm * rate), up = upTo(B);
    const from = +(TRACKS[tr].drops[0] - 2 * 60 / TRACKS[tr].bpm).toFixed(3), drop = +(2 * B).toFixed(3);
    const a = 0.1, aw = words('pas2-a').map(w => +(a + w.start).toFixed(3)), items = [
      { v: 'pas2-i1', art: 'carriola', price: '$900' }, { v: 'pas2-i2', art: 'microondas', price: '$600' },
      { v: 'pas2-i3', art: 'consola', price: '$2,000' }, { v: 'pas2-i4', art: 'patines', price: '$350' }];
    let t = up(Math.max(drop, a + speech('pas2-a') + 0.05));
    for (const it of items) { it.at = t; it.tag = +(t + speech(it.v) + 0.05).toFixed(3); t = up(it.tag + 0.25); }
    const b = t, bw = words('pas2-b').map(w => +(b + w.start).toFixed(3));
    const sello = up(b + speech('pas2-b') + 0.45), end = +(sello + Math.ceil(4.45 / B) * B).toFixed(3);
    const BT = { foto: bw[1] ?? b + .4, precio: bw[3] ?? b + 1.2, vender: bw[6] ?? b + 1.9 };
    return {
      id: 'pas02', title: '¡Gran remate del cuarto de tiliches!', track: tr, from, B, dur: end, drop, sello, still: 'sonidero', items, b, beats: BT,
      introCopy: { l1: '¡GRAN', l2: 'REMATE!', sub: 'DEL CUARTO DE TILICHES', at: [aw[0] ?? a, aw[1] ?? a + .5, aw[3] ?? a + 1] },
      music: { rate },
      beds: [['crowd', 0, sello, 0.22]],
      voice: [['pas2-a', a], ...items.map(it => [it.v, it.at]), ['pas2-b', b], ['tag', sello + 0.08, 1.12]],
      sfx: [['airhorn', 0.0, 0.32], ...items.flatMap(it => [['whoosh', it.at - .1, .45], ['slam', it.at + .12, .6], ['register', it.tag, .7]]),
        ['shutter', BT.foto - .02, .9], ['slam', BT.precio, .6], ['slam', BT.vender, .9], ['cheer', BT.vender, .2], ...brand(sello)],
      captions: [[a, items[0].at, '¡Gran remate del cuarto de tiliches!'], ...endCaps(sello)],
      cover: 2.0, ai: true,
      caption: '¡Gran remate del cuarto de tiliches!\n\nLa carriola, el microondas, la consola, los patines: tómele foto, póngale precio y a vender. Tu Puesto es gratis. Link en el perfil.\n\n#remate #tiliches #añonuevo #emprendedoresmexicanos #cdmx',
    };
  })(),

  // «La posada» — your clip: two misses under the muffled music, the smash on t4's drop (the door opens, candy in slow
  // motion), «¿Quién rentó las sillas? ¡Alguien del barrio!», freeze on the arms up: «¿Y tú qué vendes? ¡Abre tu Puesto!»
  bot03: (() => {
    const tr = 'T4', B = 60 / TRACKS[tr].bpm, up = upTo(B), smash = 4.56;
    const q = [{ v: 'bot03-q1', at: 0.35 }, { v: 'bot03-q2', at: 0 }, { v: 'bot03-q3', at: 0 }];
    q[1].at = +(Math.max(q[0].at + speech(q[0].v) + 0.3, smash - 0.25 - speech(q[1].v))).toFixed(3);
    q[2].at = +(smash + 1.0).toFixed(3);
    const alguien = up(q[2].at + speech(q[2].v) + 0.1), freeze = up(alguien + speech('bot03-b') + 0.25);
    const cw = words('bot03-c').map(w => +(freeze + 0.05 + w.start).toFixed(3)), hook = cw[4] ?? freeze + 1.2;
    const sello = up(freeze + 0.05 + speech('bot03-c') + 0.45), end = +(sello + 8 * B).toFixed(3);
    return {
      id: 'bot03', title: 'La posada', track: tr, from: +(TRACKS[tr].drops[0] - smash).toFixed(3), B, dur: end, smash, drop: smash, freeze, sello, q, alguien, hook,
      clip: 'pinata', clipGain: 0.5, clipAudio: [0, 0, smash], slow: [smash, smash + 1.8],
      clipMap: [[0, 0, 1], [smash, smash, 0.45], [smash + 1.8, +(smash + 0.81).toFixed(3), 1]],
      music: { muffle: [0, smash] },
      beds: [['crowd', 0, sello, 0.22]],
      voice: [...q.map(x => [x.v, x.at]), ['bot03-b', alguien], ['bot03-c', freeze + 0.05], ['tag', sello + 0.08, 1.12]],
      sfx: [['ooh', smash - 1.4, 0.3], ['whack', smash - 0.02, 1.0], ['slam', smash, 0.8], ['firework', smash, 0.5], ['kids', smash + 0.05, 0.4],
        ['partyhorn', alguien, 0.35], ['slam', alguien, 0.6], ['recscratch', freeze - 0.05, 0.5], ['slam', freeze, 0.9], ['slam', hook, 0.8], ...brand(sello)],
      captions: endCaps(sello), cover: 5.6, ai: true,
      caption: '¿Quién hizo los tamales? ¿Quién vendió la piñata? ¿Quién rentó las sillas? ¡Alguien del barrio!\n\n¿Y tú qué vendes? Abre tu Puesto gratis. Link en el perfil.\n\n#posadas #piñata #tamales #emprendedoresmexicanos #cdmx',
    };
  })(),

  // «El Rey Mago» — your clip: T3 while the rosca is cut; the muñeco comes up, the tape stops, crash zoom in silence
  // («¿Te salió el muñeco?»); «¡Ya debes los tamales!» drops T1 (the remix), the freeze: «¿Los haces tú? ¡Véndelos!»
  bot04: (() => {
    const B = 60 / TRACKS.T3.bpm, B2 = 60 / TRACKS.T1.bpm, reveal = 4.25, ask = +(reveal + 0.55).toFixed(3);   // after the tape stop's last growl
    const tam = +(ask + speech('bot04-a') + 0.4).toFixed(3);
    const freeze = +(tam + Math.ceil((speech('bot04-b') + 1.7) / B2) * B2).toFixed(3);
    const cw = words('bot04-c').map(w => +(freeze + 0.05 + w.start).toFixed(3)), vende = cw[3] ?? freeze + 1.0;
    const sello = +(tam + Math.ceil((freeze + 0.05 + speech('bot04-c') + 0.45 - tam) / B2) * B2).toFixed(3), end = +(sello + 8 * B2).toFixed(3);
    return {
      id: 'bot04', title: 'El Rey Mago', track: 'T3', from: +(TRACKS.T3.drops[0] - 0.02).toFixed(3), B, B2, dur: end, reveal, ask, tam, drop: tam, freeze, sello, vende,
      clip: 'rosca', clipGain: 0.35, clipAudio: [0, 0, reveal],
      clipMap: [[0, 0, 1], [reveal, reveal, 0], [tam, reveal, 1]],
      music: { stop: reveal, next: { track: 'T1', from: +(TRACKS.T1.drops[0] - 0.02).toFixed(3), at: tam, gain: 0.8 } },
      voice: [['bot04-a', ask], ['bot04-b', tam + 0.05], ['bot04-c', freeze + 0.05], ['tag', sello + 0.08, 1.12]],
      sfx: [['bells', 0.0, 0.7], ['gasp', reveal + 0.02, 0.45], ['whoosh', reveal - 0.1, 0.5],
        ['airhorn', tam, 0.4], ['slam', tam, 0.9], ['partyhorn', tam + 0.5, 0.3], ['slam', tam + 1.0, 0.5], ['recscratch', freeze - 0.05, 0.5], ['slam', freeze, 0.9], ['slam', vende, 0.7], ...brand(sello)],
      captions: endCaps(sello), cover: 5.6, ai: true,   // the circle round the muñeco, «¿Te salió el muñeco?»
      caption: '¿Te salió el muñeco? ¡Ya debes los tamales!\n\n¿Los haces tú? Véndelos en tu Puesto: es gratis y recibes pedidos desde hoy. Link en el perfil.\n\n#diadereyes #roscadereyes #tamales #emprendedoresmexicanos #cdmx',
    };
  })(),
};
// brush strokes for the rótulo: one swish per beat while a layer is painted
for (const R of [REELS.rot01, REELS.rot02, REELS.rot03]) for (const [, a, b] of R.paint) for (let k = Math.ceil(a); k < b; k++) R.sfx.push(['brush', +(k * R.B).toFixed(3), 0.5]);
export { SELLO, beatOf };
