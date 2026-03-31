"use client";

import { useState } from "react";
import SettingsField from "./SettingsField";
import ProfileUpload from "./ProfileUpload";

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
  const [form, setForm] = useState<AccountFormData>(DEFAULT_FORM);

  const set = (key: keyof AccountFormData) => (v: string) =>
    setForm(prev => ({ ...prev, [key]: v }));

  const handleSave = () => { };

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
          <SettingsField label="First Name" value={form.firstName} onChange={set("firstName")} placeholder="First Name" />
          <SettingsField label="Last Name" value={form.lastName} onChange={set("lastName")} placeholder="Last Name" />
          <SettingsField label="Email" value={form.email} onChange={set("email")} placeholder="Email" type="email" />
          <SettingsField label="Organization" value={form.organization} onChange={set("organization")} placeholder="Organization" />
          <SettingsField label="Phone Number" value={form.phone} onChange={set("phone")} placeholder="Phone Number" type="tel" />
          <SettingsField label="Address" value={form.address} onChange={set("address")} placeholder="Address" />
        </div>

        <div className="flex items-center gap-3 mt-7">
          <button
            onClick={handleSave}
            className="flex flex-row justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90"
            style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "linear-gradient(106.53deg, #7B2FFF 0%, #5B0FDF 100%)", borderRadius: 9, color: "#fff" }}>
            Save Changes
          </button>
          <button
            onClick={() => setForm(DEFAULT_FORM)}
            className="flex flex-row items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80"
            style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "rgba(168,170,174,0.16)", borderRadius: 6, color: "#FFFFFF" }}>
            Cancel
          </button>
        </div>
      </div>

    </div>
  );
}
