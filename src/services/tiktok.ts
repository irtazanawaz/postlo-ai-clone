import { apiRequest } from "@/lib/api/request";

export interface TikTokCreatorInfo {
  creatorNickname: string;
  creatorAvatarUrl: string;
  creatorUsername: string;
  videoCreationCapReached: boolean;
  maxVideoDurationSec: number;
  privacyLevelOptions: string[];
  commentDisabled: boolean;
  duetDisabled: boolean;
  stitchDisabled: boolean;
}

export async function getTikTokCreatorInfo(
  integrationId: string,
): Promise<TikTokCreatorInfo> {
  return apiRequest<TikTokCreatorInfo>({
    url: `/integrations/${integrationId}/tiktok/creator-info`,
    method: "GET",
  });
}

