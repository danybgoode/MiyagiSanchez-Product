# Orgánico — the organic campaign that rides with «Se vende»

**One story in two voices.** The cartulina (paid ads, Facebook and Instagram feed) makes the promise: what a Puesto
does. The llama (TikTok, Reels) acts out the pain: what selling on Marketplace and WhatsApp feels like today. Every
llama episode ends on the cartulina that fixes it, so whoever saw the joke recognises the ad, and the reverse.

Written 2026-12-01, the day the paid test went live. Owner: Daniel. Paid side: `campaign/se-vende/README.md`.
Scored in tally (`org-facebook`, `org-instagram`, `org-tiktok`; see *Measurement*).

## Where things stand (2026-12-01, 09:00 CDMX)

| Channel | State | Next |
|---|---|---|
| **Paid** «Se vende · Puesto · MX» | Live 12-01 07:00 → 12-03 07:00, 140 MXN lifetime, 3 ad sets × 3 cards, CDMX 50 km, 25–55 | Read the winners on 12-03; they lead organic the week after |
| **Facebook Page** | 5 posts: cover + f-sigue (07:00 via Buffer) + f-urge, f-menos, f-nolopones (posted by hand 08:20) | Buffer queue: f-pasele 12-02, f-cuarenta 12-03, f-whatsapp 12-04, f-link 12-05, f-tiliches 12-06, all 12:30 |
| **Instagram** @miyagi_sanchez | The 9-card wall posted 12-01 08:13–08:15 (3×3 on a phone, see below) | Profile renamed by Daniel 12-01 (text below); Reels of the llama episodes from 12-02, 19:00 |
| **TikTok** miyagi_sanchez | Profile updated by Daniel 12-01 | Llama E01–E04 scheduled one a day at 21:00 from 12-01 |

### The Instagram wall (newest first, as a phone shows it)

| | | |
|---|---|---|
| f-sigue (verde) | f-pasele (amarillo) | f-urge (rosa) |
| f-whatsapp (blanco) | f-inbox (naranja) | f-dolar (verde) |
| f-nolopones (rosa) | f-cuarenta (amarillo) | f-link (naranja) |

Under it sit the 19 posts of the August 30-day board (Tiendas fundadoras era). Leave them; archive any that promise
what no longer exists (`/mx/vende/fundadoras` is dead).

### Instagram profile (applied by Daniel 12-01)

- **Name:** Miyagi Sánchez · Abre tu Puesto
- **Bio:** Vende, renta y toma pedidos desde un solo lugar. Tómale foto y el anuncio se escribe solo. ¡Sí acepto tarjeta! Hecho en CDMX.
- **Link:** `https://miyagisanchez.com/puesto?utm_source=instagram&utm_medium=organic&utm_campaign=se-vende&utm_content=bio`
- **Category:** Shopping & retail (same as the Page). Link the account to the Facebook Page in Accounts Center.

Same for TikTok's bio link with `utm_source=tiktok`.

## The three pillars

| Pillar | What it is | Where | Rhythm |
|---|---|---|---|
| **La barda** | The 18 cartulinas (`campaign/se-vende/creatives`). The paid test's winners go first. | FB feed, IG feed, Stories | FB 1/day, IG 3/week |
| **La Llama del puesto** | «¿Sigue disponible?», the series: one Marketplace buyer archetype per episode, ending on its cartulina | TikTok, IG Reels, FB Reels | TikTok 1/day for 2 weeks, then 4/week |
| **Hecho a mano** | A cartulina being lettered, marker on fluorescent card. **No filming**: animated in Remotion from the card files, or built from free stock (Pexels licence) | All three | 1/week |

Rule for all three: each post names **one tool** (chat that answers, «desde» price, offers, rentals by date, one link,
one photo). Lead with the tool; «0% comisión» is the small print, never the headline. «¡Sí acepto tarjeta!» never
implies the card fee is free.

## La Llama del puesto — the series

