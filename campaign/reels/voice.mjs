// The sonidero's voice. By default it is made on the Mac (local.py: Chatterbox Multilingual cloning the MC from
// voice-ref.wav, MLX Whisper for word timings; no keys). VOICE_BACKEND=gemini uses Gemini TTS + Groq Whisper instead
// (how the first lines were made, keys from the environment). Everything that makes it sound like a sonidero happens
// here, locally, with sox: radio EQ, hard compression, a small room, and the echo that
// repeats the LAST WORD of the line on the beat («…barrio-rrio-rrio»), each repeat thinner than the one before.
//   node voice.mjs [id …]        → .cache/vo/<id>.wav (dry, trimmed) + vo/<id>.wav (treated) + vo/<id>.json (word timings)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const key = k => process.env[k];
const GEMINI = key('GEMINI_KEY'), GROQ = key('GROQ_CLOUD');
const BACKEND = process.env.VOICE_BACKEND || 'local';
if (BACKEND === 'gemini' && (!GEMINI || !GROQ)) { console.error('voice.mjs: VOICE_BACKEND=gemini needs GEMINI_KEY and GROQ_CLOUD'); process.exit(1); }
const MODEL = process.env.TTS_MODEL || 'gemini-3.8-flash-tts';

// The style line shapes the delivery; the model reads it aloud too, so it is cut off afterwards (see trim()).
const MC = 'Read this as a Mexican sonidero MC on the microphone at a street dance in a Mexico City barrio: loud, joyful, a little nasal, chilango accent, rhythmic, stretching the last vowel of the line, like greeting the crowd between cumbias.';
const TAG = 'Read this as a Mexican sonidero MC closing his set: proud, big, slow and clear, a smile in the voice, stretching the last word.';

