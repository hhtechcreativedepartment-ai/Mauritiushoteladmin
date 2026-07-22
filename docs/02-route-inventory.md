# Route inventory

| Route | Title source | Purpose | Header/hero | Relationships and primary actions |
|---|---|---|---|---|
| `/` | Global metadata | Marketing/conversion home | Shared header; rotating image hero | Six categories, featured hotels; quote, hotel search, newsletter |
| `/hotels` | Route metadata | Browse inventory | Shared header; no image hero | All 10 hotels; filter/sort; details/contact |
| `/hotels/[slug]` | Hotel-generated metadata | Hotel sales detail | Shared header; timed gallery hero | One hotel, related hotels; anchor enquiry |
| `/holidays/[category]` | Category-generated metadata | Holiday-type landing | Shared header; category image hero | Category-to-hotel relation; contact/details |
| `/offers` | Route metadata | Promotions | Shared header; image hero | Three promotions, eight deal hotels, Long Beach feature |
| `/explore` | Route metadata | Destination guide | Shared header; image hero | Six topics, six practical facts; quote/hotels |
| `/why-us` | Route metadata | Trust and service | Shared header; image hero | Benefits, protection, reviews; quote/hotels |
| `/about` | Global fallback | Company story | Shared header; colored/image treatment | Stats, values, team, timeline; quote/contact |
| `/contact` | Global fallback | Contact and enquiry | Shared header; image treatment | Channel cards, form, FAQ, map |
| `/quote` | Global fallback | Three-step enquiry | Shared header; image treatment | Trip/preferences/customer fields |
| `/terms` | Global fallback | Booking terms summary | Shared header; no hero image | Four legal text sections |
| `/privacy` | Global fallback | Privacy summary | Shared header; no hero image | Four legal text sections |
| `/atol` | Global fallback | ATOL summary | Shared header; no hero image | Three text sections; CAA outbound link |

Generated paths: 10 hotel slugs and six category slugs. Invalid dynamic values render the framework not-found page. Fixed public page patterns: 11; dynamic patterns: 2; generated customer-facing pages: 29 including not-found.

## Exact generated URL inventory and local response

All paths below returned HTTP 200 on 22 July 2026.

| Group | Exact URLs |
|---|---|
| Fixed | `/`, `/hotels`, `/offers`, `/explore`, `/why-us`, `/about`, `/contact`, `/quote`, `/terms`, `/privacy`, `/atol` |
| Hotels | `/hotels/veranda-grand-baie`, `/hotels/long-beach`, `/hotels/lux-belle-mare`, `/hotels/maritim-resort-spa`, `/hotels/heritage-awali`, `/hotels/the-residence`, `/hotels/intercontinental`, `/hotels/constance-belle-mare`, `/hotels/shangri-la-le-touessrok`, `/hotels/one-and-only-le-saint-geran` |
| Holiday categories | `/holidays/all-inclusive`, `/holidays/honeymoon`, `/holidays/family`, `/holidays/wedding`, `/holidays/golf`, `/holidays/twin-centre` |

Negative checks `/hotels/not-a-hotel` and `/holidays/not-a-category` returned HTTP 404. The server-rendered response pass does not replace browser visual/interaction testing.

All routes include Footer and delayed Chatbot except the framework not-found page. No authenticated, account, checkout, booking-management or API routes exist.
