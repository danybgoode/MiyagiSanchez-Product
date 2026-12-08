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

// id: [voice, style, text, echo beat in seconds (1/8 note of the reel's track), echo on the last word (default true)]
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
if (BACKEND === 'local') {   // one run of local.py: every line spoken, then every line timed
  const jobs = todo.map(([id, [, , text]]) => ({ text, ref: `${HERE}/voice-ref.wav`, out: `${HERE}/.cache/vo/${id}.local.wav` }));
  fs.writeFileSync(`${HERE}/.cache/vo/jobs.json`, JSON.stringify(jobs));
  const out = execFileSync(`${HERE}/.venv/bin/python`, [`${HERE}/local.py`, 'batch', `${HERE}/.cache/vo/jobs.json`], { maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
  Object.assign(heard, JSON.parse(out.slice(out.indexOf('@@JSON@@') + 8)));
}
for (const [id, [voice, style, text, eighth, echo = true]] of todo) {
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