Same opening every episode on purpose: on TikTok a recurring format **is** the brand. The llama is the seller; the
messages are the buyers everyone in Mexico has met. 13 s: 7.5 s of the llama drowning in messages, 5.5 s of the
cartulina slapping on screen with «Abre tu Puesto gratis · link en el perfil».

| # | Hook | The buyer | Card | Status |
|---|---|---|---|---|
| E01 | POV: subiste algo a Marketplace | «¿Sigue disponible?» ×47 | f-sigue | rendered |
| E02 | POV: ya le pusiste precio | «¿Cuánto es lo menos?» | f-menos | rendered |
| E03 | POV: rentas sillas y es 15 de diciembre | «¿tienes 40 sillas para el 24?» | f-cuarenta | rendered |
| E04 | POV: pusiste $1 para que te pregunten | «te doy 50 centavos» | f-dolar | rendered |
| E05 | POV: «¿me lo apartas hasta la quincena?» | the apartado that never comes | f-urge | to write |
| E06 | POV: «¿haces envíos a Monterrey?» (for a wardrobe) | the impossible delivery | f-reloj | to write |
| E07 | POV: «nos vemos abajo del reloj» | «¿cuál reloj?» | f-reloj | to write |
| E08 | POV: te regalaron otro suéter (26 Dec) | «el regalo de tu tía» | f-nolopones | to write, post 26-12 |
| E09 | POV: tu caminadora es un perchero (Jan) | cuesta de enero / propósitos | f-caminadora | to write, post 02-01 |

