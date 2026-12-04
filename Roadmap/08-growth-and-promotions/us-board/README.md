---
status: in-progress   # AUTHORITATIVE epic status (SSOT) — scaffolded | in-progress | shipped | archived. Set shipped at epic close.
phase: Building       # the executive ladder — Shaping | Locking architecture | Building | Verifying | In review | Shipped.
                     # WRITTEN at each cadence event, never inferred. Shipped = merged AND deployed.
slug: us-board
title: "US board: a free Booth for makers, and a front page that moves"
area: 08-growth-and-promotions
risk: high
type: feature
sprints_total: 4
stories_total: 17   # the sum of every sprint's stories_total — keep it in step when a story is added
intent_match: null   # copied from the seed by scaffold-epic (intent-match); the reader at the lock may update it
quote_low_usd: null    # ≈ API $ — copied from the seed's `quote:` by scaffold-epic (finops); null = not quoted, never 0
quote_high_usd: null
quote_basis: null
hypothesis: "Etsy makers are deciding where to go before 16 December. A free Booth with no fees, a written promise about their work, and a front page that changes every day gets US makers to list on Miyagi Sánchez and buyers to reach them."   # the result record — copied from the seed by scaffold-epic; null = no target (never an error)
target_metric: "US shops a real buyer reached in the last 28 days (message, buy tap or paid order)"   # which number: a North Star input key (grounded) or free text (not grounded)
target_from: 0   # from what, a number
target_to: 10       # to what, a number
read_date: 2027-03-08       # YYYY-MM-DD; null = 30 days after shipping, derived by the extract and never written back
verdict: null        # proven | disproven | unclear — stamped by `node scripts/epic-read.mjs --epic <slug> --write`
verdict_actual: null
verdict_evidence: null   # https:// link · north-star:<input>@YYYY-MM-DD · ab:<experiment> (unclear: the reason)
verdict_at: null
persona: "A US maker selling handmade, designed or found goods on Etsy, unhappy with fees and the new AI terms, looking for a second place to sell"   # for whom, doing which job — copied from the seed (grounded-bets D1)
grounded: false   # true = traced to a North Star input · false = funded anyway (reason below) · null = Bug/Chore or never asked
grounded_reason: "Proposed North Star «Puestos con comprador» is not synced yet; funded because Daniel approved all 12 decisions on 2026-12-03"   # only with grounded: false
flag_key: null   # the epic's flag, decided at refine Stage 6b and copied from the seed; null = no flag. The epic page shows its state
target_segment: null   # the bet's measurement (one-bet-wired D1), copied from the seed: TARS target segment
adopted_event: null
retained_event: null
retention_days: null
satisfied_event: null
satisfied_min_score: null   # the score (1–5) a satisfaction_rated answer needs to count as satisfied · null = 4
build_order: 26    # integer position in the ONE global build sequence — the SSOT once the epic
                     # exists (the seed's value is only a fallback). Fill it in at the betting
                     # table; plain integers, no "#2a" suffixes. See 00-ideas/README.md → Ordering.
---

# Epic: US board: a free Booth for makers, and a front page that moves

> **Area:** 08-growth-and-promotions · **Risk:** high · **Class:** Feature · **Pitch:** `campaign/us-board/index.html` (local artifact, decisions pasted 2026-12-03)
<!-- Class (above) is the Stage-2 classification: Feature, Spike, Bug, or Chore — see SKILL.md's
     Stage 2 table; sourced from scaffold-epic.mjs's --type flag (a fixed 4-value enum, not free
     text — a longer description belongs in the Why section below, not here; this comment never names
     that heading literally, so an edit anchored on it cannot land inside the comment).
     Optional: if this epic was ALSO tagged with an archetype at refining (see spike-role-archetypes.md),
     append " · **Archetype:** <Prototyper|Builder|Sweeper|Grower|Maintainer>" after Class. Omit entirely
     for the Builder default — untagged is fine.
     Scope-seed link: always points at seeds/ — lifecycle lives in the seed's `status:` frontmatter, not
     in a folder path (see 00-ideas/README.md). If this epic was scaffolded from a doc that has no seeds/
     entry, link that doc instead and migrate it to seeds/ when convenient — don't fabricate a seeds/ file
     that doesn't exist. -->

## Why
Etsy's new terms start 16 December 2026 and makers are looking for a second place to sell. Our US marketplace is hard to find, takes 48 seconds to load on a slow phone, shows seven items, and goes stale because the front page is rotated by hand. A US maker who does sign up gets Mexico's trial, Spanish emails and a mostly Spanish dashboard. This epic opens the door (fast, findable, rotating), names the free offer **Booth** and puts our promise in writing, makes everything a maker sees English, and turns the US home into **the board**: "Made by somebody."

