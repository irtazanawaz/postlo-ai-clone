import type { Metadata } from "next";
import PlatformDetail from "./PlatformDetail";

export const metadata: Metadata = {
  title: "Connected Accounts",
};

export default async function PlatformDetailPage({
  params,
}: {
  params: Promise<{ platform: string }>;
}) {
  const { platform } = await params;
  return <PlatformDetail platform={platform} />;
}
