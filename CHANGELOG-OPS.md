# Operations changelog

Chronological log of every operational change to this project (DB, deploys, env, infra).
Code commits live in git; this file logs the things git doesn't track.

**Format per entry:**
```
## YYYY-MM-DD HH:MM UTC — <one-line description>
- Change: <what changed, plain English>
- Audience affected: <client-facing / operator / internal>
- Snapshot: <path to snapshot file taken before, or "N/A: <reason>">
- Rollback: <exact command/SQL/git ref to undo>
- Triggered by: <Sean / agent / cron / Stripe webhook>
- Why: <reason>
- Result: <verified ok / partial / failed>
```

Newest entries at the top.

---

<!-- new entries go here -->

## 2026-08-17 01:08 UTC . Ship the Undeniable Map and Channel Stack pages
- Change: Added two client pages, `/undeniablenextsteps/map` (current state, 90 day timeline, 12 month horizon, weekly rhythm, content board, gaps, ownership) and `/undeniablenextsteps/channels` (channel scoring, return vs effort matrix, scorecard, syndication cascade). Added a Map link to the `/undeniablenextsteps` hub. Two routes added to App.tsx. Also scaffolded this file and RUNBOOK.md.
- Audience affected: client-facing, single client. Rhys and Jacob at Undeniable. Password gated (`Scale`) and noIndex, so not public.
- Snapshot: N/A: additive front end only, no DB and no destructive change. Git is the snapshot. Pre-change ref `bc73c05`.
- Rollback: `git revert <deploy commit>` and push, or one click "Publish deploy" on the previous build in the Netlify dashboard.
- Triggered by: Sean, via agent
- Why: the engagement went blurry after the creative director was replaced. Sean wanted one map showing where they are, what phase, and what is needed next.
- Result: verified ok. Deploy d25053c ready. All three URLs render live and password gate works.

---



## 2026-08-25T04:55Z · Stripe amounts dropped to $1 for testing
**What:** CHECKOUT_AMOUNT_CENTS, INSTALL_PAYMENT_1_CENTS, INSTALL_PAYMENT_2_CENTS,
INSTALL_AMOUNT_CENTS set 500000 -> 100 on authority-site, then redeployed.
Verified live: Brand Day checkout and 90 Day Install first payment both return
amount_total 100 aud.
**Why:** End to end payment test of the 90 Day Install flow. Requested by Sean.
**Audience:** authorityengine.com.au, CLIENT-FACING, live Stripe key (rk_live_).
Any real buyer reaching these pages pays $1 until reverted.
**Snapshot:** db-snapshots/stripe-amounts-20260825T1452.txt
**Rollback:** netlify env:set <VAR> 500000 for all four, then
`netlify deploy --prod --build`. Note: the env change does NOT take effect
without a redeploy, confirmed during this change.
**STATUS: fully reverted 2026-09-29 (INSTALL_AMOUNT_CENTS was the last).**

## 2026-08-28 10:15 AEST · GHL contract field ids set, dead var removed

**What:** Set four GoHighLevel custom field ids on authorityengine.com.au
production: `GHL_FIELD_ANNUAL_REVENUE`, `GHL_FIELD_WHATS_BROKEN`,
`GHL_FIELD_OPERATOR_STATUS`, `GHL_FIELD_CAN_COMMIT_30_DAYS`. Values pulled
live from the sub-account via `scripts/ghl-custom-fields.mjs`, not guessed.
Removed `NOTION_TOKEN`, which nothing read (the code uses `NOTION_API_KEY`).
Redeployed production.

**Why:** Those four answers were being dropped from the GHL contact record on
every application. Slack and Notion were unaffected, both read the raw
submission, so nothing looked wrong. The health report had been saying so
since 21 August and it read as four failures rather than four checks that
could not run.

**Result:** Health went from 12 failures to 8. All four contract checks now
run and pass, no option mismatches. Env at ~3717 bytes of the 4096 Lambda
ceiling.

**Rollback:** `db-snapshots/authority-site-env-20260828T1009.json` holds every
variable as it was, including the removed NOTION_TOKEN value.
`netlify env:unset` the four GHL_FIELD_* vars and redeploy.

**Not touched:** all four price variables stay at 100 for testing.

---

## 2026-08-30 14:50 AEST · Margot plan page added at /margot

**What:** New page `src/pages/Margot.tsx` built on the Geronimo Strategy Day
archetype from the 30 Aug strategy call. Routes `/margot` and `/themargotplan`
added to `src/App.tsx`. Both added to `NO_CTA_PATHS` in
`src/components/ui/Navigation.tsx`. Password gated (`margot-unlocked`, password
`Scale`), noIndex, no back link.

