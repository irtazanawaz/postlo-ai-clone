"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { withPageTitle } from "@/lib/hoc/withPageTitle";
import ScheduleCalendar from "@/components/dashboard/ScheduleCalendar";
import UpcomingSidebar from "@/components/dashboard/UpcomingSidebar";
import { useSchedulePosts } from "@/lib/hooks/useSchedulePosts";

function SchedulePage() {
  const router = useRouter();
  const [viewDate, setViewDate] = useState(new Date());
  const { calendarPosts, upcomingPosts, isLoading } = useSchedulePosts(
    viewDate.getFullYear(),
    viewDate.getMonth()
  );

  return (
    <div className="flex lg:flex-row flex-col gap-4 p-5" style={{ background: "#12121a" }}>
      <ScheduleCalendar
        posts={calendarPosts}
        viewDate={viewDate}
        onViewDateChange={setViewDate}
        isLoading={isLoading}
      />
      <UpcomingSidebar posts={upcomingPosts} onAdd={() => router.push("/create-post")} />
    </div>
  );
}

export default withPageTitle("Schedule Calendar", SchedulePage, "Plan & schedule your content");
