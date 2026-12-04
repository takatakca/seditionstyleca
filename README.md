# Sedition Soundstage

Yes. I reviewed the Chance reference you supplied, including the live structure and the 19-page capture. The strongest parts worth carrying into SEDITION MUSIC are the artist-first storytelling, ticket CTA, release merchandising, music-video presentation, physical music/products, community/charity work, tour storytelling, journal/editorial content, mailing list, and customer account with orders/profile. The current reference site also exposes separate Shop, Videos, Tour, Account, Orders and Profile experiences rather than treating everything as one generic landing page. (Star Line by Chance The Rapper)

I also found what appears to be the correct Sédition streaming catalog. Apple Music currently lists Muevelo (feat. Los Embemas) as the latest release, plus Fiesta (feat. Itanga fuego), Maria, Ma belle menteuse, C est ma vie, and Ma Señorita (feat. Pat No). (Apple Music - Web Player) Amazon also carries Muevelo under Sedition Music, and Spotify has Ma Señorita. (Amazon Music) We should therefore build the streaming system around real URLs entered per release instead of inventing missing Spotify/YouTube/TIDAL/Deezer links.

Paste the following as the FIRST MASTER PROMPT in Lovable. This gives Lovable the architecture instead of asking it for a pretty homepage with nothing behind it.

PROJECT:
SEDITION MUSIC — OFFICIAL ARTIST PLATFORM

IMPORTANT:
This is not a generic musician template.
Do not make this look like a SaaS website.
Do not make this look like a nightclub template.
Do not make this look like a cheap Shopify theme.
Do not clone Chance the Rapper's website pixel-for-pixel.

We are creating an original premium international artist universe inspired by the QUALITY and DEPTH of major artist websites.

ARTIST:
SEDITION MUSIC

Brand presentation:
SEDITION
MUSIC

Artist profile:
Québécois / Cuban-connected hip-hop and rap artist.
Strong ongoing presence in Cuba.
Music, performances, touring, Cuban collaborations, community involvement, humanitarian/donation initiatives, merchandise, tickets, photography, music videos and fan membership are all important parts of the brand.

PRIMARY CULTURAL UNIVERSE:
QUÉBEC × CUBA × HIP-HOP × LIVE ENTERTAINMENT

The experience should feel like:
major-label artist
+
arena concert
+
music documentary
+
luxury streetwear
+
Caribbean night energy
+
cinematic tour journal
+
international entertainment brand.

The site must feel EXPENSIVE.

==================================================
1. TECHNOLOGY
==================================================

Build as a production-ready application.

Use:
- React
- TypeScript
- Tailwind CSS
- shadcn/ui where appropriate
- Supabase
- Supabase Auth
- Supabase Postgres
- Supabase Storage
- Supabase Edge Functions where server logic is required
- Stripe Checkout
- Stripe Billing for memberships
- responsive images
- lazy loading
- SEO metadata
- structured data
- accessible semantic HTML

Do not put fake integrations into production UI.

Create abstraction layers for:
- streaming platform links
- Stripe
- email
- SMS
- ticket QR validation
- analytics
- YouTube
- social platforms

If credentials are not available, create the interfaces and admin configuration state, but DO NOT display "Connected" or fake live data.

==================================================
2. LANGUAGES
==================================================

The complete public website must support:

FR
EN
ES

French is the primary/default language.

Top navigation includes a discreet:
FR / EN / ES

Persist selected language.

Every CMS field that contains editorial copy needs:
title_fr
title_en
title_es
description_fr
description_en
description_es

The admin does not need duplicated layouts.
Content editors simply enter translations.

==================================================
3. BRAND DIRECTION
==================================================

PRIMARY:
#050505 near-black

SECONDARY:
deep charcoal
warm white

ACCENTS:
electric cyan / Caribbean turquoise
stage amber / metallic gold
controlled Cuban red

Do not randomly rainbow the interface.

Typography:
Use a very strong condensed display face for major headlines and concert typography.
Pair it with a clean premium sans-serif for interface text.

Hero typography should sometimes reach enormous editorial sizes.

Example:

SEDITION
MUSIC

or

QUÉBEC
×
CUBA

Visual references:
concert spotlights
LED stage walls
tour posters
grainy documentary film
backstage photography
Cuban streets
classic American cars
nighttime Havana
Montréal
crowd silhouettes
smoke
camera flash
chrome
vinyl
CD
tour laminate passes
ticket stubs
speaker stacks

