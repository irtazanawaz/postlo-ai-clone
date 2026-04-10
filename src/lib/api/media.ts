import { apiRequest } from "./request";

export interface MediaItem {
  id: string;
  path: string;
  alt: string;
  thumbnail: string;
  thumbnailTimestamp: number;
}

const CHUNK_SIZE = 5 * 1024 * 1024; // 5 MB

type CreateMultipartUploadRequest = {
  file: { name: string; type: string; size: number };
  fileHash?: string;
  contentType: string;
};

type CreateMultipartUploadResponse = { uploadId: string; key: string };

async function uploadMultipart(
  file: File,
  onProgress?: (percent: number) => void,
  fileHash?: string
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

      parts.push({ PartNumber: partNumber, ETag: res.headers.get("ETag") ?? "" });
      onProgress?.(Math.round((partNumber / totalParts) * 90));
    }

    const { saved } = await apiRequest<{ Location: string; saved: { id: string; path: string } }>({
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
    return { id: saved.id, path: saved.path, alt: "", thumbnail: "", thumbnailTimestamp: 0 };
  } catch (err) {
    await apiRequest({
      url: "/media/abort-multipart-upload",
      method: "POST",
      data: { key, uploadId },
    }).catch(() => {});
    throw err;
  }
}

export async function uploadImage(file: File, onProgress?: (percent: number) => void): Promise<MediaItem> {
  return uploadMultipart(file, onProgress);
}

export async function uploadVideo(
  file: File,
  onProgress?: (percent: number) => void
): Promise<MediaItem> {
  return uploadMultipart(file, onProgress);
}

export function uploadMedia(file: File, onProgress?: (percent: number) => void): Promise<MediaItem> {
  return uploadMultipart(file, onProgress);
}