**Audience:** Margot Miller only. Nothing links to it from any public page.

**Rollback:** `git reset --hard pre-margot-page-20260830T1436`, or one click
deploy rollback in Netlify to `cf96dc8a`.

**Why:** Client facing reference for the call breakdown. Companion Notion page
lives at "Margot - Call breakdown" under Extra pages.

## 2026-09-03 · Added /brand public asset page
- **What:** New route `/brand` (`src/pages/Brand.tsx`) serving downloadable logo, colour, type and header assets from `public/brand/`. Added `Disallow: /brand` to robots.txt and `noIndex` on the page.
- **Why:** Clients and partners ask for branding. This is the permanent link to hand them instead of emailing files.
- **Audience:** Public marketing site (authorityengine.com.au). Additive only, no existing page touched.
- **Rollback:** Netlify dashboard > Deploys > Publish deploy on the previous build. Or `git revert <commit>` and push.

## 2026-09-03 · Regenerated /brand assets from vector at higher resolution
- **What:** Replaced the brand pack with vector-rendered PNGs. Logo now 925x1024 and 3699x4096 transparent (tight crop, was a 1024 square with padding). Icon added at 1024 and 2048. Header card rebuilt as live Outfit type and rendered at 2400x1260 and 3600x1890; the original 1200x630 is kept unchanged as the Open Graph size.
- **How:** The header had no generator in the repo, so its geometry was recovered by pixel-measuring the original and the rebuild was verified landmark by landmark against it (all within 1-2px antialiasing noise). Rendered with headless Chrome.
- **Audience:** Public marketing site (authorityengine.com.au/brand). Additive plus asset replacement, no existing page touched. `/og-image.png` was NOT modified.
- **Rollback:** Netlify dashboard > Deploys > Publish deploy on the previous build. Or `git revert <commit>` and push.

