import { apiRequest } from "@/lib/api/request";
import type {
  CreatePostPayload,
  CreatePostResponse,
  PostDetailResponse,
  UpdatePostPayload,
  BatchRequestPayload,
  BatchPostResult,
} from "@/types/posts";

export async function createPost(
  payload: CreatePostPayload,
): Promise<CreatePostResponse> {
  return apiRequest<CreatePostResponse>({
    url: "/posts",
    method: "POST",
    data: payload,
  });
}

export async function updatePost(
  groupId: string,
  payload: UpdatePostPayload,
): Promise<CreatePostResponse> {
  return apiRequest<CreatePostResponse>({
    url: `/posts/${groupId}`,
    method: "PATCH",
    data: payload,
  });
}

export async function createBatchPost(
  payload: BatchRequestPayload,
): Promise<BatchPostResult[]> {
  return apiRequest<BatchPostResult[]>({
    url: "/posts/batch",
    method: "POST",
    data: payload,
  });
}

export async function updateBatchPost(
  groupId: string,
  payload: BatchRequestPayload,
): Promise<BatchPostResult[]> {
  return apiRequest<BatchPostResult[]>({
    url: `/posts/batch/${groupId}`,
    method: "PATCH",
    data: payload,
  });
}

export async function getPostGroup(
  groupId: string,
): Promise<PostDetailResponse> {
  return apiRequest<PostDetailResponse>({
    url: `/posts/group/${groupId}`,
    method: "GET",
  });
}

export async function deletePost(groupId: string): Promise<void> {
  await apiRequest<void>({ 
    url: `/posts/${groupId}`, 
    method: "DELETE" 
  });
}

export async function deletePostsFromGroup(groupId: string, postIds: string[]): Promise<{ success: boolean; message: string; deletedCount: number }> {
  return apiRequest<{ success: boolean; message: string; deletedCount: number }>({
    url: `/posts/group/${groupId}`,
    method: "DELETE",
    data: { postIds }
  });
}
