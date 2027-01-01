# Operations

What runs the site, where every setting is, and what to do when something goes wrong. No secret values belong in this
file or anywhere in the repository: only their names.

**The Nahwi is a copy of The Mantiqi.** This file describes how the services are meant to run, as they do for The
Mantiqi; for The Nahwi only some of them are set up, and some are The Mantiqi's own, shared: the Apple Developer
Program, the GitHub account and, since 18 December 2026, the Supabase project (decisions 2026-12-18: The Nahwi's data
in its own schema `nahwi`, one account for both sites; `supabase/README.md`). `docs/setup-new-site.md` is the
checklist, in order; tick it off there and correct this file as each service comes in. Accounts (18 December 2026) and Sign in with Apple on the website (19 December 2026) are on, both
through The Mantiqi's shared Supabase project, and the gift button (19 December 2026, The Mantiqi's Stripe link).
Payments are The Mantiqi's too (decisions 2026-12-19): one subscription for both sites, sold through The Mantiqi's
Paddle account and written by its webhook; here the paywall and the checkout are on since 19 December 2026 (Paddle
approved thenahwi.com that day). The contact form's mail is The Mantiqi's too (decisions 2026-12-20): `api/contact.js` forwards each
message to The Mantiqi's contact function, which mails it with The Mantiqi's Resend key. The Nahwi's Vercel needs no
secret key: no `RESEND_API_KEY` and no `SUPABASE_SERVICE_ROLE_KEY`.

## Services

