"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { z } from "zod";
import toast from "react-hot-toast";
import ThemeLogo from "@/components/ui/ThemeLogo";
import CommonInput from "@/components/dashboard/settings/CommonInput";
import { resetPasswordAction } from "@/actions/auth";

const schema = z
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

type FormErrors = Partial<Record<"newPassword" | "confirmPassword", string>>;

export default function ResetPasswordPage() {
  const router = useRouter();
  const { token } = useParams<{ token: string }>();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = schema.safeParse({ newPassword, confirmPassword });
    if (!result.success) {
      const errs: FormErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FormErrors;
        if (!errs[field]) errs[field] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsLoading(true);
    const response = await resetPasswordAction(token, newPassword);
    setIsLoading(false);
    if (response.error) {
      toast.error(response.error);
      return;
    }
    if (response.data?.reset) {
      toast.success("Password reset successfully!");
      router.push("/sign-in");
    } else {
      toast.error("Reset link is invalid or has expired.");
    }
  };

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
          New Password
        </h1>
        <p className="font-sans text-[13px] text-muted2">
          Create a strong password for your account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <CommonInput
          label="New Password"
          value={newPassword}
          onChange={(v) => {
            setNewPassword(v);
            if (errors.newPassword) setErrors((p) => ({ ...p, newPassword: undefined }));
          }}
          placeholder="••••••••••"
          type="password"
          showToggle
          error={errors.newPassword}
        />
        <CommonInput
          label="Confirm Password"
          value={confirmPassword}
          onChange={(v) => {
            setConfirmPassword(v);
            if (errors.confirmPassword) setErrors((p) => ({ ...p, confirmPassword: undefined }));
          }}
          placeholder="••••••••••"
          type="password"
          showToggle
          error={errors.confirmPassword}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 mt-1 rounded-[9px] font-sans text-sm font-semibold text-on-primary bg-primary cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
}
