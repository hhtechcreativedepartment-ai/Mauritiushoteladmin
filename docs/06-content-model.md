# Recommended admin content model

All entities should include UUID, created/updated timestamps, creator/updater, status where relevant, version and soft-delete/archive metadata.

| Model | Core fields (`*` required) | Relationships / validation | Admin control; list/search/filter/bulk |
|---|---|---|---|
| Page | title*, slug*, template*, status*, locale, publish dates | unique slug/locale; sections, SEO | text/select/schedule; title/status/template/date; search title/slug; publish/archive |
| Page Section | page*, type*, heading, eyebrow, order*, visibility, payload | ordered child blocks; schema by type | section builder; filter page/type/status; reorder/duplicate/hide |
| Content Block | section*, type*, content, media, CTA, order | typed schema; link validation | rich text/media/link controls; reorder/duplicate/archive |
| Navigation Item | menu*, label*, destination*, parent, order, target | no cycles; internal route or valid URL | tree editor; menu/visibility filters; reorder/enable |
| Footer Column | title*, order*, links, content | link items/navigation refs | repeaters; reorder/publish |
| Media Attachment | file*, type*, alt decision*, credit, rights*, focal point, dimensions | MIME/size; rights expiry | uploader/cropper; thumbnail/name/type/rights; replace/archive |
| Hotel | name*, slug*, supplier ref, rating, status, summary, description, check-in/out, location*, categories, contact/policies | unique slug/ref; approved facts | tabs; list name/location/rating/status; search; publish/archive |
| Hotel Category | name*, slug*, description, media, order, status | M:N hotels; computed count | category form; reorder/publish |
| Hotel Location | name*, region/coast*, address, lat/lng, transfer time | coordinates/ranges | map/address; region/status filters |
| Room Type | hotel*, name*, code, description, occupancy*, size, bedding, view, amenities, status | unique code per hotel; occupancy rules | tabbed form; hotel/name/occupancy/status; clone/archive |
| Room Gallery | room*, media*, order, caption | image-only, unique order | media picker/reorder; bulk attach/remove |
| Amenity | name*, group*, icon, description, charge basis | unique normalized name | select/icon; group/search; merge/archive |
| Policy | hotel*, type*, title*, body*, effective/review dates | approved version; future review | rich text/date; type/hotel/review filters |
| Package | title*, code*, status*, hotels, category, nights, itinerary, dates, occupancy, board, inclusions/exclusions | valid sell window; price required | multi-tab wizard; code/title/date/status; duplicate/archive |
| Package Category | name*, slug*, description, order | M:N package | select/reorder; publish/archive |
| Package Itinerary | package*, day/order*, title*, description, location/media | unique day/order | repeatable timeline; reorder/duplicate |
| Inclusion / Exclusion | package*, type*, text*, order | non-empty, no duplicate | checklist/repeater; reorder |
| Price | package*, currency*, amount*, basis*, dates*, occupancy, original amount | positive; end≥start; like-for-like comparison | money/date grid; filters currency/date/status; expire/export |
| Promotional Offer | title*, code, status*, start/end*, packages/hotels, badge, terms*, priority | no invalid dates; approved claims | schedule/form; status/date/relation; activate/expire |
| Customer | name*, email/phone*, preferences, consent refs | normalized contact; merge duplicates | profile; search name/email/phone; export/delete per policy |
| Enquiry | customer*, source*, status*, trip fields, hotel/package interest, assignee, priority, follow-up | at least one contact; consent evidence | inbox/detail; status/source/assignee/priority/date; assign/close/export |
| Customer Response | enquiry*, channel*, direction*, body/summary*, timestamp* | immutable communication event | timeline composer; channel/date filters |
| Internal Note | parent enquiry/booking*, author*, body*, visibility, timestamp* | staff-only; append/audit | timeline note; pin/unpin |
| Booking | reference*, customer*, status*, package/hotel*, travellers, dates, totals, assignee | valid dates/travellers; immutable reference | booking wizard/tabs; ref/customer/status/date; assign/export |
| Booking Status | code*, label*, order*, terminal flag | controlled transitions | settings select; reorder/disable |
| Payment Status | booking*, state*, due/paid amounts, due date, transaction refs | paid≤total; audited changes | payment tab; state/due filters; remind/export |
| Review | customer/source*, hotel/package, rating*, text*, consent/status | rating 1–5; moderation/source | moderation queue; rating/status/hotel; approve/reject |
| SEO Metadata | owner page/hotel/category*, title, description, canonical, OG media, index flags | length warnings; one per locale | SEO panel/preview; missing/error filters; bulk noindex |
| Global Website Settings | brand identity*, channels, hours, logos, memberships, analytics/consent settings | singleton; compliance approval | grouped settings; versioned publish |

Status defaults: content `draft/review/approved/scheduled/published/expired/archived`; hotel/package `draft/active/inactive/archived`; offer adds `scheduled/expired`; review `pending/approved/rejected`; enquiry/booking/payment use the controlled workflows in document 08.
