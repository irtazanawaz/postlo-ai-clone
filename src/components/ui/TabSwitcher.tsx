"use client";

type Tab = { key: string; label: string };

type TabSwitcherProps = {
  tabs: readonly Tab[];
  active: string;
  onChange: (key: string) => void;
  className?: string;
};

export default function TabSwitcher({
  tabs,
  active,
  onChange,
  className,
}: TabSwitcherProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      {tabs.map(({ key, label }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className="flex flex-col items-center transition-all cursor-pointer text-sm font-medium"
            style={{
              padding: "9px 20px 8px",
              borderRadius: 100,
              background: isActive ? "var(--color-primary)" : "transparent",
              border: isActive
                ? "1px solid var(--color-primary)"
                : "1px solid var(--color-border)",
              color: isActive ? "var(--color-on-primary)" : "var(--color-muted2)",
            }}
            onMouseEnter={(e) => {
              if (isActive) {
                e.currentTarget.style.boxShadow =
                  "0 0 16px color-mix(in srgb,var(--color-primary) 50%,transparent)";
              } else {
                e.currentTarget.style.background = "color-mix(in srgb,var(--color-primary) 10%,transparent)";
                e.currentTarget.style.borderColor = "color-mix(in srgb,var(--color-primary) 30%,transparent)";
                e.currentTarget.style.color = "var(--color-off-white)";
              }
            }}
            onMouseLeave={(e) => {
              if (isActive) {
                e.currentTarget.style.boxShadow = "none";
              } else {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "var(--color-border)";
                e.currentTarget.style.color = "var(--color-muted2)";
              }
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
