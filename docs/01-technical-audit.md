# Technical audit

## Verified architecture

- Next.js 16.2.0 App Router, React/React DOM 19, TypeScript 5.7.3, ES modules.
- Tailwind CSS 4.2 through PostCSS; `tw-animate-css`; `clsx`, `tailwind-merge` and class-variance-authority.
- Radix UI/shadcn-style primitives; Lucide icons; Embla carousel dependency; React Hook Form and Zod are installed but public forms use local React state/native validation instead.
- Static/SSG architecture. The production build generated 29 pages: 13 public route patterns, 6 category instances, 10 hotel instances and the framework not-found page.
- Source areas: `app/` routes, `components/layout`, `components/home`, `components/hotels`, `components/ui`, `lib/data.ts`, `hooks/`, `public/` and active `app/globals.css`.

## Data and state

Content is hard-coded in `lib/data.ts` and page-local arrays. There is no CMS, JSON content repository, database, API route, server action, authentication, customer store or booking service. Client state uses React `useState`, `useEffect`, `useMemo` and URL search parameters. No global store is present.

## Global composition

`RootLayout` sets global metadata, viewport, icons and production-only Vercel Analytics. Each page repeats `Header`, `Footer` and delayed `ChatbotWidgetLoader`; no shared route-group layout provides them. Header supplies desktop navigation/holiday menu and a mobile Sheet. Footer supplies site/category/legal navigation and contact/protection content.

## Interaction inventory

- Homepage 20-image timed hero with fade/zoom; search criteria forwarded to `/hotels`.
- Hotels: text, board, coast, star and price filters; sort; mobile filter Sheet.
- Hotel details: timed hero gallery, tabs/anchors, gallery categories and quote form.
- Quote: three local-state steps. Contact, newsletter and hotel enquiries simulate success without transmitting data.
- Chat: delayed fixed widget with local keyword responses.
- Installed primitives include dialogs, drawers, accordions, tabs, carousels, popovers, menus, tooltips and more; installation does not mean public usage.

## Booking audit

No booking flow exists. The customer can browse static prices, open contact/quote pages, invoke telephone/email/WhatsApp links or receive a false-positive form success state. There is no availability, live pricing, basket, traveller record, payment, confirmation or cancellation operation.

## SEO, validation and errors

Global metadata exists; hotel/category metadata is generated; offers/explore/why-us define metadata. Several fixed routes inherit global metadata. No sitemap, robots config, canonical, metadata base, structured data or social preview image was found. Native `required` is the primary form validation. There is no server validation, error response, retry, offline state or submission observability. Unknown hotel/category slugs correctly use `notFound()`.

## Inconsistencies and duplication

- Category claims 39/40/36/19/16/14 properties but relationships resolve to 4/5/6/1/3/0.
- ATOL number 5744 conflicts with contact FAQ number 1234; placeholder London address and generic map exist.
- Detailed hotel rooms, facilities, dining, wellness and price bands are synthesized by helpers.
- `hooks/use-mobile.ts` and `hooks/use-toast.ts` are duplicated under `components/ui`.
- `styles/globals.css` is not the stylesheet imported by the root layout.
- Several large/duplicate/placeholder local media files are unused.
- Mojibake occurs in literals such as `30Â°C` and `hotelâ€™s`.

## Verification

`npm run typecheck` and `npm run build` passed on 22 July 2026. The production build compiled 29 static outputs. The development server was exercised at `http://localhost:3000`: all 27 valid generated customer URLs returned HTTP 200 and invalid hotel/category slugs returned HTTP 404. This verifies server rendering and route resolution, not visual layout.

The configured browser runtime reported no available browser backends. Pixel-level rendering, client interaction execution, device viewports, keyboard order and screen-reader behavior therefore remain explicitly unverified; source-backed behavior is labelled as inferred in this handoff.

## Accessibility and performance observations

- The home hero has no semantic `<h1>` in the server-rendered HTML; its primary visible heading is an `<h2>`.
- Timed hero rotation has no pause control or reduced-motion branch.
- Several form labels are visually adjacent but not programmatically connected to the Radix trigger; submission errors are not summarized or focused.
- Remote and local media are a performance risk: 20 local hero images total roughly 214 MB, with individual files above 20 MB. Many content images use raw `<img>` and remote URLs.
- No automated accessibility, unit, integration or end-to-end tests were found.

## Audit asset handoff

`admin-handoff/brand-assets` contains only identity/protection assets already used by the website: the Mauritius Holidays Direct logo, Tropical Holidays Direct parent logo, Trustpilot rating strip, ATOL badge, ABTA badge and favicon/apple-icon variants. These are copies for reuse/provenance review; trademark, accreditation and usage approval must be confirmed before production use.
