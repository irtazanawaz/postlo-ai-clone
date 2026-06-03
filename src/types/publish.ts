export type ScheduleMode = "now" | "schedule" | "draft";

export type TikTokPrivacyLevel = "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY";

export interface TikTokSettings {
  privacyLevel: TikTokPrivacyLevel | "";
  allowComment: boolean;
  allowDuet: boolean;
  allowStitch: boolean;
  commercialDisclosure: boolean;
  yourBrand: boolean;
  brandedContent: boolean;
}

export const DEFAULT_TIKTOK_SETTINGS: TikTokSettings = {
  privacyLevel: "",
  allowComment: false,
  allowDuet: false,
  allowStitch: false,
  commercialDisclosure: false,
  yourBrand: false,
  brandedContent: false,
};

export interface AccountScheduleSetting {
  mode: ScheduleMode;
  scheduledAt: string;
}

export type AccountScheduleSettings = Record<string, AccountScheduleSetting>;

export interface AccountScheduleDraft {
  mode: ScheduleMode;
  date: string;
  time: string;
}

export const EMPTY_ACCOUNT_SCHEDULE: AccountScheduleSetting = {
  mode: "now",
  scheduledAt: "",
};

export const DEFAULT_SCHEDULE_TIME = "12:00";

export function getDefaultScheduledAt() {
  const date = new Date();
  date.setMinutes(date.getMinutes() + 60, 0, 0);
  return date.toISOString();
}

export function toScheduledDateValue(iso: string) {
  if (!iso) return "";

  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function toScheduledTimeValue(iso: string) {
  if (!iso) return "";

  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function toScheduledAtIso(dateValue: string, timeValue: string) {
  if (!dateValue || !timeValue) return "";

  const [year, month, day] = dateValue.split("-").map(Number);
  const [hours, minutes] = timeValue.split(":").map(Number);

  return new Date(year, month - 1, day, hours, minutes, 0, 0).toISOString();
}

export function toAccountScheduleDraft(
  setting?: AccountScheduleSetting,
  fallbackDate = toScheduledDateValue(getDefaultScheduledAt()),
): AccountScheduleDraft {
  return {
    mode: setting?.mode ?? "now",
    date: setting?.scheduledAt
      ? toScheduledDateValue(setting.scheduledAt)
      : fallbackDate,
    time: setting?.scheduledAt
      ? toScheduledTimeValue(setting.scheduledAt)
      : DEFAULT_SCHEDULE_TIME,
  };
}