The supplied artist photography must remain central.

Do NOT create fake AI faces to replace the artist.

==================================================
4. MOTION SYSTEM
==================================================

Create a cinematic motion language.

Desktop:
- smooth page transitions
- restrained parallax
- stage-light gradients moving slowly
- subtle film grain
- mouse-responsive photography tilt
- vinyl/CD 3D hover
- animated audio waveform
- scrolling marquee for announcements
- tour card reveal
- merchandise image swap
- oversized typography entering viewport
- horizontal galleries
- subtle camera-flash transition
- performance video backgrounds when supplied

Mobile:
reduce heavy animations automatically.

Honor prefers-reduced-motion.

Never sacrifice usability for effects.

Target smooth performance.

==================================================
5. HEADER
==================================================

Create a transparent cinematic header over the hero.

LEFT:
SEDITION MUSIC logo/wordmark

CENTER desktop navigation:
MUSIC
VIDEOS
TOUR
SHOP
IMPACT
STORY

RIGHT:
SEARCH
FR/EN/ES
ACCOUNT
CART
GET TICKETS

When scrolling:
header becomes near-black blurred glass.

Mobile:
logo
tickets
cart
menu

Mobile menu should be a full-screen artist navigation experience, not a tiny dropdown.

Full mobile menu:
Music
Videos
Tour
Shop
Impact Cuba
Gallery
Journal
About
Membership
Account
Contact

Streaming icons at bottom.

==================================================
6. HOMEPAGE — FULL EXPERIENCE
==================================================

ROUTE:
/

Build the homepage as a sequence of distinct cinematic chapters.

-------------------------
SECTION A — HERO
-------------------------

Full viewport.

Use the supplied high-quality photograph of the artist standing in front of the blue classic car as the primary hero visual.

Image treatment:
full bleed
cinematic crop
dark readable gradient
subtle camera movement
film texture
large typography

Copy:

SEDITION
MUSIC

Subheading:
QUÉBEC × CUBA

Secondary statement:
MUSIC WITHOUT BORDERS.

Primary CTA:
LISTEN NOW

Secondary CTA:
GET TICKETS

Tertiary:
WATCH

Add small:
NEW RELEASE

and display the latest release dynamically from the database.

Include streaming platform quick links when configured.

At the bottom:
animated scroll indicator.

-------------------------
SECTION B — LATEST DROP
-------------------------

Make this look like the launch of a major record.

Feature:

MUEVELO
SEDITION feat. LOS EMBEMAS

Do not hardcode this permanently.
Pull featured release from database.

Layout:
huge artwork
3D CD/vinyl treatment
artist credits
release date
track duration if entered
explicit indicator if required
description
credits

Buttons:
PLAY PREVIEW
LISTEN

When LISTEN is clicked, open a premium modal:

LISTEN ON

Spotify
Apple Music
YouTube Music
Amazon Music
TIDAL
Deezer
SoundCloud
Audiomack

IMPORTANT:
Only render a provider when a real URL exists for that specific release.

Never invent a URL.

Allow administrators to configure these independently.

Clicking album/CD artwork can also open this platform selector.

-------------------------
SECTION C — MUSIC CATALOG
-------------------------

Heading:
THE MUSIC

Display releases editorially, not like ordinary ecommerce products.

Seed initial catalog records for:

Muevelo (feat. Los Embemas)
Fiesta (feat. Itanga fuego)
Maria
Ma belle menteuse
C est ma vie
Ma Señorita (feat. Pat No)

Do not guess missing artwork or streaming URLs.

Admin must be able to update all information.

Interactive release cards:
cover
title
year
featured artists
hover animation
play button
platform button
details

Desktop can use horizontal drag/scroll.

CTA:
EXPLORE ALL MUSIC

Route:
/music

-------------------------
SECTION D — LIVE / TOUR
-------------------------

Completely change visual environment.

Near black.
Arena lighting.
Red/amber/cyan moving lights.

Heading:

SEDITION
LIVE

Subtitle:
FROM MONTRÉAL TO HAVANA AND BEYOND.

Create upcoming-event cards.

Fields:
date
time
artist
support artists
tour name
venue
city
country
poster
ticket status
minimum price
VIP availability
doors
age requirement
ticket URL
internal checkout available
sold-out state

Buttons:
TICKETS
VIP
DETAILS

If sold out:
SOLD OUT

If no ticket URL:
NOTIFY ME

