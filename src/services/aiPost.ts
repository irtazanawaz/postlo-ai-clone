export type PostFormat = "one_short" | "one_long";
export type PostTone = "excited" | "pro" | "casual" | "funny" | "inspire";

export interface GenerateCaptionParams {
  research: string;
  tone: PostTone;
  format: PostFormat;
  isPicture?: boolean;
  images?: string[];
}
