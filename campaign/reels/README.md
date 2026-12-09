# Reels — «Sonidero del Barrio»

Miyagi Sánchez's reel engine for TikTok, Instagram Reels and Facebook. Every reel is code: one entry in `reels.mjs`
(track, cues, captions) and a drawing function in `stage.js`. Rendered locally on the Mac; feeder posts them.
Pitch and reviews live in the artifacts hub (`miyagisanchez/2026-12-08-reels-sonidero`, `…-reels-wave1`, `…-reels-pase-de-lista`, `…-reels-wave2`, `…-reels-wave3-copy`, `…-reels-wave3`).

```
reels.mjs     the reels as data: track + start, beat, clip, voice and sound cues, captions, post caption
stage.html    1080×1920 stage (fonts, styles)        stage.js   the look of each reel, as functions of time
voice.mjs     the sonidero voice: Chatterbox (local clone) + MLX Whisper timings + sox (radio EQ, compression, echo)
art.js        the drawings (trades, items, icons) in the sign-painter style
sfx/          CC0 street sounds from Freesound (sfx/CREDITS.md)
render.mjs    Chrome draws 30 fps → ffmpeg mixes (music ducks under the voice, −14 LUFS) → out/<id>.mp4
feeder.mjs    approved reels → ~/dobby/feeder/campaigns/miyagi-reels.json
vo/           treated voice lines (+ word timings)
out/          renders (ignored repo-wide)            videos/   approved reels, committed: what Buffer fetches
```

## Run

```sh
npm install                       # playwright-core only (uses the Chromium headless shell already in ~/Library/Caches/ms-playwright)
node voice.mjs [id …]             # local by default (.venv: Chatterbox + MLX Whisper, no keys); VOICE_BACKEND=gemini for the cloud
node render.mjs [id …]            # out/<id>.mp4 + out/preview/<id>.mp4 (720p, for the review page)
node render.mjs bot01 --at=1,5,9  # single frames in .cache/ to check the design without a full render
cp out/<id>.mp4 videos/            # only once the owner approves it
node feeder.mjs                   # then commit + ./deploy/release.sh in ~/dobby/feeder
```

Inputs that are not in git: the owner's Flow clips, Gemini stills and tracks in `references/videocampaign/`.
ffmpeg is Homebrew's (upgraded to 9.1 on 8 Dec 2026; 8.1 had lost its x265 library). The brand's effects (zap, slam,
brush, whoosh) are synthesised with sox in `render.mjs`; street sounds are CC0 recordings in `sfx/`, credited.

Music tools per reel (`music` in reels.mjs): `rate` (a rebajada), `muffle` (heard through a wall until a cue), `at`
(late start), `stop` (a tape stop), `next` (a second track takes over: the remix). `beds` loop a sound under a span.

## Rules

- Text stays out of the bottom 380 px and the right 140 px (TikTok and Reels buttons).
- Every reel ends on the same sign and the spoken tag («¡Abre tu Puesto gratis! Miyagi Sánchez»): that is the brand's
  sound. No sung jingle until a format has proven itself.
- A synthetic voice or an AI-made clip means `ai: true` (feeder labels it on TikTok and Instagram). All reels so far.
- Copy follows `campaign/se-vende/README.md`: one tool per line, claims only from the Puesto tier, no real people.
  **Saludos copy is being rewritten (8 Dec 2026): the owner rejected types without a trade and tool names that say
  nothing («ya renta por fecha», «contesta solito»).** Name what the merchant sells and what they do with it.
- No posts on 12 Dec, 24–25 Dec, 31 Dec – 1 Jan.
