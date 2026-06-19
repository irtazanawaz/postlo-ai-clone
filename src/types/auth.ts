export type AuthProvider = "LOCAL" | "GOOGLE" | "APPLE";

export type UserTier = "FREE" | "STARTER" | "PRO" | "ULTIMATE" | string;
export type UserRole = "ADMIN" | "MEMBER" | "OWNER" | string;

export interface AuthUser {
  id: string;
  clerkId: string | null;
  email: string;
  providerName: AuthProvider;
  providerId: string;
  name: string;
  lastName: string;
  isSuperAdmin: boolean;
  bio: string | null;
  audience: number;
  pictureId: string | null;
  pictureUrl: string | null;
  timezone: number;
  createdAt: string;
  updatedAt: string;
  lastReadNotifications: string;
  inviteId: string | null;
  activated: boolean;
  account: unknown | null;
  connectedAccount: boolean;
  lastOnline: string;
  ip: string;
  agent: string;
  sendSuccessEmails: boolean;
  sendFailureEmails: boolean;
  organization: string | null;
  phoneNumber: string | null;
  address: string | null;
  iat: number;
  orgId: string;
  totalChannels: number;
  tier: UserTier;
  role: UserRole;
  isLifetime: boolean;
  admin: boolean;
  impersonate: boolean;
  isTrailing: boolean;
  allowTrial: boolean;
  publicApi: string;
}

export interface OAuthStartResponse {
  url: string;
}

export interface OAuthCallbackMessage {
  type: "oauth_callback";
  provider: string;
  code?: string;
  state?: string;
  error?: string;
}
