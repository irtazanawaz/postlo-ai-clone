"use client";

interface SettingsFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}

export default function SettingsField({
  label, value, onChange, placeholder, type = "text",
}: SettingsFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 400, lineHeight: "22px", color: "#CFD3EC" }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full px-4 py-3 outline-none transition-all placeholder:text-[#5e5c76] box-border flex flex-row items-center"
        style={{
          fontFamily: "var(--font-sans)", fontSize: 13, color: "#F0EEF8",
          background: "#252538",
          border: "1px solid #434968",
          borderRadius: 6,
        }}
        onFocus={e => { e.currentTarget.style.borderColor = "#7B2FFF"; }}
        onBlur={e =>  { e.currentTarget.style.borderColor = "#434968"; }}
      />
    </div>
  );
}
