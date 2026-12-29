# The Android app (Google Play)

The app is the website itself, opened as a Trusted Web Activity: a small Android package that shows
thenahwi.com full screen, without a browser bar, with the site's own offline pages. Every change to the site is in
the app at once; a new package is needed only for a new icon, name or start address.

**Status: live on Google Play since 18 December 2026**:
https://play.google.com/store/apps/details?id=com.thenahwi.app (`com.thenahwi.app`), release 1.0.0 (version code 1),
in production in 178 countries and regions. The Data safety and content-rating changes made after accounts went on
were sent for review on 18 December 2026 (the last section); that review does not take the app out of the store. The
website links to the app with Google's own badge under every page (`SITE.apps` in `apps/web/src/config/site.ts`,
`components/AppBadges.astro`), hidden in the apps. Decisions and runbook: `docs/operations.md` ("The Android app") and
`docs/decisions.md`.

## What is in this folder

| Path | What |
| --- | --- |
| `listing/<code>.md` | the store listing in nine languages: title (max. 30), short description (max. 80), full description (max. 4,000), with their lengths |
| `screenshots/phone-*.png` | seven phone screenshots, 1080×1920 (9:16), for "Phone screenshots": home, study portal, a term of al-Mabadi, the conjugation tool, progress, al-Kafiya's lesson 20 (level 3; the glossary's al-masdar until 25 December 2026) and Ibn Malik |
| `screenshots/tablet-*.png` | the same seven pages on a tablet, 1800×3200 (9:16), for the 7-inch and 10-inch tablet screenshots |
| `screenshots/wide-*.png` | two 1280×720 shots, for "Chromebook" screenshots if wanted |
| `feature-graphic.png` | the feature graphic, 1024×500: the icon, the name in Noto Kufi Arabic with النَّحْوِيّ, one line in Inter |
| the app icon | `apps/web/public/icons/icon-512.png` (512×512, a full square: Google Play rounds the corners itself) for the listing; PWABuilder takes it and `icon-maskable-512.png` from the manifest for the package |

All of it is in the house style "Atlas" (since 2 December 2026; `docs/redesign-atlas.md`, "Apps and icons"): the icon
is the header's mark, an ink square with the letter in white, made with the site's other icons by
`apps/web/scripts/make-icons.mjs`. The screenshots and the feature graphic are made from the built site with
Playwright, as a reader some months in on the Indian path (al-Mabadi and levels 1 and 2 passed, on level 3 at al-Kafiya's
lesson 20; five lessons due for review; signed in, with full access, so the header shows the account's initial),
opened as in the app (`?source=android`), with the home page's film still on its first frame:
`node apps/web/scripts/make-screenshots.mjs` from the repository root after `npm run build` (it also makes the
iPhone's and the manifest's). Google Play takes up to 8 MB an image, at 9:16 or 16:9. Make them again after a visible
change.

## The steps (owner)

1. **Google Play developer account** (one-off $25) at play.google.com/console, as an organisation or a person. An
   account for an organisation needs a D-U-N-S number; a personal account opened after November 2023 must have the
   app tested by at least 12 testers for 14 days before it can go to production.
2. **Make the package** at pwabuilder.com: enter `https://thenahwi.com/en/`, choose Android → "Google Play", and set:
   - package ID `com.thenahwi.app`, app name `The Nahwi`, launcher name `The Nahwi`;
   - start URL `/en/?source=android` (the site then leaves out every payment, see below);
   - theme (status bar) and navigation colour `#ffffff`, and for dark mode `#0b1220` (since 29 December 2026 the bar is
     green: give `#0d3b29` for both in the next package; until then the site's own `theme-color` colours the status bar
     once a page is open), background `#ffffff` (the splash
     screen: the icon on white), display "standalone" (the colours of the site's header in the "Atlas" look, decisions
     2026-12-01). The icons come from the manifest (`icon-512.png`, `icon-maskable-512.png`). The app sends no
     notifications of its own (the daily reminder is a calendar file there, `components/Reminder.astro`), so there is
     no notification colour or icon to set;
   - signing key: "Create new". Keep the downloaded `signing.keystore` and its passwords somewhere safe (a password
     manager), never in the repository: without it no update can be signed.

   Done on 18 December 2026 with these settings: version 1.0.0 (code 1), notification delegation off, the key's
   alias `thenahwi`, name "The Nahwi", organisation "AQLI Soft", unit "Apps", country NL. PWABuilder leaves out the
   manifest's shortcuts (they have no icons), so the app has none.
3. **Upload** the `.aab` from the download to a new app in the Play Console (internal testing first), with Play App
   Signing on.
4. **Digital Asset Links**: `apps/web/public/.well-known/assetlinks.json` names the app and the SHA-256 fingerprints
   of its signing keys (tested in `apps/web/test/app-android.test.ts`): Google Play's app signing key (Play Console →
   Protected with Play → App signing), without which the app shows a browser bar at the top, and the upload key, from
   the package made on 18 December 2026. Both added on 18 December 2026.
