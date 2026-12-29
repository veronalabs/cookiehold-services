# Credits

The list itself is GPL-3.0 (see [LICENSE](LICENSE)). It includes or draws on
these works, under their own licences.

## Open Cookie Database

`cookies/open-cookie-database.json` and the `cookies.json` built from it are a
converted copy of the Open Cookie Database.

- Source: https://github.com/jkwakman/Open-Cookie-Database, at the commit in
  `cookies/source.json`
- Copyright the Open Cookie Database contributors
- Licensed under the Apache License, Version 2.0 (see
  [cookies/LICENSE](cookies/LICENSE))
- Changes: the columns were reduced to name, wildcard, category, platform,
  retention and description; categories were mapped to this list's
  (Functional, Security and Necessary to essential, Personalization to
  functional, Analytics to statistics, Marketing to marketing); whitespace
  was collapsed; rows without a name and repeated name and platform pairs
  were dropped; rows were sorted by name. See `scripts/convert-cookies.mjs`.

Some services' cookie lifetimes also come from it, where the vendor's own
pages give none. Their `sources` link to it.

## webappanalyzer

https://github.com/enthec/webappanalyzer, GPL-3.0. A starting point for drafting
new services, which are then checked against the vendor's own pages before
they are added.

## WhoTracks.me

https://github.com/whotracksme, statistics under CC BY 4.0. Used only to decide
which services to check first, by how common they are. No tracker data from
WhoTracks.me is copied into this list.

## Logos

`logos/` and the `logos.json` built from it hold one-colour logos. Brand
names and logos are trademarks of their owners. They are here only to show
which service is which, and no endorsement is implied. Every logo was made one
colour and fitted to a 24×24 grid; see each source below.

### Simple Icons

https://github.com/simple-icons/simple-icons, version 16.42.0, CC0-1.0. For a
product of a larger brand (Meta Pixel, Cloudflare Turnstile, Zendesk Chat,
Acuity Scheduling),
the brand's own icon.

