"use client";

type Tab = { key: string; label: string };

type TabSwitcherProps = {
  tabs: readonly Tab[];
  active: string;
  onChange: (key: string) => void;
  className?: string;
};

export default function TabSwitcher({ tabs, active, onChange, className }: TabSwitcherProps) {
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
              padding: "9px 20px 8px", borderRadius: 100,
              background: isActive ? "#7b2fff" : "transparent",
              border: isActive ? "1px solid #7b2fff" : "1px solid rgba(255,255,255,0.07)",
              color: isActive ? "#ffffff" : "#9a98aa",
            }}>
            {label}
          </button>
        );
      })}
    </div>
  );
}
