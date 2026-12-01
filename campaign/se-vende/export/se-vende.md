SE **VENDE** [Lista final](#final) [Del anuncio al Puesto](#ux) [Con el armador](#mock2) [Pantallas v1](#mock) [Field notes](#calle) [All cards](#cartulinas) [Tu Puesto](#puesto) [Numbers](#numeros) [Launch](#lanzamiento)

Meta MX · CDMX + Edomex · the Puesto · cartulina only

# Se vende

One material and a lot more copy. Each cartulina now sells a **tool**, not the discount: a chat that answers «¿sigue disponible?», rentals people reserve by date, «precio desde» for made-to-order, card payments, one link for everything. The 0% commission is still there, in the small print, where a market sign puts it.

**1** link with your name **Tarjeta**, transferencia, efectivo **Rentas** by date **Desde** prices for made-to-order **1** photo per listing **0%** commission

Lista final · cards · from your 30 Nov notes

## La lista final

Your notes, organised and polished. Each card signs off with **miyagisanchez.com**, the way you wrote them. «¿Sigue disponible?» is exactly as you approved it. Tiliches and triques are now separate cards, and bici and caminadora share the «(de verdad, la usé dos veces)» bracket.

- «Desde un solo lugar» is the thread through the first group: rentals, chats, catalogue, meeting points.
- «¿Tu WhatsApp se ve así?» shows the mess instead of describing it: five chats, all urgent, red badges.
- Polished: «puntos de entrega», «se lo contestas a todos», «en tus 14 grupos de venta». Alternatives sit under each card.
- Every card names the tool it sells and whether that tool exists yet.

Campaign experience · from the ad to an open Puesto

## Del anuncio al Puesto

One tap from the cartulina to a camera. *The first thing they do is publish, not sign up.*

1. 1 · The ad

   ### The cartulina, in feed, Stories and Reels

   4:5 for feed, 9:16 for Stories and Reels, Facebook and Instagram. Under the image: the card's title («Tu Puesto contesta por ti»). The button reads **«Registrarte»**, which matches the event Meta optimises for.

   Partial Page and ad account exist; the account has no payment method yet.
2. 2 · The landing

   ### miyagisanchez.com/puesto

   The same cartulina at the top, so the tap feels like walking up to the sign. One big button: **«Tómale foto»**. Under it: three lines on the tool that card promised, «Gratis · hasta 15 cosas · 0% comisión», and «Ya tengo Puesto». No menu, no shop builder, no plan picker.

   The link carries the card: `/puesto?tipo=renta&cat=hogar&card=f-cuarenta&utm_…`. Rental cards open in «rentar», piñatas in «sobre pedido», tiliches in «vender».

   Build Today `/` is the Tienda shop builder, which is the wrong door for a Puesto.
3. 3 · The photo

   ### The listing writes itself

   The camera opens. The AI writes the title, description and category, and the Jev screen runs. The seller confirms three things: **Vender / Rentar / Sobre pedido**, the price (fixed, per day, or «desde»), and how it gets delivered (shipping, or a saved meeting point).

   Partial The signed-out photo intake exists but builds a shop draft. It needs a single-listing mode with the three types.
4. 4 · Sign-up

   ### At «Publicar», not before

   Google, Apple or phone through Clerk. The Puesto opens with their name and a slug. No shop steps; the market comes from the ad (MX).

   Build Auto-open a Puesto at first publish.
5. 5 · Published

   ### The number we pay for

   The first listing goes live, and the Pixel fires `CompleteRegistration` plus a custom `PrimerAnuncio`, from the browser and from the server (CAPI). The ad set optimises for this event, never for clicks.

   Build The Pixel isn't on the site yet: storefront PR #507 is still open, and the CAPI token is owed.
6. 6 · Tu Puesto abierto

   ### The share screen

   «Tu Puesto ya está abierto», with the link, the QR, **Compartir en WhatsApp**, **Copiar para Marketplace** (ready-made text with the link) and **Sube la siguiente**, which loops back to the camera. One card offers «Acepta tarjeta» (Stripe, a couple of minutes), with the fee stated.

   Build Share screen, QR and the Puesto page.
7. 7 · The days after

   ### Where the tools earn their keep

   Messages land in one inbox, and the chat answers the repeat questions (30 a month). Offers, bookings and payments all live in the Puesto. At the 16th listing, the Tienda prompt.

   Partial Inbox, offers and payments exist; the Puesto limits and the upgrade prompt are new.

### The build, all of it

You asked for no slices, so this is one list, built together and shipped to production. Nothing starts until you've read the walkthrough above.

| # | What | Where | Cards it unlocks |
| --- | --- | --- | --- |
| 1 | **The Puesto plan.** 15 live listings, 10 AI photos and 30 chat answers a month, capped at publish. | `lib/plan.ts`, `lib/plan-allowances.ts` | All of them |
| 2 | **The /puesto landing.** Presets read from the card (type, category, headline), UTMs kept, the cartulina at the top. | New route in the MX site | All of them |
| 3 | **One-photo, single-listing intake** with Vender / Rentar / Sobre pedido and price per item, per day, or «desde». | Extends `/api/p2s/intake` | Una foto y listo · Precio por inbox |
| 4 | **Sign up at publish, Puesto opens itself.** Name and slug from the account, no shop builder. | Clerk + seller module | All of them |
| 5 | **The Puesto page.** Every live listing (the catalogue), link, QR, share to WhatsApp, copy-for-Marketplace. | Public page + share screen | ¿Me pasas tu catálogo? · Un solo link |
| 6 | **Puesto inbox and chat that answers.** Inbox in the Puesto menu; auto-answers within the allowance. | `/messages`, shop chat | ¿Sigue disponible? · ¿Tu WhatsApp…? · ¿A todos les urge? |
| 7 | **Meeting points for the Puesto.** Saved once, shown on listings and in the chat. | Reuse `PickupSpotManager` | ¿Nos vemos abajo del reloj? |
| 8 | **Rentals with booking.** Date checkout on for Puestos with a payment method. | `checkout.rental_pricing_enabled` (already a flag) | Cuarenta sillas · Sillas y mesas |
| 9 | **Card payments in the Puesto.** Stripe Connect onboarding from the share screen, fee line in the copy. | `app/api/stripe/connect` | Hoy no se fía · the «¡Sí acepto tarjeta!» sticker |
| 10 | **Measurement.** Merge PR #507, add the first-listing event, server-side CAPI. | `lib/meta-pixel.ts`, PR #507 | Paying for results at all |
| 11 | **The way up.** Tienda prompt at the 16th listing; Tienda listings rank above Puesto listings in browse. | Seller dashboard, browse | None; this is where revenue comes from |

### The Facebook Page

«Miyagi Sánchez» is linked to the ad account. **Fixed on 30 Nov**, checked from a visitor's view:

- **Website** changed from `miyagisanchez.com/en` to `miyagisanchez.com`, labelled «Abre tu Puesto».
- **Intro:** «Vende, renta y toma pedidos desde un solo lugar. Tómale foto y el anuncio se escribe solo. Cobra con tarjeta, transferencia o efectivo. Hecho en México.»
- **Main button** changed from «Send message» to **«Sign up»**, linking to `miyagisanchez.com` with page UTMs. It moves to `/puesto` once that page ships.

**Cover:** live (below, under «Las pantallas»). **Still open:** no posts besides the cover update, and 0 followers (post 6–9 real cartulinas before spending). The contact email now reads `hola@`; your mobile and the street address are still public, waiting on your call. No Instagram or WhatsApp is linked, and neither is needed.

### Before the first peso

- A payment method on the «Miyagi Sánchez — Ads» account (none today).
- The Pixel merged and firing (build item 10).
- The Page fixes on the left, plus a few organic posts.
- The campaign built as a draft and paused, until you say go.

Mockup v2 · the ad lands on the shop builder

## Con el armador

You're right. One sentence fills in more blanks than my form does. */puesto should be the builder, tuned for a Puesto.*

### What the builder already fills in

- From one sentence or one photo: the Puesto's name, colours, description, and a list of the things they sell with suggested prices (as «EJEMPLO» cards).
- «Cambiar por mi foto» on each example turns it into a real listing. The examples double as a checklist of what to photograph.
- Examples to tap and a placeholder that types itself out, so nobody stares at an empty box.
- Payment and delivery choices, «Publicar», and a share moment (WhatsApp, QR, story image, short link) that is already live.
- Turnstile, the Jev screen and the photo limits, live in production since October.

### What my form did better (and keeps)

- Per-day rentals, «desde» prices and meeting points. The builder has rental and made-to-order shapes; the card presets will choose them.
- Fewer screens to one listing. But each of those screens was a field to fill, and errors creep in there.
- The Puesto plan, the 15 cap, the welcome email and the Pixel events all stay. Only the front door changes.

What goes: the review form and `/api/puesto/publish`. The builder's own keep and publish replace them.

|  | The form I shipped | The builder, tuned for a Puesto |
| --- | --- | --- |
| **What they type** | Title, price, mode, category, description, delivery | One sentence, or one photo |
| **What the AI fills in** | Title, description and category of one item | Name, colours, description, the list of items with prices, the FAQ |
| **To the first live listing** | Photo → 6 fields → sign-up → live | Sentence → preview → sign-up → one photo per item → payments → live |
| **Shows what's possible** | No | Yes: examples to tap, a live preview, «Otra versión» |
| **Proven in production** | Since today | Since October, end to end |
| **What changes** | — | A Puesto hint on the draft, Puesto copy, MX preselected, the cap on the seed import, «Copiar para Marketplace» |

**0** picked

**Miyagi Sánchez**Ya tengo Puesto

#### Cuéntanos qué vendes

Rento 40 sillas y 10 mesas para posadas en Iztapalapa

Sillas y mesasBrincolínTraje de Santa

Armar mi Puesto o tómale foto

2 · /puesto

### The cartulina, then the box

- [ ] The ad's cartulina, drawn like the artifact (marker, red outline, stick or clothespin)
- [ ] The builder's box with examples for THAT card (rentals for rental ads)
- [ ] «o tómale foto»: one photo starts it too

#### Armando tu Puesto…

- Nombre: Sillas Lupita
- Colores y portada
- Tus rentas y precios por día
- Cómo cobras y entregas*…*

3 · Taking shape

### Every blank filled in, live

- [ ] Narration in Puesto words («Armando tu Puesto»)
- [ ] The card picks the shape: rentals, made to order, or sale

**Sillas Lupita**Renta de mobiliario para posadas · Iztapalapa

*EJEMPLO***$15 por día**40 sillas plegablesCambiar por mi foto

*EJEMPLO***$60 por día**Mesa tablónCambiar por mi foto

*EJEMPLO***$350 por día**Carpa 4×4Cambiar por mi foto

*EJEMPLO***$120 por día**ManteleríaCambiar por mi foto

Otra versiónAbrir mi Puesto

4 · The preview

### Their Puesto, before any form

- [ ] The builder's preview, as it is today
- [ ] «Quedármela» becomes «Abrir mi Puesto»

**Para abrir tu Puesto, entra** Es gratis: hasta 15 cosas publicadas, sin comisión. Continuar con Google Continuar con Apple Con mi correo

5 · Sign-up

### Same sheet, Puesto words

- [ ] The builder's sign-up sheet, saying what a Puesto is
- [ ] The draft opens as a Puesto: marker, no trial, never paused

**Tu Puesto**1 de 3

¿Dónde vas a vender?México ✓

Tus cosas2 con foto · 2 ejemplos Cambiar por mi foto

Cómo cobras

TransferenciaEfectivoTarjeta · conectar

Entregas

En personaEnvío

Publicar

6 · The kept Puesto

### Photos, payments, publish

- [ ] Mexico preselected (from the ad), still one tap
- [ ] Seed rows and photos held to 15
- [ ] The builder's payment chooser, card included

#### Tu Puesto ya está en línea

**$15 por día**40 sillas

**$60 por día**Mesa tablón

Compartir en WhatsApp Copiar para Marketplace

QRImagen para estados

Tu link cortomschz.org/sillas-lupita

7 · Published

### The builder's share moment, plus one

- [ ] WhatsApp, QR, story image and short link (live today)
- [ ] New: «Copiar para Marketplace»
- [ ] The campaign optimises on «published», the first live listing

### The polished cartulina, in the product

The shipped landing draws the card with a plain font and flat colour. The product should draw it like the ads: marker lettering, a red outline on the number, the bracket in a second marker, rough card edges, a stick or a clothespin. Left: what's live. Right: the target, made with the same drawing code as the ads above.

Cuarenta sillas, veinte clientes

(y todo se maneja desde un solo lugar)

1lugar para todo

miyagisanchez.com

Live today: plain type, flat card

Target: the ads' own cartulina, ported to the page

### The build, if you say yes

| # | What | Where |
| --- | --- | --- |
| 1 | **/puesto hosts the builder's box.** Examples per card and the card's shape preset (rentals, made to order, sale). The review form goes. | `app/(shell)/puesto`, `DescribeBox`, `landing-examples.ts` |
| 2 | **The polished cartulina.** Port the ads' drawing (textures, rough edges, marker fonts) to a component; the fonts load on this page only. | `Cartulina.tsx` |
| 3 | **The draft knows it's a Puesto.** A `plan_hint` on the draft (migration), sent from /puesto. | `shop_drafts`, `/api/p2s/drafts` |
| 4 | **The keep opens a Puesto.** Marker before the welcome, no trial, Mexico preselected; the builder's copy says «Puesto» on these drafts. | `claim.ts`, `KeepSheet`, `ClaimRunner` |
| 5 | **15 holds.** The seed import trims to the cap and says so; photos and «Publicar» already stop at 15 (activation gate). | `SeedImport`, `/api/sell/import` |
| 6 | **«Copiar para Marketplace»** on the share moment. | `PublishedMoment` |
| 7 | **Clean up.** Remove `/api/puesto/publish` and the form; keep the plan, cap, email and Pixel. | — |

Mockup v1 · the form, shipped 30 Nov, to be replaced by v2

## Las pantallas (v1)

Eight screens, from the ad to the 16th listing. These are wireframes, not designs; the real ones use the storefront's components. Tick what you want in the first build. Your picks are saved in this browser, and «Copy picks» gives you a list to paste back to me.

**0** picked

**Miyagi Sánchez**Publicidad

Tu Puesto tiene un chat que contesta lo que ya está en tu anuncio…

MIYAGISANCHEZ.COM**Tu Puesto contesta por ti**

Registrarte

1 · The ad

### Feed, Stories, Reels

- [ ] 4:5 cartulina + «Registrarte» button
- [ ] 9:16 version for Stories and Reels
- [ ] Link carries the card (type, category, card id, UTMs)

**Miyagi Sánchez**Ya tengo Puesto

#### Abre tu Puesto con una foto

Tómale foto o escribe qué vendes

- Un chat que contesta por ti
- Un link con tus cosas y tus precios
- Cobra con tarjeta, transferencia o efectivo

GratisHasta 15 cosas0% comisión

2 · /puesto

### The landing

- [ ] New `/puesto` page, no menu or shop builder
- [ ] The tapped card shown at the top
- [ ] Three lines about that card's tool
- [ ] «O escribe qué vendes» for people without a photo

‹**Tu anuncio**

foto*Escrito con IA*

Título40 sillas plegables blancas

VenderRentarSobre pedido

Precio$15

Pordía, cada una

Entrega

Punto de entregaEnvío

Abajo del reloj, Metro Insurgentes+ punto

Publicar

3 · The photo

### The listing writes itself

- [ ] One photo makes one listing (not a shop draft)
- [ ] Vender / Rentar / Sobre pedido, preset from the ad
- [ ] Price fixed, per day, or «desde»
- [ ] Delivery: shipping or a saved meeting point

**Para publicar, entra** Es gratis. Tu Puesto se abre con tu nombre. Continuar con Google Continuar con Apple Con mi teléfono

Tu Puesto se va a llamarEl Puesto de Lupita

4 · Sign-up

### Only at «Publicar»

- [ ] Sign-up at publish, the draft survives it
- [ ] Puesto name from the account, editable
- [ ] Puesto plan opened automatically, MX from the ad

#### ¡Tu Puesto ya está abierto!

Tu linkmiyagisanchez.com/p/lupita

Compartir en WhatsApp Copiar para Marketplace Sube la siguiente

**Acepta tarjeta** Conéctate en 2 minutos. El cobro con tarjeta tiene su tarifa.

5–6 · Published

### The share screen

- [ ] Puesto link + QR (printable for the real cartulina)
- [ ] Share to WhatsApp, copy-for-Marketplace text
- [ ] «Sube la siguiente», back to the camera
- [ ] Accept card (Stripe) with the fee stated
- [ ] Pixel + server-side event on the first listing

**El Puesto de Lupita**Coyoacán · responde rápido

VendeRentaPedidos

Tarjeta · transferencia · efectivo

**$15 por día**40 sillas plegables

**desde $180**Piñatas sobre pedido

**$1,200**Caminadora

**$350**Vestido de XV

Mandar mensaje

Public

### The Puesto page

- [ ] Public page with every live listing (the catalogue)
- [ ] Price labels: fixed, «por día», «desde»
- [ ] Ways to pay and meeting points shown

**Mensajes**Ofertas

**Sra. Lupita**¿Para el 24 tienes?

*2*

**+52 55…**Contestado por tu Puesto: sí, sigue disponible

**Oferta: $12 por silla**Posada oficina · 40 sillas · 24 dic

AceptarContraoferta

**Primo Toño**¿Me apartas la caminadora?

*1*

Respuestas automáticas

12 de 30 este mes

7 · The days after

### One inbox

- [ ] Inbox in the Puesto menu from day one
- [ ] Auto-answers, 30 a month, marked as such
- [ ] Offers inline: accept or counter
- [ ] Rental bookings with dates

**Tu Puesto**Ajustes

Cosas publicadas

15 de 15

Fotos con IA este mes

7 de 10

**Tu Puesto ya se llenó** Pásate a Tienda: cosas sin límite, tu propio dominio y tu catálogo en PDF. 3 meses gratis.

Ver Tienda Ahora no: quito algo para publicar

Limits

### The way up

- [ ] Puesto plan: 15 live, 10 AI photos, 30 answers
- [ ] Usage meters in the dashboard
- [ ] Tienda prompt at the 16th listing
- [ ] Tienda listings above Puesto ones in browse

Facebook cover: four cartulinas on a string over a blurred market, with the Miyagi Sánchez wordmark

**Page cover, live since 30 Nov.** Four cards from the final list on a clothesline over a blurred Mexico City street market (a free-licence Pexels photo, blurred until no shop sign can be read), with the storefront's own wordmark. The key content sits in the middle, so the phone crop keeps it. Swap in a photo of real cartulinas once they're made.

My suggestion for the first ship, if you'd rather not pick: screens 2, 3, 4 and 5, plus the plan limits and the Pixel. That's an ad that lands somewhere, publishes, and gets measured. The Puesto page and the inbox come right after.

Field notes · Marketplace CDMX and the Ad Library, 30 Nov

## What the street is selling

Marketplace is where the buyers are, and it's free. We don't replace it. *Publícalo donde quieras, cóbralo en tu Puesto.*

I went through Facebook Marketplace in Mexico City (posada rentals, handmade, treadmills, clothing bales, moving sales, piñatas, Santa suits) and the Meta Ad Library for Mexico. Each note says what I saw, what it means, and which cards it fed.

Cartulina fluorescente · cards

## La cartulina del mercado

Every card you had is still here. The new ones are tagged. They're grouped by what people sell, and each one says which Puesto tool it sells. The sticker now reads «¡Sí acepto tarjeta!».

- Image text is street usted; ad text is tú, like the rest of the brand.
- The joke goes in brackets, in the second marker, like «¡Fiel yo! (ni que fuera perro)».
- The big number is the tool («1 link», «desde», «3 formas de cobrar»), not the discount.
- Your lines are in, polished: «Pásele, güerita», «Con las 3 B», «Va calado», «Así como lo vio en la tele», «Gran apertura», «Hoy no se fía» with four new chasers.

From the street (references only, never in the ads)

Retired: the collectibles cards (you called them a no-go)

Kept here so nothing is lost. «Compro · vendo · cambio» was rebuilt as «Vendo · Rento · Hago».

The Puesto tier · free, limited, for people and small vendors

## What a Puesto gets

Not “sell without commission”: Facebook already does that. *The tools a market stall never had.*

Tu Puesto · gratis

### Tools, with limits

- **A Puesto with your name** and one link to share in groups, Marketplace and WhatsApp statuses, plus a QR to print.
- **Sell, rent or take orders.** Rentals people reserve by date; «precio desde» and making time for made-to-order.
- **Take payment** by card, transfer or cash on delivery, or with a payment link. Both sides get a receipt.
- **Offers** to accept, refuse or counter.
- **A chat that answers** what's already in the listing, without giving out your number. 30 answers a month.
- **One photo, one listing.** 10 AI photos a month, up to 15 things live at once.
- Shipping with a label, or hand-over in person. 0% Miyagi Sánchez commission.

Moves to Tienda when it outgrows the stall

### What stays paid

- The 16th live listing.
- Your own domain, shop design and themes.
- Catalogue PDF and the Meta catalogue feed.
- Mercado Libre sync and the Tienda badge.
- 60 AI photos and 1,000 chat answers a month.
- Tienda: 3 months free, then from $19 a month ($228 a year).

**Changed from the last version:** card payments move into the Puesto, because you asked for «Sí acepto tarjeta». Stripe Connect isn't gated by plan today, so the cost is onboarding, not a new rail.

### Every tool the cards promise, and whether it exists

| Tool | Cards that sell it | State | What it takes |
| --- | --- | --- | --- |

### Why this, not 0%

GoTrendier is running «sube una foto, pon tu precio y vende con 0% de comisión» in Mexico right now, across clothes, home and entertainment. Marketplace is free too. Neither has rentals by date, «precio desde», card payments for a person, or one link with your name.

So 0% is a closer, not an opener: «Hoy no se fía… y comisión, nunca».

### Judge it on one number

**Cost per live listing.** A listing is what a buyer sees. Rentals and made-to-order count the same, and a renter relists every month.

Needs a Pixel event when the first listing goes live. Messenger can't measure it.

### Where the money comes from

Puestos that outgrow 15 listings: rental businesses with 40 chairs, piñata makers in December, people with a whole house to sell. They're the ones who reach for a Tienda.

The upgrade prompt is part of the product. The ads never mention Tienda.

### Who to go after first

| # | Who | Why them, now | Cards | Targeting |
| --- | --- | --- | --- | --- |
| 1 | **Rentas** mobiliario, Santa, inflables, vestidos | December is their month, and Marketplace can't take a date. They relist every season. | Se renta Santa · Sillas · 40 sillas · Brincolín · Vestido · Hoy no se fía (aparta) | Broad 25–55 CDMX + Edomex; admins of rental pages |
| 2 | **Hecho a mano** piñatas, nacimientos, tejido, bisutería | Seasonal peak now, priced «$1» or «depende» on Marketplace. «Desde» and the card fix both. | Piñatas · ¿Precio? · Hecho a mano · En serie · Lo tejí yo | Women 25–55, crafts, DIY, bazar regulars |
| 3 | **Casa y mudanza** | Lists 8–20 things on day one, against a deadline. Still your favourite card. | Mudanza · Tiliches · Véndalo usted · Más espacio · Ropero, violín, Xbox | Broad 25–60 |
| 4 | **Clóset** | The most stock per household. GoTrendier owns «ropa», so lead with the occasion: XV, novia, the posada. | XV · Novia · ¿No te lo pones? · Pura calidad · Con etiqueta · Por si acaso | Women 20–50 |
| 5 | **Deportes**, then bebé and autos | January: one side sells last year's resolution while the other side buys this year's. | Caminadora · Propósito · Pesas · El lunes · Bici · Carriola · 0 a 3 meses · Se vende (coche) | Run from 26 Dec |

Numbers · starting assumptions, not data

## What 500 a week buys

Move the sliders. Starting values are guesses to be replaced by week 2. Upgrades won't pay the ads back at this size, so the money buys listings.

Weekly budget MXN per week, CDMX + Edomex.

Cost per Puesto with a first listing What Meta charges to get one person to publish one thing.

Listings per Puesto after 30 days Rentals and mudanza push this up.

Puestos with a sale or booking in 30 days A sale is the moment a seller comes back.

Puestos that move to Tienda Within 90 days. $228 a year, after 3 free months.

Spent a month

New Puestos a month

Live listings a month

Cost per live listing

Puestos with a sale

Tiendas a month

Year-one Tienda revenue from a month of ads

Of the spend that upgrades recover

Launch · season first, then the evergreen test

## How it runs

Now – 22 Dec

### Season

Rentas and hecho a mano while the money is moving: **Se renta Santa**, **Sillas para la posada**, **Se hacen piñatas**. One ad set, Meta splits the money. Dated cards come down on the 22nd.

Weeks 1–3

### Angle test

Alongside it: tool vs object vs joke. **¿Sigue disponible?** (tool), **¿Te mudas?** (object), **Ya no le pongas $1** (joke). Winner: lowest cost per first listing. Turn off any card at twice the median after 150 MXN.

26 Dec – 31 Jan

### Cuesta de enero

**El regalo de tu tía** until 10 Jan, then **La cuesta**, **Propósito de año nuevo** and **Caminadora**. Deportes gets its moment.

Always

### Where the tap goes

To the one-photo intake, with the category (and rental or made-to-order) preset from the card. Not Messenger: a Puesto opens when something is published.

### Make the real ones

Write the winners on real fluorescent board with real markers and shoot them on a real stand. Put the Puesto's QR on the board. The cartulina that people photograph in the street then leads somewhere.

Cheap, unlike anything else on Meta, and the lettering itself is a Reel.

### Risks

- **The card fee.** «0% comisión» is ours; Stripe still charges for cards. Copy that says «sí acepto tarjeta» must never imply that's free. The «¡Sí acepto tarjeta!» card says it in its last line.
- **Brand names.** «Así como lo vio en el Amazon» names a competitor in our ad. «En la tele» keeps the joke without the risk.
- **«Werita».** Fine shouted at a stall, but in print it reads as mocking. Spelled «güerita».
- **Promises ahead of the product.** The chat that answers, the QR and the Puesto link are partial or build (table above). Those cards run only once their tool ships.
- **Scams.** Payment links help. Consoles and phones still wait for the Jev rules.

### What I didn't do

I didn't go through Google Places. For people and micro-vendors, Marketplace and the Ad Library showed more than business listings would. Barda and Lámina are parked; their best lines are now cartulinas, and the earlier version of this page still has them.

### Calls for you

1. **Approve the Puesto tier as drawn?**

   15 live listings, 10 AI photos and 30 chat answers a month, rentals and made-to-order, card included. Then I'll slice the build: plan and limits, the Puesto page with QR, the Pixel event, and the upgrade at listing 16.
2. **«The whole fitness category is still wrong, we don't use…»**

   Your note got cut off. I read it as: the product's category is **Deportes**, not fitness. I renamed the line and wrote four new cards for it. Tell me if you meant something else.
3. **Which cards go first?**

   My pick: Se renta Santa and Se hacen piñatas for the season, and ¿Sigue disponible?, ¿Te mudas? and Ya no le pongas $1 for the angle test. Star yours; the count is in the top bar.

Street photos come from the project's references folder and are here as reference only. Field notes come from public Marketplace listings in Mexico City and the public Meta Ad Library, read on 30 November 2026; prices are as listed that day.

Puesto limits are the proposal, not a shipped plan. Calculator values are starting assumptions.