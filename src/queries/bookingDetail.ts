import { useQuery } from "@tanstack/react-query";
import { getBookingByCode } from "@/services/bookingDetail";
import { QUERIES_KEYS } from "@/constant/queryKeys";
import {
  BOOKING_FAILED_STATUSES,
  BOOKING_POLL_INTERVAL_MS,
} from "@/constant/constant";
import { ApiError } from "@/utils/api-error";

type Options = {
  code: string;
  enabled: boolean;
  userId?: string;
  poll?: boolean;
};

export function useBookingByCodeQuery({
  code,
  enabled,
  userId,
  poll = false,
}: Options) {
  return useQuery({
    queryKey: [QUERIES_KEYS.BOOKING_DETAIL, userId || "unknown", code],
    queryFn: async () => {
      const response = await getBookingByCode(code);
      return response.data;
    },
    enabled: enabled && !!code,
    retry: (failureCount, error) => {
      if (error instanceof ApiError && [403, 404].includes(error.status))
        return false;
      return failureCount < 2;
    },
    refetchInterval: (query) => {
      if (!poll) return false;
      const status = query.state.data?.status;
      if (status === "confirmed") return false;
      if (status && BOOKING_FAILED_STATUSES.includes(status)) return false;
      return BOOKING_POLL_INTERVAL_MS;
    },
  });
}