// id: [voice, style, text, echo beat in seconds (1/8 note of the reel's track), echo on the last word (default true),
//      treatment: 'mc' (radio voice, the default) or 'megaphone' (the street pregonero: narrow, distorted, slapback)]
export const LINES = {
  'bot01-a': ['Fenrir', MC, '¡Atención, atención, barrio! ¡Llegó la llama al tianguis!', 0.29],
  'bot01-b': ['Fenrir', MC, '¡Saludos pa\' todos los que ya abrieron su Puesto!', 0.29],
  // «Pase de lista» (lista01): the MC calls each trade, the same answer every time. Questions get no echo; the answer does.
  'lista-a': ['Fenrir', MC, '¡Atención, comerciantes! ¡Abrió el nuevo marketplace del barrio: Miyagi Sánchez!', 0.279],
  'lista-q1': ['Fenrir', MC, '¿Rentas mesas, sillas y tablones?', 0.279, false],
  'lista-q2': ['Fenrir', MC, '¿Vendes ropa?', 0.279, false],
  'lista-q3': ['Fenrir', MC, '¿Haces postres?', 0.279, false],
  'lista-hook': ['Fenrir', MC, '¡Abre tu Puesto!', 0.279],
  'lista-close': ['Fenrir', MC, 'Es gratis. ¡Empieza a vender hoy!', 0.279],
  // wave 2 (8 Dec 2026), local voice
  'pas-a': ['local', MC, '¡Pásele, pásele! ¿Qué va a vender, joven?', 0.344],
  'pas-i1': ['local', MC, '¿Y la bici?', 0.344, false],
  'pas-i2': ['local', MC, '¿Y la licuadora?', 0.344, false],
  'pas-i3': ['local', MC, '¿Y la ropa que ya no usas?', 0.344, false],
  'pas-i4': ['local', MC, '¿Y la caminadora?', 0.344, false],
  'pas-b': ['local', MC, '¡Tómele foto, póngale precio, y a vender!', 0.344],
  'lista2-a': ['local', MC, '¡Atención, comerciantes! ¡Ya vienen las posadas!', 0.255],
  'lista2-q1': ['local', MC, '¿Haces tamales?', 0.255, false],
  'lista2-q2': ['local', MC, '¿Vendes piñatas?', 0.255, false],
  'lista2-q3': ['local', MC, '¿Vendes juguetes para Reyes?', 0.255, false],
  'rot02-a': ['local', MC, '¡Gran venta de aguinaldo! Lo que ya no usas, que alguien más lo estrene.', 0.279],
  'rot03-pregon': ['local', MC, 'Se compran colchones, tambores, refrigeradores, estufas, lavadoras, microondas…', 0.37, false, 'megaphone'],
  'rot03-a': ['local', MC, '¡Mejor véndalo usted! Y póngale usted el precio.', 0.37],
  'bot02-a': ['local', MC, '¿Qué te regaló tu tía este año?', 0.29, false],
  'bot02-b': ['local', MC, '¿Otro suéter? ¿Otro termo?', 0.29, false],
  'bot02-c': ['local', MC, '¡Véndelo en tu Puesto!', 0.29],
  // wave 3 (8 Dec 2026): the owner picked option A for every reel
  'lista3-a': ['local', MC, '¡Atención, comerciantes! ¡Ya viene la cena de Nochebuena!', 0.279],
  'lista3-q1': ['local', MC, '¿Haces bacalao?', 0.279, false],
  'lista3-q2': ['local', MC, '¿Haces romeritos?', 0.279, false],
  'lista3-q3': ['local', MC, '¿Vendes ponche?', 0.279, false],
  'lista3-close': ['local', MC, 'Recibe pedidos desde hoy. ¡Es gratis!', 0.279],
  'lista4-a': ['local', MC, '¡Atención, comerciantes! ¡Ya vienen los Reyes!', 0.255],
  'lista4-q1': ['local', MC, '¿Haces roscas?', 0.255, false],
  'lista4-q2': ['local', MC, '¿Vendes juguetes?', 0.255, false],
  'lista4-q3': ['local', MC, '¿Haces chocolate y tamales?', 0.255, false],
  'lista4-hook': ['local', MC, '¡Abre tu Puesto!', 0.255],
  'lista4-close': ['local', MC, 'Recibe pedidos desde hoy. ¡Es gratis!', 0.255],
  'rot04-a': ['local', MC, '¿No era para ti? ¡Véndelo en tu Puesto!', 0.37],
  'rot05-a': ['local', MC, '¡Bájalo de la azotea y véndelo en tu Puesto!', 0.29],
  'rot06-pregon': ['local', MC, '¡Feria anual del clóset! Se presenta: ¡la ropa de por si acaso!', 0.279, false, 'megaphone'],
  'rot06-a': ['local', MC, '¿Vendes ropa? ¡Abre tu Puesto! Y la del por si acaso, también.', 0.279],
  'rot07-a': ['local', MC, 'Año nuevo, propósito nuevo: ¡vende lo que no usas!', 0.29],
  'pas2-a': ['local', MC, '¡Gran remate del cuarto de tiliches!', 0.303],
  'pas2-i1': ['local', MC, '¿Y la carriola?', 0.303, false],
  'pas2-i2': ['local', MC, '¿Y el microondas?', 0.303, false],
  'pas2-i3': ['local', MC, '¿Y la consola?', 0.303, false],
  'pas2-i4': ['local', MC, '¿Y los patines?', 0.303, false],
  'pas2-b': ['local', MC, '¡Tómele foto, póngale precio, y a vender!', 0.303],
  'bot03-q1': ['local', MC, '¿Quién hizo los tamales?', 0.255, false],
  'bot03-q2': ['local', MC, '¿Quién vendió la piñata?', 0.255, false],
  'bot03-q3': ['local', MC, '¿Quién rentó las sillas?', 0.255, false],
  'bot03-b': ['local', MC, '¡Alguien del barrio!', 0.255],
  'bot03-c': ['local', MC, '¿Y tú qué vendes? ¡Abre tu Puesto!', 0.255],
  'bot04-a': ['local', MC, '¿Te salió el muñeco?', 0.29, false],
  'bot04-b': ['local', MC, '¡Ya debes los tamales!', 0.29],
  'bot04-c': ['local', MC, '¿Los haces tú? ¡Véndelos en tu Puesto!', 0.29],
  'tag': ['Fenrir', TAG, '¡Abre tu Puesto gratis! Miyagi Sánchez.', 0.29],
};

const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ ]/g, ' ').split(/\s+/).filter(Boolean);

async function tts(text, voice, style, tries = 6) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI },
    body: JSON.stringify({ contents: [{ parts: [{ text: `${style}\n\n${text}` }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } }),
  });
  if (r.status === 429 && tries > 0) { await new Promise(ok => setTimeout(ok, 35000)); return tts(text, voice, style, tries - 1); }
  if (!r.ok) throw new Error(`tts ${r.status} ${(await r.text()).slice(0, 300)}`);
  return Buffer.from((await r.json()).candidates[0].content.parts.find(p => p.inlineData).inlineData.data, 'base64');
}

