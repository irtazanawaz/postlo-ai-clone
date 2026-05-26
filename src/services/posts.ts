import { apiRequest } from "@/lib/api/request";
import type {
  CreatePostPayload,
  CreatePostResponse,
  PostDetailResponse,
  UpdatePostPayload,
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

export async function deleteSinglePost(postId: string): Promise<void> {
  await apiRequest<void>({ 
    url: `/posts/${postId}`, 
    method: "DELETE"
  });
}

export async function deleteBulkPosts(postIds: string[]): Promise<void> {
  // For bulk deletion, call the endpoint for each post ID
  await Promise.all(
    postIds.map(postId => 
      apiRequest<void>({ 
        url: `/posts/${postId}`, 
        method: "DELETE" 
      })
    )
  );
}
