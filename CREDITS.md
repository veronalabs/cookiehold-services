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
afterpay (`afterpay`), aftership (`aftership`), airbrake (`airbrake`),
airtable (`airtable`), akamai-bot-manager (`akamai`), akamai-mpulse (`akamai`),
algolia (`algolia`), alltrails (`alltrails`), ally (`elementor`),
apple-mapkit (`apple`), apple-music (`applemusic`), apple-pay (`applepay`),
apple-podcasts (`applepodcasts`), apple-sign-in (`apple`), arcgis (`arcgis`),
atlassian-statuspage (`statuspage`), audioboom (`audioboom`),
audiomack (`audiomack`), auth0 (`auth0`), authorize-net (`visa`),
baidu-tongji (`baidu`), bandcamp (`bandcamp`), bandsintown (`bandsintown`),
behance (`behance`), better-stack (`betterstack`), bluesky (`bluesky`),
bokun (`tripadvisor`), booking-com (`bookingdotcom`), bootstrapcdn (`bootstrap`),
braintree (`braintree`), brevo (`brevo`), bunny-fonts (`bunnydotnet`),
bunny-stream (`bunnydotnet`), buy-me-a-coffee (`buymeacoffee`),
cal-com (`caldotcom`), calendly (`calendly`),
campaign-monitor (`campaignmonitor`), carto (`carto`), cdnjs (`cloudflare`),
chatwoot (`chatwoot`), clerk (`clerk`), cloudflare-stream (`cloudflare`),
cloudflare-turnstile (`cloudflare`), cloudflare-web-analytics (`cloudflare`),
cloudinary (`cloudinary`), cloudup (`automattic`), codesandbox (`codesandbox`),
conekta (`conekta`), crowdsignal (`automattic`), cybersource (`visa`),
dailymotion (`dailymotion`), datadog-rum (`datadog`), deezer (`deezer`),
discord-widget (`discord`), disqus (`disqus`), dpd-sk (`dpd`),
dynamic-yield (`mastercard`), dynatrace (`dynatrace`),
elevenlabs-audio-native (`elevenlabs`), emarsys (`sap`),
facebook-embed (`facebook`), fareharbor (`fareharbor`), fathom (`fathom`),
figma (`figma`), fillout (`fillout`), flickr (`flickr`),
font-awesome (`fontawesome`), formstack (`formstack`), g2 (`g2`), giphy (`giphy`),
github-gist (`github`), godaddy-analytics (`godaddy`), gofundme (`gofundme`),
google-ads (`googleads`), google-adsense (`googleadsense`),
google-analytics (`googleanalytics`), google-calendar (`googlecalendar`),
google-customer-reviews (`google`), google-docs (`googledocs`),
google-drive (`googledrive`), google-fonts (`googlefonts`),
google-forms (`googleforms`), google-hosted-libraries (`google`),
google-identity (`google`), google-maps (`googlemaps`), google-pay (`googlepay`),
google-tag-manager (`googletagmanager`), google-translate (`googletranslate`),
google-trends (`google`), grafana-faro (`grafana`), gravatar (`gravatar`),
greenhouse (`greenhouse`), gumroad (`gumroad`), help-scout (`helpscout`),
here-maps (`here`), honeybadger (`honeybadger`), hostinger-reach (`hostinger`),
hotjar (`hotjar`), hubspot (`hubspot`), hubspot-forms (`hubspot`),
hubspot-meetings (`hubspot`), iheartradio (`iheartradio`), imgur (`imgur`),
infomaniak-vod (`infomaniak`), instagram-embed (`instagram`),
instatus (`instatus`), intercom (`intercom`), issuu (`issuu`), jitsi (`jitsi`),
jquery-cdn (`jquery`), jsdelivr (`jsdelivr`), jsfiddle (`jsfiddle`),
kakao-pixel (`kakao`), kick (`kick`), kickstarter (`kickstarter`),
klarna (`klarna`), klook (`klook`), ko-fi (`kofi`), komoot (`komoot`),
kueski (`kueski`), kununu (`kununu`), kuula (`kuula`),
lemon-squeezy (`lemonsqueezy`), line-social (`line`), line-tag (`line`),
livechat (`livechat`), looker-studio (`looker`), loom (`loom`),
lottiefiles (`lottiefiles`), mailchimp (`mailchimp`), mapbox (`mapbox`),
maptiler (`maptiler`), matomo (`matomo`), matomo-cloud (`matomo`),
matomo-tag-manager (`matomo`), mautic (`mautic`), megaphone (`spotify`),
mercado-pago (`mercadopago`), mercado-pago-melidata (`mercadopago`),
meta-pixel (`meta`), miro (`miro`), mixcloud (`mixcloud`), mixpanel (`mixpanel`),
naver-analytics (`naver`), new-relic (`newrelic`), nitropack (`wpengine`),
observable (`observable`), odysee (`odysee`), okta (`okta`),
openstreetmap (`openstreetmap`), paddle (`paddle`), paddle-retain (`paddle`),
padlet (`padlet`), pagbank (`pagseguro`), parsely (`parsedotly`),
patreon (`patreon`), paypal (`paypal`), paypal-marketing (`paypal`),
paysafe (`paysafe`), paytm (`paytm`), personio (`personio`), phonepe (`phonepe`),
pingdom (`pingdom`), pinterest-embed (`pinterest`), pinterest-tag (`pinterest`),
plausible (`plausibleanalytics`), pocket-casts (`pocketcasts`),
posthog (`posthog`), prezi (`prezi`), qualtrics (`qualtrics`),
quantcast (`quantcast`), quora-pixel (`quora`), rakuten-advertising (`rakuten`),
razorpay (`razorpay`), reddit-embed (`reddit`), reddit-pixel (`reddit`),
reverbnation (`reverbnation`), revolut-pay (`revolut`), rollbar (`rollbar`),
rumble (`rumble`), sentry (`sentry`), shopify-buy-button (`shopify`),
simple-analytics (`simpleanalytics`), sketchfab (`sketchfab`),
slideshare (`slideshare`), smugmug (`smugmug`), snap-pixel (`snapchat`),
snapchat-embed (`snapchat`), songkick (`songkick`), soundcloud (`soundcloud`),
speaker-deck (`speakerdeck`), splunk-rum (`splunk`), spotify (`spotify`),
spotify-ad-analytics (`spotify`), spreaker (`spreaker`), square (`square`),
stackblitz (`stackblitz`), strava (`strava`), stripe (`stripe`),
substack (`substack`), sumup (`sumup`), surveymonkey (`surveymonkey`),
tailwind-cdn (`tailwindcss`), ted (`ted`), telegram (`telegram`),
threads (`threads`), ticket-tailor (`tickettailor`), tidal (`tidal`),
tiktok-embed (`tiktok`), tiktok-pixel (`tiktok`), tomtom-maps (`tomtom`),
tradingview (`tradingview`), tripadvisor (`tripadvisor`),
trusted-shops (`trustedshops`), trustpilot (`trustpilot`),
trustpilot-invitations (`trustpilot`), tumblr (`tumblr`), twitch (`twitch`),
typeform (`typeform`), umami-cloud (`umami`), unpkg (`unpkg`),
unsplash (`unsplash`), usabilla (`surveymonkey`), vercel-analytics (`vercel`),
videoask (`typeform`), vimeo (`vimeo`), viva-com (`vivawallet`), vk (`vk`),
waze (`waze`), whatsapp (`whatsapp`), wikimedia-commons (`wikimediacommons`),
wistia (`wistia`), wix-media (`wix`), wolfram-cloud (`wolfram`),
wordpress-org (`wordpress`), x-embed (`x`), x-pixel (`x`), xendit (`xendit`),
xing (`xing`), yelp (`yelp`), youtube (`youtube`), zalo (`zalo`),
zendesk-chat (`zendesk`), zoho-bookings (`zoho`), zoho-campaigns (`zoho`),
zoho-desk (`zoho`), zoho-forms (`zoho`), zoho-marketing-automation (`zoho`),
zoho-pagesense (`zoho`), zoho-salesiq (`zoho`).

