"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { z } from "zod";
import CommonInput from "./CommonInput";
import ProfileUpload from "./ProfileUpload";
import { updateUserProfile } from "@/services/userProfile";
import type { UserProfile } from "@/services/userProfile";
import { useApiQuery } from "@/lib/api/useApi";
import { useAuthStore } from "@/lib/stores/authStore";

const nameRegex = /^[a-zA-Z\s\-']{2,10}$/;
const phoneRegex = /^[+\d][\d\s\-().]{6,19}$/;

const accountSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(10, "First name must be 10 characters or less")
    .refine(
      (v) => nameRegex.test(v),
      "Enter a valid first name (letters only, 2–10 chars)",
    ),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(10, "Last name must be 10 characters or less")
    .refine(
      (v) => nameRegex.test(v),
      "Enter a valid last name (letters only, 2–10 chars)",
    ),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  organization: z.string(),
  phone: z
    .string()
    .refine(
      (v) => !v.trim() || phoneRegex.test(v.trim()),
      "Enter a valid phone number",
    ),
  address: z.string(),
});

type AccountFormData = z.infer<typeof accountSchema>;

const DEFAULT_FORM: AccountFormData = {
  firstName: "",
  lastName: "",
  email: "",
  organization: "",
  phone: "",
  address: "",
};

export default function AccountTab() {
  const isReady = useAuthStore((s) => s.isReady);
  const user = useAuthStore((s) => s.user);
  const setAuth = useAuthStore((s) => s.setAuth);
  const [form, setForm] = useState<AccountFormData>(DEFAULT_FORM);
  const [originalForm, setOriginalForm] =
    useState<AccountFormData>(DEFAULT_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof AccountFormData, string>>
  >({});
  const [isSaving, setIsSaving] = useState(false);
  const [pendingPictureId, setPendingPictureId] = useState<string | null | undefined>(undefined);

  const {
    data: profile,
    isLoading,
    mutate,
  } = useApiQuery<UserProfile>(isReady ? "/user/profile" : null, undefined, {
    refreshInterval: 300_000,
  });

  const hasChanges = JSON.stringify(form) !== JSON.stringify(originalForm) || pendingPictureId !== undefined;

  useEffect(() => {
    if (!profile) return;
    const loaded = {
      firstName: profile.name || "",
      lastName: profile.lastName || "",
      email: profile.email || "",
      organization: (profile.organization === "N/A" ? "" : profile.organization) || "",
      phone: profile.phoneNumber || "",
      address: profile.address || "",
    };
    setForm(loaded);
    setOriginalForm(loaded);
  }, [profile]);

  const set = (key: keyof AccountFormData) => (v: string) => {
    setForm((prev) => ({ ...prev, [key]: v }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const result = accountSchema.safeParse(form);
    if (result.success) {
      setErrors({});
      return true;
    }
    const e: Partial<Record<keyof AccountFormData, string>> = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof AccountFormData;
      if (!e[field]) e[field] = issue.message;
    }
    setErrors(e);
    return false;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setIsSaving(true);
    try {
      const updatedProfile = await updateUserProfile({
        firstName: form.firstName,
        lastName: form.lastName,
        organization: form.organization,
        phoneNumber: form.phone,
        address: form.address,
        ...(pendingPictureId !== undefined && { profilePictureId: pendingPictureId }),
      });

      const merged = {
        ...updatedProfile,
        organization: form.organization || updatedProfile.organization,
        phoneNumber: form.phone || updatedProfile.phoneNumber,
        address: form.address || updatedProfile.address,
      };
      await mutate(merged, { revalidate: false });

      if (user) {
        setAuth({
          ...user,
          name: merged.name,
          lastName: merged.lastName,
          organization: merged.organization || null,
          phoneNumber: merged.phoneNumber || null,
          address: merged.address || null,
          pictureUrl: merged.picture?.path ?? null,
          pictureId: merged.picture?.id ?? null,
        });
      }

      setPendingPictureId(undefined);
      toast.success("Profile updated successfully!");
    } catch (error: any) {
      toast.error(error?.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setForm(originalForm);
    setErrors({});
    setPendingPictureId(undefined);
  };

  if (isLoading) {
    return (
      <div className="overflow-hidden bg-surface-800 shadow-[0px_0px_1.5px_rgba(15,20,34,0.4)] rounded-sm">
        <div className="px-6 py-6 flex items-center justify-center min-h-100">
          <div className="flex flex-col items-center gap-3">
            <div className="size-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="font-sans text-[13px] text-muted3">
              Loading account details...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden bg-surface-800 shadow-[0px_0px_1.5px_rgba(15,20,34,0.4)] rounded-sm">
      <div className="px-6 py-6 border-b border-border2">
        <p className="font-sans text-[18px] font-medium leading-6 text-muted2 mb-5">
          Profile Details
        </p>
        <ProfileUpload
          currentPicture={profile?.picture?.path ?? null}
          onPictureChange={setPendingPictureId}
        />
      </div>

      <div className="px-6 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <CommonInput
            label="First Name"
            value={form.firstName}
            onChange={set("firstName")}
            placeholder="First Name"
            error={errors.firstName}
            maxLength={10}
          />
          <CommonInput
            label="Last Name"
            value={form.lastName}
            onChange={set("lastName")}
            placeholder="Last Name"
            error={errors.lastName}
            maxLength={10}
          />
          <CommonInput
            label="Email"
            value={form.email}
            onChange={set("email")}
            placeholder="Email"
            type="email"
            disabled
            // hint="Email address cannot be changed."
            error={errors.email}
          />
          <CommonInput
            label="Organization"
            value={form.organization}
            onChange={set("organization")}
            placeholder="Organization"
          />
          <CommonInput
            label="Phone Number"
            value={form.phone}
            onChange={set("phone")}
            placeholder="Phone Number"
            type="tel"
            error={errors.phone}
          />
          <CommonInput
            label="Address"
            value={form.address}
            onChange={set("address")}
            placeholder="Address"
          />
        </div>

        <div className="flex items-center gap-3 mt-7">
          <button
            onClick={handleSave}
            disabled={isSaving || !hasChanges}
            className="flex flex-row justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed font-sans pt-2 px-4 pb-1.75 rounded-[9px] text-on-primary"
            style={{
              background:
                "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
            }}
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={handleCancel}
            disabled={isSaving || !hasChanges}
            className="flex flex-row items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-60 disabled:cursor-not-allowed font-sans pt-2 px-4 pb-1.75 bg-[rgba(168,170,174,0.16)] rounded-sm text-off-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
