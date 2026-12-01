# «Se vende» — the Puesto campaign (Meta MX)

The paid campaign that brings people and small vendors to a **free Puesto** on Miyagi Sánchez, in the language of the
Mexican market's hand-lettered **cartulina**. Started 2026-11-28 (Light Golden Frijoles: campaign first, the ad promises
define the build). This folder is the durable copy of the campaign artifact, so future agents read it here instead of
the claude.ai link.

- **Live artifact (private to Daniel):** https://claude.ai/artifact/NAakgRpKgBcbSUFs9jMJCB
- **Landing:** https://miyagisanchez.com/puesto?card=<card-id> (card ids below)
- **Facebook Page:** «Miyagi Sánchez» (page id `1532594423261966`) — website, intro, cover and the «Sign up» button
  (→ `/puesto?utm_source=facebook&utm_medium=page&utm_campaign=puesto`) set on 2026-11-30.

## What is in here

| Path | What it is |
|---|---|
| `export/se-vende.html` | Daniel's export of the artifact (self-contained, images inline). Open it in a browser. |
| `export/se-vende.md` | The same page as Markdown, for reading and grepping. |
| `source/` | How the artifact page is built: `compose.py` assembles `se-vende.src.html` from `se-vende.v2.src.html` (the v2 base) + `parts/*`, then `build.py` inlines `img/*.jpg`. Run `python3 -I compose.py source && python3 -I build.py source` from this folder; the output is `source/se-vende.html`. |
| `source/parts/` | The page's sections and data: `newads.js` (every card's copy), `final.js` (the approved final list), `mock*.html` (screen mockups), `body.html` (strategy, numbers, launch). |
| `source/img/` | Market reference photos (from `references/`, rights unknown — **reference only, never in an ad**) and the cover. |
| `assets/facebook-cover.jpg` | The Page cover (1640×624): four final-list cartulinas over a blurred, free-licence Pexels street-market photo (pexels.com/photo/20483631). `facebook-cover.src.html` renders it. |
| `creatives/<id>-4x5.jpg`, `<id>-9x16.jpg` | The 18 final-list cards rendered for Meta: 4:5 (1080×1350) for feeds, 9:16 (1080×1920, with the «Abre tu Puesto gratis» badge) for Stories and Reels. Blurred Pexels market backdrop. |
| `creatives/render.html`, `creatives/final.json` | The renderer (`render.html#<id>,feed` or `#<id>,story`, screenshot at that size) and the copy it reads (id, cartulina lines, primary text, headline, audience). |

## Decisions (Daniel, 2026-11-28 → 30)

- **Puesto only.** «Tu marca» (Tienda) ads belong to campaign #1 (`Roadmap/08-growth-and-promotions/CAMPAIGN-meta-mx-2026-11.md`).
- **Cartulina style only** for now. Barda and lámina are parked (still in the artifact's history and in `source/se-vende.v2.src.html`).
- **Lead with tools, not 0% commission.** People already sell commission-free on Facebook and WhatsApp, and GoTrendier
  runs «0% de comisión» ads in Mexico. 0% is the small print.
- **Keep every copy iteration; add new ones.** Collectibles copy is a no-go (retired, kept collapsed).
- «¡Sí acepto tarjeta!» is the sticker. The product category is **Deportes**, not "fitness". «Güerita», not «werita».
  «En la tele», not «en el Amazon».
- **The final list** (artifact section «La lista final», ids `f-*`) is the approved copy; «¿Sigue disponible?» is
  approved word for word. The same presets live in the product: `apps/storefront/lib/puesto.ts` → `CARD_PRESETS`.
- **The Puesto tier (approved 11-30):** free, 15 live listings, 10 AI photos and 30 chat answers a month, sell / rent
  by date / made to order, card + transfer + cash. Never paused; never handed the 90-day trial. Tienda is the way up.
- **The landing is the shop builder** (v2, approved 11-30): the ad lands on `/puesto`, which hosts the builder's own
  describe box with the card's examples; keeping the draft opens a Puesto. v1's hand-built form was replaced.

## What shipped (storefront)

| PR | What |
|---|---|
| #507 | Meta Pixel `29512612288367811` on the site (production hosts only). |
| #513 | The `puesto` plan (`lib/plan.ts`, marker `plan_puesto`), its allowances, the 15-listing cap on create, import and activation, the Puesto welcome email; v1 `/puesto` form (replaced by #514). |
| #514 | `/puesto` = the builder's box tuned per card, the ads' cartulina ported to the page, the keep opens a Puesto, «Copiar para Marketplace» on the share moment. |

## Card ids for ad links

`f-cuarenta` · `f-urge` · `f-whatsapp` · `f-inbox` · `f-catalogo` · `f-reloj` · `f-sigue` · `f-link` · `f-dolar` ·
`f-menos` · `f-fia` · `f-pasele` · `f-pesas` · `f-bici` · `f-caminadora` · `f-nolopones` · `f-tiliches` · `f-triques`.
An unknown id falls back to `f-pasele`. Example: `https://miyagisanchez.com/puesto?card=f-sigue&utm_source=meta&utm_campaign=se-vende`.

## Open (owed)

- Daniel's signed-in walkthrough of the whole flow on a phone.
- Before any spend: a payment method on «Miyagi Sánchez — Ads», 6–9 organic posts on the Page, real photographed
  cartulinas (the drawn ones are the brief), and the campaign built as a paused draft.
- The Conversions API token (server-side events). Product calls: «desde» is still a payable minimum; a Puesto whose
  Tienda lapses falls back to the Puesto. The cap does not yet cover agent/promoter/launchpad create paths.

## Meta campaign draft (2026-11-30, NOT published)

Built in ad account `1698836505044378` as a Meta Ads **draft**; nothing spends until someone publishes it.

- **Campaign** «Se vende · Puesto · MX» `120251051093170069`: Leads objective, campaign budget 71 MXN/day (~500/week),
  lowest cost.
- **Ad sets** (all: CDMX 50 km, age 25–55 as a suggestion with Advantage+ audience, Advantage+ placements, optimise for
  the Pixel `29512612288367811` event `CompleteRegistration` = `puesto_first_listing`):
  - A «Rentas posada» `120251051093730069`: f-cuarenta, f-urge, f-inbox
  - B «Herramientas» `120251051094000069`: f-sigue, f-whatsapp, f-link
  - D «Una foto» `120251051094020069`: f-pasele, f-nolopones, f-tiliches
- **Each ad**: 4:5 everywhere, 9:16 on Facebook/Instagram Stories and Reels; CTA «Registrarte»; link
  `https://miyagisanchez.com/puesto?card=<id>` with `utm_source=meta&utm_medium=paid&utm_campaign=se-vende&utm_content=<id>`.
- **Blocker at draft time:** Meta reported «Ningún método de pago» on this ad account, so publishing needs a payment
  method on *this* account first.