**Files:** `~/dobby/miyagimedia/reels-p2s` — `src/Llama.tsx` (template + every episode's copy in `EPISODES`),
renders in `out/llama-eNN.mp4`; the published copies live in `campaign/organico/videos/` (Buffer reads them from GitHub raw URLs, the same way the cartulinas are posted). Render: `npx remotion render src/index.ts llama-e05 out/llama-e05.mp4`. A new
episode = a new entry in `EPISODES` (hook, 5–6 messages, unread badge, card id) and its card in `public/cards/`.
Phone numbers are masked (`+52 55 •••• ••••`); names are archetypes, never real people.

**The footage:** E01–E04 reuse the one llama clip (`public/llama.mp4`, the call-centre llama). That works for a
meme template for about two weeks. After that the series needs new llama scenes, each in the same anime style:
the llama behind a market stall, the llama staring at its phone at 2 a.m., the llama carrying 40 chairs. Generating
them needs an image-to-video tool on Daniel's account (none is installed on this Mac); the scene prompts belong in
this file once a tool is chosen.

**Caption pattern** (TikTok and Reels): the hook again, one line of the tool, `#siguedisponible #marketplace
#emprendedoresmexicanos #cdmx`. Links are not clickable in TikTok/IG captions; the bio link carries the UTM.

## Hecho a mano, without a camera

1. **Animated lettering (Remotion):** a blank fluorescent card; each line of a final-list cartulina is revealed
   left-to-right behind a marker tip, with the «¡Sí acepto tarjeta!» sticker slapped on last. Source: the card copy
   in `campaign/se-vende/creatives/final.json` and the renderer's fonts. 8–10 s, loops.
2. **Free stock (Pexels licence, commercial use allowed):** search "mexican market stall", "tianguis", "hand writing
   marker", "cardboard sign"; use only as backdrop, never as a fake seller. Credit in the post when shown whole.
3. **The board in a real place, later:** the README of «Se vende» already asks for real cartulinas on a real stand
   with the Puesto QR. When that happens, it is the best post of the month.

## Channels, rhythm and times (CDMX)

| Channel | Rhythm | Time | Why |
|---|---|---|---|
| Facebook Page | 1/day | 12:30 (queue), 07:00 on paid-launch days | The Page is where ad clickers land: it must look alive |
| Instagram feed | 3/week | 19:00 | Evening scroll; earlier board used the same slot |
| Instagram Reels / FB Reels | same llama file as TikTok, 1 day later | 19:00 | Cross-post; Reels reach non-followers |
| TikTok | 1/day for 14 days, then 4/week | 07:00 or 21:00 | Metricool MX windows; new accounts need 20–30 videos to find their audience |

Buffer: the Miyagi Sánchez organisation ("My Organization", custom connector) holds FB Page, IG and TikTok. The free
plan allows **10 scheduled posts per channel**, so the queue is loaded one week at a time. Despacho Bonsai's
channels live in the other Buffer (plugin) — never cross them.

## The calendar it rides on

| Dates | Moment | Organic leads with |
|---|---|---|
| 1–3 Dec | Paid test live | The same 9 cards (recognition) |
| 4–11 Dec | Read the test | The 2–3 winning cards; E01–E04 on TikTok |
| 12 Dec | Guadalupe | Nothing sales-y that day |
| 14–24 Dec | Posadas; aguinaldo paid by **Sat 19 Dec** (the 20th is a Sunday) | Rentals (f-urge, f-cuarenta, E03) and «vende ahora, que hay aguinaldo» |
| 26 Dec – 10 Jan | El regalo de tu tía | f-nolopones, f-tiliches, E08 |
| January | Cuesta de enero, propósitos | Deportes: f-caminadora, f-pesas, f-bici, E09 |

## Measurement

Every organic link carries `utm_source=<facebook|instagram|tiktok>&utm_medium=organic&utm_campaign=se-vende&utm_content=<id>`
where `<id>` is the card (`f-sigue`), the episode (`llama-e01`), `mano-01`, or `bio`. Paid uses
`utm_source=meta&utm_medium=paid`, so the two never mix.

tally (`~/dobby/tally`, campaigns added 2026-12-01): `org-facebook`, `org-instagram`, `org-tiktok` — organic,
matched on source + `organic`, judged on `event:puesto_first_listing` (a Puesto opened with its first listing),
the same outcome as paid `se-vende`. `./scripts/tally campaigns report` each Monday.

Decision rules:
- A card that wins in paid (lowest cost per first listing, or best CTR while listings are ~0) goes to organic first.
- A llama episode with completion rate above the account median gets a sequel with the same buyer.
- An organic post that out-performs the rest by 2× becomes the next paid ad, unchanged.

Open: tally shows **0 spend** for `se-vende` because the Meta spend sync is "not connected" (`META_ACCESS_TOKEN`
unset on the VM). Connecting it is a VM secret change — Daniel's call.

## The site: content, SEO and AEO (audit 2026-12-01)

Checked with plain HTTP against production: robots, sitemap, `llms.txt`, and the head of `/`, `/puesto`, a listing
and a shop.

| # | Finding | Why it matters | Fix |
|---|---|---|---|
| 1 | **No `og:image` on `/puesto`, listing pages or shop pages** | Every link shared on WhatsApp, Marketplace and FB groups shows as a bare text card. This is the organic channel. | Per-listing OG image = the listing photo; shop = its cover; `/puesto` = a cartulina |
| 2 | Listing and shop pages carry the **site-wide** `twitter:title/description` («El nuevo punto de encuentro…») | Shares say the wrong thing | Use the page's own title and description |
| 3 | **No structured data** on listings (no `Product`/`Offer`), shops (no `LocalBusiness`/`Organization`) or `/puesto` | No Google rich results, no Merchant free listings; answer engines can't read price/availability | `Product` + `Offer` (price, MXN, availability) on listings; `Organization` with `sameAs` (FB, IG, TikTok) on `/` |
| 4 | **`/puesto` is not in the sitemap** | The page the whole campaign sells is not submitted to Google | Add it |
| 5 | Shop pages: no meta description, **no `<h1>`** | Weak titles in search | Shop name as h1, description from the shop |
| 6 | **`llms.txt` never mentions the Puesto**; it says new shops start with "3 months of Negocio free" | Answer engines describe an offer the ads don't make | Add a «Puesto» section (free, 15 listings, card included) and reconcile the trial line with `lib/plan.ts` |
| 7 | robots.txt (Cloudflare managed) blocks GPTBot, ClaudeBot, Google-Extended, GoogleOther, meta-externalagent; `Content-Signal: search=yes, ai-train=no` with **no `ai-input`** | Training blocks are fine; but whether ChatGPT/Claude/Perplexity *answers* can cite us is left unsaid | Decide: keep training blocks, explicitly allow answer bots (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User) and set `ai-input=yes` |
| 8 | `/precios` 404 page renders `og:image` as `http://localhost:3000/…` | A broken preview if anyone shares a dead link | Set `metadataBase` for the not-found route |
| 9 | No `hreflang` between `/` (es-MX) and `/en` | Google may show the wrong language | `alternates.languages` on both |
| 10 | Listing page took 1.6 s to first byte (home 0.3 s) | Crawl budget and bounce | Check the listing route's data fetch |

Not checked from here: Google Search Console (is the site verified, what is indexed), Bing Webmaster, Google
Business Profile. Each is a login Daniel holds.

### Content strategy on the site

1. **The Puesto pages are the content.** Every published listing is a page a buyer can find. Fixing 1–3 above
   turns each new Puesto into organic reach for itself and for us. This beats any blog.
2. **Google Merchant Center free listings.** The Meta catalog feed already exists (share kit); the same feed in
   Merchant Center puts listings in Google Shopping for free.
3. **«Guías», answer pages for the questions sellers type**, one page per question, written plainly, each ending
   on the tool that answers it, with `FAQPage` markup:
   - ¿Qué contestar cuando te preguntan «¿sigue disponible?»?
   - ¿Cuánto cobrar por rentar sillas y mesas en posadas? (with a real price range, sourced)
   - ¿Cómo aceptar pago con tarjeta sin terminal?
   - ¿Qué significa «precio por inbox» y por qué te hace perder ventas?
   - ¿Cómo vender ropa de segunda mano en CDMX?
   - ¿Cómo evitar estafas al vender en Marketplace?
   These are the questions answer engines get; a page that answers them in one paragraph gets cited.
4. **The `/mx/vende/<vertical>` landings** (13 of them) speak «tu tienda»; give the Puesto a line on each, so a
   seller who is not ready for Tienda finds the free door.
5. **Google Business Profile** for Miyagi Sánchez (the Page lists Álvaro Obregón 140): a free local listing that
   answers "vender en línea CDMX".

## Owed

- **Daniel:** Search Console access; the robots/answer-bot
  decision (#7); the Meta spend sync token for tally; an image-to-video tool for new llama scenes.
- **Build (storefront):** audit fixes 1–6 and 8–9, in one «compartir bien» PR (opened 12-01).
- **Claude:** episodes E05–E07; the first Hecho a mano animation; load each week's Buffer queue; Monday tally read.

## Sources

- TikTok posting windows for Mexico: [Metricool](https://metricool.com/es/mejores-horas-publicar-tiktok/),
  [Sprout Social es-MX](https://sproutsocial.com/insights/best-times-to-post-on-social-media-es_mx/).
- New TikTok accounts need 20–30 videos; recurring formats build recognition:
  [Socialync](https://www.socialync.io/blog/tiktok-algorithm-tips-new-accounts-2026),
  [Metricool](https://metricool.com/build-a-brand-presence-tiktok/).
- Aguinaldo deadline 20 Dec (LFT art. 87), Saturday the 19th in 2026:
  [N+](https://www.nmas.com.mx/economia/finanzas-personales/cuando-pagan-aguinaldo-2026-fechas-clave-cobrar-prestacion-ley-trabajador-pensionado/).
- TikTok Shop growth in Mexico (vendor-reported, treat as directional):
  [Merca2.0](https://www.merca20.com/tiktok-shop-acelera-en-mexico-65-de-quienes-descubren-productos-en-tiktok-ya-compra-en-la-plataforma/).
