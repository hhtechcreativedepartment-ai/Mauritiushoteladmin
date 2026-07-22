# Component inventory

## Website-specific reusable components (14)

Header, Footer, ChatbotWidgetLoader, ChatbotWidget, HeroSection, CategoriesSection, FeaturedHotelsSection, TrustSection, ReviewsSection, ExploreSection, NewsletterSection, HotelsListing, HotelDetail and ThemeProvider. ThemeProvider exists but is not used by the root layout.

## Page components (13 route patterns)

HomePage, HotelsPage, HotelPage, CategoryPage, OffersPage, ExplorePage, WhyUsPage, AboutPage, ContactPage, QuotePage, TermsPage, PrivacyPage and AtolPage. Hotel/category pages add metadata/static-param functions; HotelsPage adds a Suspense spinner.

## Core primitives used by public pages

Button, Card family, Badge, Input, Textarea, Label, Select family, Checkbox, Sheet family, Tabs and Spinner. Lucide provides icons. Next `Link` is used internally; Next `Image` is used mainly by the homepage hero while most other imagery is raw `<img>`.

## Installed generic UI library

Accordion, alert/alert-dialog, aspect ratio, avatar, breadcrumb, button group, calendar, carousel, chart, collapsible, command, context menu, dialog, drawer, dropdown, empty, field/form, hover card, input group/OTP, item, keyboard hint, menubar/navigation menu, pagination, popover, progress, radio, resizable, scroll area, separator, sidebar, skeleton, slider, Sonner/toast, switch, table, toggle/group and tooltip. Many have no import from website-specific code and should not be counted as implemented customer features.

## Admin reuse guidance

Reuse visual tokens and well-tested primitives, not customer marketing compositions. Admin tables, data forms, status badges, filters, drawers, dialogs, tabs, command search, pagination, empty/skeleton/error states can reuse the primitive layer after accessibility verification. Do not reuse the simulated public form handlers or generated hotel-detail fact helpers as business logic.

## Duplications/risks

Mobile/toast hooks exist in two locations. The 1,455-line HotelDetail and 490-line HotelsListing combine domain derivation, state and presentation. Page-local arrays duplicate future CMS concepts. Raw image behavior is inconsistent. Shared Header/Footer/Chatbot are manually repeated on routes.
