"use client";

import Image from "next/image";

interface PaymentCardProps {
  brand: "mastercard" | "visa";
  name: string;
  last4: string;
  expiry: string;
  primary?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function PaymentCard({
  brand,
  name,
  last4,
  expiry,
  primary,
  onEdit,
  onDelete,
}: PaymentCardProps) {
  return (
    <div
      className="rounded-lg px-4 py-3 flex flex-col gap-2"
      style={{ background: "var(--color-dark3)" }}
    >
      <div className="flex items-center justify-between">
        <div
          className="flex items-center justify-center"
          style={{ width: 38, height: 24 }}
        >
          {brand === "mastercard" ? (
            <Image
              src="/images/mastercard.png"
              alt="Mastercard"
              width={38}
              height={24}
              className="object-contain"
            />
          ) : (
            <Image
              src="/images/visa.png"
              alt="Visa"
              width={38}
              height={24}
              className="object-contain"
            />
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onEdit}
            className="px-3 py-1.5 rounded text-[12px] font-semibold cursor-pointer transition-all hover:opacity-80"
            style={{
              background: "#7367F029",
              color: "#7367F0",
              fontFamily: "var(--font-sans)",
            }}
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="px-3 py-1.5 rounded text-[12px] font-semibold cursor-pointer transition-all hover:opacity-80"
            style={{
              background: "rgba(168,170,174,0.16)",
              color: "var(--color-muted3)",
              fontFamily: "var(--font-sans)",
            }}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13,
            fontWeight: 500,
            color: "var(--color-off-white)",
          }}
        >
          {name}
        </p>
        {primary && (
          <span
            className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
            style={{ background: "#7367F029", color: "#7367F0" }}
          >
            Primary
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 12,
            color: "var(--color-muted3)",
          }}
        >
          •••• •••• •••• {last4}
        </p>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 12,
            color: "var(--color-muted3)",
          }}
        >
          Card expires at {expiry}
        </p>
      </div>
    </div>
  );
}