## 2026-09-29 · /thecrew talent alerts on their own Slack channel, via blob store
- **What:** /thecrew Slack alerts now go only to #talent ("The Crew" Slack app), never the applications channel. The webhook lives in the site's Netlify Blobs store `config`, key `slack-talent`, read by `netlify/functions/the-crew.ts`.
- **Why not an env var:** tried `SLACK_WEBHOOK_TALENT` first. It pushed function env over AWS Lambda's 4KB limit and the prod deploy failed ("Your environment variables exceed the 4KB limit"). Unset immediately; the previous deploy stayed live throughout. The site is AT the limit: adding any function env var will fail every deploy. Repo is public, so the webhook cannot go in code.
- **Audience:** Internal (Sean's Slack). Applicants see nothing different.
- **Rollback:** `npx netlify blobs:delete config slack-talent` (alerts stop, Notion rows continue). Code: `git revert 9b40093 ddad9cd` and push.

## 2026-09-29 · /zoom and /calls for The Top 1% community calls
- **What:** `/zoom` 302s to the Zoom room (target is one line at the top of `public/_redirects`). `/calls` is a standalone page in `public/calls/` with next dates computed in Australia/Sydney, plus monthly `.ics` invites served as text/calendar (header in netlify.toml).
- **Checked before and after deploy:** live checkout still charges 500000 cents ($5,000), live mode, for both Brand Day and Install.
- **Open, not touched:** `INSTALL_AMOUNT_CENTS` is 100 ($1) in ALL contexts including production. It feeds `charge-install` (GHL workflow charges the saved card at install). Needs the real amount if that workflow is live.
- **Audience:** community members, noindex, no WhatsApp link on the page. No checkout, booking, Stripe or env changes.
- **Rollback:** `git revert a086233` and push, or publish the previous deploy in Netlify.

## 2026-09-29 · INSTALL_AMOUNT_CENTS restored to $5,000
- **What:** `INSTALL_AMOUNT_CENTS` 100 -> 500000, redeployed (`netlify deploy --build --prod`, live). Closes the last open item from the 2026-08-25 $1 test: the other three prices were restored 28 Aug, this one was missed.
- **Checked:** GHL shows 0 contacts tagged `install-charged` or `install-payment-failed`, so `charge-install` never charged anyone $1.
- **Snapshot:** db-snapshots/install-amount-20260929.txt
- **Rollback:** `npx netlify env:set INSTALL_AMOUNT_CENTS 100 && npx netlify deploy --build --prod`

## 2026-09-30 · Who joins the Top 1% calls
- **What:** `/zoom` now runs through `netlify/functions/zoom.ts` (Zoom room is `ZOOM_URL` there). Personal links `/calls?m=<Applications row id>` (Notion "Calls link" column) send Join to `/zoom/<id>`. During a call window (Wed 7:15 to 8:30 Sydney, calls are 7:30 to 8:30, first Wed = Open Q&A, second = Spotlight) it bumps "Calls joined", sets "Last joined" (once a day) and pings #talent. Calendar clicks on /calls tick "Added to calendar" via `calls-track`. New Notion columns: Calls joined, Last joined, Added to calendar, Calls link.
- **Gotcha:** Netlify copies an incoming query string onto a function's redirect Location, and does not pass a query built in the rewrite rule to the function. Hence the id rides in the path and is parsed from `event.rawUrl`. `X-Member: yes|no` on the /zoom response verifies wiring outside call times.
- **Audience:** members (tracking), Sean (#talent). No env, checkout or booking changes. Checkout verified at 500000 after deploy.
- **Rollback:** `git revert 6de03db 2dad331 ace914d b5c1af2` and push. Plain redirect: put `/zoom https://us06web.zoom.us/j/4255667465 302!` back in `public/_redirects`.

## 2026-09-30 · Top 1%: ask the network, answer without login
- **What:** `/ask` (static `public/ask/`) creates a row in Notion "Requests" (Talentpool, db 3eb0b2eb6dfb8125848bc8c2a529d75f) and pings #talent with the WhatsApp message written. `/answer/<id>` (static `public/answer/`, rewrite in `_redirects`) shows the question and answers and takes a new one, appended as blocks to the request page. The asker is emailed from sean@authorityengine.com.au via Gmail (`_gmail.ts`, gmail.send refresh token in blob `config/gmail-refresh`, separate from the calendar token). Email wording is the Notion page "Email: someone answered your question" in Talentpool.
- **Identity:** personal link `?m=` is remembered in the browser (`top1-m`), so a member who opened /calls from their link is known on /ask and /answer. Otherwise they type a name (and email when asking).
- **Audience:** members, no login. No env, checkout or GHL changes. Emails bend the "GHL sends emails" rule by Sean's choice (30 Sep), wording kept editable in Notion.
- **Rollback:** `git revert 4db9f7a d0d1cf9` and push. Stop emails only: `npx netlify blobs:delete config gmail-refresh`.

## 2026-10-16 · Rhys: Phase 2 build, 12 month advisory, 75 day review
- **What:** `/undeniability-part2` takes $8,800 ($8,000 + GST) by embedded Checkout and on return raises day 31 and day 61 as draft invoices that Stripe auto finalises against the saved card (`undeniability-part2.ts`). `/advisory` (password Scale) is a Stripe subscription at $4,400 a month with `cancel_at` set 12 months out on return (`advisory.ts`). `/undeniability-review` (password Scale) is Jacob's 75 day review copied from Notion with lock in buttons to both. Signatures go to Slack and ride on the Stripe metadata. `?test=1` on either payment page charges $1.
- **Audience:** CLIENT-FACING, Rhys Livingstone only. No env, GHL or Concierge changes. `/advisory` previously served the old $3,000 public Advisory page (unlinked, robots blocked). That file is kept, unrouted.
- **Rollback:** `git revert 752f951 aa985d6 0cfb36e 1f2d083 6d7ca96` and push. Scheduled charges live in Stripe: void the draft invoices / cancel the subscription there.

## 2026-10-19 · Day 30 Founder Partner upsell (17a9ff5)
- What: instalment-checkpoint's Slack message now carries "Offer the 12 month Founder Partner term" per client. Tap > confirm page > "Yes, make their link" mints a per client /partner?t= link (HMAC of INSTALL_EXIT_SECRET, stateless) and posts it to Slack. /partner = Notion Founder Partner Rollover Agreement + sign + Stripe subscription 7 x $4,400, cancel_at after the 7th. ?test=1 is $1 a day x3.
- Tested live: wrong code 403, unknown contact 404, edited token refused, page renders for a valid token, bad link message. Signing and paying NOT tested live.
- Rollback: `git revert 17a9ff5` and push, or publish the prior deploy in Netlify.

## 2026-11-03 · Daily canary split in two so it can finish
- **What:** the canary waited 90 seconds inside a scheduled function capped at 30, so it never checked the email or deleted its contact, and a leftover could collide with the next create (HTTP 400 alert). `canary` (20:00 UTC) now creates and tags, new `canary-check` (20:15 UTC) reads the email and deletes. A create collision clears the canary's own contact and retries once, after confirming the email is the canary's. Alerts now separate "could not run" from "no email came out", and carry GHL's message.
- **Audience:** internal alerts, Slack health channel only. Real applicant path untouched. No env or GHL changes.
- **Expect:** the no email alarm can now actually fire. The 3 Nov canary contact got no email in 2h20m, so check the `New application (brand day)` trigger if it does.
- **Rollback:** `git revert` this commit and push, or publish the prior deploy in Netlify.

## 2026-11-11 - /founding live (Founding 90 Day, buy direct)
- What: new page /founding + netlify/functions/founding-checkout.ts. Hosted Stripe Checkout, $10,000 AUD flat (no GST added), metadata.payment = founding-90. Live spot count via PaymentIntent search, closes at 10 sales or 2026-12-01 00:00 Brisbane. Slack alert on SLACK_WEBHOOK_MONEY from the thank you page.
- Rollback: git revert 3f2dd13 and push main (or one click rollback in Netlify).
- Why: Sean wanted the founding offer buyable straight off the page until end of November.

## 2026-11-11 - /founding cap cut from 10 to 5
- What: TOTAL_SPOTS in netlify/functions/founding-checkout.ts 10 to 5. Page now sells an intro offer for 5 founders starting in January. Checkout refuses once 5 PaymentIntents tagged founding-90 have succeeded, or after 30 Nov Brisbane.
- Rollback: git revert 303db01 and push main.
- Why: Sean, 11 Nov: intro offer for 5 founders to start in January.

## 2026-11-11 - Portal link in the payment email, prep nudges on Brisbane time
- What: verify-payment calls contentengine provision-client after an install payment and adds the "set your password" link to the existing Payment received email (Slack alert if it can't). prep-nudge works out today in Brisbane (it used UTC, so every nudge went a day early), tags prep-not-submitted 48h out, prep-final-call 24h out, new prep-morning-of on the day, and runs 06:00 Brisbane. PROVISION_SECRET was added then removed the same hour: it pushed the site past Netlify's 4KB function env limit and failed deploys f254a97 and 0092b53. Fixed by reusing CALL_CONTEXT_SECRET (5f294ee).
- Rollback: git revert 5f294ee 0092b53.
- Why: Sean, 2026-11-11: portal per client at sign up, and the pre call form chased 48h, 24h and the morning of.

## 2026-11-11 - /founding: waitlist, abandoned checkouts, morning digest, countdown, personal links, who section
- What: founding-checkout gains a waitlist action (GHL tag founding-waitlist + Slack). founding-sweep also reads expired checkouts and, where the person left an email, tags founding-abandoned + Slack (once per person). New scheduled founding-digest, 21:30 UTC (07:30 Brisbane) daily, stops the day after 30 Nov. page-visit and usePageVisits accept ?for=name so personal links name the visitor. Page: countdown to the deadline, waitlist replaces the button when closed, "Who you'll be working with" section, visits tracked only on personal links. Shared cap and close date now live in _founding.ts. Tests in tests/founding.test.ts.
- Rollback: git revert <this commit> and push main.
- Why: Sean, 2026-11-11: "everything you can do, do it".

- 2026-11-27 21:15 AEST · Home page swapped to the home draft (/ renders HomeDraft live, commit 352d38b) · Rollback: git revert 352d38b, or tag pre-home-swap-20261127T2109 · Why: Sean approved ("hit it")
- 2026-11-28 15:02 AEST - Welcome sequence fixes live (c8f40de): office hours Thursday 11am to 12:30pm in every email, research links step removed from the founding welcome, Calendly bookings with no contact id matched to GHL by email (tags founding-day-booked / brand-day-booked as normal), WhatsApp ready email says Help. Client facing emails. Rollback: git revert c8f40de and push main. Why: Sean, 'fix sequence', 28 Nov.

## 2026-12-02 09:40 Brisbane: February intake is an application with a fit call
- What: January closed (30 Nov date). On /founding, /founding-advisory, /founding-growth (and the legacy founding pages) every buy button, sticky bar and the nav say "Apply for February" and open the Calendly fit call inline in the price box. No button sends people to Stripe. `?buy=1` on the URL restores direct checkout (the link to send after a fit call). "beginning January" lines now say February. Checkout function unchanged (still sells February at $15,000 + GST).
- Rollback: `git revert 0b16f4e`, or tag `pre-feb-apply-20261202T0931`.
- Why: Sean, 2 Dec: "close jan and open application for feb with a fit call".
- 2026-12-02: REVERTED (Sean: "keep it as is"). February sells direct again, fit call link under the button as before.

## 2026-12-02 - Founding 1:1s: no calendar invites (96e04e0)
- What: founding-slot creates the 8 events with Sean as the only guest (was Sean + founder or operator, notify off). An operator added later is written to the events' private properties, not the guest list, so Google emails nobody (was a guest swap with sendUpdates=all, 8 invites, and Sean dropped as guest). Confirmation email and done page point to contentengine.live/portal Calls for Add to calendar. The portal and call-context read the private properties, so nothing downstream changes. install-slot untouched.
- Also 4650350: auth-email reset and login emails say "runs out in 24 hours".
- Tests: vitest 201/201.
- Rollback: git revert 96e04e0 && git push origin main.
- Why: Sean, 29 Nov ruling (no calendar invites to clients) and 2 Dec: "they just need to be able to get the access in their calendar".

## 2026-12-06 · portal-invite-email: optional steps wording for team members
- What: portal-invite-email takes `steps: true` and swaps the "Everything for the build lives there" line for Sean's three lines. Default email unchanged. Sent by contentengine.live portal-add-person.
- Why: Sean, 6 Dec: "just say something along the lines of 'First step - watch the welcome video' Step two - watch the training videos we've assigned for you' Any questions or troubles, let me know'".
- Rollback: git revert this commit and push, or Netlify Publish deploy on 0cf5f10.

## 2026-12-16 · /brandon page + Positioning 10 wording
- What: new gated page /brandon (BrandonPlan.tsx + brandonData.ts), built from /tom without YouTube, Short form, VSL or Prompts. Data is his 500 post Instagram pull from 15 Dec (same rolling baseline). Positioning tab is the Positioning 10, now in components/PositioningTen.tsx, shared with /positioning. /positioning: heading "10 pieces", first tab "Foundation", Example tab is Tom's positioning word for word from /tom.
- Rollback: git revert this commit and push, or one click rollback in Netlify Deploys.
- Why: Sean, 15-16 Dec: "make one for brandon willington ... use the /positioning page to blend both", "write toms just like i had it written".

## 2026-12-22 · /brandday is apply first
- What: every button on /brandday and /brand-day goes to /builder?src=brandday (was the $5,000 Stripe link). CTA 'Apply for your Strategy Day', next step 1 'Apply for your Strategy Day.', both his /strategyday wording. Approved founders get the pay link from the existing Invite tap.
- Rollback: git revert this commit and push, or one click rollback in Netlify Deploys.
- Why: Sean, 22 Dec: "the offer should be directly into just the strategy day. there is no obligation but they must be approved and first apply. we only work with specifictypes of peope".

## 2026-12-22 · Partner sold Strategy Days ($10,000, $5,000 to the partner)
- What: a partner's link is any page with ?partner=<slug> (kept in localStorage ae_partner by src/lib/attribution.ts). /builder sends it, builder-application tags the GHL contact partner-<slug> and the Slack alert names the partner (or warns if the slug is not listed). /lock-in's checkout (create-checkout-session) charges a tagged contact $10,000 inline with metadata partner, partner_name, partner_payout_cents; the page shows the amount the server set. stripe-events posts a partner payout line on every partner payment and tags partner-payout-due. Partners live in netlify/functions/_partners.ts PARTNERS, empty until the first one signs, so nothing changes for anyone yet. Tests: tests/partners.test.ts.
- Rollback: git revert this commit and push, or one click rollback in Netlify Deploys. Removing a partner from PARTNERS returns their founders to $5,000.
- Why: Sean, 22 Dec: partner sells the day at $10k, Sean keeps $5k; "Founder pays you $10k" and Sean pays the partner $5,000 within 7 days of the day.

## 2026-12-22 · 90 day price schedule module (steps not switched on)
- What: netlify/functions/_installPrice.ts now sets the 90 day amounts (was INSTALL_PAYMENT_1/2_CENTS, which still switch the checkout on). Day included: $15,000 total, so $10,000 after the Strategy Day in two $5,000 payments, the same as before. A partner's founder pays $10,000 more whatever the month. install-checkout puts the second payment in session metadata (install_2_cents, price_month) and verify-payment invoices exactly that, so a change of month cannot move a second payment. The monthly steps ($20k Feb, $25k Mar, $30k Apr) are written in but OFF: they go live with a section 4 rewrite of src/content/install-terms.ts and a version bump, before 1 Feb 2027. Tests: tests/install-price.test.ts.
- Rollback: git revert this commit and push, or one click rollback in Netlify Deploys.
- Why: Sean, 22 Dec: monthly steps $15k Jan to $30k from April, "Day included, $10k more", partner founders "the whole is 20k, their full 10k hits, they pay an additional 10k".

## 2026-12-22 · /partnerday, the partner day on its own page (password Scale)
- What: new page /partnerday (src/pages/PartnerDay.tsx), the /brandday page behind PasswordGate password Scale, $10,000, no founding count, noindex and in robots.txt. BrandDayOffer takes an offer prop; /brandday renders as before. Applying from /partnerday (src=partnerday) tags GHL partner-day (plus partner-<slug> if the link named a listed partner). Only partner-day contacts pay $10,000 at /lock-in and $10,000 more for the 90 days; a partner link used on /strategyday or /brandday no longer changes the price (Slack notes it). stripe-events payout line fires on metadata partner_day and says when no partner was named.
- Rollback: git revert this commit and push, or one click rollback in Netlify Deploys.
- Why: Sean, 22 Dec: "the partner offer day needs to be separate", "it should be password locked too with Scale".

## 2026-12-25 · Partner Hub (branch partners-page, NOT live yet)
- What: /partners/<slug>/<key>, one private link per partner (src/pages/PartnerHub.tsx, words in src/content/partner-hub.ts). Submitting a founder saves to Netlify Blobs store partner-hub, creates the GHL contact (tags partner-referral, partner-<slug>) and an Application pipeline opportunity, emails the founder an intro with the fit call link, emails the partner, posts to Slack. The intro is held when the founder is already known or came from another partner first. Sean's side is /.netlify/functions/partner-admin (DECIDE_SECRET): Approve is what tags partner-day and sets the $10,000 price. calendly-booked marks a partner's fit call booked; stripe-events marks it paid and emails the partner. No new env vars, no database change. Nobody can open a hub until a partner is in _partners.ts PARTNERS.
- Rollback: git revert the commit and push, or one click rollback in Netlify Deploys. The blob store can stay, nothing else reads it.
- Why: Sean, 25 Dec: "one link, one message, one form, and one call".

## 2026-12-25 20:00 · Strategy Day pages behind Scale, partner disclosure, payout on clear (partners-page branch, not live)
- What: /brandday, /brand-day and /strategyday now sit behind the Scale password (same gate as /partnerday), are noindex, and /brand-day is out of the sitemap, so no public page says $5,000 against the partner $10,000. Founder intro email now says the partner is paid a $5,000 referral fee. Partner payout is owed once payment clears everywhere (Slack alerts included, was 7 days after the day). The partner message no longer says "I've included them here".
- Rollback: git revert this commit on partners-page (nothing deployed).
- Why: Sean's answers 25 Dec to the Partner Hub open questions.

## 2026-12-25 21:30 · Partner Hub becomes Associates, six tabs (partners-page branch, not live)
- What: /associates/<slug>/<key> (old /partners links still open it). Tabs: Start here (headline, Sean's note with a per associate line, values, optional 60s video slot), The offer (one page summary incl. travel, proof, founder FAQ, process memo, How we protect your name, terms), Qualification (9 checks, shared with the form), Submit a founder (message without price, founder page link, form with optional content support / publishing / intro method), Scripts (introduction, handoff, follow up), Your introductions. Status emails to the associate on Approve, Not a fit, Delivered and Commission paid. /partnerday auto unlocks from an associate's link and says who introduced them.
- Rollback: git revert this commit on partners-page (nothing deployed).
- Why: Sean's Hub brief and decisions, 25 Dec.

## 2026-12-26 · Associates: intro no longer held when the founder applied from the associate's page (partners-page branch, not live)
- What: a founder who applies from /partnerday?partner=<slug> before that associate submits them now still gets Sean's intro email, and Slack says they already applied. Anyone tagged to another associate, invited or declined is still held. On a phone the open tab stays in view. The paid email says "your hub", not "Partner Hub".
- Rollback: git revert this commit on partners-page (nothing deployed).
- Why: the process tells associates to send the founder page first and fill in the form second.

## 2026-12-26 · Associates: new look on all six tabs (partners-page branch, not live)
- What: first screen is one lit edge of the A with the Strategy Day room behind it (frame from sd-access2.mp4, both founders in shot, public/associates/). The rest follows the close of authorityengine.com.au: white to grey headlines, bright lead word, white pill buttons, blue logo only. Added: Who we've helped faces, a close under Start here, a next step button at the foot of every tab except Submit. The Strategy Day reel is back in its own colour.
- Rollback: git revert this commit on partners-page (nothing deployed).
- Why: Sean picked it 26 Dec ("this is fine. let's build it out").

## 2026-12-26 · Associates: phone layout and the status play
- What: on a phone the six tabs are one menu, the top picture is tall with the headline on it and the role line is desktop only. The clip under the note stays the full Strategy Day montage (sd-reel9.mp4), Sean: "happy for you to have that same montage vid". "What we stand for" and the Taki proof are out. In their place: the home page $100M+ line with the client faces straight after the top section, and the client logos on The offer.
- Rollback: git revert this commit on main.
- Why: Sean's review, 26 Dec.

## 2026-12-26 · Associates is LIVE (main ab456f7 to 1e40751, then 52a96a4 and 6cb34e1 from the web session)
- What: partners-page went to main on Sean's "let's just get this live". Associates pages, form, status emails and partner-admin are live. PARTNERS is still empty, so only /associates/example/demo opens. /strategyday, /brandday and /brand-day now ask for Scale (his 25 Dec call). The buttons to /brand-day on the 90 day program and Advisory pages now land on that password.
- Rollback: publish Netlify deploy 6b29cc6f314cb3f4310b5cfc, then git revert --no-edit pre-associates-live-20261226..6cb34e1 and push main.
- Why: Sean, 26 Dec. Not tested live yet: the real emails, the GoHighLevel opportunity, Calendly guest prefill, the $10,000 payment.

## 2026-12-26 · Associates: hub under the note, montage with words, offer page list, new headline
- What: headline is "Bring us a qualified founder. Make $5,000." Sharper, larger room picture. Faces black and white until hovered. The note is rebuilt from Sean's 25 Dec voice notes. Every section is a row under the note. The montage sits beside what the founder gets. The offer page has a list of its sections alongside (folds away on a phone). "What happens next" is out of the terms, "How we work" already says it.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec ("make it either a true hub", "simple and clean").

## 2026-12-26 · Associates: Trusted by, and the note in a hand
- What: the $100M+ line is out, "Trusted by" sits over the faces. Sean's note is his voice note wording in a handwriting font (public/associates/note.woff2).
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: the note opens as a letter, sharper photo and montage, sections as tiles
- What: the note arrives as a stamped envelope with the associate's name and opens on scroll (src/components/ScrollLetter.tsx, plain letter when reduced motion is on). "What you're introducing them to" is above the sections, which are now tiles. "Everything you need" is out. Hero photo rebuilt from ~/Movies/Example.mov (1080p). New montage public/associates/day-reel.mp4 from the 4K files in ~/Downloads (23_O14, 28_O14, 44_O13) and Example.mov.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: plainer words on Qualification and Submit
- What: checklist lines, "Are they a fit?", "Text them this", the message itself and the buttons use concrete words.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec ("very materialised in the words").

## 2026-12-26 · Associates: the message to send a founder, rewritten
- What: shorter, reads like a text, asks if their details can be passed on (MESSAGE in src/content/partner-hub.ts).
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: opening, who we accept, and the client investment
- What: his opening and "We do not work with everyone" sit under the hero. The offer shows Client investment, Delivery, Your compensation. No split of the $10,000 is shown.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: the introduction is now a conversation
- What: Scripts holds three messages, a second version of message 3, the group introduction and the rules. Submit is only the form. The one paste message is gone.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec ("a normal conversation between two people who already have a relationship").

## 2026-12-26 · Associates: the letter, closer to how Sean said it
- What: note wording back to his 25 Dec voice note, "the real deal" is out.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec ("some parts of this that dont feel human").

## 2026-12-26 · Associates: section tiles are white raised blocks
- What: tiles read as buttons. "The founder problem" is "The problem".
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: we pay all costs
- What: Travel row on the offer now says "We pay all costs."
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: rule on what not to lead with
- What: the rule now reads: Do not lead with "Authority Engine", "Sean" or credentials.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: the letter rebuilt as a real envelope
- What: name and stamp on the front, it turns over, the sealed flap opens, the letter slides out. Creased paper, heavier hand, bigger signature (ScrollLetter.tsx, index.css).
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec ("fix the letter and the look of it").

## 2026-12-26 · Strategy Day video recut, /brandday and /partnerday sections
- What: video goes "Let's get into it" straight to "Now" (was 0:16) on /strategyday, /brandday, /brand-day, /partnerday. New file public/strategy-day/walkthrough.mp4, old address redirects. On the /brandday page: "The one I ran last week" is out, Before / On the day / After rewritten, ten questions added.
- Rollback: git revert this commit on main (restores the old video file).
- Why: Sean, 26 Dec.

## 2026-12-26 · /partnerday: client results section removed
- What: the "$10M+ created for clients" section is off /partnerday. /brandday keeps it.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: "Profit from your position"
- What: headline above his opening line.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: the letter is now the one Sean wrote
- What: NOTE in src/content/partner-hub.ts, his words and line breaks.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec ("change the letter to this").

## 2026-12-26 · Associates: what the founder leaves with
- What: his seven line list, "Defined commercial target" is out. Shows on Start here and The offer.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: what you are introducing them to
- What: his new intro and seven detailed lines (DAY in src/content/partner-hub.ts), on Start here and The offer.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: add them on the partner admin page
- What: associates are stored in the site's private storage (Netlify Blobs, partner-hub, p/<slug>), not in this public repo. Add form and a test switch on partner-admin. A test says so on the page, in every email, in Slack and in GoHighLevel.
- Rollback: git revert this commit on main. Stored associates stay but their links stop opening.
- Why: Sean, 26 Dec ("how do i create someone new", "can you say this is a test").

## 2026-12-26 · Associates: one line out of the letter
- What: removed "Because I won't stop encouraging and endorsing you."
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: a second line out of the letter
- What: removed "I'm looking forward to getting you rightfully compensated for the value you deliver."
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: "What you're introducing them to" laid out again
- What: video beside the intro, then what they leave with full width underneath, one line each. Same rows on The offer.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec ("can we make this section lay out better").

## 2026-12-26 · Associates: password
- What: every associates page asks for the password Chosen (any letter case), same screen as /partnerday. Private links unchanged.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: cinema crop and tighter list
- What: the montage is 2.39:1 on a computer, about the height of the words beside it. "They leave with" sits left, the list right, each description under its name.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Associates: Scripts before Submit
- What: tabs, blocks and the button at the end of Qualification now go Scripts, then Submit a founder.
- Rollback: git revert this commit on main.
- Why: Sean, 26 Dec.

## 2026-12-26 · Partner day: $10,000 + GST, his seven outputs, costs and dates
- What: /partnerday shows the seven outputs, + GST, all costs covered, and how soon to book. /lock-in charges a partner day contact $11,000 (was $10,000). Associates page matches. /brandday and the $5,000 price are unchanged.
- Rollback: git revert this commit on main (price goes back to $10,000 flat).
- Why: Sean, 26 Dec ("it's 10,000 + gst", "all costs include everything").

## 2026-12-27 - Associates' founders get their own path
- What: /partnerday books the fit call on the page (new function partnerday-apply), never /builder. Approve on partner-admin now emails the founder their payment page, /partnerday/pay (Strategy Day, seven outputs, $10,000 + GST, no $5,000 fallback button, charges nothing unless GoHighLevel confirms the partner day). /lock-in sends a partner-day contact there. No refund line on this path, because the fit call decides it before payment. Associates page: no "sign", invoice step, form before the group intro. /brandday, /strategyday, /builder and /lock-in are unchanged for direct founders.
- Rollback: git revert this commit and push, or one click rollback in Netlify Deploys.
- Why: Sean, 27 Dec: "we need a specific funnel that's explicitly for founders going through the associates path", "fix all the contradictions", "just simple".

## 2027-01-02 - /privatetraining, one month of private training
- What: new unlisted page behind the password Private (any letter case). Slow logo opening, pay $4,000 + GST once (new function private-training, two Stripe lines, mode payment, no subscription and no saved card), portal access, Fundamentals, first call. stripe-events now posts one Slack line for these sales.
- Rollback: git revert this commit and push, or one click rollback in Netlify Deploys.
- Why: Sean, 2 Jan 2027, for Lochie: "simple page that opens with what he needs".

## 2027-01-02 - Private training moves to /privatetraining-lochie
- What: the page is Lochie's own address, /privatetraining forwards to it. Get access opens once Stripe confirms the payment and keeps working on the plain link (asks contentengine's training-access with the shared key).
- Rollback: git revert this commit and push, or one click rollback in Netlify Deploys.
- Why: Sean, 2 Jan: "it should actually be specific to lochie", "the link should work more than once".
