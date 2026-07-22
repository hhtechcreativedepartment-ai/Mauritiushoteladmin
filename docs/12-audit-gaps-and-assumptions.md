# Audit gaps and assumptions

## Unverified

- Pixel-perfect rendering, browser compatibility, real-device layout, keyboard order, screen-reader output, reduced-motion and performance metrics: browser runtime returned zero available backends. Local server-rendered response status was verified separately for every generated URL.
- Production environment variables, hosting, CDN behavior, analytics data, traffic, uptime and real SEO indexation.
- Legal entity/address, ATOL/ABTA/IATA identifiers, award claims, Trustpilot profile/score, review consent, staff identities, traveller/partner counts and image rights.
- Hotel supplier facts, room/occupancy/dining/facility accuracy, availability, offer terms and pricing correctness.
- Whether a separate CRM, email process, CMS, booking engine, payment provider or admin system exists outside this repository.
- Current travel/visa/health/airline guidance; no sources or review dates are stored.

## Explicit non-assumptions

Installed UI packages were not counted as implemented functionality. Form success screens were not treated as delivery. Static prices were not treated as availability. Generated hotel-detail prose was not treated as verified supplier content. Category marketing counts were not reconciled to hidden inventory. No admin technology/provider was selected.

## Quantitative summary

- Public route patterns: 13; generated build pages: 29 including not-found.
- Verified JSX section elements: 64, plus global Header, Footer and Chatbot blocks.
- Website-specific reusable components: 14; page components: 13; large generic primitive library also present.
- Primary content types: pages/sections, navigation/footer, hotels, holiday categories, offers/packages, destination guide, trust claims, reviews, team/milestones, media, legal content and enquiries.
- Required admin modules: dashboard; content/pages/sections/navigation/footer; media; hotel catalogue/rooms/taxonomies; packages/prices/offers; enquiries/responses; bookings/payments/customers; reviews/SEO/reports; users/roles/activity/settings.
- Main technical risks: non-delivering forms, no booking backend, synthetic facts/prices, inconsistent compliance identity, misleading counts, oversized/remote imagery, stale advice, incomplete SEO/accessibility/error handling and no automated tests.
- Missing information: verified business/compliance data, supplier catalogue/contracts, offer rules, operational workflows, integration choices, privacy/retention policy, user roles and media rights.

Recommended frontend phases are documented in `10-admin-build-plan.md`. This audit stops at documentation; no admin, API or database implementation was started.

## Required follow-up evidence

Before admin design/build, obtain: a browser/device visual QA pass; approved logo/accreditation files and usage rights; verified business address and membership numbers; supplier-approved hotel/package data; enquiry and booking operational owners; form delivery/CRM requirements; privacy retention and consent wording; accessibility target; analytics/SEO baselines; and a decision on enquiry-only versus transactional booking scope.
