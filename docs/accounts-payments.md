# Accounts, access and payments

Accounts are optional; the browser stays the first place for progress. Payments run through Paddle, the merchant of
record. Gifts go through a Stripe Payment Link. The secret keys are only in Vercel and GitHub, never in the repo.

**For The Nahwi the accounts are on** (since 18 December 2026, in The Nahwi's own schema `nahwi` of The Mantiqi's
Supabase project, below), with Sign in with Apple on the website since 19 December 2026, and the gift button since 19
December 2026 (The Mantiqi's Stripe link). **One subscription for both sites** (decisions 2026-12-19): The Nahwi
sells The Mantiqi's own subscription, through The Mantiqi's Paddle account, at The Mantiqi's prices; whoever has full
access on one site has it on the other ("One subscription for both sites", below). The paywall and the checkout are
on here (`PAYWALL`, `CHECKOUT`) since 19 December 2026, the day Paddle approved thenahwi.com in The Mantiqi's account. The rest is The
Mantiqi's system, copied whole and kept working in the tests; the dates below ("on since …") are The Mantiqi's unless
they say otherwise. `docs/setup-new-site.md` says in which order to turn them on.

## Accounts (Supabase, EU, Frankfurt)

- **One project, two sites** (decisions 2026-12-18): The Nahwi uses The Mantiqi's Supabase project, whose public URL
  and publishable key are in `apps/web/src/config/supabase-public.ts` (browser code imports it; `SUPABASE` in
  `config/site.ts` re-exports it). The Mantiqi's data is in the schema `public`, The Nahwi's in `nahwi`, made by
  `supabase/nahwi-schema.sql` from `supabase/migrations/` (tested beside The Mantiqi's on plain Postgres,
  `supabase/README.md`). Every request names `nahwi`: the browser's client with `db: { schema }`
  (`lib/supabase-client.ts`), a plain request with `SCHEMA_HEADERS` (Accept-Profile, Content-Profile;
  `scripts/lesson-comments.ts`), the webhooks with the same headers; a request without them would reach The Mantiqi's
  tables. One account works on both sites: a new account gets a profile in both schemas, and progress, hearts, codes,
  moderators and messages stay apart; full access is the exception, one subscription for both sites (below). The sign-in mails, Google's consent screen, Apple's sign-in screen and the
  site URL are The Mantiqi's. Deleting the account on either site deletes it on both, with everything kept for it on both; the account
  page's confirmation (`account.deleteConfirm`), the delete page (`deleteAccount.shared`) and the privacy page
  (`privacy.accountShared`) say so, and "We have sent a mail" says that it comes from The Mantiqi (`account.sent`).
- `/<locale>/account/` (noindex, not in the sitemap; `scripts/account-page.ts`) signs in with a mail (a link and a
  6-digit code, so it works in the installed app too) or with Google or Apple (PKCE; all come back to the account page
  with `?code=`). It offers save now, a password to set, sign out (progress stays on the device), download my data and
  delete my account. It is laid out in Atlas (`atlas/account.css`, since 1 December 2026): a soft panel (what an account
  gives as a list under an ink rule, or the initial on an ink square and the address of who is signed in) beside the
  form, or the progress as two figures; each later part under an ink rule; square buttons, the main one green, Google and
  Apple outlined.
- The session is in localStorage (`nahwi-auth`, no cookie). `components/AccountSync.astro` on every page loads
  `lib/account-sync.ts` only when that key exists, so other readers download nothing more. It merges scores, seen
  steps and the madrasa path with the account (`merge_scores`, `merge_visited`; the rules in `lib/sync-merge.js`,
  tested in `test/sync-merge.test.js`: the highest score wins, nothing is lost) on load and after every test
  (`nahwi:progress`, sent by `term-quiz.js`, the visited list and the madrasa choice). Locks still come from
  localStorage.
- `ACCOUNTS` in `config/site.ts` shows the account button at the end of the header ("Sign in", or the reader's
  initial on a white square, set before paint by `head-settings.js` from the stored session as `data-signed-in` and
  `--account-initial`) and the account part of the privacy page. On since 8 November 2026 (here since 18 December
  2026). With it off, the questions under lessons and terms are left out, and text that offers a free account has a
  variant without it, chosen by `ACCOUNTS` (`…NoAccount` in the dictionaries: level 0's lead on the study page and
  al-Mabadi's page, the hearts' help in every test, the prices page's search description; since 18 December 2026).
- Signed in, the initial opens the account menu (`components/AccountMenu.astro`, a popover like the settings): who is
  signed in (name and address from this browser's own session), "Your account", "Your progress", "Moderation" for
  moderators only (`data-moderator`, set before paint from `nahwi-moderator`) and "Sign out", which signs out here and
  reloads the page.
- Set up in Supabase (The Mantiqi's settings, serving both sites): the redirect URLs, with `https://thenahwi.com/**`
  and `thenahwi://auth` added for The Nahwi; Resend SMTP for the sign-in mails, with the 6-digit code in the template;
  the Google provider. The CSP's `connect-src` allows the Supabase URL.
- Email with a code or a password (`lib/email-signin.ts`, the same on the account page and in the subscribe window;
  since 24 November 2026): a switch "Code by email" / "Password" above the form, remembered in this browser
  (`nahwi-signin-mode`). With a password the reader signs in (`signInWithPassword`), or creates an account
  (`signUp`), which Supabase confirms with the same mail of a link and a code as a sign-in by code; an address that
  already has an account is told to sign in. There is no reset mail: "Forgot your password?" switches to the code,
  and a signed-in reader sets a new password on the account page (`updateUser`). Passwords are 8 to 72 bytes
  (`lib/password.ts`, tested in `test/password.test.ts`); Supabase keeps only a hash (`privacy.accountPassword`). In
  Supabase the Email provider needs no change; its "Confirm signup" template must hold the code (`{{ .Token }}`),
  like the "Magic link" one, and the minimum password length there may be set to 8 to match.
- Sign in with Apple (`APPLE_SIGN_IN` in `config/site.ts`; on The Nahwi since 19 December 2026, on The Mantiqi since
  24 November 2026): a "Continue with Apple" button stands under Google's on the account page and in the subscribe
  window (the same PKCE flow, coming back with `?code=`), the account page says "via Apple", and the privacy page adds
  what Apple passes on (`privacy.accountApple`: only the address, or an Apple relay address; on the web Apple gives no
  name, so the initial comes from the address, but the name The Mantiqi's iPhone app receives from Apple the first time
  is kept on the shared account). The Nahwi's website uses The Mantiqi's Apple provider in the shared project with its
  Services ID `com.themantiqi.web`, so Apple's screen names The Mantiqi, as Google's does (decisions 2026-12-19). The
  button shows in the Android app too, as on The Mantiqi: the app is Chrome (a Trusted Web Activity), where Apple's
  page opens and comes back like on the website. Setting it up, and the secret that must be renewed every six months
  (The Mantiqi's renewal serves both sites): `docs/operations.md`, "Sign in with Apple".
- An account can also write questions and remarks under the lessons (`docs/study.md`, "Inside a lesson"): table
  `comments`, read by a moderator before they appear; anyone can report a published one, and a moderator can block a
  writer (`comment_blocks`). They are in the data download (`export_my_data`), deleted with the account (the block
  too), and described on the privacy page (`privacy.comments`).
- `e2e/account.spec.ts` answers every Supabase request itself, and refuses (and fails the test on) any request to the
  REST API that does not name the schema `nahwi` (`e2e/supabase.ts`, also in `comments` and `app-ios`); a test signs in
  an account without a profile at The Nahwi. The service-role key is read only by The Nahwi's own webhooks
  (`api/paddle.js`, `api/revenuecat.js`) and would live only in Vercel (`SUPABASE_SERVICE_ROLE_KEY`, the shared
  project's); since 19 December 2026 every sale goes through The Mantiqi's webhook, so it is not needed here.

## Access (`config/pricing.ts`, rules in `lib/progress.js`)

| Reader | Can read |
| --- | --- |
| No account | the encyclopedia, the glossary, the conjugation tool and three preview lessons in every book (al-Mabādiʾ's terms count as a book) |
| Free account | also the whole free book (`FREE_BOOK`, al-Mabādiʾ) |
| Full access (subscription) | everything |

The rules are `canRead` and `accessOf` in `lib/progress.js` (tested). The browser keeps `nahwi-access`
(`{ paid, until }`, from the account's licences on both sites, `readLicences` in `lib/licences.ts`, `joinLicences` and
`licenceOf` in `lib/sync-merge.js`); `head-study.js` sets
`data-access` and, for a book the reader may not read and not a `?preview`, `data-locked="access"`, which shows
`components/AccessNote.astro` in place of the lesson (free book: create a free account; else: prices, sign in,
previews).

Two switches, off unless set to "on" (an env var at build time, or the default in `config/pricing.ts`):

- `PAYWALL` turns these locks on (off: nothing is locked by licence);
- `CHECKOUT` turns the subscribe buttons on (off: full access shows "opens soon").

On The Mantiqi both are on in production since 18 November 2026 (Vercel env); on The Nahwi both are on in production since 19
December 2026, after Paddle approved thenahwi.com as a website of The Mantiqi's Paddle account (`docs/setup-new-site.md`, step 9). `npm run check` builds with both off; `npm run check:payments` builds with both on and walks the
pricing page, the subscribe window up to Paddle's checkout, the locks, the previews, a licence and the app mode with
Paddle and Supabase faked (`scripts/check-payments.mjs`). Run it after a change to anything payments-on shows.
Decision (13 November 2026): every book except the free one goes behind the paywall, and the
paywall goes on together with the checkout, once Paddle has approved the site.

## One subscription for both sites (decisions 2026-12-19)

The owner's choice: one subscription opens The Nahwi and The Mantiqi, at The Mantiqi's price, and whoever has full
access on one site has it on the other. How:

- **One seller.** The Nahwi sells The Mantiqi's own Paddle prices with The Mantiqi's public client-side token
  (`config/pricing.json`, a copy of The Mantiqi's, marked `"writtenBy": "themantiqi"`). The checkout on thenahwi.com
  runs in The Mantiqi's Paddle account (Paddle must approve thenahwi.com as a website of that account first) and
  passes `custom_data { user_id, site: "nahwi" }` (`lib/paddle-client.ts`). Paddle's checkout and receipts are The
  Mantiqi's, which the terms and the prices page say.
- **One licence.** The Mantiqi's webhook (`https://themantiqi.com/api/paddle/`) receives every event of that account
  and writes the subscription into The Mantiqi's `public.licences` by `custom_data.user_id`, whichever site the
  checkout ran on; The Mantiqi reads it there as for its own sales, so it needed no change for access. Its iPhone
  purchases (RevenueCat), its lifetime access and its own access codes are in the same table.
- **Read here.** The Nahwi takes full access from its own `nahwi.licences` (its access codes and staff licences) and
  from `nahwi.mantiqi_licences()` (`supabase/nahwi-migrations/20261219120000_mantiqi_licences.sql`, also in
  `nahwi-schema.sql`): a function in The Nahwi's schema that returns the signed-in reader's own rows of
  `public.licences`, only `starts_at`, `ends_at`, `manage_url`, `update_url`; stable, security definer (so it does not
  depend on The Mantiqi's grants), `search_path = ''`, for `authenticated` (and the server's role) only, never anon.
  It is the only thing in `nahwi` that names `public`, and it only reads (tested by `supabase/tests/nahwi/run.sh` and
  `test/shared-project.test.ts`). `lib/licences.ts` reads both lists for the account sync and the account page; while
  the function is missing in the project, or fails, the site goes on with The Nahwi's own licences (tested in
  `e2e/account.spec.ts`). The privacy page says that The Nahwi reads full access from The Mantiqi
  (`privacy.accountShared`).
- **What stays apart:** access codes and staff licences. A code made at The Mantiqi (`public.create_access_code`) and
  redeemed on The Mantiqi gives full access on both sites (its licence is in `public.licences`); a code made here opens
  The Nahwi only, and a code of one site is unknown to the other's `redeem_code`. To give someone both, make the code
  (or the staff licence) at The Mantiqi.
- **Prices** are changed only in The Mantiqi's repository (its `pricing.json` and `paddle-prices.yml`), then copied
  here. This repository's `paddle-prices.yml` runs by hand only, and `scripts/paddle-prices.mjs` stops before sending
  anything while `pricing.json` says `writtenBy` "themantiqi" (`test/shared-subscription.test.ts`).
- **The Nahwi's own webhook** (`api/paddle.js`, writing `nahwi.licences`) and `nahwi.licences` stay in place but take
  no new sales: **do not add `https://thenahwi.com/api/paddle/` as a notification destination in The Mantiqi's Paddle
  account**, or every subscription would be written twice and a hearts refill handled twice.
- **The apps:** the Android app sells nothing (as before). The iPhone app sells through Apple in **The Mantiqi's
  RevenueCat project** (option A, chosen by the owner on 25 December 2026; decisions 2026-12-25; `store/ios/README.md`,
  "Selling in the iPhone app"): `com.thenahwi.app` is a second App Store app there, with its own products
  `com.thenahwi.full.monthly` (€12.00) and `com.thenahwi.full.yearly` (€119.99) attached to The Mantiqi's entitlement
  `full` and offering `default`. The Mantiqi's webhook writes their events into `public.licences` like its own app's
  (it keeps `com.themantiqi.full.*`, `com.thenahwi.full.*` and anything that unlocks `full`), which The Nahwi reads
  already, so one subscription opens both sites in the apps too, whichever app sold it, and no secret is needed here.
  The app sells since its key went into `IOS_APP.revenueCatKey` (`config/app.ts`, 25 December 2026). The App Store
  window carries the "both sites" line (`subscribe.bothSites`), as the web subscribe window does. Option B (a
  RevenueCat project of The Nahwi's own, with `api/revenuecat.js` here writing `nahwi.licences`) was not chosen; that
  webhook stays in the repository unused.

## Prices and Paddle

- Prices of full access (The Mantiqi's, one subscription for both sites), including VAT, a subscription by the month
  or by the year (two months free): €12 a month or €120 a year; in the UK £10 or £100, in pounds; €5 or €50 in the
  middle countries; €18 a year (yearly only on the site; €3.50 a month exists in Paddle as a fallback) in the low
  countries. Since 26 November 2026 on The Mantiqi, here since 19 December 2026 (`pricing.json`, copied from The
  Mantiqi's; The Mantiqi's `scripts/paddle-prices.mjs` writes the base price and the three country groups, each in
  its own currency). Before (The Mantiqi): €24 a month or €240 a year (25 November 2026, never bought); €9.99 a month
  or €99.99 once for lifetime access (18–25 November 2026), and before that monthly
  and yearly (€6.99/€69.99). The monthly and yearly prices keep their Paddle ids (`paddle.monthly`, `paddle.yearly`):
  changing a price's amount does not change what an existing subscription pays, so earlier subscribers keep their
  price. Lifetime access bought before 25 November 2026 stays valid: it was a one-time price (now
  `paddle.lifetimeRetired`, archived) marked `custom_data.kind "lifetime"`, which the webhook still turns into a
  licence without an end (`provider_id` = the transaction, status "lifetime"), and an approved refund of it ends that
  licence (`refundFromEvent`). iDEAL | Wero, which Paddle offers for one-time items only, is therefore no longer
  offered.
- The checkout runs in the subscribe window (`components/SubscribeDialog.astro`, in BaseLayout, rendered only with
  CHECKOUT on; `scripts/subscribe.ts`, loaded on first use; Paddle.js through `lib/paddle-client.ts`). Any element with
  `data-subscribe="yearly|monthly"` opens it (the pricing page, the access note's "See prices", the account page's
  "See full access", the support window). The reader picks the plan at their country's price (PricePreview; the low
  countries see yearly only), signs in there if needed (Google, coming back with `?subscribe=<plan>`, or
  the mailed code) and goes on to Paddle's overlay (the window closes first, since the overlay sits under the top
  layer) with `custom_data.user_id` and `custom_data.site` "nahwi". After paying, Paddle returns to
  `/account/?paid=1`, which thanks and waits for the licence (written by The Mantiqi's webhook, read through
  `nahwi.mantiqi_licences()`). The pricing page's own prices are localised by `scripts/checkout.ts`. The pricing page
  (a fifth item under full access and a question) and the subscribe window (`subscribe.bothSites`) say that one
  subscription opens The Mantiqi too.
- A reader who already has full access (here, or The Mantiqi's licence read through `nahwi.mantiqi_licences()`, or
  staff) is offered nothing to buy (since 20 December 2026): `html[data-access="paid"]` (set before paint by
  `head-study.js` from `nahwi-access`, and set again by `lib/account-sync.ts` after every sync, which then sends
  `nahwi:access`) hides the pricing page's buttons (`[data-buy]`) and the support window's subscribe link
  (`account.css`), and the pricing page shows "You have full access, until <date>." (`pricing.plans.full.haveUntil`;
  without an end, as for lifetime, a code for good or staff, "You have full access.", like the account page) with a
  link to the account page, where Paddle's links to cancel or change the payment method are (`showAccess` in
  `scripts/checkout.ts`). Signed out, free, ended or not yet known: the buttons as before. The access note never shows
  to such a reader (it stands only on a page locked by access). Tested in `npm run check:payments`.
- The look (Atlas, `atlas/account.css`): the pricing page has a soft band with the h1, then the three levels side by
  side under an ink rule, full access on the soft ground under a green rule; the questions are rows that open. The
  subscribe, support and App Store windows are square with a hairline and one shadow, a soft panel beside the steps (a
  sheet from the bottom on phones, clear of the home indicator), the plans as bordered answers, the chosen one in soft green
  with a green rule at its start. The access note is a deep green panel (`.panel-deep`) with the main action gold.
- Paddle.js loads from cdn.paddle.com, allowed in the CSP (script, style, img, frame buy.paddle.com, connect
  *.paddle.com; `payment` allowed for buy.paddle.com; the opener policy is same-origin-allow-popups for the payment
  pop-ups), with the public client-side token in `pricing.json`.
- Webhooks: **since 19 December 2026 every sale is written by The Mantiqi's webhook** (above). What follows is The
  Nahwi's own webhook, kept for a later choice and not a notification destination in Paddle. It is `api/paddle.js`;
  its destination would be `https://thenahwi.com/api/paddle/`, **with the
  slash** (without it the site answers with a redirect, which a webhook does not follow). Env:
  `PADDLE_WEBHOOK_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`. The logic (signature check, subscription → licence with three
  days' grace) is in `api/_paddle.js`, tested in `apps/web/test/paddle.test.js`. It upserts `nahwi.licences` by
  `provider_id` (migration `20261108120000_licences_paddle.sql`), with the schema headers (tested in
  `test/shared-project.test.ts`). The account page shows the access and Paddle's links
  to cancel or change the payment method.

## The iPhone app: signing in and buying through Apple

The app (`store/ios/README.md`) is the site in Capacitor's web view; `data-app="ios"` is set before paint when its
bridge is on the page (or with `?source=ios` for the session, to try it in a browser).

- **Signing in** (`lib/app-signin.ts`, used by the account page and the subscribe window): a code or a password works as
  on the website. Google refuses its sign-in in a web view, so in the app it opens in the system's sign-in window
  (`WebAuthPlugin.swift`, ASWebAuthenticationSession, sharing Safari's sign-ins). The window starts at
  `/api/sign-in/?to=…` on this site, which passes only Supabase's sign-in address for the app on (`api/_signin.js`),
  because the system asks "The Nahwi wants to use <host> to sign in" with the host of the first address it opens:
  so it names thenahwi.com, not the Supabase project. Supabase sends the reader back to
  `thenahwi://auth?code=…`, which the page exchanges (PKCE). Apple signs in natively: the app gets Apple's identity
  token for the hashed nonce, and `signInWithIdToken` checks it; the name Apple gives the first time is kept as
  `full_name`. In Supabase: `thenahwi://auth` among the redirect URLs (added on 18 December 2026), and
  `com.thenahwi.app` among the Apple provider's Client IDs, after The Mantiqi's own (added on 20 December 2026).
- **Deleting an account that signed in with Apple** (App Review 5.1.1(v); ported from The Mantiqi on 20 December
  2026): in the app, the account page first opens Apple's sheet once more for a fresh authorization code and sends it,
  with the reader's Supabase token, to `/api/apple-revoke/` (`api/_apple.js`): the function asks Supabase whose token
  it is (with the project's public key, so The Nahwi needs no Supabase secret for it), trades the code for Apple's
  refresh token for `com.thenahwi.app` (only when the code's Apple ID is the account's) and revokes it, so The Nahwi
  leaves the reader's "Sign in with Apple" list. Nothing is stored. The client secret is a JWT signed there and then
  with a Sign in with Apple key enabled for `com.thenahwi.app`, whose ID and text are `APPLE_SIGNIN_KEY_ID` and
  `APPLE_SIGNIN_KEY` in Vercel (without them the function answers 503). The account is deleted whatever the answer: a
  reader who closes the sheet can remove the app in Settings → their name → Sign in with Apple. On the website nothing
  is revoked (Apple asks it of apps).
- **Buying** (`lib/app-store.ts`, `components/AppStoreDialog.astro`; on once RevenueCat's public key is set,
  `config/app-store.ts`): every `[data-subscribe]` opens the App Store window instead of Paddle's. The reader signs in
  first (a reader who has full access already, from either site or either app, `html[data-access="paid"]`, is shown
  "You have full access" and a link to the account page instead of the plans, so as not to pay twice; tested in
  `npm run check:payments`); RevenueCat is told the account's id (`appUserID`), shows Apple's price for the reader's country for the two
  plans (two auto-renewing subscriptions in the group "Full access", `com.thenahwi.full.yearly` and
  `com.thenahwi.full.monthly`, both unlocking the entitlement `full`, in the offering `default` as the packages
  Annual and Monthly), and Apple takes the payment. The window shows what Apple
  asks (price and period, the renewal, how to cancel, the terms, Apple's EULA, the privacy policy) and "Restore
  purchases". After a purchase the account page waits for the licence, as after Paddle.
- **The licence** comes from The Mantiqi's RevenueCat webhook (option A, above), into `public.licences`, read here
  through `nahwi.mantiqi_licences()`; it works as this repository's own copy, `api/revenuecat.js` (logic in
  `api/_revenuecat.js`, tested in `test/revenuecat.test.js`, unused): checked by its Authorization header (`REVENUECAT_WEBHOOK_AUTH`), it upserts `licences` by
  `provider_id` `apple:<original transaction>`: a subscription stays open to the end of the period paid for plus
  `GRACE_DAYS`, to its end once cancelled, through Apple's grace period on a billing problem, and ends at once on a
  refund. `manage_url` is Apple's subscriptions page, so the
  account page's "Manage your subscription" leads there. A transfer (purchases restored on another account) moves the
  Apple licences to that account. Events from the sandbox (TestFlight, App Review) write licences too.
- **Seats** (multiseat purchases, allowed on both subscriptions; the owner, 25 November 2026): a school or an
  organisation can buy seats in Apple School Manager or Apple Business and assign them to people, and later in the year
  a reader can buy a group in the App Store and invite people. The app itself buys one seat (RevenueCat's
  `purchasePackage` passes no seat count). Every person holding a seat gets their own Apple transaction ("assigned",
  with its own original transaction), so once they open the app signed in, RevenueCat sends an event for their account
  and the webhook writes them their own licence; the buyer's seats are not counted on the site. To be tested in the
  sandbox once purchases work (Apple's "Testing multiseat subscriptions"), including that RevenueCat passes the
  assigned transactions on.
- Without the key the app sells nothing: the subscribe buttons are hidden there, as in the Android app. With it, the
  privacy page adds what RevenueCat receives (`privacy.appStore`). `npm run check:payments` builds with a test key
  and walks the window with a stand-in for the native bridge.

## Codes for family and friends

Made by the owner; nothing on the site lists them.

- **Access codes** give full access without paying, for a set time. Our own table in Supabase, The Nahwi's own
  (`nahwi.access_codes`: a code of The Mantiqi's cannot be redeemed here, but redeemed on The Mantiqi it opens both
  sites, since its licence is The Mantiqi's; a code made here opens The Nahwi only; migration
  `20261115120000_access_codes.sql`,
  tested in `supabase/tests/20-access-codes.sql`): a code is kept only as the
  SHA-256 of its letters and digits (case, spaces and dashes do not count; at least 8), with a number of uses, the
  days of access it gives (or for good) and an optional last day to redeem it. A signed-in reader redeems it on the
  account page ("Have a code?"; `redeem_code`), once per account, at most 10 tries a day; it writes a licence
  (`provider_id` `code:<code id>:<user>`, status `code`), so access, the account page and `nahwi-access` work as for
  a subscription. A link `https://thenahwi.com/<locale>/account/?redeem=<code>` fills it in, also across the
  sign-in (session storage `nahwi-redeem`). In the SQL Editor:

  ```sql
  -- make one (keep the code: the table holds only its hash)
  select nahwi.create_access_code('VRIENDEN-2026', days => 365, max_uses => 10, note => 'family and friends');
  -- see them
  select note, days, max_uses, uses, expires_at, active from nahwi.access_codes order by created_at;
  -- stop one (access already given stays until its end; to end it too, set ends_at in licences)
  update nahwi.access_codes set active = false where note = 'family and friends';
  ```

- **Staff access** (moderators and the teacher): a moderator's browser opens every lesson and book by itself
  (`docs/study.md`, "The rules"). So that the account page shows full access too, and access holds if the account
  stops being a moderator, the owner may also write a licence without an end in the SQL Editor (`provider_id`
  `staff:<user>`, status `staff`): in `nahwi.licences` for The Nahwi only, or in The Mantiqi's `public.licences` for
  both sites. For every moderator of The Nahwi at once, here only:

  ```sql
  insert into nahwi.licences (user_id, kind, provider_id, status, starts_at, ends_at)
  select m.user_id, 'personal', 'staff:' || m.user_id, 'staff', now(), null from nahwi.moderators m
  on conflict (provider_id) do nothing;
  ```

- **Discount codes** lower the price of a subscription. They are Paddle's own (Catalog → Discounts: percentage or
  amount, which prices, how many times, how many billing periods, with "Checkout discount code" on and the code
  filled in). The reader types one in Paddle's checkout, or a link `…?discount=<code>` on any page keeps it for the
  session (`head-settings.js`, session storage `nahwi-discount`) and `lib/paddle-client.ts` fills it in.

Both only matter once `PAYWALL` and `CHECKOUT` are on; until then everything is open anyway.

## Hearts refill

A refill of all five hearts (`docs/study.md`) is a one-time Paddle product, "Hearts refill", €0.99 (made by the owner
on 18 November 2026 in The Mantiqi's Paddle account; its price id, The Mantiqi's, is `paddle.refill` in
`config/pricing.json`; without one no refill is offered). The hearts stay per site: the checkout passes
`custom_data.site` "nahwi", and The Mantiqi's webhook then refills `nahwi.profiles` (as an upsert), not The Mantiqi's
profile (since 19 December 2026, The Mantiqi's `api/paddle.js`).
`paddle-prices.mjs` sets its quantity to one, and that of the two subscription prices, so the checkout shows no
quantity to change; its amount is set in Paddle.
The button in a test (`[data-refill]`, signed in, CHECKOUT on, not in the Android app) opens Paddle's overlay with
`custom_data { user_id, kind: "hearts", site: "nahwi" }` (`lib/paddle-client.ts` `checkoutRefill`) and comes back
with `?refilled=1`. The Mantiqi's webhook turns a `transaction.completed` of kind "hearts" and site "nahwi" into
`nahwi.profiles.hearts = { n: 5, at, r }`, written as an upsert with the schema headers, so an account without a
profile at The Nahwi gets one with the refill (an account deleted before the payment arrived is answered 200, not
tried again); this repository's own `api/_paddle.js` does the same if it is ever a destination again. The page's
account sync picks it up within seconds. The owner can give a refill in the SQL Editor (the query is at the top of the
migration).

## Support (gifts)

`components/SupportDialog.astro`, `SUPPORT.donateUrl` in `config/site.ts` (or env `DONATE_URL`): a heart button
"Support" in the header opens a window with a gift of any amount (a Stripe Payment Link with a free
amount, opened in a new tab; Paddle sells products only). On The Nahwi since 19 December 2026 with **The Mantiqi's own
Stripe link** (`https://buy.stripe.com/6oU8wOdkGg2g1rAe6x2VG00`, the default of `donateUrl`; decisions 2026-12-19), so
a gift is paid on The Mantiqi's page at Stripe and lands with The Mantiqi; the window (`support.donateBody`) and the
privacy page (`privacy.gifts`) say so. Never in the apps: `chrome.css` hides every `[data-support]` with `data-app`
(Android and iPhone), and the window neither opens nor nudges there (tested in `e2e/tools.spec.ts`,
`e2e/app-ios.spec.ts`, `test/shared-subscription.test.ts`). "Sponsor a student" was taken
out on 18 November 2026. Without a donateUrl nothing is shown.

The window also opens by itself now and then (`scripts/support-nudge.ts`, the rule `nudgeDue` tested in
`test/support-nudge.test.js` and e2e): only after six pages read, on a quiet page (no test, lock, account, prices,
legal or contact page), after 45 seconds or most of the page read, never to a reader with full access, at most once a
month, then 60 days after "Not now" and 180 days after a gift. The count is kept in localStorage `nahwi-support`
(the privacy page says so).

## Legal pages

`/<locale>/pricing/` (under About), `/terms-of-service/` and `/refunds/` are drafts (text in `pricing` and `legal` of
the UI dictionaries): prices under About, the terms and refunds in the footer. The legal pages and the privacy page have
the pricing page's soft band (crumbs, h1, the date or the lead) and their text in a reading column, each part under a
hairline (`.legal-head`, `.legal`). Paddle is the merchant of record. There are no refunds of our own:
refunds follow Paddle's refund policy, which keeps the legal right of withdrawal (Paddle does not accept the words "no
refunds"). The privacy page (`privacy` in the UI dictionaries) must stay in step with what is measured or stored. With the
checkout on it says what Paddle handles and what the account keeps of a subscription (`privacy.payments`), and with a
gift link that gifts are paid on Stripe's page (`privacy.gifts`). What needs an account is said only with `ACCOUNTS`
on: the part "If you sign in", and the sentence that an account keeps the hearts too (`privacy.heartsAccount`, after
`privacy.hearts`; since 18 December 2026).

Since 25 December 2026 (`LEGAL_UPDATED` in `config/about.ts`) the terms name all three ways to sign in (email,
Google, Apple), the lifetime access they keep valid is The Mantiqi's (bought there before 25 November 2026; The Nahwi
never sold it, and The Mantiqi's licences count here), the terms and the prices page say that a reviewed lesson names
its reviewer (not that every lesson says whether it is reviewed), and the privacy page says that Apple gives the name to
the iPhone apps of both sites. The support window claims no teacher while `TEACHER` is null. `test/legal-texts.test.ts`
holds these in all nine languages.

Since 25 December 2026 the terms have a part "Buying in the iPhone app" (`#buying-in-the-iphone-app`, after "Payment",
as The Mantiqi's, without naming Paddle): Apple charges the Apple Account, the subscription renews unless cancelled 24
hours before the end of the period, it is managed and cancelled in the iPhone's Settings, refunds are asked of Apple
under Apple's terms, and a subscription bought in either iPhone app opens both sites; it shows on the website and in
the iPhone app and is left out in the Android app (`data-android-hide`). "Accounts" names every way to sign in (a code
or a password, Google, Apple), the pricing page's question on The Mantiqi names the iPhone apps, and the privacy
page's paragraph on RevenueCat (`privacy.appStore`, shown once the key is set) says that the two apps share The
Mantiqi's RevenueCat account and that the purchase is kept with The Mantiqi; in all nine languages.
Since 19 December 2026 the terms say that one subscription covers The Nahwi and The Mantiqi ("Full access") and that
full access is sold through The Mantiqi, whose name Paddle's checkout and receipt may show ("Payment"); the pricing
page asks and answers the same. Since 18 December 2026 (as The Mantiqi's terms since its commit 6ac4bb7) the terms say
that one account serves The Nahwi and The Mantiqi, deleted on both at once ("Accounts"), and set the rules for the questions and remarks under
the lessons ("Questions and remarks", `#questions-and-remarks`): no tolerance for objectionable content or abusive
users, a moderator reads every message first, reported messages are read again as a rule within 24 hours, and a
moderator may remove a message and block its writer. Google Play's policy on user-generated content asks for this.
The comment form links to that part beside the send button (`comments.rules`). Every part of the terms has an anchor
made from its English heading, the same in every language (`pages/[locale]/terms-of-service.astro`), so keep the
parts of a translation in the order of the English. In the apps (`data-app`, Android and iPhone) the terms leave out
every part on paying outside the store, with `data-store-hide` as The Mantiqi leaves out its refund part: "Full
access" (the subscription, buying for a class, lifetime access), "Payment" (Paddle) and "Cancelling and refunds", and
the prices in the crumbs; "Free access" and the rest stay (`APP_HIDDEN`, tested in `e2e/tools.spec.ts`). When full
access is sold in an app, its terms get a part of their own there: "Buying in the iPhone app" since 25 December 2026
(above); Google Play Billing has none, since the Android app sells nothing.

`/<locale>/delete-account/` (`deleteAccount` in the UI dictionaries, in all nine languages; as The Mantiqi's, its
commit 722e6c5) says step by step how to delete an account, on the website and in the apps for Android (Google Play)
and iPhone, what to do when you cannot sign in any more, that a subscription must be cancelled first, what is deleted
and what is kept, and (`#data`) how to delete some data while keeping the account. It names the buttons with the
account page's own labels (`account.delete`, `account.deleteYes`, `account.planManage`, `account.download`) and a
message's (`comments.remove`, `comments.removeSure`), and (`#shared`, `deleteAccount.shared`) that the account is also
The Mantiqi's, so deleting it on either site deletes it on both. Google Play's Data safety form links to it and to
`#data` (since 18 December 2026; `store/android/README.md`). The privacy page links to it only with `ACCOUNTS` on
(`privacy.deleteLink`). Keep it in step with `nahwi.delete_my_account()` (`supabase/nahwi-schema.sql`)
and the privacy page.