Featured event can use the uploaded:
"FIESTA PA' MI GENTE"
poster.

Do not permanently assume every word visible on an old poster is current event information.
Store event data independently in CMS.

Past shows section:
tour archive
photos
video
recap

CTA:
ALL TOUR DATES

Route:
/tour

-------------------------
SECTION E — TOUR VISUAL
-------------------------

Use the supplied nightlife/group photograph as a cinematic tour-memory image.

Create:
ON THE ROAD

A horizontal documentary reel:
Havana
Matanzas
Montréal
backstage
rehearsal
stage
crowd
travel
studio

Each entry can contain:
photo
video
city
date
short story

This comes from CMS.

-------------------------
SECTION F — MUSIC VIDEO PREMIERE
-------------------------

Heading:
WATCH

Feature latest official music video in a giant cinematic player.

Below:
video grid.

Do not autoplay sound.

Support:
YouTube ID
Vimeo URL
uploaded teaser
thumbnail
title
release
credits

On hover:
play animation.

Route:
/videos

-------------------------
SECTION G — MERCH DROP
-------------------------

The transition into this section should feel like entering a luxury streetwear campaign.

Heading:

SEDITION
DROP

Categories:
TEES
HOODIES
HATS
ACCESSORIES
MUSIC
LIMITED
TOUR EXCLUSIVES

Cards:
large editorial photography
quick add
sizes
variants
inventory
limited badge
sold-out badge

Include:
wishlist
quick view
size selector
cart

Never make it feel like an Amazon grid.

Use asymmetric editorial layouts mixed with product cards.

CTA:
SHOP THE DROP

Route:
/shop

-------------------------
SECTION H — CUBA / IMPACT
-------------------------

This is an IMPORTANT part of the artist identity.

Do not make this look like a random donation widget.

Create an emotional documentary section.

Heading:

MUSIC.
PEOPLE.
CUBA.

Secondary:
SEDITION GIVES BACK

Visual:
real supplied community/project photographs when available.

Explain projects through CMS-controlled stories.

Categories may include:
community assistance
clothing
food
youth
music/community projects
local initiatives
special campaigns

Buttons:
MAKE A DONATION
SEE OUR IMPACT
VOLUNTEER

Donation options:
one time
monthly

Suggested selectable amounts should be editable.

Also allow custom amount.

Use Stripe Checkout.

Store:
campaign
amount
currency
status
anonymous/display-name preference
message
created_at

User dashboard should show donation history.

IMPORTANT LEGAL REQUIREMENT:
Do not advertise charitable tax receipts unless eligibility has been explicitly configured and legally validated in admin settings.

Create transparency cards:
campaign goal
amount raised
updates
photos
completed projects

Do not fabricate totals.

Route:
/impact
/impact/[slug]
/donate

-------------------------
SECTION I — ARTIST STORY
-------------------------

Heading:

BETWEEN
QUÉBEC
AND
CUBA

Editorial scrolling story.

Use huge photography and strong typography.

Create CMS chapters such as:
THE BEGINNING
QUÉBEC
CUBA
THE MUSIC
THE ROAD
THE PEOPLE
WHAT'S NEXT

Do not invent biography facts.

Use placeholder editorial copy clearly marked in admin until approved artist biography is provided.

CTA:
THE STORY

Route:
/story

-------------------------
SECTION J — MEMBERSHIP
-------------------------

Create the official digital fan club.

Brand:
SEDITION CREW

Do not call it a generic "subscription".

Heading:
GO BACKSTAGE.

Three configurable memberships.

Example structure only:

FREE
- account
- tour alerts
- release notifications
- wishlist

BACKSTAGE
- exclusive media
- early ticket access when enabled
- exclusive drops
- tour journal
- member content

VIP
- everything in Backstage
- selected VIP presales
- premium releases/drops
- selected experiences when available

All benefits must remain admin-configurable.

Stripe subscriptions.

Never promise a benefit that has not been enabled.

CTA:
JOIN THE CREW

Route:
/membership

-------------------------
SECTION K — JOURNAL
-------------------------

Heading:
FROM THE ROAD

Editorial stories:
tour diary
studio
Cuba
behind the scenes
music
community
photography

Beautiful magazine layout.

Route:
/journal
/journal/[slug]

-------------------------
SECTION L — NEWSLETTER
-------------------------

Very strong closing section.

Copy:

STAY CLOSE.
NEW MUSIC.
NEW SHOWS.
NOISE FROM THE ROAD.

