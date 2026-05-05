"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import toast from "react-hot-toast";
import CommonInput from "./CommonInput";
import ProfileUpload from "./ProfileUpload";
import { getUserProfile, updateUserProfile, type UserProfile } from "@/services/userProfile";

export interface AccountFormData {
  firstName: string;
  lastName: string;
  email: string;
  organization: string;
  phone: string;
  address: string;
}

const DEFAULT_FORM: AccountFormData = {
  firstName: "",
  lastName: "",
  email: "",
  organization: "",
  phone: "",
  address: "",
};

export default function AccountTab() {
  const { isLoaded } = useUser();
  const [form, setForm] = useState<AccountFormData>(DEFAULT_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await getUserProfile();
        setForm({
          firstName: profile.name || "",
          lastName: profile.lastName || "",
          email: profile.email || "",
          organization: profile.organization || "",
          phone: profile.phoneNumber || "",
          address: profile.address || "",
        });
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

  const set = (key: keyof AccountFormData) => (v: string) =>
    setForm(prev => ({ ...prev, [key]: v }));

  const handleSave = async () => {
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

      setForm({
        firstName: updatedProfile.name || "",
        lastName: updatedProfile.lastName || "",
        email: updatedProfile.email || "",
        organization: updatedProfile.organization || "",
        phone: updatedProfile.phoneNumber || "",
        address: updatedProfile.address || "",
      });
      toast.success("Profile updated successfully!");
    } catch (error: any) {
      console.error("Failed to update profile:", error);
      toast.error(error?.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = async () => {
    try {
      const profile = await getUserProfile();
      setForm({
        firstName: profile.name || "",
        lastName: profile.lastName || "",
        email: profile.email || "",
        organization: profile.organization || "",
        phone: profile.phoneNumber || "",
        address: profile.address || "",
      });
    } catch (error) {
      console.error("Failed to reload profile:", error);
    }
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
          <CommonInput label="First Name" value={form.firstName} onChange={set("firstName")} placeholder="First Name" />
          <CommonInput label="Last Name" value={form.lastName} onChange={set("lastName")} placeholder="Last Name" />
          <CommonInput label="Email" value={form.email} onChange={set("email")} placeholder="Email" type="email" />
          <CommonInput label="Organization" value={form.organization} onChange={set("organization")} placeholder="Organization" />
          <CommonInput label="Phone Number" value={form.phone} onChange={set("phone")} placeholder="Phone Number" type="tel" />
          <CommonInput label="Address" value={form.address} onChange={set("address")} placeholder="Address" />
        </div>

        <div className="flex items-center gap-3 mt-7">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex flex-row justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "linear-gradient(106.53deg, #7B2FFF 0%, #5B0FDF 100%)", borderRadius: 9, color: "#fff" }}>
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={handleCancel}
            disabled={isSaving}
            className="flex flex-row items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80 disabled:opacity-60"
            style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "rgba(168,170,174,0.16)", borderRadius: 6, color: "#FFFFFF" }}>
            Cancel
          </button>
        </div>
      </div>

    </div>
  );
}
