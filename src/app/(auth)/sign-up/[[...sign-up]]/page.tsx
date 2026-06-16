"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebook } from "react-icons/fa";
import ThemeLogo from "@/components/ui/ThemeLogo";
import CommonInput from "@/components/dashboard/settings/CommonInput";
import Checkbox from "@/components/ui/Checkbox";
import { publicClient } from "@/lib/api/axios";
import { useAuthStore } from "@/lib/stores/authStore";
import type { AuthResponse } from "@/types/auth";

const schema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(50, "Full name is too long")
    .regex(
      /^[a-zA-Z\s\-']+$/,
      "Name can only contain letters, spaces, or hyphens",
    ),
  email: z
    .string()
    .min(1, "Email is required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[a-z]/, "Must contain at least one lowercase letter")
    .regex(/[\d\W\s]/, "Must contain at least one number or symbol"),
  terms: z.literal(true, "You must agree to the Terms & Conditions"),
});

type FormData = { fullName: string; email: string; password: string };
type FormErrors = Partial<Record<keyof FormData | "terms", string>>;

const SOCIAL = [
  { icon: <FcGoogle size={17} />, label: "Google" },
  { icon: <FaApple size={17} className="text-off-white" />, label: "Apple" },
  {
    icon: <FaFacebook size={17} style={{ color: "#1877F2" }} />,
    label: "Facebook",
  },
] as const;

export default function SignUpPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [form, setForm] = useState<FormData>({
    fullName: "",
    email: "",
    password: "",
  });
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const set = (key: keyof FormData) => (v: string) => {
    setForm((prev) => ({ ...prev, [key]: v }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const result = schema.safeParse({ ...form, terms });
    if (result.success) {
      setErrors({});
      return true;
    }
    const e: FormErrors = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof FormErrors;
      if (!e[field]) e[field] = issue.message;
    }
    setErrors(e);
    return false;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);

    const nameParts = form.fullName.trim().split(/\s+/);
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(" ") || nameParts[0];

    try {
      const res = await publicClient.post<AuthResponse>("/auth/register", {
        firstName,
        lastName,
        email: form.email,
        password: form.password,
      });
      setAuth(res.data.jwt, res.data.user);
      router.push("/overview");
    } catch (err: any) {
      const msg: string = err?.response?.data?.message ?? "";
      if (err?.response?.status === 409) {
        setErrors({ email: "An account with this email already exists" });
      } else if (err?.response?.status === 400) {
        toast.error(msg || "Please check your details and try again.");
      } else {
        toast.error(msg || "Sign up failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-100">
      <div className="flex justify-center mb-8 lg:hidden">
        <ThemeLogo height={26} priority />
      </div>

      <div className="mb-6">
        <h1
          className="mb-1 font-medium text-off-white"
          style={{ fontFamily: "var(--font-hero)", fontSize: 26 }}
        >
          Sign Up
        </h1>
        <p className="font-sans text-[13px] text-muted2">
          Please enter the information to create an account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <CommonInput
          label="Full Name"
          value={form.fullName}
          onChange={set("fullName")}
          placeholder="Enter your full name"
          error={errors.fullName}
        />
        <CommonInput
          label="Email Address"
          value={form.email}
          onChange={set("email")}
          placeholder="Enter your email"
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

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Checkbox
              checked={terms}
              onChange={(v) => {
                setTerms(v);
                if (errors.terms)
                  setErrors((prev) => ({ ...prev, terms: undefined }));
              }}
            />
            <span className="font-sans text-[13px] text-muted2">
              I Agree the{" "}
              <Link
                href="/terms"
                className="font-medium text-off-white hover:opacity-80 transition-opacity"
              >
                Terms &amp; Conditions
              </Link>
            </span>
          </div>
          {errors.terms && (
            <p className="font-sans text-[11px] text-red-500 pl-6.5">
              {errors.terms}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 mt-1 rounded-[9px] font-sans text-sm font-semibold text-white bg-primary cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? "Creating account..." : "Sign Up"}
        </button>
      </form>

      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px bg-border2" />
        <span className="font-sans text-xs text-muted2 whitespace-nowrap">
          Or sign up with
        </span>
        <div className="flex-1 h-px bg-border2" />
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {SOCIAL.map(({ icon, label }) => (
          <button
            key={label}
            type="button"
            onClick={() => toast(`${label} sign-up coming soon`)}
            className="flex items-center justify-center gap-2 py-2.5 rounded-[9px] border border-border2 bg-dark3 font-sans text-[13px] font-medium text-off-white transition-colors hover:bg-white/5 cursor-pointer"
          >
            {icon}
            {label}
          </button>
        ))}
      </div>

      <p className="font-sans text-[13px] text-muted2 text-center mt-6">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-off-white hover:opacity-80 transition-opacity"
        >
          Login
        </Link>
      </p>
    </div>
  );
}
