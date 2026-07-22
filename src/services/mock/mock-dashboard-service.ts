import { dashboardSnapshot } from "@/data/mock/dashboard";
import type { DashboardService } from "@/services/interfaces/dashboard-service";

export const mockDashboardService: DashboardService = {
  async getSnapshot() {
    return dashboardSnapshot;
  },
};
