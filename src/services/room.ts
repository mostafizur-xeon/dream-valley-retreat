import { apiGet } from "./apiClient";
import {
  getRooms as getRoomsURL,
  checkRoomAvailability as checkRoomAvailabilityURL,
} from "@/constant/apiEndpoints";
import { GetRoomsResponse } from "@/types/room";
import { ApiResponse } from "@/types/types";

export function getRooms(): Promise<ApiResponse<GetRoomsResponse>> {
  return apiGet<GetRoomsResponse>(getRoomsURL);
}

export function getRoomAvailability(
  checkIn: string,
  checkOut: string,
): Promise<ApiResponse<string[]>> {
  return apiGet<string[]>(checkRoomAvailabilityURL, { checkIn, checkOut });
}
