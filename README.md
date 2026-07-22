# Mauritius Hotels Admin

A standalone, frontend-only administration workspace for Mauritius Holidays Direct. Phase 1 establishes the professional admin shell, responsive navigation, reusable UI system, mock-service boundary, dashboard, login preview, and future-module route foundations.

## Phase 1 scope

- Branded frontend login at `/login` (demonstration only)
- Responsive admin shell at `/admin`
- Collapsible desktop sidebar, tablet rail, and mobile navigation drawer
- Header search, notifications, profile menu, and breadcrumbs
- Reusable cards, buttons, inputs, selects, checklists, badges, tables, mobile record cards, modals, drawers, confirmation dialogs, and toast feedback
- Loading, empty, error, and 404 states
- Initial dashboard populated through a typed mock service
- Working placeholder routes for future content, hotel, package, booking, customer, reporting, and administration modules

## Phase 2: Website Content Management

Phase 2 replaces the content placeholders with frontend mock management tools based on the audited customer website rather than a generic CMS:

- Audited page inventory with status, route, template, section count, search and filtering
- Page editor for the real homepage, listings, detail templates, category, offers, destination, company, contact, quote and legal pages
- Section add, edit, duplicate, delete, enable/disable and accessible reorder controls
- Hero, text, card, hotel grid, review, form, legal, CTA, gallery and fact section types
- Image, video, attachment, button and internal/external link fields
- Desktop, tablet and mobile content previews
- Basic per-page SEO title, description, canonical and no-index controls
- Header navigation, footer column, global section and media-library mock CRUD
- Media type, alternative text, rights status, usage and file metadata

All mutations are intentionally limited to the current browser session. They demonstrate frontend workflows and do not update the separate customer website.

## Phase 3: Hotels and Room Management

Phase 3 replaces the hotel catalogue placeholders with audited, frontend-only workflows:

- Ten audited hotel records with search, category/location/status filters, sorting, selection and bulk status actions
- Add, edit, duplicate, remove and status management using browser-session mock state
- Hotel overview, supplier reference, slug, star rating, location, categories, visibility and listing order
- Room types with capacity, children, floor area, beds, room amenities and date-labelled GBP guide prices
- Hotel amenities grouped across hotel, room, dining, wellness and activity detail sections
- Version-ready hotel policies with effective and review dates
- Ordered image, video and attachment references without real file upload
- Hotel-to-package relationship previews without package availability or pricing logic
- Dedicated hotel category, location, amenity and cross-hotel room managers

Audited customer-site hotel names and route relationships are represented, but synthesized descriptions, room facts and guide prices remain clearly marked mock data pending supplier approval.

## Phase 4: Packages and Offers

Phase 4 replaces the package and offer placeholders with frontend-only product workflows based on the audited `/offers` composition and recommended content model:

- Package catalogue with search, status/category/hotel filters, selection and bulk status actions
- Add, edit, duplicate and remove package workflows using browser-session mock state
- Package categories, duration, board basis, sales dates and travel dates
- Included hotel and eligible room relationships using the Phase 3 catalogue
- Dated GBP guide prices, occupancy basis and like-for-like previous-price fields
- Ordered day-by-day itinerary, inclusions, exclusions and package terms
- Image and video references without real uploads
- Promotional offers with badges, headlines, priorities, start/end dates and publish status
- Offer-to-package and offer-to-hotel relationships

Package values, prices, availability, benefits and promotional terms are mock operational data. They require supplier and commercial approval before any future publication.

## Phase 5: Bookings and Enquiries

Phase 5 adds frontend-only operational workflows aligned with the audited quote-led customer journey:

- Booking list, creation, detail and editing with search, filters, assignment and bulk status actions
- Booking, payment and follow-up status management with customer, guest, stay and package details
- Price breakdowns, internal notes, attachment metadata, cancellation, rescheduling and activity timelines
- Enquiry inbox with priority, staff assignment, follow-up dates, conversation history and bulk actions
- Mock reply composer, internal notes, close workflow and enquiry-to-booking conversion with prefilled fields
- Browser-local persistence through typed mock service boundaries; no customer communication or payment processing

Operational records use fictional contact details and demonstration values. Clearing browser storage restores the seeded mock dataset.

## Phase 6: Customers, SEO, Reports and Administration

Phase 6 completes the frontend operational administration layer:

- Customer directory and profiles with booking/enquiry history, notes, tags, attachment metadata and communication timelines
- SEO coverage workspace for audited pages, hotels and categories with title, description, social image, canonical and index controls
- Mock booking, conversion, hotel, package, revenue, cancellation and source reporting
- Admin-user lifecycle, roles, visual permission matrices and activity-log prototypes
- Website contacts, booking defaults, currency, date format and notification preferences
- Browser-local persistence for editable prototypes through typed mock-service boundaries

Users and permissions are visual prototypes only. Production use requires backend authentication, authorization and immutable audit enforcement.

## Architecture

```text
src/
  app/                    Next.js App Router pages, layouts, route states
  components/
    feedback/             Loading, empty, error, overlays, and toasts
    forms/                Labelled form controls and checklists
    layout/               Admin shell, containers, and page headers
    tables/               Desktop table and mobile record patterns
    ui/                   Buttons, cards, and status badges
  data/mock/              Typed demonstration datasets
  features/               Dashboard and placeholder module compositions
    content/              Audited page, section and website-structure managers
    hotels/               Hotel, room, policy, media and taxonomy managers
    packages/             Package, itinerary, pricing, category and offer managers
    operations/           Booking and enquiry operational workflows
    administration/       Customers, SEO, reports, users, roles and settings
  hooks/                  Shared client hooks, including local collection persistence
  lib/                    Framework-independent helpers
  services/
    interfaces/           Replaceable frontend service contracts
    mock/                 In-memory mock implementations
  types/                  Shared strict TypeScript models
```

The `[...slug]` admin route supplies polished placeholder views for Phase 1 navigation destinations. Future phases can replace individual destinations with dedicated route pages without changing the global shell or shared component system.

## Frontend-only limitations

This repository intentionally contains:

- No API routes or server actions
- No database, ORM, or server persistence layer
- No backend authentication or authorization
- No real booking, enquiry, content, upload, payment, or notification operations
- No imports from the separate customer website project

Login fields and admin actions are visual demonstrations. Data comes from typed local mock files through service interfaces designed to be replaced later by an approved external API implementation.

Phase 5 mutations persist only in the current browser's `localStorage` (`mhd:bookings` and `mhd:enquiries`). Mock replies, attachments and payment statuses are UI records only: they do not send messages, upload files, charge cards or contact external systems.

Phase 6 customer, SEO, user, role and website-setting changes also remain browser-local. Report values are fictional demonstrations and must not be treated as financial or performance records.

## Brand system

The interface uses the approved assets in `public/brand` and the audited navy/cyan OKLCH palette, Playfair Display headings, Inter operational typography, moderate radii, restrained shadows, and reduced-motion support. Compliance artwork is not used to assert unverified business claims.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login).

Quality checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Responsive targets

The layout is designed for 1440, 1280, 1024, 768, 430, 390, and 360px widths. Breakpoint behavior includes a persistent desktop sidebar, compact tablet rail, mobile drawer, adaptive page actions, responsive cards, and a dedicated mobile alternative to operational tables.

## Repository separation

The customer-facing audit project at `E:\MauritiusHotelWebsite-Audit` is reference-only and must never be edited or used as an application-code dependency. This admin remains an independent Git repository.
