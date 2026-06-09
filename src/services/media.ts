import { apiRequest } from "@/lib/api/request";
import type { MediaItem } from "@/types/media";

const CHUNK_SIZE = 5 * 1024 * 1024;

type CreateMultipartUploadRequest = {
  file: { name: string; type: string; size: number };
  fileHash?: string;
  contentType: string;
};

type CreateMultipartUploadResponse = { uploadId: string; key: string };

async function uploadMultipart(
  file: File,
  onProgress?: (percent: number) => void,
  fileHash?: string,
): Promise<MediaItem> {
  const { key, uploadId } = await apiRequest<CreateMultipartUploadResponse>({
    url: "/media/create-multipart-upload",
    method: "POST",
    data: {
      file: { name: file.name, type: file.type, size: file.size },
      fileHash,
      contentType: file.type,
    } satisfies CreateMultipartUploadRequest,
  });

  const totalParts = Math.ceil(file.size / CHUNK_SIZE) || 1;
  const parts: { PartNumber: number; ETag: string }[] = [];

  try {
    for (let i = 0; i < totalParts; i++) {
      const partNumber = i + 1;
      const chunk = file.slice(i * CHUNK_SIZE, partNumber * CHUNK_SIZE);

      const { url } = await apiRequest<{ url: string }>({
        url: "/media/sign-part",
        method: "POST",
        data: { key, uploadId, partNumber },
      });

      const res = await fetch(url, { method: "PUT", body: chunk });
      if (!res.ok) throw new Error(`Part ${partNumber} upload failed`);

      parts.push({
        PartNumber: partNumber,
        ETag: res.headers.get("ETag") ?? "",
      });
      onProgress?.(Math.round((partNumber / totalParts) * 90));
    }

    const { saved } = await apiRequest<{
      Location: string;
      saved: { id: string; path: string };
    }>({
      url: "/media/complete-multipart-upload",
      method: "POST",
      data: {
        file: {
          name: file.name,
          type: file.type,
          size: file.size,
          s3Multipart: { key, uploadId },
        },
        key,
        uploadId,
        parts,
      },
    });

    onProgress?.(100);
    return {
      id: saved.id,
      path: saved.path,
      alt: "",
      thumbnail: "",
      thumbnailTimestamp: 0,
      size: file.size,
    };
  } catch (err) {
    await apiRequest({
      url: "/media/abort-multipart-upload",
      method: "POST",
      data: { key, uploadId },
    }).catch(() => {});
    throw err;
  }
}

export async function uploadImage(
  file: File,
  onProgress?: (percent: number) => void,
): Promise<MediaItem> {
  return uploadMultipart(file, onProgress);
}

export async function uploadImageForAI(file: File): Promise<MediaItem> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("preventSave", "true");

  const response = await apiRequest<{ id: string; path: string }>({
    url: "/media/upload-simple",
    method: "POST",
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return {
    id: response.id,
    path: response.path,
    alt: "",
    thumbnail: "",
    thumbnailTimestamp: 0,
  };
}

export async function uploadVideo(
  file: File,
  onProgress?: (percent: number) => void,
): Promise<MediaItem> {
  return uploadMultipart(file, onProgress);
}

export function uploadMedia(
  file: File,
  onProgress?: (percent: number) => void,
): Promise<MediaItem> {
  return uploadMultipart(file, onProgress);
}

export async function uploadThumbnailSimple(
  file: File,
): Promise<{ id: string; path: string }> {
  const formData = new FormData();
  formData.append("file", file);
  return apiRequest<{ id: string; path: string }>({
    url: "/media/upload-simple",
    method: "POST",
    data: formData,
    headers: { "Content-Type": "multipart/form-data" },
  });
}

export async function linkThumbnailToVideo(
  videoId: string,
  thumbnailUrl: string,
): Promise<void> {
  await apiRequest({
    url: "/media/information",
    method: "POST",
    data: { id: videoId, alt: "", thumbnail: thumbnailUrl },
  });
}

export async function uploadDocument(file: File): Promise<MediaItem> {
  const formData = new FormData();
  formData.append("file", file);
  const result = await apiRequest<{ path: string; name?: string }>({
    url: "/media/upload-document",
    method: "POST",
    data: formData,
    headers: { "Content-Type": "multipart/form-data" },
  });
  return {
    id: "",
    path: result.path,
    alt: result.name ?? "",
    thumbnail: "",
    thumbnailTimestamp: 0,
    type: "document",
    size: file.size,
  };
}
