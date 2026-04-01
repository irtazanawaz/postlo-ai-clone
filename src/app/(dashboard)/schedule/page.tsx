"use client";

import { useRouter } from "next/navigation";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import ScheduleCalendar, { type ScheduledPost } from "@/components/dashboard/ScheduleCalendar";
import UpcomingSidebar,  { type UpcomingPost   } from "@/components/dashboard/UpcomingSidebar";

// TODO: replace with GET /schedule/posts
const POSTS: ScheduledPost[] = [
  { id: "1",  date: "2026-03-01", label: "Brand",    type: "scheduled", color: "rgba(123,47,255,0.25)", dot: "#B78FFF" },
  { id: "2",  date: "2026-03-03", label: "TikTok",   type: "scheduled", color: "rgba(255,107,74,0.25)", dot: "#FF6B4A" },
  { id: "3",  date: "2026-03-03", label: "AI post",  type: "ai-draft",  color: "rgba(0,212,200,0.25)",  dot: "#00D4C8" },
  { id: "4",  date: "2026-03-05", label: "LinkedIn", type: "scheduled", color: "rgba(34,212,107,0.25)", dot: "#22D46B" },
  { id: "5",  date: "2026-03-07", label: "YouTube",  type: "scheduled", color: "rgba(34,212,107,0.25)", dot: "#22D46B" },
  { id: "6",  date: "2026-03-08", label: "Reel",     type: "scheduled", color: "rgba(255,77,175,0.25)", dot: "#FF4DAF" },
  { id: "7",  date: "2026-03-08", label: "AI img",   type: "ai-draft",  color: "rgba(0,212,200,0.25)",  dot: "#00D4C8" },
  { id: "8",  date: "2026-03-10", label: "TikTok",   type: "scheduled", color: "rgba(255,107,74,0.25)", dot: "#FF6B4A" },
  { id: "9",  date: "2026-03-12", label: "AI video", type: "ai-video",  color: "rgba(0,212,200,0.25)",  dot: "#00D4C8" },
  { id: "10", date: "2026-03-13", label: "Story",    type: "scheduled", color: "rgba(255,77,175,0.25)", dot: "#FF4DAF" },
  { id: "11", date: "2026-03-14", label: "Article",  type: "draft",     color: "rgba(34,212,107,0.25)", dot: "#22D46B" },
  { id: "12", date: "2026-03-15", label: "Video",    type: "scheduled", color: "rgba(255,107,74,0.25)", dot: "#FF6B4A" },
  { id: "13", date: "2026-03-15", label: "Pin",      type: "scheduled", color: "rgba(255,77,175,0.25)", dot: "#FF4DAF" },
  { id: "14", date: "2026-03-16", label: "Carousel", type: "scheduled", color: "rgba(255,107,74,0.25)", dot: "#FF6B4A" },
  { id: "15", date: "2026-03-17", label: "AI draft", type: "ai-draft",  color: "rgba(59,139,255,0.25)", dot: "#3B8BFF" },
  { id: "16", date: "2026-03-17", label: "Live",     type: "scheduled", color: "rgba(239,68,68,0.25)",  dot: "#EF4444" },
  { id: "17", date: "2026-03-19", label: "Post",     type: "scheduled", color: "rgba(123,47,255,0.25)", dot: "#B78FFF" },
  { id: "18", date: "2026-03-21", label: "AI vid",   type: "ai-video",  color: "rgba(0,212,200,0.25)",  dot: "#00D4C8" },
  { id: "19", date: "2026-03-21", label: "Post",     type: "draft",     color: "rgba(123,47,255,0.25)", dot: "#B78FFF" },
  { id: "20", date: "2026-03-23", label: "TikTok",   type: "scheduled", color: "rgba(255,107,74,0.25)", dot: "#FF6B4A" },
  { id: "21", date: "2026-03-24", label: "Reel",     type: "scheduled", color: "rgba(255,77,175,0.25)", dot: "#FF4DAF" },
  { id: "22", date: "2026-03-25", label: "YouTube",  type: "scheduled", color: "rgba(34,212,107,0.25)", dot: "#22D46B" },
  { id: "23", date: "2026-03-27", label: "Post",     type: "scheduled", color: "rgba(255,77,175,0.25)", dot: "#FF4DAF" },
  { id: "24", date: "2026-03-27", label: "AI img",   type: "ai-draft",  color: "rgba(0,212,200,0.25)",  dot: "#00D4C8" },
  { id: "25", date: "2026-03-30", label: "Post",     type: "draft",     color: "rgba(0,212,200,0.25)",  dot: "#00D4C8" },
];

// TODO: replace with GET /schedule/upcoming
const UPCOMING: UpcomingPost[] = [
  { id: "u1", dateLabel: "Today 6PM",   platform: "tiktok",    title: "TikTok — Finance tips Gen Z",     type: "scheduled" },
  { id: "u2", dateLabel: "Today 8PM",   platform: "ai",        title: "AI Post Draft — Finance launch",  type: "ai-draft"  },
  { id: "u3", dateLabel: "Mar 18 10AM", platform: "instagram", title: "Instagram — Desk setup photo",    type: "scheduled" },
  { id: "u4", dateLabel: "Mar 19 2PM",  platform: "ai-video",  title: "AI Video — Morning routine reel", type: "ai-video"  },
  { id: "u5", dateLabel: "Mar 21",      platform: "linkedin",  title: "LinkedIn — Finance article",      type: "draft"     },
];

function SchedulePage() {
  const router = useRouter();

  return (
    <div className="flex lg:flex-row flex-col gap-4 p-5" style={{ background: "#12121a" }}>
      <ScheduleCalendar posts={POSTS} initialDate={new Date(2026, 2, 1)} />
      <UpcomingSidebar  posts={UPCOMING} onAdd={() => router.push("/create-post")} />
    </div>
  );
}

export default withPageTitle("Schedule Calendar", SchedulePage);
