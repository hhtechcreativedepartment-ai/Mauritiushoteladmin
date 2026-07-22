# Admin information architecture

## Shared interaction contract

All list modules need query-backed search, filters, sortable columns, pagination, saved views, column choice, selection and permitted bulk actions. Add/edit uses full pages for complex hotel/package/booking records and drawers for short taxonomy/settings edits. Destructive actions require confirmation modal, impact summary and archive-first behavior. Every view needs skeleton loading, actionable error/retry, permission-aware empty state and unsaved-change protection.

| Module | Purpose/routes | Table, filters and actions | Add/edit/detail UI |
|---|---|---|---|
| Dashboard | `/admin` | KPIs, enquiry queue, follow-ups, bookings, expiring offers/content | configurable cards; error/empty per card |
| Website Content | `/admin/content` | type/status/owner/update; search title | content hub with quick-create dropdown |
| Page Manager | `/admin/content/pages`, `/new`, `/:id` | title, route, template, status, published, updated | full editor; sections/SEO/history tabs; preview/publish |
| Section Editor | page detail `/sections` | order/type/visibility | builder; insert drawer, settings drawer, duplicate/reorder; delete modal |
| Navigation Manager | `/admin/content/navigation` | menu/tree/status | drag tree; item drawer; cycle/link checks |
| Footer Manager | `/admin/content/footer` | column/order/status | column/link repeaters; live preview |
| Media Library | `/admin/media`, `/:id` | thumbnail/name/type/size/rights/usage | upload modal; metadata drawer; replace/archive/bulk tag |
| Hotels | `/admin/hotels`, `/new`, `/:id` | name, location, rating, categories, status, updated | full tabs: overview, rooms, dining, amenities, policy, media, packages, SEO, history |
| Room Types | `/admin/rooms`, `/:id` | room, hotel, occupancy, status | drawer for simple, full detail for galleries/rates; clone/archive |
| Categories/Locations/Amenities | `/admin/hotel-*` | name/group/count/status | drawer CRUD; merge/reassign modal; bulk enable/archive |
| Packages | `/admin/packages`, `/new`, `/:id` | code/title/hotel/category/dates/from-price/status | wizard then tabs: itinerary, inclusions, pricing, offers, SEO, history |
| Package Categories | `/admin/package-categories` | name/count/order/status | drawer/reorder/archive |
| Offers | `/admin/offers`, `/new`, `/:id` | title/code/relations/start/end/status/priority | schedule form; preview; activate/expire/duplicate |
| Bookings | `/admin/bookings`, `/new`, `/:id` | reference/customer/travel/status/payment/assignee/total | create wizard; summary, travellers, itinerary, payment, messages, notes, history tabs |
| Enquiries | `/admin/enquiries`, `/:id` | ID/customer/interest/status/source/priority/assignee/follow-up | triage drawer; full timeline; assign/respond/quote/convert/close |
| Customer Responses | embedded + `/admin/responses` | customer/channel/direction/date/owner | response composer modal/drawer; templates; immutable sent log |
| Customers | `/admin/customers`, `/:id` | name/email/phone/enquiries/bookings/value/updated | profile tabs; merge modal; consent/export/delete request |
| Reviews | `/admin/reviews`, `/:id` | author/rating/hotel/source/status/date | moderation detail; approve/reject/feature bulk |
| SEO | `/admin/seo` | entity/title/index/status/issues/updated | SEO drawer/preview; missing metadata and broken-link views |
| Reports | `/admin/reports` | report/date/team/source/status | parameter drawer; charts/tables; export; no silent partial data |
| Admin Users | `/admin/settings/users` | name/email/role/status/last active | invite modal; user detail; suspend/reset access |
| Roles & Permissions | `/admin/settings/roles` | role/users/scope/updated | permission matrix; clone; impact modal |
| Activity Log | `/admin/settings/activity` | time/actor/action/entity/IP/result | immutable detail drawer; filter/export, no edit/delete |
| Website Settings | `/admin/settings/website` | grouped singleton settings | brand/contact/protection/integration/consent tabs; approve/publish |

Dropdowns use controlled vocabularies for status, source, channel, priority, category, board, coast and assignment. Checklists suit amenities/inclusions/permissions. Tabs suit dense entity details. Drawers suit quick inspection and taxonomy edits; modals suit confirmation, response sending and focused actions, not long forms.