acuity-scheduling (`squarespace`), adroll (`adroll`), adyen (`adyen`),
afterpay (`afterpay`), aftership (`aftership`), airbrake (`airbrake`), airtable (`airtable`), akamai-bot-manager (`akamai`), akamai-mpulse (`akamai`), algolia (`algolia`),
alltrails (`alltrails`), ally (`elementor`), apple-mapkit (`apple`), apple-music (`applemusic`),
apple-pay (`applepay`), apple-podcasts (`applepodcasts`), apple-sign-in (`apple`), arcgis (`arcgis`),
atlassian-statuspage (`statuspage`), audioboom (`audioboom`), audiomack (`audiomack`), auth0 (`auth0`), baidu-tongji (`baidu`),
bandcamp (`bandcamp`), bandsintown (`bandsintown`), behance (`behance`), better-stack (`betterstack`),
bluesky (`bluesky`), bokun (`tripadvisor`), booking-com (`bookingdotcom`),
bootstrapcdn (`bootstrap`), braintree (`braintree`), brevo (`brevo`),
bunny-fonts (`bunnydotnet`), bunny-stream (`bunnydotnet`),
buy-me-a-coffee (`buymeacoffee`), cal-com (`caldotcom`),
calendly (`calendly`), campaign-monitor (`campaignmonitor`), carto (`carto`),
cdnjs (`cloudflare`), chatwoot (`chatwoot`), clerk (`clerk`), cloudflare-stream (`cloudflare`),
cloudflare-turnstile (`cloudflare`), cloudflare-web-analytics (`cloudflare`),
cloudinary (`cloudinary`), cloudup (`automattic`), codesandbox (`codesandbox`), conekta (`conekta`), crowdsignal (`automattic`), dailymotion (`dailymotion`),
datadog-rum (`datadog`), deezer (`deezer`), discord-widget (`discord`), disqus (`disqus`),
dpd-sk (`dpd`), dynatrace (`dynatrace`), elevenlabs-audio-native (`elevenlabs`), emarsys (`sap`),
facebook-embed (`facebook`), fareharbor (`fareharbor`), fathom (`fathom`),
figma (`figma`), fillout (`fillout`), flickr (`flickr`), font-awesome (`fontawesome`), formstack (`formstack`),
g2 (`g2`), giphy (`giphy`), github-gist (`github`), godaddy-analytics (`godaddy`), gofundme (`gofundme`), google-ads (`googleads`),
google-adsense (`googleadsense`), google-analytics (`googleanalytics`),
google-calendar (`googlecalendar`), google-customer-reviews (`google`), google-docs (`googledocs`),
google-drive (`googledrive`), google-fonts (`googlefonts`),
google-forms (`googleforms`), google-hosted-libraries (`google`),
google-identity (`google`), google-maps (`googlemaps`),
google-pay (`googlepay`), google-tag-manager (`googletagmanager`),
google-translate (`googletranslate`), google-trends (`google`), grafana-faro (`grafana`), gravatar (`gravatar`), greenhouse (`greenhouse`),
gumroad (`gumroad`), help-scout (`helpscout`), here-maps (`here`), honeybadger (`honeybadger`), hostinger-reach (`hostinger`),
hotjar (`hotjar`), hubspot (`hubspot`), hubspot-forms (`hubspot`),
hubspot-meetings (`hubspot`), iheartradio (`iheartradio`), imgur (`imgur`), infomaniak-vod (`infomaniak`),
instagram-embed (`instagram`), instatus (`instatus`), intercom (`intercom`),
issuu (`issuu`), jquery-cdn (`jquery`), jsdelivr (`jsdelivr`), jsfiddle (`jsfiddle`),
kakao-pixel (`kakao`), kick (`kick`), kickstarter (`kickstarter`), klarna (`klarna`), klook (`klook`),
ko-fi (`kofi`), komoot (`komoot`), kueski (`kueski`), kununu (`kununu`),
kuula (`kuula`), lemon-squeezy (`lemonsqueezy`), line-social (`line`), line-tag (`line`), livechat (`livechat`),
looker-studio (`looker`), loom (`loom`), lottiefiles (`lottiefiles`), mailchimp (`mailchimp`), mapbox (`mapbox`),
maptiler (`maptiler`), matomo (`matomo`), matomo-cloud (`matomo`),
matomo-tag-manager (`matomo`), mautic (`mautic`), megaphone (`spotify`),
mercado-pago (`mercadopago`), mercado-pago-melidata (`mercadopago`), meta-pixel (`meta`), miro (`miro`), mixcloud (`mixcloud`),
mixpanel (`mixpanel`), naver-analytics (`naver`), new-relic (`newrelic`), observable (`observable`),
odysee (`odysee`), okta (`okta`), openstreetmap (`openstreetmap`), paddle (`paddle`), paddle-retain (`paddle`),
padlet (`padlet`), pagbank (`pagseguro`), parsely (`parsedotly`), patreon (`patreon`),
paypal (`paypal`), paypal-marketing (`paypal`), paysafe (`paysafe`), paytm (`paytm`), personio (`personio`), phonepe (`phonepe`),
pingdom (`pingdom`), pinterest-embed (`pinterest`),
pinterest-tag (`pinterest`), plausible (`plausibleanalytics`),
pocket-casts (`pocketcasts`), posthog (`posthog`), qualtrics (`qualtrics`),
quantcast (`quantcast`), quora-pixel (`quora`),
rakuten-advertising (`rakuten`), razorpay (`razorpay`),
reddit-embed (`reddit`), reddit-pixel (`reddit`),
reverbnation (`reverbnation`), revolut-pay (`revolut`), rollbar (`rollbar`), rumble (`rumble`), sentry (`sentry`),
shopify-buy-button (`shopify`), simple-analytics (`simpleanalytics`),
sketchfab (`sketchfab`), slideshare (`slideshare`), smugmug (`smugmug`),
snap-pixel (`snapchat`), snapchat-embed (`snapchat`), songkick (`songkick`), soundcloud (`soundcloud`),
speaker-deck (`speakerdeck`), splunk-rum (`splunk`), spotify (`spotify`), spotify-ad-analytics (`spotify`), spreaker (`spreaker`),
square (`square`), stackblitz (`stackblitz`), strava (`strava`), stripe (`stripe`), substack (`substack`), sumup (`sumup`),
surveymonkey (`surveymonkey`), tailwind-cdn (`tailwindcss`), ted (`ted`),
telegram (`telegram`), threads (`threads`), ticket-tailor (`tickettailor`), tidal (`tidal`), tiktok-embed (`tiktok`),
tiktok-pixel (`tiktok`), tomtom-maps (`tomtom`), tradingview (`tradingview`), tripadvisor (`tripadvisor`),
trusted-shops (`trustedshops`), trustpilot (`trustpilot`),
trustpilot-invitations (`trustpilot`), tumblr (`tumblr`), twitch (`twitch`),
typeform (`typeform`), umami-cloud (`umami`), unpkg (`unpkg`),
unsplash (`unsplash`), usabilla (`surveymonkey`), vercel-analytics (`vercel`), videoask (`typeform`), vimeo (`vimeo`),
viva-com (`vivawallet`), vk (`vk`), waze (`waze`), whatsapp (`whatsapp`), wikimedia-commons (`wikimediacommons`), wistia (`wistia`),
wix-media (`wix`), wolfram-cloud (`wolfram`), wordpress-org (`wordpress`),
x-embed (`x`), x-pixel (`x`), xendit (`xendit`), xing (`xing`), yelp (`yelp`), youtube (`youtube`),
zalo (`zalo`), zendesk-chat (`zendesk`), zoho-bookings (`zoho`),
zoho-campaigns (`zoho`), zoho-desk (`zoho`), zoho-forms (`zoho`),
zoho-marketing-automation (`zoho`), zoho-pagesense (`zoho`),
zoho-salesiq (`zoho`).

