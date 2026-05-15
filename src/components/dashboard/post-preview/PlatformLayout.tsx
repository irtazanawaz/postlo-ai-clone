"use client";

import type { LayoutProps } from "./shared";
import InstagramLayout from "./InstagramLayout";
import TwitterLayout from "./TwitterLayout";
import FacebookLayout from "./FacebookLayout";
import LinkedInLayout from "./LinkedInLayout";
import TikTokLayout from "./TikTokLayout";
import YouTubeLayout from "./YouTubeLayout";
import ThreadsLayout from "./ThreadsLayout";
import GenericLayout from "./GenericLayout";

export default function PlatformLayout({ platformId, ...rest }: LayoutProps & { platformId: string }) {
  if (platformId === "instagram" || platformId === "instagram-standalone") return <InstagramLayout {...rest} />;
  if (platformId === "x") return <TwitterLayout {...rest} />;
  if (platformId === "facebook") return <FacebookLayout {...rest} />;
  if (platformId === "linkedin" || platformId === "linkedin-page") return <LinkedInLayout {...rest} />;
  if (platformId === "tiktok") return <TikTokLayout {...rest} />;
  if (platformId === "youtube") return <YouTubeLayout {...rest} />;
  if (platformId === "threads") return <ThreadsLayout {...rest} />;
  return <GenericLayout {...rest} />;
}
