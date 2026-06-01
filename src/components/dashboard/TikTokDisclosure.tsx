"use client";

import { FaTiktok } from "react-icons/fa";
import type { TikTokSettings, TikTokPrivacyLevel } from "@/types/publish";

const PRIVACY_OPTIONS: { value: TikTokPrivacyLevel; label: string }[] = [
  { value: "PUBLIC_TO_EVERYONE", label: "Everyone" },
  { value: "MUTUAL_FOLLOW_FRIENDS", label: "Friends" },
  { value: "SELF_ONLY", label: "Only me" },
];

interface ToggleProps {
  checked: boolean;
  onChange: (v: boolean) => void;
}

function Toggle({ checked, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative shrink-0 rounded-full transition-colors duration-200"
      style={{
        width: 34,
        height: 20,
        background: checked ? "#EE1D52" : "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <span
        className="absolute top-0.5 rounded-full bg-white transition-transform duration-200"
        style={{
          width: 16,
          height: 16,
          left: 1,
          transform: checked ? "translateX(14px)" : "translateX(0px)",
        }}
      />
    </button>
  );
}

interface CheckboxProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  disabled?: boolean;
}

function Checkbox({ checked, onChange, label, disabled }: CheckboxProps) {
  return (
    <label
      className="flex items-center gap-2 cursor-pointer select-none"
      style={{
        opacity: disabled ? 0.4 : 1,
        pointerEvents: disabled ? "none" : "auto",
      }}
    >
      <div
        onClick={() => !disabled && onChange(!checked)}
        className="flex items-center justify-center rounded shrink-0 transition-colors"
        style={{
          width: 16,
          height: 16,
          background: checked ? "#EE1D52" : "transparent",
          border: checked
            ? "1.5px solid #EE1D52"
            : "1.5px solid rgba(255,255,255,0.25)",
        }}
      >
        {checked && (
          <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
            <path
              d="M1 3.5L3.5 6L8 1"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 12,
          color: "var(--color-muted2)",
        }}
      >
        {label}
      </span>
    </label>
  );
}

export interface TikTokDisclosureProps {
  settings: TikTokSettings;
  onChange: (settings: TikTokSettings) => void;
}

export default function TikTokDisclosure({
  settings,
  onChange,
}: TikTokDisclosureProps) {
  const update = (patch: Partial<TikTokSettings>) =>
    onChange({ ...settings, ...patch });

  const isOnlyMe = settings.privacyLevel === "SELF_ONLY";

  const showBrandedContentError =
    settings.commercialDisclosure &&
    !settings.yourBrand &&
    !settings.brandedContent;

  const consentHasBrandedContent =
    settings.commercialDisclosure && settings.brandedContent;

  return (
    <div
      className="rounded-xl flex flex-col gap-4 p-4"
      style={{
        background: "var(--color-dark4)",
        border: "1px solid rgba(238,29,82,0.2)",
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="flex items-center justify-center rounded-md shrink-0"
          style={{
            width: 26,
            height: 26,
            background: "rgba(238,29,82,0.12)",
            border: "1px solid rgba(238,29,82,0.25)",
          }}
        >
          <FaTiktok size={13} style={{ color: "#EE1D52" }} />
        </div>
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 12,
            fontWeight: 600,
            color: "var(--color-off-white)",
          }}
        >
          TikTok Settings
        </span>
        <span
          className="ml-auto px-1.5 py-0.5 rounded text-[10px] font-medium"
          style={{
            background: "rgba(238,29,82,0.1)",
            color: "#EE1D52",
            border: "1px solid rgba(238,29,82,0.2)",
          }}
        >
          Required
        </span>
      </div>

      {/* Privacy */}
      <div className="flex flex-col gap-1.5">
        <label
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            fontWeight: 600,
            color: "var(--color-muted)",
            letterSpacing: "0.8px",
            textTransform: "uppercase",
          }}
        >
          Who can view
        </label>
        <select
          value={settings.privacyLevel}
          onChange={(e) =>
            update({ privacyLevel: e.target.value as TikTokPrivacyLevel | "" })
          }
          className="w-full rounded-lg px-3 outline-none appearance-none cursor-pointer"
          style={{
            height: 36,
            background: "var(--color-dark2)",
            border:
              settings.privacyLevel === ""
                ? "1px solid rgba(238,29,82,0.5)"
                : "1px solid var(--color-border)",
            fontFamily: "var(--font-sans)",
            fontSize: 12,
            color:
              settings.privacyLevel === ""
                ? "var(--color-placeholder)"
                : "var(--color-off-white)",
          }}
        >
          <option value="" disabled>
            Select audience…
          </option>
          {PRIVACY_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {settings.privacyLevel === "" && (
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 10.5,
              color: "#EE1D52",
            }}
          >
            Privacy is required to publish to TikTok
          </p>
        )}
      </div>

      {/* Interaction settings */}
      <div className="flex flex-col gap-2">
        <label
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 11,
            fontWeight: 600,
            color: "var(--color-muted)",
            letterSpacing: "0.8px",
            textTransform: "uppercase",
          }}
        >
          Allow
        </label>
        <div className="flex items-center gap-5">
          <Checkbox
            checked={settings.allowComment}
            onChange={(v) => update({ allowComment: v })}
            label="Comment"
          />
          <Checkbox
            checked={settings.allowDuet}
            onChange={(v) => update({ allowDuet: v })}
            label="Duet"
            disabled={isOnlyMe}
          />
          <Checkbox
            checked={settings.allowStitch}
            onChange={(v) => update({ allowStitch: v })}
            label="Stitch"
            disabled={isOnlyMe}
          />
        </div>
      </div>

      {/* Commercial content disclosure */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 12,
                fontWeight: 600,
                color: "var(--color-off-white)",
              }}
            >
              Disclose video content
            </span>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 10.5,
                color: "var(--color-muted3)",
                lineHeight: 1.4,
              }}
            >
              Turn on to disclose that this video promotes goods or services
            </span>
          </div>
          <Toggle
            checked={settings.commercialDisclosure}
            onChange={(v) =>
              update({
                commercialDisclosure: v,
                yourBrand: false,
                brandedContent: false,
              })
            }
          />
        </div>

        {settings.commercialDisclosure && (
          <div
            className="flex flex-col gap-2 rounded-lg p-3"
            style={{
              background: "rgba(238,29,82,0.06)",
              border: "1px solid rgba(238,29,82,0.15)",
            }}
          >
            <Checkbox
              checked={settings.yourBrand}
              onChange={(v) => update({ yourBrand: v })}
              label="Your brand — labels your post as 'Promotional content'"
            />
            <Checkbox
              checked={settings.brandedContent}
              onChange={(v) => update({ brandedContent: v })}
              label="Branded content — labels your post as 'Paid partnership'"
            />
            {showBrandedContentError && (
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 10.5,
                  color: "#EE1D52",
                }}
              >
                Select at least one option to publish
              </p>
            )}
          </div>
        )}
      </div>

      {/* Consent declaration */}
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 10.5,
          color: "var(--color-muted3)",
          lineHeight: 1.5,
        }}
      >
        By posting, you agree to TikTok&apos;s{" "}
        {consentHasBrandedContent && (
          <>
            <a
              href="https://www.tiktok.com/legal/page/global/bc-policy/en"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#EE1D52", textDecoration: "underline" }}
            >
              Branded Content Policy
            </a>{" "}
            and{" "}
          </>
        )}
        <a
          href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#EE1D52", textDecoration: "underline" }}
        >
          Music Usage Confirmation
        </a>
      </p>
    </div>
  );
}
