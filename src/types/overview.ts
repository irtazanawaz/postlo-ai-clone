export type PlatformKey = "ig" | "tk" | "tw" | "li" | "fb" | "yt" | "pt";

export interface OverviewResponse {
  postsThisMonth: { count: number; percentFromLastMonth: number } | null;
  aiGenerations:  { images: number; videos: number; writing: number; total: number } | null;
  reach:          number | null;
  engagement:     number | null;
  aiCredits:      {
    writing: number | null;
    image:   number | null;
    video:   { used: number; max: number } | null;
  } | null;
}

export interface StatItem {
  Icon:     React.ElementType | undefined;
  iconSrc:  string | undefined;
  label:    string;
  value:    string;
  sub:      string;
  up:       boolean | null;
  gradient: string;
}

export interface CreditItem {
  label:        string;
  emoji:        string;
  displayValue: string;
  valueColor:   string;
  used:         number;
  max:          number;
  gradient:     string;
}

export interface RecentPostsResponse {
  posts: {
    id: string;
    title: string;
    state: string;
    publishDate: string;
    releaseURL: string | null;
    kind?: 'post' | 'ai_writing' | 'ai_image' | 'ai_video';
    aiKinds?: Array<'ai_writing' | 'ai_image' | 'ai_video'>;
    tags?: string[];
    integration: {
      providerIdentifier: string;
      picture: string | null;
    };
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
  thumb: string;
  caption: string;
  platforms: PlatformKey[];
  tags: RecentPostTag[];
  href: string | null;
  aiKinds?: Array<'ai_writing' | 'ai_image' | 'ai_video'>;
}
