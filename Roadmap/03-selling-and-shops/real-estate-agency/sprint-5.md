---
epic: real-estate-agency
sprint: 5
title: "Open to any agency"
risk: high
phase: Shipped
stories_total: 2
stories:
  - id: S5.1
    title: "An agency opens itself"
    as_a: "an agent anywhere in Mexico"
    i_want: "to open my agency without asking anyone"
    so_that: "my site is up today"
    risk: high
    status: done
  - id: S5.2
    title: "The offer page"
    as_a: "an agent comparing tools"
    i_want: "a page that says what I get and what it costs"
    so_that: "I can decide"
    risk: low
    status: done
---
# Real estate agency — Sprint 5: Open to any agency

**Status:** ✅ shipped 2027-01-01 · Backend #284 → `086db49`, Storefront #578 → `2f9804c`, live on the VM

### Story 5.1 — An agency opens itself
**As an** agent anywhere in Mexico, **I want** to open my agency without asking anyone, **so that** my site is up today.
**Acceptance:** `/sell/inmobiliaria` asks for name, phone and cities, and ends in the agency's panel; a shop that already
sells products is refused with a reason; the normal plan rules apply; a paused agency's ads and site come down together.

### Story 5.2 — The offer page
**As an** agent comparing tools, **I want** a page that says what I get and what it costs, **so that** I can decide.
**Acceptance:** `/mx/vende/inmuebles` speaks of an agency, never of a shop, and its button opens one.
