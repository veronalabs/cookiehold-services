# Changelog

Every release, newest first. Sites pick up a release within a week.

## 1.24.1 (2026-12-30)

- Verify seven vendor integrations and preserve opt-out choices (#370)

## 1.24.0 (2026-12-30)

- Fix catalog metadata, broken URLs, lifetimes, and housekeeping (#368)
- Update non-WordPress service recipes (#367)
- Update WordPress-backed service recipes (batch B) (#366)
- Update WordPress-backed service recipes (batch A) (#365)
- Fix matchers, regional hosts, essential checkout services, and retirements (#364)
- Update schema storage/cookie regex and fix common catalog services (#363)

## 1.23.0 (2026-12-29)

- Add 92 service logos (Wave 4: DOM, press/docs, Wikimedia, open packs) (#111)
- Add 159 service logos (Wave 3: verified official vendor marks) (#110)
- Add 74 service logos (Wave 2: open icon sets, WordPress.org plugins, official marks) (#109)

## 1.22.1 (2026-12-29)

- Add 90 service logos from open icon sets, WordPress.org plugins, and official brand marks (#107)

## 1.22.0 (2026-12-29)

- Add consent-aware WP Statistics service entry (#105)

## 1.21.0 (2026-12-25)

- Translate 238 common Open Cookie Database descriptions in all 8 locales (#101)

## 1.20.0 (2026-12-24)

- 165 new verified services across five themed batches (#94, #95, #96, #97,
  #98), bringing the catalog from 796 to 961 services, with full machine
  translations across all eight languages (`ar`, `de`, `es`, `fr`, `it`,
  `nl`, `pl`, `pt`) and 31 new 2-decimal CC0 logos from Simple Icons and
  gilbarbara/logos (319 logos).
- Essential infrastructure (#94): 30 Essential services covering global and
  regional payment gateways and subscription billing (Airwallex, Bolt
  Checkout, Chargebee, Cybersource, dLocal, FastSpring, HiPay, Moneris,
  Nuvei, Payrexx, Paysafe, Recurly, Verifone, Viva.com, Worldpay, Yoco),
  pickup maps and shipping protection (Boxtal, Route), anti-bot and fraud
  defense (Akamai Bot Manager, DataDome, Forter, HUMAN Security, Imperva,
  Riskified, Signifyd), and authentication and asset CDNs (Cloudimage,
  Filestack, Microsoft Entra ID, Okta, Stytch), plus 3 Functional
  order-tracking widgets (17TRACK, AfterShip, ParcelPanel).
- Statistics, RUM, feature flags and CDPs (#95): 33 Statistics entries
  covering A/B testing and feature flags (ABlyft, Adobe Target, Flagsmith,
  GrowthBook, SiteSpect, Split, Statsig), RUM and error monitoring
  (Airbrake, AppDynamics, Azure Application Insights, Blue Triangle,
  DebugBear, Grafana Faro, Honeybadger, SpeedCurve, Splunk RUM, TrackJS),
  CDPs and attribution (BlueConic, Commanders Act, JENTIS, mParticle,
  Northbeam, Stape, Triple Whale, Zeotap), and product/publisher analytics
  (Countly, Glassbox, INFOnline, Marfeel, OpenPanel, Piano Composer,
  Qualaroo, Sprig).
- Functional widgets, chat, booking and comments (#96): 33 Functional
  entries covering live chat, helpdesk and onboarding (3CX Live Chat,
  Chameleon, Kustomer, LiveAgent, Manychat, UserGuiding), scheduling and
  healthcare/hospitality booking (Booksy, Chili Piper, Doctolib, Jane App,
  SimplePractice, Toast, Tock, Vagaro), surveys, calculators and forms
  (Alchemer, Calconic, Interact, Outgrow, Tripetto, Typebot), comments and
  communities (Circle, FastComments, giscus, Hyvor Talk, OpenWeb, Viafoura),
  and search, translation, status and IDX (Atlassian Statuspage, Bablic,
  Better Stack, Constructor, ConveyThis, Coveo, IDX Broker).
- External media, reviews and non-TCF marketing growth (#97): 21 Media
  entries covering maps and weather (HERE Maps, meteoblue, TomTom Maps,
  Waze, Windy), finance, BI, code and 3D embeds (CoinGecko, Microsoft 365
  embeds, Power BI, Spline, StackBlitz, TradingView), video and audio
  (BeyondWords, ElevenLabs Audio Native, Kick, Odysee, Spotlightr), and
  review/trustmark badges (Capterra, Clutch, G2, TrustedSite, Yelp), plus
  12 Marketing entries for affiliates, loyalty, email and B2B growth
  (Bloomreach Engagement, Eloqua, Gleam, Growave, Partnerize, PartnerStack,
  Refersion, Sailthru, Smile.io, Spotify Ad Analytics, Swym, Warmly).
- Regional payments, ATS, ticketing, media and analytics (#98): 7 Essential
  entries (BitPay, EBANX, Fingerprint, NOWPayments, Paydock, PayHere,
  Satispay), 10 Functional entries (Appointlet, Breezy HR, Humanitix,
  JazzHR, Koalendar, pretix, Retently, SmartRecruiters, Teamtailor, Tito),
  10 Media entries (Amazon Music, Behance, iHeartRadio, Junip, Mentimeter,
  Observable, Okendo, Pitch, PowerReviews, TIDAL), and 6 Statistics and
  Marketing entries (Demandbase, Dreamdata, Factors.ai, Snitcher,
  TelemetryDeck, Travelpayouts).

## 1.19.0 (2026-12-24)

- Translations now include optional `provider` (for the generic
  `"This website"` provider on seven self-hosted services), `country`
  (all 620 services with a `dataCountry`) and `lifetimes` (all 101
  non-standard cookie durations) across all eight languages (`ar`, `de`,
  `es`, `fr`, `it`, `nl`, `pl`, `pt`), while remaining backwards-compatible
  with Format 1 clients (#90, #63, #64, #57).
- 285 of 288 one-colour SVG logos were optimized to 2-decimal precision on
  their 24×24 viewBoxes, cutting `dist/logos.json` from 292 KB to 208 KB
  raw (-29%) and 114.5 KB to 78.6 KB gzip (-31%) (#91).
- Added a monthly report-only catalog audit script (`npm run audit:catalog`)
  and GitHub Actions workflow using `lychee` to track aging verification
  dates and broken privacy policy links (#92, #87).

## 1.18.1 (2026-12-23)

- Cal.com's inline rules no longer match SavvyCal snippets (#84).
- All eight languages now cover all 796 services and every cookie
  description, filling Google Customer Reviews, OpenFreeMap and nine cookie
  entries across German, Spanish, French, Italian, Dutch, Polish and
  Portuguese (#84).
- Open Cookie Database refreshed to commit `f4c74cb` (2,301 cookies, +23),
  Landbot iframe embeds now show a consent placeholder, and 34 cookie
  lifetimes across 25 services were normalized so more durations translate
  automatically (#88, #57).
- Validator guardrails now reject duplicate inline patterns and WordPress
  handles, cross-service inline substring collisions, uncredited logos in
  `CREDITS.md`, and wildcard/dynamic WordPress, WooCommerce and Cloudflare
  shared cookie patterns (#83, #79, #84). Releases also enforce complete
  translations across every language (`npm run check:i18n`).

## 1.18.0 (2026-12-23)

- 135 new services across four themed batches (#76, #77, #80, #81),
  bringing the catalog to 796 services, with machine translations in all
  eight languages and 28 new CC0 logos from Simple Icons (288 logos).
- Checkout, pickup maps, donations, auth, captchas and image CDNs (#76):
  31 Essential entries (Revolut Pay, GoCardless, BlueSnap, Global Payments,
  Datatrans, wallee, Trustly, NMI, Helcim, Eway, Payfast, Xendit, Omise,
  Paytm, Mondial Relay, Colissimo, bpost, PostNord, Zeffy, GoFundMe, Auth0,
  Clerk, GeeTest, MTCaptcha, Arkose Labs, Optimole, Easy IO, imgix,
  ImageKit, Uploadcare and Sirv), plus Payfast's separate MoreTyme pay-later
  widget in Marketing.
- Media and interactive embeds (#77): 35 External media entries covering
  design and whiteboards (Figma, Miro, Airtable, Prezi, Genially, Padlet,
  LottieFiles), charts and flipbooks (Flourish, Datawrapper, Infogram,
  Tableau Public, Google Data Studio / Looker Studio, Flipsnack, Heyzine,
  FlipHTML5), audio and podcasts (Deezer, Transistor, Castos, Simplecast,
  Acast, Megaphone, Audiomack), video and code embeds (SproutVideo,
  Kaltura, Vidalytics, Gumlet, Dacast, CodeSandbox, JSFiddle) and maps,
  events and GIFs (AllTrails, Wikiloc, Outdooractive, Bandsintown,
  Songkick, Tenor).
- Forms, booking, job boards and feedback (#80): 33 Functional entries
  covering forms and quizzes (Fillout, Paperform, 123FormBuilder, VideoAsk,
  involve.me, Riddle, Opinion Stage), scheduling and ticketing (SavvyCal,
  OnceHub, Cliniko, Ticket Tailor, Luma), hospitality and tours (Resy,
  TheFork, SevenRooms, GloriaFood, Cloudbeds, Bókun, Rezdy), embedded ATS
  job boards (Greenhouse, Lever, Workable, BambooHR, Ashby, Recruitee,
  Personio) and feedback, changelogs and live polls (Beamer, Canny,
  Headway, Featurebase, Userback, Marker.io, Slido).
- Chat, reviews, analytics, search and marketing (#81): 35 entries
  covering AI/live chat and call tracking (Voiceflow, Ada, Zoho Desk,
  Front, Landbot, Trengo, Nimbata), reviews and social feeds
  (Testimonial.to, SociableKIT, Taggbox, Flockler, Walls.io, Common Ninja,
  Shopper Approved), analytics and monitoring (Pirsch Analytics,
  GoatCounter, Swetrix, Cabin Analytics, Rollbar, Raygun, OpenReplay),
  site search and product tours (Klevu, Clerk.io, Nosto, AddSearch,
  Luigi's Box, Userpilot, Stonly) and newsletters, affiliate and B2B
  tracking (beehiiv, Substack, Flodesk, Webgains, Tapfiliate, Rewardful,
  RB2B).
- WordPress plugin hints now allow mixed-case main PHP filenames while
  keeping the plugin slug lowercase (#75, #9), adding verified hints for
  Zoho Forms, Pinterest embeds, Google Maps, OpenStreetMap, Statcounter,
  iHomefinder, Ko-fi, WiserNotify, ADCELL and Wolfram Cloud.

## 1.17.0 (2026-12-16)

- Pay-later promos that have their own script wait for a yes to
  Marketing (#73, #62). The "pay in 4" line under a price is an ad for a
  way to pay, and it ran before a choice and after Reject inside the
  checkout entry. Tabby, Sezzle, Paymob, PayU, Walley and Qliro now each
  have a "pay-later offers" entry in Marketing; their checkout stays
  Essential. Kueski, Atome and Addi load only their promo on the shop, so
  each is now Marketing as a whole.
- Klarna, Afterpay, Affirm, Tamara and Postpay stay Essential: their promo
  and checkout come from one script, so holding it would break payment.
  Their promo lines still show before a choice and after Reject.
- 19 checkout services, Essential so the buyer can always pay: Culqi,
  Clip, Getnet, AmwalPay, Midtrans, Toss Payments, KG INICIS, HitPay,
  Windcave, Svea Checkout, Qliro Checkout, Walley Checkout, Dintero,
  Worldline Global Online Pay, Unzer, easypay and tatrapay+, and the FOXPOST
  and DPD pickup maps. 661 services.
- 23 logos for local payment and delivery services, from Simple Icons and
  the brands' own press kits. Brands whose terms don't allow it keep their
  initials.

## 1.16.1 (2026-12-15)

- Google Calendar, Loom and Kuula hold their embedded pages only as
  frames (#71). Their page addresses also matched links inside a site's own
  scripts, so a script that only built an "open in Calendar" link waited for
  a yes to External media.
- Meta Pixel no longer claims Facebook's SDK loader in languages
  facebook-embed doesn't list, such as `fr_CA`: the loader is External
  media, and the pixel snippet is still Marketing.
- Snowplow's tracker loaded from jsDelivr is held as Statistics instead of
  passing as the CDN. A versioned address needs a plugin that reads `@` as
  a boundary (veronalabs/cookiehold#486).

## 1.16.0 (2026-12-12)

- 160 new services (#70), from the countries the picker now covers and from
  the tools sites worldwide run most. 634 services.
- Checkout first. A gateway that loads on ordinary pages could wait for a
  yes to Marketing after a scan, and the buyer couldn't pay. Payments and
  pay-later in Latin America, Africa, Türkiye, India, Japan and Europe
  (Mercado Pago, PayU, Paystack, iyzico, PhonePe, KOMOJU, Przelewy24, Vipps
  MobilePay, SumUp and more), pickup-point maps (InPost, Packeta, Sameday,
  GLS, BOX NOW), the Sift fraud check and donation forms (Fundraise Up,
  Givebutter) are Essential. Mercado Pago's own tracking script, melidata,
  has its own entry and is Statistics.
- Local trackers and widgets: NAVER, Kakao, LINE, LY Ads (Yahoo! JAPAN),
  Kwai, Cốc Cốc, Skroutz, BestPrice, Heureka, Sklik, GLAMI, Árukereső,
  Barion and Japanese affiliate tags are Marketing; LiveInternet and TOPlist
  Statistics; Zalo, Channel Talk, VLibras and Nagich Functional.
- Worldwide: Vercel Analytics, BugSnag, Siteimprove, RudderStack and
  LaunchDarkly are Statistics; Wunderkind, Sleeknote, Wisepops and Moosend
  Marketing; Bitrix24, Gorgias, Chatwoot, Patreon, Eventbrite and booking
  tools Functional; POWR, EmbedSocial, SnapWidget and Streamable External
  media.
- 12 entries match addresses they missed, each confirmed on the vendor's
  pages: Google Maps on eight more country hosts, HubSpot, Gemius,
  ShareThis, Meta Pixel, Marketo, ShortPixel, WordPress.com, Mailchimp,
  HighLevel, Vimeo and Jetpack Stats. Mailchimp lists its three campaign
  cookies (#56).
- Nine entries match script names they missed, because a path pattern only
  matches up to a boundary: Datadog RUM, GetResponse, Google Calendar,
  Juicer, Kuula, Loom, Rumble, Tripadvisor and VideoPress.
- The new services have texts in German, Spanish, French, Italian, Dutch,
  Polish, Portuguese and Arabic.

## 1.15.1 (2026-11-22)

- Popup Maker is Essential (#67). Its `pum-*` cookie only remembers that a
  visitor closed a popup; held for consent, the closed popup came back on
  every page before a choice and after Reject. Plugins never loosen a
  downloaded list, so sites get this with the next plugin release, and a
  site that already lists Popup Maker keeps its own category.

## 1.15.0 (2026-11-16)

- 47 new services that WordPress sites in Germany, Austria, Switzerland,
  France, the Netherlands, Italy and Spain run (#65), each seen on real sites
  there. Push, newsletter and affiliate tools (CleverPush, WonderPush,
  Spotler, Acumbamail, MailUp, Leadinfo, Tradedoubler, Daisycon and more) are
  Marketing; Ahrefs, ShinyStat and Wysistat Statistics; Eye-Able, Ally,
  ReadSpeaker, Shore, Regiondo and HelloAsso's donation forms Functional;
  review widgets (Société des Avis Garantis, Avis Vérifiés, Feedaty, Kiyoh,
  Feedback Company, WebwinkelKeur, Revi) External media, like Trustpilot.
  Payment forms and widgets (Payplug, Alma, Buckaroo, MultiSafepay, Pay.nl,
  Nexi XPay, Fabrick, Scalapay, seQura, PAYONE) are Essential. 474 services.
- Mailchimp's embedded sign-up form is now held: its validation script and
  stylesheet, and the inline snippet with them, so the snippet can't take
  the page's jQuery away while it waits. Until now only Mailchimp's site
  tracking was matched.
- 19 other entries match hosts they missed, each confirmed on the vendor's
  pages: Google Maps on the Google hosts of all seven countries, AdSense,
  Dailymotion, accessiBe, ActiveCampaign, Taboola, HubSpot, Piano, Campaign
  Monitor, Awin, unpkg, GetResponse, JW Player, Outbrain, Microsoft UET,
  Adobe, X and Matomo Cloud.
- The new services have texts in German, Spanish, French, Italian, Dutch,
  Polish, Portuguese and Arabic.

## 1.14.0 (2026-11-14)

- 26 new services that sites in Saudi Arabia, the Gulf and Egypt run (#60).
  Pay-later and payment scripts that load on ordinary pages (Tamara, Tabby,
  Postpay, Checkout.com, Apple Pay on the web) and ten checkout gateways
  (Paymob, MyFatoorah, Moyasar, HyperPay, PayTabs, ClickPay, Tap Payments,
  Geidea, Telr, Amazon Payment Services) are Essential, like Klarna and
  Afterpay; the scan now names them instead of reporting an unknown script.
  Insider, MoEngage, CleverTap, WebEngage and Admitad are Marketing; Botpress
  and respond.io Functional; Muslim Pro, IslamicFinder and Snapchat embeds
  External media. 427 services.
- A WhatsApp chat button entry names Joinchat, Click to Chat, Social Chat,
  WP Chat App and OneClick Chat to Order. It holds no script: these plugins
  load nothing from WhatsApp until a visitor clicks, so the button keeps
  working before a choice.
- Arabic texts for every service and its cookies (`i18n/ar.json`), so an
  Arabic site's preferences window describes each service in Arabic. The new
  services also get German, Spanish, French, Italian, Dutch, Polish and
  Portuguese.

## 1.13.1 (2026-11-13)

- OpenFreeMap, a new Media service (#58). WP Maps and MapPress draw their
  Leaflet maps from it by default, and its tiles loaded before any choice.
  CookieHold holds a map plugin's own script with the tile server its map
  draws from, so it can only hold one the list names. 401 services.

## 1.13.0 (2026-11-13)

- Google Customer Reviews, a new Marketing service (#53). Google for
  WooCommerce loads its store widget and survey opt-in from an inline loader;
  three inline matches now hold both until a yes, and its hosts cover Google's
  own snippets. 400 services.
- WP Go Maps' main script (`wpgmza`) now waits with Google Maps (#54). Its
  settings name Google's addresses and were held while the script ran without
  them, so a map never drew after a yes. Held together, they run in order and
  its own retry draws the map, on Google and OpenStreetMap alike.
- Meta Pixel's `FacebookSignal.initPixel(` script waits with the pixel (#52).
  Run before the pixel, it found no `fbq`, so Meta Pixel for WordPress sent no
  page view after a yes.

## 1.12.1 (2026-11-10)

- Logos for 50 more services, so 222 of the 399 have one (the rest show their
  initials). They come from Simple Icons and gilbarbara/logos, or from each
  brand's own press kit where its terms allow it to be shown; see CREDITS.md.
  Brands whose terms require a licence for their logo, such as Adobe, Amazon,
  Microsoft, LinkedIn, Salesforce and Canva, keep their initials.

## 1.12.0 (2026-11-10)

- 184 new services, from 215 to 399: chat and support (15), email, automation
  and pop-ups (25), embeds and social (39, eight of them providers WordPress
  embeds itself), maps, forms, booking and site tools (21), analytics, testing
  and monitoring (28), commerce, reviews, payments, affiliate, ads and push (44),
  and services common in Germany, Austria and Switzerland (12). Each has machine
  translations in seven languages; 58 have a logo.
- A new list in `match`, `frames`: page addresses that count only when a frame
  shows them, such as a booking or form page. A site's own script that merely
  links to such a page now runs, where a host pattern held it. Calendly and
  Google Maps use it, and so do the new booking and form services.
- 49 more WordPress plugins are named, each made to add one service, and four
  plugins' tracking scripts (Reddit, Snapchat, TikTok, Klaviyo) wait for consent
  with their service instead of running into a missing function.
- AdRoll, Quantcast, Marketo, Account Engagement and ScorecardResearch join
  `common`: tag managers often add them.
- bookingkit no longer cites a third party's repository.

## 1.11.1 (2026-11-07)

- PixelYourSite's `sessionStorage` key, which keeps the referrer the visit came
  from, is named, so it is held until a yes and cleared on a no.

## 1.11.0 (2026-11-07)

- PixelYourSite joins the list, under Marketing, and joins `common`. Its plugin
  writes a visitor ID, the traffic source, the landing page and campaign tags to
  first-party cookies before any choice. The cookies are named, so a consent tool
  can hold them and delete them on a no. No host names it: it runs on the site.

## 1.10.0 (2026-11-07)

- Burst Statistics, SlimStat Analytics, Koko Analytics and Independent Analytics
  join the list, under Statistics. Each runs on the site's own server, so no host
  names them: Burst and SlimStat are matched by their script handles, Koko,
  Independent Analytics and SlimStat by what they print in the page. Their data
  stays on the site, so the banner doesn't say it may leave the EU.
- YouTube, Vimeo and Google Maps join `common`. A page builder can load them from
  a script, so a widget added after a site's last scan had no rule on the page and
  loaded before any choice.

## 1.9.0 (2026-11-07)

- YouTube also matches `youtube.com/watch`, `youtu.be` and
  `youtube.com/player_api`, and Vimeo matches `vimeo.com/*`: one path segment
  or more, never the home page. WordPress's `[video]` shortcode takes these
  page addresses, and its player loads from them.
- WooCommerce order attribution joins `common`. It has no hosts, only cookies,
  so a scanned site that doesn't list it lost the rule and `sbjs_*` was set
  before any choice.
- Meta Pixel lists the paid PixelYourSite's plugin file.

## 1.8.0 (2026-11-07)

- Meta Pixel also waits on `fbq('track` and `fbq("track` in inline code, so a
  plugin that prints its pixel calls apart from the base code is held with it.
- Libsyn also matches `traffic.libsyn.com`, where episode files are served from.
- `wordpress.handles` may end in `*` to name a prefix, with at least six
  characters before it. Google Analytics uses `google_gtagjs*` and Google Ads
  `google_gtagjs-AW-*`, for Site Kit's Google tag gateway, which serves the tag
  from the site's own domain. Older plugins read the `*` as a character.

## 1.7.0 (2026-11-06)

- Add optional service-page guidance: 98 sourced English setup notes and
  caveats for 86 services, with note-level verification dates and revisions.
  The separate `dist/guidance/` bundle is a website build input and is not
  listed in the plugin's download manifest.
- Review all 210 service entries and apply supported corrections to 140,
  including cookie durations, storage identifiers, provider information and
  processing locations. Preserve permanent IDs and runtime format 1; add
  the narrow PayPal SDK v6 core path alongside existing detection.
- Add guidance validation, regression checks and pinned-release website
  import documentation. Record evidence and unresolved findings in the
  review ledger; this release does not certify every catalog fact or
  WordPress integration.
- Remove the unsupported Tag Manager consent claim from existing languages
  and remove stale Smartlook cookie translations so the corrected source
  text can be used. No new translations are generated.

## 1.6.0 (2026-11-05)

- Cloudflare Web Analytics joins `common.json`, because Cloudflare's automatic
  setup adds its beacon after the site has sent the page (#30).

## 1.5.0 (2026-11-04)

- HubSpot forms and chat, Functional, with machine translations in seven
  languages (#28).
- A host pattern's path may hold a `*` segment, standing for exactly one
  non-empty segment. Facebook embeds use it, so the Facebook SDK is External
  media in every language, not only the ten listed (#28).
- Point at the new veronalabs home (#27)
- Rename to CookieHold (#26)

## 1.4.0 (2026-11-01)

- 101 new services, each checked against the vendor's own pages, with machine
  translations in seven languages and 38 new logos (#7):
  - Chat, forms and scheduling: Help Scout Beacon, Zoho SalesIQ, Smartsupp,
    HelpCrunch, Re:amaze, Chatbase, Jotform, Tally, Pipedrive, HighLevel,
    Acuity Scheduling, Microsoft Bookings, TidyCal, YouCanBookMe, Google
    Calendar, OpenTable and Booking.com (#15, #16).
  - Reviews, marketing and push: Trustpilot, Trustpilot review invitations,
    Trusted Shops, OptinMonster, OneSignal, Mailjet, Leadfeeder, AddToAny,
    ChatGPT Ads and Kliken (#17).
  - Statistics, commerce, accessibility and widgets: Contentsquare, Zoho
    PageSense, Usermaven, Rybbit, Shopify Buy Button, UserWay, accessiBe,
    Elfsight, Jetpack Comments and The Trade Desk (#18).
  - Embeds: Apple Podcasts, LinkedIn embeds, Discord, TED, Issuu, Yumpu, Imgur,
    Unsplash, Matterport, Sketchfab, Strava, Libsyn, Audioboom, Mapbox, Google
    Translate and Google Trends (#19, #20).
  - Known by their cookies: Wordfence (Essential) and Popup Maker. Library
    CDNs, named but never held back (Essential): jsDelivr, cdnjs, UNPKG,
    BootstrapCDN, jQuery CDN, Google Hosted Libraries, WordPress.org and
    Jetpack Site Accelerator (#21).
  - More marketing, visitor tracking and translation: ConvertBox,
    FirstPromoter, TradeTracker, Stay22, Klook, Encharge, Zoho Marketing
    Automation, SalesViewer, Fraud Blocker, Microanalytics, VisitorTracking,
    Visable Website Leads (wlw) and GTranslate (#22).
  - More embeds, chat and booking: XING, Senja, Kuula, CloudPano, Heyflow,
    Instatus, Superchat, Bookeo, bookingkit, Eversports, Momoyoga, Phorest,
    Planity and Eventfrog (#23).
  - Kustom Checkout (Essential), Mux, Zoho Campaigns, VEGA, Found.ee, MyFonts,
    ShortPixel CDN and WPMU DEV CDN (Essential), Wikimedia Commons, Wix Media
    and Reddit embeds (#24).
- WordPress plugins and their script handles for 17 services, and the image
  and tile hosts feed and map plugins load: `cdninstagram.com`, `fbcdn.net`,
  `pbs.twimg.com` and `tile.openstreetmap.org` (#14).
- LinkedIn Insight Tag: `bcookie` is no longer marked HttpOnly. Pinterest's
  embed entry is now named "Pinterest embeds" (#24).

## 1.3.0 (2026-10-31)

- 33 new services, each checked against the vendor's own pages, with machine
  translations in seven languages and 17 new logos (#7):
  - Statistics and marketing: Matomo, Matomo Tag Manager, Piwik PRO,
    etracker Analytics, Metricool, VG WORT, Brevo, MailerLite, GetResponse,
    Kit and CleverReach (#8).
  - Features, payments and fonts: Awin, CleanTalk Anti-Spam (Essential),
    Cal.com, Lime Connect (Userlike), Zoho Bookings, Zoho Forms, Klarna
    (Essential), Paddle (Essential), Paddle Retain, Adobe Fonts, Font Awesome
    and Bunny Fonts (#10).
  - Embeds and widgets: Bunny Stream, Apple Music, Flickr, Loom, komoot,
    Pinterest embeds, Podigee, GetYourGuide, ProvenExpert and Trustindex (#11).
- `common.json`, built into `services.json` as `common`: 25 trackers that tag
  managers and plugins often add by JavaScript, which a consent tool can keep
  on every page (#12).

## 1.2.0 (2026-10-30)

- Google Fonts (Functional): `fonts.googleapis.com` and `fonts.gstatic.com`,
  with its logo and translations (#5).

## 1.1.1 (2026-10-28)

- Jetpack Stats logo, from Automattic's Jetpack brand kit.

## 1.1.0 (2026-10-28)

- One-colour logos for 56 services, in the new `logos.json` (#2).
- Shorter first sentences for Google Ads, PayPal marketing, Segment,
  WooCommerce order attribution and Yandex Metrica, so each fits a service
  card; a purpose's first sentence is now checked to fit.

## 1.0.0 (2026-10-27)

- First release.