| Service | What it does | Where its settings are |
| --- | --- | --- |
| GitHub (`Nawidhbr/thenahwi`, private) | the code and content; Actions run the checks, uptime and IndexNow (the Paddle prices workflow only by hand, and it writes nothing while the prices are The Mantiqi's) | repository settings → Secrets |
| Vercel | builds and serves the site and the functions in `api/` (contact, error, sign-in, apple-revoke, paddle, revenuecat) | project settings → Environment variables (names below) |
| Domain registrar Yourname | thenahwi.com; DNS | keep the Google Search Console TXT record (no Resend records are needed: the contact form mails through The Mantiqi) |
| Google Search Console | indexing reports, the sitemap | verified by the TXT record. Looked through on 1 January 2027: 16,900 pages indexed, 17,500 waiting in Google's queue, no errors. After a large release: submit the sitemap index again, and ask for indexing of the overview pages by hand (only a few a day are taken) |
| IndexNow | tells Bing and others about new pages | key file `apps/web/public/<key>.txt`, `indexnow.yml` on Tuesday and Saturday |
| Supabase (EU, Frankfurt): The Mantiqi's project, shared (decisions 2026-12-18) | accounts (one for both sites), progress, licences, comments, in the schema `nahwi` beside The Mantiqi's `public` | The Mantiqi's dashboard: the SQL Editor (`supabase/nahwi-schema.sql`), Data API → Exposed schemas (`public` first, then `nahwi`), Authentication (redirect URLs, which include `https://thenahwi.com/**` and `thenahwi://auth`; the providers, SMTP, mail templates and site URL are The Mantiqi's and serve both sites) |
| Resend: The Mantiqi's account, shared (decisions 2026-12-20) | contact-form mail to info@themantiqi.com (The Mantiqi's address, decisions 2026-11-26): `api/contact.js` forwards each checked message to `https://themantiqi.com/api/contact/` with `site: "nahwi"`, and The Mantiqi's function mails it with its own key, the subject `[The Nahwi · <topic>] <name>` and a line `Site: The Nahwi (thenahwi.com)`; the sign-in mails are The Mantiqi's too, sent through its SMTP in the shared Supabase project | nothing here: The Mantiqi's API key in its Vercel. A `RESEND_API_KEY` in this project's Vercel would make the form mail from here instead (then thenahwi.com must be a domain in Resend, and the privacy page's `privacy.contact` must change) |
| Google Cloud | the OAuth client for "Sign in with Google": The Mantiqi's, in the shared Supabase project, so Google's consent screen names The Mantiqi | its client id and secret are in Supabase's Google provider (The Mantiqi's) |
| Apple Developer Program (the owner's, taken 24 November 2026 for The Mantiqi; one membership covers every site and app) | "Sign in with Apple" (`APPLE_SIGN_IN` in `config/site.ts`; on the website through The Mantiqi's Services ID in the shared Supabase project, since 19 December 2026) and the iPhone app (`store/ios/`); one membership covers every site and app of the owner | Certificates, IDs & Profiles: the App ID, the Services ID, the key; the client secret in Supabase's Apple provider; App Store Connect: the app, its two in-app products, the Paid Apps agreement |
| RevenueCat (The Mantiqi's project, option A since 25 December 2026) | the iPhone app's purchases through Apple: checks Apple's receipts and tells The Mantiqi's webhook, which writes `public.licences` | project "The Mantiqi": a second App Store app "The Nahwi" (`com.thenahwi.app`, the same In-App Purchase key), its products `com.thenahwi.full.monthly` and `com.thenahwi.full.yearly` in the entitlement `full` and the packages Annual and Monthly of the offering `default`; the webhook `https://themantiqi.com/api/revenuecat/` (The Mantiqi's, nothing here); the app's public key in `config/app.ts` (`IOS_APP.revenueCatKey`) |
| Paddle: The Mantiqi's account, shared (decisions 2026-12-19) | subscriptions (merchant of record): one subscription for both sites, at The Mantiqi's prices | The Mantiqi's dashboard: thenahwi.com among the approved websites; the products and prices are The Mantiqi's (written by its `paddle-prices.yml`; copied into `config/pricing.json` here); the only webhook destination is `https://themantiqi.com/api/paddle/` (never add thenahwi.com's) |
| Stripe: The Mantiqi's account, shared (decisions 2026-12-19) | the gift Payment Link | The Mantiqi's link is the default of `SUPPORT.donateUrl` in `config/site.ts` |
| Vercel Web Analytics (not enabled yet on 25 December 2026: the pages load its script, which answers 404 until it is) | cookieless page counts, production only; the privacy page says it is used | Vercel project → Analytics → Enable |
| Unsplash | the photos of Arabic inscriptions, chosen by the owner (credit kept in `config/photos.ts`) | nothing to set |
| Google Play (live since 18 December 2026, in The Mantiqi's developer account "AQLI Soft") | the Android app, a Trusted Web Activity of the site (`com.thenahwi.app`, https://play.google.com/store/apps/details?id=com.thenahwi.app) | Play Console; the package and listing in `store/android/` |

## Environment variables (names only)

Set in Vercel unless noted. Build-time switches take effect on the next deploy.

| Name | Effect |
| --- | --- |
| `SITE_URL` | the canonical origin (default `https://thenahwi.com`); never hard-code the domain |
| `INDEXING` | `on` in production: no `noindex`, the sitemap in robots.txt. Previews are never indexed |
| `ANALYTICS` | `off` turns Vercel Web Analytics off (on by default in production) |
| `PAYWALL`, `CHECKOUT` | `on` turns the access locks and the subscribe buttons on (both `on` in production since 19 December 2026, after Paddle approved thenahwi.com in The Mantiqi's account; `docs/accounts-payments.md`, `docs/setup-new-site.md` step 9) |
| `DONATE_URL` | overrides the gift link (default: The Mantiqi's Stripe link) |
| `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` | not needed (since 20 December 2026): without `RESEND_API_KEY` the contact form forwards to The Mantiqi's contact function, which mails with The Mantiqi's key (decisions 2026-12-20); with it the form would mail from here through Resend (and the privacy page's contact text would have to change) |
| `SUPABASE_SERVICE_ROLE_KEY` | not needed since 19 December 2026: only The Nahwi's own webhooks read it (`api/paddle.js`, `api/revenuecat.js`), and every sale goes through The Mantiqi's webhooks (the Paddle webhook here is no destination; the iPhone app's purchases go to The Mantiqi's RevenueCat webhook, option A). Set it (the shared project's secret key, the same as The Mantiqi's; the functions write only into the schema `nahwi`, Content-Profile) only if one of those webhooks is ever used |
| `PADDLE_WEBHOOK_SECRET` | the signature check of this repository's own Paddle webhook, which is no destination in Paddle since sales go through The Mantiqi's (not needed) |
| `REVENUECAT_WEBHOOK_AUTH` | the Authorization header value of RevenueCat's webhook (`api/revenuecat.js`); only with option B of `store/ios/README.md` (a RevenueCat project of The Nahwi's own), not with option A |
| `APPLE_SIGNIN_KEY_ID`, `APPLE_SIGNIN_KEY` | the Key ID and the text of a Sign in with Apple key (`.p8`) enabled for `com.thenahwi.app`: revoking Apple's token when an account is deleted in the iPhone app (`api/apple-revoke.js`, 503 without them); set by the owner |
| `REVENUECAT_IOS_KEY` | build time: turns buying through Apple on in the iPhone app with this public key, instead of `revenueCatKey` in `config/app.ts` (`npm run check:payments` sets a test one) |
| `PADDLE_API_KEY`, `PADDLE_API` | GitHub secret for `paddle-prices.mjs`; not set and not needed while the prices are The Mantiqi's (the script then sends nothing); `PADDLE_API` points it at another API address (the sandbox) for a test |

## What runs by itself

- **On pull requests and by hand**: `check.yml` runs `npm run check` (not on pushes to main: run it locally first).
  Vercel deploys main to production and other branches as previews.
- **Every three hours**: `uptime.yml` checks the main pages and Supabase's auth health; it opens an
  issue labelled `uptime` when one is down or slow and closes it when it is back.
- **Tuesday and Saturday**: `indexnow.yml` sends the sitemap to IndexNow.
- **News**: nothing here. The Mantiqi's daily finder and news task gather the news, field `nahw` included (`docs/news.md`).
- **Paddle prices**: nothing. `paddle-prices.yml` runs only by hand, and writes nothing while `config/pricing.json`
  holds The Mantiqi's prices (`writtenBy`); The Mantiqi's own workflow writes them.

## Actions minutes

The repository is private, so GitHub Actions counts minutes (GitHub Pro: 3,000 a month; every job at least one).
Roughly: the uptime watch about 240 a month (every three hours), IndexNow about 9 (twice a week), a check run 6–10 minutes (only on pull requests and by hand). Pushing to main costs no minutes; run
`npm run check` locally before pushing, and push in batches.

## Monitoring

Script errors in readers' browsers go to `api/error.js` (`scripts/error-report.js`, loaded first in `<head>`; live
site only, five per page, nothing about the reader) and show in the Vercel function log as `client-error`. A script
that catches its own error passes it to `window.__report(e, where)`. The privacy page says what an error report holds.

## Runbooks

- **The site is down or slow** (an `uptime` issue): Vercel → Deployments. If the last deploy broke it, promote the
  deployment before it to production, then fix and push.
- **Every workflow fails within seconds** ("recent account payments have failed or your spending limit needs to be
  increased"): the private repository has used its free Actions minutes for the month. GitHub → Settings → Billing:
  set a spending limit, take GitHub Pro (3,000 minutes a month, taken on 14 November 2026) or wait for the monthly
  reset. Until then nothing runs: no checks, no uptime watch, no IndexNow.
  (The news is The Mantiqi's and runs on its own minutes.) Run `npm run check` locally meanwhile.
- **A check fails on GitHub**: the Actions log names the failing step; run `npm run check` locally to see it again.
  Two processes writing `packages/content/generated/` at once can break a build; run it again alone.
- **Contact messages do not arrive**: they go through The Mantiqi (decisions 2026-12-20). Post a test message on
  thenahwi.com/en/contact/: a 503 `unconfigured` means The Mantiqi's Vercel has lost its `RESEND_API_KEY`, a 502 that
  The Mantiqi's function could not be reached or could not send (its log in The Mantiqi's Vercel project, `contact`;
  the domain themantiqi.com in Resend). Readers still have the fallback (their own mail program opens).
- **Sign-in mails do not arrive**: Supabase → Authentication → SMTP (Resend) and the mail templates (the 6-digit code
  must stay in them). They are The Mantiqi's, in the shared project: a change there changes both sites' mails.
- **"The schema must be one of the following" (PGRST106, HTTP 406) on every request of The Nahwi**: `nahwi` is not
  among the exposed schemas (Supabase → Project Settings → Data API); add it after `public`. If tables or functions are
  missing, run `supabase/nahwi-schema.sql` again in the SQL Editor (safe to repeat).
- **An account has no profile at The Nahwi** (its madrasa path and hearts are not kept with it): run
  `supabase/nahwi-schema.sql` again; its backfill gives every account a profile. A warning
  `nahwi.handle_new_user: no profile for …` in the Postgres log says why one was missed.
- **Supabase is paused or down** (an `uptime` issue for the accounts service): restore the project in the dashboard.
  Readers keep their progress in the browser meanwhile. It is The Mantiqi's project: both sites are affected.
- **Turning payments on** (one subscription for both sites, decisions 2026-12-19; `docs/setup-new-site.md`, step 9):
  run `supabase/nahwi-migrations/20261219120000_mantiqi_licences.sql` in the shared project's SQL Editor; have
  thenahwi.com approved as a website in The Mantiqi's Paddle account (the default payment link stays The Mantiqi's;
  add **no** webhook destination for thenahwi.com); run `npm run check:payments` locally; set `CHECKOUT=on` and
  `PAYWALL=on` in this project's Vercel, redeploy, and make one real test payment on thenahwi.com: The Mantiqi's
  webhook log (its Vercel functions) shows the licence written, and both sites' account pages show full access. Then
  cancel it (a refund in Paddle → Transactions). Vercel's Hobby plan is for non-commercial use, so move the project to
  Pro before selling.
- **A refund**: Paddle → Transactions → the payment → Refund. A refund does not by itself end the subscription or the
  access (the webhook keeps only subscription events): also cancel the subscription in Paddle → Subscriptions, at once
  (access ends) or at the end of the period (access runs until then). The first refund, the owner's test payment, was
  made on 18 November 2026 (with the payment, the refund and the cancellation all delivered, the licence kept).
- **Changing prices**: in The Mantiqi's repository (its `config/pricing.json`, written into Paddle by its workflow),
  then copy the amounts here, so the prices page shows the same (`test/shared-subscription.test.ts` checks them).
- **A reader paid on thenahwi.com but has no full access**: The Mantiqi's webhook log (Vercel, The Mantiqi's project,
  `paddle`) should show the licence written for `custom_data.user_id`; the row is in `public.licences`. If it is
  there, check that `nahwi.mantiqi_licences()` exists (run the migration again; safe) and that the reader is signed
  in with the same account.
- **A teacher's review**: enter it in `reviews.json` or the term's file (`docs/content.md`), only as given.
- **A news item by hand**: add it to `background/news.json` under the source rule (`docs/news.md`).
- **Something a reader would notice went live**: add an entry to `config/updates.ts`.
- **Sign in with Apple** (set up for The Mantiqi on 24 November 2026 under the owner's Team ID `75M6B2GXZ2`; on for
  The Nahwi's website since 19 December 2026, decisions 2026-12-19). The website uses The Mantiqi's Apple provider in
  the shared Supabase project as it is: The Mantiqi's Services ID `com.themantiqi.web` (so Apple's screen names The
  Mantiqi, as Google's does), its key and its secret, and the private-relay registration of `themantiqi.com`,
  `login@themantiqi.com` and `info@themantiqi.com`, from which every mail to a reader comes. The Nahwi has no Services
  ID, key or secret of its own, and needs none while that holds; nothing in its own Apple setup is needed for the
  website. To check it: the project's `/auth/v1/authorize?provider=apple&redirect_to=https%3A%2F%2Fthenahwi.com%2Fen%2Faccount%2F`
  answers 302 to appleid.apple.com with `client_id=com.themantiqi.web`; sign in once on `/en/account/` with an Apple
  ID (also with "Hide My Email"). For the iPhone app, done on 20 December 2026: the App ID `com.thenahwi.app` (Sign in
  with Apple, Associated Domains and Push Notifications), and `com.thenahwi.app` added to the Client IDs of the shared
  project's Apple provider after The Mantiqi's own (`com.themantiqi.web,com.themantiqi.app,com.thenahwi.app`:
  `com.themantiqi.web` stays first, and its secret stays; never replace them, or Apple sign-in stops on both sites),
  so Supabase accepts the app's native Apple sign-in (`lib/app-signin.ts`). Revoking on deletion in the app
  (`api/apple-revoke.js`) needs a key enabled for `com.thenahwi.app` in Vercel (`store/ios/README.md`, "Before sending
  it for review").
  Should The Nahwi ever want Apple's screen to name it, it needs a Services ID `com.thenahwi.web` of its own
  (description "The Nahwi"), which the shared project cannot use beside The Mantiqi's: its one Apple provider signs in
  on the web with the first of its Client IDs and the one secret made for it.
  Every six months (the date in the owner's calendar, a reminder a week before): make a new secret from the same
  `.p8` file in Supabase's Apple provider and save it (The Mantiqi's renewal, in the shared project, serves both sites).
  A missed renewal makes every Apple sign-in fail with `invalid_client` until the new secret is saved; the other ways
  to sign in keep working; `APPLE_SIGN_IN = false` hides the button meanwhile.
- **The iPhone app** (`store/ios/README.md` has every step): a Capacitor app that opens the site, built in Xcode on the
  owner's Mac (Xcode 26 or later) and sent to TestFlight and the App Store from there ("Owner: build and submit" in
  that README). In the shared Supabase project: the redirect URL `thenahwi://auth` (added on 18 December 2026) and the
  Client ID `com.thenahwi.app` after The Mantiqi's own in the Apple provider (added on 20 December 2026). Buying full
  access goes through Apple and The Mantiqi's RevenueCat project and webhook (option A, chosen on 25 December 2026:
  one subscription for both): the products in App Store Connect, The Nahwi's app and products in that project
  (entitlement `full`, offering `default`), its public key in `IOS_APP.revenueCatKey` (`config/app.ts`; the app sells
  nothing while it is empty); no secret here. A change to the site needs no new build; a new build is needed for a new plug-in, icon or start address, and
  once a year for Apple's newest SDK. A purchase whose licence did not arrive: look up the reader in RevenueCat
  (Customers, by the account's id), resend the event from there, and check The Mantiqi's function log in its Vercel
  project (`api/revenuecat`; its line names the app, `nahwi`), then `public.licences` for the row
  `apple:<original transaction>`.
- **The Android app** (`store/android/README.md` has every step): a Play developer account, the package from
  PWABuilder (start URL `/en/?source=android`), `apps/web/public/.well-known/assetlinks.json` with the app signing
  key's fingerprint, the listing in nine languages and the screenshots from `store/android/`. The signing key stays
  with the owner, never in the repository. In the app the site shows no payments (Google Play allows payment for
  digital content only through its own billing): `data-app="android"`, set for the session by
  `scripts/head-settings.js`. Make the screenshots again after a visible change. Live on Google Play since 18 December
  2026 (release 1.0.0 (1), 178 countries); the website links to it with Google's own badge under every page
  (`SITE.apps` in `config/site.ts`, `components/AppBadges.astro`, `apps/web/public/badges/`), hidden in the apps.

## Costs to check once a year

The plans of Vercel, Supabase, Resend and the domain; the Apple Developer Program (renews each November); Paddle's and Stripe's fees per payment (The Mantiqi's
accounts). The free plans have limits (Supabase may pause an idle free project; Resend limits mails per
day), so look again before the number of readers grows.

## Handing over

Someone taking over needs access to: the GitHub repository, the Vercel project, the domain at Yourname, Google Search
Console, Supabase (The Mantiqi's project, shared), Resend (The Mantiqi's, for the contact form and the sign-in mails), the Google Cloud project, the Google Play Console (the
account "AQLI Soft", The Mantiqi's), Paddle, Stripe, the mailbox info@themantiqi.com (Zoho Mail, The Mantiqi's; The
Mantiqi's social accounts, which The Nahwi shares, are registered on it: Instagram @the_mantiqi, Telegram t.me/themantiqi
and X @TheMantiqi, listed in `SITE.social` in `apps/web/src/config/site.ts`, which the footer, the contact page and the
Organization's `sameAs` show). The news needs nothing of its own: it is The Mantiqi's (`docs/news.md`). With these, `README.md`,
`CLAUDE.md` and this folder are enough to run the site.
