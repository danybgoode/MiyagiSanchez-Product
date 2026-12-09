// Renders the reels locally: headless Chrome draws every frame from stage.js, ffmpeg (Homebrew) mixes and encodes.
//   node render.mjs [bot01 sal01 …] [--preview]     → out/<id>.mp4 (1080×1920, 30 fps, H.264/AAC, −14 LUFS)
//                                                    + out/preview/<id>.mp4 (720p, small, for the review page)
// The voice must exist first (node voice.mjs). Sound effects are synthesised here with sox, so nothing is borrowed.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { REELS, TRACKS, CLIPS, STILLS } from './reels.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname), ROOT = path.resolve(HERE, '..');   // serve campaign/
const C = `${HERE}/.cache`, OUT = `${HERE}/out`;
const args = process.argv.slice(2), quick = args.includes('--quick'), ids = args.filter(a => !a.startsWith('--'));
// --at=1.2,4.5 → only those frames, as .cache/check-<id>-<t>.jpg (a look at the design without rendering the reel)
const AT = (args.find(a => a.startsWith('--at=')) || '').slice(5).split(',').filter(Boolean).map(Number);
const list = Object.keys(REELS).filter(id => !ids.length || ids.includes(id));
for (const d of [C, `${C}/sfx`, `${C}/frames`, OUT, `${OUT}/preview`]) fs.mkdirSync(d, { recursive: true });
const ff = (...a) => execFileSync('ffmpeg', ['-hide_banner', '-v', 'error', '-y', ...a], { stdio: ['ignore', 'inherit', 'inherit'] });
const sox = (...a) => execFileSync('sox', a, { stdio: ['ignore', 'ignore', 'inherit'] });

// 1 · sound effects, made from nothing (no samples, no licences)
const SFX = {
  // the sonidero's laser: a fast falling sine with a short echo
  zap: () => sox('-n', '-r', '44100', '-c', '2', `${C}/sfx/zap.wav`, 'synth', '0.32', 'sine', '3400-110', 'fade', 'q', '0', '0.32', '0.26', 'gain', '-9', 'echos', '0.8', '0.6', '90', '0.35', '180', '0.2'),
  // the horn: three blasts of a brassy chord, the last one long and bending down
  horn: () => {
    const blast = (n, d, bend) => sox('-n', '-r', '44100', '-c', '2', `${C}/sfx/h${n}.wav`, 'synth', d, 'sawtooth', bend ? '466-430' : '466', 'sawtooth', bend ? '587-540' : '587', 'sawtooth', bend ? '698-650' : '698', 'lowpass', '3200', 'overdrive', '6', 'fade', 'q', '0.01', d, '0.05', 'gain', '-16', 'pad', '0', '0.06');
    blast(1, '0.13'); blast(2, '0.13'); blast(3, '0.55', true);
    sox(`${C}/sfx/h1.wav`, `${C}/sfx/h2.wav`, `${C}/sfx/h3.wav`, `${C}/sfx/horn.wav`, 'reverb', '30');
  },
  // the slam: a low thump with a click on top
  slam: () => { sox('-n', '-r', '44100', '-c', '2', `${C}/sfx/s1.wav`, 'synth', '0.28', 'sine', '95-38', 'fade', 'q', '0', '0.28', '0.22', 'gain', '-3');
    sox('-n', '-r', '44100', '-c', '2', `${C}/sfx/s2.wav`, 'synth', '0.04', 'whitenoise', 'highpass', '2000', 'fade', 'q', '0', '0.04', '0.035', 'gain', '-14', 'pad', '0', '0.24');
    sox('-m', `${C}/sfx/s1.wav`, `${C}/sfx/s2.wav`, `${C}/sfx/slam.wav`, 'gain', '-n', '-4'); },
  // the scratch: a filtered saw sweeping up and down, like a record pulled back
  scratch: () => sox('-n', '-r', '44100', '-c', '2', `${C}/sfx/scratch.wav`, 'synth', '0.28', 'sawtooth', '180-900', 'synth', '0.28', 'whitenoise', 'amod', '30', 'bandpass', '1200', '2q', 'fade', 'q', '0.01', '0.28', '0.08', 'gain', '-10'),
  // the whoosh: pink noise that swells and fades
  whoosh: () => sox('-n', '-r', '44100', '-c', '2', `${C}/sfx/whoosh.wav`, 'synth', '0.7', 'pinknoise', 'highpass', '500', 'lowpass', '7000', 'fade', 'h', '0.45', '0.7', '0.25', 'gain', '-14'),
  // a brush stroke on plaster
  brush: () => sox('-n', '-r', '44100', '-c', '2', `${C}/sfx/brush.wav`, 'synth', '0.32', 'brownnoise', 'bandpass', '1800', '0.8q', 'fade', 'h', '0.08', '0.32', '0.2', 'gain', '-12'),
};
for (const [n, make] of Object.entries(SFX)) if (!fs.existsSync(`${C}/sfx/${n}.wav`)) make();

