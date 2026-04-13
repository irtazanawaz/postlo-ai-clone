import { apiRequest } from "@/lib/api/request";
import type { CreatePostPayload, CreatePostResponse } from "@/types/posts";

export async function createPost(payload: CreatePostPayload): Promise<CreatePostResponse> {
  return apiRequest<CreatePostResponse>({ url: "/posts", method: "POST", data: payload });
}
