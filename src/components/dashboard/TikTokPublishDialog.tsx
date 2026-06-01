"use client";

import { useState, useEffect, useCallback } from "react";
import { FaTiktok } from "react-icons/fa";
import { X, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import toast from "react-hot-toast";
import {
  getTikTokCreatorInfo,
  type TikTokCreatorInfo,
} from "@/services/tiktok";
import type { TikTokSettings, TikTokPrivacyLevel } from "@/types/publish";
import type { MediaItem } from "@/types/media";

const VIDEO_RE = /\.(mp4|mov|webm|mkv|avi)(\?|$)/i;
function isVideoMedia(item: MediaItem) {
  return item.type === "video" || VIDEO_RE.test(item.path);
}

const DEFAULT_SETTINGS: TikTokSettings = {
  privacyLevel: "",
  allowComment: false,
  allowDuet: false,
  allowStitch: false,
  commercialDisclosure: false,
  yourBrand: false,
  brandedContent: false,
};

const PRIVACY_LABELS: Record<string, string> = {
  PUBLIC_TO_EVERYONE: "Everyone",
  MUTUAL_FOLLOW_FRIENDS: "Friends",
  FOLLOWER_OF_CREATOR: "Followers",
  SELF_ONLY: "Only me",
};

interface ToggleProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}

