# A real estate agency runs on Miyagi Sánchez — Retrospective

_Closed: 2027-01-01_

## What shipped
- An agency's own site in Spanish and English, with a map, articles and a form that needs no account.
- Its panel: contacts with stage, notes and reminders; properties with photos from the phone; portals; site details.
- The same work by talking to Claude: 17 tools, shown only to an agency's credential.
- Mercado Libre property ads from the agency's own account, a feed for Trovit, Mitula, Nestoria and Nuroa, a Meta home
  catalog, and ready texts for the portals that accept nobody from outside.
- `/sell/inmobiliaria`: any agency in Mexico opens one. Cancun & Riviera Maya Real Estate is the first, with six examples.

Backend #284 → `086db49` · Storefront #578 → `2f9804c` · migrations `20270101220000`, `20270102000000`.

## What went well
- **The scope question was answered by the data model.** The owner widened it from one site to a platform offering in the
  middle of the build. Because an agency was already a row and not a slug in code, that added one screen and a city picker.
- **Two fresh reviewers, then one recheck.** The recheck found two more ways to pay twice inside the fix for paying twice.

## What we learned
- **A paid action that gets no answer is «unknown», and every hop must say so.** The first version turned a timeout into
  «it failed, try again», which buys a second ad. Fixing the backend was not enough: the storefront hop still read an
  unreadable success as «no ad».
- **«I cannot see it from here» is not «it ended».** After reconnecting another account, every live ad looked closed.
- **A privacy choice has to travel with the data.** «Show an approximate location» held on the site and in the feeds,
  and the Mercado Libre ad still sent the exact point.
- **An address typed by a user is a stranger's inbox until its owner says yes.**

## Gaps
- The signed-in panel has never been looked at. No real Mercado Libre ad, Proppit activation or Meta catalog load yet.

## Owed
See «Owed by the product owner / the agent» in the [README](README.md), plus a signed-in walkthrough and the call on
whether agencies pay the normal plans.
