import { cn } from "@/lib/utils";

type SpinnerSize = "sm" | "md" | "lg";

const SIZE: Record<SpinnerSize, string> = {
  sm: "size-4 border-2",
  md: "size-6 border-2",
  lg: "size-9 border-[3px]",
};

interface SpinnerProps {
  size?: SpinnerSize;
  className?: string;
}

export default function Spinner({ size = "md", className }: SpinnerProps) {
  return (
    <div
      className={cn(
        "rounded-full border-white/15 border-t-(--color-primary) animate-spin",
        SIZE[size],
        className,
      )}
    />
  );
}

interface SpinnerOverlayProps {
  label?: string;
}

export function SpinnerOverlay({ label }: SpinnerOverlayProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 w-full h-full min-h-50">
      <Spinner size="lg" />
      {label && <p className="text-[13px] text-[var(--color-muted3)]">{label}</p>}
    </div>
  );
}
