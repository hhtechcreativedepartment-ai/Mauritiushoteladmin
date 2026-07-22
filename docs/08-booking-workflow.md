# Booking and customer-response workflow

## Enquiry lifecycle

`new → under_review → assigned → contacted → awaiting_customer → quote_in_preparation → quote_sent → negotiating → converted` or `closed_lost/spam/duplicate`. Reopening requires reason and activity entry. Priority: low, normal, high, urgent. Sources: home search, hotel page, category, offer, contact, quote, phone, email, WhatsApp, referral, manual/other.

On receipt: validate/dedupe customer, record source/consent, assign SLA and owner, show requested trip/hotel/package. Review then contact via logged channel. Responses append to an immutable customer timeline; internal notes remain staff-only. Follow-up date, task owner and outcome are required when awaiting customer.

## Quote and conversion

Create a versioned quote from enquiry: travel dates, travellers, origin, selected hotel/room/package, board, inclusions/exclusions, line prices, currency, expiry and terms. Sending records version/channel/time. Conversion locks the accepted quote snapshot, creates booking/customer relations and links the originating enquiry.

## Booking lifecycle

Recommended statuses: `draft`, `option_held`, `pending_customer`, `pending_supplier`, `confirmed`, `documents_pending`, `ready_to_travel`, `in_travel`, `completed`, `change_requested`, `cancel_requested`, `cancelled`. Only controlled transitions; confirmation requires supplier reference and accepted price/terms. Terminal changes require reason, actor and timestamp.

## Payment lifecycle

`not_required`, `deposit_due`, `deposit_partial`, `deposit_paid`, `balance_due`, `part_paid`, `paid`, `overdue`, `refund_pending`, `part_refunded`, `refunded`, `failed`, `disputed`, `written_off`. Store due schedule, currency, amounts and external transaction references; never store raw card data. Payment state does not silently change booking state.

## Timeline and ownership

One chronological activity history covers creation, assignments, status transitions, field/quote versions, customer responses, internal notes, follow-ups, supplier events, payment events, documents, cancellation/reschedule and exports. Each event records actor/service, time, type, before/after summary and correlation ID. Assigned staff, team, SLA, priority and next follow-up appear in the sticky summary.

## Cancellation

Request → capture reason/customer instruction → calculate supplier/agency charges and refundable amounts → compliance/manager approval where needed → customer confirmation → supplier cancellation → refund workflow → documents/timeline → `cancelled`. Preserve the original booking snapshot; do not delete.

## Rescheduling

Create a change case linked to booking, retain original itinerary/prices, request new availability, prepare price difference/fees, obtain customer acceptance, update supplier references, revise payment schedule/documents and append a versioned activity record. Failed change returns to the prior confirmed state with reason.
