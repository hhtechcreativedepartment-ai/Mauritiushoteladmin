# Responsive requirements

## Existing baseline

Tailwind default breakpoints: 640/768/1024/1280/1536px; custom mobile hook below 768px. Public layout stacks forms/CTAs on small screens, changes most grids at `md`/`lg`, replaces navigation and hotel filters with Sheets, and uses a fixed 360px-max chatbot.

## Admin requirements

- Validate at 320, 375, 768, 1024, 1280 and 1440px; portrait/landscape; 200% zoom; keyboard and screen-reader flows.
- Desktop persistent sidebar may collapse to icons; tablet uses collapsed rail; mobile uses modal navigation with focus trap and return.
- Tables must not squeeze critical data: provide priority columns, horizontal scroll, sticky identifier/action, and mobile card/list alternative for operational queues.
- Filters use an inline bar on wide screens and a full-height Sheet on mobile, preserving applied values and showing count/clear.
- Long entity editors become stacked sections on mobile; sticky save bars must not cover fields or conflict with browser safe areas.
- Drawers are side panels on desktop and near-full-screen on mobile. Complex creation/edit flows always use pages, not narrow drawers.
- Tabs must scroll horizontally or become a select; never wrap into ambiguous multiple rows.
- Touch targets minimum 44×44px for admin controls; visible focus, programmatic labels, live validation summaries and reduced-motion support.
- Loading skeletons preserve layout; empty and error states fit without horizontal overflow; offline/submission failures retain entered data.
- Media crop/focal-point tools and dense pricing/itinerary editors need explicit mobile alternatives, not desktop canvases shrunk to fit.

Rendered public-site responsive verification could not be completed because the browser runtime reported zero available backends. Server-rendered HTML and responsive Tailwind classes were inspected, but actual viewport overflow, touch interaction, Sheets, sticky elements, timed galleries and chatbot overlap still require browser/device sign-off.
