import { apiRequest } from "./request";
import type { MediaItem } from "./media";

export interface ApiPostIntegration {
  id: string;
  providerIdentifier: string;
  name: string;
  picture: string;
}

export interface ApiPost {
  id: string;
  content: string;
  publishDate: string;
  state: string;
  group: string;
  tags: string[];
  integration: ApiPostIntegration;
}

export interface ScheduledPostsResponse {
  posts: ApiPost[];
}

export interface PostValue {
  content: string;
  delay: number;
  image: MediaItem[];
}

export interface PostSettings {
  post_type?: "post" | "story";
  who_can_reply_post?: "everyone" | "following" | "mentionedUsers" | "subscribers" | "verified";
  community?: string;
  title?: string;
  type?: "public" | "private" | "unlisted";
  selfDeclaredMadeForKids?: "yes" | "no";
  thumbnail?: MediaItem;
  tags?: { name: string }[];
}

export interface PostItem {
  integration: { id: string };
  settings: PostSettings;
  value: PostValue[];
}

export interface CreatePostPayload {
  type: "now" | "schedule" | "draft";
  shortLink: boolean;
  date: string;
  tags: string[];
  posts: PostItem[];
}

export interface CreatePostResponse {
  id: string;
}

export async function createPost(payload: CreatePostPayload): Promise<CreatePostResponse> {
  return apiRequest<CreatePostResponse>({ url: "/posts", method: "POST", data: payload });
}
