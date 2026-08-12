"use client";

import { useEffect, useState } from "react";
import Dialog from "@/components/ui/Dialog";
import CommonInput from "./CommonInput";
import Checkbox from "@/components/ui/Checkbox";
import Loader from "@/components/ui/Loader";
import Select from "@/components/ui/Select";

export const ROLES = ["Admin", "Editor", "Publisher", "Viewer"] as const;
export type MemberRole = (typeof ROLES)[number];

interface AddMemberDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (email: string, role: MemberRole) => void;
  editMember?: { name: string; email: string; role: MemberRole } | null;
  onEdit?: (email: string, role: MemberRole) => void;
}

export default function AddMemberDialog({
  open,
  onClose,
  onAdd,
  editMember,
  onEdit,
}: AddMemberDialogProps) {
  const isEditMode = !!editMember;

  const [email, setEmail] = useState("");
  const [role, setRole] = useState<MemberRole>("Admin");
  const [sendInvite, setSendInvite] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editMember) {
      setEmail(editMember.email);
      setRole(editMember.role);
    } else {
      setEmail("");
      setRole("Admin");
      setSendInvite(true);
    }
  }, [editMember, open]);

  const handleSubmit = async () => {
    if (!email.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // TODO: replace with real API call
    if (isEditMode) {
      onEdit?.(email.trim(), role);
    } else {
      onAdd(email.trim(), role);
    }
    setLoading(false);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={isEditMode ? "Edit Role" : "Add Member"}
      maxWidth={520}
    >
      <div className="flex flex-col gap-5">
        <CommonInput
          label="Email"
          value={email}
          onChange={setEmail}
          placeholder="Enter email"
          type="email"
          disabled={isEditMode}
        />

        <Select
          label="Role"
          value={role}
          onChange={(v) => setRole(v as MemberRole)}
          options={ROLES.map((r) => ({ value: r, label: r }))}
        />

        {!isEditMode && (
          <Checkbox
            checked={sendInvite}
            onChange={setSendInvite}
            label="Send invitation via email?"
          />
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 text-[14px] sm:text-[16px] transition-all hover:opacity-90 mt-1"
          style={{
            fontFamily: "var(--font-sans)",
            padding: "12px 16px",
            background: "var(--color-primary)",
            borderRadius: 6,
            color: "var(--color-on-primary)",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.8 : 1,
          }}
        >
          {loading && <Loader />}
          {loading
            ? isEditMode
              ? "Saving..."
              : "Sending..."
            : isEditMode
              ? "Save Changes"
              : "Send Invitation Link"}
        </button>
      </div>
    </Dialog>
  );
}
