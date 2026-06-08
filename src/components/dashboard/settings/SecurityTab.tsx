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
      <div className="overflow-hidden bg-surface-800 shadow-[0px_4px_20px_rgba(15,20,34,0.4)] rounded-sm">
        <div className="px-6 py-6 flex items-center justify-center min-h-100">
          <div className="flex flex-col items-center gap-3">
            <div className="size-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="font-sans text-[13px] text-muted3">
              Loading security settings...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden bg-surface-800 shadow-[0px_0px_1.5px_rgba(15,20,34,0.4)] rounded-sm">
      <div className="px-6 py-6">
        <p className="font-sans text-[18px] font-medium leading-6 text-text-soft mb-5">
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
            <p className="font-sans text-[13px] font-semibold text-text-soft mb-2">
              Password Requirements:
            </p>
            <ul className="flex flex-col gap-1.5">
              {PASSWORD_REQUIREMENTS.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-2 font-sans text-[13px] text-text-soft"
                >
                  <span className="text-muted3 mt-px">•</span>
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex flex-row justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed font-sans pt-2 px-4 pb-1.75 rounded-[9px] text-white"
              style={{
                background:
                  "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
              }}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
            <button
              onClick={handleCancel}
              disabled={isSaving}
              className="flex flex-row items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-60 font-sans pt-2 px-4 pb-1.75 bg-[rgba(168,170,174,0.16)] rounded-sm text-off-white"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
