import { apiRequest } from "./request";
import type { OAuthStartResponse } from "@/types/auth";

export type SocialProviderIdentifier = string;

export function toSocialProviderSlug(identifier: SocialProviderIdentifier): string {
  return identifier;
}

export async function getSocialOAuthUrl(provider: SocialProviderIdentifier): Promise<OAuthStartResponse> {
  return apiRequest<OAuthStartResponse>({
    url: `/integrations/social/${toSocialProviderSlug(provider)}`,
    method: "GET",
  });
}

export interface SocialConnectPayload {
  code: string;
  state: string;
  timezone: string;
}

export async function connectSocial(provider: SocialProviderIdentifier, payload: SocialConnectPayload): Promise<void> {
  await apiRequest<void>({
    url: `/integrations/social/${toSocialProviderSlug(provider)}/connect`,
    method: "POST",
    data: payload,
  });
}

