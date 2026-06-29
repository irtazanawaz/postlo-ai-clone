import { Suspense } from "react";
import OAuthCallback from "./OAuthCallback";

export const dynamic = "force-dynamic";

const OAuthCallbackPage = () => {
  return (
    <Suspense>
      <OAuthCallback />
    </Suspense>
  );
};

export default OAuthCallbackPage;
