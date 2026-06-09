import type { ElementType } from "react";

export type AccountStatus = "connected" | "reconnect" | "disconnected";

export interface StatusConfig {
  label: string;
  bg: string;
  color: string;
  border: string;
}

export interface AccountStat {
  value: number | string | null;
  label: string;
}

export interface SubAccount {
  id: string;
  identifier: string;
  name: string;
  handle: string;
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

export interface PlatformMeta {
  Icon: ElementType;
  color: string;
  label: string;
}

export interface Integration {
  id: string;
  name: string;
  identifier: string;
  picture?: string;
  disabled: boolean;
  refreshNeeded: boolean;
  type: string;
  board?: string;
  internalId?: string;
}

export interface IntegrationsListResponse {
  integrations: Integration[];
}

export interface IntegrationCustomField {
  key: string;
  label: string;
  defaultValue?: string;
  validation?: string;
  type: string;
}

export interface AvailableIntegration {
  name: string;
  identifier: string;
  toolTip?: string;
  editor: string;
  isExternal: boolean;
  isWeb3: boolean;
  customFields?: IntegrationCustomField[];
}

export interface AvailableIntegrationsResponse {
  social: AvailableIntegration[];
  article: AvailableIntegration[];
}

export interface SocialConnectResponse {
  id: string;
  /** True when the provider requires an extra configuration step (e.g. Facebook page selection). */
  inBetweenSteps: boolean;
}

export interface ProviderPage {
  id: string;
  username: string;
  name: string;
  picture: { data: { url: string } };
}

export interface ProviderConnectResponse {
  success: boolean;
}

export type SocialProviderIdentifier = string;

export interface SocialConnectPayload {
  code: string;
  state: string;
  timezone: string;
}

export interface AccountAnalyticsResponse {
  followers: number;
  engagementRate: number;
  postsPerMonth: number;
  impressions: number;
  totalViews: number;
}

export interface PlatformAccountSummary {
  integrationId: string;
  provider: string;
  name: string;
  username: string | null;
  picture: string;
  followers: number;
  engagementRate: number;
  postsPerMonth: number;
  impressions: number;
  totalViews: number;
}

export interface PlatformSummary {
  provider: string;
  totalAccounts: number;
  accounts: PlatformAccountSummary[];
  followers: number;
  engagementRate: number;
  postsPerMonth: number;
  impressions: number;
  totalViews: number;
}

export type PlatformsSummaryResponse = Record<string, PlatformSummary>;
