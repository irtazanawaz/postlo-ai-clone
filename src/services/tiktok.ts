import { apiRequest } from "@/lib/api/request";
import type { CreatePostPayload } from "@/types/posts";
import type { MediaItem } from "@/types/media";
import type { TikTokSettings } from "@/types/publish";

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

export function buildTikTokPayload(
  accountId: string,
  caption: string,
  media: MediaItem[],
  settings: TikTokSettings,
  mode: "now" | "schedule",
  date: string,
): CreatePostPayload {
  const firstLine =
    caption
      .replace(/<[^>]+>/g, "")
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l.length > 0) ?? "";

  return {
    type: mode,
    shortLink: false,
    date,
    tags: [],
    posts: [
      {
        integration: { id: accountId },
        settings: {
          __type: "tiktok",
          title: firstLine.slice(0, 100) || "My Video",
          content_posting_method: "DIRECT_POST",
          privacy_level: settings.privacyLevel || undefined,
          comment: settings.allowComment,
          duet: settings.allowDuet,
          stitch: settings.allowStitch,
          brand_content_toggle:
            settings.commercialDisclosure && settings.brandedContent,
          brand_organic_toggle:
            settings.commercialDisclosure && settings.yourBrand,
          brand_content_flag:
            settings.commercialDisclosure && settings.brandedContent,
          video_made_with_ai: false,
          autoAddMusic: "no",
        },
        value: [{ content: caption, image: media }],
      },
    ],
  };
}

export async function publishTikTokPost(
  payload: CreatePostPayload,
): Promise<void> {
  await apiRequest<unknown>({ url: "/posts", method: "POST", data: payload });
}
