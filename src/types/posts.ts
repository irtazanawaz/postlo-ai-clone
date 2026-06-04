import type { MediaItem } from "./media";

export interface ApiPostIntegration {
  id: string;
  providerIdentifier: string;
  name: string;
  picture: string;
}

export interface ApiPostMedia {
  id: string;
  path: string;
  alt: string;
  thumbnail: string;
  thumbnailTimestamp: number;
  type: string;
}

export interface ApiPost {
  id: string;
  content: string;
  publishDate: string;
  state: string;
  group: string;
  tags: string[];
  integration: ApiPostIntegration;
  media: ApiPostMedia[];
}

export interface ScheduledPostsResponse {
  posts: ApiPost[];
}

export interface PostValue {
  content: string;
  delay?: number;
  image?: MediaItem[];
  media?: { type: string; path: string }[];
}

export interface PostSettings {
  __type?: string;
  post_type?: "post" | "story";
  who_can_reply_post?:
    | "everyone"
    | "following"
    | "mentionedUsers"
    | "subscribers"
    | "verified";
  community?: string;
  title?: string;
  type?: "public" | "private" | "unlisted";
  selfDeclaredMadeForKids?: "yes" | "no";
  thumbnail?: MediaItem;
  tags?: { name: string }[];
  board?: string;
  link?: string;
  dominant_color?: string;
  // TikTok
  privacy_level?: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY";
  content_posting_method?: "DIRECT_POST";
  comment?: boolean;
  duet?: boolean;
  stitch?: boolean;
  brand_content_toggle?: boolean;
  brand_organic_toggle?: boolean;
  brand_content_flag?: boolean;
  video_made_with_ai?: boolean;
  autoAddMusic?: "yes" | "no";
}

export interface PostItem {
  integration: { id: string };
  settings: PostSettings;
  value: PostValue[];
}

export interface BatchPostItem extends PostItem {
  type: "now" | "schedule";
  date?: string;
}

export interface CreateNowPostPayload {
  type: "now";
  shortLink: boolean;
  date: string;
  tags: string[];
  posts: PostItem[];
  group?: string;
}

export interface CreateScheduledPostPayload {
  type: "schedule";
  shortLink: boolean;
  date: string;
  tags: string[];
  posts: PostItem[];
  group?: string;
}

export interface CreateBatchPostPayload {
  type: "batch";
  shortLink: boolean;
  tags: string[];
  posts: BatchPostItem[];
  group?: string;
}

export interface CreateDraftPostPayload {
  type: "draft";
  shortLink: boolean;
  date: string;
  tags: string[];
  posts: PostItem[];
  group?: string;
}

export type CreatePostPayload =
  | CreateNowPostPayload
  | CreateScheduledPostPayload
  | CreateBatchPostPayload
  | CreateDraftPostPayload;

export interface UpdatePostPayload {
  type: "now" | "schedule" | "draft";
  shortLink: boolean;
  date: string;
  tags: string[];
  posts: PostItem[];
}

export interface BatchRequestItem {
  type: "now" | "schedule" | "draft";
  date?: string;
  integration: { id: string };
  settings: PostSettings;
  value: PostValue[];
}

export interface BatchRequestPayload {
  shortLink: boolean;
  tags: string[];
  posts: BatchRequestItem[];
}

export interface BatchPostResult {
  postId: string;
  integration: string;
}

export interface CreatePostResponse {
  id: string;
}

export interface PostDetailImage {
  id: string;
  path: string;
  url: string;
  alt: string;
  thumbnail: string;
  type: string;
}

export interface PostDetailItem {
  id: string;
  state: string;
  publishDate: string;
  content: string;
  image: PostDetailImage[];
  integration: ApiPostIntegration;
  settings: string;
  releaseURL?: string;
}

export interface PostDetailResponse {
  group: string;
  posts: PostDetailItem[];
  integrationPicture: string;
  integration: string;
  settings: PostSettings;
}
