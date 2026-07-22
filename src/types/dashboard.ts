export type TrendDirection = "up" | "down" | "neutral";
export type OperationalStatus = "New" | "In review" | "Confirmed" | "Follow-up" | "Draft";

export interface DashboardMetric { id: string; label: string; value: string; change: string; trend: TrendDirection }
export interface EnquiryRow { id: string; customer: string; interest: string; travelDate: string; owner: string; status: OperationalStatus }
export interface ActivityItem { id: string; title: string; detail: string; time: string; tone: "blue" | "cyan" | "green" | "amber" }
export interface DashboardSnapshot { metrics: DashboardMetric[]; enquiries: EnquiryRow[]; activities: ActivityItem[] }
