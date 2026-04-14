"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export interface AccountDropdownItem {
  id: string;
  username: string;
  avatarUrl?: string;
}

interface AccountDropdownProps {
  icon: React.ElementType;
  displayName: string;
  isActive: boolean;
  items: AccountDropdownItem[];
  selectedIds: Set<string>;
  onToggleItem: (id: string) => void;
}

function ItemAvatar({ item }: { item: AccountDropdownItem }) {
  if (item.avatarUrl && !item.avatarUrl.includes("no-picture")) {
    return (
      <Image
        src={item.avatarUrl}
        alt={item.username}
        width={28}
        height={28}
        className="w-7 h-7 rounded-full object-cover shrink-0"
      />
    );
  }
  return (
    <div className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-white text-[13px] font-bold bg-gradient-to-br from-[#7B2FFF] to-[#FF6B4A]">
      {item.username[0]?.toUpperCase() ?? "?"}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
      <path
        d="M1 5L4.5 8L11 1"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AccountDropdown({
  icon: Icon,
  displayName,
  isActive,
  items,
  selectedIds,
  onToggleItem,
}: AccountDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = open || isActive;

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-full font-[family-name:var(--font-sans)]">
      <button
        onClick={() => setOpen((v) => !v)}
        className={[
          "flex items-center gap-2 w-full px-4 py-3 cursor-pointer transition-colors",
          open
            ? "rounded-t-[10px] bg-[#292047] border-[1.5px] border-[#7B2FFF4D] border-b-white/[0.06]"
            : "rounded-[10px] bg-[#252538] border-[1.5px] border-white/[0.07]",
        ].join(" ")}
      >
        <Icon
          size={20}
          className={`shrink-0 ${active ? "text-[#B78FFF]" : "text-[#9A98AA]"}`}
          color={active ? "#B78FFF" : "#FFFFFF"}
        />
        <span
          className={`flex-1 text-left truncate text-[13px] ${active ? "text-[#f0eef8]" : "text-[#9A98AA]"}`}
        >
          @ {displayName}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-[#9A98AA] transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"}`}
        />
      </button>

      {open && items.length > 0 && (
        <div
          className="absolute left-0 right-0 z-50 overflow-hidden rounded-b-[10px] bg-[#292047] border-x-[1.5px] border-b-[1.5px] border-x-[#7B2FFF4D] border-b-[#7B2FFF4D] shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
          style={{ top: "100%", marginTop: -1.5 }}
        >
          {items.map((item) => {
            const checked = selectedIds.has(item.id);
            return (
              <div
                key={item.id}
                onClick={() => onToggleItem(item.id)}
                className="flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors hover:bg-white/[0.04]"
              >
                <ItemAvatar item={item} />
                <span className="flex-1 text-left truncate text-[13px] text-[#E0DEF0]">
                  @{item.username}
                </span>

                <div
                  className={[
                    "w-[22px] h-[22px] rounded-[6px] shrink-0 flex items-center justify-center transition-all border-2",
                    checked
                      ? "bg-[#7B2FFF] border-[#7B2FFF]"
                      : "bg-transparent border-[#3E3E56]",
                  ].join(" ")}
                >
                  {checked && <CheckIcon />}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
