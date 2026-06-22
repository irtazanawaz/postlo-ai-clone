import Link from "next/link";
import ThemeLogo from "@/components/ui/ThemeLogo";

export default function ActivatePage() {
  return (
    <div className="w-full max-w-120 text-center">
      <div className="flex justify-center mb-8 lg:hidden">
        <ThemeLogo height={26} priority />
      </div>

      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            stroke="var(--color-primary)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h1
        className="mb-2 font-medium text-off-white"
        style={{ fontFamily: "var(--font-hero)", fontSize: 22 }}
      >
        Verify Your Email
      </h1>
      <p className="font-sans text-[13px] text-muted2 mb-6">
        We&apos;ve sent an activation link to your email address. Click the
        link to activate your account and start using Postlo.
      </p>

      <Link
        href="/sign-in"
        className="font-sans text-[13px] text-muted2 hover:text-off-white transition-colors"
      >
        Back to Sign In
      </Link>
    </div>
  );
}
