# Mauritius Hotels Admin — Master Development Instructions

## 1. Project purpose

This repository contains the standalone frontend administration panel for the Mauritius Hotels customer-facing website.

The admin panel must allow administrators to manage the complete website structure and operational workflows, including:

- Website pages
- Page sections
- Navigation
- Footer
- Global website content
- Media
- Hotels
- Rooms
- Hotel categories
- Locations
- Amenities
- Packages
- Offers
- Promotions
- Bookings
- Enquiries
- Customer responses
- Customers
- Admin users
- Roles
- Permissions
- Assignments
- SEO
- Reports
- Activity logs
- Global settings

This repository must remain independent from the customer-facing website.

---

## 2. Source of truth

Before planning, auditing or implementing any feature:

1. Read this `AGENTS.md` file.
2. Read all relevant documents inside `/docs`.
3. Inspect existing types, routes, components, mock services and data.
4. Use `/docs` as the source of truth for the actual Mauritius Hotels website structure.
5. Use `/public/brand` for approved logo and brand assets.
6. Do not create an unrelated generic admin panel when the audit documents provide actual requirements.

The separate customer-facing audit project is located at:

`E:\MauritiusHotelWebsite-Audit`

It is reference-only.

Do not edit, delete, rename, move, format, refactor or write files inside that project.

---

## 3. Current implementation scope

This phase is frontend-only.

Do not add:

- Real API
- Database
- Backend server
- Real authentication
- Payment integration
- Email integration
- SMS integration
- Cloud file storage
- Prisma
- Drizzle
- Supabase
- Firebase
- Production secrets

Use:

- Strict TypeScript
- Typed domain models
- Mock service interfaces
- Mock service implementations
- Realistic seed data
- Local browser persistence
- Reusable UI components
- Proper state management
- Form validation
- Success and error feedback

The frontend architecture must allow mock services to be replaced by real APIs later without redesigning the UI.

---

## 4. Functional standard

Do not create static visual-only screens where operational interaction is expected.

Every relevant module must support working frontend behaviour:

- View
- Search
- Filter
- Date-range filter
- Sort
- Pagination
- Add new
- Edit
- Duplicate
- Delete
- Archive
- Restore where applicable
- Publish and unpublish
- Status change
- Assignment
- Bulk selection
- Bulk actions
- Reset filters
- Clear search
- Save draft
- Cancel
- Confirmation dialog
- Success toast
- Error feedback
- Empty state
- Loading state
- Validation state
- Mobile responsive behaviour

Use local persistence so mock data does not disappear immediately after page refresh.

---

## 5. Filter requirements

Every listing page must be audited for appropriate filters.

Do not use the same generic filters everywhere.

Add module-specific filters such as:

- Keyword search
- Date range
- Created date
- Updated date
- Status
- Category
- Location
- Hotel
- Room
- Package
- Offer
- Customer
- Booking source
- Payment status
- Booking status
- Enquiry status
- Assigned user
- Priority
- Featured status
- Published status
- Price range
- Check-in date
- Check-out date
- Follow-up date
- Last response date
- Activity type
- Admin role
- User status

Every filter system must include:

- Apply filters
- Reset filters
- Active filter count
- Active filter chips where useful
- Clear individual filter
- Clear all
- Mobile filter drawer
- Desktop filter bar or popover
- Correct empty results state

---

## 6. Date range rules

Add date-range controls wherever dates affect operational decisions.

Relevant modules include:

- Dashboard
- Bookings
- Enquiries
- Customers
- Packages
- Offers
- Reports
- Activity log
- Admin users
- Reviews
- Media library
- Content updates
- Arrivals and departures

Date-range fields must provide:

- Start date
- End date
- Validation
- Clear action
- Presets where useful:
  - Today
  - Yesterday
  - Last 7 days
  - Last 30 days
  - This month
  - Last month
  - Custom range

Invalid ranges such as end date before start date must not be accepted.

---

## 7. Create and edit flow standard

Every create or edit flow must include:

- Clear page title
- Breadcrumbs
- Required field indicators
- Grouped form sections
- Appropriate input controls
- Inline validation
- Save draft where applicable
- Save and continue
- Save and close
- Cancel
- Unsaved changes warning
- Confirmation when leaving
- Success toast
- Error state
- Responsive sticky action bar
- Summary or preview where useful

Do not place every field inside one unstructured long form.

Use:

- Tabs
- Sections
- Accordions
- Drawers
- Repeaters
- Checklists
- Multi-select controls
- Date pickers
- File selectors
- Relationship selectors

according to the content type.

---

## 8. Manual booking creation workflow

The admin must support a complete manual booking creation flow.

Required stages:

