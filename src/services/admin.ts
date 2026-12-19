import { apiGet, apiPost } from "./apiClient";
import {
  genPresignedUrl as genPresignedUrlUrl,
  updateRooms as updateRoomsUrl,
} from "@/constant/apiEndpoints";
import { toWebp } from "@/utils/image";
import type { PresignedUrlResponse, UpdateRoomsPayload } from "@/types/types";

export async function getPresignedUrl(key: string) {
  const response = (await apiGet<never>(genPresignedUrlUrl, {
    key,
  })) as unknown as PresignedUrlResponse;

  return response.url;
}

export async function uploadRoomPhoto(key: string, file: File) {
  const [url, body] = await Promise.all([getPresignedUrl(key), toWebp(file)]);

  let response: Response;
  try {
    response = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "image/webp" },
      body,
    });
  } catch {
    throw new Error(
      "Photo upload failed. Check your connection and try again.",
    );
  }

  if (!response.ok) {
    throw new Error("Photo upload failed. Please try again.");
  }
}

export function updateRooms(payload: UpdateRoomsPayload) {
  return apiPost(updateRoomsUrl, payload);
}
