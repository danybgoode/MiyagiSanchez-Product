---
epic: real-estate-agency
sprint: 3
title: "Portals: Mercado Libre, the Lamudi group and Meta"
risk: high
phase: Shipped
stories_total: 3
stories:
  - id: S3.1
    title: "Mercado Libre"
    as_a: "an agent"
    i_want: "one button to publish, update and take down a property on Mercado Libre, with its enquiries in my list"
    so_that: "I work in one place"
    risk: high
    status: done
  - id: S3.2
    title: "The Lamudi group and Meta"
    as_a: "an agent"
    i_want: "one link each for the free portals and for Meta"
    so_that: "they read my homes every day without me"
    risk: high
    status: done
  - id: S3.3
    title: "Ready to post"
    as_a: "an agent"
    i_want: "ready texts and photos for the places that accept nobody from outside"
    so_that: "posting there is only pasting"
    risk: low
    status: done
---
# Real estate agency — Sprint 3: Portals

**Status:** ✅ shipped 2027-01-01 · Backend #284 → `086db49`, Storefront #578 → `2f9804c`, live on the VM

## Stories

### Story 3.1 — Mercado Libre
**As an** agent, **I want** one button to publish, update and take down a property on Mercado Libre, and its enquiries
in my inbox, **so that** I work in one place.
**Acceptance:** the ad carries every field their property categories require; the description never contains a phone,
email or link; an enquiry read twice is one enquiry; a missing package is explained in plain words.

### Story 3.2 — The Lamudi group and Meta
**Acceptance:** the XML passes Proppit's published Mexico rules; the Meta file follows their home listing catalog;
neither can contain an example.

### Story 3.3 — Ready to post
**Acceptance:** per property: Instagram and Facebook text in both languages, the photos, and the text to paste into
portals without a connection.

## Sprint QA
- **api spec(s):** `e2e/estate-*.spec.ts`, backend unit tests · **owed:** the first real ad with her account and package.

**Not verified:** no real ad has been published (it needs the agent's account and paid package). Meta's column names come from
their documentation and no file has been loaded into a real catalog.