### gilbarbara/logos

https://github.com/gilbarbara/logos, commit d6960ed, CC0-1.0. Colours merged
into one; the reCAPTCHA logo keeps its arrows, the Drip logo its drop,
the Eventbrite logo its `e`, the BugSnag logo its frame and mark, and the
Yandex logo its `Я`, without wordmarks.

amplitude (`logos/amplitude-icon.svg`), appdynamics (`logos/appdynamics-icon.svg`), braze (`logos/braze-icon.svg`),
bugsnag (`logos/bugsnag.svg`), chargebee (`logos/chargebee-icon.svg`), customer-io (`logos/customerio-icon.svg`), drip (`logos/drip.svg`),
embedly (`logos/embedly.svg`), eventbrite (`logos/eventbrite-icon.svg`), fomo (`logos/fomo-icon.svg`),
front (`logos/frontapp.svg`), geetest (`logos/geetest-icon.svg`), getyourguide (`logos/getyourguide.svg`),
google-recaptcha (`logos/recaptcha.svg`), growthbook (`logos/growth-book-icon.svg`), heap (`logos/heap-icon.svg`),
launchdarkly (`logos/launchdarkly-icon.svg`), mailjet (`logos/mailjet-icon.svg`), mparticle (`logos/mparticle-icon.svg`), olark (`logos/olark.svg`),
onesignal (`logos/onesignal.svg`), optimizely (`logos/optimizely-icon.svg`),
rudderstack (`logos/rudderstack-icon.svg`), scribd (`logos/scribd-icon.svg`),
segment (`logos/segment-icon.svg`), speedcurve (`logos/speedcurve.svg`), split-io (`logos/harness-icon.svg`), stytch (`logos/stytch.svg`),
survicate (`logos/survicate-icon.svg`), tealium (`logos/tealium-icon.svg`),
unbounce (`logos/unbounce-icon.svg`), vwo (`logos/vwo.svg`),
woocommerce-attribution (`logos/woocommerce-icon.svg`),
wufoo (`logos/wufoo.svg`), yandex-maps (`logos/yandex-ru.svg`), yandex-metrica (`logos/yandex-ru.svg`).

### svgl

https://github.com/pheralb/svgl, commit 88467c0, MIT licence, copyright (c)
2022 Pablo Hdez. Gradients merged into one colour.

ahrefs-analytics (`static/library/ahrefs.svg`), hcaptcha (`static/library/hcaptcha.svg`), pitch (`static/library/pitch.svg`).

### thesvg

https://github.com/glincker/thesvg, commit 066b478, MIT licence, copyright (c)
2025 thesvg.org. Background containers dropped and colours merged into one.

affirm (`public/icons/affirm/mono.svg`), appcues (`public/icons/appcues/default.svg`), beehiiv (`public/icons/beehiiv/default.svg`),
constant-contact (`public/icons/constant-contact/default.svg`), datatables (`public/icons/datatables/default.svg`),
flagsmith (`public/icons/flagsmith/default.svg`), fullstory (`public/icons/fullstory/default.svg`),
openreplay (`public/icons/openreplay/default.svg`), pipedrive (`public/icons/pipedrive/default.svg`),
statsig (`public/icons/statsig/default.svg`), userpilot (`public/icons/userpilot/default.svg`).

