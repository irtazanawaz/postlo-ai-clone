"use client";

import Dialog from "@/components/ui/Dialog";
import UpcomingSidebar from "./UpcomingSidebar";
import type { UpcomingPost } from "./UpcomingSidebar";

interface UpcomingDialogProps {
  open: boolean;
  onClose: () => void;
  posts: UpcomingPost[];
  onAdd?: () => void;
}

export default function UpcomingDialog({
  open,
  onClose,
  posts,
  onAdd,
}: UpcomingDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title="Upcoming Post" maxWidth={440}>
      <UpcomingSidebar posts={posts} onAdd={onAdd} />
    </Dialog>
  );
}
