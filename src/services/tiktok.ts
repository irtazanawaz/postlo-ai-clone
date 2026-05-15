import { apiRequest } from "@/lib/api/request";
import type { TikTokSettings } from "@/types/publish";

export interface TikTokCreatorInfo {
  creatorNickname: string;
  creatorAvatarUrl: string;
  videoCreationCapReached: boolean;
  privacyLevelOptions: string[];
  commentDisabled: boolean;
  duetDisabled: boolean;
  stitchDisabled: boolean;
}

interface TikTokPostMedia {
  type: string;
  path: string;
}

interface TikTokPostSettings {
  title: string;
  content_posting_method: "DIRECT_POST";
  privacy_level: string;
  comment: boolean;
  duet: boolean;
  stitch: boolean;
  brand_content_toggle: boolean;
  brand_organic_toggle: boolean;
  video_made_with_ai: boolean;
  autoAddMusic: "yes" | "no";
}

interface TikTokPostItem {
  integration: { id: string };
  message: string;
  settings: TikTokPostSettings;
  media: TikTokPostMedia[];
}

export interface TikTokPublishPayload {
  type: "now" | "schedule";
  date: string;
  posts: TikTokPostItem[];
}

export async function getTikTokCreatorInfo(
  integrationId: string,
): Promise<TikTokCreatorInfo> {
  return apiRequest<TikTokCreatorInfo>({
    url: `/integrations/${integrationId}/tiktok/creator-info`,
    method: "GET",
  });
}

export function buildTikTokPayload(
  accountId: string,
  caption: string,
  media: TikTokPostMedia[],
  settings: TikTokSettings,
  mode: "now" | "schedule",
  date: string,
): TikTokPublishPayload {
  const firstLine =
    caption
      .replace(/<[^>]+>/g, "")
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l.length > 0) ?? "";

  return {
    type: mode,
    date,
    posts: [
      {
        integration: { id: accountId },
        message: caption,
        settings: {
          title: firstLine.slice(0, 100) || "My Video",
          content_posting_method: "DIRECT_POST",
          privacy_level: settings.privacyLevel,
          comment: settings.allowComment,
          duet: settings.allowDuet,
          stitch: settings.allowStitch,
          brand_content_toggle:
            settings.commercialDisclosure && settings.brandedContent,
          brand_organic_toggle:
            settings.commercialDisclosure && settings.yourBrand,
          video_made_with_ai: false,
          autoAddMusic: "no",
        },
        media,
      },
    ],
  };
}

export async function publishTikTokPost(
  payload: TikTokPublishPayload,
): Promise<void> {
  await apiRequest<unknown>({ url: "/posts", method: "POST", data: payload });
}
