import { apiRequest } from "@/lib/api/request";
import type { CreatePostPayload, CreatePostResponse, PostDetailResponse } from "@/types/posts";

export async function createPost(payload: CreatePostPayload): Promise<CreatePostResponse> {
  return apiRequest<CreatePostResponse>({ url: "/posts", method: "POST", data: payload });
}

export async function getPostById(postId: string): Promise<PostDetailResponse> {
  return apiRequest<PostDetailResponse>({ url: `/posts/${postId}`, method: "GET" });
}
