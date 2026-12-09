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
};
export const STILLS = {
  sonidero: `${REF}Gemini_Generated_Image_r5ukugr5ukugr5uk.jpeg`,
  tia: `${REF}Gemini_Generated_Image_l2q6ujl2q6ujl2q6.jpeg`,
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
};
// brush strokes for the rótulo: one swish per beat while a layer is painted
for (const R of [REELS.rot01, REELS.rot02, REELS.rot03]) for (const [, a, b] of R.paint) for (let k = Math.ceil(a); k < b; k++) R.sfx.push(['brush', +(k * R.B).toFixed(3), 0.5]);
export { SELLO, beatOf };
