import type { Metadata } from "next";
import CreatePost from "./CreatePost";

export const metadata: Metadata = {
  title: "Create Post",
};

const CreatePostPage = () => {
  return <CreatePost initialCaption="" />;
};

export default CreatePostPage;
