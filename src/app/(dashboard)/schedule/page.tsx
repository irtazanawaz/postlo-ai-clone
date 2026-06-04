"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import ScheduleCalendar from "@/components/dashboard/ScheduleCalendar";
import UpcomingDialog from "@/components/dashboard/UpcomingDialog";
import { useSchedulePosts } from "@/lib/hooks/useSchedulePosts";

function SchedulePage() {
  const router = useRouter();
  const [viewDate, setViewDate] = useState(new Date());
  const [upcomingOpen, setUpcomingOpen] = useState(false);
  const { calendarPosts, upcomingPosts, isLoading, postById } = useSchedulePosts(
    viewDate.getFullYear(),
    viewDate.getMonth(),
  );

  return (
    <div className="flex flex-col gap-4 p-5" style={{ background: "var(--color-dark2)" }}>
      <div className="flex justify-end">
        <button
          onClick={() => setUpcomingOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-[9px] cursor-pointer transition-opacity hover:opacity-90"
          style={{
            background: "linear-gradient(106.06deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            fontWeight: 600,
            color: "#FFFFFF",
          }}
        >
          Upcoming Post
          {upcomingPosts.length > 0 && (
            <span
              className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold"
              style={{ background: "rgba(255,255,255,0.2)", color: "#FFFFFF" }}
            >
              {upcomingPosts.length}
            </span>
          )}
        </button>
      </div>

      <ScheduleCalendar
        posts={calendarPosts}
        postById={postById}
        viewDate={viewDate}
        onViewDateChange={setViewDate}
        isLoading={isLoading}
      />

      <UpcomingDialog
        open={upcomingOpen}
        onClose={() => setUpcomingOpen(false)}
        posts={upcomingPosts}
        onAdd={() => {
          setUpcomingOpen(false);
          router.push("/create-post");
        }}
      />
    </div>
  );
}

export default withPageTitle(
  "Schedule Calendar",
  SchedulePage,
  "Plan & schedule your content",
);
