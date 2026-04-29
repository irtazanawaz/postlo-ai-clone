import { apiGet } from "@/lib/api/request";
import type { AccountAnalyticsResponse } from "@/types/integration";

export async function getAccountAnalytics(integrationId: string): Promise<AccountAnalyticsResponse> {
  return apiGet<AccountAnalyticsResponse>(`/integrations/${integrationId}/analytics`);
}
