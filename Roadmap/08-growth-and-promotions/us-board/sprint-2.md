---
epic: us-board
sprint: 2
title: "Put it in writing"
risk: high
phase: Shipped
stories_total: 5
stories:
  - id: S2.1
    title: "The promise, and the AI choice"
    as_a: "a US maker"
    i_want: "our promise about my work in the terms and on its own page, and a switch for AI assistants reading my shop"
    so_that: "I know my work is mine"
    risk: high
    status: done
  - id: S2.2
    title: "The Booth plan"
    as_a: "a US maker"
    i_want: "a free Booth: unlimited items, current AI amounts, no trial"
    so_that: "free means free"
    risk: high
    status: done
  - id: S2.3
    title: "/us/booth, the flyer"
    as_a: "a maker who tapped a poster"
    i_want: "a self-serve page that continues the poster and opens my booth"
    so_that: "I start in one go"
    risk: high
    status: done
  - id: S2.4
    title: "Welcome emails that tell the truth"
    as_a: "any new shop owner"
    i_want: "a welcome matching my plan and language"
    so_that: "the first email is right"
    risk: high
    status: done
  - id: S2.5
    title: "The board rule at publish"
    as_a: "a US maker"
    i_want: "to confirm my item is made, designed or found by me, and buyers to have a report link"
    so_that: "the board stays human without anyone checking by hand"
    risk: high
    status: done
---
# US board: a free Booth for makers, and a front page that moves — Sprint 2: Put it in writing

**Status:** ✅ shipped 2026-12-04: storefront #547 `898ca94`, #548 `ef21c63`; backend #264 `271cbd1`, #265 `f403509`

## Stories

### Story 2.1 — The promise, and the AI choice ✅ `898ca94`
**As a** a US maker, **I want** our promise about my work in the terms and on its own page, and a switch for AI assistants reading my shop, **so that** I know my work is mine.
**Acceptance:** `/us/promise` exists and the terms link to it; each US shop has an AI-reading setting, off by default, honoured by `llms.txt`/agent surfaces.
**Risk:** high

### Story 2.2 — The Booth plan ✅ `898ca94`
**As a** a US maker, **I want** a free Booth: unlimited items, current AI amounts, no trial, **so that** free means free.
**Acceptance:** New US shops get plan `booth`, never the Mexican Negocio trial; no listing cap; allowances = today's gratis amounts.
**Risk:** high

### Story 2.3 — /us/booth, the flyer ✅ `898ca94`
**As a** a maker who tapped a poster, **I want** a self-serve page that continues the poster and opens my booth, **so that** I start in one go.
**Acceptance:** `/us/booth` renders the flyer landing in English; sign-up creates a Booth directly. No application form, no approval.
**Risk:** high

### Story 2.4 — Welcome emails that tell the truth ✅ `898ca94`
**As a** any new shop owner, **I want** a welcome matching my plan and language, **so that** the first email is right.
**Acceptance:** No «3 months free» to Puesto or Booth; a Puesto is never called «tienda»; Booth welcome in English leads with the booth, not AI agents.
**Risk:** high

### Story 2.5 — The board rule at publish ✅ `ef21c63`
**As a** a US maker, **I want** to confirm my item is made, designed or found by me, and buyers to have a report link, **so that** the board stays human without anyone checking by hand.
**Acceptance:** US publish requires the confirmation; listing pages show «Report this item»; text extraction runs on Vertex AI. No human queue.
**Risk:** high

## Deviations
- S2.5 has no human check (decision 10: nothing manual). A maker confirms the rule once; until then their items show in their own booth but not on the shared board. Buyers have «Report this item» (an email to hola@).
- The promise was not added to the terms: it waits for a lawyer.

## Sprint QA
- **deterministic gate:** `tsc --noEmit` + `npm run build` + Playwright `api` green before merge
- **browser smoke owed:** phone walkthrough to Daniel

## Sprint 2 — Smoke walkthrough (do these in order)
Env: production · https://miyagisanchez.com

1. Go to https://miyagisanchez.com/us
   → the US front page loads; this sprint’s change is visible
