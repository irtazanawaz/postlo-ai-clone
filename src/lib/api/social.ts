import { apiRequest } from "./request";
import type { OAuthStartResponse } from "@/types/auth";
import type { SocialConnectResponse, ProviderPage, ProviderConnectResponse } from "@/types/integration";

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

export async function connectSocial(
  provider: SocialProviderIdentifier,
  payload: SocialConnectPayload
): Promise<SocialConnectResponse> {
  return apiRequest<SocialConnectResponse>({
    url: `/integrations/social/${toSocialProviderSlug(provider)}/connect`,
    method: "POST",
    data: payload,
  });
}

export async function getProviderPages(tmpId: string): Promise<ProviderPage[]> {
  return apiRequest<ProviderPage[]>({
    url: "/integrations/function",
    method: "POST",
    data: { id: tmpId, name: "pages" },
  });
}

export async function connectProvider(
  tmpId: string,
  pageId: string
): Promise<ProviderConnectResponse> {
  return apiRequest<ProviderConnectResponse>({
    url: `/integrations/provider/${tmpId}/connect`,
    method: "POST",
    data: { page: pageId },
  });
}

