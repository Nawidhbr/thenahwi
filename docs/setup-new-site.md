# Setting up The Nahwi

The Nahwi was made on 26 November 2026 from a copy of The Mantiqi (repo `themantiqi`, commit `4c71e0d`). The code,
the study rules, the tests and the house style came over whole; the content is new (al-Mabādiʾ, the knowledge base of
ṣarf and naḥw, the taṣrīf engine). Nothing of The Mantiqi's services came over: every account, key and id below has
to be made for The Nahwi. Until then the site builds and passes `npm run check` with these parts off.

Work through the list in order: each step names what it unlocks and where the code waits for it. Tick a step off here
and correct `docs/operations.md` when it is done.

**The Nahwi is a site of The Mantiqi (decisions 2026-11-26).** It uses The Mantiqi's address (info@themantiqi.com),
social accounts and news, so steps 3 (mailboxes), 13 (social accounts) and 14 (news) are done by that choice, and the
accounts and payments of steps 6–11 may be shared with The Mantiqi as well: decide that before setting them up.

**Done (26 November 2026):** step 2 (the repository `Nawidhbr/thenahwi`), step 4 (the Vercel project `thenahwi` in
nawidhbr's projects, root `./`, `SITE_URL` and `INDEXING=on`), the domain part of step 3 (thenahwi.com at Yourname:
`A @ 216.150.1.1`, `CNAME www` to Vercel, the parking record removed; www redirects 308 to thenahwi.com) and step 5
except Bing (Search Console: domain property added, TXT record to verify; the IndexNow schedule is on). The contact
address is info@themantiqi.com, which exists. Vercel Web Analytics is not enabled yet: the page loads its script, which answers 404 until it is (project →
Analytics → Enable).

## What is off now, and where

| Part | Off by | Turned on by |
| --- | --- | --- |
| Accounts (header button, sign-in, progress on every device, comments) | `ACCOUNTS = false` in `apps/web/src/config/site.ts` | step 6 |
| Sign in with Apple | `APPLE_SIGN_IN = false` in `config/site.ts` | step 11 |
| The Supabase project | placeholder `https://replace-with-the-nahwi-project.supabase.co` and `sb_publishable_replace_me` | step 6 |
| Paywall and checkout | `PAYWALL`, `CHECKOUT` not set in Vercel; the Paddle ids in `config/pricing.json` are placeholders (`pri_replace_…`), the amounts The Mantiqi's | step 9 |
| The gift window | `SUPPORT.donateUrl` empty | step 10 |
| The iPhone app's purchases | `revenueCatKey` and `appStoreId` empty in `config/app.ts` | step 11 |
| The teacher on the About page, reviews | `TEACHER = null` in `config/about.ts`; `reviews.json` empty | step 1 |

On since then: the uptime check (6 December 2026; it skips the accounts while Supabase is not set up) and the eight
languages besides English (27 November). The e2e tests of the parts still off are skipped while they are off (`e2e/flags.ts`), not deleted: they run again by
themselves once a part is on.

## The steps

1. **A teacher of ṣarf and naḥw.** Everything is a draft until a qualified teacher has reviewed it, and the About page
   names the teacher. Ask the teacher to read al-Mabādiʾ (27 terms and their tests) and the taṣrīf engine's tables
   (`/en/tools/tasrif/`) first. Then fill `TEACHER` in `apps/web/src/config/about.ts` (name, title, photo if wanted)
   and enter only the reviews actually given (`docs/content.md`, "Reviews").
2. **The repository.** Make an empty private repository `Nawidhbr/thenahwi` on GitHub (no README, no licence), then
   push the local `main` there, once the owner says so. Add the repository secrets later as the steps need them
   (`PADDLE_API_KEY` at step 9, `OPENALEX_KEY` at step 14).
3. **Domain and mail.** Register `thenahwi.com` (and, if wanted, `thesarfi.com`, only to redirect to
   `https://thenahwi.com/en/`: a redirect at the registrar or a second domain in Vercel). Mail on the domain (Zoho Mail,
   as for The Mantiqi): only `login@thenahwi.com` (the sign-in mails), once accounts come; the contact address is The
   Mantiqi's `info@themantiqi.com`.
4. **Vercel.** A new project from the repository, the root as it is (`vercel.json` sets the build). Add the domain,
   with `www` redirecting to the bare domain. Set `SITE_URL=https://thenahwi.com`; the other variables come with their
   steps (`docs/operations.md`, "Environment variables").
5. **Search engines.** When the site is ready to be found: `INDEXING=on` in Vercel (production only), Google Search
   Console (domain property, TXT record at the registrar; submit `https://thenahwi.com/sitemap-index.xml`), and Bing
   Webmaster Tools (import from Search Console). IndexNow is ready: the key file is
   `apps/web/public/e598c0cec03fc5f8efc54e143bec02c0.txt` and `scripts/indexnow.mjs` uses it; remove the # before the
   schedule in `.github/workflows/indexnow.yml`.
