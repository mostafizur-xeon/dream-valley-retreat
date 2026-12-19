import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateRooms } from "@/services/admin";
import { QUERIES_KEYS } from "@/constant/queryKeys";
import type { UpdateRoomsPayload } from "@/types/types";

export function useUpdateRoomsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateRoomsPayload) => updateRooms(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [QUERIES_KEYS.ROOMS] }),
  });
}