### Decisions (Daniel, 2026-12-03)
1. Campaign: "Made by somebody" on the corkboard, with marquee and catalog pages.
2. Address: keep `/us`; `us.miyagisanchez.com` forwards to it.
3. Board rule: made, designed or found by a person. No AI-made art, no dropshipping.
4. The two imported US shops: asked this week, hidden on 9 December unless they say yes.
5. AI assistants reading US shops: each shop chooses, off by default.
6. Social: new US accounts on Instagram, Threads and Pinterest.
7. Invitations wait until the board looks better (after sprint 4).
8. The free US offer is called **Booth** (Puesto stays in Spanish).
9. A Booth has unlimited items, the current AI amounts, and no trial.
10. Landing `/us/booth`: the flyer version only. **Self-serve: no application, no manual approval, nothing done by hand.**
11. Emails and dashboard in English inside this epic, before the first invitation is accepted.
12. All four slices approved; light Golden Frijoles, no feature flags, shipped to production.
<!-- One paragraph: the outcome this epic delivers and for whom. Plain product language, no tech. -->

### Found while building (2026-12-04)
- All three US shops on the board are unclaimed, our own Miyagi Sánchez Press included. On 9 December decision 4 hides them all and the board is empty, unless Press is claimed first.
- `/us/promise` says we only use AI providers whose terms say they don't train on what we send. The code cannot prove a contract: read Google's and TypeSafe's terms together with the lawyer's review.
- An item needs a photo to be on the front page. Miyagi Sánchez Press has one item and no photo, so claiming the shop is not enough: without a photo the board has no items from 9 December.
- «No new failures» was partly false in sprint 3: the script that filtered the offline test run skipped a failure when the next one was a network error. It hid two real ones from sprint 3, both fixed in #552.

### Found while building (2026-12-03)
- **The backend fell over under a burst of requests** (my own test runs, which hit production by default). Every catalog read ran one query per shop, 66 in all, and the home page asked for 17 category counts at once. Fixed in #264 and #547. Do not send campaign traffic before both are live.
- The pitch's «$4.25 on a $40 order» includes a card-processing rate I could not confirm on the other site's own pages. The landing and posters use $2.80, from the two fees it publishes. The calendar captions still say $4.25 and must change before they are scheduled.
- Two posters offered to set up a maker's first ten items. Decision 10 rules that out; `lib/booth.ts` has the new wording, the calendar does not yet.
- The terms of use were not changed. The promise lives at `/us/promise`; putting it in the terms waits for a lawyer, as the pitch said.

## Platform-first note
Everything reuses the markets registry (`lib/markets.ts`), the plan states (`lib/plan.ts`), the home curation (`lib/home-curation.ts`), the image loader (`lib/image-loader.ts`) and the email senders (`lib/email.ts`). Booth is a plan state like Puesto, not a new data model.
<!-- Does the platform's own system of record already model this? Which primitive backs it?
     (This project's AGENTS.md data-ownership rule.) -->

## What already exists (reuse, don't rebuild)
<!-- Concrete files / routes / primitives the platform-first reframe surfaced. -->
-

## Scope — stories
| Sprint | Stories | Risk |
|---|---|---|
| 1 Open the door | S1.1 fast listings · S1.2 daily rotation · S1.3 addresses + header · S1.4 SEO · S1.5 monthly-email bug · S1.6 imported shops | high |
| 2 Put it in writing | S2.1 promise + AI choice · S2.2 Booth plan · S2.3 /us/booth flyer · S2.4 welcome emails · S2.5 board rule at publish | high |
| 3 English for makers | S3.1 dashboard · S3.2 transaction emails · S3.3 first USD charge | high |
| 4 Build the board | S4.1 the board home · S4.2 check-first features · S4.3 calendar + invitations | high |

## Deploy order
Storefront only, sprint by sprint, each merged and deployed to the VM before the next. No migrations expected; if one is needed the orchestrator applies it.
<!-- Backend-first? Frontend degrade gracefully? Preview vs prod. -->

## Definition of Done (epic)
- [ ] All sprints merged to `main` + smoke-tested (gaps stated — `node scripts/owed-ledger.mjs` counts what is still owed)
- [ ] Each `sprint-N.md` has its smoke walkthrough (real URLs)
- [ ] This README marked ✅; every sprint status ticked with commit refs
- [ ] `RETROSPECTIVE.md` written
- [ ] Product poster (`Roadmap/README.md`) updated
- [ ] Team memory + `MEMORY.md` index updated
- [ ] Durable learnings promoted to `Roadmap/LEARNINGS.md` (dedupe — sharpen, don't append)
- [ ] **Kill-switch (only if one was planned at refining — Stage 6b):** the flag slice shipped, the flag
      exists **in Golden Frijoles, in every env**, with the stated polarity, **and its switch is set there** —
      `frijoles flags get <key>` must print `on vN` or `off vN` in its PRODUCTION row (a bare `off` with no version
      means nothing is served there, so the app runs on its own built-in default). A newly synced flag goes live as written in its file; a sync never switches an existing one. *Verify-only — not a new gate; whether a high-risk epic needs one
      is decided at refining, not here.*
- [ ] Feature branch deleted; **this README's frontmatter `status: shipped`** (the SSOT — the board & Notion derive from it; run `node scripts/build-order.mjs`)