6. **Supabase (accounts).** A new project in the EU (Frankfurt), named The Nahwi. In its SQL Editor run every file of
   `supabase/migrations/` in order (`supabase/README.md`), and make the owner a moderator (the query at the top of
   the comments migration). Then put the project's address and publishable key in
   `apps/web/src/config/supabase-public.ts`, and the same address everywhere the placeholder stands:
   `api/_signin.js`, `api/paddle.js`, `api/revenuecat.js`, `scripts/check-payments.mjs`, the three e2e specs that
   fake Supabase (`account`, `app-ios`, `comments`) and `connect-src` of the CSP in `vercel.json`
   (`grep -rn replace-with-the-nahwi-project` finds them all). Set `SUPABASE_SERVICE_ROLE_KEY` in Vercel. In
   Authentication: the site URL `https://thenahwi.com`, the redirect URLs `https://thenahwi.com/**` and
   `thenahwi://auth`, the mail templates (copy The Mantiqi's and change the name), SMTP through Resend (step 7). Then
   `ACCOUNTS = true` in `config/site.ts`, and the privacy page shows the account part by itself, with its link to
   the page on deleting an account (`/en/delete-account/`, and `#data` on it): give both in Google Play's Data safety
   form (`store/android/README.md`).
7. **Resend.** Add `thenahwi.com` as a domain, put its DNS records at the registrar, make an API key: in Vercel as
   `RESEND_API_KEY` (with `CONTACT_FROM`, `CONTACT_TO`) for the contact form, and in Supabase's SMTP settings for the
   sign-in mails from `login@thenahwi.com`.
8. **Sign in with Google.** In Google Cloud an OAuth client (web) with Supabase's callback as redirect URI, the app
   name The Nahwi and its logo (`apps/web/public/icons/icon-512.png`); its id and secret go into Supabase's Google
   provider. Ask for brand verification.
9. **Paddle (subscriptions).** Have thenahwi.com approved for checkout (a new website in the existing Paddle account,
   or a new account; Paddle checks the site, its prices page, terms, refund and privacy pages, which are all there).
   Decide the prices and plans (`config/pricing.json` now holds The Mantiqi's €24 a month or €240 a year as
   placeholders; also the question whether one subscription covers both sites), set `PADDLE_API_KEY` as a repository
   secret and run `paddle-prices.yml` by hand to make the products and prices, then copy their ids into
   `config/pricing.json`. The webhook destination `https://thenahwi.com/api/paddle/` with its secret as
   `PADDLE_WEBHOOK_SECRET` in Vercel. Test with `npm run check:payments`, then set `PAYWALL=on` and `CHECKOUT=on` in
   Vercel (`docs/accounts-payments.md`).
10. **Gifts.** A Stripe Payment Link with a free amount for The Nahwi; its address in `SUPPORT.donateUrl` of
    `config/site.ts` (or `DONATE_URL` in Vercel). The gift button and the window then show themselves.
11. **Apple.** The owner's Apple Developer Program covers this site too (team `75M6B2GXZ2`, already in
    `config/app.ts` and `public/.well-known/apple-app-site-association`). Make the App ID `com.thenahwi.app` (Sign in
    with Apple, Associated Domains, Push), the Services ID `com.thenahwi.web` with Supabase's callback, a Sign in with
    Apple key and from it the client secret for Supabase's Apple provider (anew every six months); register
    thenahwi.com, login@ and info@ for Apple's private relay. Then `APPLE_SIGN_IN = true`. For the iPhone app:
    `store/ios/README.md` step by step (App Store Connect app, the two subscriptions, RevenueCat project "The Nahwi"
    with its webhook `https://thenahwi.com/api/revenuecat/`, `revenueCatKey` in `config/app.ts`). The app's icon and
    launch screen are made with the site's icons by `node apps/web/scripts/make-icons.mjs`; `node
    store/ios/scripts/make-assets.mjs` only writes the app's web files (`store/ios/www`). The App Store screenshots
    (`store/ios/screenshots/`) are made from the built site by `node apps/web/scripts/make-screenshots.mjs`.
12. **Google Play.** `store/android/README.md`: the package `com.thenahwi.app` from PWABuilder, the signing key's
    fingerprint in `apps/web/public/.well-known/assetlinks.json` (not there yet: make it from the README), the English
    listing in `store/android/listing/en.md`. The screenshots in `store/android/screenshots/` and
    `apps/web/public/screenshots/` are The Nahwi's first pages, made by `node apps/web/scripts/make-screenshots.mjs`;
    make them again once there is more to show.
13. **Social accounts.** The Mantiqi's (`SITE.social`); The Nahwi has none of its own.
14. **News.** Gathered by The Mantiqi (`docs/news.md`); nothing to set up here.
15. **Uptime.** On since 6 December 2026 (`.github/workflows/uptime.yml`, every three hours); once Supabase is set up (step 6), the accounts are checked too, without a change.
16. **More content.** The books still in preparation on the paths, level 3 above all (al-Kāfiya, Sharḥ Jāmī,
    al-Shāfiya, the Alfiyya; `docs/content.md`, "The paths and their books": a public-domain print first).
    Translations follow in their own pass (`docs/i18n.md`), each language from its `GLOSSARY.md`.

## Shared with The Mantiqi

- The owner's GitHub account, Apple Developer team and (if chosen) Paddle account.
- The house style, the study rules and the code. A fix to shared code made in one repository is not in the other:
  carry it over by hand.
