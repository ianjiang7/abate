# Abate: brief for coding agents

## Pricing update — December 7, 2026

The price experiment has ended. Intake and upgrades offer the fixed $9 one-time plan
per repair, ignoring past browser assignments. Historical price IDs and initial choices
remain intact for reporting. Full access continues to unlock free during the pilot;
there is no payment collection. This supersedes price-test instructions below.

## Current product update — November 17, 2026

This update supersedes the Sprint 2 sending, plan-access, and estimate-display descriptions below.
All letters are now sent by the tenant; no sender-choice step or team sending is offered. The
team still reviews pasted management replies. New Free cases have the first letter and estimate
only; Buy or Upgrade unlocks the Full plan without a charge and discloses the price test. Existing
cases retain Full access through the migration. Keep server-side access checks and preserve the
initial `price_choice` when upgrading (`plan_tier` is separate). All pending approvals are withdrawn.
The landing page uses Knicks blue/orange and a photo carousel. Intake and private case pages share
that palette and Work Sans font (Nov 18); the team page keeps its existing styling.
Estimates show the midpoint, without daily growth. A numerical estimate is withheld until 7 days
after notice, or 1 day for no heat/hot water: an explicit product display policy, not a legal waiting
period. See the research, assumptions, migration, and source links in `docs/decisions.md`.


Read this before doing anything in this repo. It is the team's brief for the Sprint 2 MVP
(NYU Stern BTE Capstone, Oct 8 to Oct 29, 2026). Team: Ilias, Rayhan, Ian, Omar.

## Google Ads update — November 18, 2026

The owner authorized Google tag GTM-NG24H978 on `/`, `/start`, and `/privacy` only.
Public and private routes have separate root layouts to unload third-party scripts before private
content renders. Never put Google tags on case/team pages or send tenant answers or secret links.
Only a successful case save emits `abate_signup_completed`; Full-plan choices are not purchases.
The Google Ads conversion destination is optional configuration until supplied by the owner.
Keep enhanced conversions, user-provided data collection, automatic form tracking and remarketing
off in the Google container. Container changes must preserve these limits.

## The product in one line

Abate does the chasing for NYC tenants whose repairs management isn't fixing: timed, written
follow-ups that build up to the rent abatement they may be owed, with a dated record kept along
the way.

## Customer and need

**Initial customer segment:** rent-stabilized NYC tenants in buildings run by large management
companies who are living with a serious, unresolved repair right now (no heat or hot water,
leaks, mold, pests). Our Sprint 2 testers will be broader: any NYC renter with a repair that is
dragging on.

**Job to be done:** "When a serious repair drags on, I want to get it fixed without chasing
management, so I can live normally and get back the rent I overpaid."

**What Sprint 1 taught us** (13 tenant interviews, 1 landlord interview):

- Following up, not the first report, is the real burden. Tenants chase management again and
  again with no clear progress.
- Most tenants had never heard of a rent abatement. The one who had has lawyer parents.
- Tenants pay or suffer instead: a Queens family paid for their own sink repair after 3 weeks of
  unanswered calls and emails; a tenant spent 4 months of winter with a window that wouldn't
  close; a sewage-damaged ceiling still has holes after repeated messages.
- A landlord told us informed tenants and compensation emails would get repairs done faster.
- In their words: "We had green water in our bathroom sink for a week before the landlord even
  responded to us."

**Background:** under New York's warranty of habitability (Real Property Law §235-b), tenants can
recover part of the rent they paid while conditions were unlivable. NYC small claims habitability
judgments we found range from about $1,700 to $4,700. HPD fines go to the city, not the tenant.

## The hypothesis this MVP tests

