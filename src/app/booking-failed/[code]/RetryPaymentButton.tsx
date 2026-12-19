"use client";

import { Toaster, toast } from "@/components/shared/toaster/Toaster";
import { BOOKING_PRIMARY_BUTTON } from "@/constant/styles";
import { useBookingByCodeQuery } from "@/queries/bookingDetail";
import { useInitPaymentMutation } from "@/queries/booking";
import { useAuthHydrated, useAuthStore } from "@/store/authStore";

export default function RetryPaymentButton({ code }: { code: string }) {
  const hydrated = useAuthHydrated();
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const initPayment = useInitPaymentMutation();

  const { data: booking, isPending } = useBookingByCodeQuery({
    code,
    enabled: hydrated && !!token,
    userId: user?._id,
    poll: false,
  });

  const isBusy = initPayment.isPending || initPayment.isSuccess;

  const handleRetry = () => {
    if (!booking) return;

    initPayment.mutate(
      { bookingId: booking._id },
      {
        onSuccess: (response) => {
          window.location.href = response.data.gatewayUrl;
        },
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <>
      <Toaster />
      <button
        type="button"
        disabled={isPending || !booking || isBusy}
        onClick={handleRetry}
        className={`${BOOKING_PRIMARY_BUTTON} inline-flex items-center justify-center`}
      >
        {isBusy ? "Please wait…" : "Try payment again"}
      </button>
    </>
  );
}
