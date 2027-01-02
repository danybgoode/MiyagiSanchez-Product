---
epic: real-estate-agency
sprint: 1
title: "Her website, example properties and the enquiry form"
risk: high
phase: Shipped
stories_total: 3
stories:
  - id: S1.1
    title: "The records"
    as_a: "an agent"
    i_want: "each property and each enquiry kept in one private place"
    so_that: "nothing is typed twice"
    risk: high
    status: done
  - id: S1.2
    title: "The website in two languages"
    as_a: "a buyer"
    i_want: "the agency's site in my own language, fast on a phone"
    so_that: "I can judge a home before I write"
    risk: high
    status: done
  - id: S1.3
    title: "An enquiry without an account"
    as_a: "a buyer"
    i_want: "to ask about a home without making an account"
    so_that: "asking takes a minute"
    risk: high
    status: done
---
# Real estate agency — Sprint 1: Her website, example properties and the enquiry form

**Status:** ✅ shipped 2027-01-01 · Backend #284 → `086db49`, Storefront #578 → `2f9804c`, live on the VM

## Stories

### Story 1.1 — The records
**As an** agent, **I want** each property and each enquiry kept in one private place, **so that** nothing is typed twice.
**Acceptance:** D1, D6, D7 hold in the live database; anonymous and signed-in browser roles can read nothing.

### Story 1.2 — The website in two languages
**As a** buyer abroad, **I want** to see what is for sale and where along the coast, in my language, **so that** I can
decide whether to write.
**Acceptance:** home, properties with filters, property, about, buying in Mexico, articles, contact and privacy, each at
its own address per language; examples are labelled and `noindex`; pages answer in under one second.

### Story 1.3 — An enquiry without an account
**As a** buyer, **I want** to write with my name and one way to reach me, **so that** I need no account.
**Acceptance:** the enquiry is stored with its property, page, language and campaign tags; the agent is emailed; a
failed email never loses it; a robot's message is kept but marked.

## Sprint QA
- **api spec(s):** `e2e/estate-*.spec.ts` · **browser smoke:** home → property → enquiry on a phone, both languages.
