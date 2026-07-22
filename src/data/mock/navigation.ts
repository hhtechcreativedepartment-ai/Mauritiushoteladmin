import {
  Activity, BedDouble, BookOpen, Building2, CalendarDays, CircleGauge, FileText,
  FolderKanban, GalleryVerticalEnd, Gift, Globe2, Hotel, Images, LayoutList, MapPin,
  MessageSquareText, Navigation, Package, PanelsTopLeft, Percent, PieChart, PlusCircle,
  SearchCheck, Settings, ShieldCheck, Star, Tags, Users, UserRoundCog, Waves,
} from "lucide-react";
import type { NavigationGroup } from "@/types/navigation";

export const navigationGroups: NavigationGroup[] = [
  { items: [{ label: "Dashboard", href: "/admin", icon: CircleGauge }] },
  { label: "Website Content", items: [
    { label: "Pages", href: "/admin/content/pages", icon: FileText },
    { label: "Navigation", href: "/admin/content/navigation", icon: Navigation },
    { label: "Footer", href: "/admin/content/footer", icon: PanelsTopLeft },
    { label: "Global Sections", href: "/admin/content/sections", icon: GalleryVerticalEnd },
  ]},
  { items: [{ label: "Media Library", href: "/admin/media", icon: Images }] },
  { label: "Hotels", items: [
    { label: "All Hotels", href: "/admin/hotels", icon: Hotel },
    { label: "Add Hotel", href: "/admin/hotels/new", icon: PlusCircle },
    { label: "Categories", href: "/admin/hotel-categories", icon: Tags },
    { label: "Locations", href: "/admin/locations", icon: MapPin },
    { label: "Amenities", href: "/admin/amenities", icon: Waves },
    { label: "Room Types", href: "/admin/rooms", icon: BedDouble },
  ]},
  { label: "Packages", items: [
    { label: "All Packages", href: "/admin/packages", icon: Package },
    { label: "Add Package", href: "/admin/packages/new", icon: PlusCircle },
    { label: "Package Categories", href: "/admin/package-categories", icon: FolderKanban },
    { label: "Offers", href: "/admin/offers", icon: Percent },
  ]},
  { label: "Bookings", items: [
    { label: "All Bookings", href: "/admin/bookings", icon: BookOpen },
    { label: "Create Booking", href: "/admin/bookings/new", icon: PlusCircle },
    { label: "Booking Calendar", href: "/admin/bookings/calendar", icon: CalendarDays },
  ]},
  { items: [
    { label: "Enquiries", href: "/admin/enquiries", icon: MessageSquareText },
    { label: "Customers", href: "/admin/customers", icon: Users },
    { label: "Reviews", href: "/admin/reviews", icon: Star },
    { label: "SEO", href: "/admin/seo", icon: SearchCheck },
    { label: "Reports", href: "/admin/reports", icon: PieChart },
  ]},
  { label: "Administration", items: [
    { label: "Admin Users", href: "/admin/settings/users", icon: UserRoundCog },
    { label: "Roles & Permissions", href: "/admin/settings/roles", icon: ShieldCheck },
    { label: "Activity Log", href: "/admin/settings/activity", icon: Activity },
    { label: "Settings", href: "/admin/settings/website", icon: Settings },
  ]},
];

export const allNavigationItems = navigationGroups.flatMap((group) => group.items);

export const routeMeta: Record<string, { title: string; description: string; icon: typeof Building2 }> = {
  content: { title: "Website Content", description: "Manage pages, global sections, and website structure.", icon: Globe2 },
  media: { title: "Media Library", description: "Organise approved imagery, documents, and usage metadata.", icon: Images },
  hotels: { title: "Hotels", description: "Manage the hotel catalogue and supplier-approved content.", icon: Hotel },
  rooms: { title: "Room Types", description: "Prepare room categories, occupancy details, and amenities.", icon: BedDouble },
  packages: { title: "Packages", description: "Prepare holiday products, itineraries, and inclusions.", icon: Package },
  offers: { title: "Offers", description: "Schedule and review promotional offers.", icon: Gift },
  bookings: { title: "Bookings", description: "View the planned booking operations workspace.", icon: BookOpen },
  enquiries: { title: "Enquiries", description: "Triage and follow up customer holiday requests.", icon: MessageSquareText },
  customers: { title: "Customers", description: "View customer profiles, consent, and interaction history.", icon: Users },
  reviews: { title: "Reviews", description: "Moderate customer reviews and featured feedback.", icon: Star },
  seo: { title: "SEO", description: "Review metadata coverage and search visibility checks.", icon: SearchCheck },
  reports: { title: "Reports", description: "Explore operational reporting and export preparation.", icon: PieChart },
  settings: { title: "Administration", description: "Manage frontend settings, roles, and activity views.", icon: Settings },
  "hotel-categories": { title: "Hotel Categories", description: "Organise hotel categories and display order.", icon: Tags },
  locations: { title: "Locations", description: "Maintain destination regions and coast information.", icon: MapPin },
  amenities: { title: "Amenities", description: "Maintain a consistent hotel amenity vocabulary.", icon: LayoutList },
  "package-categories": { title: "Package Categories", description: "Organise package types and display order.", icon: FolderKanban },
};
