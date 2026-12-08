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
};
export const STILLS = {
  sonidero: `${REF}Gemini_Generated_Image_r5ukugr5ukugr5uk.jpeg`,
  tia: `${REF}Gemini_Generated_Image_l2q6ujl2q6ujl2q6.jpeg`,
};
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
};
// brush strokes for the rótulo: one swish per beat while a layer is painted
for (const [, a, b] of REELS.rot01.paint) for (let k = Math.ceil(a); k < b; k++) REELS.rot01.sfx.push(['brush', +(k * REELS.rot01.B).toFixed(3), 0.5]);
export { SELLO, beatOf };
