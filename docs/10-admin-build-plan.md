# Recommended admin build plan

No admin implementation belongs in this audit repository.

1. **Discovery and compliance:** verify legal entity, memberships, users/roles, enquiry SLA, booking ownership, supplier feeds, privacy/retention and whether the product is enquiry-led or transactional.
2. **Foundations:** separate repository/application; authentication, RBAC, audit log, database migrations, API conventions, validation, error/observability, design tokens and accessible shell.
3. **Website content:** settings, media, pages/sections, navigation/footer, preview/version/publish workflow and SEO.
4. **Hotel catalogue:** hotels, locations, categories, rooms, amenities, policies, galleries and supplier approval/review controls.
5. **Products and offers:** packages, itinerary, inclusions/exclusions, price basis, date/occupancy rules, promotions and expiry automation.
6. **Enquiry operations:** real public endpoint, consent/spam controls, inbox, assignment, responses, follow-ups, CRM/email integration and delivery monitoring.
7. **Booking operations:** quote versions, conversion, booking/customer records, traveller data, status transition rules, notes/history, documents and change/cancellation cases.
8. **Payments:** provider integration/tokenization, schedules, reconciliation, refunds and finance permissions; no raw card storage.
9. **Reporting and hardening:** dashboards/reports, accessibility, responsive/device testing, security/privacy review, load/backup/restore, migration rehearsal and staff training.

Each phase requires schema/API tests, RBAC tests, audit-history tests, unit/integration/E2E coverage, seeded non-production data, acceptance criteria and rollback. Do not migrate synthetic hotel facts, fake-success submissions, placeholder address, stock staff identities, conflicting ATOL numbers or derived price bands as approved content.