### WordPress.org GPL plugins

Official plugin icons distributed under the GPL-2.0-or-later licence in the
WordPress.org plugin directory, made one colour.

- independent-analytics: Independent Analytics plugin icon https://plugins.svn.wordpress.org/independent-analytics/assets/icon.svg
- koko-analytics: Koko Analytics plugin icon https://plugins.svn.wordpress.org/koko-analytics/assets/icon.svg
- slimstat: SlimStat Analytics plugin icon https://plugins.svn.wordpress.org/wp-slimstat/assets/icon.svg
- wordfence: Wordfence Security plugin icon https://plugins.svn.wordpress.org/wordfence/assets/icon.svg (shield mark)
- wp-statistics: WP Statistics plugin icon https://plugins.svn.wordpress.org/wp-statistics/assets/icon.svg

### Brands' own press kits

The symbol alone where the brand has one (otherwise its short wordmark), from
the brand's own press or brand page, made one colour. Where a brand's terms
forbid changing its logo, only a one-colour file it supplies is used, as
supplied.

- ab-tasty: AB Tasty brand mark (via Wikimedia Commons
  https://commons.wikimedia.org/wiki/File:Logo_AB_Tasty.svg). The symbol from
  its logo
- ablyft: ABlyft brand mark https://ablyft.com/ (`logo-icon.svg`). The flask
  symbol from its logo
- acast: Acast brand mark https://www.acast.com/. Its wordmark; Acast has no
  separate symbol
- activecampaign: ActiveCampaign press kit https://www.activecampaign.com/brand
- airwallex: Airwallex brand mark https://www.airwallex.com/. The symbol from
  its logo
- ashby: Ashby brand mark https://www.ashbyhq.com/. Its wordmark; Ashby has no
  separate symbol
- atome: Atome media kit (linked from
  https://www.atome.sg/news/atome-names-astro-as-first-global-celebrity-brand-ambassador).
  The symbol from its logo
- aweber: AWeber press page https://www.aweber.com/press.htm. Its one-colour
  brandmark (`AW_BRANDMARK_GRAY.eps`), traced from the preview in that file
- awin: Awin brand mark https://www.awin.com/. The symbol from its logo
- bamboohr: BambooHR brand mark https://www.bamboohr.com/. The `b` and leaf
  mark from its logo
- birdeye: Birdeye press page https://birdeye.com/press/
- bookingkit: bookingkit press page https://bookingkit.com/press-page/. The
  cube from its logo
- brightcove: Brightcove branding hub https://www.brightcove.com/branding-hub.
  Its logo as supplied
- buzzsprout: Buzzsprout brand mark https://www.buzzsprout.com/. The sprout
  symbol from its logo
- capterra: Capterra brand mark https://www.capterra.com/. The arrow symbol
  from its logo
- captivate: Captivate brand mark https://www.captivate.fm/. The circular
  symbol from its logo
- castos: Castos brand mark https://castos.com/. The microphone symbol from
  its logo
- chaport: Chaport press page https://www.chaport.com/press. The symbol from
  its logo
- chatbase: Chatbase brand mark https://www.chatbase.co/. The `C` symbol from
  its logo
- checkout-com: Checkout.com brand mark https://www.checkout.com/. The symbol
  from its logo
- cj: CJ media kit https://www.cj.com/cj-media-kit. Its symbol as supplied
- cleantalk: CleanTalk press kit (linked from https://cleantalk.org/about).
  Its logo without the word ("Only logo.svg")
- cleverreach: CleverReach press page https://www.cleverreach.com/en/press/.
  Its figurative mark, as supplied
- codepen: CodePen logos page https://blog.codepen.io/documentation/logos/.
  The cube from its logo. Its 2014 post
  https://blog.codepen.io/2014/03/07/codepen-icon/ says "free to use the
  CodePen icon pretty much however you want."
- cognito-forms: Cognito Forms media kit
  https://www.cognitoforms.com/newsroom/media-kit
- comm100: Comm100 newsroom https://www.comm100.com/newsroom/. The symbol from
  its monochrome logo
- crazy-egg: Crazy Egg brand mark https://www.crazyegg.com/. The egg drop
  symbol from its logo
- crisp: Crisp brand assets, https://crisp.chat/en/about/
- criteo: Criteo brand mark https://www.criteo.com/. Its wordmark; Criteo has
  no separate symbol
- digistore24: Digistore24 press page https://www.digistore24.com/de/presse/
- dintero: Dintero marketing materials
  https://www.dintero.com/marketing-materials. Its wordmark; Dintero has no
  separate symbol
- dlocal: dLocal brand mark https://www.dlocal.com/. Its wordmark; dLocal has
  no separate symbol
- donorbox: Donorbox brand mark https://donorbox.org/. The box-and-heart
  symbol from its logo
- ecwid: Ecwid media page https://www.ecwid.com/media. The cart icon from its
  logo
- elfsight: Elfsight brand mark https://elfsight.com/. The circular symbol
  from its logo
- emailoctopus: EmailOctopus brand mark https://emailoctopus.com/. The octopus
  symbol from its logo
- eversports: Eversports press page
  https://www.eversportsmanager.com/de-AT/presse
- feefo: Feefo brand mark https://www.feefo.com/. Its short wordmark and quote
  marks
- flutterwave: Flutterwave brand mark https://flutterwave.com/. The butterfly
  symbol from its logo
- foxpost: FOXPOST brand guide
  https://foxpost.hu/uzleti-partnereknek/megjelenesi-utmutato. The fox from
  its black logo
- friendly-captcha: Friendly Captcha brand mark https://friendlycaptcha.com/.
  The smiley symbol from its logo
- getnet: Getnet brand guide
  https://www.getnet.net/br/boas-vindas/guia-digital-da-marca-getnet. Its
  black short logo, as supplied
- givebutter: Givebutter brand mark https://givebutter.com/. The smiling cube
  symbol from its logo
- gorgias: Gorgias brand mark https://www.gorgias.com/. The speech-bubble
  symbol from its logo
- inpost: InPost downloads https://inpost.pl/en/downloads. The symbol from its
  logo
- jameda: jameda press portal https://presse.jameda.de/presskits/logo. The
  symbol from its logo
- jetpack-comments, jetpack-stats, videopress, wordpress-com-cdn: Automattic brand
  materials (the Jetpack brand kit)
  https://automattic.com/press/brand-materials/. Its terms name Automattic's
  partners and editorial use; the logo is used here only to identify the
  service.
- jotform: Jotform brand assets https://www.jotform.com/. The chevron symbol
  from its logo
- judge-me: Judge.me media kit https://judge.me/media-kit. Its white symbol,
  as supplied; the kit offers it "For compact placements where Judge.me is
  already identified"
- kg-inicis: KG Inicis CI page https://www.inicis.com/intro-ci. The KG
  logotype from its one-colour CI; the page allows the logotype alone where
  space is short
- kit: Kit brand page https://kit.com/brand. Its wordmark; Kit has no separate
  symbol
- klaviyo: Klaviyo brand mark https://www.klaviyo.com/. The flag symbol from
  its logo
- komoju: KOMOJU about page https://ja.komoju.com/about-us/. Its wordmark;
  KOMOJU has no separate symbol
- loyaltylion: LoyaltyLion brand guidelines
  https://loyaltylion.com/resources/brand-guidelines. Its black icon, as
  supplied
- mailerlite: MailerLite brand assets https://www.mailerlite.com/brand-assets.
  The `lite` badge from its logo
- midtrans: Midtrans logo collection https://github.com/veritrans/logo (linked
  from
  https://docs.midtrans.com/docs/do-you-provide-logos-for-the-all-the-payment-types-on-midtrans).
  Its black logogram, as supplied
- mouseflow: Mouseflow press page https://mouseflow.com/press-releases/
- novalnet: Novalnet logo page https://www.novalnet.de/service-novalnet-logos.
  Its wordmark, without "AG" and the tagline; Novalnet has no separate symbol
- openai-ads: OpenAI design guidelines https://openai.com/brand/
  (openai-logos.zip). The black Blossom. Its terms: "Use the logo only when it
  directly relates to OpenAI services."
- optinmonster: OptinMonster press page https://optinmonster.com/press/. The
  Archie mascot
- outbrain: Outbrain brand mark (via Wikimedia Commons
  https://commons.wikimedia.org/wiki/File:Outbrain_logo.svg). The `O` symbol
  from its logo
- packeta: Packeta media page https://www.packeta.pl/media. Its icon, as
  supplied
- paysera: Paysera marketing guidelines
  https://www.paysera.com/v2/en/marketing-guidelines. The symbol from its logo
- peach-payments: Peach Payments brand kit
  https://app.brandbay.io/brand/peach-payments-1. Its icon, as supplied
- pirsch: Pirsch Analytics brand mark https://pirsch.io/. The `P` symbol from
  its logo
- podium: Podium press page https://www.podium.com/press. The symbol from its
  black logo
- popup-maker: Popup Maker brand assets https://wppopupmaker.com/brand-assets/
- privy: Privy press page https://www.privy.com/press
- provenexpert: ProvenExpert press materials
  https://www.provenexpert.com/en-us/press-material/. The check mark from its
  square logo
- qliro: Qliro press images
  https://qliro.com/sv/investor-relations/press-images. Its black symbol, as
  supplied
- qliro-promo: Qliro press images
  https://qliro.com/sv/investor-relations/press-images. Its black symbol, as
  supplied (as for qliro)
- quantum-metric: Quantum Metric brand assets
  https://www.quantummetric.com/brand-assets. Its brandmark, as supplied
- rapidmail: Positive Group press kit
  https://www.positivegroup.com/fr/presse-et-kit-media/. The rapidmail
  logomark, as supplied
- recruitee: Recruitee brand mark https://recruitee.com/. The symbol from its
  logo
- resmio: resmio press page https://www.resmio.com/presse/. The symbol from
  its black logo
- reviews-io: REVIEWS.io brand guidelines
  https://www.reviews.io/front/brand-guidelines
- rybbit: Rybbit brand kit https://rybbit.com/brand
- scalapay: Scalapay brand mark https://www.scalapay.com/. The heart symbol
  from its logo
- sezzle: Sezzle press page https://sezzle.com/press (`Sezzle_Icon_FullColor.svg`).
  The symbol from its logo
- sezzle-promo: Sezzle press page https://sezzle.com/press
  (`Sezzle_Icon_FullColor.svg`). The symbol from its logo (as for sezzle)
- sharethis: ShareThis brand mark https://sharethis.com/. The share symbol
  from its logo
- shortpixel-cdn: ShortPixel media kit https://shortpixel.com/ (footer,
  MediaKIT.zip). Its robot
- sleeknote: Sleeknote brand mark https://sleeknote.com/. The icon from its
  logo
- snowplow: Snowplow newsroom https://snowplow.io/newsroom
- streamable: Streamable brand mark https://streamable.com/. The infinity-play
  symbol from its logo
- tabby: Tabby brand mark https://tabby.ai/. Its wordmark; Tabby has no
  separate symbol
- tabby-promo: Tabby brand mark https://tabby.ai/. Its wordmark (as for tabby)
- taboola: Taboola branding page https://www.taboola.com/branding
- tally: Tally press kit https://tally.so/help/press-kit. Its icon, as
  supplied
- tamara: Tamara brand mark https://tamara.co/. Its wordmark; Tamara has no
  separate symbol
- tidio: Tidio brand PDF https://assets.tidio.com/homepage/brand/assets.pdf
- toss-payments: Toss brand page https://brand.toss.im/. The symbol from its
  one-colour logo
- typebot: Typebot brand mark https://typebot.io/. The icon from its logo
- unzer: Unzer download page https://www.unzer.com/de/download/. Its wordmark;
  Unzer has no separate symbol
- usersnap: Usersnap press page https://usersnap.com/press. Its icon
- voiceflow: Voiceflow brand mark https://www.voiceflow.com/. The symbol from
  its logo
- walley: Walley developer docs https://dev.walleypay.com/docs/wallify/. Its
  black logo, as supplied; Walley has no separate symbol
- walley-promo: Walley developer docs https://dev.walleypay.com/docs/wallify/.
  Its black logo, as supplied (as for walley)
- weglot: Weglot press page https://www.weglot.com/press
- wisepops: Wisepops brand mark https://wisepops.com/. The symbol from its
  logo
- wompi: Wompi graphic resources
  https://www.wompi.co/es/co/desarrolladores/recursos-graficos. Its compact
  logo
- workable: Workable brand mark https://www.workable.com/. The `w` symbol from
  its logo
- yookassa: YooKassa brand mark https://yookassa.ru/. The `Ю` symbol from its
  logo
- yotpo: Yotpo brand kit https://www.yotpo.com/about/. Its wordmark; no
  separate symbol is offered
