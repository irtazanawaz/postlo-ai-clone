"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import toast from "react-hot-toast";
import { z } from "zod";
import CommonInput from "./CommonInput";
import ProfileUpload from "./ProfileUpload";
import { getUserProfile, updateUserProfile } from "@/services/userProfile";

const nameRegex = /^[a-zA-Z\s\-']{2,50}$/;
const phoneRegex = /^[+\d][\d\s\-().]{6,19}$/;

const accountSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .refine(v => nameRegex.test(v), "Enter a valid name (letters only, 2–50 chars)"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .refine(v => nameRegex.test(v), "Enter a valid last name"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  organization: z.string(),
  phone: z
    .string()
    .refine(v => !v.trim() || phoneRegex.test(v.trim()), "Enter a valid phone number"),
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
  const { isLoaded, user } = useUser();
  const [form, setForm] = useState<AccountFormData>(DEFAULT_FORM);
  const [originalForm, setOriginalForm] = useState<AccountFormData>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof AccountFormData, string>>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check if form has been modified
  const hasChanges = JSON.stringify(form) !== JSON.stringify(originalForm);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await getUserProfile();
        const loadedData = {
          firstName: profile.name || "",
          lastName: profile.lastName || "",
          email: profile.email || "",
          organization: profile.organization || "",
          phone: profile.phoneNumber || "",
          address: profile.address || "",
        };
        setForm(loadedData);
        setOriginalForm(loadedData);
      } catch (error: any) {
        console.error("Failed to load profile:", error);
        
        if (error?.status === 404 || error?.message?.includes("Cannot GET")) {
          toast.error("Backend API not ready yet.");
        } else {
          toast.error("Failed to load profile data");
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (isLoaded) {
      loadProfile();
    }
  }, [isLoaded]);

  const set = (key: keyof AccountFormData) => (v: string) => {
    setForm(prev => ({ ...prev, [key]: v }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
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
        email: form.email,
        organization: form.organization,
        phoneNumber: form.phone,
        address: form.address,
      });

      const updatedData = {
        firstName: updatedProfile.name || "",
        lastName: updatedProfile.lastName || "",
        email: updatedProfile.email || "",
        organization: updatedProfile.organization || "",
        phone: updatedProfile.phoneNumber || "",
        address: updatedProfile.address || "",
      };
      setForm(updatedData);
      setOriginalForm(updatedData);
      await user?.update({ firstName: form.firstName, lastName: form.lastName });
      toast.success("Profile updated successfully!");
    } catch (error: any) {
      console.error("Failed to update profile:", error);
      toast.error(error?.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setForm(originalForm);
    setErrors({});
  };

  if (!isLoaded || isLoading) {
    return (
      <div className="overflow-hidden" style={{ background: "#1E1E2E", boxShadow: "0px 4px 20px rgba(15,20,34,0.4)", borderRadius: 6 }}>
        <div className="px-6 py-6 flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center gap-3">
            <div className="size-8 border-2 border-[#7B2FFF] border-t-transparent rounded-full animate-spin" />
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#8A88A0" }}>
              Loading account details...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden" style={{ background: "#1E1E2E", boxShadow: "0px 4px 20px rgba(15,20,34,0.4)", borderRadius: 6 }}>

      <div className="px-6 py-6" style={{ borderBottom: "1px solid #434968" }}>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 18, fontWeight: 500, lineHeight: "24px", color: "#FFFFFF99", marginBottom: 20 }}>
          Profile Details
        </p>
        <ProfileUpload />
      </div>

      <div className="px-6 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <CommonInput label="First Name" value={form.firstName} onChange={set("firstName")} placeholder="First Name" error={errors.firstName} />
          <CommonInput label="Last Name" value={form.lastName} onChange={set("lastName")} placeholder="Last Name" error={errors.lastName} />
          <CommonInput label="Email" value={form.email} onChange={set("email")} placeholder="Email" type="email" error={errors.email} />
          <CommonInput label="Organization" value={form.organization} onChange={set("organization")} placeholder="Organization" />
          <CommonInput label="Phone Number" value={form.phone} onChange={set("phone")} placeholder="Phone Number" type="tel" error={errors.phone} />
          <CommonInput label="Address" value={form.address} onChange={set("address")} placeholder="Address" />
        </div>

        <div className="flex items-center gap-3 mt-7">
          <button
            onClick={handleSave}
            disabled={isSaving || !hasChanges}
            className="flex flex-row justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "linear-gradient(106.53deg, #7B2FFF 0%, #5B0FDF 100%)", borderRadius: 9, color: "#fff" }}>
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={handleCancel}
            disabled={isSaving || !hasChanges}
            className="flex flex-row items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "rgba(168,170,174,0.16)", borderRadius: 6, color: "#FFFFFF" }}>
            Cancel
          </button>
        </div>
      </div>

    </div>
  );
}
