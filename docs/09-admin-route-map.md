# Recommended admin route map

```text
/admin
├── content
│   ├── pages[/new|/:id]
│   ├── navigation
│   └── footer
├── media[/:id]
├── hotels[/new|/:id]
├── rooms[/:id]
├── hotel-categories
├── locations
├── amenities
├── packages[/new|/:id]
├── package-categories
├── offers[/new|/:id]
├── enquiries[/:id]
├── responses
├── bookings[/new|/:id]
├── customers[/:id]
├── reviews[/:id]
├── seo
├── reports
└── settings
    ├── website
    ├── users
    ├── roles
    └── activity
```

Entity detail routes use tabs without changing primary entity identity, e.g. `/admin/hotels/:id?tab=rooms`. Shareable list filters belong in URL query parameters. Create Booking is `/admin/bookings/new`; enquiry conversion opens it with a server-resolved enquiry reference, never trusted customer data embedded directly in the URL.

Navigation visibility is permission-driven. Global search should reach hotels, packages, bookings, enquiries and customers while preventing cross-role data leakage. Breadcrumbs, back-to-list state and unsaved-change guards are required.
