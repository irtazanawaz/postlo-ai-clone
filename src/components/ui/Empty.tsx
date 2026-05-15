import type { ElementType } from "react";
import { Inbox } from "lucide-react";

interface EmptyProps {
  title?: string;
  description?: string;
  icon?: ElementType;
  action?: React.ReactNode;
  py?: string;
}

export default function Empty({
  title = "No results found",
  description,
  icon: Icon = Inbox,
  action,
  py = "py-16",
}: EmptyProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2.5 ${py} px-4 text-center`}
    >
      <div
        className="flex items-center justify-center rounded-2xl"
        style={{
          width: 56,
          height: 56,
          background: "var(--color-dark3)",
          border: "1px solid var(--color-border)",
        }}
      >
        <Icon size={24} color="var(--color-muted3)" />
      </div>
      <div className="flex flex-col gap-1">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 15,
            fontWeight: 600,
            color: "var(--color-off-white)",
          }}
        >
          {title}
        </p>
        {description && (
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 13,
              color: "var(--color-muted3)",
            }}
          >
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
