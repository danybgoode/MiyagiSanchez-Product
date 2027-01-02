---
epic: real-estate-agency
sprint: 2
title: "Her back office and Claude"
risk: high
phase: Shipped
stories_total: 4
stories:
  - id: S2.1
    title: "The inbox"
    as_a: "an agent on a phone"
    i_want: "every enquiry in one list with its stage, notes and next date"
    so_that: "I answer everyone"
    risk: high
    status: done
  - id: S2.2
    title: "Properties"
    as_a: "an agent"
    i_want: "to write a property once, in both languages, with up to 30 photos"
    so_that: "my site and the portals use the same record"
    risk: high
    status: done
  - id: S2.3
    title: "The same work by talking to Claude"
    as_a: "an agent"
    i_want: "to tell Claude about a property or ask who wrote"
    so_that: "I never have to learn a panel"
    risk: high
    status: done
  - id: S2.4
    title: "Articles and site details"
    as_a: "an agent"
    i_want: "to change my details and articles myself"
    so_that: "I depend on nobody for a phone number"
    risk: low
    status: done
---
# Real estate agency — Sprint 2: Her back office and Claude

**Status:** ✅ shipped 2027-01-01 · Backend #284 → `086db49`, Storefront #578 → `2f9804c`, live on the VM

## Stories

### Story 2.1 — The inbox
**As an** agent on a phone, **I want** every enquiry in one list with its stage, notes and next date, **so that** I
answer everyone.
**Acceptance:** new ones first; call, WhatsApp and email in one tap; stage, note and reminder; add one by hand; a
morning email lists who is due today.

### Story 2.2 — Properties
**As an** agent, **I want** to write a property once, in both languages, with up to 30 photos, **so that** my site and
the portals use the same record.
**Acceptance:** D9's missing facts are named before publishing; reserved and sold are one tap.

### Story 2.3 — The same work by talking to Claude
**As an** agent, **I want** to tell Claude about a property or ask who wrote, **so that** I never learn a panel.
**Acceptance:** tools for properties, photos link, enquiries, articles and post kit, each scoped to her own shop.

### Story 2.4 — Articles and site details
**Acceptance:** she edits phone, registration number, presentation, tags and articles without us.

## Sprint QA
- **api spec(s):** `e2e/estate-*.spec.ts` · **browser smoke owed:** signed-in panel walkthrough.
- **Not verified:** nobody has looked at the signed-in panel yet. Its operations are tested; its look is not.
