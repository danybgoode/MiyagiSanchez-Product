---
epic: us-board
sprint: 3
title: "English for makers"
risk: high
phase: In review
stories_total: 3
stories:
  - id: S3.1
    title: "Dashboard in English"
    as_a: "a US maker"
    i_want: "every `shop/manage` screen in English"
    so_that: "I can run my booth"
    risk: high
    status: planned
  - id: S3.2
    title: "Transaction emails in English and dollars"
    as_a: "a US maker and buyer"
    i_want: "order, offer, message and return emails in English, in dollars, in our own time zones"
    so_that: "I understand my first sale"
    risk: high
    status: planned
  - id: S3.3
    title: "The first real USD charge"
    as_a: "Daniel"
    i_want: "one real card purchase on a US listing"
    so_that: "we know money moves"
    risk: high
    status: planned
---
# US board: a free Booth for makers, and a front page that moves — Sprint 3: English for makers

**Status:** 🟨 in review: storefront #549 (S3.1, S3.2). S3.3 owed to Daniel

## Stories

### Story 3.1 — Dashboard in English
**As a** a US maker, **I want** every `shop/manage` screen in English, **so that** I can run my booth.
**Acceptance:** A US shop sees no Spanish in `shop/manage` (sweep from the 72-file count).
**Risk:** high

### Story 3.2 — Transaction emails in English and dollars
**As a** a US maker and buyer, **I want** order, offer, message and return emails in English, in dollars, in our own time zones, **so that** I understand my first sale.
**Acceptance:** Every sender used by a US order has an English version with USD and local dates.
**Risk:** high

### Story 3.3 — The first real USD charge
**As a** Daniel, **I want** one real card purchase on a US listing, **so that** we know money moves.
**Acceptance:** Owed to Daniel: a real card charge on a US booth, refunded after.
**Risk:** high

> **Correction (2026-12-03).** The pitch said 72 of 117 dashboard screens have Spanish text. That counted the source, before the English layer (`SellerCopyBoundary`, about 2,600 phrases) replaces it. The real gap is the phrases its extractor never collects: JSX `label=` and `description=` props (54 distinct), and sentences built in `lib/`. Measure an English seller's rendered pages before sizing S3.1.

## What changed from the plan
- S3.1 was not mostly translation. Our readiness rule asked US shops for Mexican shipping, so every US product would have published as catalog only. Fixed: a US shop with Stripe sells, shipping with its own carrier.
- Mexico-only tools are hidden from US shops rather than translated.

## Sprint QA
- **deterministic gate:** `tsc --noEmit` + `npm run build` + Playwright `api` green before merge
- **browser smoke owed:** yes, to Daniel: the first real USD card charge

## Sprint 3 — Smoke walkthrough (do these in order)
Env: production · https://miyagisanchez.com

1. Go to https://miyagisanchez.com/us
   → the US front page loads; this sprint’s change is visible
