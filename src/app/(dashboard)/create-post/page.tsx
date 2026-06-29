import type { Metadata } from "next";
import { Suspense } from "react";
import CreatePost from "./CreatePost";

export const metadata: Metadata = {
  title: "Create Post",
};

export const dynamic = "force-dynamic";

const CreatePostPage = () => {
  return (
    <Suspense>
      <CreatePost initialCaption="" />
    </Suspense>
  );
};

export default CreatePostPage;
