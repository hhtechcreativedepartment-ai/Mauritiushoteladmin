import type { DashboardSnapshot } from "@/types/dashboard";

export interface DashboardService {
  getSnapshot(): Promise<DashboardSnapshot>;
}
