<!-- BEGIN:nextjs-agent-rules --># Mauritius Hotels Admin Development Rules

## Source of truth

Before planning or implementing any feature, read the relevant documents inside `/docs`.

The files inside `/docs` contain the audited structure of the separate customer-facing Mauritius Hotels website.

Use those documents to determine:

- Admin modules
- Routes
- Pages
- Sections
- Content fields
- Hotel structure
- Package structure
- Booking workflow
- Enquiry workflow
- Media requirements
- Design tokens
- Responsive requirements

Do not invent a generic admin structure when the audited website provides the required information.

## Project separation

This repository is only for the standalone admin frontend.

Do not modify or import source code from:

`E:\MauritiusHotelWebsite-Audit`

The audit website is reference-only.

## Current implementation scope

- Frontend only
- No API
- No database
- No backend authentication
- No payment integration
- No real file storage

Use strict TypeScript, typed mock data, mock services and local persistence where appropriate.

## Design

Use the audited website branding from `/docs` and `/public/brand`.

The interface must remain:

- Premium
- Professional
- Minimal
- Balanced
- Aligned
- Responsive
- Breathable without excessive spacing
- Free from overlap and horizontal overflow
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
