---
status: shipped   # AUTHORITATIVE epic status (SSOT) — scaffolded | in-progress | shipped | archived. Set shipped at epic close.
phase: Shipped       # Shaping | Locking architecture | Building | Verifying | In review | Shipped.
locked_at: "2027-01-01T22:00:00Z"
slug: real-estate-agency
title: "A real estate agency runs on Miyagi Sánchez — own website, leads, portals"
area: 03-selling-and-shops
risk: high
type: feature
sprints_total: 5
stories_total: 13
quote_low_usd: null
quote_high_usd: null
hypothesis: "A one-person real estate agency loses buyers because enquiries land in five places and every property is typed again for each portal. One place to write a property, one inbox for every enquiry. We'll know when her real enquiries are answered from the inbox."
target_metric: "real enquiries recorded in the agency's inbox in the 30 days after her first real property is published (our own tests excluded)"
target_from: 0
target_to: 10
read_date: null
verdict: null
persona: "A real estate agent in Mexico working alone or with a small team, whose buyers write in Spanish and English and who will never open a CMS. The first one: a state-registered agent in Cancún, family of the product owner"
grounded: false
grounded_reason: "Asked for directly by the product owner for a family member (2027-01-01); not derived from the strategy"
flag_key: null   # no flag: WAYS-OF-WORKING → Feature flags (rollback is git revert)
---

# Epic: A real estate agency runs on Miyagi Sánchez

> **Area:** 03-selling-and-shops · **Risk:** high · **Class:** Feature
> **Plan for the owner:** artifacts hub `miyagisanchez/2027-01-01-cancun-riviera-maya-real-estate-plan`

## Why
An agent in Cancún was quoted an agency website. We build something better and free: her own site in Spanish and
English, one inbox for every enquiry, and one record per property that her site, Mercado Libre, the Lamudi group and
Meta all read. A marketing agency does the digital marketing only; they need tracking and a place to send people.

Product owner's answers (2027-01-01): the agency does digital marketing only and has started no website; **no
EasyBroker, we connect to the portals ourselves**; she is state-registered; no real properties yet, so example ones;
the name is a placeholder; **sales only**; she has no portal account or tool today.

**Widened the same day:** «our own EasyBroker» means a platform offering. Any agency in Mexico opens its own, with its
own cities, under the normal plan rules (90 free days, then a plan). Hers is the first and never pays.

## Architecture lock — D1…D16 (verified against live code, 2027-01-01)

- **D1 · A property is not a Medusa product.** It is advertised here and sold at a notary: no cart, price rail, stock
  or order. As a product it would show «Comprar», enter the catalog, UCP checkout and the sitemap, and need a delivery
  method to go live. It lives in Supabase (`estate_properties`), like leads and conversations. Medusa still owns the
  shop itself (seller, login, address, Mercado Libre connection).
- **D2 · What makes a shop an agency** is a row in `estate_sites` (`shop_id` unique), never a slug in code: the name
  is a placeholder and will change. Each agency keeps its own cities; nothing in code is about the Riviera Maya except
  one optional hand-drawn map.
- **D3 · Her site is its own route tree** (`app/(estate)/internal-estate/[slug]/[lang]/[[...path]]`) with its own root
  layout: no Clerk, cart, GTM or platform chrome. Middleware rewrites her host to it and refuses the internal path
  from outside. Saved pages (ISR), refreshed by tag on every edit.
- **D4 · Addresses per language.** Spanish at `/propiedades/<slug>`, English at `/en/properties/<slug>`, with
  `hreflang` both ways. No cookie decides the language.
- **D5 · Anyone can enquire without an account.** Name plus a phone or an email. The form never loses a lead: a
  suspicious one is stored and marked, not refused. Limits are per visitor, in memory (`lib/ratelimit.ts`).
- **D6 · One inbox, every source.** `estate_leads` with `source` (site, whatsapp, mercado_libre, portal, manual) and a
  unique `(site_id, source, external_id)` so a portal lead read twice is one lead. History in `estate_lead_events`.
- **D7 · Private tables.** RLS on, no policies, `REVOKE ALL FROM PUBLIC, anon, authenticated`. Every read and write is
  scoped by a site resolved from the caller's session or shop credential, never from a body or URL.
- **D8 · An example is an example everywhere.** `is_example` rows carry a visible label, `noindex`, no price markup for
  Google, and are excluded in the QUERY that feeds portals, feeds and the sitemap. They vanish when she publishes her
  first real property (the site shows examples only while there is no real one).
- **D9 · Publishing needs the facts the law and the portals need**, and the message names what is missing: title, type,
  peso price, zone, size, description, at least one photo, map point, and the owner's written permission confirmed.
- **D10 · Peso price first** (NOM-247). Dollars are shown next to it only when she types them; we never convert.
- **D11 · Mercado Libre classifieds reuse the shop's existing connection** through one backend internal route that
  only accepts property categories. The token never leaves the backend module.
- **D12 · Lamudi, iCasas, Trovit, Mitula… read one XML feed** built to Proppit's Mexico specification (22 Sep 2026).
  An unknown amenity makes them discard the whole ad, so the feed sends only names on their list.
- **D13 · Inmuebles24 is not built blind.** Its API (OpenNavent) needs credentials even to read its catalogs of types
  and zones. Until she has them, the per-property kit gives ready text and photos to paste. Same for Facebook
  Marketplace, whose feed takes rentals only.
- **D14 · Feed links carry a secret token** and can be replaced from the panel.
- **D15 · Photos by link.** Claude cannot send a photo through a tool, so it hands her a one-time upload link for that
  property: hashed token, 24 hours, images only, up to 30 per property.
- **D17 · An unanswered publish is «unknown», never «failed».** Mercado Libre ads are paid. The property is claimed
  before the call; only a clear refusal releases it. After a timeout nobody can publish it again until a person gives the
  ad's link or says there is none.
- **D18 · Alerts go only to addresses whose owner said yes**, and an erased portal contact stays erased (only its
  portal id is remembered).
- **D16 · Her own tags, not ours.** Google and Meta ids belong to her site row and load after the page is usable.

## Sprints
1. [Her website, example properties and the enquiry form](sprint-1.md)
2. [Her back office and Claude](sprint-2.md)
3. [Portals: Mercado Libre, the Lamudi group and Meta](sprint-3.md)
4. [Live, and measured](sprint-4.md)
5. [Open to any agency](sprint-5.md)

## Out of scope
A shared network where agencies offer each other's properties (a later bet). Rentals, a second login, contracts and signatures, mortgage calculators, EasyBroker.

## Owed by the product owner / the agent
Registration number, phone, address, email, final name and domain, logo, Mercado Libre account and property package,
Proppit account and feed activation, Inmuebles24 credentials, real properties with the owners' written permission.

## Definition of Done (epic)
- [x] Merged, deployed and checked on production in both languages
- [x] Poster, learnings and retrospective written
- [ ] Signed-in panel walkthrough (owed by the product owner)
- [ ] First real Mercado Libre ad (needs the agent's account)
