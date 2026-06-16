"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import toast from "react-hot-toast";
import { MdArrowBack } from "react-icons/md";
import ThemeLogo from "@/components/ui/ThemeLogo";
import CommonInput from "@/components/dashboard/settings/CommonInput";
import { publicClient } from "@/lib/api/axios";

type Step = "email" | "otp" | "password";

const emailSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
});

const passwordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[\d\W\s]/, "Must contain at least one number or symbol"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwErrors, setPwErrors] = useState<
    Partial<Record<"newPassword" | "confirmPassword", string>>
  >({});
  const [isLoading, setIsLoading] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = emailSchema.safeParse({ email });
    if (!result.success) {
      setEmailError(result.error.issues[0].message);
      return;
    }
    setEmailError("");
    setIsLoading(true);
    try {
      await publicClient.post("/auth/forgot-password", { email });
      setStep("otp");
    } catch (err: any) {
      const msg: string = err?.response?.data?.message ?? "";
      if (err?.response?.status === 404) {
        setEmailError("No account found with this email");
      } else {
        toast.error(msg || "Failed to send OTP. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    setOtpError("");
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pasted) return;
    const next = ["", "", "", "", "", ""];
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setOtp(next);
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join("");
    if (otpValue.length < 6) {
      setOtpError("Please enter the complete 6-digit code");
      return;
    }
    setOtpError("");
    setIsLoading(true);
    try {
      await publicClient.post("/auth/verify-otp", { email, otp: otpValue });
      setStep("password");
    } catch (err: any) {
      const msg: string = err?.response?.data?.message ?? "";
      if (err?.response?.status === 400) {
        setOtpError("Invalid or expired code. Please try again.");
      } else {
        toast.error(msg || "Verification failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    try {
      await publicClient.post("/auth/forgot-password", { email });
      setOtp(["", "", "", "", "", ""]);
      setOtpError("");
      toast.success("A new code has been sent");
      otpRefs.current[0]?.focus();
    } catch {
      toast.error("Failed to resend. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = passwordSchema.safeParse({ newPassword, confirmPassword });
    if (!result.success) {
      const errs: typeof pwErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof typeof pwErrors;
        if (!errs[field]) errs[field] = issue.message;
      }
      setPwErrors(errs);
      return;
    }
    setPwErrors({});
    setIsLoading(true);
    try {
      await publicClient.post("/auth/reset-password", {
        email,
        otp: otp.join(""),
        newPassword,
      });
      toast.success("Password reset successfully!");
      router.push("/sign-in");
    } catch (err: any) {
      const msg: string = err?.response?.data?.message ?? "";
      toast.error(msg || "Password reset failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-100">
      <div className="flex justify-center mb-8 lg:hidden">
        <ThemeLogo height={26} priority />
      </div>

      {step === "email" && (
        <>
          <div className="mb-6">
            <h1
              className="mb-1 font-medium text-off-white"
              style={{ fontFamily: "var(--font-hero)", fontSize: 26 }}
            >
              Forgot Password
            </h1>
            <p className="font-sans text-[13px] text-muted2">
              Enter your email and we&apos;ll send you a verification code.
            </p>
          </div>

          <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4">
            <CommonInput
              label="Email Address"
              value={email}
              onChange={(v) => {
                setEmail(v);
                if (emailError) setEmailError("");
              }}
              placeholder="Enter your email"
              type="email"
              error={emailError}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 mt-1 rounded-[9px] font-sans text-sm font-semibold text-white bg-primary cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Sending..." : "Send Code"}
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
      )}

      {step === "otp" && (
        <>
          <button
            type="button"
            onClick={() => setStep("email")}
            className="flex items-center gap-1.5 font-sans text-[13px] text-muted2 hover:text-off-white transition-colors mb-6 cursor-pointer"
          >
            <MdArrowBack size={16} />
            Back
          </button>

          <div className="mb-6">
            <h1
              className="mb-1 font-medium text-off-white"
              style={{ fontFamily: "var(--font-hero)", fontSize: 26 }}
            >
              Check Your Email
            </h1>
            <p className="font-sans text-[13px] text-muted2">
              We&apos;ve sent a 6-digit code to{" "}
              <span className="text-off-white font-medium">{email}</span>.
            </p>
          </div>

          <form onSubmit={handleOtpSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <div
                className="flex gap-2.5 justify-between"
                onPaste={handleOtpPaste}
              >
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      otpRefs.current[i] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    className="w-full aspect-square max-w-[52px] text-center text-off-white font-sans text-lg font-semibold rounded-[9px] border bg-dark3 outline-none transition-colors focus:border-primary"
                    style={{
                      borderColor: digit
                        ? "var(--color-primary)"
                        : "var(--color-border2)",
                    }}
                  />
                ))}
              </div>
              {otpError && (
                <p className="font-sans text-[11px] text-red-500">{otpError}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 rounded-[9px] font-sans text-sm font-semibold text-white bg-primary cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Verifying..." : "Verify Code"}
            </button>
          </form>

          <p className="font-sans text-[13px] text-muted2 text-center mt-6">
            Didn&apos;t receive the code?{" "}
            <button
              type="button"
              onClick={handleResend}
              disabled={isLoading}
              className="font-semibold text-off-white hover:opacity-80 transition-opacity disabled:opacity-40 cursor-pointer"
            >
              Resend
            </button>
          </p>
        </>
      )}

      {step === "password" && (
        <>
          <div className="mb-6">
            <h1
              className="mb-1 font-medium text-off-white"
              style={{ fontFamily: "var(--font-hero)", fontSize: 26 }}
            >
              New Password
            </h1>
            <p className="font-sans text-[13px] text-muted2">
              Create a strong password for your account.
            </p>
          </div>

          <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
            <CommonInput
              label="New Password"
              value={newPassword}
              onChange={(v) => {
                setNewPassword(v);
                if (pwErrors.newPassword)
                  setPwErrors((p) => ({ ...p, newPassword: undefined }));
              }}
              placeholder="••••••••••"
              type="password"
              showToggle
              error={pwErrors.newPassword}
            />
            <CommonInput
              label="Confirm Password"
              value={confirmPassword}
              onChange={(v) => {
                setConfirmPassword(v);
                if (pwErrors.confirmPassword)
                  setPwErrors((p) => ({ ...p, confirmPassword: undefined }));
              }}
              placeholder="••••••••••"
              type="password"
              showToggle
              error={pwErrors.confirmPassword}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 mt-1 rounded-[9px] font-sans text-sm font-semibold text-white bg-primary cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
