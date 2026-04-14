import type { Metadata } from "next";
import CreatePost from "./CreatePost";

export const metadata: Metadata = {
  title: "Create Post",
};

export default function CreatePostPage() {
  return <CreatePost initialCaption="" />;
}
