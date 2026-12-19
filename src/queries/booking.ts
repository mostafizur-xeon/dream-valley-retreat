import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createBooking,
  getLoyaltyPoints,
  getMyBookings,
  initPayment,
  submitReview,
  type InitPaymentPayload,
  type SubmitReviewPayload,
} from "@/services/booking";
import { QUERIES_KEYS } from "@/constant/queryKeys";
import type { CreateBookingPayload, MyBookingsTab } from "@/types/types";

export function useCreateBookingMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateBookingPayload) => createBooking(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERIES_KEYS.ROOMS] });
      queryClient.invalidateQueries({ queryKey: [QUERIES_KEYS.MY_BOOKINGS] });
    },
  });
}

type MyBookingsOptions = {
  tab: MyBookingsTab;
  enabled: boolean;
  userId?: string;
};

export function useMyBookingsQuery({
  tab,
  enabled,
  userId,
}: MyBookingsOptions) {
  return useQuery({
    queryKey: [QUERIES_KEYS.MY_BOOKINGS, userId || "unknown", tab],
    queryFn: async () => {
      const response = await getMyBookings(tab);
      return response.data;
    },
    enabled,
  });
}

type LoyaltyPointsOptions = {
  enabled: boolean;
  userId?: string;
};

export function useLoyaltyPointsQuery({
  enabled,
  userId,
}: LoyaltyPointsOptions) {
  return useQuery({
    queryKey: [QUERIES_KEYS.LOYALTY_POINTS, userId || "unknown"],
    queryFn: async () => {
      const response = await getLoyaltyPoints();
      return response.data;
    },
    enabled,
  });
}

export function useInitPaymentMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InitPaymentPayload) => initPayment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERIES_KEYS.MY_BOOKINGS] });
      queryClient.invalidateQueries({
        queryKey: [QUERIES_KEYS.LOYALTY_POINTS],
      });
    },
  });
}

export function useSubmitReviewMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SubmitReviewPayload) => submitReview(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERIES_KEYS.MY_BOOKINGS] });
      queryClient.invalidateQueries({ queryKey: [QUERIES_KEYS.ROOMS] });
    },
  });
}
