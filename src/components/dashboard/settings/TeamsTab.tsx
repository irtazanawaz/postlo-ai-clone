"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MoreVertical, Pencil, UserMinus } from "lucide-react";
import Image from "next/image";
import { createPortal } from "react-dom";

type Role = "Admin" | "Editor" | "Publisher" | "Viewer";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  issuedDate: string;
  avatar?: string;
  initials?: string;
  avatarBg?: string;
}

// TODO: replace with GET /api/teams/members
const TEAM_MEMBERS: TeamMember[] = [
  { id: "1", name: "Jamal Kerrod", email: "j.kerrod@mail.com", role: "Admin", issuedDate: "Apr 15, 2024", initials: "JK", avatarBg: "#7367F0" },
  { id: "2", name: "Shamus Tuttle", email: "s.tuttle@mail.com", role: "Editor", issuedDate: "Jun 3, 2024", initials: "ST", avatarBg: "#28C76F" },
  { id: "3", name: "Devonne Wallbridge", email: "d.wallbridge@mail.com", role: "Publisher", issuedDate: "Aug 22, 2024", initials: "DW", avatarBg: "#FF9F43" },
];

const ROLE_STYLES: Record<Role, { color: string; bg: string }> = {
  Admin: { color: "#7367F0", bg: "#7367F029" },
  Editor: { color: "#28C76F", bg: "#28C76F29" },
  Publisher: { color: "#FF9F43", bg: "#FF9F4329" },
  Viewer: { color: "#8A88A0", bg: "rgba(138,136,160,0.16)" },
};

function Avatar({ member }: { member: TeamMember }) {
  const size = 36;
  const ring = 3;
  const initials = (member.initials ?? member.name.split(" ").map(p => p[0]).slice(0, 2).join("")).toUpperCase();

  if (member.avatar) {
    return (
      <div
        className="shrink-0"
        style={{
          width: size + ring * 2,
          height: size + ring * 2,
          borderRadius: 9999,
          padding: ring,
          background: "rgba(123,47,255,0.55)",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
        }}>
        <Image
          src={member.avatar}
          alt={member.name}
          width={size}
          height={size}
          className="rounded-full object-cover"
        />
      </div>
    );
  }
  return (
    <div
      className="shrink-0 rounded-full flex items-center justify-center"
      style={{
        width: size + ring * 2,
        height: size + ring * 2,
        background: "#7367F029",
        color: "#7367F0",
        fontSize: 14,
        fontWeight: 800,
        letterSpacing: "0.6px",
      }}>
      {initials}
    </div>
  );
}


function ActionMenu({ onRemove }: { onRemove: () => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const firstItemRef = useRef<HTMLButtonElement | null>(null);
  const [pos, setPos] = useState<{ top?: number; bottom?: number; left: number } | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      setPos(null);
      return;
    }

    const update = () => {
      const btn = btnRef.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const gap = 8;
      const estMenuH = 112;
      const spaceDown = window.innerHeight - r.bottom;
      const placement: "down" | "up" = spaceDown < estMenuH ? "up" : "down";
      const menuW = 188;
      const left = Math.min(Math.max(8, r.right - menuW), window.innerWidth - menuW - 8);
      if (placement === "down") setPos({ top: r.bottom + gap, left });
      else setPos({ bottom: window.innerHeight - (r.top - gap), left });
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      const root = rootRef.current;
      const menu = menuRef.current;
      if (!root && !menu) return;
      if (!(e.target instanceof Node)) return;
      if (root && root.contains(e.target)) return;
      if (menu && menu.contains(e.target)) return;
      setOpen(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    setTimeout(() => firstItemRef.current?.focus(), 0);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen(v => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center justify-center size-8 rounded-lg cursor-pointer transition-all hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B2FFF]/60"
        style={{ color: "#8A88A0" }}>
        <MoreVertical size={16} />
      </button>
      {open && pos && typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            className="rounded-xl overflow-hidden min-w-45 p-1"
            style={{
              position: "fixed",
              zIndex: 50,
              top: pos.top,
              bottom: pos.bottom,
              left: pos.left,
              background: "#1E1E2E",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "0 14px 40px rgba(0,0,0,0.55)",
            }}>
            <button
              ref={firstItemRef}
              type="button"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="w-full flex items-center gap-2 text-left px-3 py-2 rounded-lg text-[13px] cursor-pointer transition-all hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B2FFF]/50"
              style={{ fontFamily: "var(--font-sans)", color: "#CFD3EC" }}>
              <Pencil size={15} style={{ color: "#8A88A0" }} />
              Edit role
            </button>

            <div className="my-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                onRemove();
                setOpen(false);
              }}
              className="w-full flex items-center gap-2 text-left px-3 py-2 rounded-lg text-[13px] cursor-pointer transition-all hover:bg-[#FF4C51]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4C51]/40"
              style={{ fontFamily: "var(--font-sans)", color: "#FF4C51" }}>
              <UserMinus size={15} style={{ color: "#FF4C51" }} />
              Remove member
            </button>
          </div>,
          document.body
        )}
    </div>
  );
}

