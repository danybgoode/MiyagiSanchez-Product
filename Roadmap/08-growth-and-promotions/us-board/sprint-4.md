---
epic: us-board
sprint: 4
title: "Build the board"
risk: high
phase: Shaping
stories_total: 3
stories:
  - id: S4.1
    title: "The US home is the board"
    as_a: "a buyer"
    i_want: "the maker's name on every item and shelves that fill themselves"
    so_that: "I see people, not products"
    risk: high
    status: planned
  - id: S4.2
    title: "Check-first features verified"
    as_a: "Daniel"
    i_want: "every feature marked «check» tried on a US test shop"
    so_that: "posts only promise what works"
    risk: high
    status: planned
  - id: S4.3
    title: "Calendar and invitations"
    as_a: "Daniel"
    i_want: "the 12-week calendar scheduled and invitations started"
    so_that: "makers hear about it"
    risk: high
    status: planned
---
# US board: a free Booth for makers, and a front page that moves — Sprint 4: Build the board

**Status:** ⬜ not started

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

## Sprint 4 — Smoke walkthrough (do these in order)
Env: production · https://miyagisanchez.com

1. Go to https://miyagisanchez.com/us
   → the US front page loads; this sprint’s change is visible
