# Decisions log

Newest first. One entry per decision: what we decided, why, and its status. This feeds the
portfolio and the Nov 5 memo.

## Nov 19, 2026 · Ads lead with the three value props

- **What:** every Google and Reddit ad, and every ad image, now covers what people would pay us
  for: the follow-up emails to send management, a dated record of every email and reply, and an
  estimate of the rent abatement they may be owed. The two outcomes behind them are rent back and
  quicker replies from management. Copy and images are listed in `docs/google-ads.md`.
- **Wording limits:** "may be owed" and "estimate", never "get paid" or "pay less rent" (it
  could read as permission to withhold rent). No "faster" claims: quicker replies are the
  hypothesis we're testing, and Google treats unsupported claims as misrepresentation.
- *Why:* the earlier ads talked only about the letters, so they left out two of the three reasons
  to pay.

## Nov 17, 2026 · Retire the 25% recovery offer

The start-form price test is the paid-interest experiment. We removed the recovery offer from case pages and kept historical requests for the team.

## Nov 17, 2026 · Price-free ad and a clear pricing-test disclosure

- **The Google ad never mentions a price.** It advertises the repair help Abate delivers today:
  "NYC Rental Repair Help" / "Get written follow-ups for unresolved repairs. Start a case with
  Abate." *Why:* neither $9 nor $29 can be bought, and Google's misrepresentation policy prohibits
  advertising unavailable offers. A single price-free ad also means everyone arrives expecting the
  same offer, so $9 and $29 differ only in the price seen on the start form.
