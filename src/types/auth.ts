export interface AuthTokenResponse {
  login: boolean;
  jwt: string;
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
