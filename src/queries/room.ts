import { skipToken, useQuery } from "@tanstack/react-query";
import { getRoomAvailability, getRooms } from "@/services/room";
import { toUnavailableRoomIds } from "@/utils/booking";
import { QUERIES_KEYS } from "@/constant/queryKeys";

export function useRoomsQuery() {
  return useQuery({
    queryKey: [QUERIES_KEYS.ROOMS],
    queryFn: getRooms,
    select: (response) => response.data,
  });
}

export function useRoomAvailabilityQuery(
  checkIn: string | null,
  checkOut: string | null,
) {
  return useQuery({
    queryKey: [QUERIES_KEYS.ROOMS, "availability", checkIn, checkOut],
    queryFn:
      checkIn && checkOut
        ? () => getRoomAvailability(checkIn, checkOut)
        : skipToken,
    select: toUnavailableRoomIds,
  });
}