async function whisper(file) {
  const fd = new FormData();
  fd.append('file', new Blob([fs.readFileSync(file)]), path.basename(file));
  fd.append('model', 'whisper-large-v3-turbo'); fd.append('response_format', 'verbose_json');
  fd.append('timestamp_granularities[]', 'word'); fd.append('language', 'es');
  const r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: `Bearer ${GROQ}` }, body: fd });
  if (!r.ok) throw new Error(`whisper ${r.status} ${(await r.text()).slice(0, 300)}`);
  const j = await r.json();
  return (j.words || []).map(w => ({ word: w.word.trim(), w: norm(w.word)[0] || '', start: +w.start.toFixed(3), end: +w.end.toFixed(3) }));
}

const sox = (...a) => execFileSync('sox', a, { stdio: ['ignore', 'ignore', 'inherit'] });
const dur = f => +execFileSync('soxi', ['-D', f]).toString().trim();

const only = process.argv.slice(2);
fs.mkdirSync(`${HERE}/.cache/vo`, { recursive: true }); fs.mkdirSync(`${HERE}/vo`, { recursive: true });
const todo = Object.entries(LINES).filter(([id]) => !only.length || only.includes(id));
const heard = {};
// how close a take is to the script: shared words in order, minus extra words (a repeated line is a bad take)
const score = (text, heard) => {
  const a = norm(text), b = heard.map(w => norm(w.word)[0] || '').filter(Boolean);
  const lev = (x, y) => { const d = Array.from({ length: y.length + 1 }, (_, j) => j); for (let i = 1; i <= x.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= y.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (x[i - 1] === y[j - 1] ? 0 : 1)); p = t; } } return d[y.length]; };
  const like = (x, y) => x === y || (x.length > 3 && lev(x, y) <= 1);   // one letter off at most («chamarola» is not «chamarra»)
  let i = 0, hit = 0; for (const w of b) { if (i < a.length && like(a[i], w)) { hit++; i++; } else if (a.slice(i).some(x => like(x, w))) { i = a.findIndex((x, k) => k >= i && like(x, w)) + 1; hit++; } }
  // and the tune: Whisper punctuates by intonation, so a question read flat («Vendes ponche.») or a punchline read as a
  // question («¿Ya debes los tamales?») shows up as the wrong mark at the end of a sentence (wave 3, 8 Dec 2026)
  const marks = s => (s.match(/[?!.]+(?=\s|$)/g) || []).map(m => m.includes('?') ? '?' : '!');
  const want = marks(text), got = marks(heard.map(w => w.word).join(' '));
  const tune = want.filter((m, k) => got[k] && got[k] !== m).length + Math.abs(want.length - got.length) * 0.5;
  return hit / a.length - Math.max(0, b.length - a.length) * 0.15 - tune * 0.2;
};
const TAKES = +(process.env.TAKES || 4);
if (BACKEND === 'local') {   // one run of local.py: every take spoken, then every take timed; the best take per line wins
  const jobs = todo.flatMap(([id, [, , text]]) => Array.from({ length: TAKES }, (_, n) => ({ text, ref: `${HERE}/voice-ref.wav`, seed: 7 + n * 13, out: `${HERE}/.cache/vo/${id}.take${n}.wav` })));
  fs.writeFileSync(`${HERE}/.cache/vo/jobs.json`, JSON.stringify(jobs));
  const out = execFileSync(`${HERE}/.venv/bin/python`, [`${HERE}/local.py`, 'batch', `${HERE}/.cache/vo/jobs.json`], { maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
  const all = JSON.parse(out.slice(out.indexOf('@@JSON@@') + 8));
  for (const [id, [, , text]] of todo) {
    const takes = Array.from({ length: TAKES }, (_, n) => `${HERE}/.cache/vo/${id}.take${n}.wav`);
    const best = takes.map(f => [score(text, all[f] || []), f]).sort((x, y) => y[0] - x[0])[0];
    fs.copyFileSync(best[1], `${HERE}/.cache/vo/${id}.local.wav`); heard[`${HERE}/.cache/vo/${id}.local.wav`] = all[best[1]];
    console.log(`  ${id}: take ${takes.indexOf(best[1]) + 1}/${TAKES} (match ${best[0].toFixed(2)})`);
    for (const f of takes) fs.rmSync(f, { force: true });
  }
}
for (const [id, [voice, style, text, eighth, echo = true, fx = 'mc']] of todo) {
  const raw = `${HERE}/.cache/vo/${id}.pcm`, dry = `${HERE}/.cache/vo/${id}.wav`;
  let ws, cut = 0;
  if (BACKEND === 'local') {
    const src = `${HERE}/.cache/vo/${id}.local.wav`;
    // keep the words' times: trim only the end, and note how much silence the start loses
    sox(src, dry, 'rate', '44100', 'reverse', 'silence', '1', '0.05', '0.5%', 'reverse');
    ws = heard[src].map(w => ({ word: w.word, w: norm(w.word)[0] || '', start: w.start, end: w.end }));
    fs.rmSync(src, { force: true });
  } else {
    fs.writeFileSync(raw, await tts(text, voice, style));
    sox('-t', 'raw', '-r', '24000', '-e', 'signed', '-b', '16', '-c', '1', raw, '-r', '44100', dry, 'silence', '1', '0.05', '0.5%', 'reverse', 'silence', '1', '0.05', '0.5%', 'reverse');
    // the model reads the style line aloud: find the line's first two words and cut everything before them
    ws = await whisper(dry);
    const [a, b] = norm(text);
    // prefix match: the voice says «para» where the line says «pa'»
    const like = (x, y) => !!x && !!y && (x.startsWith(y) || y.startsWith(x));
    let i = ws.findIndex((w, k) => like(w.w, a) && like(ws[k + 1]?.w, b));
    if (i < 0) i = ws.findIndex((w, k) => k > 0 && w.start - ws[k - 1].end > 0.9);   // or: the pause after the direction
    if (i < 0 && ws[0] && ws[0].w !== 'read') i = 0;   // or: the model did not read the direction this time
    if (i < 0) throw new Error(`${id}: could not find where the line starts (heard: ${ws.map(w => w.word).join(' ')})`);
    cut = Math.max(0, ws[i].start - 0.08);
    if (cut > 0.05) { sox(dry, dry + '.t.wav', 'trim', String(cut)); fs.renameSync(dry + '.t.wav', dry); }
    ws = ws.slice(i).map(w => ({ ...w, start: +(w.start - cut).toFixed(3), end: +(w.end - cut).toFixed(3) }));
  }
  if (!ws.length) throw new Error(`${id}: Whisper heard nothing`);
  // check what was said against what was asked: a confident wrong line is worse than none
  const said = ws.map(w => w.w).join(' '), want = norm(text).join(' ');
  const miss = norm(text).filter(w => w.length > 2 && !said.includes(w));
  if (miss.length > 1) console.warn(`  ! ${id}: Whisper did not hear «${miss.join(' ')}» — listen before using`);
  // the treatment: radio voice
  const D = dur(dry), last = ws[ws.length - 1], tailFrom = Math.max(0, last.start - 0.02);
  const body = `${HERE}/.cache/vo/${id}.body.wav`, tail = `${HERE}/.cache/vo/${id}.tail.wav`;
  if (fx === 'megaphone')   // a cheap horn speaker on a truck: 600–3,400 Hz, driven hard, a slapback off the walls
    sox('-G', dry, body, 'gain', '-6', 'highpass', '600', 'lowpass', '3400', 'equalizer', '1800', '0.7q', '+8',
      'overdrive', '22', '20', 'compand', '0.01,0.1', '6:-60,-40,-30,-10,-10,-6', '-4', '-60', '0.05', 'echo', '0.8', '0.7', '110', '0.35', 'gain', '-n', '-3');
  else
    sox('-G', dry, body, 'gain', '-6', 'highpass', '140', 'lowpass', '7800', 'equalizer', '2800', '1q', '+5', 'equalizer', '220', '1q', '+2',
      'compand', '0.01,0.15', '6:-60,-40,-30,-12,-10,-6', '-4', '-60', '0.05', 'overdrive', '4', '10', 'gain', '-n', '-3');
  // the sonidero echo: four repeats of the last word on the 1/8 note, quieter and thinner each time
  sox(body, tail, 'trim', String(tailFrom));
  const reps = (echo ? [[1, 0.62, 300], [2, 0.42, 600], [3, 0.27, 1000], [4, 0.16, 1500]] : []).map(([k, g, hp]) => {
    const f = `${HERE}/.cache/vo/${id}.e${k}.wav`;
    sox(tail, f, 'highpass', String(hp), 'vol', String(g), 'pad', String(tailFrom + k * eighth * 2), '0');
    return f;
  });
  const out = `${HERE}/vo/${id}.wav`;
  sox('-G', ...(reps.length ? ['-m', body, ...reps] : [body]), out, 'reverb', '22', '50', '60', '100', '0', '0', 'gain', '-n', '-1');
  fs.writeFileSync(`${HERE}/vo/${id}.json`, JSON.stringify({ id, text, voice: BACKEND === 'local' ? 'chatterbox-clone' : voice, seconds: dur(out), dry: D, echoFrom: +tailFrom.toFixed(3), eighth, words: ws }, null, 1));
  for (const f of [raw, tail, ...reps]) fs.rmSync(f, { force: true });
  console.log(id, dur(out).toFixed(2), 's ·', ws.map(w => w.word).join(' '));
}
