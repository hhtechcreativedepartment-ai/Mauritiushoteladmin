export type AdminStatus = "active" | "invited" | "suspended";
export type SeoOwnerType = "Page" | "Hotel" | "Category" | "Package";
export interface CustomerRecord { id:string; name:string; email:string; phone:string; status:"active"|"lead"; tags:string[]; consent:string; notes:string[]; attachments:string[]; bookingRefs:string[]; enquiryRefs:string[]; timeline:{date:string; label:string; detail:string}[] }
export interface SeoRecord { id:string; ownerType:SeoOwnerType; owner:string; route:string; title:string; description:string; socialImage:string; canonical:string; index:boolean; updated:string }
export interface ReportMetric { id:string; label:string; value:string; change:string; series:number[] }
export interface AdminUser { id:string; name:string; email:string; role:string; status:AdminStatus; notifications:boolean; lastActive:string }
export interface RoleRecord { id:string; name:string; description:string; users:number; permissions:string[] }
export interface ActivityRecord { id:string; actor:string; action:string; target:string; timestamp:string; category:string }
export interface WebsiteSettings { brandName:string; phone:string; email:string; address:string; currency:string; dateFormat:string; bookingPrefix:string; defaultAssignee:string; enquiryAlerts:boolean; bookingAlerts:boolean; dailyDigest:boolean }
export type ReviewStatus="pending"|"approved"|"rejected"|"archived";
export interface ReviewRecord { id:string; customer:string; hotel:string; rating:number; title:string; body:string; source:string; createdAt:string; status:ReviewStatus; reply?:string }
