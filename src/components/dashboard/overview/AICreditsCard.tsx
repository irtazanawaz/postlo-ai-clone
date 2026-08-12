import ProgressBar from "@/components/ui/ProgressBar";
import type { CreditItem } from "@/types/overview";

interface Props {
  credits: CreditItem[];
}

export default function AICreditsCard({ credits }: Props) {
  return (
    <div className="relative rounded-xl border border-border p-5 flex flex-col gap-4 overflow-hidden bg-dark3">
      <div className="flex items-center justify-between">
        <p className="font-sans font-semibold text-sm text-off-white">
          AI Credits Usage
        </p>
        <button className="text-xs transition-opacity hover:opacity-80 cursor-pointer text-primary-soft font-sans font-medium">
          Top up →
        </button>
      </div>

      <div className="flex flex-col gap-5">
        {credits.map(
          ({ label, emoji, displayValue, valueColor, used, max, gradient }) => (
            <div key={label}>
              <div className="flex items-center justify-between mb-2.5">
                <span className="flex items-center gap-1.5 text-[13px] text-off-white font-sans font-medium">
                  <span>{emoji}</span>
                  {label}
                </span>
                <span
                  className="text-[13px] font-sans font-medium"
                  style={{ color: valueColor }}
                >
                  {displayValue}
                </span>
              </div>
              <ProgressBar value={used} max={max} gradient={gradient} />
            </div>
          ),
        )}
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl backdrop-blur-[2px] bg-overlay-subtle">
        <span className="text-xl font-sans font-bold text-off-white">
          Coming Soon
        </span>
      </div>
    </div>
  );
}
