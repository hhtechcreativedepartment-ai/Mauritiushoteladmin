import type { Metadata } from "next";
import { DashboardView } from "@/features/dashboard/dashboard-view";
import { mockDashboardService } from "@/services/mock/mock-dashboard-service";

export const metadata: Metadata = { title: "Dashboard" };
export default async function DashboardPage() { const snapshot = await mockDashboardService.getSnapshot(); return <DashboardView snapshot={snapshot}/> }
