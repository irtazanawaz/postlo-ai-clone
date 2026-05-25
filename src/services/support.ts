import { apiRequest } from "@/lib/api/request";
import { publicClient } from "@/lib/api/axios";

export interface SupportTicketData {
  firstName: string;
  lastName: string;
  email: string;
  topic: string;
  priority: "Low" | "Normal" | "Urgent";
  message: string;
  attachmentUrl?: string;
}

export interface SupportTicketResponse {
  success: boolean;
}

export interface FileUploadResponse {
  url: string;
}

export async function uploadSupportFile(file: File): Promise<FileUploadResponse> {
  console.log("uploadSupportFile called with:", file);
  console.log("File details:", {
    name: file.name,
    size: file.size,
    type: file.type,
    lastModified: file.lastModified
  });

  const formData = new FormData();
  formData.append("file", file);

  // Debug FormData contents
  console.log("FormData entries:");
  for (const [key, value] of formData.entries()) {
    console.log(key, value);
  }

  try {
    const response = await publicClient.post<FileUploadResponse>("/public/support/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Upload error:", error);
    throw error;
  }
}

export async function submitSupportTicket(
  data: SupportTicketData
): Promise<SupportTicketResponse> {
  try {
    const response = await publicClient.post<SupportTicketResponse>("/public/support", {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      topic: data.topic,
      priority: data.priority,
      message: data.message,
      ...(data.attachmentUrl && { attachmentUrl: data.attachmentUrl }),
    });
    return response.data;
  } catch (error) {
    console.error("Submit error:", error);
    throw error;
  }
}