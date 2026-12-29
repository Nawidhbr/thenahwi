# The iPhone app (App Store)

The app is the website in a native frame: a Capacitor 8 app (`com.thenahwi.app`) that opens thenahwi.com in a web
view, so every change to the site is in the app at once. A new build is needed only for a change on the native side
(a plug-in, the icon, the start address). Apple does not accept a bare website, so the app adds what a website cannot
do; all of it lives in the site's code (`apps/web/src/lib/app-ios.ts` and friends) and runs only in the app. It is
built like The Mantiqi's app (`themantiqi/store/ios`), which was built on the owner's Mac and is in App Store Connect
since 19 December 2026.

**Status (20 December 2026).** Everything in the repository is ready: the Xcode project (bundle ID `com.thenahwi.app`,
team `75M6B2GXZ2`, version 1.0, build 1, Sign in with Apple and Associated Domains `applinks:thenahwi.com` in
`App.entitlements`, no export-compliance question: `ITSAppUsesNonExemptEncryption` is false), the icon and launch
screen, the offline page, the pinned plug-ins, the listing in eight App Store languages (`listing/`), the screenshots
(`screenshots/`), and revoking Apple's token when an account is deleted in the app (`api/apple-revoke.js`). Done
outside the repository: the App ID `com.thenahwi.app` in Apple Developer with Associated Domains, Push Notifications
and Sign in with Apple (20 December 2026), `com.thenahwi.app` among the shared Supabase project's Apple Client IDs,
after The Mantiqi's (20 December 2026: `com.themantiqi.web,com.themantiqi.app,com.thenahwi.app`; the website's sign-in
still answers 302 with `com.themantiqi.web`), and the redirect URL `thenahwi://auth` (18 December 2026).

**Selling: option A, chosen on 25 December 2026** (decisions 2026-12-25; "Selling in the iPhone app" below): the app
sells full access through Apple in The Mantiqi's RevenueCat project, so one subscription opens both sites, also when
bought in either iPhone app. The code is in place (`lib/app-store.ts`, `components/AppStoreDialog.astro`, the
pinned `@revenuecat/purchases-capacitor`) and The Mantiqi's webhook takes The Nahwi's products. The app sells
since The Nahwi's public Apple SDK key from RevenueCat went into **`IOS_APP.revenueCatKey`** in
`apps/web/src/config/app.ts` (25 December 2026; empty, it would show no subscribe button); it never shows Paddle or a
gift, and readers who have full access from the website keep it after signing in.

## Owner: build and submit

What is left is on the Mac, in App Store Connect and in RevenueCat. The app is to sell from its first submission
(option A, "Selling in the iPhone app" below): App Review is likely to refuse an app that unlocks full access bought on
the website while it offers no In-App Purchase itself (3.1.1 and 3.1.3(b)). A TestFlight build (steps 1–3) can be made
before the key is in; the build that is submitted (step 5) must be tested with purchases on, after the key is in the
site (the app opens the site, so no new build is needed for the key itself).

1. **The Mac.** Xcode 26 or later (Capacitor 8): on macOS Sequoia 15.6 or later Xcode 26.3 from
   developer.apple.com/download/all, on macOS Tahoe 26.6 or later the newest Xcode from the App Store; Node 22 or later;
   signed in to Xcode (Settings → Accounts) with the Apple ID of team `75M6B2GXZ2`, as for The Mantiqi.
2. **Build.** In Terminal, in a fresh copy of the repository (or after `git pull`):

   ```sh
   cd thenahwi/store/ios
   npm ci              # Capacitor and the plug-ins, at the versions in package-lock.json
   npx cap sync ios    # copies www/ and capacitor.config.json into the Xcode project, resolves the Swift packages
   npx cap open ios    # opens ios/App/App.xcodeproj in Xcode
   ```

   In Xcode, target **App** → **Signing & Capabilities**: "Automatically manage signing" on, Team: the owner's team
   (`75M6B2GXZ2`). Sign in with Apple and Associated Domains (`applinks:thenahwi.com`, `webcredentials:thenahwi.com`)
   show already (from `App.entitlements`); Xcode makes the profiles itself. Leave General → Version at 1.0 and Build at
   1 for the first upload, and raise Build by one for every later upload.
