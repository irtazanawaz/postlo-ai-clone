import type { ElementType } from "react";
import {
  FaInstagram, FaTiktok, FaLinkedin, FaYoutube, FaPinterest,
  FaFacebook, FaReddit, FaGoogle, FaDribbble, FaDiscord,
  FaSlack, FaTelegram, FaVk, FaMedium, FaWordpress,
} from "react-icons/fa";
import { FaXTwitter, FaThreads, FaBluesky } from "react-icons/fa6";
import { SiMastodon, SiLemmy, SiHashnode, SiDevdotto, SiFarcaster } from "react-icons/si";


export type AccountStatus = "connected" | "reconnect" | "disconnected";

export interface AccountStat {
  value: number | null;
  label: string;
}

export interface SubAccount {
  id: string;
  identifier: string;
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
  connected:    { label: "● Connected",   bg: "#22D46B1F", color: "#22D46B", border: "#22D46B33" },
  reconnect:    { label: "⚠ Reconnect",   bg: "#F5C5421A", color: "#F5C542", border: "#F5C54233" },
  disconnected: { label: "Not Connected", bg: "#252538",   color: "#8A88A0", border: "#FFFFFF0F" },
};

export function deriveCardStatus(subAccounts: SubAccount[]): AccountStatus {
  if (subAccounts.some(s => s.status === "connected")) return "connected";
  if (subAccounts.some(s => s.status === "reconnect")) return "reconnect";
  return "disconnected";
}


export type PlatformMeta = { Icon: ElementType; color: string; label: string };

export const PLATFORM_META: Record<string, PlatformMeta> = {
  x:                      { Icon: FaXTwitter,  color: "#000000", label: "X / Twitter"      },
  linkedin:               { Icon: FaLinkedin,  color: "#0A66C2", label: "LinkedIn"          },
  "linkedin-page":        { Icon: FaLinkedin,  color: "#0A66C2", label: "LinkedIn Page"     },
  reddit:                 { Icon: FaReddit,    color: "#FF4500", label: "Reddit"            },
  instagram:              { Icon: FaInstagram, color: "#E4405F", label: "Instagram"         },
  "instagram-standalone": { Icon: FaInstagram, color: "#E4405F", label: "Instagram"         },
  facebook:               { Icon: FaFacebook,  color: "#1877F2", label: "Facebook"          },
  threads:                { Icon: FaThreads,   color: "#000000", label: "Threads"           },
  youtube:                { Icon: FaYoutube,   color: "#FF0000", label: "YouTube"           },
  gmb:                    { Icon: FaGoogle,    color: "#4285F4", label: "Google Business"   },
  tiktok:                 { Icon: FaTiktok,    color: "#000000", label: "TikTok"            },
  pinterest:              { Icon: FaPinterest, color: "#BD081C", label: "Pinterest"         },
  dribbble:               { Icon: FaDribbble,  color: "#EA4C89", label: "Dribbble"          },
  discord:                { Icon: FaDiscord,   color: "#5865F2", label: "Discord"           },
  slack:                  { Icon: FaSlack,     color: "#4A154B", label: "Slack"             },
  mastodon:               { Icon: SiMastodon,  color: "#6364FF", label: "Mastodon"          },
  bluesky:                { Icon: FaBluesky,   color: "#0085FF", label: "Bluesky"           },
  lemmy:                  { Icon: SiLemmy,     color: "#00BC8C", label: "Lemmy"             },
  wrapcast:               { Icon: SiFarcaster, color: "#855DCD", label: "Farcaster"         },
  telegram:               { Icon: FaTelegram,  color: "#26A5E4", label: "Telegram"          },
  vk:                     { Icon: FaVk,        color: "#0077FF", label: "VK"               },
  medium:                 { Icon: FaMedium,    color: "#000000", label: "Medium"            },
  devto:                  { Icon: SiDevdotto,  color: "#0A0A0A", label: "Dev.to"            },
  hashnode:               { Icon: SiHashnode,  color: "#2962FF", label: "Hashnode"          },
  wordpress:              { Icon: FaWordpress, color: "#21759B", label: "WordPress"         },
};


export interface Integration {
  id: string;
  name: string;
  identifier: string;
  picture?: string;
  disabled: boolean;
  refreshNeeded: boolean;
  type: string;
}

export interface IntegrationsListResponse {
  integrations: Integration[];
}


export function mapIntegrationsToAccounts(integrations: Integration[]): Account[] {
  const groups = new Map<string, Integration[]>();

  for (const item of integrations) {
    const existing = groups.get(item.identifier) ?? [];
    groups.set(item.identifier, [...existing, item]);
  }

  return Array.from(groups.entries()).map(([identifier, items]) => {
    const meta = PLATFORM_META[identifier];
    const accentColor = meta?.color ?? "#7B2FFF";

    const subAccounts: SubAccount[] = items.map((item) => ({
      id: item.id,
      identifier: item.identifier,
      name: item.name,
      handle: item.name,
      avatarBg: accentColor,
      avatarUrl: item.picture,
      status: item.refreshNeeded ? "reconnect" : item.disabled ? "disconnected" : "connected",
      stats: [],
    }));

    return {
      id: identifier,
      platform: meta?.label ?? identifier,
      Icon: meta?.Icon ?? FaFacebook,
      accentColor,
      subAccounts,
    };
  });
}