### gilbarbara/logos

https://github.com/gilbarbara/logos, commit d6960ed, CC0-1.0. Colours merged
into one; the reCAPTCHA logo keeps its arrows, the Drip logo its drop,
the Eventbrite logo its `e`, the BugSnag logo its frame and mark, and the
Yandex logo its `Я`, without wordmarks.

amplitude (`logos/amplitude-icon.svg`),
appdynamics (`logos/appdynamics-icon.svg`), braze (`logos/braze-icon.svg`),
bugherd (`logos/bugherd-icon.svg`), bugsnag (`logos/bugsnag.svg`),
chargebee (`logos/chargebee-icon.svg`), customer-io (`logos/customerio-icon.svg`),
drip (`logos/drip.svg`), embedly (`logos/embedly.svg`),
eventbrite (`logos/eventbrite-icon.svg`), fomo (`logos/fomo-icon.svg`),
front (`logos/frontapp.svg`), geetest (`logos/geetest-icon.svg`),
getyourguide (`logos/getyourguide.svg`), google-recaptcha (`logos/recaptcha.svg`),
growthbook (`logos/growth-book-icon.svg`), heap (`logos/heap-icon.svg`),
launchdarkly (`logos/launchdarkly-icon.svg`), mailjet (`logos/mailjet-icon.svg`),
mparticle (`logos/mparticle-icon.svg`), olark (`logos/olark.svg`),
onesignal (`logos/onesignal.svg`), optimizely (`logos/optimizely-icon.svg`),
rudderstack (`logos/rudderstack-icon.svg`), scribd (`logos/scribd-icon.svg`),
segment (`logos/segment-icon.svg`), speedcurve (`logos/speedcurve.svg`),
split-io (`logos/harness-icon.svg`), stytch (`logos/stytch.svg`),
survicate (`logos/survicate-icon.svg`), tealium (`logos/tealium-icon.svg`),
unbounce (`logos/unbounce-icon.svg`), vwo (`logos/vwo.svg`),
woocommerce-attribution (`logos/woocommerce-icon.svg`), wufoo (`logos/wufoo.svg`),
yandex-maps (`logos/yandex-ru.svg`), yandex-metrica (`logos/yandex-ru.svg`).

### svgl

https://github.com/pheralb/svgl, commit 88467c0, MIT licence, copyright (c)
2022 Pablo Hdez. Gradients merged into one colour.

ahrefs-analytics (`static/library/ahrefs.svg`), hcaptcha (`static/library/hcaptcha.svg`), pitch (`static/library/pitch.svg`).

### thesvg

https://github.com/glincker/thesvg, commit 066b478, MIT licence, copyright (c)
2025 thesvg.org. Background containers dropped and colours merged into one.

affirm (`public/icons/affirm/mono.svg`),
appcues (`public/icons/appcues/default.svg`),
beehiiv (`public/icons/beehiiv/default.svg`),
bitpay (`public/icons/bitpay-badge/default.svg`),
constant-contact (`public/icons/constant-contact/default.svg`),
countly (`public/icons/countly/default.svg`),
datatables (`public/icons/datatables/default.svg`),
flagsmith (`public/icons/flagsmith/default.svg`),
fullstory (`public/icons/fullstory/default.svg`),
goatcounter (`public/icons/goatcounter-badge/default.svg`),
mollie (`public/icons/mollie-badge/default.svg`),
openreplay (`public/icons/openreplay/default.svg`),
pipedrive (`public/icons/pipedrive/default.svg`),
statsig (`public/icons/statsig/default.svg`),
userpilot (`public/icons/userpilot/default.svg`),
wikiloc (`public/icons/wikiloc/default.svg`),
wpmudev-cdn (`public/icons/wpmu-dev-badge/default.svg`).

### Dashboard Icons

https://github.com/homarr-labs/dashboard-icons, commit a3b1928, Apache-2.0
licence. Colours merged into one and background shapes dropped where needed.

3cx-live-chat (`svg/3cx.svg`), pretix (`svg/pretix.svg`), teamtailor (`svg/teamtailor.svg`).