3. **Try it, then upload.** Run it on an iPhone on the cable or a simulator (the ▶ button): it opens the study portal;
   sign in with a code, a password, Google and Apple (also "Hide My Email"); turn the reminder on; tap a thenahwi.com
   link in Notes (it should open the app); flight mode after the first start (the course opens offline); delete a test
   account that signed in with Apple (afterwards the app is gone from Settings → your name → Sign in with Apple, once
   the key of "Before sending it for review" is set). Then: destination **Any iOS Device (arm64)** → **Product →
   Archive** → in the Organizer **Distribute App → App Store Connect → Upload** (defaults). The build shows in App Store
   Connect → TestFlight after about 15 minutes of processing; test it there on a phone too.
4. **App Store Connect → Apps → + → New App**: platform iOS, name **The Nahwi**, primary language **English (U.K.)**
   (as The Mantiqi), bundle ID **com.thenahwi.app** (in the list since the App ID exists), SKU **thenahwi-ios**, user
   access Full. Then fill in, as for The Mantiqi on 19 December 2026:

   **Status on 25 December 2026**: the app exists (Apple ID 6852164346), and App Information (subtitle, Education +
   Reference, content rights, age rating: the questionnaire came out at **4+**, not 13+), the nine localizations
   (English (U.K.) primary, English (U.S.), Dutch, Arabic, Urdu, Turkish, Indonesian, Russian, French), App Privacy
   (the URL in every language, the data types below, published), Pricing and Availability (free, 174 countries, not
   China mainland), and version 1.0's texts in every language with the 1206×2622 iPhone shots (used for every size and
   language) and the 13" iPad shots are done. RevenueCat is set up and the key is in the code ("Selling in the iPhone app").
   Left: the build (step 3), choosing it under Build, the demo account and
   the contact details under App Review Information, a review screenshot for each subscription, and Submit.
   - **App Information**: subtitle from `listing/en.md`; category **Education**, secondary **Reference**; content
     rights: "Yes, it contains third-party content, and I have the rights" (public-domain prints, licensed photos);
     age rating questionnaire: user-generated content **yes** (moderated before it appears, with reporting and
     blocking), every other question no (no violence, mature themes, gambling, contests, or web browsing outside the
     site); expect 13+, as The Mantiqi got. Add the localizations Dutch, Arabic, Urdu, Turkish, Indonesian, Russian,
     French (France) (and English (U.S.) and French (Canada) with the same texts if wanted); the App Store has no
     Persian, so Persian readers see the English page while the app itself is in Persian.
   - **App Privacy**: privacy policy URL `https://thenahwi.com/<code>/privacy/` in every language; then the data types
     in "App Privacy" below (they mirror Google Play's Data safety in `store/android/README.md`), and Publish.
   - **Pricing and Availability**: free; all countries except China mainland (it asks for a security assessment and an
     AIGC filing), as The Mantiqi.
   - **Version 1.0** (iOS App → 1.0 Prepare for Submission), in each language: promotional text, description,
     keywords, support URL and marketing URL from `listing/<code>.md`; screenshots (the "App Previews and Screenshots"
     tab shows only when the window is wide): `screenshots/iphone-1…7-*.jpg` for the 6.9" iPhone (1320×2868) and
     `screenshots/ipad-1…7-*.jpg` for the 13" iPad (2064×2752), in the order of their numbers; if App Store Connect
     offers only a smaller iPhone slot (The Mantiqi's took 1206×2622), make copies of that size on the Mac with
     `mkdir -p small && sips -z 2622 1206 iphone-*.jpg --out small/`. Copyright: `2026` and the name of the developer
     account, as on The Mantiqi's page. Build: choose 1.0 (1). Release: automatically after approval.
   - **App Review Information**: sign-in required: yes; a demo account that the owner makes on thenahwi.com (an email
     address with a password, so the reviewer can sign in without a code), **a free account without full access** (no
     subscription on either site, no code), so that the reviewer can find and try the subscriptions; contact details;
     the note for App Review below. The DAC7 information under App Compliance, if the account still asks for it (it is the developer
     account's, so once for both apps).
5. **Submit** (once purchases work in TestFlight, "Selling in the iPhone app", step 5): Add for Review → Submit. The
   subscription group and both subscriptions go into the same submission, with a review screenshot each (the App
   Store window in the app, from TestFlight): Apple reviews the first subscriptions only together with an app version.
6. **When it is approved**: tell Claude the app's number from its apps.apple.com address. It goes into `appStoreId`
   in `config/app.ts` and `SITE.apps.appStore` in `config/site.ts`, which turns the "App Store – coming soon" button
   under every page into Apple's badge, and an entry goes into `config/updates.ts`.

## Selling in the iPhone app (option A, chosen on 25 December 2026)

On the website one subscription opens both sites (decisions 2026-12-19; `docs/accounts-payments.md`, "One
subscription for both sites"). The iPhone app sells through Apple instead, with The Nahwi's app as a second App Store
app in **The Mantiqi's RevenueCat project**: RevenueCat sends its events to The Mantiqi's webhook
(`https://themantiqi.com/api/revenuecat/`), which writes the licence into The Mantiqi's `public.licences` by the
reader's account id (the same account on both sites); The Nahwi reads it through `nahwi.mantiqi_licences()` as it reads
Paddle's, and RevenueCat gives the entitlement to the same account in both apps. So a subscription bought in either
iPhone app opens both sites and both apps. No `REVENUECAT_WEBHOOK_AUTH` or `SUPABASE_SERVICE_ROLE_KEY` in The Nahwi's
Vercel, and The Nahwi's own webhook (`api/revenuecat.js`) stays unused (it is not a destination in RevenueCat).

What the code expects (the names must match exactly):

| Where | Name |
| --- | --- |
| App Store Connect, The Nahwi's app → Monetization → Subscriptions | a group "Full access" with two auto-renewable subscriptions: "Monthly" `com.thenahwi.full.monthly` (one month, €12.00) and "Yearly" `com.thenahwi.full.yearly` (one year, €119.99) |
| RevenueCat, project "The Mantiqi" | the entitlement **`full`** (The Mantiqi's, existing), with both Nahwi products attached |
| RevenueCat, the offering | **`default`** (existing), marked as the current offering, with The Nahwi's products added to its packages **Annual** (`$rc_annual`, the yearly) and **Monthly** (`$rc_monthly`, the monthly); `lib/app-rules.js` (`packageOf`) picks them by package type ANNUAL and MONTHLY, or by those identifiers |
| RevenueCat → API keys | The Nahwi app's public Apple SDK key (`appl_…`) → `IOS_APP.revenueCatKey` in `apps/web/src/config/app.ts` |
| The Mantiqi's webhook | accepts `com.themantiqi.full.*`, `com.thenahwi.full.*`, or any product that unlocks `full` (`themantiqi/api/_revenuecat.js`, since 25 December 2026); nothing to set |

Owner's checklist:

1. **App Store Connect**, The Nahwi's app → Monetization → Subscriptions: the group "Full access" with the two
   subscriptions above, with The Mantiqi's prices (the Netherlands as the base: €12.00 a month and €119.99 a year;
   £10.00 and £99.99, $10.00 and $99.99; the other countries as Apple converts them), multiseat purchases allowed
   (decisions 2026-11-25), available in the same countries as the app, an English display name and description each,
   and a review screenshot each (the App Store window, from TestFlight). The Paid Apps agreement, the bank and tax
   forms and the Small Business Program belong to the developer account and are done already (The Mantiqi). Apple
   keeps subscription groups per app, so the two apps' subscriptions stay two products.
2. **RevenueCat**, project "The Mantiqi" → Apps → **+ New → App Store**: name "The Nahwi", bundle ID `com.thenahwi.app`,
   the In-App Purchase key that The Mantiqi's app uses (an In-App Purchase key belongs to the developer account, so the
   same .p8 with its Key ID and Issuer ID serves both apps). Products → add `com.thenahwi.full.monthly` and
   `com.thenahwi.full.yearly` for that app, attach both to the entitlement `full`, and add them to the packages Annual
   and Monthly of the offering `default` (a package holds one product per app). Done on 25 December 2026 (app
   `appfc4905441b`).
3. **The key**: RevenueCat → API keys → the new app's public Apple key (`appl_…`, public): give it to Claude for
   `IOS_APP.revenueCatKey`; with it the App Store window, the subscribe buttons and the privacy page's paragraph on
   RevenueCat (`privacy.appStore`) appear in the app. Done on 25 December 2026; the entry in `config/updates.ts`
   follows when the app is on the App Store (step 6 of "Owner: build and submit").
4. **Nothing else** in The Mantiqi's RevenueCat project: its webhook already serves every app of the project.
   Optional: RevenueCat → the app → "Apple Server Notification URL" → Reveal, and paste that address (it holds a
   secret, so the owner copies it) into App Store Connect → App Information → App Store Server Notifications →
   Production Server URL, so that renewals and refunds reach RevenueCat at once.
5. **TestFlight, with a sandbox account** (Settings → App Store → Sandbox Account on the phone; TestFlight purchases
   are free): signed in with a free account, a locked lesson's full-access button opens the App Store window, which
   says that one subscription opens The Nahwi and The Mantiqi; buy the monthly plan; the account page waits and then
   shows full access; open themantiqi.com (or The Mantiqi's app) with the same account: full access there too; in
   RevenueCat → Customers the account's id shows the purchase, and in Supabase `public.licences` has one row
   `apple:<original transaction>` with `price_id` `com.thenahwi.full.monthly`. Then "Restore purchases" on a second
   device; a reader who has full access already sees "You have full access" in the window, not the plans. Cancel in
   the sandbox settings and check that the licence keeps its end date.
6. **Submit** (step 5 above) with the subscriptions and the note below.

Mind: a reader could still pay twice by buying in both apps (two Apple products); the App Store window offers nothing
to a reader whose full access is known (`html[data-access="paid"]`), so this happens only before the account has
synced.

Option B (not chosen): a RevenueCat project of The Nahwi's own, with this repository's `api/revenuecat.js` writing
`nahwi.licences` and its secrets in The Nahwi's Vercel; an iPhone purchase would then open The Nahwi only.

## Note for App Review

Paste into App Review Information → Notes (the demo account goes in the Sign-In Information fields; it is a free
account, so that the subscriptions can be found):

> The Nahwi teaches classical Arabic grammar (sarf and nahw, morphology and syntax) as traditional madrasas teach it,
> book by book. The app is the thenahwi.com study portal in a native frame and adds what the website cannot: Sign in
> with Apple (native), Google sign-in in the system window, buying full access through In-App Purchase (any
> full-access button, such as on a locked lesson, or Account > "See full access"; monthly and yearly auto-renewable
> subscriptions, with Restore purchases; sandbox), daily review reminders as local notifications, haptics,
> home-screen shortcuts and Universal Links; once installed, the lessons work offline. An account is optional (an
> email code, a password, Google or Apple) and can be deleted in the app (Account > Delete account); deleting an
> account that used Sign in with Apple revokes Apple's token. A reader who bought full access on the website keeps it
> after signing in (3.1.3(b)); the app shows no other way to pay. The same subscription opens our sister app The
> Mantiqi (com.themantiqi.app, same developer), with the same account. Questions and remarks under the lessons are
> user content: every message is read by a moderator before it appears; every published message has "Report"; three
> reports take it off the page; a moderator can block the writer; the terms (linked beside the send button) allow no
> objectionable content or abuse. The demo account is a free account, so that the purchase can be tried.

## App Privacy (answers, from the privacy page)

They mirror Google Play's Data safety (`store/android/README.md`, "In the Play Console after accounts went on"); check
them against `/en/privacy/` before publishing. Nothing is used for tracking; nothing is sold or shared with data
brokers. The account is one account for The Nahwi and The Mantiqi (one Supabase project).

| Apple's type | Linked to the reader | Purpose | What it is |
| --- | --- | --- | --- |
| Contact info → Email address | yes | app functionality | the account (code, password, Google or Apple; Apple may hide it) |
| Contact info → Name | yes | app functionality | the name from Google or Apple, and the name given with a message |
| User content → Other user content | yes | app functionality | the questions and remarks under the lessons |
| User content → Customer support | no | customer support | the contact form, sent on by email, not stored on the site |
| Identifiers → User ID | yes | app functionality | the account's id (Supabase; RevenueCat's app user id) |
| Purchases → Purchase history | yes | app functionality | the subscription bought through Apple (RevenueCat, The Mantiqi's project) and the licence it writes |
| Usage data → Product interaction | yes | app functionality | test scores, steps seen, hearts and the madrasa path, kept with the account |
| Diagnostics → Crash data / Other diagnostic data | no | app functionality | a script error's page, message and browser name |

Add, only when it applies: **Usage data → Product interaction** (not linked, analytics) once Vercel Web Analytics is enabled for the project
(page views without cookies or IP address). The reminders are made on the phone and send nothing. Without an account
nothing leaves the phone but the error reports.

## Before sending it for review

- Comments under lessons are content from users (1.2): every published message has "Report", three reports take it
  off the page, the moderation page blocks a writer, and the terms forbid objectionable content
  (`docs/study.md`, "Questions and remarks"). The note for App Review says so.
- Deleting an account that signed in with Apple (5.1.1(v)): in the app the account page asks Apple's sheet once more
  and `api/apple-revoke.js` revokes Apple's token (ported from The Mantiqi, `docs/accounts-payments.md`). It works once
  the owner puts **`APPLE_SIGNIN_KEY_ID` and `APPLE_SIGNIN_KEY`** in The Nahwi's Vercel: the Key ID and the text of a
  Sign in with Apple key that is enabled for `com.thenahwi.app` (until then it answers 503 and the account is deleted
  all the same). A key serves the primary App ID it was made for and the App IDs grouped with it: either edit the App
  ID `com.thenahwi.app` → Sign in with Apple → "Group with an existing primary App ID" `com.themantiqi.app` and use
  The Mantiqi's key, or make a new key (Keys → +, Sign in with Apple, primary App ID `com.thenahwi.app`) and keep its
  .p8 with the owner. No Supabase secret is needed for it.
- The app's own texts (`app` in `apps/web/src/i18n/en.json`) follow the site's translation pass.

## What the app adds

| In the app | How |
| --- | --- |
| Starts in the study portal, in the reader's language | start address `/en/study/?app=start`; `scripts/head-settings.js` goes on to the language last used |
| No Paddle, no gift, no prices pages | `data-app="ios"` on `<html>`, set before paint (`global.css`) |
| Google sign-in in the system's window | `ios/App/App/WebAuthPlugin.swift` (ASWebAuthenticationSession) → `thenahwi://auth?code=…`; `lib/app-signin.ts` |
| Sign in with Apple, natively (Face ID) | `@capacitor-community/apple-sign-in` → `signInWithIdToken`; `lib/app-signin.ts` |
| Full access bought through Apple (off until `revenueCatKey` is set: "Selling in the iPhone app") | RevenueCat (`@revenuecat/purchases-capacitor`), `lib/app-store.ts`, `components/AppStoreDialog.astro`; the licence from The Mantiqi's RevenueCat webhook (option A) |
| Deleting an account that used Apple also revokes Apple's token (5.1.1(v)) | `revokeAppleInApp` in `lib/app-signin.ts`, `api/apple-revoke.js` |
| The daily reminder as a notification, with the lessons due that day | `@capacitor/local-notifications`, planned two weeks ahead (`lib/app-rules.js`) |
| "Your hearts are full again" | the same, at the moment from `heartsFullAt` (`lib/progress.js`) |
| A tap of the phone on a right or wrong answer | `@capacitor/haptics` |
| The rating window at a good moment | `@capacitor-community/in-app-review` (`noteForReview` in `lib/app-rules.js`) |
| Shortcuts on the icon: continue, tikrār, glossary | `@capawesome/capacitor-app-shortcuts` (and `SceneDelegate.swift`) |
| The page under the status bar, the clock light or dark to match the header | `viewport-fit=cover` in the app (`head-settings.js`), `global.css`, `@capacitor/status-bar` |
| thenahwi.com links open the app | Universal Links: `apps/web/public/.well-known/apple-app-site-association`, `App.entitlements` |
| Offline | the site's service worker (allowed in the web view by `WKAppBoundDomains`); `www/offline.html` when there is no copy yet |

Tests: `apps/web/test/app-ios.test.ts`, `app-rules.test.js`, `revenuecat.test.js`, `apple-revoke.test.js`, `e2e/app-ios.spec.ts` (a stand-in for
the native bridge) and part 7 and 8 of `npm run check:payments` (buying through Apple).

## What is in this folder

| Path | What |
| --- | --- |
| `package.json` | Capacitor and the plug-ins, at exact versions (the site calls them by name: keep the versions when updating, or check their methods) |
| `capacitor.config.json` | the start address, the hosts allowed in the web view, the user agent, how long the launch screen stays, the notification colour |
| `ios/App/` | the Xcode project (Swift Package Manager, no CocoaPods): `App.xcodeproj`, `App/` with the Swift files, `Info.plist`, `App.entitlements`, the launch screen (`Base.lproj/LaunchScreen.storyboard`) and `Assets.xcassets` (the icon, the launch image and its colour) |
| `www/` | `offline.html` and a fallback `index.html`; made by `scripts/make-assets.mjs` |
| `scripts/make-assets.mjs` | writes `www/`; run it from the repository root after a change to the offline text |
| `listing/<code>.md` | the App Store texts in the eight App Store languages (en, nl, ar, ur, tr, id, ru, fr; the App Store has no Persian): subtitle, promotional text, keywords, description with their lengths (with the subscription paragraph Apple asks for, 3.1.2: auto-renewal, the period, how to cancel, that it opens The Mantiqi too, and the links to the terms and the privacy page), and the URLs |
| `screenshots/` | the App Store screenshots: `iphone-*.jpg` (6.9", 1320×2868) and `ipad-*.jpg` (13", 2064×2752), seven each, made from the built site by `apps/web/scripts/make-screenshots.mjs` (`npm run build`, then `node apps/web/scripts/make-screenshots.mjs`, which also makes the Android and manifest shots) as a reader some months in (on level 3 of the Indian path, signed in with full access), opened as in the app (`?source=ios`); the sixth is al-Kafiya's lesson 20 since 25 December 2026 (before, the glossary's al-masdar); made again on 25 December 2026 |

`ios/App/App/public` and `ios/App/App/capacitor.config.json` are made by `npx cap sync ios` and are not in git.

## The look ("Atlas", since 2 December 2026)

The app has the site's look, so the parts that are the app's own follow the house style "Atlas" (white ground, a
deep green bar, green and gold; `docs/knowledge-base.md`, "House style"):

- **The icon** is the site's: the logo, a deep green square (`#0d3b29`) with the letter nūn in white, full bleed
  (iOS rounds the corners). It is made with the site's icons and favicon by `apps/web/scripts/make-icons.mjs` (from the
  repository root: `node apps/web/scripts/make-icons.mjs`), which writes `AppIcon.appiconset/AppIcon-512@2x.png`
  (1024×1024, no transparency). iOS makes the dark and tinted versions itself; the icon is dark already.
- **The launch screen** (`LaunchScreen.storyboard`, also shown for 1.5 s by `@capacitor/splash-screen`): the launch
  image `Splash.imageset` (2732×2732, shown cropped to the screen) is the mark small in the middle of the white ground,
  and in dark mode on `#0b1511` the mark as the header's bar shows it (a white square, the letter green); the colour under
  it is `SplashBackground.colorset` (white, `#0b1511` in dark mode). Both are made by `make-icons.mjs` from the tokens
  in `global.css`. `capacitor.config.json` gives the splash screen no colour of its own, so the launch screen's colour
  with its dark variant stays (the plug-in takes only one colour for both modes).
- **The web view** is white under the page (`ios.backgroundColor`), the colour of the page's ground.
- **The status bar**: the page reaches up behind it and the clock is light over the green bar, in both
  modes (`lib/app-ios.ts`, `e2e/app-ios.spec.ts`).
- **Notifications**: `LocalNotifications.iconColor` is the site's green `#14613f`. iOS itself shows a notification with
  the app's icon and does not use this colour (the plug-in uses it on Android only); it is set so the config has no
  colour of the old look.
- **The offline page** (`www/offline.html`) has the Atlas colours and the header's mark, light and dark.

After a change to the icon or the launch screen the app needs a new build (the checklist above, steps 2 and 3) and, for readers, a new version in
the App Store. iOS keeps a copy of the launch screen: on a test phone delete the app and install it again (or restart
the phone) to see a new one.
