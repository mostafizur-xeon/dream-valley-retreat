import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { BOOKING_OUTLINE_BUTTON } from "@/constant/styles";
import { ROUTES } from "@/constant/routes";
import { CloseIcon } from "@/components/shared/ui/Icons";
import RetryPaymentButton from "./RetryPaymentButton";

export const metadata: Metadata = {
  title: "Payment unsuccessful | Dream Valley Retreat",
  robots: { index: false, follow: false },
};

async function FailedContent({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const bookingCode = decodeURIComponent(code);

  return (
    <section className="w-full bg-surface px-6 py-12 md:px-16 md:py-16">
      <div className="mx-auto max-w-275">
        <span className="flex size-14 items-center justify-center rounded-full bg-danger-light text-danger">
          <CloseIcon className="size-6" strokeWidth={2.5} />
        </span>

        <h1 className="mt-6 font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
          Payment didn’t go through
        </h1>

        <p className="mt-3 max-w-xl text-md leading-6 text-muted">
          Booking ID&nbsp;{bookingCode}. Your payment was cancelled or could not
          be completed. If any amount was deducted from your account, please
          contact us with your booking details.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <RetryPaymentButton code={bookingCode} />

          <Link
            href={ROUTES.BUNGALOWS}
            className={`${BOOKING_OUTLINE_BUTTON} inline-flex items-center justify-center`}
          >
            Browse bungalows
          </Link>
        </div>

        <p className="mt-6 text-xs text-muted">
          Need help?&nbsp;
          <Link
            href={ROUTES.CONTACT}
            className="underline underline-offset-4 hover:text-accent-dark"
          >
            Contact &amp; Support
          </Link>
        </p>
      </div>
    </section>
  );
}

export default function BookingFailedPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <FailedContent params={params} />
    </Suspense>
  );
}