// 2 · a tiny static server for campaign/ (the stage reaches ../barrio/render.html on the same origin)
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = http.createServer((q, r) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r);
}).listen(0, '127.0.0.1');
await new Promise(ok => server.on('listening', ok));
const BASE = `http://127.0.0.1:${server.address().port}`;
const url = f => `${BASE}/${path.relative(ROOT, f)}`;

const H = process.env.HOME, pw = fs.readdirSync(`${H}/Library/Caches/ms-playwright`).filter(d => d.startsWith('chromium_headless_shell-')).sort().pop();
const browser = await chromium.launch({ executablePath: `${H}/Library/Caches/ms-playwright/${pw}/chrome-headless-shell-mac-arm64/chrome-headless-shell` });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', e => console.error('  page error:', e.message));

for (const id of list) {
  const R = REELS[id], N = Math.round(R.dur * 30), t0 = Date.now();
  // the clip as 30 fps frames at 1080×1920 (once)
  let nClip = 0, first = null;
  if (R.clip) {
    const dir = `${C}/frames/${R.clip}`;
    if (!fs.existsSync(`${dir}/0001.jpg`)) { fs.mkdirSync(dir, { recursive: true }); ff('-i', CLIPS[R.clip].file, '-vf', 'fps=30,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5', '-q:v', '2', `${dir}/%04d.jpg`); }
    nClip = fs.readdirSync(dir).length; first = url(`${dir}/0001.jpg`);
  }
  if (R.still) { const f = `${C}/frames/still-${R.still}.jpg`; if (!fs.existsSync(f)) ff('-i', STILLS[R.still], '-vf', 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920', '-q:v', '2', f); first = url(f); }
  const clipT = t => {   // reel time → clip time, from the reel's clipMap (and held after the freeze)
    if (!R.clipMap) return 0;
    const tt = R.freeze ? Math.min(t, R.freeze) : t;
    let seg = R.clipMap[0]; for (const s of R.clipMap) if (tt >= s[0]) seg = s;
    return Math.max(0, seg[1] + (tt - seg[0]) * seg[2]);
  };
  await page.goto(`${BASE}/reels/stage.html`);
  await page.evaluate(([r, a]) => window.setup(r, a), [R, { first }]);
  const srcAt = t => R.clip ? url(`${C}/frames/${R.clip}/${String(Math.min(nClip, Math.floor(clipT(t) * 30) + 1)).padStart(4, '0')}.jpg`) : null;
  if (AT.length) {
    for (const t of AT) { await page.evaluate(([t, s]) => window.frame(t, s), [t, srcAt(t)]); await page.screenshot({ path: `${C}/check-${id}-${t}.jpg`, type: 'jpeg', quality: 80 }); }
    console.log(id, 'checked at', AT.join(', ')); continue;
  }
  const dir = `${C}/out-${id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  const step = quick ? 3 : 1;
  for (let f = 0; f < N; f += step) {
    const t = f / 30;
    const src = R.clip ? url(`${C}/frames/${R.clip}/${String(Math.min(nClip, Math.floor(clipT(t) * 30) + 1)).padStart(4, '0')}.jpg`) : null;
    await page.evaluate(([t, s]) => window.frame(t, s), [t, src]);
    await page.screenshot({ path: `${dir}/${String(f / step + 1).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 });
  }
  // 3 · sound: the track from its start, the voice and effects on their cues, the clip's own street sound under the
  // dance; the music ducks under the voice (sidechain), the whole thing to −14 LUFS (TikTok/Reels loudness)
  const T = TRACKS[R.track], M = R.music || {}, rate = M.rate || 1;
  const ins = ['-ss', String(R.from), '-t', String((R.dur - (M.at || 0)) * rate + .5), '-i', T.file], vox = [], fx = [];
  let n = 1;
  for (const [v, at, tempo] of R.voice) { ins.push('-i', `${HERE}/vo/${v}.wav`); vox.push(`[${n}:a]aresample=44100,aformat=channel_layouts=stereo,${tempo ? `atempo=${tempo},` : ''}adelay=${Math.round(at * 1000)}:all=1[v${n}]`); n++; }
  const sfxFile = s => fs.existsSync(`${HERE}/sfx/${s}.wav`) ? `${HERE}/sfx/${s}.wav` : `${C}/sfx/${s}.wav`;   // CC0 recordings (sfx/CREDITS.md) first
  for (const [s, at, g] of R.sfx || []) { ins.push('-i', sfxFile(s)); fx.push(`[${n}:a]aresample=44100,aformat=channel_layouts=stereo,volume=${g},adelay=${Math.round(at * 1000)}:all=1[x${n}]`); n++; }
  const beds = [];
  for (const [b, at, d, g] of R.beds || []) { ins.push('-stream_loop', '-1', '-i', sfxFile(b)); beds.push(`[${n}:a]aresample=44100,aformat=channel_layouts=stereo,atrim=0:${d.toFixed(3)},afade=t=in:d=0.4,afade=t=out:st=${Math.max(0, d - .5).toFixed(3)}:d=0.5,volume=${g},adelay=${Math.round(at * 1000)}:all=1[b${n}]`); n++; }
  let clipA = '';
  // the clip's own sound: by default from the drop to the freeze; clipAudio = [reel second, clip second, seconds] overrides
  const [cAt, cFrom, cDur] = R.clipAudio || [R.drop, 0, R.freeze - R.drop];
  if (R.clip && R.clipGain) { ins.push('-ss', String(cFrom), '-i', CLIPS[R.clip].file); clipA = `[${n}:a]aresample=44100,aformat=channel_layouts=stereo,atrim=0:${cDur.toFixed(3)},afade=t=out:st=${(cDur - .2).toFixed(3)}:d=0.2,volume=${R.clipGain},adelay=${Math.round(cAt * 1000)}:all=1[ca]`; n++; }
  // music.stop = reel second the track dies in a tape stop (the last 0.7 s of it slowed to a halt, cut in slices);
  // music.next = { track, from, at, gain }: a second track that takes over at «at» (the remix). Both join the music bus,
  // so the voice still ducks them.
  const mus2 = [], TS = 0.49;   // the tape stop replaces the track's last 0.49 s before music.stop
  if (M.stop) {
    const ts = `${C}/tapestop-${id}.wav`, s0 = R.from + (M.stop - (M.at || 0) - TS) * rate, sl = [];
    // 7 slices of 0.07 s, each slower: about one second of tape dying (longer growls over the next line)
    ff('-ss', String(s0), '-t', String(TS), '-i', T.file, '-ar', '44100', '-ac', '2', `${C}/ts-src.wav`);
    [1, .86, .72, .6, .5, .4, .32].forEach((sp, i) => { sox(`${C}/ts-src.wav`, `${C}/ts${i}.wav`, 'trim', String(i * .07), '0.07', 'speed', String(sp * rate)); sl.push(`${C}/ts${i}.wav`); });
    sox(...sl, ts, 'fade', 'q', '0', '-0', '0.25', 'gain', '-2');
    ins.push('-i', ts); mus2.push(`[${n}:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.8,adelay=${Math.round((M.stop - TS) * 1000)}:all=1[m${n}]`); n++;
  }
  if (M.next) {
    const T2 = TRACKS[M.next.track];
    ins.push('-ss', String(M.next.from), '-t', String(R.dur - M.next.at + .5), '-i', T2.file);
    mus2.push(`[${n}:a]aresample=44100,aformat=channel_layouts=stereo,afade=t=in:d=0.03,volume=${M.next.gain ?? 0.8},adelay=${Math.round(M.next.at * 1000)}:all=1[m${n}]`); n++;
  }
  const ml = mus2.map(x => x.match(/\[(m\d+)\]$/)[1]);
  const vl = vox.map(v => v.match(/\[(v\d+)\]$/)[1]), xl = fx.map(x => x.match(/\[(x\d+)\]$/)[1]), bl = beds.map(x => x.match(/\[(b\d+)\]$/)[1]);
  const fade = (R.dur - .5).toFixed(3);
  const filt = [...vox, ...fx, ...beds, ...mus2, clipA].filter(Boolean).concat([
    `${vl.map(v => `[${v}]`).join('')}amix=inputs=${vl.length}:normalize=0:duration=longest,volume=1.0[vox]`,
    `[vox]asplit=2[vk][vm]`,
    // the music's treatment: a rebajada (asetrate slows and lowers it), the sound heard through a wall until the door
    // opens (lowpass, then open on the cue), and a late start (adelay) for reels that open on a voice alone
    `[0:a]aresample=44100,aformat=channel_layouts=stereo${rate !== 1 ? `,asetrate=${Math.round(44100 * rate)},aresample=44100` : ''}${M.muffle ? `,lowpass=f=520:enable='between(t,${M.muffle[0]},${M.muffle[1]})',volume=0.75:enable='between(t,${M.muffle[0]},${M.muffle[1]})'` : ''},afade=t=in:d=0.04,volume=0.8${M.stop ? `,volume=0:enable='gte(t,${(M.stop - TS - (M.at || 0)).toFixed(3)})'` : ''}${M.at ? `,adelay=${Math.round(M.at * 1000)}:all=1` : ''}${ml.length ? '[mus0]' : '[mus]'}`,
    ...(ml.length ? [`[mus0]${ml.map(x => `[${x}]`).join('')}amix=inputs=${1 + ml.length}:normalize=0:duration=longest[mus]`] : []),
    `[mus][vk]sidechaincompress=threshold=0.04:ratio=5:attack=15:release=320:makeup=1[duck]`,
    `[duck][vm]${xl.map(x => `[${x}]`).join('')}${bl.map(x => `[${x}]`).join('')}${clipA ? '[ca]' : ''}amix=inputs=${2 + xl.length + bl.length + (clipA ? 1 : 0)}:normalize=0:duration=first,atrim=0:${R.dur.toFixed(3)},afade=t=out:st=${fade}:d=0.5,loudnorm=I=-14:TP=-1.5:LRA=11[a]`,
  ]).join(';');
  const wav = `${C}/${id}.wav`;
  ff(...ins, '-filter_complex', filt, '-map', '[a]', '-ar', '44100', '-ac', '2', wav);
  // 4 · encode: the post, then a small preview for the review page
  const mp4 = `${OUT}/${id}.mp4`;
  ff('-framerate', String(30 / step), '-i', `${dir}/%05d.jpg`, '-i', wav, '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-maxrate', '9M', '-bufsize', '18M',
    '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4);
  ff('-i', mp4, '-vf', 'scale=720:1280:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', `${OUT}/preview/${id}.mp4`);
  ff('-ss', String(R.cover), '-i', mp4, '-frames:v', '1', '-vf', 'scale=540:-1', '-q:v', '4', `${OUT}/preview/${id}.jpg`);
  console.log(`${id}.mp4  ${R.dur.toFixed(2)} s  ${(fs.statSync(mp4).size / 1e6).toFixed(1)} MB  (preview ${(fs.statSync(`${OUT}/preview/${id}.mp4`).size / 1e6).toFixed(1)} MB)  ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
await browser.close(); server.close();
