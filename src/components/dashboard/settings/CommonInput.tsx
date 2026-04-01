"use client";

interface CommonInputProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}

export default function CommonInput({
  label, value, onChange, placeholder, type = "text", disabled = false,
}: CommonInputProps) {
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
        disabled={disabled}
        className="w-full px-4 py-3 outline-none transition-all placeholder:text-[#5e5c76] box-border flex flex-row items-center"
        style={{
          fontFamily: "var(--font-sans)", fontSize: 13, color: "#F0EEF8",
          background: disabled ? "rgba(37,37,56,0.5)" : "#252538",
          border: "1px solid #434968",
          borderRadius: 6,
          cursor: disabled ? "not-allowed" : "text",
          opacity: disabled ? 0.6 : 1,
        }}
        onFocus={e => { if (!disabled) e.currentTarget.style.borderColor = "#7B2FFF"; }}
        onBlur={e =>  { e.currentTarget.style.borderColor = "#434968"; }}
      />
    </div>
  );
}
