"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebook } from "react-icons/fa";
import { MailIcon } from "lucide-react";
import ThemeLogo from "@/components/ui/ThemeLogo";
import CommonInput from "@/components/dashboard/settings/CommonInput";
import Checkbox from "@/components/ui/Checkbox";
import { publicClient } from "@/lib/api/axios";
import { loginAction, resendActivationAction } from "@/actions/auth";
import { useAuthStore } from "@/lib/stores/authStore";

const schema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type FormData = z.infer<typeof schema>;
type FormErrors = Partial<Record<keyof FormData, string>>;
type View = "form" | "unverified";

export default function SignInPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [view, setView] = useState<View>("form");
  const [unverifiedEmail, setUnverifiedEmail] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [isResending, setIsResending] = useState(false);

  const [form, setForm] = useState<FormData>({ email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const set = (key: keyof FormData) => (v: string) => {
    setForm((prev) => ({ ...prev, [key]: v }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const result = schema.safeParse(form);
    if (result.success) { setErrors({}); return true; }
    const e: FormErrors = {};
    for (const issue of result.error.issues) {
      const f = issue.path[0] as keyof FormData;
      if (!e[f]) e[f] = issue.message;
    }
    setErrors(e);
    return false;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      const result = await loginAction({ email: form.email, password: form.password });
      if (result.error) {
        if (result.status === 401) setErrors({ password: "Incorrect email or password" });
        else if (result.status === 429) toast.error("Too many attempts. Please try again later.");
        else if (result.error.toLowerCase().includes("not activated")) {
          setUnverifiedEmail(form.email);
          setView("unverified");
        } else {
          toast.error(result.error);
        }
        return;
      }
      if (!result.data?.user) { toast.error("Login failed: no user data returned."); return; }
      setAuth(result.data.user);
      router.push("/overview");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    try {
      await resendActivationAction(unverifiedEmail);
      toast.success("Verification email resent! Check your inbox.");
      setCooldown(60);
    } catch {
      toast.error("Failed to resend. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  const handleSocialSignIn = async (provider: "google" | "apple") => {
    try {
      const res = await publicClient.get<{ url: string }>(`/auth/oauth/${provider}`);
      window.location.href = res.data.url;
    } catch {
      toast.error(`${provider} sign-in is unavailable. Please try again.`);
    }
  };

  const SOCIAL = [
    { icon: <FcGoogle size={17} />, label: "Google", onClick: () => handleSocialSignIn("google") },
    { icon: <FaApple size={17} className="text-off-white" />, label: "Apple", onClick: () => handleSocialSignIn("apple") },
    { icon: <FaFacebook size={17} style={{ color: "#1877F2" }} />, label: "Facebook", onClick: () => toast("Facebook sign-in coming soon") },
  ];

  if (view === "unverified") {
    return (
      <div className="w-full max-w-120">
        <div className="flex justify-center mb-8 lg:hidden">
          <ThemeLogo height={26} priority />
        </div>

        <div className="flex flex-col items-center text-center gap-4">
          <div className="flex items-center justify-center size-16 rounded-full bg-primary/10 mb-2">
            <MailIcon size={28} className="text-primary" />
          </div>
          <h1
            className="font-medium text-off-white"
            style={{ fontFamily: "var(--font-hero)", fontSize: 26 }}
          >
            Verify your email
          </h1>
          <p className="font-sans text-[13px] text-muted2 max-w-xs">
            We sent a verification link to{" "}
            <span className="font-medium text-off-white">{unverifiedEmail}</span>.
            Check your inbox and spam folder.
          </p>

          <button
            onClick={handleResend}
            disabled={cooldown > 0 || isResending}
            className="w-full py-2.5 mt-2 rounded-[9px] font-sans text-sm font-semibold text-white bg-primary cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isResending ? "Sending..." : cooldown > 0 ? `Resend in ${cooldown}s` : "Resend verification email"}
          </button>

          <button
            onClick={() => setView("form")}
            className="font-sans text-[13px] text-muted2 hover:text-off-white transition-colors cursor-pointer"
          >
            ← Back to sign in
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-120">
      <div className="flex justify-center mb-8 lg:hidden">
        <ThemeLogo height={26} priority />
      </div>

      <div className="mb-6">
        <h1
          className="mb-1 font-medium text-off-white"
          style={{ fontFamily: "var(--font-hero)", fontSize: 26 }}
        >
          Welcome Back 👋🏻
        </h1>
        <p className="font-sans text-[13px] text-muted2">
          Please enter the sign in information.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <CommonInput
          label="Email Address"
          value={form.email}
          onChange={set("email")}
          placeholder="Enter your email address"
          type="email"
          error={errors.email}
        />
        <CommonInput
          label="Password"
          value={form.password}
          onChange={set("password")}
          placeholder="••••••••••"
          type="password"
          showToggle
          error={errors.password}
        />

        <div className="flex items-center justify-between">
          <Checkbox
            checked={rememberMe}
            onChange={setRememberMe}
            label="Remember Me"
          />
          <Link
            href="/forgot-password"
            className="font-sans text-[13px] text-off-white hover:opacity-70 transition-opacity"
          >
            Forgot Password
          </Link>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 mt-1 rounded-[9px] font-sans text-sm font-semibold text-white bg-primary cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px bg-border2" />
        <span className="font-sans text-xs text-muted2 whitespace-nowrap">
          Or sign in with
        </span>
        <div className="flex-1 h-px bg-border2" />
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {SOCIAL.map(({ icon, label, onClick }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className="flex items-center justify-center gap-2 py-2.5 rounded-[9px] border border-border2 bg-dark3 font-sans text-[13px] font-medium text-off-white transition-colors hover:bg-white/5 cursor-pointer"
          >
            {icon}
            {label}
          </button>
        ))}
      </div>

      <p className="font-sans text-[13px] text-muted2 text-center mt-6">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-off-white hover:opacity-80 transition-opacity"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
