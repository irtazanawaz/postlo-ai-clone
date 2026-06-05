"use client";

import { useState } from "react";
import { Pencil, UserMinus } from "lucide-react";
import Image from "next/image";
import AddMemberDialog, { MemberRole } from "./AddMemberDialog";
import useToggle from "@/lib/hooks/useToggle";
import DropdownMenu from "@/components/ui/DropdownMenu";

type Role = MemberRole;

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

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Jamal Kerrod",
    email: "j.kerrod@mail.com",
    role: "Admin",
    issuedDate: "Apr 15, 2024",
    initials: "JK",
    avatarBg: "#7367F0",
  },
  {
    id: "2",
    name: "Shamus Tuttle",
    email: "s.tuttle@mail.com",
    role: "Editor",
    issuedDate: "Jun 3, 2024",
    initials: "ST",
    avatarBg: "#28C76F",
  },
  {
    id: "3",
    name: "Devonne Wallbridge",
    email: "d.wallbridge@mail.com",
    role: "Publisher",
    issuedDate: "Aug 22, 2024",
    initials: "DW",
    avatarBg: "#FF9F43",
  },
];

const ROLE_STYLES: Record<Role, { color: string; bg: string }> = {
  Admin: { color: "#7367F0", bg: "#7367F029" },
  Editor: { color: "#28C76F", bg: "#28C76F29" },
  Publisher: { color: "#FF9F43", bg: "#FF9F4329" },
  Viewer: { color: "var(--color-muted3)", bg: "rgba(138,136,160,0.16)" },
};

function Avatar({ member }: { member: TeamMember }) {
  const size = 36;
  const ring = 3;
  const initials = (
    member.initials ??
    member.name
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
  ).toUpperCase();

  if (member.avatar) {
    return (
      <div
        className="shrink-0"
        style={{
          width: size + ring * 2,
          height: size + ring * 2,
          borderRadius: 9999,
          padding: ring,
          background: "color-mix(in srgb,var(--color-primary) 55%,transparent)",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
        }}
      >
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
      }}
    >
      {initials}
    </div>
  );
}

export default function TeamsTab() {
  const [members, setMembers] = useState<TeamMember[]>(TEAM_MEMBERS);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const {
    isOpen: dialogOpen,
    open: openDialog,
    close: closeDialog,
  } = useToggle();

  const removeMember = (id: string) =>
    setMembers((prev) => prev.filter((m) => m.id !== id));

  const addMember = (email: string, role: Role) => {
    const initials = email.slice(0, 2).toUpperCase();
    const bgColors = ["#7367F0", "#28C76F", "#FF9F43", "#EA5455", "#00CFE8"];
    const avatarBg = bgColors[members.length % bgColors.length];
    setMembers((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: email,
        email,
        role,
        issuedDate: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        initials,
        avatarBg,
      },
    ]);
  };

  const editMember = (email: string, role: Role) => {
    setMembers((prev) =>
      prev.map((m) => (m.email === email ? { ...m, role } : m)),
    );
  };

  const handleEditRole = (member: TeamMember) => {
    setEditingMember(member);
    openDialog();
  };

  const handleClose = () => {
    setEditingMember(null);
    closeDialog();
  };

  return (
    <>
      <div
        className="overflow-hidden"
        style={{
          background: "var(--color-surface-800)",
        boxShadow: "0px 0px 1.5px rgba(15,20,34,0.4)",
          borderRadius: 6,
        }}
      >
        <div
          className="flex justify-end px-6 py-5"
          style={{ borderBottom: "1px solid var(--color-border2)" }}
        >
          <button
            onClick={() => {
              setEditingMember(null);
              openDialog();
            }}
            className="flex items-center gap-2 text-[13px] font-semibold cursor-pointer transition-all hover:opacity-90"
            style={{
              fontFamily: "var(--font-sans)",
              padding: "8px 16px 7px",
              background:
                "linear-gradient(106.53deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)",
              borderRadius: 9,
              color: "#fff",
            }}
          >
            + Add another member
          </button>
        </div>

        <div
          className="overflow-x-auto"
          style={{ WebkitOverflowScrolling: "touch" } as any}
        >
          <div style={{ minWidth: 560 }}>
            <div
              className="grid items-center px-6 py-3 bg-[var(--color-dark4)]"
              style={{
                gridTemplateColumns: "1fr 120px 140px 72px",
                gap: 16,
                borderBottom: "1px solid var(--color-border2)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 15,
                  fontWeight: 500,
                  color: "var(--color-text-soft)",
                  textTransform: "capitalize",
                  letterSpacing: "0.5px",
                }}
              >
                Team
              </p>
              <p
                className="text-center"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 15,
                  fontWeight: 500,
                  color: "var(--color-muted3)",
                  textTransform: "capitalize",
                  letterSpacing: "0.5px",
                }}
              >
                Role
              </p>
              <p
                className="text-center"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 15,
                  fontWeight: 500,
                  color: "var(--color-muted3)",
                  textTransform: "capitalize",
                  letterSpacing: "0.5px",
                }}
              >
                Issued Date
              </p>
              <p
                className="text-center"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 15,
                  fontWeight: 500,
                  color: "var(--color-muted3)",
                  textTransform: "capitalize",
                  letterSpacing: "0.5px",
                }}
              >
                Actions
              </p>
            </div>

            {members.map((member, i) => (
              <div
                key={member.id}
                className="grid items-center px-6 py-4"
                style={{
                  gridTemplateColumns: "1fr 120px 140px 72px",
                  gap: 16,
                  borderBottom:
                    i < members.length - 1 ? "1px solid var(--color-border2)" : "none",
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar member={member} />
                  <div className="min-w-0">
                    <p
                      className="truncate"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 14,
                        fontWeight: 500,
                        color: "var(--color-text-soft)",
                      }}
                    >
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
                    }}
                  >
                    {member.role}
                  </span>
                </div>

                <div className="flex justify-center">
                  <span
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 13,
                      color: "var(--color-text-soft)",
                    }}
                  >
                    {member.issuedDate}
                  </span>
                </div>

                <div className="flex justify-center">
                  <DropdownMenu
                    items={[
                      {
                        label: "Edit role",
                        icon: <Pencil size={15} style={{ color: "var(--color-muted3)" }} />,
                        onClick: () => handleEditRole(member),
                      },
                      {
                        label: "Remove member",
                        icon: <UserMinus size={15} />,
                        onClick: () => removeMember(member.id),
                        variant: "danger",
                        dividerAbove: true,
                      },
                    ]}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <AddMemberDialog
        open={dialogOpen}
        onClose={handleClose}
        onAdd={addMember}
        editMember={editingMember}
        onEdit={editMember}
      />
    </>
  );
}
