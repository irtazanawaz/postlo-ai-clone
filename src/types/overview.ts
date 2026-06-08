export type PlatformKey = "ig" | "tk" | "tw" | "li" | "fb" | "yt" | "pt";

export interface OverviewResponse {
  postsThisMonth: { count: number; percentFromLastMonth: number } | null;
  aiGenerations: {
    images: number;
    videos: number;
    writing: number;
    total: number;
  } | null;
  reach: number | null;
  engagement: number | null;
  aiCredits: {
    writing: number | null;
    image: number | null;
    video: { used: number; max: number } | null;
  } | null;
}

export interface StatItem {
  Icon: React.ElementType | undefined;
  iconSrc: string | undefined;
  label: string;
  value: string;
  sub: string;
  up: boolean | null;
  gradient: string;
}

export interface CreditItem {
  label: string;
  emoji: string;
  displayValue: string;
  valueColor: string;
  used: number;
  max: number;
  gradient: string;
}

export interface RecentPostsResponse {
  pages: number;
  total: number;
  page: number;
  limit: number;
  posts: {
    id: string;
    group?: string;
    title: string;
    state: string;
    publishDate: string;
    createdAt?: string;
    releaseURL: string | null;
    thumbnail: string | null;
    kind?: "post" | "ai_writing" | "ai_image" | "ai_video";
    aiKinds?: Array<"ai_writing" | "ai_image" | "ai_video">;
    tags?: { id: string; name: string; color: string }[];
    integration: {
      id: string;
      providerIdentifier: string;
      name: string;
      picture: string | null;
      type?: string;
    };
  }[];
}

export interface GroupedPostsResponse {
  pages: number;
  total?: number;
  page?: number;
  limit?: number;
  posts: {
    group: string;
    id: string;
    title: string;
    state: string;
    publishDate: string;
    createdAt: string;
    thumbnail?: string;
    integrations: {
      id: string;
      postId: string;
      state?: string;
      releaseURL?: string;
      content?: string;
      providerIdentifier: string;
      name: string;
      picture?: string;
      type: string;
    }[];
    tags: any[];
  }[];
}

export interface RecentPostTag {
  label: string;
  color: string;
  bg: string;
  border?: string;
}

export interface RecentPostItem {
  id: string;
  caption: string;
  platforms: PlatformKey[];
  tags: RecentPostTag[];
  href: string | null;
  aiKinds?: Array<"ai_writing" | "ai_image" | "ai_video">;
}
