import type { Metadata } from "next";
import StudioWrapper from "./studio-wrapper";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <StudioWrapper />;
}
