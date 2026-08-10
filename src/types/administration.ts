export type AdminStatus = "active" | "invited" | "suspended";
export type SeoOwnerType = "Page" | "Hotel" | "Category" | "Package";
export interface CustomerRecord { id:string; name:string; email:string; phone:string; status:"active"|"lead"; tags:string[]; consent:string; notes:string[]; attachments:string[]; bookingRefs:string[]; enquiryRefs:string[]; timeline:{date:string; label:string; detail:string}[] }
export interface SeoRecord { id:string; ownerType:SeoOwnerType; owner:string; route:string; title:string; description:string; socialImage:string; canonical:string; index:boolean; updated:string }
export interface ReportMetric { id:string; label:string; value:string; change:string; series:number[] }
export type PermissionModule="Dashboard"|"Content"|"Media"|"Hotels"|"Rooms"|"Packages"|"Offers"|"Bookings"|"Enquiries"|"Customers"|"Reviews"|"SEO"|"Reports"|"Admin users"|"Activity logs"|"Settings";
export interface AdminUser {
 id:string; name:string; email:string; phone:string; identityType:"National ID"|"Passport"; identityNumber:string;
 address:string; jobTitle:string; department:string; role:string; status:AdminStatus; notifications:boolean; lastActive:string;
 permissions:PermissionModule[]; assignedLocations:string[]; assignedHotels:string[]; responsibilities:string; notes:string;
 passwordHash:string; mustChangePassword:boolean; createdAt:string;
}
export interface RoleRecord { id:string; name:string; description:string; users:number; permissions:string[] }
export interface ActivityRecord { id:string; actor:string; action:string; target:string; timestamp:string; category:string }
export interface WebsiteSettings {
  brandName:string; tagline:string; phone:string; secondaryPhone:string; email:string; supportEmail:string;
  address:string; businessHours:string; websiteUrl:string; maintenanceMode:boolean;
  bookingPrefix:string; defaultAssignee:string; defaultBookingStatus:string; defaultPaymentStatus:string;
  minimumLeadDays:number; maximumAdvanceMonths:number; holdDurationHours:number; depositPercentage:number;
  allowManualBookings:boolean; allowOverbooking:boolean; requireCustomerConsent:boolean; autoReference:boolean;
  currency:string; timezone:string; locale:string; dateFormat:string; timeFormat:string; firstDayOfWeek:string;
  taxDisplay:string; decimalSeparator:string;
  enquiryAlerts:boolean; bookingAlerts:boolean; paymentAlerts:boolean; cancellationAlerts:boolean;
  assignmentAlerts:boolean; followUpReminders:boolean; dailyDigest:boolean; weeklySummary:boolean;
  notificationEmail:string; digestTime:string; quietHoursEnabled:boolean; quietHoursStart:string; quietHoursEnd:string;
}
export type ReviewStatus="pending"|"approved"|"rejected"|"archived";
export interface ReviewRecord { id:string; customer:string; hotel:string; rating:number; title:string; body:string; source:string; createdAt:string; status:ReviewStatus; reply?:string }
