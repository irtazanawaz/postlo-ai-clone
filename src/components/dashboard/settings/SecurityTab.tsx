"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import toast from "react-hot-toast";
import CommonInput from "./CommonInput";
import { updateUserPassword } from "@/services/userProfile";

interface PasswordForm {
  current: string;
  newPass: string;
  confirm: string;
}

const EMPTY: PasswordForm = { current: "", newPass: "", confirm: "" };

const PASSWORD_REQUIREMENTS = [
  "Minimum 8 characters long – the more, the better",
  "At least one lowercase character",
  "At least one number, symbol, or whitespace character",
];

export default function SecurityTab() {
  const { isLoaded, user } = useUser();
  const [form, setForm] = useState<PasswordForm>(EMPTY);
  const [isSaving, setIsSaving] = useState(false);

  const set = (key: keyof PasswordForm) => (v: string) =>
    setForm(prev => ({ ...prev, [key]: v }));

  const validatePassword = (password: string): boolean => {
    if (password.length < 8) return false;
    if (!/[a-z]/.test(password)) return false;
    if (!/[\d\W\s]/.test(password)) return false;
    return true;
  };

  const handleSave = async () => {
    // Validation
    if (!form.newPass || !form.confirm) {
      toast.error("New password and confirmation are required");
      return;
    }

    if (form.newPass !== form.confirm) {
      toast.error("New passwords do not match");
      return;
    }

    if (!validatePassword(form.newPass)) {
      toast.error("Password does not meet requirements");
      return;
    }

    const isOAuthUser = user?.externalAccounts && user.externalAccounts.length > 0;

    if (!isOAuthUser && !form.current) {
      toast.error("Current password is required");
      return;
    }

    setIsSaving(true);
    try {
      const payload: any = {
        newPassword: form.newPass,
      };

      if (!isOAuthUser) {
        payload.currentPassword = form.current;
      }

      const response = await updateUserPassword(payload);

      if (response.success) {
        toast.success(response.message || "Password updated successfully!");
        setForm(EMPTY);
      }
    } catch (error: any) {
      console.error("Failed to update password:", error);

      if (error?.response?.status === 400) {
        toast.error(error?.response?.data?.message || "Invalid password");
      } else if (error?.response?.status === 401) {
        toast.error("Not authenticated. Please log in again.");
      } else {
        toast.error(error?.message || "Failed to update password");
      }
    } finally {
      setIsSaving(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="overflow-hidden" style={{ background: "#1E1E2E", boxShadow: "0px 4px 20px rgba(15,20,34,0.4)", borderRadius: 6 }}>
        <div className="px-6 py-6 flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center gap-3">
            <div className="size-8 border-2 border-[#7B2FFF] border-t-transparent rounded-full animate-spin" />
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#8A88A0" }}>
              Loading security settings...
            </p>
          </div>
        </div>
      </div>
    );
  }

  const isOAuthUser = user?.externalAccounts && user.externalAccounts.length > 0;

  return (
    <div className="overflow-hidden" style={{ background: "#1E1E2E", boxShadow: "0px 4px 20px rgba(15,20,34,0.4)", borderRadius: 6 }}>

      <div className="px-6 py-6">
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 18, fontWeight: 500, lineHeight: "24px", color: "#CFD3EC", marginBottom: 20 }}>
          Profile Details
        </p>

        <div className="flex flex-col gap-5">
          {/* Only show current password field for email/password users */}
          {!isOAuthUser && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <CommonInput
                label="Current Password"
                value={form.current}
                onChange={set("current")}
                placeholder="Current Password"
                type="password"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <CommonInput
              label="New Password"
              value={form.newPass}
              onChange={set("newPass")}
              placeholder="New Password"
              type="password"
            />
            <CommonInput
              label="Confirm New Password"
              value={form.confirm}
              onChange={set("confirm")}
              placeholder="Confirm New Password"
              type="password"
            />
          </div>

          {isOAuthUser && (
            <div className="p-3 rounded-lg" style={{ background: "rgba(0,212,200,0.08)", border: "1px solid rgba(0,212,200,0.2)" }}>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#00D4C8", lineHeight: 1.5 }}>
                <strong>Note:</strong> You signed in with Google/Apple. Current password is not required.
              </p>
            </div>
          )}

          <div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "#CFD3EC", marginBottom: 8 }}>
              Password Requirements:
            </p>
            <ul className="flex flex-col gap-1.5">
              {PASSWORD_REQUIREMENTS.map(req => (
                <li key={req} className="flex items-start gap-2"
                  style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#CFD3EC" }}>
                  <span style={{ color: "#8A88A0", marginTop: 1 }}>•</span>
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex flex-row justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "linear-gradient(106.53deg, #7B2FFF 0%, #5B0FDF 100%)", borderRadius: 9, color: "#fff" }}>
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
            <button
              onClick={() => setForm(EMPTY)}
              disabled={isSaving}
              className="flex flex-row items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-60"
              style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "rgba(168,170,174,0.16)", borderRadius: 6, color: "#F0EEF8" }}>
              Cancel
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
