import { apiRequest } from "@/lib/api/request";

export interface ProfilePicture {
  id: string;
  path: string;
}

export interface UserProfile {
  name: string;
  lastName: string;
  email: string;
  organization: string;
  phoneNumber: string;
  address: string;
  picture: ProfilePicture | null;
  hasSocialAccount: boolean;
  hasPosted: boolean;
}

export interface UpdateProfileParams {
  firstName?: string;
  lastName?: string;
  email?: string;
  organization?: string;
  phoneNumber?: string;
  address?: string;
  profilePictureId?: string | null;
}

export interface UpdatePasswordParams {
  currentPassword?: string;
  newPassword: string;
}

export interface UpdatePasswordResponse {
  success: boolean;
  message: string;
}

export async function getUserProfile(): Promise<UserProfile> {
  return apiRequest<UserProfile>({
    url: "/user/profile",
    method: "GET",
  });
}

export async function updateUserProfile(
  data: UpdateProfileParams,
): Promise<UserProfile> {
  return apiRequest<UserProfile>({
    url: "/user/profile",
    method: "PUT",
    data,
  });
}

export async function updateUserPassword(
  data: UpdatePasswordParams,
): Promise<UpdatePasswordResponse> {
  return apiRequest<UpdatePasswordResponse>({
    url: "/user/password",
    method: "PUT",
    data,
  });
}
