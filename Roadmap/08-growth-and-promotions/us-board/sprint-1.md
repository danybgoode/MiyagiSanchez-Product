---
epic: us-board
sprint: 1
title: "Open the door"
risk: high
phase: Building
stories_total: 6
stories:
  - id: S1.1
    title: "Listings pages load fast"
    as_a: "a buyer on a slow phone"
    i_want: "/us/l and /mx/l to show resized photos and a real heading"
    so_that: "the board opens in seconds, not 48"
    risk: high
    status: planned
  - id: S1.2
    title: "The front page rotates by itself"
    as_a: "a returning buyer"
    i_want: "the home rows to change every day, one item per shop"
    so_that: "the marketplace never looks stale"
    risk: high
    status: planned
  - id: S1.3
    title: "Addresses and header"
    as_a: "a maker who hears about us"
    i_want: "`us.miyagisanchez.com` to land on `/us`, www to redirect, and Shop and Sell in the US header"
    so_that: "the link in a post just works"
    risk: high
    status: planned
  - id: S1.4
    title: "SEO basics site-wide"
    as_a: "a maker searching or sharing a link"
    i_want: "each page to have the right title, canonical, share image and language"
    so_that: "shared US links show the shop in English"
    risk: high
    status: planned
  - id: S1.5
    title: "Monthly email only for months the shop existed"
    as_a: "a new shop owner"
    i_want: "no «tu plan de noviembre» email the day I open"
    so_that: "our first email isn't nonsense"
    risk: high
    status: planned
  - id: S1.6
    title: "Imported US shops hide on 9 December"
    as_a: "a buyer"
    i_want: "to see only shops a maker runs"
    so_that: "the board is honest"
    risk: high
    status: planned
---
# US board: a free Booth for makers, and a front page that moves — Sprint 1: Open the door

**Status:** 🟨 building

## Stories

### Story 1.1 — Listings pages load fast
**As a** a buyer on a slow phone, **I want** /us/l and /mx/l to show resized photos and a real heading, **so that** the board opens in seconds, not 48.
**Acceptance:** `/us/l` and `/mx/l` serve photos through `/api/img` at card size; the slow-phone test finishes under 8 s; each has one H1 and a share image.
**Risk:** high

### Story 1.2 — The front page rotates by itself
**As a** a returning buyer, **I want** the home rows to change every day, one item per shop, **so that** the marketplace never looks stale.
**Acceptance:** Visiting `/us` and `/mx` on two different days shows a different order; no shop has two items in a row; no admin step needed.
**Risk:** high

### Story 1.3 — Addresses and header
**As a** a maker who hears about us, **I want** `us.miyagisanchez.com` to land on `/us`, www to redirect, and Shop and Sell in the US header, **so that** the link in a post just works.
**Acceptance:** `us.miyagisanchez.com` → 301 → `/us`; `www.` → 301 → apex; US header shows Shop and Sell.
**Risk:** high

### Story 1.4 — SEO basics site-wide
**As a** a maker searching or sharing a link, **I want** each page to have the right title, canonical, share image and language, **so that** shared US links show the shop in English.
**Acceptance:** US shop shares show the shop (en_US), MX shops show their own image; category pages have own titles and canonicals; shops have structured data; descriptions ≤ 160 chars; `llms.txt` has a US section; `/` and `/vecindario` have canonicals; 404 share image is not localhost.
**Risk:** high

### Story 1.5 — Monthly email only for months the shop existed
**As a** a new shop owner, **I want** no «tu plan de noviembre» email the day I open, **so that** our first email isn't nonsense.
**Acceptance:** `decideCheckin` skips a shop created after the reported month; a unit test covers the Pascal Rauscher case.
**Risk:** high

### Story 1.6 — Imported US shops hide on 9 December
**As a** a buyer, **I want** to see only shops a maker runs, **so that** the board is honest.
**Acceptance:** The two unclaimed imported US shops get one claim email; from 9 Dec they are hidden from `/us` and `/us/l` unless claimed. Automatic, no admin step.
**Risk:** high

## Sprint QA
- **deterministic gate:** `tsc --noEmit` + `npm run build` + Playwright `api` green before merge
- **browser smoke owed:** phone walkthrough to Daniel

## Sprint 1 — Smoke walkthrough (do these in order)
Env: production · https://miyagisanchez.com

1. Go to https://miyagisanchez.com/us
   → the US front page loads; listings photos are sharp and fast