function Toggle({ checked, onChange, disabled }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="relative shrink-0 rounded-full transition-colors duration-200"
      style={{
        width: 34,
        height: 20,
        background: checked ? "#EE1D52" : "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.1)",
        opacity: disabled ? 0.4 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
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
  tooltip?: string;
}

function Checkbox({ checked, onChange, label, disabled, tooltip }: CheckboxProps) {
  return (
    <label
      className="flex items-center gap-2 select-none"
      title={tooltip}
      style={{
        opacity: disabled ? 0.4 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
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

export interface TikTokPublishDialogProps {
  open: boolean;
  onClose: () => void;
  integrationId: string;
  uploadedMedia: MediaItem[];
  onPublish: (settings: TikTokSettings) => Promise<void>;
}

export default function TikTokPublishDialog({
  open,
  onClose,
  integrationId,
  uploadedMedia,
  onPublish,
}: TikTokPublishDialogProps) {
  const [creatorInfo, setCreatorInfo] = useState<TikTokCreatorInfo | null>(null);
  const [isLoadingInfo, setIsLoadingInfo] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [settings, setSettings] = useState<TikTokSettings>(DEFAULT_SETTINGS);
  const [isPublishing, setIsPublishing] = useState(false);
  const [published, setPublished] = useState(false);
  const [videoDurationSec, setVideoDurationSec] = useState<number | null>(null);

  const isPhotoPost = uploadedMedia.length > 0 && !uploadedMedia.some(isVideoMedia);

  useEffect(() => {
    if (!open) return;
    setSettings(DEFAULT_SETTINGS);
    setCreatorInfo(null);
    setFetchError(null);
    setIsLoadingInfo(true);
    setPublished(false);
    setVideoDurationSec(null);

    getTikTokCreatorInfo(integrationId)
      .then(setCreatorInfo)
      .catch(() => setFetchError("Failed to load TikTok account info."))
      .finally(() => setIsLoadingInfo(false));
  }, [open, integrationId]);

  useEffect(() => {
    if (!open) return;
    const videoMedia = uploadedMedia.find(isVideoMedia);
    if (!videoMedia) return;
    const v = document.createElement("video");
    v.preload = "metadata";
    v.onloadedmetadata = () => {
      setVideoDurationSec(v.duration);
      v.src = "";
    };
    v.src = videoMedia.path;
    return () => { v.src = ""; };
  }, [open, uploadedMedia]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); },
    [onClose],
  );

  useEffect(() => {
    if (!open) return;
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, handleKeyDown]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  const update = (patch: Partial<TikTokSettings>) =>
    setSettings((prev) => ({ ...prev, ...patch }));

  const showBrandedContentError =
    settings.commercialDisclosure && !settings.yourBrand && !settings.brandedContent;

  const videoDurationError =
    videoDurationSec !== null &&
    creatorInfo?.maxVideoDurationSec != null &&
    videoDurationSec > creatorInfo.maxVideoDurationSec;

  const canPublish =
    !!settings.privacyLevel &&
    !showBrandedContentError &&
    !isLoadingInfo &&
    !fetchError &&
    !creatorInfo?.videoCreationCapReached &&
    !videoDurationError;

  const handlePublish = async () => {
    if (!canPublish) return;
    setIsPublishing(true);
    try {
      await onPublish(settings);
      setPublished(true);
      toast.success("Your content has been submitted. It may take a few minutes to appear on your TikTok profile");
      setTimeout(onClose, 2800);
    } finally {
      setIsPublishing(false);
    }
  };

  const disclosureLabel =
    settings.commercialDisclosure && (settings.yourBrand || settings.brandedContent)
      ? settings.brandedContent
        ? "Your photo/video will be labeled as 'Paid partnership'"
        : "Your photo/video will be labeled as 'Promotional content'"
      : null;

  const Backdrop = (
    <div
      className="fixed inset-0"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    />
  );

  if (published) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {Backdrop}
        <div className="flex min-h-full items-center justify-center p-4">
          <div
            className="relative w-full flex flex-col items-center gap-4 text-center"
            style={{
              maxWidth: 480,
              background: "var(--color-dark3)",
              borderRadius: 14,
              padding: "36px 22px",
              boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
            }}
          >
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: 52,
                height: 52,
                background: "rgba(34,212,107,0.12)",
                border: "1px solid rgba(34,212,107,0.3)",
              }}
            >
              <CheckCircle2 size={26} color="#22D46B" />
            </div>
            <div className="flex flex-col gap-1.5">
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 15, fontWeight: 700, color: "var(--color-off-white)" }}>
                Post Submitted!
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--color-muted3)", lineHeight: 1.6, maxWidth: 340 }}>
                Your content has been submitted. It may take a few minutes to appear on your TikTok profile.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {Backdrop}

      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="relative w-full flex flex-col gap-4"
          style={{
            maxWidth: 480,
            background: "var(--color-dark3)",
            borderRadius: 14,
            padding: "20px 22px 22px",
            boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
          }}
        >
          {/* Header */}
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center rounded-lg shrink-0"
              style={{ width: 30, height: 30, background: "rgba(238,29,82,0.12)", border: "1px solid rgba(238,29,82,0.25)" }}
            >
              <FaTiktok size={13} style={{ color: "#EE1D52" }} />
            </div>
            <div className="flex-1 min-w-0">
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 700, color: "var(--color-off-white)" }}>
                TikTok Settings
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "var(--color-muted3)" }}>
                Configure before publishing to TikTok
              </p>
            </div>
            <span
              className="px-2 py-0.5 rounded text-[10px] font-semibold shrink-0"
              style={{ background: "rgba(238,29,82,0.1)", color: "#EE1D52", border: "1px solid rgba(238,29,82,0.2)" }}
            >
              Required
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex items-center justify-center size-7 rounded-lg cursor-pointer transition-opacity hover:opacity-70 shrink-0"
              style={{ color: "var(--color-muted2)" }}
            >
              <X size={16} />
            </button>
          </div>

          <div style={{ height: 1, background: "var(--color-border)" }} />

          {isLoadingInfo && (
            <div className="flex items-center justify-center py-6">
              <div className="size-6 border-2 border-[#EE1D52] border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {fetchError && !isLoadingInfo && (
            <div
              className="flex items-center gap-2 rounded-lg px-4 py-3"
              style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)" }}
            >
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#F87171" }}>
                {fetchError}
              </p>
            </div>
          )}

          {!isLoadingInfo && !fetchError && creatorInfo && (
            <>
              {/* Creator badge */}
              <div
                className="flex items-center gap-3 rounded-xl px-3 py-2.5"
                style={{ background: "rgba(238,29,82,0.06)", border: "1px solid rgba(238,29,82,0.15)" }}
              >
                {creatorInfo.creatorAvatarUrl ? (
                  <Image
                    src={creatorInfo.creatorAvatarUrl}
                    alt={creatorInfo.creatorNickname}
                    width={36}
                    height={36}
                    className="rounded-full shrink-0 object-cover"
                    style={{ width: 36, height: 36 }}
                  />
                ) : (
                  <div
                    className="rounded-full shrink-0 flex items-center justify-center"
                    style={{ width: 36, height: 36, background: "rgba(238,29,82,0.2)" }}
                  >
                    <FaTiktok size={14} style={{ color: "#EE1D52" }} />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "var(--color-off-white)" }}>
                    {creatorInfo.creatorNickname}
                  </p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "var(--color-muted3)" }}>
                    @{creatorInfo.creatorUsername}
                  </p>
                </div>
              </div>

              {/* Daily cap warning */}
              {creatorInfo.videoCreationCapReached && (
                <div
                  className="rounded-lg px-3 py-2.5"
                  style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.25)" }}
                >
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#F59E0B" }}>
                    Daily posting limit reached. You cannot publish more TikTok videos today.
                  </p>
                </div>
              )}

              {/* Video duration warning */}
              {videoDurationError && creatorInfo.maxVideoDurationSec && (
                <div
                  className="rounded-lg px-3 py-2.5"
                  style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)" }}
                >
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "#F87171" }}>
                    Video exceeds the maximum allowed duration of {creatorInfo.maxVideoDurationSec}s for this account.
                  </p>
                </div>
              )}

              {/* Privacy */}
              <div className="flex flex-col gap-1.5">
                <label
                  style={{
                    fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600,
                    color: "var(--color-muted)", letterSpacing: "0.8px", textTransform: "uppercase",
                  }}
                >
                  Who can view
                </label>
                <select
                  value={settings.privacyLevel}
                  onChange={(e) => {
                    const val = e.target.value as TikTokPrivacyLevel | "";
                    const patch: Partial<TikTokSettings> = { privacyLevel: val };
                    if (val === "SELF_ONLY") {
                      patch.allowDuet = false;
                      patch.allowStitch = false;
                    }
                    update(patch);
                  }}
                  className="w-full rounded-lg px-3 outline-none appearance-none cursor-pointer"
                  style={{
                    height: 36,
                    background: "var(--color-dark2)",
                    border: settings.privacyLevel === "" ? "1px solid rgba(238,29,82,0.5)" : "1px solid var(--color-border)",
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    color: settings.privacyLevel === "" ? "var(--color-placeholder)" : "var(--color-off-white)",
                  }}
                >
                  <option value="" disabled>Select audience…</option>
                  {creatorInfo.privacyLevelOptions.map((value) => (
                    <option
                      key={value}
                      value={value}
                      disabled={value === "SELF_ONLY" && settings.brandedContent}
                    >
                      {PRIVACY_LABELS[value] ?? value}
                      {value === "SELF_ONLY" && settings.brandedContent ? " (unavailable for branded content)" : ""}
                    </option>
                  ))}
                </select>
                {settings.privacyLevel === "" && (
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 10.5, color: "#EE1D52" }}>
                    Privacy is required to publish to TikTok
                  </p>
                )}
              </div>

              {/* Interactions */}
              <div className="flex flex-col gap-2">
                <label
                  style={{
                    fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600,
                    color: "var(--color-muted)", letterSpacing: "0.8px", textTransform: "uppercase",
                  }}
                >
                  Allow
                </label>
                <div className="flex items-center gap-5">
                  <Checkbox
                    checked={settings.allowComment}
                    onChange={(v) => update({ allowComment: v })}
                    label="Comment"
                    disabled={creatorInfo.commentDisabled}
                  />
                  {!isPhotoPost && (
                    <>
                      <Checkbox
                        checked={settings.allowDuet}
                        onChange={(v) => update({ allowDuet: v })}
                        label="Duet"
                        disabled={creatorInfo.duetDisabled || settings.privacyLevel === "SELF_ONLY"}
                        tooltip={settings.privacyLevel === "SELF_ONLY" ? "Duet is not available for 'Only me' posts" : undefined}
                      />
                      <Checkbox
                        checked={settings.allowStitch}
                        onChange={(v) => update({ allowStitch: v })}
                        label="Stitch"
                        disabled={creatorInfo.stitchDisabled || settings.privacyLevel === "SELF_ONLY"}
                        tooltip={settings.privacyLevel === "SELF_ONLY" ? "Stitch is not available for 'Only me' posts" : undefined}
                      />
                    </>
                  )}
                </div>
              </div>

              {/* Commercial disclosure */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600, color: "var(--color-off-white)" }}>
                      Disclose video content
                    </span>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "var(--color-muted3)", lineHeight: 1.4 }}>
                      Turn on to disclose that this video promotes goods or services
                    </span>
                  </div>
                  <Toggle
                    checked={settings.commercialDisclosure}
                    onChange={(v) => update({ commercialDisclosure: v, yourBrand: false, brandedContent: false })}
                  />
                </div>

                {settings.commercialDisclosure && (
                  <div
                    className="flex flex-col gap-2.5 rounded-lg p-3"
                    style={{ background: "rgba(238,29,82,0.06)", border: "1px solid rgba(238,29,82,0.15)" }}
                  >
                    <Checkbox
                      checked={settings.yourBrand}
                      onChange={(v) => update({ yourBrand: v })}
                      label="Your brand — labels your post as 'Promotional content'"
                    />
                    <Checkbox
                      checked={settings.brandedContent}
                      onChange={(v) => {
                        const newPrivacy =
                          v && settings.privacyLevel === "SELF_ONLY" ? "" : settings.privacyLevel;
                        update({ brandedContent: v, privacyLevel: newPrivacy });
                      }}
                      label="Branded content — labels your post as 'Paid partnership'"
                    />
                    {disclosureLabel && (
                      <p style={{ fontFamily: "var(--font-sans)", fontSize: 10.5, color: "rgba(238,29,82,0.8)", lineHeight: 1.4 }}>
                        {disclosureLabel}
                      </p>
                    )}
                    {showBrandedContentError && (
                      <p style={{ fontFamily: "var(--font-sans)", fontSize: 10.5, color: "#EE1D52" }}>
                        You need to indicate if your content promotes yourself, a third party, or both
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Consent */}
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 10.5, color: "var(--color-muted3)", lineHeight: 1.5 }}>
                By posting, you agree to TikTok&apos;s{" "}
                {settings.commercialDisclosure && settings.brandedContent && (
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

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isPublishing}
                  className="flex-1 py-2.5 rounded-[10px] text-[13px] font-semibold cursor-pointer transition-opacity hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: "var(--font-sans)", color: "var(--color-muted2)", background: "var(--color-dark4)", border: "1px solid var(--color-border)" }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handlePublish}
                  disabled={!canPublish || isPublishing}
                  className="flex-1 py-2.5 rounded-[10px] text-[13px] font-semibold cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{ fontFamily: "var(--font-sans)", background: "linear-gradient(135deg,#EE1D52,#c0152e)", color: "#fff" }}
                >
                  {isPublishing ? (
                    <>
                      <span className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
                      Publishing…
                    </>
                  ) : (
                    "Publish to TikTok"
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