export default function TeamsTab() {
  const [members, setMembers] = useState<TeamMember[]>(TEAM_MEMBERS);

  const removeMember = (id: string) =>
    setMembers(prev => prev.filter(m => m.id !== id));

  return (
    <div className="overflow-hidden" style={{ background: "#1E1E2E", boxShadow: "0px 4px 20px rgba(15,20,34,0.4)", borderRadius: 6 }}>

      <div className="flex justify-end px-6 py-5" style={{ borderBottom: "1px solid #434968" }}>
        <button
          className="flex items-center gap-2 text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90"
          style={{ fontFamily: "var(--font-sans)", padding: "8px 16px 7px", background: "linear-gradient(106.53deg, #7B2FFF 0%, #5B0FDF 100%)", borderRadius: 9, color: "#fff" }}>
          + Add another member
        </button>
      </div>

      <div className="overflow-x-auto" style={{ WebkitOverflowScrolling: "touch" } as any}>
        <div style={{ minWidth: 560 }}>
          <div className="grid items-center px-6 py-3 bg-[#252538]" style={{ gridTemplateColumns: "1fr 120px 140px 72px", gap: 16, borderBottom: "1px solid #434968" }}>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 500, color: "#CFD3EC", textTransform: "capitalize", letterSpacing: "0.5px" }}>
              Team
            </p>
            <p className="text-center" style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 500, color: "#8A88A0", textTransform: "capitalize", letterSpacing: "0.5px" }}>
              Role
            </p>
            <p className="text-center" style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 500, color: "#8A88A0", textTransform: "capitalize", letterSpacing: "0.5px" }}>
              Issued Date
            </p>
            <p className="text-center" style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 500, color: "#8A88A0", textTransform: "capitalize", letterSpacing: "0.5px" }}>
              Actions
            </p>
          </div>

          {members.map((member, i) => (
            <div key={member.id}
              className="grid items-center px-6 py-4"
              style={{ gridTemplateColumns: "1fr 120px 140px 72px", gap: 16, borderBottom: i < members.length - 1 ? "1px solid #434968" : "none" }}>

              <div className="flex items-center gap-3 min-w-0">
                <Avatar member={member} />
                <div className="min-w-0">
                  <p className="truncate" style={{ fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 500, color: "#CFD3EC" }}>
                    {member.name}
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <span
                  className="text-[12px] font-semibold"
                  style={{
                    fontFamily: "var(--font-sans)",
                    padding: "6px 10px",
                    borderRadius: 8,
                    color: ROLE_STYLES[member.role].color,
                    background: ROLE_STYLES[member.role].bg,
                  }}>
                  {member.role}
                </span>
              </div>

              <div className="flex justify-center">
                <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "#CFD3EC" }}>
                  {member.issuedDate}
                </span>
              </div>

              <div className="flex justify-center">
                <ActionMenu onRemove={() => removeMember(member.id)} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
