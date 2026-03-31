"use client";

import { useState } from "react";
import SettingsField from "./SettingsField";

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
  const [form, setForm] = useState<PasswordForm>(EMPTY);

  const set = (key: keyof PasswordForm) => (v: string) =>
    setForm(prev => ({ ...prev, [key]: v }));

  const handleSave = () => { };

  return (
    <div className="overflow-hidden" style={{ background: "#1E1E2E", boxShadow: "0px 4px 20px rgba(15,20,34,0.4)", borderRadius: 6 }}>

      <div className="px-6 py-6">
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 18, fontWeight: 500, lineHeight: "24px", color: "#CFD3EC", marginBottom: 20 }}>
          Profile Details
        </p>

        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <SettingsField label="Current Password" value={form.current} onChange={set("current")} placeholder="Current Password" type="password" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <SettingsField label="New Password" value={form.newPass} onChange={set("newPass")} placeholder="New Password" type="password" />
            <SettingsField label="Confirm New Password" value={form.confirm} onChange={set("confirm")} placeholder="Confirm New Password" type="password" />
          </div>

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
              className="flex flex-row justify-center items-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90"
              style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "linear-gradient(106.53deg, #7B2FFF 0%, #5B0FDF 100%)", borderRadius: 9, color: "#fff" }}>
              Save Changes
            </button>
            <button
              onClick={() => setForm(EMPTY)}
              className="flex flex-row items-center justify-center text-[13px] font-semibold cursor-pointer transition-all hover:opacity-80"
              style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "rgba(168,170,174,0.16)", borderRadius: 6, color: "#F0EEF8" }}>
              Cancel
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