fields:
email
optional mobile
language
country

Consent checkboxes separated appropriately for email and SMS.

CTA:
JOIN THE LIST

-------------------------
SECTION M — FOOTER
-------------------------

Large SEDITION MUSIC wordmark.

Columns:
Music
Tour
Shop
Impact
Journal
About
Support

Streaming:
Spotify
Apple Music
YouTube Music
Amazon Music
TIDAL
Deezer
SoundCloud

Social fields configurable:
Instagram
Facebook
TikTok
YouTube
X
Threads
others

Only show platforms that have URLs.

Legal:
Privacy
Terms
Shipping
Returns
Ticket Terms
Accessibility
Cookie Preferences

Copyright dynamic year.

==================================================
7. MUSIC PAGE
==================================================

ROUTE:
/music

Large page header.

Tabs:
ALL
SINGLES
ALBUMS
FEATURES
VIDEOS

Release grid.

Click release ->
/music/[slug]

Release page includes:
cover
title
credits
release date
genre
label
lyrics toggle if artist supplies/licences them
credits
music video
photography
streaming destinations
related merch
related tour dates
share

Interactive album artwork.

NEVER copy lyrics automatically from websites.

Lyrics must only come from artist-managed content.

==================================================
8. SMART STREAMING LINKS
==================================================

Create database table:
streaming_links

Fields:
id
release_id
platform
url
country
is_active
sort_order
created_at
updated_at

Supported providers:
spotify
apple_music
youtube_music
youtube
amazon_music
tidal
deezer
soundcloud
audiomack
other

If zero platforms configured:
hide Listen button rather than sending people nowhere.

Add click tracking:
release_id
platform
anonymous session/user id
timestamp
referrer campaign

Admin analytics:
most clicked release
most clicked streaming platform
country when available via analytics provider

==================================================
9. TOUR + TICKETING
==================================================

ROUTES:
/tour
/tour/[slug]

Upcoming / Past.

Event detail:
poster
date
countdown
venue
city
support
schedule
description
map when address is available
ticket tiers
VIP
gallery
FAQ

Ticket types:
General Admission
VIP
Meet & Greet only when explicitly enabled
Table/Section when needed

Use inventory.

Stripe checkout.

After successful purchase:
create ticket record
unique secure token
QR code
order confirmation

User sees ticket in dashboard.

Ticket state:
valid
used
cancelled
refunded

Create staff ticket-scanner route:
/staff/check-in

The QR value must not simply contain sequential ticket IDs.

Validate server-side.

Show:
VALID
ALREADY USED
INVALID
REFUNDED

Record scanned_at and scanner user.

==================================================
10. SHOP
==================================================

ROUTES:
/shop
/shop/[slug]
/cart
/checkout
/order/[id]

Product types:
t-shirt
hoodie
hat
accessory
poster
CD
vinyl
bundle
tour exclusive

Tables:
products
product_variants
product_images
inventory
collections
orders
order_items

Features:
sizes
colors
inventory
limited drop
preorder
sold out
related items
wishlist
discount codes
shipping estimate
tax via checkout provider
order confirmation

Design the cart as premium slide-over cart.

==================================================
11. CUSTOMER ACCOUNT
==================================================

AUTH ROUTES:
/login
/signup
/forgot-password
/account

Support:
email/password
magic-link capability

Create beautiful onboarding.

Do not dump users into an admin-looking Supabase page.

CUSTOMER DASHBOARD:
/dashboard

Navigation:

OVERVIEW
MY TICKETS
ORDERS
MEMBERSHIP
MUSIC
FAVORITES
DONATIONS
NOTIFICATIONS
PROFILE
SECURITY
SUPPORT

Overview:
welcome
next show
ticket wallet
latest order
membership
saved releases
new content

Tickets:
mobile wallet-style cards
QR
venue/date
ticket type
order
status

Orders:
merch order history
tracking when entered

Membership:
tier
billing
renewal
benefits
manage plan

Music:
saved releases
member exclusives

Donations:
contribution history
campaign
amount
status

Notifications:
release
concert
ticket
merch
membership

Profile:
name
display name
email
mobile
language
country
avatar

Security:
password
active sessions where supported

==================================================
12. ADMIN / ARTIST COMMAND CENTER
==================================================

Create protected admin:

/admin

This must feel like an entertainment company control room.

Dashboard:
revenue
ticket sales
merch sales
memberships
donations
upcoming shows
orders
inventory alerts
streaming clicks
newsletter growth

