// The approved reels → feeder's campaign file (~/dobby/feeder/campaigns/miyagi-reels.json), from the same reels.mjs the
// renderer reads, so a caption cannot drift between the video and the post.
//   node feeder.mjs [--out <dir>]      (default ../../../feeder/campaigns)
// Only reels listed in SCHEDULE are written, and only once their mp4 is in videos/ and committed (Buffer fetches it from
// GitHub raw). out/ is the renderer's scratch (ignored repo-wide); copying a reel into videos/ is the approval.
import fs from 'node:fs';
import path from 'node:path';
import { REELS } from './reels.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const RAW = 'https://raw.githubusercontent.com/danybgoode/MiyagiSanchez-Product/main/campaign/reels/videos';
const CH = { tiktok: '6b0e4b3a8541f09ecb02af5c', instagram: '6b0e4ad38541f09ecb02abcd', facebook: '6b0e4a6b8541f09ecb02a7fa' };
// TikTok 21:00 every day (the account is empty and needs volume); Reels on IG + FB at 19:00, the slot barrio left free.
// Approved by the owner 8 Dec 2026: bot01, rot01, lista01 (concept A, replacing the rejected Saludos); wave 2 the same
// evening (pas01, lista02, rot02, rot03 with its fierro-viejo pregón kept, bot02). Nothing on 12 Dec (Guadalupe);
// rot02 lands two days before aguinaldo is due (19 Dec); bot02 the day after Christmas, when the gifts are unwrapped.
export const SCHEDULE = [
  { id: 'bot01', tiktok: '2026-12-08 21:00', reels: '2026-12-09 19:00' },
  { id: 'rot01', tiktok: '2026-12-09 21:00', reels: '2026-12-13 19:00' },
  { id: 'lista01', tiktok: '2026-12-11 21:00', reels: '2026-12-11 19:00' },
  { id: 'pas01', tiktok: '2026-12-10 21:00', reels: '2026-12-15 19:00' },
  { id: 'lista02', tiktok: '2026-12-13 21:00', reels: '2026-12-14 19:00' },
  { id: 'rot03', tiktok: '2026-12-14 21:00', reels: '2026-12-16 19:00' },
  { id: 'rot02', tiktok: '2026-12-17 21:00', reels: '2026-12-17 19:00' },
  { id: 'bot02', tiktok: '2026-12-26 21:00', reels: '2026-12-26 19:00' },
  // wave 3, approved 8 Dec 2026 (copy «all A»). No posts 24–25 Dec or 31 Dec–1 Jan; lista04 moved to the 30th for that.
  { id: 'lista03', tiktok: '2026-12-15 21:00', reels: '2026-12-19 19:00' },
  { id: 'rot04', tiktok: '2026-12-18 21:00', reels: '2026-12-20 19:00' },
  { id: 'rot05', tiktok: '2026-12-20 21:00', reels: '2026-12-22 19:00' },
  { id: 'bot03', tiktok: '2026-12-22 21:00', reels: '2026-12-22 19:00' },
  { id: 'rot06', tiktok: '2026-12-27 21:00', reels: '2026-12-28 19:00' },
  { id: 'pas02', tiktok: '2026-12-29 21:00', reels: '2026-12-29 19:00' },
  { id: 'lista04', tiktok: '2026-12-30 21:00', reels: '2027-01-02 19:00' },
  { id: 'rot07', tiktok: '2027-01-02 21:00', reels: '2027-01-03 19:00' },
  { id: 'bot04', tiktok: '2027-01-06 21:00', reels: '2027-01-06 19:00' },
];
// Facebook captions can carry a working link; TikTok and Instagram cannot (the profile link carries the UTM).
const link = id => `https://miyagisanchez.com/puesto?utm_source=facebook&utm_medium=organic&utm_campaign=reels&utm_content=${id}`;

export function build(schedule = SCHEDULE, reels = REELS) {
  const posts = [];
  for (const s of schedule) {
    const r = reels[s.id];
    if (!r) throw new Error(`no reel ${s.id} in reels.mjs`);
    const video = { url: `${RAW}/${s.id}.mp4`, cover_ms: Math.round(r.cover * 1000) };
    const fb = r.caption.replace('Link en el perfil.', `Ábrelo aquí: ${link(s.id)}`).replace('link en el perfil.', `ábrelo aquí: ${link(s.id)}`);
    posts.push({ id: `RL-${s.id}-tt`, at: s.tiktok, text: r.caption, video, ai: r.ai, channels: { tiktok: {} } });
    posts.push({ id: `RL-${s.id}-reel`, at: s.reels, text: r.caption, video, ai: r.ai, channels: { instagram: {}, facebook: { text: fb } } });
  }
  return {
    _doc: 'Built by miyagisanchez-product/campaign/reels/feeder.mjs from reels.mjs: edit there, rebuild, commit here. Videos: campaign/reels/videos/*.mp4 on GitHub raw.',
    account: 'miyagi', timezone: 'America/Mexico_City', late_grace_hours: 6, min_gap_hours: 2,
    channels: CH, posts,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const i = process.argv.indexOf('--out'), dir = i > 0 ? process.argv[i + 1] : path.resolve(HERE, '../../../feeder/campaigns');
  for (const s of SCHEDULE) if (!fs.existsSync(`${HERE}/videos/${s.id}.mp4`)) throw new Error(`videos/${s.id}.mp4 is missing: render it, get it approved, copy it there`);
  const file = path.join(dir, 'miyagi-reels.json');
  fs.writeFileSync(file, JSON.stringify(build(), null, 1) + '\n');
  console.log('wrote', file, build().posts.length, 'posts');
}
