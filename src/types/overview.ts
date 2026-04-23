export type PlatformKey = "ig" | "tk" | "tw" | "li" | "fb" | "yt";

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
