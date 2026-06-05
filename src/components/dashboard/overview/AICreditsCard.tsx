import ProgressBar from "@/components/ui/ProgressBar";
import type { CreditItem } from "@/types/overview";

interface Props {
  credits: CreditItem[];
}

export default function AICreditsCard({ credits }: Props) {
  return (
    <div
      className="relative rounded-xl border border-border p-5 flex flex-col gap-4 overflow-hidden"
      style={{ background: "var(--color-dark3)" }}
    >
      <div className="flex items-center justify-between">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: 14,
            color: "var(--color-off-white)",
          }}
        >
          AI Credits Usage
        </p>
        <button
          className="text-xs transition-opacity hover:opacity-80 cursor-pointer"
          style={{
            color: "var(--color-primary)",
            fontFamily: "var(--font-sans)",
            fontWeight: 500,
          }}
        >
          Top up →
        </button>
      </div>

      <div className="flex flex-col gap-5">
        {credits.map(
          ({ label, emoji, displayValue, valueColor, used, max, gradient }) => (
            <div key={label}>
              <div className="flex items-center justify-between mb-2.5">
                <span
                  className="flex items-center gap-1.5 text-[13px]"
                  style={{
                    color: "var(--color-off-white)",
                    fontFamily: "var(--font-sans)",
                    fontWeight: 500,
                  }}
                >
                  <span>{emoji}</span>
                  {label}
                </span>
                <span
                  className="text-[13px]"
                  style={{
                    color: valueColor,
                    fontFamily: "var(--font-sans)",
                    fontWeight: 500,
                  }}
                >
                  {displayValue}
                </span>
              </div>
              <ProgressBar value={used} max={max} gradient={gradient} />
            </div>
          ),
        )}
      </div>

      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl"
        style={{
          backdropFilter: "blur(2px)",
          background: "var(--color-overlay-subtle)",
        }}
      >
        <span
          className="text-xl"
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 700,
            color: "var(--color-off-white)",
          }}
        >
          Coming Soon
        </span>
      </div>
    </div>
  );
}