- **After Buy now, the card says the price was a test** ("This price was a test. Paid plans aren't
  available yet, and nothing was charged. During the pilot you get the full follow-up plan
  free."), replacing "The paid plan is out of stock". *Why:* the policy covers the landing page
  too, and "out of stock" implied a product that exists.
- **$9 and $29 stay live during the ad run,** replacing the earlier plan to show one price.

## Nov 17, 2026 · Google Ads and the $100 (proposed)

- **What:** spend the $100 credit on about $70 of Google Search ads and about $30 of flyers in
  buildings with heat complaints, plus free partner and community posts, all tagged with
  `utm_source`. The plan is in `docs/google-ads.md`.
- **Still no ad pixels or conversion tags.** Google bids on clicks (Maximize clicks), and we read
  results in PostHog by `utm_source`. *Why:* the privacy page promises no ad tracking code, and
  $100 doesn't bring enough sign-ups for Google's automatic bidding to learn from anyway.
- **Ads never mention prices or the paid plan;** they promote the free first letter. *Why:*
  advertising an offer that then shows "out of stock" risks Google's rules on unavailable offers,
  and a price in the ad would bias the price test.
- **Site changes:** the home page footer shows the team email (from `TEAM_GMAIL`), and the privacy
  page no longer mentions the "OK to ask me 3 questions" box removed earlier today.
- **Open:** which single price to show during the ad run (the Nov 16 swap hasn't happened), and
  the pass line, written down before launch.

## Nov 17, 2026 · Use Buy now for the price test

The price card records a Buy now click at the displayed price, then shows that the paid plan is out of stock and the pilot is free. We removed the waitlist checkbox so the price test measures the purchase click directly.

## 2026-11-10: Price test on the start form (fake door, nothing charged)

- **What:** a new step on `/start`, right after the rent and the estimate: "Get the whole
  follow-up plan", with one price and two equal buttons, "Get the full plan – $29" and "Just the
  free first letter". There is no checkout and nothing is ever charged. Buy shows "Paid plans
  aren't open yet. Nothing was charged, and you get the full plan free during the pilot." and an
  optional "Tell me when paid plans open. It's OK to ask me 3 quick questions." box; the buttons go
  away, so Buy can't be undone. Tenants with no heat or hot water also see that they can file a
  free 311 complaint any time. Each browser gets one price (an "arm") by weight, $29 for two in
  three and $9 for one in three, and keeps it if they reload. The arms and the copy live in
  `src/lib/domain/pricing.ts`. On Nov 16 the $9 arm is swapped for $49, $19 or "$29, only once
  your repair is fixed". An arm is never edited or reused; it's retired by setting its weight to 0.
- **Measurement:** one data point is one person who sees the price step, and "yes" is a Buy tap.
  The official Buy rate is PostHog's funnel, `price_viewed` → `price_buy_tapped` counted by
  unique users, split by price and then by ad source (`utm_source`). There's no Free event: Free
  means reaching the next step without tapping Buy. The team page's tile reads cases, so it
  counts only tenants who went on to finish the form, and says so.
- **Data:** migration `20261110000000_price_test.sql` adds `price_arm`, `price_choice` (`buy` or
  `free`) and `price_ok_to_ask` (only after Buy) to `cases`. They're null for cases from before
  the test. Price fields never fail a case: an unknown value is saved as null.
- **Privacy:** price events carry only `price_arm`, never an answer. Ad tags (`utm_source`,
  `utm_medium`, `utm_campaign`, `utm_content`) are kept as their own PostHog properties; URLs
  still lose their query string, and click ids stay masked. `utm_term` and `ph_keyword` are
  dropped, because search words can describe the tenant's problem. No ad pixels or conversion
  tags from Google or Meta. Replays now hide the estimate (`ph-mask`), the 311 line (it reveals
  the problem) and the OK-to-ask box (`ph-no-capture`). The privacy page now says we advertise on
  Google and Meta, and lists the price data we save.
- **Cut:** a real checkout or payment provider; an exposure table and `/api/price` route (PostHog
  already counts who saw a price); a `traffic_source` column (the ad source lives in PostHog); a
  `price_shown` column (the arm id is what was shown); PostHog feature flags (they're off, and the
  e2e runs without PostHog, so our own config picks the arm).
- **step_id:** the new step shifts the step numbers, so `form_step_viewed` also sends a stable
  `step_id` (`problems`, `told`, `rent`, `price`, `sender`, `address`). Funnels should match on
  `step_id` or the title, not the number.
- **After review:**
  - For 0.45s after the page changes under the tenant's finger (a new step, or Buy scrolling the
    page), taps on the page and the Continue bar are ignored, so the second tap of a quick double
    tap can't pick Buy or Free before the price is seen, tick the OK-to-ask box, skip "Nothing was
    charged" through the Continue bar that appears after Buy, or pick who sends. (A
    disabled bottom bar was tried first; it covered both choices on iPhone SE and 12–15 screens.)
  - Either choice is final: Back shows it as made. Free choosers then see "During the pilot you
    get the full follow-up plan free either way", which can't sway a choice already made.
  - Ad tags are kept in the browser tab (sessionStorage) from the moment a tracked page loads and
    added to every event the app sends from that tab, because PostHog only reads them once it has
    loaded and the landing page's Start links drop the query string. A link with any campaign
    parameter replaces them. Only plain-word values are kept. (Registering them as PostHog
    session properties was tried first; PostHog clears those when it starts a new session.)
  - The landing page said the follow-ups were free while the price card asked $29 for them. It
    now says "Your first letter is free, and there's no card to enter."
  - The price card describes sending letters yourself, right before "who sends", so sender choices
    from Nov 10 on shouldn't be pooled with Sprint 2's hypothesis 2. The team page's hypothesis 2
    tiles aren't date-limited; for Sprint 2's numbers, use cases created before Nov 10.
- **Why:** to see whether tenants would pay for the follow-ups, and at what price, without
  building payments.

## 2026-10-28: Landing page redone in a plain style, modeled on Monzo's site

- **What:** the landing page follows the layout, spacing, type sizes and tone of Monzo's site (the
  team's pick; none of its branding or text): a big plain headline, one "How it works" block, a
  sample first notice, "Who we are", a short FAQ and a closing call to action. Removed the glow
  behind the hero, the pill badge, the icon squares, the step and trust cards, the phone mockup and
  "Ready when you are."
- **One button, one label:** "Start my case" in the header, the hero and at the bottom. It was
  "Start a case" in the header and "Start your case" below.