Admin sections:

CONTENT
MUSIC
VIDEOS
TOUR
TICKETS
SHOP
ORDERS
MEMBERS
DONATIONS
IMPACT
JOURNAL
MEDIA
STREAMING LINKS
SOCIAL LINKS
NEWSLETTER
PROMOTIONS
SEO
SETTINGS

Permissions:
admin
manager
content_editor
store_manager
tour_manager
support

Music management:
create release
upload cover
credits
platform links
audio preview
feature on homepage
associate video
associate merch

Tour management:
event
poster
venue
tickets
capacity
VIP
on-sale date
status
gallery

Store:
products
variants
collections
inventory
orders

Impact:
campaign
goal
raised amount derived from confirmed transactions where internal donations are used
photos
updates
status

Homepage:
drag/reorder major promotional campaigns if possible.

==================================================
13. MEDIA LIBRARY
==================================================

Supabase Storage buckets:

artist
releases
videos
tour
merch
journal
impact
avatars

Admin media manager:
upload
preview
alt text
caption
copyright/credit
category
orientation

Generate responsive image versions where practical.

Never overwrite original HD assets.

==================================================
14. DATABASE FOUNDATION
==================================================

Create normalized Supabase schema.

Core entities:

profiles
user_roles

releases
release_artists
streaming_links
release_media

videos

events
event_ticket_types
ticket_orders
tickets
ticket_scans

products
product_variants
product_images
collections
product_collections
orders
order_items

memberships
subscription_records

favorites

impact_campaigns
impact_updates
donations

journal_posts

newsletter_subscribers

notifications

site_settings
social_links
homepage_features

analytics_events

support_requests

Use UUID primary keys.

Include:
created_at
updated_at
published_at where applicable
status fields
slugs

Set up Row Level Security.

Customers can only read their own:
orders
tickets
subscriptions
donations
favorites
notifications
profile
support requests

Public users can only read published public content.

Admin writes require role permission.

Never expose Stripe secrets in client code.

==================================================
15. SEARCH
==================================================

Global search.

Search:
music
shows
merch
journal
videos

Mobile search should open full-screen.

No fake "AI" label is necessary.

Make actual search excellent before adding AI.

==================================================
16. SEO
==================================================

Create proper:
title
description
OpenGraph
Twitter image
canonical
sitemap
robots

Schema.org structured data where appropriate:

Person / MusicGroup as applicable
MusicRecording
MusicAlbum
Event
Product
Offer
BreadcrumbList
VideoObject

Individual tour pages need Event schema.

Individual music releases need MusicRecording schema.

Product pages need Product schema.

==================================================
17. SOCIAL SHARING
==================================================

Every:
release
event
product
journal story
impact campaign

has proper share metadata.

Create share action.

Generate visually rich social previews.

==================================================
18. ACCESSIBILITY
==================================================

WCAG-minded implementation.

Keyboard navigation.
Visible focus.
Proper labels.
Contrast.
Alt text.
Captions field for videos.
Reduced motion handling.
Do not communicate states by color alone.

==================================================
19. MOBILE
==================================================

This product must be exceptional on mobile.

Most fans will arrive from:
Instagram
Facebook
TikTok
YouTube
QR codes
concert posters

Therefore mobile is a primary product, not a desktop reduction.

Important mobile experiences:
stream music in two taps
find next concert immediately
buy ticket quickly
open purchased ticket QR immediately
buy merch quickly
donate quickly
join membership quickly

Sticky contextual action bars are acceptable.

==================================================
20. PERFORMANCE
==================================================

Despite the cinematic design:

Do not load giant videos automatically on cellular.

Use:
poster images
responsive sources
lazy loading
deferred video
optimized assets

Avoid cumulative layout shift.

Images must preserve aspect ratio.

==================================================
21. SECURITY / COMMERCE
==================================================

Use server-side verification for:
ticket purchases
membership state
donations
orders
ticket scans

Never trust price values supplied by browser.

Stripe webhook verifies payment.

Use idempotent webhook handling.

Do not mark an order or ticket paid from a client redirect alone.

==================================================
22. INITIAL CONTENT
==================================================

Seed the music catalog with these VERIFIED NAMES only:

Muevelo (feat. Los Embemas)
Fiesta (feat. Itanga fuego)
Maria
Ma belle menteuse
C est ma vie
Ma Señorita (feat. Pat No)

