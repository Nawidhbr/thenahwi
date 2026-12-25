# Setting up The Nahwi

The Nahwi was made on 26 November 2026 from a copy of The Mantiqi (repo `themantiqi`, commit `4c71e0d`). The code,
the study rules, the tests and the house style came over whole; the content is new (al-Mabādiʾ, the knowledge base of
ṣarf and naḥw, the taṣrīf engine). Nothing of The Mantiqi's services came over: every account, key and id below has
to be made for The Nahwi. Until then the site builds and passes `npm run check` with these parts off.

Work through the list in order: each step names what it unlocks and where the code waits for it. Tick a step off here
and correct `docs/operations.md` when it is done.

**The Nahwi is a site of The Mantiqi (decisions 2026-11-26).** It uses The Mantiqi's address (info@themantiqi.com),
social accounts and news, so steps 3 (mailboxes), 13 (social accounts) and 14 (news) are done by that choice. The
accounts are shared too (decisions 2026-12-18): The Nahwi uses The Mantiqi's Supabase project, with its data in its
own schema `nahwi`, so the sign-in mails (step 7), Google's sign-in (step 8) and Apple's on the website (step 11) are
The Mantiqi's. The payments are shared too (decisions 2026-12-19): one subscription for both sites, sold through The
Mantiqi's Paddle account at its prices (step 9), and gifts through The Mantiqi's Stripe link (step 10, done). The
contact form's mail goes through The Mantiqi's contact function and Resend key (step 7, done; decisions 2026-12-20).
So The Nahwi's Vercel needs no secret key at all: no `RESEND_API_KEY` and, since 19 December 2026, no
`SUPABASE_SERVICE_ROLE_KEY` (only `api/paddle.js` and `api/revenuecat.js` read it, and every sale now goes through The
Mantiqi's webhook).

**Done (26 November 2026):** step 2 (the repository `Nawidhbr/thenahwi`), step 4 (the Vercel project `thenahwi` in
nawidhbr's projects, root `./`, `SITE_URL` and `INDEXING=on`), the domain part of step 3 (thenahwi.com at Yourname:
`A @ 216.150.1.1`, `CNAME www` to Vercel, the parking record removed; www redirects 308 to thenahwi.com) and step 5
(Search Console: domain property added, TXT record to verify; the IndexNow schedule is on; Bing and both sitemaps on
19 December 2026). The contact
address is info@themantiqi.com, which exists. Vercel Web Analytics is not enabled yet: the page loads its script, which answers 404 until it is (project →
Analytics → Enable).

## What is off now, and where

| Part | Off by | Turned on by |
| --- | --- | --- |
| The iPhone app's purchases | `IOS_APP.revenueCatKey` empty in `config/app.ts`, until The Nahwi's app is in The Mantiqi's RevenueCat project with its products (option A, chosen on 25 December 2026; `store/ios/README.md`, "Selling in the iPhone app") | step 11, with the key |
| The iPhone app in the App Store, and its badge under every page | `appStoreId` empty in `config/app.ts`, `SITE.apps.appStore` null (the button says "coming soon") | step 11, after Apple's approval |
| Revoking Apple's token when an account is deleted in the iPhone app | no `APPLE_SIGNIN_KEY_ID`/`APPLE_SIGNIN_KEY` in Vercel (`api/apple-revoke.js` answers 503, checked on 25 December 2026; the account is deleted all the same) | step 11 |
| The teacher on the About page, reviews | `TEACHER = null` in `config/about.ts`; `reviews.json` empty | step 1 |
| Vercel Web Analytics | not enabled in the Vercel project: every page loads `/_vercel/insights/script.js`, which answers 404 (and logs an error in the console) until it is; the privacy page already says page views are counted | the owner: Vercel → project `thenahwi` → Analytics → Enable (checked on 25 December 2026: still 404) |

On since then: the paywall and the checkout (19 December 2026, step 9: thenahwi.com approved by Paddle as a website of The
Mantiqi's account, `nahwi.mantiqi_licences()` run in the shared project, `PAYWALL=on` and `CHECKOUT=on` in Vercel
production; the owner's one real test payment is still to make), the contact form (20 December 2026: without a key of
its own it forwards each message to The Mantiqi's contact function, which mails it to info@themantiqi.com, step 7), the gift button (19 December 2026: The Mantiqi's Stripe link, step 10), Sign in with Apple on the website (19 December 2026: `APPLE_SIGN_IN = true`, with The Mantiqi's Services
ID in the shared Supabase project, step 11), accounts (18 December 2026: the schema `nahwi` in The Mantiqi's Supabase project, step 6, owner a moderator; no `SUPABASE_SERVICE_ROLE_KEY` in Vercel: not needed since 19 December 2026, as only The Nahwi's own webhooks read it and every sale goes through The Mantiqi's), the uptime check (6 December 2026; it skips the accounts while Supabase is not set up) and the eight
languages besides English (27 November). The e2e tests of the parts still off are skipped while they are off (`e2e/flags.ts`), not deleted: they run again by
themselves once a part is on.

## The steps

1. **A teacher of ṣarf and naḥw.** Everything is a draft until a qualified teacher has reviewed it, and the About page
   names the teacher. Ask the teacher to read al-Mabādiʾ (27 terms and their tests) and the taṣrīf engine's tables
   (`/en/tools/tasrif/`) first. Then fill `TEACHER` in `apps/web/src/config/about.ts` (name, title, photo if wanted)
   and enter only the reviews actually given (`docs/content.md`, "Reviews").
2. **The repository.** Make an empty private repository `Nawidhbr/thenahwi` on GitHub (no README, no licence), then
   push the local `main` there, once the owner says so. No repository secret is needed (no `OPENALEX_KEY`: the news is The Mantiqi's, step 14; no `PADDLE_API_KEY`: the
   prices are The Mantiqi's, step 9).
3. **Domain and mail.** Register `thenahwi.com` (and, if wanted, `thesarfi.com`, only to redirect to
   `https://thenahwi.com/en/`: a redirect at the registrar or a second domain in Vercel). No mailbox on the domain is
   needed: the contact address is The Mantiqi's `info@themantiqi.com`, and the sign-in mails are The Mantiqi's (step 6).
4. **Vercel.** A new project from the repository, the root as it is (`vercel.json` sets the build). Add the domain,
   with `www` redirecting to the bare domain. Set `SITE_URL=https://thenahwi.com`; the other variables come with their
   steps (`docs/operations.md`, "Environment variables").
5. **Search engines.** When the site is ready to be found: `INDEXING=on` in Vercel (production only), Google Search
   Console (domain property, TXT record at the registrar; submit `https://thenahwi.com/sitemap-index.xml`), and Bing
   Webmaster Tools (import from Search Console). IndexNow is ready: the key file is
   `apps/web/public/e598c0cec03fc5f8efc54e143bec02c0.txt` and `scripts/indexnow.mjs` uses it; remove the # before the
   schedule in `.github/workflows/indexnow.yml`. Done on 19 December 2026: Bing Webmaster Tools verifies the site by
   the file `apps/web/public/BingSiteAuth.xml` (served at `https://thenahwi.com/BingSiteAuth.xml`: keep it), and the
   sitemap `https://thenahwi.com/sitemap-index.xml` is submitted there and in Google Search Console.
6. **Supabase (accounts).** No project of its own: The Nahwi shares The Mantiqi's (EU, Frankfurt; decisions
   2026-12-18), with its data in its own schema `nahwi`, and one account works on both sites. Done on 18 December 2026:
   the project's address and publishable key are in `apps/web/src/config/supabase-public.ts` and everywhere the
   placeholder stood (`api/_signin.js`, `api/paddle.js`, `api/revenuecat.js`, `scripts/check-payments.mjs`, the e2e
   specs through `e2e/supabase.ts`, `connect-src` of the CSP in `vercel.json`); every request names the schema `nahwi`;
   in The Mantiqi's Authentication settings the redirect URLs `https://thenahwi.com/**` and `thenahwi://auth` are added
   (its site URL, mail templates, SMTP and Google provider stay The Mantiqi's and serve both sites). Also done on 18
   December 2026, in this order (`supabase/README.md`, "The Nahwi's schema in The Mantiqi's project"):
   `supabase/nahwi-schema.sql` run in the project's SQL Editor; `nahwi` added to the exposed schemas (Project Settings
   → Data API), after `public`; the owner made a moderator of The Nahwi (`insert into nahwi.moderators …`). (`SUPABASE_SERVICE_ROLE_KEY`, The Mantiqi's
   secret key, is not needed in this project's Vercel since 19 December 2026: only `api/paddle.js` and
   `api/revenuecat.js` read it, and every sale goes through The Mantiqi's webhook, step 9.) Then `ACCOUNTS = true` in `config/site.ts` (on since 18 December 2026), and the privacy page shows the account part
   by itself (with "one account for both sites"), with its link to the page on deleting an account
   (`/en/delete-account/`, and `#data` on it): give both in Google Play's Data safety form (`store/android/README.md`).
7. **Resend.** Done on 20 December 2026 without a key of its own (decisions 2026-12-20): with no `RESEND_API_KEY` in
   this project's Vercel, `api/contact.js` checks each message and forwards it to The Mantiqi's contact function
   (`https://themantiqi.com/api/contact/`, with `site: "nahwi"` and the page's own time), which mails it with The
   Mantiqi's Resend key to info@themantiqi.com, the writer as Reply-To, the subject `[The Nahwi · <topic>] <name>`;
   the privacy page says that a message passes through The Mantiqi's server. Nothing to set: no domain in Resend, no
   DNS records, no key. (To mail from here instead: thenahwi.com as a domain in Resend with its DNS records, an API key
   as `RESEND_API_KEY` in Vercel, with `CONTACT_FROM`, `CONTACT_TO`, and the privacy page's contact text changed.) The
   sign-in mails are The Mantiqi's (its SMTP and templates in the shared Supabase project, step 6): nothing to set up
   for them here either.
8. **Sign in with Google.** Done by step 6: the shared project's Google provider is The Mantiqi's, and it sends the
   reader back to thenahwi.com (a redirect URL of the project). Google's consent screen names The Mantiqi.
9. **Paddle (subscriptions): one subscription for both sites** (decisions 2026-12-19). The Nahwi has no Paddle
   products, prices, webhook or API key of its own: it sells The Mantiqi's subscription (€12 a month or €120 a year,
   with The Mantiqi's country prices) through The Mantiqi's Paddle account, and The Mantiqi's webhook writes every
   purchase into The Mantiqi's licences, which The Nahwi reads (`docs/accounts-payments.md`, "One subscription for both
   sites"). Done on 19 December 2026: The Mantiqi's price ids, amounts and public client token in
   `config/pricing.json` (marked `writtenBy: "themantiqi"`; `paddle-prices.yml` runs by hand only and writes nothing
   here), the checkout's `custom_data.site` "nahwi", the function `nahwi.mantiqi_licences()`
   (`supabase/nahwi-migrations/20261219120000_mantiqi_licences.sql`), and the texts (prices page, subscribe window,
   terms, privacy page). Done on 19 December 2026, in this order (only the test payment of point 4 is left to the owner):
   1. Run `supabase/nahwi-migrations/20261219120000_mantiqi_licences.sql` in the shared project's SQL Editor (or the
      whole `nahwi-schema.sql` again: the same). Until then The Nahwi reads only its own licences.
   2. In The Mantiqi's Paddle account, have **thenahwi.com approved as a website** (Paddle → Checkout → Website
      approval; Paddle checks the site, its prices page, terms, refund and privacy pages, which are all there). Do
      **not** add `https://thenahwi.com/api/paddle/` as a notification destination: The Mantiqi's webhook handles every
      sale, and a second destination would write each one twice.
   3. Check that `SUPABASE_SERVICE_ROLE_KEY` is set in The Mantiqi's Vercel (its webhook writes The Nahwi's hearts
      refills into `nahwi.profiles` too); The Nahwi's Vercel needs no Paddle variable and no
      `SUPABASE_SERVICE_ROLE_KEY`.
   4. Run `npm run check:payments` locally, then set **`PAYWALL=on` and `CHECKOUT=on` in The Nahwi's Vercel**
      (production) and redeploy. Make one real test payment on thenahwi.com and check that the licence appears on both
      sites' account pages, then cancel or refund it (`docs/operations.md`, "Turning payments on").
   5. Add an entry to `config/updates.ts` here and in The Mantiqi ("one subscription for both sites") once it is on.
   The Android app still offers no purchase (Google Play allows none outside its own billing), and the iPhone app
   sells nothing until step 11; there, decide first where its purchases go (`docs/accounts-payments.md`).
10. **Gifts.** Done on 19 December 2026 (decisions 2026-12-19): The Mantiqi's own Stripe Payment Link
    (`https://buy.stripe.com/6oU8wOdkGg2g1rAe6x2VG00`) is the default of `SUPPORT.donateUrl` in `config/site.ts`
    (`DONATE_URL` in Vercel may override it). The Support button and window show on the website, never in the apps;
    the window and the privacy page say that the gift is paid on The Mantiqi's page at Stripe.
11. **Apple.** The owner's Apple Developer Program covers this site too (team `75M6B2GXZ2`, already in
    `config/app.ts` and `public/.well-known/apple-app-site-association`). **The website's sign-in is done (19 December
    2026; decisions 2026-12-19):** like Google's (step 8), it uses The Mantiqi's Apple provider in the shared Supabase
    project, with The Mantiqi's Services ID `com.themantiqi.web` and its secret, so Apple's screen names The Mantiqi
    and The Nahwi has no Services ID or secret of its own; The Mantiqi's renewal of the secret every six months serves
    both sites. Checked before turning it on: the project's `/auth/v1/authorize?provider=apple` with
    `redirect_to=https://thenahwi.com/en/account/` answers 302 to appleid.apple.com with `client_id=com.themantiqi.web`,
    and `https://thenahwi.com/**` is among its redirect URLs. Then `APPLE_SIGN_IN = true`. Mails to readers who hide
    their address go through Apple's relay from The Mantiqi's addresses, which The Mantiqi registered; The Nahwi sends
    readers no mail of its own. **For the iPhone app, done on 20 December 2026:** the App ID `com.thenahwi.app` (team
    `75M6B2GXZ2`, with Associated Domains, Push Notifications and Sign in with Apple), and `com.thenahwi.app` added to
    the shared project's Apple provider's Client IDs after The Mantiqi's own (now
    `com.themantiqi.web,com.themantiqi.app,com.thenahwi.app`; the website's sign-in still answers 302 with
    `client_id=com.themantiqi.web`), so Supabase accepts the app's native Apple sign-in. The repository is ready for the
    first build (20 December 2026): the Xcode project, the listing in eight App Store languages (`store/ios/listing/`),
    the screenshots made again, and the revoking of Apple's token on deleting an account (`api/apple-revoke.js`, ported
    from The Mantiqi). **Still to do, by the owner** (`store/ios/README.md`, "Owner: build and submit"): build and upload
    in Xcode on the Mac, the app in App Store Connect (listing, App Privacy, age rating, screenshots, review note and demo
    account), the app's two subscriptions and its place in The Mantiqi's RevenueCat project (option A, chosen on 25
    December 2026, so that one subscription opens both sites; "Selling in the iPhone app"), whose public key goes into
    `IOS_APP.revenueCatKey` before the first submission, and `APPLE_SIGNIN_KEY_ID` and `APPLE_SIGNIN_KEY` in Vercel (a Sign in with Apple key enabled for
    `com.thenahwi.app`). After approval: `appStoreId` and `SITE.apps.appStore`. The app's icon and
    launch screen are made with the site's icons by `node apps/web/scripts/make-icons.mjs`; `node
    store/ios/scripts/make-assets.mjs` only writes the app's web files (`store/ios/www`). The App Store screenshots
    (`store/ios/screenshots/`) are made from the built site by `node apps/web/scripts/make-screenshots.mjs`.
12. **Google Play.** Done: the app is live on Google Play since 18 December 2026
    (https://play.google.com/store/apps/details?id=com.thenahwi.app, release 1.0.0 (1), 178 countries;
    `store/android/README.md`): the package `com.thenahwi.app` from PWABuilder, the signing keys' fingerprints in
    `apps/web/public/.well-known/assetlinks.json`, the listing in nine languages in `store/android/listing/`, and the
    Google Play button under every page (`SITE.apps` in `config/site.ts`). The screenshots in `store/android/screenshots/` and
    `apps/web/public/screenshots/` are The Nahwi's first pages, made by `node apps/web/scripts/make-screenshots.mjs`;
    make them again once there is more to show.
13. **Social accounts.** The Mantiqi's (`SITE.social`); The Nahwi has none of its own.
14. **News.** Gathered by The Mantiqi (`docs/news.md`); nothing to set up here.
15. **Uptime.** On since 6 December 2026 (`.github/workflows/uptime.yml`, every three hours); since the shared Supabase project's address is in the code (18 December 2026), its auth health is checked too, as The Mantiqi's check does.
16. **More content.** The books still in preparation on the paths, level 3 above all: al-Kāfiya is begun (19
    December 2026: its opening, pp. 2–5 of the Jawāʾib print of 1302/1885, in 19 lessons; 20 December: the marfūʿ nouns,
    pp. 5–8, in lessons 20–38; the rest, from the manṣūb nouns to the particle, is listed in `soon` of
    `primers/kafiya.json`); the Alfiyya is begun (20 December 2026: vv.
    1–71, the opening, speech, the inflected and the fixed, and the definite with the pronoun, pp. 130–133 of the Cairo
    print of 1896, in 26 lessons; the rest, from the proper name to the taṣrīf, is listed in `soon` of
    `primers/alfiyya.json`); al-Shāfiya is begun (20 December 2026: its opening, pp. 2–3 of the Cairo print of
    1312/1894, in 17 lessons, from the definition of taṣrīf to the patterns of the past; the rest, from the meanings of
    the patterns to writing, is listed in `soon` of `primers/shafiya.json`; notes in `primers/notes/shafiya.md`); and so
    is Sharḥ Jāmī (20 December 2026: its opening up to the diptote, quoted from pp. 2–19 of an Ottoman print of
    1303/1885–86, in 19 lessons; the rest, from the diptote to the particle, is listed in `soon` of `primers/jami.json`;
    notes in `primers/notes/jami.md`). A public-domain print first for every book (`docs/content.md`, "The paths and
    their books").
    Translations follow in their own pass (`docs/i18n.md`), each language from its `GLOSSARY.md`.

## Shared with The Mantiqi

- The owner's GitHub account, Apple Developer team, The Mantiqi's Paddle account (one subscription for both sites,
  decisions 2026-12-19), The Mantiqi's Stripe gift link and The Mantiqi's contact function with its Resend key (the
  contact form, decisions 2026-12-20): a change to The Mantiqi's `api/contact.js` changes what The Nahwi's messages
  look like, and its `site: "nahwi"` must keep working.
- The Supabase project, with The Nahwi's data in the schema `nahwi` and one account for both sites (decisions
  2026-12-18): a change to its auth settings (site URL, mail templates, SMTP, providers) changes both sites, and
  nothing in this repository may change The Mantiqi's schema `public`.
- The house style, the study rules and the code. A fix to shared code made in one repository is not in the other:
  carry it over by hand.