We test it as a **concierge pilot**: our team sends the follow-ups to landlords on the tenant's
behalf (with the tenant's approval on each one) and reads every reply by hand.

> **Hypothesis:** when Abate does the chasing, with timed written follow-ups that build up to a
> dollar figure, landlords fix repairs faster than when tenants chase on their own.

1. **What makes landlords respond.** We test two drivers separately:
   - *(a) The sender:* landlords respond to a follow-up from Abate, a company, when the tenant's own
     chasing went unanswered. *Pass:* at least half of Abate's first notices **without** a dollar
     figure get a reply, a repair date or a fix within 3 days.
   - *(b) The dollar figure:* a first notice that includes the estimated rent abatement gets a
     response more often than the same notice without it. Each case is assigned a group when it
     starts (`cases.dollar_in_notice`), balanced within each sender type, so nobody picks who gets
     it; everyone still gets the figure in the day-5 formal notice. *Pass:* responses within 3 days
     are at least 25 points more common with the figure than without.
   - Overall, we still track replies within 7 days of the first follow-up and which step got the
     first reply. With a handful of cases these are directions, not proof. A landlord letter test
     (property managers rank the four versions: Abate or tenant, with or without $) adds data.
2. **Tenants will let Abate contact their landlord for them.** They choose "Abate's team sends
   them for me", approve each draft promptly, and don't back out. *Pass:* at least 8 of 10
   testers choose Abate to send, at least 70% of drafts are approved within a day of being ready,
   and at most 1 tester pauses or switches to sending themselves. We also ask how comfortable they
   felt at the day-7 check-in.

Side signals, not pass/fail: neighbor invites and how often the AI
(reading replies in the background only) agreed with our team. The team page shows all of these
live.

## What we are building: one flow, phone-first

1. **Start a case** (about 2 minutes). Nothing that identifies the tenant comes before the
   estimate: first the problems (one or more; "Something else" asks for a line describing it),
   when it started, and whether they've reached out to management yet (if so, when; if not, the
   first notice is the first report). Then their rent, and the estimate shows right there. Then
   the **price step**, a fake door: one price for the whole follow-up plan (each browser keeps the
   one it was given while that price is still being tested; the prices live in
   `src/lib/domain/pricing.ts`), with a Buy button and "Just the free first letter". Nothing is
   ever charged: Buy now records the click and then says plainly that the price was a test, paid plans aren't
   available and nothing was charged; Free choosers are then told the pilot gives them the full plan anyway. Either
   choice is final, and the form goes on. Then **who sends the follow-ups** (Abate's team, or the
   tenant). Neither choice is pre-selected; the choice measured hypothesis 2 in Sprint 2. Since
   Nov 10 it comes right after a price card that describes sending letters yourself, so later
   choices shouldn't be pooled with Sprint 2's (the team page's hypothesis 2 tiles count every
   case; use cases created before Nov 10 for Sprint 2's numbers). Then management's email (required if Abate sends), and for
   Abate: the tenant's email (copied on everything) and their authorization; for self-send, an
   optional phone or email for reminders. Last: their name, address and unit, a photo if they have
   one, and consent. Each contact is asked for once. The form doesn't ask how management was told,
   follow-ups since, or management's name; tenants can add those to a draft before approving it.
2. **See the case:** a timeline that fills itself in, the days unresolved, and the estimated
   abatement so far, labeled as an estimate, not legal advice.
3. **Each follow-up:** the app drafts it from the reviewed templates.
   - *Abate sends:* the tenant reviews (and can edit) the draft and taps **Approve and send**. It
     waits in the team's send queue; a teammate sends it from the team Gmail with the tenant CC'd
     and marks it sent. Letters are in Abate's voice ("We're writing on behalf of…").
   - *Tenant sends:* the tenant sends it from their own email (`mailto:`) and taps "I sent it".
     Letters are in the tenant's voice.
4. **Replies:** management usually replies to the team inbox; a teammate logs it on the team page
   with their reading. Tenants can paste replies they got directly; our team reads those too. The
   reading moves the case along the ladder. Tenants can correct a reading.
5. **Pause:** a tenant using Abate can pause anytime (with a reason) or switch to sending
   themselves. Both count as backing out for hypothesis 2.
6. **Invite neighbors** from the case page.
7. **Private case link** (no login) to come back, follow along, or mark the repair fixed.

Data: `cases` (incl. `issue_types`, most serious first, with `issue_type` as the most serious;
`told_before`; `send_mode`, `send_authorized_at`, `tenant_email`, `paused_at`,
`pause_reason`; the price test's `price_arm`, `price_choice` and `price_ok_to_ask`), `photos`,
`messages` (outgoing: `ready_on`, `approved_at`, `sent_at`, `sent_by`; incoming:
`classification`, `classified_by`, and the AI's shadow `ai_classification`), `events`.

**The team page** lives at `/team/<TEAM_KEY>` (a secret link, like case links): the send queue
with "Open in Gmail" and "Mark sent", replies to read, a form to log replies from the inbox,
tenants to nudge, the live hypothesis results, and the Buy rate by price (only tenants who
finished the form; the full Buy rate is in PostHog). Add `?test=1` to include test cases, or
`?test=only` for only them.

Concierge safety rules (keep them when changing this flow):

- A teammate **claims** a message (Open in Gmail / Copy) before sending; the claim re-checks that
  the case isn't paused or fixed and the message wasn't withdrawn, and warns if another teammate
  opened it in the last 30 minutes.
- An approval the team hasn't claimed is **withdrawn** (kept for measurement, never sent) when the
  tenant pauses, switches to sending themselves, or a new reply arrives; the tenant then gets a
  fresh draft. At most one approved, unsent message per case (a database index enforces it).
- Only the ladder's current step can be approved or sent, and never with "[add …]" blanks left.
- Our team's reading never overwrites the tenant's own reading of a reply.

## Escalation ladder

Keep the steps, their timing and their templates in one config file. The cadence is compressed
for the sprint so most cases get through several steps before Oct 29.

| Step | When, if there's no useful reply | What it says |
| --- | --- | --- |
| 1. Notice | Day 0 | The problem, when it started, when management was first told. Asks for a repair date. For the "$" group, also the estimated abatement so far. |
| 2. Reminder | Day 3 | No response yet. Asks again for a date. |
| 3. Formal notice | Day 5 | Restates the timeline, includes the estimated abatement so far, and may mention the warranty of habitability. |
| 4. 311 guide | Day 7 | Shows the tenant how to file a 311 complaint themselves. We never file it. |

A reply changes the path:

| The agent reads the reply as | Next step |
| --- | --- |
| Acknowledged, no date | Ask for a specific date |
| Repair scheduled | Confirm the date; check in the day after |
| Needs access to the unit | Help the tenant offer access times |
| Disputes or refuses | Formal notice, then the 311 guide |
| Says it's fixed | Ask the tenant to confirm; if yes, mark fixed |
| Unclear | Flag for a teammate |

## Reading replies (concierge)

- Our team reads every reply and picks its category on the team page (or the tenant corrects it).
  That reading drives the ladder.
- The AI agent (`src/lib/agent`, Claude API with a keyword stand-in) reads each reply **in the
  background only** and stores `ai_classification` for later comparison. It never shows the tenant
  anything or changes a draft. `ABATE_REPLY_MODE=agent` switches back to the AI-driven flow for
  after the pilot.
- About 30 made-up sample replies plus `npm run score-agent` measure the agent on its own.

## Address lookup

- NYC Planning's free GeoSearch geocoder suggests addresses as tenants type and gives the building
  ID (BBL or BIN) that neighbor invites use.
- No HPD or NYC Open Data lookups in the app (cut Oct 27 to keep the MVP simple). The team's
  `npm run heat-buildings` script still reads 311 heat complaints to pick buildings to flyer.

## Stretch, only after everything above works

- **Evidence reader:** tenants upload screenshots of their texts and emails with management, and
  Claude reads them into dated timeline items the tenant confirms. Screenshots stay in the private
  bucket.
- **Inbox reading:** read the team's CC inbox automatically (Gmail API, one plus-address per case)
  instead of teammates pasting replies.

## What the team does by hand (the concierge)

- **Send approved messages** from the team Gmail (tenant CC'd), then tap "Mark sent" on the team
  page. Aim for the same day.
- **Read replies** from the team inbox and from tenants, and pick what each said on the team page.
- **Nudge tenants** listed under "Waiting on tenants" by texting (or emailing) them their case link.
- **Day-7 check-in:** ask "How comfortable were you with Abate contacting your landlord?" and
  keep the quote.
- **Building-wide cases:** if several neighbors join, the team writes a joint letter by hand.

## Do not build

Login, accounts or passwords; payments or fee collection (the price step is a fake door: no
checkout, card fields or payment provider); ad pixels or conversion tags beyond the authorized Google Ads public-page integration; admin dashboards or
settings pages beyond the team page; SMS, WhatsApp or push notifications; anything that sends a
message to a landlord automatically (a person sends every one, after the tenant approves it);
access to tenants' own email inboxes; filing anything with 311, HPD or the courts; portfolio-wide
landlord analytics; building-wide case features beyond the invite link; native apps; translations;
AI-written legal wording. If a task seems to need one of these, stop and ask.

## Abatement estimate

Keep all of the math and the percentage table in one file (for example `lib/estimate.ts`) with
unit tests. It feeds the case page and the formal notice.

- Daily rent = monthly rent × 12 / 365.
- Days = from the date management was first told (notice) until the fix date, or today if still
  unfixed. A tenant who hadn't told management yet tells them with the first notice, so the clock
  starts the day it's sent; until then the case page shows only the per-day amount.
- Range = daily rent × days × low % to daily rent × days × high %, rounded to the nearest $10.
- Several problems: use the most serious one's percentages (the highest range). Don't add them up;
  the percentage describes how unlivable the apartment is overall.
- While unfixed, also show roughly how much the range grows per day.

Starting percentages. **These are team placeholders, not legal standards.** Confirm them with a
tenant attorney or legal aid before real testers see them.

| Issue type | % of rent |
| --- | --- |
| No heat (Oct 1 to May 31) or no hot water | 20 to 50 |
| Sewage, major leak, ceiling damage | 20 to 40 |
| Mold | 10 to 30 |
| Pests (rodents, roaches, bedbugs) | 10 to 30 |
| Broken window, door or lock | 10 to 25 |
| Plumbing (sink, toilet, drain) | 10 to 25 |
| Electrical or lights | 5 to 20 |
| Other or minor | 0 to 10 |

## Guardrails

- **Not legal advice.** New York restricts non-lawyers from giving legal advice. Say "may be
  owed" and "estimate", never "you are owed" or "you will get". Show a short disclaimer on the
  estimate and every message. Messages state facts and ask for the repair by a date; only the
  formal notice and the "$" group's first notice may mention the warranty of habitability and the
  estimate. No other legal claims and no threats.
- **The AI reads and fills in; it doesn't advise.** It classifies replies and fills facts into
  reviewed templates. It never writes legal wording, gives advice or predicts outcomes.
- **Nothing reaches a landlord without the tenant's say-so.** Fear of retaliation is real. In
  Abate mode the tenant approves every message and can pause anytime; in self mode they send it.
- **Abate never pretends to be the tenant.** Messages our team sends are in Abate's voice, on the
  tenant's behalf, with the tenant copied. Before a letter with the warranty of habitability and a
  dollar estimate (the formal notice, or the "$" first notice) goes out under Abate's name, legal
  aid or a tenant attorney should review it.
- **Privacy.** Tenants share their address, rent, photos, messages and landlord. Collect only what
  the flow needs. Tell testers that what they share is processed by an AI service, and get their
  consent when they start a case. Keep the photo bucket private. Never log personal data. Never put
  real tenant data in the repo, seeds or tests; use made-up data. Delete tester data after the
  sprint. PostHog analytics runs only on `/`, `/start` and `/privacy`: never add it to case or team
  pages, never put an answer in an event property, and give any text that repeats an answer the
  `ph-mask` class so session recordings hide it (inputs are masked already). Price events carry
  only `price_arm`, plus the tab's ad tags that every event carries. Ad tags (`utm_source` and the
  like, plain words only) are kept as event properties, but URLs
  lose their query string and search words (`utm_term`, `ph_keyword`) are dropped, since they can
  describe the problem (`src/lib/analytics/privacy.ts`).
- **Secrets** (including `ANTHROPIC_API_KEY`) live in `.env.local`, which is never committed.
  `.env.example` lists variable names only. Set a spending cap on the Anthropic key.

## Stack

- **Next.js** (App Router) with TypeScript and Tailwind CSS.
- **Supabase:** Postgres for cases, messages and events, and a private Storage bucket for photos.
  The team reviews cases in the Supabase table editor.
- **Vercel** deploys from GitHub on every push to `main`, so testers open a real link on their
  phones.
- **Claude API** (`@anthropic-ai/sdk`, `claude-opus-5-5`) for the case agent. It's billed
  separately from the team's Claude Max plan.
- **NYC GeoSearch** for the address lookup. No key needed at our volume.
- **PostHog** (`posthog-js`) for the signup funnel and session replay on the public pages.
- **Vitest** for the estimate math and the ladder logic; **Playwright** for one phone-size test of
  the whole flow; a script that scores the agent on the sample replies.
- **No email or SMS service.** Our team sends from the team Gmail ("Open in Gmail" pre-fills it);
  self-send tenants use their own email app (`mailto:`). Teammates text testers from their phones.

## How to run and test

Setup, env variables and every command are in [README.md](README.md). In short:
`npm run dev` (app at http://localhost:3000), `npm test`, `npm run typecheck`, `npm run lint`,
`npm run e2e` (full tenant flow at 375px against a production build; needs Supabase),
`npm run db:push` (apply `supabase/migrations`), `npm run score-agent`.

Code map:

- `src/lib/domain/`: pure logic with tests (dates in New York time, estimate, ladder, templates,
  mailto). No I/O. `pricing.ts` holds the price test's arms, weights and copy; retire an arm by
  setting its weight to 0, never by editing or reusing it.
- `src/lib/cases/`: the data layer (`repo.ts`), operations (`service.ts`), validation and the
  view helpers for the case page. Server-only.
- `src/lib/agent/`: the case agent (Claude reader, stand-in reader, guardrails).
- `src/lib/building/`: the NYC GeoSearch address lookup, plus the 311 helper behind
  `npm run heat-buildings`.
- `src/app/`: pages (`/`, `/start`, `/case/[token]`, `/team/[key]`), server actions next to their
  pages, and `api/address` and `api/invite` route handlers.
- `src/lib/cases/metrics.ts`: the two hypotheses' numbers (pure, tested); the team page shows them.
- `src/lib/analytics/` and `src/components/analytics.tsx`: PostHog funnel events and replay on the
  public pages; what it may see is in `privacy.ts` (pure, tested).
- `src/components/`: UI. Design tokens (Sprint 1 indigo palette, Work Sans) live in
  `src/app/globals.css`.

Next.js 16 with `cacheComponents` is not the Next.js most models remember: the case page reads data
inside `<Suspense>`, actions call `refresh()` after mutations, and nothing reads the clock during
prerender. Read the bundled docs in `node_modules/next/dist/docs/` before changing rendering.

## How to work here

- **Plan before code.** Propose a short plan, then cut anything that doesn't test the
  assumptions. One feature per request.
- **Know what done looks like** before starting: the goal, the check, and what to leave out.
- **Check your own work.** Run the app and click through the flow in a browser at phone width
  (375px) before calling a task done. Test the estimate math and the ladder.
- **Small commits.** Commit each step once it works. If something goes wrong, roll back instead of
  patching on top.
- **Keep it boring.** Few dependencies, plain server actions or route handlers, no state
  libraries.
- **Log decisions.** Add scope cuts, stack changes and assumption changes to
  `docs/decisions.md` with the date and the reason. It feeds our portfolio and the Nov 5 memo.
- **Explain in plain language.** Every teammate must be able to explain every part of the app
  without AI on Nov 5.

## Key dates

Oct 20 standup · Oct 22 first notices out, so cases get 7 days · Oct 23 advisor (refinement and
user testing) · Oct 29 five-minute live demo, with 10 user tests done · Mon Nov 16: swap the $9
arm (runbook in README.md).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
