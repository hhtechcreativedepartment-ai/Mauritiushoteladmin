# Page and section inventory

Verified JSX contains 64 `<section>` elements. Shared Header, Footer and Chatbot are additional global blocks.

## Home `/`

1. `HeroSection`: trust bar, timed local-image background, quote/hotel CTAs, desktop search card; fields month/guests/type/airport. Admin: hero media/order/timing, badges, CTA and search options.
2. `CategoriesSection`: six image cards with title/subtitle/count. Admin: category relation, media, order; count computed.
3. `FeaturedHotelsSection`: board chips and hotel cards. Admin: curated/automatic selection, card badge/price visibility.
4. `TrustSection`: heading, four trust items and protection badges. Admin: verified claim, icon, evidence, order.
5. `ReviewsSection`: score and four reviews. Admin: moderation, source/consent, featured order, profile URL.
6. `ExploreSection`: destination copy/card grid and island-guide CTA. Admin: text, cards, media and CTA.
7. `NewsletterSection`: email form and success state. Admin: copy/consent text/integration; operational delivery required.

## Hotels `/hotels`

`HotelsListing`: search-summary alert, heading, search/sort/filter toolbar, active-filter chips, desktop filter card/mobile Sheet, result grid and empty state. Fields: name/description, board, stars, coast, price. Admin: hotel CRUD, facets, sort rank, publish state; homepage criteria must become real filters.

## Hotel detail `/hotels/[slug]`

Hero/gallery and CTA; highlight strip; sticky section navigation; overview/fact cards; accommodation room cards; dining and board tabs; facilities/activities; wellness; categorized gallery; price guide/inclusions/important information; related hotels; quote form; mobile sticky CTA. Admin: every fact must be supplier-approved structured content, with room/gallery/amenity/package relations and expiry/review metadata. Current helper-generated content is not authoritative.

## Category `/holidays/[category]`

Hero with claimed count; introduction; included-feature card; related-hotel grid; other-category grid. Admin: category fields, hero, feature blocks, hotel assignments, ordering and computed count. Twin-centre currently has no hotels.

## Offers `/offers`

Hero/CTA; three promotional cards; eight deal-hotel cards; why-book benefits; highlighted Long Beach promotion; closing CTA. Admin: offer dates, status, hotel/package relation, price basis, terms, inventory and scheduling.

## Explore `/explore`

Hero; quick stats; destination introduction; six alternating topic sections (beaches, climate, culture, cuisine, activities, nightlife); practical information grid; closing CTA. Admin: rich content, media, source, owner and last/next review date.

## Why Us `/why-us`

Hero; introduction; four benefit cards; protection cards; six service cards; five-step customer journey; reviews; CTA. Admin: claim verification, accreditation IDs, review source and ordering.

## About `/about`

Hero/CTAs; four statistics; company story with image/checklist; four values; four team profiles; six milestones; accreditation block; closing CTA. Admin: stats, rich story, team/reorder, milestone year/event and verified accreditations. Stock portraits must not represent real staff without approval.

## Contact `/contact`

Hero; four channel cards plus office; contact form and confirmation; FAQ list; Google map. Admin: verified channels/hours/address/map, FAQ manager, consent/version and enquiry routing. Current form is simulated.

## Quote `/quote`

Hero/trust indicators; step progress; trip fields; preference fields; customer/contact/consent fields; simulated success; closing trust indicators. Admin: field configuration should be limited; operational rules belong to an enquiry service, not free-form CMS editing.

## Legal pages

- `/terms`: introduction, quotes/availability, payments, changes/cancellations, contact.
- `/privacy`: introduction, collection, use, sharing, rights.
- `/atol`: introduction, meaning, pre-book advice, CAA information.

Admin: versioned rich text, effective date, jurisdiction, compliance approver, publish scheduling and immutable acceptance links where needed.

## Shared blocks

Header has trust/brand strip, desktop menu, Holidays dropdown, mobile Sheet, phone links and quote CTA. Footer has logos/protection art, three link/contact groups and legal row. Chatbot has launcher, transcript, quick replies, input and phone link. All need global-settings ownership; chatbot responses need a verified knowledge/service boundary.

Responsive patterns: stack at small widths, two-column `md`, three/five-column `lg`/`xl`; mobile menu/filter Sheet; CTA stacking; large hero type scales down. Browser verification remains outstanding.
