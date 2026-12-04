---
epic: us-board
sprint: 4
title: "Build the board"
risk: high
phase: In review
stories_total: 3
stories:
  - id: S4.1
    title: "The US home is the board"
    as_a: "a buyer"
    i_want: "the maker's name on every item and shelves that fill themselves"
    so_that: "I see people, not products"
    risk: high
    status: done
  - id: S4.2
    title: "Check-first features verified"
    as_a: "Daniel"
    i_want: "every feature marked «check» tried on a US test shop"
    so_that: "posts only promise what works"
    risk: high
    status: in-progress
  - id: S4.3
    title: "Calendar and invitations"
    as_a: "Daniel"
    i_want: "the 12-week calendar scheduled and invitations started"
    so_that: "makers hear about it"
    risk: high
    status: in-progress
---
# US board: a free Booth for makers, and a front page that moves — Sprint 4: Build the board

**Status:** 🟨 in review: S4.1 live (storefront #551 `29e2d77`); S4.2 in storefront #552; S4.3 ready to load, waiting for the US accounts

> **Ad art gate: met 2026-12-04.** Daniel asked for real cork and paper, as a polish. Storefront #550 (`0b96ee0`) and root #287. The textures are drawn by the browser, not a photograph.

## What each feature does for a US shop (S4.2, read end to end in the code 2026-12-04)

Nobody has signed in to a US shop and pressed the buttons yet. «Works» below means the code path was read from form to checkout and its faults fixed.

| Feature | US shop | Why |
|---|---|---|
| Discount codes | Works, percent only | Fixed amounts are in pesos and already hidden. A refused code now says why in English |
| Know what you earned | Works | Kept in dollars, apart from pesos |
| Offer rules | Works | Percent of the price, no currency in the rule |
| Personalized orders | Works | Same boxes as Mexico |
| Messages with the buyer | Works | Money and emails follow the listing |
| Event tickets with seats | Works by card | Dates were always in Spanish: fixed |
| The Wall, Collections | Works | Both already follow the page language |
| Shop on your own website | Was broken everywhere, fixed | Browsers blocked the buy button and card (Mexico too); it read Mexico's catalog; the AI switch closed it |
| Your own AI assistant | Works | Off until the shop turns it on |
| Subscriptions | **No** | Charged on the platform account and paid to an older Stripe account type. Hidden and refused for US shops |
| Support button | **No** | Pesos only; already hidden |
| Rentals by date | **Not to promise** | Paid in cash at pickup only; order details are in Spanish |
| Priced services | **Cash only** | Same rule as rentals. An event ticket is the exception |
| Your own domain | **No** | A free Booth does not include it and the paid one is in pesos |
| Giveaways | **No** | Mexican permits; already hidden |
| Phone and Telegram alerts | **Not to promise** | They work, in Spanish. Emails are in English |

## Stories

### Story 4.1 — The US home is the board
**As a** a buyer, **I want** the maker's name on every item and shelves that fill themselves, **so that** I see people, not products.
**Acceptance:** `/us` shows the board layout; each card shows the maker; shelves fill from live listings with no admin pins.
**Risk:** high

### Story 4.2 — Check-first features verified
**As a** Daniel, **I want** every feature marked «check» tried on a US test shop, **so that** posts only promise what works.
**Acceptance:** Each «check» row in the pitch is tried and marked ready or fixed.
**Risk:** high

### Story 4.3 — Calendar and invitations
**As a** Daniel, **I want** the 12-week calendar scheduled and invitations started, **so that** makers hear about it.
**Acceptance:** Once the new US accounts exist, the calendar is loaded via feeder/Buffer from 14 Dec; invitations start after this sprint (decision 7).
**Risk:** high

## Sprint QA
- **deterministic gate:** `tsc --noEmit` + `npm run build` + Playwright `api` green before merge
- **browser smoke owed:** phone walkthrough to Daniel

## Calendar and invitations (S4.3)

- `campaign/us-board/schedule.mjs` draws every poster (`art/`) and writes `feeder.json`: 46 posts from 14 December 2026 to March 2027, Instagram and Threads. 23 are ready, 23 are on hold, each with its reason.
- On hold: features that need the signed-in try below, the weekly maker post (needs a maker, a photo and a yes) and the last corkboard (needs real US shops).
- To load it: connect the US accounts to a Buffer account, add `BUFFER_TOKEN_MIYAGIUS` to feeder, copy the file to `~/dobby/feeder/campaigns/miyagi-us-board.json`, release. Pinterest is by hand: feeder does not post there.
- Invitations: the letter is in `campaign/us-board/index.html`. It no longer offers to set anything up. Daniel sends them one by one.

## Sprint 4 — Smoke walkthrough (do these in order)
Env: production · https://miyagisanchez.com

1. Go to https://miyagisanchez.com/us on a phone
   → a corkboard with one item per maker, each with the maker's name, and one open spot
2. Tap the open spot
   → https://miyagisanchez.com/us/booth with the ROOM FOR RENT poster
3. Switch to ES
   → the same board in Spanish
4. Signed in to a US shop: make a percent-off code, add a «Make it out to» box to an item, set offer rules, add a collection, post to the Wall
   → each one shows on the shop in English
5. In that shop, open the website widget page, copy the buy button into any web page
   → the button shows the price in dollars and opens checkout
6. Publish a workshop with 2 seats and buy one
   → the date reads in English and one seat is left
7. Buy a $1 item with a real card, then refund it (also closes S3.3)
   → the money reaches the shop's own Stripe, and both emails are in English
