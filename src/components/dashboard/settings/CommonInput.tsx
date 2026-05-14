"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface CommonInputProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  error?: string;
  warn?: string;
  hint?: string;
  showToggle?: boolean;
}

export default function CommonInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
  error,
  warn,
  hint,
  showToggle = false,
}: CommonInputProps) {
  const [visible, setVisible] = useState(false);

  const isPassword = type === "password";
  const resolvedType =
    isPassword && showToggle ? (visible ? "text" : "password") : type;

  const borderColor = error ? "#EF4444" : warn ? "#F5A623" : "#434968";
  const focusBorderColor = error ? "#EF4444" : warn ? "#F5A623" : "#7B2FFF";

  return (
    <div className="flex flex-col gap-1.5">
      <label
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 13,
          fontWeight: 400,
          lineHeight: "22px",
          color: "#CFD3EC",
        }}
      >
        {label}
      </label>
      <div className="relative">
        <input
          type={resolvedType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="new-password"
          disabled={disabled}
          className="w-full px-4 py-3 outline-none transition-all placeholder:text-[#5e5c76] box-border [&:-webkit-autofill]:bg-[#252538]! [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#252538] [&:-webkit-autofill]:filter-none [&:-webkit-autofill]:text-[#F0EEF8] [&:-webkit-autofill]:[-webkit-text-fill-color:#F0EEF8]"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            color: "#F0EEF8",
            background: disabled ? "rgba(37,37,56,0.5)" : "#252538",
            border: `1px solid ${borderColor}`,
            borderRadius: 6,
            cursor: disabled ? "not-allowed" : "text",
            opacity: disabled ? 0.6 : 1,
            paddingRight: isPassword && showToggle ? 42 : undefined,
          }}
          onFocus={(e) => {
            if (!disabled) e.currentTarget.style.borderColor = focusBorderColor;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = borderColor;
          }}
        />
        {isPassword && showToggle && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center transition-opacity hover:opacity-80"
            style={{
              color: "#8A88A0",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
            tabIndex={-1}
          >
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {error && (
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            color: "#EF4444",
          }}
        >
          {error}
        </p>
      )}
      {!error && warn && (
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            color: "#F5A623",
          }}
        >
          {warn}
        </p>
      )}
      {!error && !warn && hint && (
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            color: "#8A88A0",
          }}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
