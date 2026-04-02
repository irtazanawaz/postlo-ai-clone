import type { ElementType } from "react";
import { FaInstagram, FaTiktok, FaLinkedin, FaYoutube, FaPinterest, FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export type AccountStatus = "connected" | "reconnect" | "disconnected";

export interface AccountStat {
  value: number | null;
  label: string;
}

export interface SubAccount {
  id: string;
  handle: string;
  name: string;
  avatarBg: string;
  avatarUrl?: string;
  status: AccountStatus;
  stats: AccountStat[];
}

export interface Account {
  id: string;
  platform: string;
 Icon: ElementType;
  accentColor: string;
  subAccounts: SubAccount[];
}

export type StatusConfig = {
  label: string;
  bg: string;
  color: string;
  border: string;
};

export const STATUS_CFG: Record<AccountStatus, StatusConfig> = {
  connected:    { label: "● Connected",   bg: "#22D46B1F", color: "#22D46B", border: "#22D46B33"  },
  reconnect:    { label: "⚠ Reconnect",   bg: "#F5C5421A", color: "#F5C542", border: "#F5C54233" },
  disconnected: { label: "Not Connected", bg: "#252538",   color: "#8A88A0", border: "#FFFFFF0F"  },
};

export function deriveCardStatus(subAccounts: SubAccount[]): AccountStatus {
  if (subAccounts.some(s => s.status === "connected"))    return "connected";
  if (subAccounts.some(s => s.status === "reconnect"))    return "reconnect";
  return "disconnected";
}


export const MOCK_ACCOUNTS: Account[] = [
  {
    id: "instagram", platform: "Instagram", Icon: FaInstagram, accentColor: "#FF6B4A",
    subAccounts: [
      { id: "ig-1", name: "Sara Mitchell", handle: "@saramitchell", avatarBg: "#7B2FFF", status: "connected",
        stats: [{ value: 180000, label: "Followers" }, { value: null, label: "Engage" }, { value: 48, label: "Posts/mo" }] },
      { id: "ig-2", name: "Sara Business", handle: "@sara.business", avatarBg: "#FF6B4A", status: "connected",
        stats: [{ value: 22000, label: "Followers" }, { value: null, label: "Engage" }, { value: 12, label: "Posts/mo" }] },
      { id: "ig-3", name: "Sara Travel", handle: "@sara.travel", avatarBg: "#00D4C8", status: "reconnect",
        stats: [{ value: 9000, label: "Followers" }, { value: null, label: "Engage" }, { value: 6, label: "Posts/mo" }] },
      { id: "ig-4", name: "Sara Fitness", handle: "@sara.fitness", avatarBg: "#FF4DAF", status: "connected",
        stats: [{ value: 5000, label: "Followers" }, { value: null, label: "Engage" }, { value: 3, label: "Posts/mo" }] },
    ],
  },
  {
    id: "tiktok", platform: "TikTok", Icon: FaTiktok, accentColor: "#FF4DAF",
    subAccounts: [
      { id: "tt-1", name: "Sara Mitchell", handle: "@saramitchell", avatarBg: "#FF4DAF", status: "connected",
        stats: [{ value: 95000, label: "Followers" }, { value: null, label: "Engage" }, { value: 24, label: "Posts/mo" }] },
    ],
  },
  {
    id: "twitter", platform: "Twitter / X", Icon: FaXTwitter, accentColor: "#F0EEF8",
    subAccounts: [
      { id: "tw-1", name: "Sara Mitchell", handle: "@saramitchell_", avatarBg: "#3B8BFF", status: "reconnect",
        stats: [{ value: 44000, label: "Followers" }, { value: null, label: "Engage" }, { value: null, label: "Posts/mo" }] },
    ],
  },
  {
    id: "linkedin", platform: "LinkedIn", Icon: FaLinkedin, accentColor: "#3B8BFF",
    subAccounts: [
      { id: "li-1", name: "Sara Mitchell", handle: "Sara Mitchell", avatarBg: "#0A66C2", status: "connected",
        stats: [{ value: 12000, label: "Followers" }, { value: null, label: "Engage" }, { value: 13, label: "Posts/mo" }] },
    ],
  },
  {
    id: "youtube", platform: "YouTube", Icon: FaYoutube, accentColor: "#FF0000",
    subAccounts: [
      { id: "yt-1", name: "Sara Mitchell", handle: "Sara Mitchell", avatarBg: "#FF0000", status: "connected",
        stats: [{ value: 38000, label: "Subs" }, { value: null, label: "Engage" }, { value: 8, label: "Videos/mo" }] },
    ],
  },
  {
    id: "facebook", platform: "Facebook", Icon: FaFacebook, accentColor: "#60A5FA",
    subAccounts: [
      { id: "fb-1", name: "Sara Mitchell Page", handle: "Sara Mitchell Page", avatarBg: "#1877F2", status: "disconnected",
        stats: [{ value: null, label: "Followers" }, { value: null, label: "Engage" }, { value: null, label: "Posts/mo" }] },
    ],
  },
  {
    id: "pinterest", platform: "Pinterest", Icon: FaPinterest, accentColor: "#E60023",
    subAccounts: [
      { id: "pi-1", name: "Sara Mitchell", handle: "@saramitchell", avatarBg: "#E60023", status: "connected",
        stats: [{ value: 8000, label: "Followers" }, { value: null, label: "Engage" }, { value: 16, label: "Pins/mo" }] },
    ],
  },
];
