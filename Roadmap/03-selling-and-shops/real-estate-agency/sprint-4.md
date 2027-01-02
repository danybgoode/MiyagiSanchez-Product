---
epic: real-estate-agency
sprint: 4
title: "Live, and measured"
risk: high
phase: Shipped
stories_total: 1
stories:
  - id: S4.1
    title: "Live in production"
    as_a: "the product owner"
    i_want: "the site live with example homes and measured"
    so_that: "my cousin can see it today"
    risk: high
    status: done
---
# Real estate agency — Sprint 4: Live, and measured

**Status:** ✅ shipped 2027-01-01 · Backend #284 → `086db49`, Storefront #578 → `2f9804c`, live on the VM

### Story 4.1 — Live in production
**Acceptance:** her shop exists with the placeholder name and example properties; the site is reachable at its address
in both languages; a test enquiry arrives in the inbox and is removed; page times recorded; the 90-day trial can never
pause her site.

**Measured on production, 2027-01-01:** home 0.15–0.28 s, property 0.21–0.37 s, list 0.23–0.34 s (first byte). A test enquiry sent from a phone-sized browser reached
the inbox attached to its property. The shop holds a permanent plan, so the trial never pauses it.
