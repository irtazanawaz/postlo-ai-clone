"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import Checkbox from "@/components/ui/Checkbox";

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
  if (item.avatarUrl) {
    return (
      <Image
        src={item.avatarUrl}
        alt={item.username}
        width={32}
        height={32}
        className="size-8 rounded-full object-cover shrink-0"
      />
    );
  }
  return (
    <div
      className="size-8 rounded-full shrink-0 flex items-center justify-center text-white text-[12px] font-bold"
      style={{ background: "linear-gradient(135deg,#7B2FFF,#FF6B4A)" }}
    >
      {item.username[0]?.toUpperCase() ?? "?"}
    </div>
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
  const active = open || isActive;

  return (
    <div
      className="rounded-[10px] overflow-hidden w-full"
      style={{
        background: active ? "rgba(123,47,255,0.08)" : "#252538",
        border: `1px solid ${active ? "rgba(123,47,255,0.35)" : "rgba(255,255,255,0.08)"}`,
      }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 w-full px-3 py-2.5 cursor-pointer transition-colors"
        style={{ background: active ? "rgba(123,47,255,0.08)" : "transparent" }}
      >
        <Icon size={14} color={active ? "#B78FFF" : "#9A98AA"} />
        <span
          className="flex-1 text-left truncate"
          style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: active ? "#f0eef8" : "#9A98AA" }}
        >
          @ {displayName}
        </span>
        {open
          ? <ChevronUp size={12} color="#9A98AA" />
          : <ChevronDown size={12} color="#9A98AA" />}
      </button>

      {open && items.length > 0 && (
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => onToggleItem(item.id)}
              className="flex items-center gap-3 w-full px-3 py-2.5 cursor-pointer transition-colors hover:bg-white/5"
            >
              <ItemAvatar item={item} />
              <span
                className="flex-1 text-left truncate"
                style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#f0eef8" }}
              >
                @{item.username}
              </span>
              <div onClick={(e) => e.stopPropagation()}>
                <Checkbox
                  checked={selectedIds.has(item.id)}
                  onChange={() => onToggleItem(item.id)}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
