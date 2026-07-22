import type { DashboardSnapshot } from "@/types/dashboard";

export const dashboardSnapshot: DashboardSnapshot = {
  metrics: [
    { id: "enquiries", label: "New enquiries", value: "24", change: "+12% this week", trend: "up" },
    { id: "bookings", label: "Active bookings", value: "138", change: "+6 this month", trend: "up" },
    { id: "followups", label: "Follow-ups due", value: "9", change: "3 high priority", trend: "neutral" },
    { id: "content", label: "Content reviews", value: "7", change: "2 expiring soon", trend: "down" },
  ],
  enquiries: [
    { id: "ENQ-1048", customer: "Amelia Harris", interest: "Honeymoon · Belle Mare", travelDate: "12 Oct 2026", owner: "Maya", status: "New" },
    { id: "ENQ-1047", customer: "Daniel Okafor", interest: "Family · All inclusive", travelDate: "04 Nov 2026", owner: "Ravi", status: "In review" },
    { id: "ENQ-1046", customer: "Sophie Williams", interest: "Long Beach Mauritius", travelDate: "18 Sep 2026", owner: "Amira", status: "Follow-up" },
    { id: "ENQ-1045", customer: "Noah Bennett", interest: "Golf holiday · 10 nights", travelDate: "06 Dec 2026", owner: "Maya", status: "Confirmed" },
  ],
  activities: [
    { id: "a1", title: "Booking confirmed", detail: "MH-2084 · Long Beach Mauritius", time: "8 min ago", tone: "green" },
    { id: "a2", title: "New website enquiry", detail: "Honeymoon holiday request", time: "24 min ago", tone: "cyan" },
    { id: "a3", title: "Offer awaiting review", detail: "Winter sun early booking offer", time: "1 hr ago", tone: "amber" },
    { id: "a4", title: "Hotel content updated", detail: "Veranda Grand Baie overview", time: "2 hrs ago", tone: "blue" },
  ],
};