1. Booking source
2. Existing or new customer
3. Customer contact information
4. Guest details
5. Hotel selection
6. Room selection
7. Package selection where applicable
8. Check-in and check-out dates
9. Guest count
10. Room allocation
11. Add-ons
12. Special requests
13. Pricing
14. Discounts
15. Taxes and fees
16. Payment status
17. Amount paid
18. Remaining balance
19. Assigned staff member
20. Priority
21. Internal notes
22. Customer-facing notes
23. Attachments
24. Review summary
25. Save draft or create booking
26. Confirmation result
27. Booking activity timeline

The flow must validate:

- Required customer fields
- Date order
- Guest capacity
- Hotel and room relationships
- Amount calculations
- Payment totals
- Required booking status
- Duplicate booking reference

Support:

- Draft booking
- Confirmed booking
- Pending booking
- Reschedule
- Cancel
- Refund placeholder
- Duplicate booking
- Print confirmation mock
- Download confirmation mock

---

## 9. Enquiry handling workflow

The admin must support the complete enquiry lifecycle:

1. Enquiry received
2. Unread or read
3. Review enquiry
4. Assign staff member
5. Set priority
6. Add internal note
7. Send mock response
8. Add attachment
9. Set follow-up date
10. Change enquiry status
11. Create quotation
12. Convert enquiry to booking
13. Close enquiry
14. Reopen enquiry
15. View complete conversation timeline

Enquiry statuses should include suitable values such as:

- New
- Open
- In Review
- Awaiting Customer
- Follow-up Required
- Quotation Sent
- Converted
- Closed
- Spam

Converting an enquiry to booking must prefill:

- Customer
- Contact details
- Hotel or package interest
- Guest count
- Travel dates
- Customer message
- Assigned staff member
- Internal history reference

---

## 10. Packages and offers workflow

Package management must support:

- Create package
- Edit package
- Duplicate package
- Archive package
- Delete package
- Publish
- Unpublish
- Schedule publication
- Category assignment
- Hotel relationship
- Room relationship
- Media
- Duration
- Itinerary
- Inclusions
- Exclusions
- Terms
- Base price
- Previous price
- Child price
- Promotional price
- Currency
- Availability dates
- Booking window
- Featured status
- SEO
- Preview

Offer management must support:

- Offer name
- Offer code
- Offer type
- Percentage or fixed discount
- Minimum spend
- Maximum discount
- Start and end date
- Applicable hotels
- Applicable rooms
- Applicable packages
- Usage limit
- Per-customer limit
- Active status
- Scheduled status
- Expired status
- Draft status
- Terms
- Priority
- Display badge

Validate overlapping dates and invalid price or discount values.

---

## 11. Admin users, registration and assignment

The admin users module must support a complete frontend registration and management flow:

- Add admin user
- Invite user mock flow
- Edit user
- Activate
- Suspend
- Deactivate
- Delete
- Restore where applicable
- Assign role
- Assign permissions
- Assign hotels
- Assign packages
- Assign enquiries
- Assign bookings
- View workload
- View assigned records
- Last active
- User status
- Activity history
- Reset password mock action
- Resend invitation mock action

User creation fields should include:

- Full name
- Email
- Phone
- Job title
- Department
- Role
- Status
- Assigned locations
- Assigned hotels
- Permission overrides
- Profile image
- Notes

Prevent duplicate email addresses in mock data.

---

## 12. Roles and permissions

Create a visual permission matrix for:

- View
- Create
- Edit
- Delete
- Publish
- Export
- Assign
- Approve
- Manage settings

Apply it across:

- Dashboard
- Content
- Media
- Hotels
- Rooms
- Packages
- Offers
- Bookings
- Enquiries
- Customers
- Reviews
- SEO
- Reports
- Admin users
- Activity logs
- Settings

Frontend permissions are prototype-level only and must not be presented as secure backend authorization.

---

## 13. Responsive and design standards

Use the audited website’s:

- Logo
- Brand colours
- Fonts
- Border radius
- Visual direction
- Premium travel identity

The admin must remain:

- Minimalistic
- Professional
- Premium
- Balanced
- Aligned
- Responsive
- Easy to scan
- Operationally efficient
- Breathable without excessive spacing

Prevent:

- Overlap
- Horizontal page overflow
- Clipped dropdowns
- Broken tables
- Content touching card edges
- Modals outside viewport
- Drawers wider than screen
- Sticky actions covering content
- Inconsistent spacing
- Excessive shadows
- Excessive gradients
- Random colours
- Tiny controls
- Oversized headings
- Empty oversized cards
- Mobile navigation issues

---

## 14. Quality process

Before implementation:

1. Audit the complete existing admin project.
2. Identify missing functionality.
3. Map every issue to a module and route.
4. Create a prioritized implementation plan.
5. Create a Git checkpoint.
6. Implement in controlled groups.
7. Preserve stable completed work.
8. Run lint.
9. Run production build.
10. Test all routes and interactions.
11. Test responsive widths.
12. Document completed and remaining work.

Do not claim a flow works unless it has been implemented and tested.