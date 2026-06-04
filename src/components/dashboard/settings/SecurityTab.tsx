"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import toast from "react-hot-toast";
import { z } from "zod";
import CommonInput from "./CommonInput";
import {
  updateUserPassword,
  type UpdatePasswordParams,
} from "@/services/userProfile";

const PASSWORD_REQUIREMENTS = [
  "Minimum 8 characters long – the more, the better",
  "At least one lowercase character",
  "At least one number, symbol, or whitespace character",
];

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(
    /[\d\W\s]/,
    "Password must contain at least one number, symbol, or space",
  );

const schema = z
  .object({
    current: z.string(),
    newPass: passwordSchema,
    confirm: z.string().min(1, "Please confirm your new password"),
  })
  .refine((d) => d.newPass === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  })
  .refine((d) => !d.current || d.newPass !== d.current, {
    message: "New password must be different from current password",
    path: ["newPass"],
  });

type PasswordForm = { current: string; newPass: string; confirm: string };
type PasswordErrors = Partial<Record<keyof PasswordForm, string>>;

const EMPTY: PasswordForm = { current: "", newPass: "", confirm: "" };

export default function SecurityTab() {
  const { isLoaded, user } = useUser();
  const [form, setForm] = useState<PasswordForm>(EMPTY);
  const [errors, setErrors] = useState<PasswordErrors>({});
  const [isSaving, setIsSaving] = useState(false);

  const set = (key: keyof PasswordForm) => (v: string) => {
    setForm((prev) => ({ ...prev, [key]: v }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const result = schema.safeParse(form);
    const e: PasswordErrors = {};
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof PasswordForm;
        if (!e[field]) e[field] = issue.message;
      }
    }
    if (!form.current.trim()) {
      e.current = "Current password is required";
    }
    setErrors(e);
    return !e.newPass && !e.confirm;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setIsSaving(true);
    try {
      const payload: UpdatePasswordParams = { newPassword: form.newPass };
      if (form.current) payload.currentPassword = form.current;

      const response = await updateUserPassword(payload);
      if (response.success) {
        toast.success(response.message || "Password updated successfully!");
        setForm(EMPTY);
        setErrors({});
        await user?.reload();
      }
    } catch (error: any) {
      console.error("Failed to update password:", error);
      const msg: string = error?.message || "";
      if (msg.toLowerCase().includes("required")) {
        setErrors((prev) => ({
          ...prev,
          current: "Current password is required",
        }));
      } else if (
        error?.response?.status === 401 ||
        msg.toLowerCase().includes("incorrect") ||
        msg.toLowerCase().includes("invalid") ||
        msg.toLowerCase().includes("current password")
      ) {
        setErrors((prev) => ({
          ...prev,
          current: "Current password is incorrect",
        }));
      } else {
        toast.error(msg || "Failed to update password");
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setForm(EMPTY);
    setErrors({});
  };

  if (!isLoaded) {
    return (
      <div
        className="overflow-hidden"
        style={{
          background: "var(--color-surface-800)",
          boxShadow: "0px 4px 20px rgba(15,20,34,0.4)",
          borderRadius: 6,
        }}
      >
        <div className="px-6 py-6 flex items-center justify-center min-h-100">
          <div className="flex flex-col items-center gap-3">
            <div className="size-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                color: "var(--color-muted3)",
              }}
            >
              Loading security settings...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden"
      style={{
        background: "var(--color-surface-800)",
        boxShadow: "0px 0px 1.5px rgba(15,20,34,0.4)",
        borderRadius: 6,
      }}
    >
      <div className="px-6 py-6">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 18,
            fontWeight: 500,
            lineHeight: "24px",
            color: "var(--color-text-soft)",
            marginBottom: 20,
          }}
        >
          Profile Details
        </p>

        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <CommonInput
              label="Current Password"
              value={form.current}
              onChange={set("current")}
              placeholder="Current Password"
              type="password"
              showToggle
              error={errors.current}
              hint={
                !errors.current
                  ? "Leave blank only if this is your first time setting a password"
                  : undefined
              }
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <CommonInput
              label="New Password"
              value={form.newPass}
              onChange={set("newPass")}
              placeholder="New Password"
              type="password"
              showToggle
              error={errors.newPass}
            />
            <CommonInput
              label="Confirm New Password"
              value={form.confirm}
              onChange={set("confirm")}
              placeholder="Confirm New Password"
              type="password"
              showToggle
              error={errors.confirm}
            />
          </div>

          <div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                fontWeight: 600,
                color: "var(--color-text-soft)",
                marginBottom: 8,
              }}
            >
              Password Requirements:
            </p>
            <ul className="flex flex-col gap-1.5">
              {PASSWORD_REQUIREMENTS.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-2"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    color: "var(--color-text-soft)",
                  }}
                >
                  <span style={{ color: "var(--color-muted3)", marginTop: 1 }}>•</span>
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex flex-row justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                fontFamily: "var(--font-sans)",
                padding: "8px 16px 7px",
                background:
                  "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
                borderRadius: 9,
                color: "#fff",
              }}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
            <button
              onClick={handleCancel}
              disabled={isSaving}
              className="flex flex-row items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-60"
              style={{
                fontFamily: "var(--font-sans)",
                padding: "8px 16px 7px",
                background: "rgba(168,170,174,0.16)",
                borderRadius: 6,
                color: "var(--color-off-white)",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
