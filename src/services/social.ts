import { apiRequest } from "@/lib/api/request";
import type { OAuthStartResponse } from "@/types/auth";
import type {
  SocialConnectResponse,
  ProviderPage,
  ProviderConnectResponse,
  SocialProviderIdentifier,
  SocialConnectPayload,
} from "@/types/integration";

export function toSocialProviderSlug(
  identifier: SocialProviderIdentifier,
): string {
  return identifier;
}

export async function getSocialOAuthUrl(
  provider: SocialProviderIdentifier,
): Promise<OAuthStartResponse> {
  return apiRequest<OAuthStartResponse>({
    url: `/integrations/social/${toSocialProviderSlug(provider)}`,
    method: "GET",
  });
}

export async function connectSocial(
  provider: SocialProviderIdentifier,
  payload: SocialConnectPayload,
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

export interface PinterestBoard {
  id: string;
  name: string;
}

export async function getPinterestBoards(
  integrationId: string,
): Promise<PinterestBoard[]> {
  return apiRequest<PinterestBoard[]>({
    url: "/integrations/function",
    method: "POST",
    data: { id: integrationId, name: "boards", data: {} },
  });
}

export async function connectProvider(
  tmpId: string,
  pageId: string,
): Promise<ProviderConnectResponse> {
  return apiRequest<ProviderConnectResponse>({
    url: `/integrations/provider/${tmpId}/connect`,
    method: "POST",
    data: { page: pageId },
  });
}

export async function connectPinterestBoard(
  integrationId: string,
  boardId: string,
): Promise<ProviderConnectResponse> {
  return apiRequest<ProviderConnectResponse>({
    url: `/integrations/provider/${integrationId}/connect`,
    method: "POST",
    data: { board: boardId },
  });
}