- **Privacy where people decide:** under each button, "We never sell your information, and we
  delete it when the pilot ends." with a link to `/privacy`. It only repeats claims the privacy page
  makes. *Not "or share":* the privacy page lists an AI service that reads replies, and analytics
  are being added, so "never shared" would overpromise.
- **The real letter:** the sample is built from `templates.ts` with made-up details (Abate's voice,
  no dollar figure), so it changes when the template does. The page no longer says every message
  "sticks to the facts", since the formal notice also mentions the warranty of habitability and
  the estimate.
- **Why:** testers weren't signing up, and our professor said the site looked "vibe-coded", the call
  to action wasn't clear, and how we keep information private wasn't visible.
- **Kept:** the headline, the tenant quote from our interviews, Abate's colors and font.
- **Not changed yet:** the privacy page's header still says "Start a case"; another session is
  editing that page.

## 2026-10-28: Shorter start form, with the estimate before anything personal

- **What:** the start form went from 19 fields to about 12 (Abate mode). New order: problems and
  when they started → whether management was told and when → rent, with the estimate shown right
  there → who sends (plus emails and authorization) → name, address, apartment, optional photo
  and consent. The first screen says it takes about 2 minutes and nothing is saved until the
  last step.
- **Cut:** the free-text description (now only for "Something else", where it's required, since
  letters can't name that problem), how management was told, follow-ups since, management's name,
  and the reminder phone for Abate tenants (we email them; self-send tenants still get an optional
  phone or email, our only way to reach them). Tenants can add any of these to a draft before
  approving it.
- **Data:** no migration. Cases that were told before store `first_reported_via = "other"`
  (letters leave it out: "first reported it to you on <date>") and `prior_followups = 0`. Neither
  feeds the hypothesis numbers.
- **Why:** our professor's feedback (Oct 28) and testers dropping off: the form asked for too much
  up front, and its very first question was the tenant's home address. Most tenants have never
  heard of a rent abatement, so the estimate is what gets them interested; showing it before we
  ask who they are lets them see what they'd get before sharing anything identifying.

## 2026-10-28: PostHog analytics on the landing, start and privacy pages

- **What:** added `posthog-js` (our only new dependency) to see where visitors drop off between
  the landing page and a finished case. Funnel: landing `$pageview` → `start_clicked` →
  `form_step_viewed` (step number and title) → `case_created` (only `send_mode` and the number of
  problems; sent by the server once the case is saved, joined to the visitor through PostHog's
  anonymous cookie). Session replay is on, with every input masked and the address suggestions,
  the sentences next to checkboxes and photo previews hidden. Code: `src/lib/analytics/` and
  `src/components/analytics.tsx`.
- **Excluded:** case and team pages (secret links that show tenant data). PostHog never loads on
  them; if a visitor moves from the form to their case page, the recording stops first, nothing is
  sent while they're there, and replay stays off in that tab until a reload, because Next keeps
  visited pages in the document. Also off: autocapture, rage and dead clicks, heatmaps, network and
  console recording, feature flags, surveys. Every URL loses its query string and hash, and links
  to pages other than our three shrink to the site's address. No event property holds an address,
  unit, rent, name, email, phone or case token.
- **Without the key** (`NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST`) nothing loads.
  `npm run e2e` blanks the key so test runs never send analytics.
- **PostHog project** ("Abate" in the abate org, US region): replay on, client IPs discarded,
  `/case/` and `/team/` on the replay blocklist as a backup, and autocapture, heatmaps, console and
  network capture off to match the code. Visits from localhost count as test traffic and are left
  out of insights, so `case_created` (sent from the server) carries the request's host. The pinned
  "Signup funnel" dashboard holds both funnels and a daily count.
- **Why:** our advisor asked whether we track analytics, and visitors aren't finishing the start
  form. A funnel shows which step loses them; recordings show why. The privacy page now says so.
  It no longer claims we don't use tracking, and it no longer says GeoSearch looks up the
  building's city record (that was removed Oct 27).

## 2026-10-27: Privacy page and accurate 311 wording before recruiting on Reddit

- **What:** added `/privacy` (what we collect, who sees it, where it's kept, deleting it when the
  pilot ends), linked from the landing page and the consent box. The landing page now says we show
  tenants how to file with 311 themselves, instead of "help filing with 311".
- **Why:** a review of the recruiting post found the post promised things the site didn't say
  (AI processing, deleting data) and the site's 311 wording could read as if we file for tenants.
  Testers are asked for their address and rent, so a plain privacy page should help signups and
  get mods to approve posts.

## 2026-10-27: Removed the HPD building lookup

- **What:** the case page no longer shows "Your building's record" (open HPD violations, heat and
  repair complaints, the registered managing agent), and the formal notice no longer cites the
  building's open violation count. The Open Data fetching and its cache code are gone.
- **Why:** to make the MVP simpler. Neither hypothesis depends on it, and it was the slowest, most
  failure-prone part of the case page.
- **Kept:** the GeoSearch address autocomplete (neighbor invites need its building ID) and the
  team's `npm run heat-buildings` flyering script. The `building_cache` table is left in Supabase,
  unused; it can be dropped after the sprint.

## 2026-10-27: Ask whether they've reached out to management yet

- **What:** from tester feedback, the "Who have you told?" step now opens with a checkbox, "Yes,
  I've already reached out to them about this". Checked: the usual questions (when, how, follow-ups
  since). Unchecked: those are skipped, and the first notice is the first report ("this is the
  first time it is being reported to you").
- **Estimate:** for tenants who hadn't told management, the clock starts the day the first notice
  is sent. Until then the case page shows the per-day amount instead of a running total. *Why:*
  the brief counts days from when management was told; counting from when the problem started
  would overstate what may be owed.
- **Measurement:** these cases (`told_before = false`) have no earlier chasing to compare against
  and their first notice can't carry an accrued dollar figure, so they're left out of the
  with/without-$ comparison (`dollar_in_notice` is null) and of the "earlier wait" baseline. They
  still count toward the 7-day response rate and hypothesis 2.

## 2026-10-24: Tenants can pick several problems

- **What:** the "What needs fixing?" cards are multi-select. Cases store every problem picked
  (`issue_types`, most serious first); letters list them all with plural wording ("repairs that
  are needed: no heat or hot water and mold"); the case page leads with the most serious one and
  lists the rest.
- **Estimate:** uses the most serious problem's percentage range; problems are not added up.
  *Why:* the percentage reflects how unlivable the apartment is overall, and summing ranges (heat
  20–50% plus mold 10–30% …) would overstate what tenants may be owed in letters sent to
  landlords. Still team placeholders until legal aid reviews them.
- **Kept:** one start date and one "first told management" date per case, even with several
  problems. *Why:* a second set of dates per problem would lengthen the form for a rare case.
- **Why:** tenants often live with more than one problem at once, and forcing a single pick hid
  part of their situation from management.
- **Known gap: partial fixes.** A case is still fixed as a whole. When there are several problems,
  "fixed" questions ask whether *everything* is fixed, and the letters for a partial fix or a
  scheduled visit don't claim anything about all the problems: the tenant fills in which ones are
  still broken before they can approve. Later letters still list every problem and the estimate
  still uses the most serious one, so a tenant whose worst problem was fixed should edit those
  drafts. Tracking which problem was fixed when is a possible next step.

## 2026-10-22: Ask for each contact once

- **What:** management's email moved off "Who have you told?" and is asked for once, on the
  who-sends step: required if Abate sends, optional if the tenant sends (it fills the To line).
  Tenants using Abate get "Phone for text reminders" instead of "Phone or email", since we
  already have their email.
- **Why:** the form asked for management's email twice and the tenant's email twice, which
  was redundant.

## 2026-10-22: Photos are optional

- **What:** tenants can start a case without a photo. The photo picker is marked optional, and the
  case page leaves out the Photos card when there are none.
- **Why:** for no heat, no hot water or many plumbing problems, there's nothing useful to
  photograph, and requiring one could stop a tester partway through.
- **Kept:** if a tenant adds photos and none of them can be used, the form says so instead of
  quietly starting the case without them.

## 2026-10-22: Management's email is required when Abate sends

- **What:** choosing "Abate's team sends them for me" shows a required "Management's email" field
  on the same step, filled in from the step before. Tenants who send their own follow-ups can still
  leave it blank.
- **Why:** before, a tenant could pick Abate without giving the address, and our team had nothing
  to send to.
- **Cut:** an "I don't have it, help me find it" option, with a team-page list for looking up the
  managing agent. Too much for now; a tenant without the address can send the follow-ups themselves.

## 2026-10-20: Split hypothesis 1 into the sender and the dollar figure

- **Why:** in the original ladder the dollar figure only appeared in the day-5 formal notice, after
  two Abate emails, so a reply couldn't be pinned on Abate writing as a company or on the money.
- **Design:** each case is assigned, when it starts, to get the dollar estimate in its first notice
  or not, balanced within each sender type (whichever group is smaller, a coin flip on a tie). We
  compare responses in the 3 days after the first notice. Everyone still gets the figure at day 5.
- **Pass marks:** (a) sender: at least half of Abate notices without $ get a response within 3
  days; (b) dollar: at least 25 points more responses with $ than without.
- **Trade-off:** the "$" first notice cites the warranty of habitability under Abate's name from
  day 0, so it falls under the same legal check as the formal notice.

## 2026-10-20: Concierge safety and measurement fixes (from review)

A four-part review of the concierge changes confirmed 32 findings; all were fixed.

- **Claim before sending:** "Open in Gmail" and "Copy" re-check the case and claim the message,
  so a stale team page can't send a letter the tenant paused, and two teammates can't both send
  it. Gmail opens in the team inbox (`TEAM_GMAIL`).
- **Withdraw, don't send stale letters:** an unclaimed approval is withdrawn when the tenant
  pauses, switches, or management replies; the tenant gets a fresh draft.
- **Metrics now match the brief:** a step's ready date comes from what made it ready; drafts ready
  over a day and never approved count against approval speed; a pause still counts after resuming;
  "chose Abate" counts tenants who were offered the choice; a fix counts as a response.
- **Team page warnings:** tenant edits (with the original draft to compare), replies that arrived
  after approval, and the formal notice's legal check (`FORMAL_NOTICE_REVIEWED`).
- **Smaller fixes:** unclear replies stay on the team's list; team readings can't overwrite a
  tenant's; reply forms keep what was typed on errors; plain-language AI consent; e2e screenshots
  only show test cases.

## 2026-10-20: Concierge pilot: our team sends and reads

- **We told our professor we'd run a concierge test,** so our team, not the AI, does the
  follow-up work: we send each approved message from the team Gmail and read every reply.
- **Hypothesis 2 changed** from "the AI agent can run the follow-ups" to "tenants will let Abate
  contact their landlord for them". *Why:* with people doing the work, the open question is trust,
  the one Sprint 1 left unanswered ("Would they trust a third party with their landlord?").
- **"Who sends" is a choice, not a checkbox.** Tenants pick "Abate's team sends them for me" or
  "I'll send them myself", with neither pre-selected. *Why:* the share who pick Abate measures
  trust directly, and self-send keeps nervous tenants in the pilot.
- **Tenants approve every message; they can pause anytime** (with a reason) or switch to sending
  themselves. *Why:* retaliation fear, and pauses are the other half of the trust measure.
- **Letters our team sends are in Abate's voice,** on the tenant's behalf, with the tenant copied.
  *Why:* sending a first-person letter from our address would be misleading.
- **The AI reads replies in the background only** and we compare it with our team at the end.
  *Why:* keeps the agent work useful for after the pilot without letting it touch tenants.
- **Built a team page** at a secret link (send queue, replies to read, nudges, live results).
  *Why:* concierge sending needs accurate sent times for hypothesis 1, and a spreadsheet of
  copy-paste would be error-prone. This relaxes the earlier "no admin UI" rule.
- **Open legal question:** the formal notice (warranty of habitability, dollar estimate) now goes
  out under Abate's name. Have legal aid or a tenant attorney look before the first one is sent.

## 2026-10-18: First build

- **Look:** the Sprint 1 deck's palette (deep indigo, periwinkle, lavender) and Work Sans, phone
  first. *Why:* consistent with what the class has seen, and calm rather than aggressive.
- **The case agent always has a fallback.** Without an API key, or when Claude fails, a keyword
  stand-in reads the reply and the tenant can correct it. *Why:* a tester should never be stuck.
  Tenant corrections drive the ladder; the agent's original reading is kept to measure
  assumption 2.
- **Building data counts the tenant's building (BIN), not the whole tax lot.** *Why:* large
  complexes, our target segment, share one lot across many buildings; lot totals overstated
  problems tenfold or more.
- **Messages tell management a dated record is being kept, but don't name Abate.** *Why:* the
  tenant's voice is calmer and lowers retaliation risk; the CC address is visible anyway.
- **Process:** two modules were built by separate agents in their own branches, each reviewed by a
  skeptical second agent; all 16 confirmed findings were fixed with tests before merging. A final
  four-part review of the rest of the app (security, correctness, Next.js, accessibility and copy)
  confirmed 27 more findings; all were fixed.
- **Cut: adding photos or notes after a case starts.** Photos are taken when the case starts, and
  replies are pasted in. *Why:* neither assumption needs it, and the sprint is short.
- **Abuse guards for a public link:** at most 40 new cases an hour across everyone, and 20 AI reply
  readings per case per day. Invites only reveal a geocoded street address. *Why:* the pilot link is
  public, and storage and API spend are limited.

## 2026-10-18: Abate does the chasing

- **Direction:** instead of a one-off letter, Abate runs timed, escalating follow-ups for the
  tenant. *Why:* Sprint 1's top finding was that following up is the burden, and one letter left
  it in place. A single tenant's dollar figure for a typical issue is also small (about $120 to
  $310 for a broken sink for three weeks at $1,800 rent), so one letter is easy to ignore.
- **Hypothesis:** when Abate does the chasing, with timed written follow-ups that build up to a
  dollar figure, landlords fix repairs faster than when tenants chase on their own.
- **Assumption 1, landlords respond faster to Abate than to the tenant's own chasing:** at least
  half of cases get a reply or a scheduled repair within 7 days of the first notice, faster than
  the tenant's earlier wait.
- **Assumption 2, the case agent can run the follow-ups:** at least 90% of replies classified
  correctly, and at least 70% of drafts sent without editing. *Why this one:* the estimate is
  arithmetic. Reading messy replies and drafting the right next step is the real technical risk.
- **Tech:** the case agent (Claude API, `claude-opus-5-5`, structured outputs) is the core.
  Building intelligence comes from NYC Open Data. The evidence reader and automatic inbox reading
  are stretch goals.
- **Rule changes:** the AI may classify replies and fill facts into reviewed templates (before:
  no AI letters at all). Read-only HPD and 311 data is allowed (before: no HPD integrations).
  Tenants' own inboxes stay off limits, and the tenant still presses send.
- **Cheap test of building-wide cases:** a neighbor invite link. Any joint letter is written by
  hand.
- **Escalation cadence compressed for the sprint** (days 0, 3, 5 and 7) so cases get through
  several steps before Oct 29.
- **Dropped:** the with/without dollar figure split (too few cases reach that step before Oct 29;
  we record which step got the first response instead), the court-case accuracy test, and the
  estimate as an assumption.

## 2026-10-13: Hypothesis revised: the dollar figure is what moves landlords (replaced Oct 18, above)

- **Hypothesis:** putting a dollar figure in a tenant's follow-up gets landlords to respond and
  finish repairs faster.
- **Assumption 1, landlords respond faster with a dollar figure:** tested by hand. Testers
  alternate between a letter with the dollar figure and the same letter without it.
- **Assumption 2, our app produces the figure accurately and without our help:** checked
  against about 10 real NYC court decisions, plus timing testers who enter their own case.
- *Why:* the team's hypothesis is about how landlords behave, not tenants. We are helping tenants
  send their emails by hand, so the part that has to be software in Sprint 2 is the estimate
  engine. The with/without split is what lets us credit the dollar figure rather than the letter.
- *Dropped for now:* "tenants will act on their own" (we help them) and willingness to pay (the
  fake door gives an early read).
- *Changes to the build:* each case gets a letter version, the team records reply, scheduled and
  fixed dates, and the estimate engine gets a test against real court cases.

## 2026-10-13: One hypothesis, two assumptions (replaced the same day, above)

- **Hypothesis:** a documented case with a dollar figure attached gets stalled repairs moving.
  It makes tenants escalate in writing, and it makes management respond faster than texts and
  calls do.
- **Assumption 1, tenants will act:** they document the repair and send the letter. This
  replaces the single assumption from Oct 12.
- **Assumption 2, management will respond:** the letter gets a reply or a scheduled repair within
  7 days.
- *Why:* the class asks for one hypothesis backed by two testable assumptions, and the Oct 29
  rubric asks us to prioritize efficacy. Assumption 2 is the efficacy test. The 25% fake door
  stays in the flow as a side signal, not a pass/fail test.
- *Changes to the build:* the intake asks how many times the tenant has followed up, and the team
  records when management replies.

## 2026-10-12: Starting scope for Sprint 2 (proposed, confirm Oct 13)

- **Test one assumption:** tenants with an unresolved repair, once they see what they may be
  owed, will document it and send a formal follow-up. *Why:* it was Sprint 1's open question, and
  every later step depends on it.
- **No login; private case links instead.** *Why:* a login tests nothing and adds friction for
  testers.
- **The tenant sends the letter from their own email; the team does follow-ups by hand.** *Why:*
  tenants fear retaliation, and we haven't tested trust in a third party yet. A manual process is
  enough to test the assumption.
- **The letter is a fixed template, not written by AI.** *Why:* it avoids made-up legal claims,
  and New York restricts non-lawyers from giving legal advice.
- **The paid recovery step is a fake door.** *Why:* it measures interest at the 25% fee without
  building payments or legal work.
- **Stack (decided; the team had no preference):** Next.js + TypeScript + Tailwind, Supabase,
  Vercel, Vitest, Playwright. *Why:* free tiers; one sign-in (GitHub) for every service; deploys
  a real link testers can open; the Supabase table editor doubles as our admin view; coding agents
  know this stack well. No email or SMS service: tenants send from their own email and we text
  by hand.

## 2026-11-17 — Tenant-only sending, plan access, and landing page refresh

- At Ian's request, the landing page adopts a spacious photo-arc layout with Knicks blue (#006bb6) and orange (#f58426). Styles are scoped to that page; signup, case, and team layouts keep the existing design. Local placeholder apartment/building photos will be replaced with permission-cleared client photos. Marissa's story uses only the outcome Ian confirmed: her East Village household received $1,000 off one month's total apartment rent for broken-window and mold conditions; no invented quote or timeline.
- All tenants send their own letters. The sender-choice step is removed. Server validation normalizes stale signup tabs to self-send, and old team-send actions reject requests. The migration withdraws **all** approved unsent letters (including claimed ones), records the previous sender mode in an event, and clears pauses associated with the retired team service. Previously sent messages remain unchanged.
- New Free cases get the estimate and first letter. Full unlocks follow-up drafts, saved dated replies with team review, timeline, and 311 guide. Buy/upgrade is still a fake door: no payment provider, card collection, or charge; after the click the app discloses the test. Server-side checks enforce access. `plan_tier` is separate from `price_choice`, preserving the initial price experiment when someone upgrades. Existing cases are backfilled to Full regardless of their prior choice. No PostHog runs on private pages; upgrades are database events only.
- Estimates show the arithmetic midpoint of the two rounded endpoints; no daily-growth amount appears in the UI or letters. Multiple problems still use the most serious range. The midpoint is labeled an estimate, not an expected award.
- Research found **no universal statutory minimum duration for a warranty-of-habitability abatement**. The NY Attorney General describes repairs within a reasonable time depending on severity and actual/constructive notice. HPD's violation correction deadlines are enforcement deadlines, not an abatement accrual schedule. Sources checked Nov 17: https://ag.ny.gov/publications/residential-tenants-rights-guide and https://www.nyc.gov/site/hpd/services-and-information/clear-violations.page ; notice discussion: https://www.nycourts.gov/reporter/3dseries/2021/2021_50788.htm .
- Product assumption: withhold a numerical estimate until 7 calendar days after notice, or 1 calendar day for no heat/hot water. These thresholds are **our display policy, not legal eligibility rules or exact 24-hour clocks**, and should be reviewed by tenant counsel along with the existing percentage assumptions. They do not remove early days from the calculation, stop letters, or delay urgent repair reporting. Formal notices and dollar-group notices obey the same display gate.
- Apply `20261117000000_self_send_plans.sql` with the app release. Local migration verification covers grandfathering, withdrawal of claimed approvals, and Free as the new default. Historical sender experiments should use the migration event / pre-release snapshots rather than treating the forced mode change as tenant behavior.

## 2026-11-18 — Extend the Knicks theme to tenant pages

At Ian's request, intake and private case pages now share the landing page's Work Sans font and blue/orange palette. Scoped tokens leave the team page unchanged. Orange highlights headers, progress, estimate cards, and landing-page calls to action. Removed the public carousel placeholder caption; asset provenance remains documented in public/images/README.md. No case logic or pricing changed.


## 2026-11-18 — Public-only Google Ads measurement

Owner explicitly authorized an exception to the no-ad-tags rule. Install the supplied GTM-NG24H978
snippet on home, intake and privacy only, with ad personalization disabled and sanitized page metadata.
Separate public/private root layouts force full document transitions, including server redirects and
back/forward navigation; simply unmounting a script would leave its listeners alive. Referrers are
suppressed so private links cannot become public tracking metadata. Unknown routes are untracked.
Successful creation returns its private destination to the form, which emits a payload-free signup
event before hard navigation. Optional NEXT_PUBLIC_GOOGLE_ADS_SIGNUP_SEND_TO enables the Ads conversion
once the owner supplies the event snippet; no invented ID, purchase event, amount or enhanced conversion.
Google container configuration remains external: no automatic form/user-data collection or custom tags
that read tenant input. Map the custom signup event OR configure the direct conversion, not both.
Source: https://support.google.com/google-ads/answer/12985952 (current Google gtm.js install snippet).


## 2026-11-18 — Simplify tenant-page accents

Following owner approval, remove the broad orange top border on blue elements. Status badges use
pale blue with blue text; selected issues use pale blue surfaces, blue outlines and blue checks.
Estimate cards and buttons stay solid blue. Tenant headers, progress indicators and supporting
colors use blues and neutral borders. Orange remains in the landing page's CTA and decorative accents.
No changes to layout, fonts, case behavior or team-page styling.


## 2026-12-03 — Editorial redesign of the landing page

The team felt the landing page looked generic ("vibe coded") and may have cost clicks; it asked for a
look in the spirit of the Delta Cafés site featured on Awwwards, with full creative freedom. New design:
paper background, espresso ink, tomato and butter accents; oversized uppercase headlines with
Instrument Serif italic accents; a tilted problems ticker; an inline-photo statement; a dark story
section with a giant $1,000; sticky stacked step cards; ink plan card; giant footer wordmark. Scroll
reveals use CSS scroll timelines only (no new JS dependency); motion stops under reduced motion. The
photo carousel is removed. Intake and case pages take the same palette through `.tenant-theme`
tokens; the team page is unchanged. Copy, disclaimers, pricing, analytics and Google tag scope are
unchanged, except the hero headline is now "Still waiting on repairs?". Compare click-through to /start
in PostHog before and after Dec 3.
