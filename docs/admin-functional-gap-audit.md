# Admin functional gap audit

Audit date: 22 July 2026  
Scope: standalone frontend repository only

## Classification key

Complete means the current frontend prototype changes typed local state and supplies a usable responsive route. Partial means the core workflow exists but one or more operational controls are absent. Visual-only means controls render without an end-to-end state transition. Backend-only requirements remain not applicable to this phase.

| Route | Module | Current state | Missing capability | Operational impact | Recommended implementation | Priority | Completion status |
|---|---|---|---|---|---|---|---|
| `/login` | Login | Visual-only | Real session/authentication | No security boundary | Keep explicit frontend preview; future identity provider | Future backend | Not applicable |
| `/admin` | Dashboard | Partial | Local KPI synchronization and date range | Metrics do not yet reflect every action | Search/status filter, working pagination, enquiry creation and calendar navigation now complete; derive remaining KPIs locally | High | In progress |
| `/admin/content/pages` | Pages | Partial | Pagination, advanced dates, archive/restore | Large lists and lifecycle incomplete | Shared list controls and persisted lifecycle actions | Medium | Planned |
| `/admin/content/pages/[id]` | Page editor | Partial | Remaining non-home page schemas and route-leave guard | Homepage management was previously generic | All seven homepage sections now use audited, section-specific labels, settings, relationships and repeaters with local persistence/versioning | Medium | In progress |
| `/admin/content/navigation` | Navigation | Partial | Persistence, dropdown tree validation, confirmation | Session-only structure changes | Persist and validate parent relationships | Medium | Planned |
| `/admin/content/footer` | Footer | Partial | Persistence, delete confirmation | Session-only content | Shared persisted collection and confirmation | Medium | Planned |
| `/admin/content/sections` | Global sections | Partial | Persistence, archive/restore | Shared block lifecycle incomplete | Persist status actions | Medium | Planned |
| `/admin/media` | Media | Partial | Filters/tags/pagination, archive/restore | Large asset library hard to operate | Shared filter/pagination lifecycle | Medium | Planned |
| `/admin/hotels` | Hotels | Partial | Pagination, dates, featured, archive/restore, price filter | Catalogue operations incomplete | Expand list standard and lifecycle | High | Planned |
| `/admin/hotels/new`, `/admin/hotels/[id]` | Hotel editor | Partial | Save variants, dirty guard, SEO/featured completeness | Workflow lacks production-like safeguards | Validation and persistent save outcomes | High | Planned |
| `/admin/rooms` | Rooms | Partial | Hotel-dependent room filtering and pagination | Relationship mistakes possible | Enforce hotel-room relationship in controls | High | Planned |
| `/admin/hotel-categories`, `/admin/locations`, `/admin/amenities` | Hotel taxonomies | Partial | Archive/restore, pagination, confirmations | Vocabulary maintenance inconsistent | Shared taxonomy CRUD standard | Medium | Planned |
| `/admin/packages` | Packages | Partial | Pagination, archive/unpublish/schedule/preview filters | Product lifecycle incomplete | Extend persistent statuses and list controls | High | Planned |
| `/admin/packages/new`, `/admin/packages/[id]` | Package editor | Partial | Child price, SEO, related products, save variants | Product record incomplete | Extend typed model/editor validation | High | Planned |
| `/admin/offers` | Offers | Partial | Full discount rules, usage limits, duplicate-code validation | Promotion rules cannot be evaluated | Typed offer editor and validation | High | Planned |
| `/admin/bookings` | Bookings | Partial | Pagination/date/source filters, duplicate/reopen/export | Operational queue incomplete | Shared filters and lifecycle actions | Critical | Planned |
| `/admin/bookings/new` | Manual booking | Partial | Eight-step wizard, capacity/payment validation, customer selection, extras | Manual booking creation is not operationally complete | Build persisted multi-step wizard | Critical | Planned |
| `/admin/bookings/[id]` | Booking detail | Partial | Reopen/duplicate, response, print/download mock, controlled transitions | Change handling incomplete | Add stateful actions and activity events | Critical | Planned |
| `/admin/enquiries` | Enquiry inbox | Partial | Dates/source/read state/pagination, bulk status | Triage at scale incomplete | Expand filters, read state and paging | Critical | Planned |
| `/admin/enquiries/[id]` | Enquiry detail | Partial | Read/unread, quotation, reopen/spam/tags; conversion status sync | Lifecycle not fully represented | Add controlled actions and conversion event | Critical | Planned |
| `/admin/customers` | Customers | Partial | Add/edit/archive/restore, assignment/date/count filters | Customer records cannot be fully maintained | Persistent CRUD and enriched fields | High | Planned |
| `/admin/customers/[id]` | Customer profile | Partial | Editable notes/attachments/assignment/follow-up | Profile mostly read-only | Persistent detail actions | High | Planned |
| `/admin/reviews` | Reviews | Complete frontend prototype | Backend moderation/communication | No production enforcement | Typed persisted review manager with search, filters and lifecycle actions | High | Complete |
| `/admin/seo` | SEO | Partial | Completion score, status/date filters, bulk action | Coverage prioritization limited | Add score, filters and bulk index state | Medium | Planned |
| `/admin/reports` | Reports | Partial | Functional filters and PDF/print mocks | Report controls do not scope output | Add local filters and browser print/download prototypes | Medium | Planned |
| `/admin/settings/users` | Admin users | Partial | Full create/edit, filters/pagination, assignment/workload actions | Staff prototype incomplete | Typed user editor with duplicate email validation | High | Planned |
| `/admin/settings/roles` | Roles | Partial | Action-level permission matrix | Module-level checks too coarse | Add view/create/edit/delete/publish/export/assign/approve/settings matrix | High | Planned |
| `/admin/settings/activity` | Activity | Partial | Shared action recording, dates/export | Module actions are not synchronized | Shared local activity service | High | Planned |
| `/admin/settings/website` | Settings | Partial | Branding/timezone/SEO/legal/social/media/user preferences | Configuration coverage incomplete | Extend typed settings groups | Medium | Planned |
| `/admin/[...slug]` | Placeholder fallback | Inconsistent | Some future destinations still use placeholders | Navigation can suggest unavailable functionality | Reviews and booking calendar replaced; continue replacing operational destinations | High | In progress |

## Cross-cutting findings

- Listing implementations are duplicated and do not share date validation, applied-filter chips, pagination or mobile filter-drawer behavior.
- Several earlier modules use component-local state while newer operational modules use `localStorage`; cross-route mutations therefore do not consistently synchronize.
- Many buttons have real handlers, but some header actions, exports, pagination controls and placeholder routes remain visual-only.
- Loading, empty and error primitives exist, but are not integrated into every module-specific list.
- Confirmation and toast patterns exist with inconsistent adoption.
- The frontend-only boundary is intact: no API, database, payment, upload, email or authorization enforcement exists.

## Extended operational findings

| Capability | Previous state | Current status |
|---|---|---|
| Global command palette and universal search | Static quick links only | Complete frontend prototype with grouped cross-module records, commands, keyboard selection and empty state |
| Notification centre | Three static decorative notifications | Complete frontend prototype with local persistence, unread count, open-related-record, mark-all-read and delete actions |
| Approval/version workflows | Missing across most publishing modules | Content page editor complete; hotel/package/offer/global rollout planned |
| Autosave/draft recovery | Partial local persistence only | Content page fields and sections now persist immediately; other long forms planned |
| Tasks, quotations and payment ledger | Missing | Planned |

This document is updated after each controlled implementation group; “Planned” must not be interpreted as complete.