5. **The listing**: paste `listing/en.md` as the default (English) and add the other eight languages under "Store
   listings"; upload the phone and tablet screenshots and the feature graphic.
6. **App content** in the Play Console: privacy policy `https://thenahwi.com/en/privacy/`; ads: none; target
   audience 13 and over (not a children's app); content rating questionnaire: reference / education, no violence;
   users interacting: yes since accounts are on (the questions and remarks under the lessons show only with
   accounts, `ACCOUNTS` in `config/site.ts`; redone on 18 December 2026, see the last section); data safety: see
   below.
7. **Test** on a phone (internal testing), then send it for review.

## Payments in the app

Google Play allows an app to take payment for digital content only through Google Play's own billing; tax-exempt
donations are excepted, and pointing readers to another way of paying is not allowed. So when the site is opened
from the app (start URL with `?source=android`, or a first page whose referrer is `android-app://`), it notes this
for the session (`sessionStorage` "nahwi-app") and hides the support button and window, every subscribe button,
the prices block, the links to the prices and refunds pages, and the terms' parts on buying full access, on Paddle and
on refunds (since 18 December 2026; `data-app="android"` on `<html>`, `data-store-hide`; `scripts/head-settings.js`,
`styles/atlas/chrome.css`, `pages/[locale]/terms-of-service.astro`; tested in `e2e/tools.spec.ts`). A reader who has access from the
website keeps it in the app by signing in. Selling inside the app later would need Google Play Billing (the Digital
Goods API in a Trusted Web Activity).

## Data safety (draft answers, from the privacy page)

Check them against `/en/privacy/` before submitting.

**Before accounts went on** (`ACCOUNTS = false`, until 18 December 2026; the first answers given): progress, tests and settings stay on the device
(`localStorage`); nothing about the reader is sent anywhere except what the reader sends through the contact form
(name, email address, message: "Personal info" and "Messages", optional, for customer support, sent on by email to
info@themantiqi.com and not kept on the site; if the form cannot send, the reader's own mail program opens) and
script errors (crash logs: "App info and performance", for app functionality, nothing about the reader). Vercel Web
Analytics is not enabled yet; once it is, page views are counted in aggregate, without cookies or IP addresses. No
account can be made, so no account-deletion link is needed yet.

**Since accounts are on** (`ACCOUNTS` in `config/site.ts`, after `supabase/nahwi-schema.sql` has run; `docs/setup-new-site.md`,
step 6; done on 18 December 2026, what was filled in is in the last section), update the Data safety form with the table below, and give Google Play the two links of the page on deleting
an account, which exists already (`[locale]/delete-account.astro`, commit be0211d): "Delete account URL"
`https://thenahwi.com/en/delete-account/`, and for deleting some data while keeping the account
`https://thenahwi.com/en/delete-account/#data`. Reporting and blocking under the lessons are there too (the same
commit; `docs/study.md`, "Questions and remarks"), so answer "users interact: yes" in the content rating. The account
is one account for The Nahwi and The Mantiqi (one Supabase project, decisions 2026-12-18): the delete page and the
privacy page say that deleting it on either site deletes it on both; the data is still collected by The Nahwi's own
developer account (AQLI Soft) and not shared with a third party, since both sites are the owner's.

| Data | Collected | Why | Notes |
| --- | --- | --- | --- |
| Email address | yes, optional | account | only with an account (one account for The Nahwi and The Mantiqi); deletable on the account page |
| Name, profile picture address | yes, optional | account | only when signing in with Google |
| App activity (test scores, steps seen, madrasa path) | yes, optional | app functionality | only with an account; otherwise it stays on the device |
| Messages (contact form: name, email, subject, message) | yes, optional | customer support | sent by email; not stored on the site |
| Crash logs / diagnostics | yes | app functionality | script errors, nothing about the reader, short-lived server log |
| Page views | counted in aggregate | analytics | Vercel Web Analytics, no cookies, no IP address stored |

Data is encrypted in transit (HTTPS); it is not shared with third parties for their own use and not sold; a reader
can ask for deletion (the account page deletes the account at once).

## In the Play Console (18 December 2026)

The app is made in the account "AQLI Soft" (The Mantiqi's; app ID 4974723689771923825, `com.thenahwi.app`, English
(US) default, free, category Education). Filled in: privacy policy `https://thenahwi.com/en/privacy/`, sign-in details
(nothing restricted), ads (none), content rating (IARC: All other app types; no user interaction while accounts are
off; content online; educational), target audience 13 and over (13–15, 16–17, 18+), Data safety (name, email address
and the message of the contact form, optional, for customer support; crash logs; collected, not shared; encrypted; no
accounts), advertising ID (no), government app (no), financial and health features (none), trader status (yes, with
the terms of service `https://thenahwi.com/en/terms-of-service/`), store settings (info@themantiqi.com,
https://thenahwi.com), the listing in nine languages (from `listing/`), the icon, the feature graphic, the seven phone
screenshots in the order of their numbers and the seven tablet screenshots for 7- and 10-inch tablets (in the order
they finished uploading; reorder them in the listing if wanted), not labelled as made with AI. The images and texts
reached the Play Console from a hidden address on the site, removed again after the upload, as for The Mantiqi.

Release 1.0.0 (1) (the `.aab` from PWABuilder, Play App Signing on, the quantum-ready signing key offered by default)
is a production release for all 178 countries and regions, with release notes in the nine languages. The signing key
(`signing.keystore`) and its passwords are in the package from PWABuilder ("The Nahwi - Google Play package.zip"):
keep them with the owner, never in the repository. Google approved it and it was published on 18 December 2026
(the entry "The Nahwi on Google Play" in `apps/web/src/config/updates.ts`).

## In the Play Console after accounts went on (18 December 2026)

Accounts went on the same day (commit 14cd21a), while release 1.0.0 (1) was in review, so the app's declarations
were redone for an app where users write and read each other's messages. The changes below were sent for review on
18 December 2026, a review of their own beside the app's (the app stays live meanwhile):

- **Data safety**: account creation methods "Username and password", "Username and other authentication" and
  "OAuth"; delete account URL `https://thenahwi.com/en/delete-account/`, delete-data URL
  `https://thenahwi.com/en/delete-account/#data`. Data types: Name, Email address and User IDs (collected, optional,
  for App functionality and Account management); App interactions (collected, optional, for App functionality);
  Other user-generated content; Crash logs. Nothing is shared. Sign in with Apple (on since 19 December 2026, shown in
  the app as on the website) needs no change to these answers: the account-creation method "OAuth" covers it, and
  Apple gives only an email address (or Apple's relay address), which is declared already.
- **Content rating**: the questionnaire redone: All other app types; users interact: yes; user content is not the
  app's main content; blocking, reporting and moderation: yes; interaction not limited to friends; online content:
  yes; educational: yes; every other question: no. Result: PEGI 3, ESRB Everyone, USK all ages, IARC 3+, each with
  the interactive element "Users Interact".
- **Terms for what users write**: Google Play's policy on user-generated content asks for terms that forbid
  objectionable content and say how reports are handled. They are the part "Questions and remarks" of the terms of
  service, `https://thenahwi.com/en/terms-of-service/#questions-and-remarks` (no tolerance for objectionable content
  or abusive users, every message read by a moderator before it appears, reported messages read again as a rule within
  24 hours, a moderator may remove a message and block its writer), linked beside the send button of the form under
  every lesson (`comments.rules`; `docs/accounts-payments.md`, "Legal pages").
