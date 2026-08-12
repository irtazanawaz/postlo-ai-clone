"use client";

import { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import ThemeLogo from "@/components/ui/ThemeLogo";
import CommonInput from "@/components/dashboard/settings/CommonInput";
import { forgotPasswordAction } from "@/actions/auth";

const emailSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
});

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = emailSchema.safeParse({ email });
    if (!result.success) {
      setEmailError(result.error.issues[0].message);
      return;
    }
    setEmailError("");
    setIsLoading(true);
    await forgotPasswordAction(email);
    setIsLoading(false);
    setSent(true);
  };

  return (
    <div className="w-full max-w-120">
      <div className="flex justify-center mb-8 lg:hidden">
        <ThemeLogo height={26} priority />
      </div>

      {!sent ? (
        <>
          <div className="mb-6">
            <h1
              className="mb-1 font-medium text-off-white"
              style={{ fontFamily: "var(--font-hero)", fontSize: 26 }}
            >
              Forgot Password
            </h1>
            <p className="font-sans text-[13px] text-muted2">
              Enter your email and we&apos;ll send you a reset link.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <CommonInput
              label="Email Address"
              value={email}
              onChange={(v) => {
                setEmail(v);
                if (emailError) setEmailError("");
              }}
              placeholder="Enter your email address"
              type="email"
              error={emailError}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 mt-1 rounded-[9px] font-sans text-sm font-semibold text-on-primary bg-primary cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          <p className="font-sans text-[13px] text-muted2 text-center mt-6">
            Remember your password?{" "}
            <Link
              href="/sign-in"
              className="font-semibold text-off-white hover:opacity-80 transition-opacity"
            >
              Sign In
            </Link>
          </p>
        </>
      ) : (
        <div className="text-center">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1
            className="mb-2 font-medium text-off-white"
            style={{ fontFamily: "var(--font-hero)", fontSize: 22 }}
          >
            Check Your Email
          </h1>
          <p className="font-sans text-[13px] text-muted2 mb-6">
            We&apos;ve sent a password reset link to{" "}
            <span className="text-off-white font-medium">{email}</span>.
            Check your inbox and follow the link.
          </p>
          <button
            type="button"
            onClick={() => { setSent(false); setEmail(""); }}
            className="font-sans text-[13px] text-muted2 hover:text-off-white transition-colors cursor-pointer"
          >
            Didn&apos;t receive it? Try again
          </button>
        </div>
      )}
    </div>
  );
}
