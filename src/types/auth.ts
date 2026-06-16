export type AuthProvider = "EMAIL" | "GOOGLE" | "APPLE" | "FACEBOOK";

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  imageUrl: string | null;
  role: string;
  provider: AuthProvider;
  organization?: string;
  phoneNumber?: string;
  address?: string;
  createdAt?: string;
}

export interface AuthResponse {
  success: boolean;
  jwt: string;
  user: AuthUser;
  isNewUser?: boolean;
}

/** @deprecated Clerk-era shape — remove after migration */
export interface AuthTokenResponse {
  login: boolean;
  jwt: string;
}