### VectorLogoZone

https://github.com/VectorLogoZone/vectorlogozone, commit 7442420. Logo
modifications are in the public domain; trademarks remain their owners'
property. Colours merged into one and background shapes dropped where needed.

addtoany (`src/content/logos/addtoany/addtoany-icon.svg`),
audioeye (`src/content/logos/audioeye/audioeye-icon.svg`),
chartbeat (`src/content/logos/chartbeat/chartbeat-icon.svg`),
checkfront (`src/content/logos/checkfront/checkfront-icon.svg`),
ebanx (`src/content/logos/ebanx/ebanx-icon.svg`),
freshdesk (`src/content/logos/freshdesk/freshdesk-icon.svg`),
gocardless (`src/content/logos/gocardless/gocardless-icon.svg`),
monsido (`src/content/logos/acquia/acquia-icon.svg`),
myfonts (`src/content/logos/myfonts/myfonts-icon.svg`),
opentable (`src/content/logos/opentable/opentable-icon.svg`),
shareaholic (`src/content/logos/shareaholic/shareaholic-icon.svg`),
tito (`src/content/logos/tito/tito-icon.svg`).

### WordPress.org GPL plugins

Official plugin icons distributed under the GPL-2.0-or-later licence in the
WordPress.org plugin directory, made one colour.

- 17track: 17TRACK plugin icon https://plugins.svn.wordpress.org/17track/assets/icon.svg
- accessibe: accessiBe plugin icon https://plugins.svn.wordpress.org/accessibe/assets/icon.svg
- addsearch: AddSearch plugin icon https://plugins.svn.wordpress.org/addsearch-instant-search/assets/icon.svg
- beamer: Beamer plugin icon https://plugins.svn.wordpress.org/beamer/assets/icon.svg
- bold: Bold plugin icon https://plugins.svn.wordpress.org/bold-pagos-en-linea/assets/icon.svg
- calameo: Calaméo plugin icon https://plugins.svn.wordpress.org/wp-calameo/assets/icon.svg
- calenso: Calenso plugin icon https://plugins.svn.wordpress.org/calenso-booking/assets/icon.svg
- calltrackingmetrics: CallTrackingMetrics plugin icon https://plugins.svn.wordpress.org/call-tracking-metrics/assets/icon.svg
- chili-piper: Chili Piper plugin icon https://plugins.svn.wordpress.org/chili-piper/assets/icon.svg
- clicky: Clicky plugin icon https://plugins.svn.wordpress.org/clicky/assets/icon.svg
- colissimo: Colissimo (cube mark) plugin icon https://plugins.svn.wordpress.org/colissimo-shipping-methods-for-woocommerce/assets/icon.svg
- feedback-company: Feedback Company plugin icon https://plugins.svn.wordpress.org/the-feedback-company/assets/icon.svg
- flockler: Flockler plugin icon https://plugins.svn.wordpress.org/flockler/assets/icon.svg
- futy: Futy plugin icon https://plugins.svn.wordpress.org/futy-widget/assets/icon.svg
- geidea: Geidea plugin icon https://plugins.svn.wordpress.org/geidea-online-payments/assets/icon.svg
- gumlet: Gumlet plugin icon https://plugins.svn.wordpress.org/gumlet-video/assets/icon.svg
- helpcrunch: HelpCrunch plugin icon https://plugins.svn.wordpress.org/helpcrunch-live-chat/assets/icon.svg
- independent-analytics: Independent Analytics plugin icon https://plugins.svn.wordpress.org/independent-analytics/assets/icon.svg
- interact: Interact plugin icon https://plugins.svn.wordpress.org/interact-quiz-embed/assets/icon.svg
- involve-me: involve.me plugin icon https://plugins.svn.wordpress.org/involve-me/assets/icon.svg
- koko-analytics: Koko Analytics plugin icon https://plugins.svn.wordpress.org/koko-analytics/assets/icon.svg
- leadinfo: Leadinfo plugin icon https://plugins.svn.wordpress.org/leadinfo/assets/icon.svg
- lucky-orange: Lucky Orange plugin icon https://plugins.svn.wordpress.org/lucky-orange/assets/icon.svg
- memberful: Memberful plugin icon https://plugins.svn.wordpress.org/memberful-wp/assets/icon.svg
- montonio: Montonio plugin icon https://plugins.svn.wordpress.org/montonio-for-woocommerce/assets/icon.svg
- opinionstage: Opinion Stage plugin icon https://plugins.svn.wordpress.org/social-polls-by-opinionstage/assets/icon.svg
- pagar-me: Stone (Pagar.me) plugin icon https://plugins.svn.wordpress.org/pagarme-payments-for-woocommerce/assets/icon.svg
- payu: PayU plugin icon https://plugins.svn.wordpress.org/woo-payu-payment-gateway/assets/icon.svg
- payu-promo: PayU (as for payu) plugin icon https://plugins.svn.wordpress.org/woo-payu-payment-gateway/assets/icon.svg
- piano-analytics: Piano (as for piano-composer) plugin icon https://plugins.svn.wordpress.org/piano/assets/icon.svg
- piano-composer: Piano plugin icon https://plugins.svn.wordpress.org/piano/assets/icon.svg
- pushalert: PushAlert plugin icon https://plugins.svn.wordpress.org/pushalert-web-push-notifications/assets/icon.svg
- pushengage: PushEngage plugin icon https://plugins.svn.wordpress.org/pushengage/assets/icon.svg
- responsivevoice: ResponsiveVoice plugin icon https://plugins.svn.wordpress.org/responsivevoice-text-to-speech/assets/icon.svg
- revi: Revi plugin icon https://plugins.svn.wordpress.org/revi-io-customer-and-product-reviews/assets/icon.svg
- slimstat: SlimStat Analytics plugin icon https://plugins.svn.wordpress.org/wp-slimstat/assets/icon.svg
- snapwidget: SnapWidget plugin icon https://plugins.svn.wordpress.org/snapwidget-wp-instagram-widget/assets/icon.svg
- spotler: Spotler Mail+ plugin icon https://plugins.svn.wordpress.org/mailplus-forms/assets/icon.svg
- statcounter: Statcounter plugin icon https://plugins.svn.wordpress.org/official-statcounter-plugin-for-wordpress/assets/icon.svg
- steady: Steady plugin icon https://plugins.svn.wordpress.org/steady-wp/assets/icon.svg
- tradetracker: TradeTracker plugin icon https://plugins.svn.wordpress.org/tradetracker-connect/assets/icon.svg
- travelpayouts: Travelpayouts plugin icon https://plugins.svn.wordpress.org/travelpayouts/assets/icon.svg
- trustedsite: TrustedSite plugin icon https://plugins.svn.wordpress.org/trustedsite/assets/icon.svg
- trustmate: TrustMate plugin icon https://plugins.svn.wordpress.org/trustmate-io-integration-for-woocommerce/assets/icon.svg
- usermaven: Usermaven plugin icon https://plugins.svn.wordpress.org/usermaven/assets/icon.svg
- userway: UserWay plugin icon https://plugins.svn.wordpress.org/userway-accessibility-widget/assets/icon.svg
- wallee: wallee plugin icon https://plugins.svn.wordpress.org/woo-wallee/assets/icon.svg
- wonderpush: WonderPush plugin icon https://plugins.svn.wordpress.org/wonderpush-web-push-notifications/assets/icon.svg
- wordfence: Wordfence Security plugin icon https://plugins.svn.wordpress.org/wordfence/assets/icon.svg (shield mark)
- wp-statistics: WP Statistics plugin icon https://plugins.svn.wordpress.org/wp-statistics/assets/icon.svg