Do NOT invent:
Spotify URLs
YouTube URLs
TIDAL URLs
Deezer URLs
SoundCloud URLs
stream counts
chart rankings
awards
biography
tour dates
donation totals

All unknown information must remain editable and unpublished until entered.

==================================================
23. SUPPLIED VISUAL ASSETS
==================================================

The project owner will upload artist photography.

Use supplied assets approximately as follows:

BLUE CLASSIC CAR PORTRAIT:
homepage hero
artist story
press visuals

FIESTA PA' MI GENTE POSTER:
tour/event archive or featured event once event data is confirmed

GROUP NIGHTLIFE IMAGE:
on-tour/backstage section
gallery
journal/tour story

Do not ask to generate replacement artist faces.

==================================================
24. HOMEPAGE QUALITY GATE
==================================================

Before considering the homepage complete verify:

- hero looks like an international artist
- not generic
- mobile hero works
- latest release is clear
- streaming selector works
- tour is visible
- ticket CTA is obvious
- videos feel cinematic
- merch feels premium
- Cuba impact story feels authentic
- membership is clear
- footer contains streaming/social ecosystem
- no fake integrations
- no lorem ipsum exposed
- no fake statistics
- no fake reviews
- no fake concerts
- no invented artist biography

==================================================
25. ROUTES TO CREATE
==================================================

Create the architecture now:

/
 /music
 /music/:slug
 /videos
 /tour
 /tour/:slug
 /shop
 /shop/:slug
 /cart
 /checkout
 /impact
 /impact/:slug
 /donate
 /story
 /gallery
 /journal
 /journal/:slug
 /membership
 /contact
 /press
 /login
 /signup
 /account

 /dashboard
 /dashboard/tickets
 /dashboard/orders
 /dashboard/membership
 /dashboard/music
 /dashboard/favorites
 /dashboard/donations
 /dashboard/notifications
 /dashboard/profile
 /dashboard/security
 /dashboard/support

 /admin
 /admin/music
 /admin/videos
 /admin/tour
 /admin/tickets
 /admin/shop
 /admin/orders
 /admin/members
 /admin/donations
 /admin/impact
 /admin/journal
 /admin/media
 /admin/streaming
 /admin/social
 /admin/newsletter
 /admin/promotions
 /admin/seo
 /admin/settings

 /staff/check-in

==================================================
26. FIRST BUILD PRIORITY
==================================================

Do not create 40 unfinished blank pages.

For this first implementation:

BUILD COMPLETELY:

1. global visual system
2. desktop/mobile header
3. homepage
4. music catalog
5. music release page
6. tour listing
7. tour/event page
8. shop listing
9. impact/donation landing experience
10. login/signup UI
11. customer dashboard shell
12. admin shell
13. Supabase schema foundation
14. real responsive behavior

Create the remaining routes with the correct shared architecture, but concentrate design/detail on the listed screens.

==================================================
27. FINAL DESIGN DIRECTION
==================================================

The visitor should immediately understand:

THIS IS SEDITION.

THIS ARTIST LIVES BETWEEN QUÉBEC AND CUBA.

THERE IS NEW MUSIC.

THERE ARE SHOWS.

I CAN LISTEN.

I CAN BUY A TICKET.

I CAN BUY MERCH.

I CAN FOLLOW THE TOUR.

I CAN SUPPORT THE CUBA PROJECTS.

I CAN JOIN THE FAN COMMUNITY.

The emotional reaction should be:

"Who built this artist website?"

not

"This looks like another musician template."

Make it bold.
Make it cinematic.
Make it fast.
Make it luxurious.
Make it alive.
Make it unmistakably SEDITION MUSIC.


For the real music foundation, I would treat these as our first verified catalog records rather than placeholders: Muevelo, Fiesta, Maria, Ma belle menteuse, C est ma vie, and Ma Señorita. Apple identifies this Sédition profile as Hip-Hop/Rap and currently shows Muevelo (feat. Los Embemas) as the April 17, 2026 latest release. (Apple Music - Web Player)

Verified Sédition Apple Music artist page
Verified Muevelo listing on Amazon Music
Ma Señorita on Spotify

Once this first Lovable generation is done, do not let Lovable start redesigning randomly. Bring me its build summary/screenshots and I’ll give you the next implementation prompt to turn the initial build into the full SEDITION ticketing + music + merch + Cuba impact + fan-dashboard system.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://seditionstyleca.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/32647ea9-0fb5-431a-b466-48f0790cf3ea).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
