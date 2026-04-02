import type { Metadata } from "next";
import CreatePost from "./CreatePost";

export const metadata: Metadata = {
  title: "Create Post",
};

const INITIAL_CAPTION = `💸 Stop letting money stress run your life. I just launched my Gen Z personal finance course — everything I wished existed at 22.

No boring spreadsheets. Real talk on budgeting, investing & building wealth your way. 🔗 Link in bio!

#PersonalFinance #GenZMoney #FinancialFreedom`;

export default function CreatePostPage() {
  return <CreatePost initialCaption={INITIAL_CAPTION} />;
}