### Brands' own press kits

The symbol alone where the brand has one (otherwise its short wordmark), from
the brand's own press or brand page, made one colour. Where a brand's terms
forbid changing its logo, only a one-colour file it supplies is used, as
supplied.

- 3bmeteo: 3BMeteo brand mark https://3bmeteo.com/
- a8-net: A8.net brand mark https://a8.net/
- ab-tasty: AB Tasty brand mark (via Wikimedia Commons
  https://commons.wikimedia.org/wiki/File:Logo_AB_Tasty.svg). The symbol from
  its logo
- ablyft: ABlyft brand mark https://ablyft.com/ (`logo-icon.svg`). The flask
  symbol from its logo
- acast: Acast brand mark https://www.acast.com/. Its wordmark; Acast has no
  separate symbol
- activecampaign: ActiveCampaign press kit https://www.activecampaign.com/brand
- acumbamail: Acumbamail brand mark https://acumbamail.com/
- addi: Addi brand mark https://addi.com/
- addressfinder: Addressfinder brand mark https://addressfinder.com/
- airwallex: Airwallex brand mark https://www.airwallex.com/. The symbol from
  its logo
- alma: Alma brand mark https://almapay.com/
- anghami: Anghami brand mark https://anghami.com/
- animoto: Animoto brand mark https://animoto.com/
- appointlet: Appointlet brand mark https://app.appointlet.com/
- arkose-labs: Arkose Labs brand mark https://arkoselabs.com/
- ashby: Ashby brand mark https://www.ashbyhq.com/. Its wordmark; Ashby has no
  separate symbol
- atome: Atome media kit (linked from
  https://www.atome.sg/news/atome-names-astro-as-first-global-celebrity-brand-ambassador).
  The symbol from its logo
- aweber: AWeber press page https://www.aweber.com/press.htm. Its one-colour
  brandmark (`AW_BRANDMARK_GRAY.eps`), traced from the preview in that file
- awin: Awin brand mark https://www.awin.com/. The symbol from its logo
- bablic: Bablic brand mark https://bablic.com/
- bamboohr: BambooHR brand mark https://www.bamboohr.com/. The `b` and leaf
  mark from its logo
- barion-pixel: Barion Pixel brand mark https://barion.com/
- beyondwords: BeyondWords brand mark https://beyondwords.io/
- birdeye: Birdeye press page https://birdeye.com/press/
- bitrix24: Bitrix24 brand mark https://www.bitrix24.eu/. The `24` symbol from its logo
- blue-triangle: Blue Triangle brand mark https://bluetriangle.com/
- bolt-checkout: Bolt brand mark https://bolt.com/
- bookingkit: bookingkit press page https://bookingkit.com/press-page/. The
  cube from its logo
- booksy: Booksy brand mark (via Wikimedia Commons https://commons.wikimedia.org/wiki/File%3ABooksy-logo-black.svg)
- botpress: Botpress brand mark https://botpress.com/
- box-now: BOX NOW brand mark https://boxnow.gr/. Its monochrome pinned-tab icon
- boxtal: Boxtal brand mark https://boxtal.com/
- brightcove: Brightcove branding hub https://www.brightcove.com/branding-hub.
  Its logo as supplied
- buzzsprout: Buzzsprout brand mark https://www.buzzsprout.com/. The sprout
  symbol from its logo
- callrail: CallRail brand mark https://callrail.com/
- canny: Canny brand mark https://canny.io/
- canva: Canva brand mark https://www.canva.dev/. Its script wordmark
- capterra: Capterra brand mark https://www.capterra.com/. The arrow symbol
  from its logo
- captivate: Captivate brand mark https://www.captivate.fm/. The circular
  symbol from its logo
- cashfree: Cashfree Payments brand mark https://cashfree.com/
- castos: Castos brand mark https://castos.com/. The microphone symbol from
  its logo
- chameleon: Chameleon brand mark https://chameleon.io/
- chaport: Chaport press page https://www.chaport.com/press. The symbol from
  its logo
- chatbase: Chatbase brand mark https://www.chatbase.co/. The `C` symbol from
  its logo
- chatra: Chatra brand mark https://chatra.com/
- checkout-com: Checkout.com brand mark https://www.checkout.com/. The symbol
  from its logo
- circle-so: Circle brand mark https://circle.so/
- cj: CJ media kit https://www.cj.com/cj-media-kit. Its symbol as supplied
- cleantalk: CleanTalk press kit (linked from https://cleantalk.org/about).
  Its logo without the word ("Only logo.svg")
- clerk-io: Clerk.io brand mark https://clerk.io/
- cleverreach: CleverReach press page https://www.cleverreach.com/en/press/.
  Its figurative mark, as supplied
- clevertap: CleverTap brand mark https://clevertap.com/
- clickcease: ClickCease brand mark https://clickcease.com/
- cliniko: Cliniko brand mark https://cliniko.com/
- clip: Clip brand mark https://clip.mx/
- cloudbeds: Cloudbeds brand mark https://cloudbeds.com/
- coccoc-ads: Cốc Cốc Ad Platform brand mark (via Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AC%E1%BB%91c_C%E1%BB%91c_logo.svg)
- codepen: CodePen logos page https://blog.codepen.io/documentation/logos/.
  The cube from its logo. Its 2014 post
  https://blog.codepen.io/2014/03/07/codepen-icon/ says "free to use the
  CodePen icon pretty much however you want."
- cognito-forms: Cognito Forms media kit
  https://www.cognitoforms.com/newsroom/media-kit
- collect-chat: Collectchat brand mark https://collect.chat/
- comm100: Comm100 newsroom https://www.comm100.com/newsroom/. The symbol from
  its monochrome logo
- commanders-act: Commanders Act brand mark https://commandersact.com/
- commission-factory: Commission Factory brand mark https://commissionfactory.com/
- constructor-io: Constructor brand mark https://constructor.com/
- contentsquare: Contentsquare brand mark https://contentsquare.com/
- convert: Convert Experiences brand mark https://convert.com/
- convertbox: ConvertBox brand mark https://app.convertbox.com/login
- coveo: Coveo brand mark https://docs.coveo.com/
- crazy-egg: Crazy Egg brand mark https://www.crazyegg.com/. The egg drop
  symbol from its logo
- crisp: Crisp brand assets, https://crisp.chat/en/about/
- criteo: Criteo brand mark https://www.criteo.com/. Its wordmark; Criteo has
  no separate symbol
- culqi: Culqi brand mark https://culqi.com/
- customer-alliance: Customer Alliance brand mark https://customer-alliance.com/
- cux: CUX brand mark https://cux.io/
- dacast: Dacast brand mark https://dacast.com/
- daisycon: Daisycon brand mark https://daisycon.com/
- datawrapper: Datawrapper brand mark https://datawrapper.de/
- debugbear: DebugBear brand mark https://debugbear.com/
- demandbase: Demandbase brand mark https://demandbase.com/
- digiaccess: digi·access brand mark https://digiaccess.org/
- digistore24: Digistore24 press page https://www.digistore24.com/de/presse/
- dintero: Dintero marketing materials
  https://www.dintero.com/marketing-materials. Its wordmark; Dintero has no
  separate symbol
- dlocal: dLocal brand mark https://www.dlocal.com/. Its wordmark; dLocal has
  no separate symbol
- donorbox: Donorbox brand mark https://donorbox.org/. The box-and-heart
  symbol from its logo
- doppler: Doppler brand mark https://fromdoppler.com/
- easypay: easypay brand mark (via Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AEasypay_logo_AM.svg)
- ecwid: Ecwid media page https://www.ecwid.com/media. The cart icon from its
  logo
- elfsight: Elfsight brand mark https://elfsight.com/. The circular symbol
  from its logo
- emailoctopus: EmailOctopus brand mark https://emailoctopus.com/. The octopus
  symbol from its logo
- embedsocial: EmbedSocial brand mark https://embedsocial.com/
- encharge: Encharge brand mark https://encharge.io/
- epayco: Davipay brand mark https://davipay.com/
- etermin: eTermin brand mark https://etermin.net/
- eventfrog: Eventfrog brand mark https://eventfrog.ch/
- eversports: Eversports press page
  https://www.eversportsmanager.com/de-AT/presse
- eway: Eway brand mark https://eway.com.au/
- eye-able: Eye-Able Assist brand mark https://eye-able.com/
- fabrick-ecommerce: Fabrick Payment Gateway (Ecommerce) brand mark https://docs.fabrick.com/
- factors-ai: Factors.ai brand mark https://factors.ai/
- fastspring: FastSpring brand mark https://fastspring.com/
- featurebase: Featurebase brand mark https://featurebase.app/
- feedaty: Feedaty brand mark https://www.feedaty.com/. The checkmark symbol from its logo
- feefo: Feefo brand mark https://www.feefo.com/. Its short wordmark and quote
  marks
- fera: Fera brand mark https://fera.ai/
- filestack: Filestack brand mark https://filestack.com/
- fingerprint: Fingerprint brand mark https://fingerprint.com/
- firstpromoter: FirstPromoter brand mark https://firstpromoter.com/
- flodesk: Flodesk brand mark https://flodesk.com/
- flutterwave: Flutterwave brand mark https://flutterwave.com/. The butterfly
  symbol from its logo
- formassembly: FormAssembly brand mark https://formassembly.com/
- forter: Forter brand mark https://forter.com/
- foxentry: Foxentry brand mark https://foxentry.com/
- foxpost: FOXPOST brand guide
  https://foxpost.hu/uzleti-partnereknek/megjelenesi-utmutato. The fox from
  its black logo
- fraud-blocker: Fraud Blocker brand mark https://fraudblocker.com/
- freshchat: Freshchat brand mark https://docs.freshchat.com/
- friendly-captcha: Friendly Captcha brand mark https://friendlycaptcha.com/.
  The smiley symbol from its logo
- frisbii: Frisbii Pay brand mark https://frisbii.com/
- gemius: Gemius brand mark https://gemius.com/
- genesys-cloud: Genesys Cloud brand mark https://genesys.com/
- genially: Genially brand mark https://genially.com/
- getbutton: GetButton brand mark https://getbutton.io/
- getnet: Getnet brand guide
  https://www.getnet.net/br/boas-vindas/guia-digital-da-marca-getnet. Its
  black short logo, as supplied
- getresponse: GetResponse brand mark https://getresponse.com/
- getsitecontrol: Getsitecontrol brand mark https://getsitecontrol.com/. Its monochrome pinned-tab icon
- givebutter: Givebutter brand mark https://givebutter.com/. The smiling cube
  symbol from its logo
- gleam: Gleam brand mark https://gleam.io/
- gls: GLS ParcelShop finder with map brand mark https://gls-group.eu/
- gohighlevel: HighLevel brand mark https://gohighlevel.com/
- goout: GoOut brand mark https://goout.net/
- gopay: GoPay brand mark https://gopay.com/
- gorgias: Gorgias brand mark https://www.gorgias.com/. The speech-bubble
  symbol from its logo
- growave: Growave brand mark https://growave.io/
- headway: Headway brand mark https://headwayapp.co/
- heyflow: Heyflow brand mark https://heyflow.com/
- heyzine: Heyzine brand mark https://heyzine.com/
- hipay: HiPay brand mark https://hipay.com/
- hitpay: HitPay brand mark https://hit-pay.com/
- hyperpay: HyperPay brand mark https://hyperpay.com/
- hyros: HYROS brand mark https://hyros.com/
- idx-broker: IDX Broker brand mark https://idxbroker.com/
- imagekit: ImageKit brand mark https://imagekit.io/
- imgix: imgix brand mark https://imgix.com/
- infogram: Infogram brand mark https://infogram.com/
- infonline: INFOnline brand mark https://infonline.de/
- inpost: InPost downloads https://inpost.pl/en/downloads. The symbol from its
  logo
- insider: Insider One brand mark https://insiderone.com/
- invoca: Invoca brand mark https://invoca.com/
- islamicfinder: IslamicFinder brand mark https://islamicfinder.org/
- jameda: jameda press portal https://presse.jameda.de/presskits/logo. The
  symbol from its logo
- jane-app: Jane App brand mark https://janeapp.com/
- jazzhr: JazzHR brand mark https://jazzhr.com/
- jentis: JENTIS brand mark https://jentis.com/
- jetpack-comments, jetpack-stats, videopress, wordpress-com-cdn: Automattic brand
  materials (the Jetpack brand kit)
  https://automattic.com/press/brand-materials/. Its terms name Automattic's
  partners and editorial use; the logo is used here only to identify the
  service.
- jivochat: JivoChat brand mark https://jivochat.com/
- jotform: Jotform brand assets https://www.jotform.com/. The chevron symbol
  from its logo
- judge-me: Judge.me media kit https://judge.me/media-kit. Its white symbol,
  as supplied; the kit offers it "For compact placements where Judge.me is
  already identified"
- juicer: Juicer brand mark https://juicer.io/
- junip: Junip brand mark https://junip.co/
- kaltura: Kaltura brand mark https://kaltura.com/
- kameleoon: Kameleoon brand mark https://kameleoon.com/
- kg-inicis: KG Inicis CI page https://www.inicis.com/intro-ci. The KG
  logotype from its one-colour CI; the page allows the logotype alone where
  space is short
- kit: Kit brand page https://kit.com/brand. Its wordmark; Kit has no separate
  symbol
- kiyoh: Kiyoh brand mark https://kiyoh.com/
- klaviyo: Klaviyo brand mark https://www.klaviyo.com/. The flag symbol from
  its logo
- klicktipp: KlickTipp brand mark https://klicktipp.com/
- koalendar: Koalendar brand mark https://koalendar.com/
- komoju: KOMOJU about page https://ja.komoju.com/about-us/. Its wordmark;
  KOMOJU has no separate symbol
- kvikk: Kvikk Map brand mark https://kvikk.hu/
- landbot: Landbot brand mark https://landbot.io/
- leadfeeder: Leadfeeder brand mark https://leadfeeder.com/
- liveagent: LiveAgent brand mark https://liveagent.com/
- logrocket: LogRocket brand mark https://logrocket.com/
- loqate: Loqate brand mark https://loqate.com/
- loyaltylion: LoyaltyLion brand guidelines
  https://loyaltylion.com/resources/brand-guidelines. Its black icon, as
  supplied
- mailerlite: MailerLite brand assets https://www.mailerlite.com/brand-assets.
  The `lite` badge from its logo
- mailmunch: Mailmunch brand mark https://mailmunch.com/
- manago: Manago AI brand mark https://manago.ai/
- manychat: Manychat brand mark https://manychat.com/
- mapy: Mapy.com brand mark https://mapy.com/. Its monochrome pinned-tab icon
- marfeel: Marfeel brand mark https://marfeel.com/
- marker-io: Marker.io brand mark https://marker.io/. The `m` symbol from its logo
- matterport: Matterport brand mark https://matterport.com/
- medallia: Medallia Digital Feedback brand mark https://medallia.com/
- metricool: Metricool brand mark https://app.metricool.com/
- mgid: MGID brand mark https://mgid.com/
- microanalytics: Microanalytics brand mark https://microanalytics.io/
- midtrans: Midtrans logo collection https://github.com/veritrans/logo (linked
  from
  https://docs.midtrans.com/docs/do-you-provide-logos-for-the-all-the-payment-types-on-midtrans).
  Its black logogram, as supplied
- mindbody: Mindbody brand mark https://mindbodyonline.com/
- moosend: Moosend brand mark https://moosend.com/
- mouseflow: Mouseflow press page https://mouseflow.com/press-releases/
- moyasar: Moyasar brand mark https://docs.moyasar.com/
- mtcaptcha: MTCaptcha brand mark https://mtcaptcha.com/
- multisafepay: MultiSafepay brand mark https://www.multisafepay.com/. Its monochrome pinned-tab icon
- mux: Mux brand mark https://mux.com/
- nexi-checkout: Nexi Checkout brand mark https://nexi.de/
- nexi-xpay: Nexi XPay brand mark https://nexi.it/
- nmi: NMI brand mark https://nmi.com/
- nosto: Nosto brand mark https://nosto.com/
- novalnet: Novalnet logo page https://www.novalnet.de/service-novalnet-logos.
  Its wordmark, without "AG" and the tagline; Novalnet has no separate symbol
- nuvei: Nuvei brand mark https://nuvei.com/
- okendo: Okendo brand mark https://okendo.io/
- omise: Omise brand mark https://omise.co/
- omnisend: Omnisend brand mark https://omnisend.com/
- oncehub: OnceHub brand mark https://oncehub.com/
- openai-ads: OpenAI design guidelines https://openai.com/brand/
  (openai-logos.zip). The black Blossom. Its terms: "Use the logo only when it
  directly relates to OpenAI services."
- openpanel: OpenPanel brand mark https://openpanel.dev/. The symbol from its logo
- openweb: OpenWeb brand mark https://openweb.com/
- optimonk: OptiMonk brand mark https://optimonk.com/
- optinmonster: OptinMonster press page https://optinmonster.com/press/. The
  Archie mascot
- outbrain: Outbrain brand mark (via Wikimedia Commons
  https://commons.wikimedia.org/wiki/File:Outbrain_logo.svg). The `O` symbol
  from its logo
- packeta: Packeta media page https://www.packeta.pl/media. Its icon, as
  supplied
- paperform: Paperform brand mark https://paperform.com/
- parcelpanel: CWILL (ParcelPanel) brand mark https://help.post-purchase.cwill.com/
- partnerstack: PartnerStack brand mark https://partnerstack.com/
- pay-nl: Pay. brand mark https://pay.nl/
- paydock: Paydock brand mark https://paydock.com/
- paymob: Paymob brand mark https://paymob.com/
- paymob-promo: Paymob pay-later offers brand mark https://paymob.com/ (as for paymob)
- payone: PAYONE brand mark https://docs.payone.com/
- payplug: Payplug brand mark https://payplug.com/
- paysera: Paysera marketing guidelines
  https://www.paysera.com/v2/en/marketing-guidelines. The symbol from its logo
- paystack: Paystack brand mark (via Wikimedia Commons https://commons.wikimedia.org/wiki/File:Paystack_Logo.svg). The symbol from its logo
- paytabs: PayTabs brand mark https://paytabs.com/
- peach-payments: Peach Payments brand kit
  https://app.brandbay.io/brand/peach-payments-1. Its icon, as supplied
- pendo: Pendo brand mark https://pendo.io/
- pirsch: Pirsch Analytics brand mark https://pirsch.io/. The `P` symbol from
  its logo
- planity: Planity brand mark https://planity.com/
- podigee: Podigee brand mark https://podigee.com/
- podium: Podium press page https://www.podium.com/press. The symbol from its
  black logo
- poptin: Poptin brand mark https://poptin.com/
- popup-maker: Popup Maker brand assets https://wppopupmaker.com/brand-assets/
- postnord: PostNord brand mark https://app.postnord.com/download/
- powr: POWR brand mark https://powr.io/
- privy: Privy press page https://www.privy.com/press
- provenexpert: ProvenExpert press materials
  https://www.provenexpert.com/en-us/press-material/. The check mark from its
  square logo
- przelewy24: Przelewy24 brand mark https://przelewy24.pl/
- qliro: Qliro press images
  https://qliro.com/sv/investor-relations/press-images. Its black symbol, as
  supplied
- qliro-promo: Qliro press images
  https://qliro.com/sv/investor-relations/press-images. Its black symbol, as
  supplied (as for qliro)
- qualified: Qualified brand mark https://qualified.com/
- quantum-metric: Quantum Metric brand assets
  https://www.quantummetric.com/brand-assets. Its brandmark, as supplied
- rapidmail: Positive Group press kit
  https://www.positivegroup.com/fr/presse-et-kit-media/. The rapidmail
  logomark, as supplied
- raygun: Raygun brand mark https://raygun.com/
- rb2b: RB2B brand mark https://rb2b.com/
- rd-station: RD Station Marketing brand mark https://rdstation.com/
- readspeaker: ReadSpeaker webReader brand mark https://readspeaker.com/
- recruitee: Recruitee brand mark https://recruitee.com/. The symbol from its
  logo
- recurly: Recurly brand mark https://recurly.com/
- resmio: resmio press page https://www.resmio.com/presse/. The symbol from
  its black logo
- respond-io: respond.io brand mark https://respond.io/
- retently: Retently brand mark https://retently.com/
- reviews-io: REVIEWS.io brand guidelines
  https://www.reviews.io/front/brand-guidelines
- rezdy: Rezdy brand mark https://rezdy.com/
- riskified: Riskified brand mark https://riskified.com/
- roistat: Roistat brand mark https://roistat.com/
- route: Route brand mark https://route.com/
- rubeus: Rubeus brand mark https://docs.rubeus.com.br/
- rybbit: Rybbit brand kit https://rybbit.com/brand
- sailthru: Sailthru brand mark https://sailthru.com/
- salesviewer: SalesViewer brand mark https://salesviewer.com/
- satispay: Satispay brand mark https://satispay.com/
- savvycal: SavvyCal brand mark https://savvycal.com/
- scalapay: Scalapay brand mark https://www.scalapay.com/. The heart symbol
  from its logo
- sender: Sender brand mark https://sender.net/
- sendpulse: SendPulse brand mark https://sendpulse.com/
- sequra: seQura brand mark https://sequra.com/
- setmore: Setmore brand mark https://setmore.com/
- sezzle: Sezzle press page https://sezzle.com/press (`Sezzle_Icon_FullColor.svg`).
  The symbol from its logo
- sezzle-promo: Sezzle press page https://sezzle.com/press
  (`Sezzle_Icon_FullColor.svg`). The symbol from its logo (as for sezzle)
- sharethis: ShareThis brand mark https://sharethis.com/. The share symbol
  from its logo
- shinystat: ShinyStat brand mark https://shinystat.com/
- shore: Shore brand mark https://shore.com/
- shortpixel-cdn: ShortPixel media kit https://shortpixel.com/ (footer,
  MediaKIT.zip). Its robot
- sift: Sift brand mark https://sift.com/
- signifyd: Signifyd brand mark https://signifyd.com/
- simplecast: Simplecast brand mark https://simplecast.com/
- sirv: Sirv brand mark https://sirv.com/
- sitespect: SiteSpect brand mark https://sitespect.com/
- skimlinks: Skimlinks brand mark https://skimlinks.com/
- sklik: Sklik and Seznam Nákupy (Zboží.cz) brand mark https://sklik.cz/
- sleeknote: Sleeknote brand mark https://sleeknote.com/. The icon from its
  logo
- slido: Slido brand mark https://slido.com/
- smartsupp: Smartsupp brand mark https://docs.smartsupp.com/
- smoobu: Smoobu brand mark https://smoobu.com/
- snitcher: Snitcher brand mark https://snitcher.com/
- snowplow: Snowplow newsroom https://snowplow.io/newsroom
- speedvitals: SpeedVitals RUM brand mark https://speedvitals.com/
- spotlightr: Spotlightr brand mark https://spotlightr.com/
- sprig: Sprig brand mark https://sprig.com/
- stamped: Stamped brand mark https://stamped.io/
- stape: Stape brand mark https://stape.io/
- stay22: Stay22 brand mark https://stay22.com/
- stonly: Stonly brand mark https://stonly.com/
- streamable: Streamable brand mark https://streamable.com/. The infinity-play
  symbol from its logo
- superchat: Superchat brand mark https://superchat.com/
- svea-checkout: Svea Checkout brand mark https://svea.com/
- swetrix: Swetrix brand mark https://swetrix.com/
- swym: Swym brand mark https://getswym.com/
- tabby: Tabby brand mark https://tabby.ai/. Its wordmark; Tabby has no
  separate symbol
- tabby-promo: Tabby brand mark https://tabby.ai/. Its wordmark (as for tabby)
- taboola: Taboola branding page https://www.taboola.com/branding
- tagembed: Tagembed brand mark https://tagembed.com/
- taggbox: Taggbox brand mark https://taggbox.com/
- tallos: RD Atendimento brand mark https://tallos.com.br/
- tally: Tally press kit https://tally.so/help/press-kit. Its icon, as
  supplied
- tamara: Tamara brand mark https://tamara.co/. Its wordmark; Tamara has no
  separate symbol
- tapfiliate: Tapfiliate brand mark https://tapfiliate.com/
- telemetrydeck: TelemetryDeck brand mark https://telemetrydeck.com/
- tenor: Tenor brand mark https://tenor.com/
- testimonial-to: Testimonial.to brand mark https://testimonial.to/
- tidio: Tidio brand PDF https://assets.tidio.com/homepage/brand/assets.pdf
- tidycal: TidyCal brand mark https://tidycal.com/
- timify: TIMIFY brand mark https://timify.com/
- toast: Toast brand mark https://toasttab.com/
- toss-payments: Toss brand page https://brand.toss.im/. The symbol from its
  one-colour logo
- trackjs: TrackJS brand mark https://trackjs.com/
- tradedoubler: Tradedoubler brand mark https://tradedoubler.com/
- transistor: Transistor brand mark https://transistor.fm/
- trengo: Trengo brand mark https://trengo.com/
- triple-whale: Triple Whale brand mark https://triplewhale.com/
- trustindex: Trustindex brand mark https://trustindex.io/
- typebot: Typebot brand mark https://typebot.io/. The icon from its logo
- unzer: Unzer download page https://www.unzer.com/de/download/. Its wordmark;
  Unzer has no separate symbol
- uploadcare: Uploadcare brand mark https://uploadcare.com/
- userback: Userback brand mark https://userback.io/
- userguiding: UserGuiding brand mark https://userguiding.com/
- userlike: Lime Connect (Userlike) brand mark https://userlike.com/
- usersnap: Usersnap press page https://usersnap.com/press. Its icon
- vagaro: Vagaro brand mark https://vagaro.com/
- varify: Varify brand mark https://varify.io/
- vega: VEGA brand mark https://app.vega.company/
- verifone: Verifone brand mark https://verifone.com/
- viafoura: Viafoura brand mark https://viafoura.com/
- vidyard: Vidyard brand mark https://vidyard.com/
- vipps-mobilepay: Vipps MobilePay brand mark https://vippsmobilepay.com/
- vlibras: VLibras brand mark https://vlibras.gov.br/
- voiceflow: Voiceflow brand mark https://www.voiceflow.com/. The symbol from
  its logo
- walley: Walley developer docs https://dev.walleypay.com/docs/wallify/. Its
  black logo, as supplied; Walley has no separate symbol
- walley-promo: Walley developer docs https://dev.walleypay.com/docs/wallify/.
  Its black logo, as supplied (as for walley)
- walls-io: Walls.io brand mark https://walls.io/
- warmly: Warmly brand mark https://warmly.ai/
- webengage: WebEngage brand mark https://docs.webengage.com/docs/overview
- webgains: Webgains brand mark https://webgains.com/
- webpushr: Webpushr brand mark https://webpushr.com/
- webwinkelkeur: WebwinkelKeur brand mark https://webwinkelkeur.nl/
- weglot: Weglot press page https://www.weglot.com/press
- whatconverts: WhatConverts brand mark https://whatconverts.com/
- wisepops: Wisepops brand mark https://wisepops.com/. The symbol from its
  logo
- wisernotify: WiserNotify brand mark https://wisernotify.com/
- wompi: Wompi graphic resources
  https://www.wompi.co/es/co/desarrolladores/recursos-graficos. Its compact
  logo
- workable: Workable brand mark https://www.workable.com/. The `w` symbol from
  its logo
- wovn: WOVN.io brand mark https://wovn.io/
- yoco: Yoco brand mark https://yoco.com/
- yookassa: YooKassa brand mark https://yookassa.ru/. The `Ю` symbol from its
  logo
- yotpo: Yotpo brand kit https://www.yotpo.com/about/. Its wordmark; no
  separate symbol is offered
- zeffy: Zeffy brand mark https://zeffy.com/
- zoominfo: ZoomInfo brand mark https://zoominfo.com/
