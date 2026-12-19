"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Toaster, toast } from "@/components/shared/toaster/Toaster";
import { CheckIcon } from "@/components/shared/ui/Icons";
import {
  BOOKING_FAILED_STATUSES,
  BOOKING_POLL_INTERVAL_MS,
  BOOKING_POLL_MAX_ATTEMPTS,
  BOOKING_STATUS,
  CHECK_IN_TIME,
  FALLBACK_IMAGE,
} from "@/constant/constant";
import {
  BOOKING_CARD_CLASS,
  BOOKING_OUTLINE_BUTTON,
  BOOKING_PRIMARY_BUTTON,
} from "@/constant/styles";
import { ROUTES } from "@/constant/routes";
import { useBookingByCodeQuery } from "@/queries/bookingDetail";
import { downloadInvoice } from "@/services/booking";
import { useAuthHydrated, useAuthStore } from "@/store/authStore";
import { useBookingDraftStore } from "@/store/bookingDraftStore";
import { useBookingSearchStore } from "@/store/bookingSearchStore";
import { ApiError } from "@/utils/api-error";
import { formatBookingDay, saveBlob } from "@/utils/account";
import { describeGuests, formatStayRange, formatTaka } from "@/utils/booking";

type StatusScreenProps = {
  title: string;
  text: string;
  children?: ReactNode;
};

function StatusScreen({ title, text, children }: StatusScreenProps) {
  return (
    <section className="w-full bg-surface px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-md leading-6 text-muted">{text}</p>
        {children && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

function ConfirmationIcon() {
  return (
    <div className="relative size-18 shrink-0">
      <svg viewBox="0 0 72 72" aria-hidden="true" className="size-full">
        <defs>
          <clipPath id="confirmation-clip">
            <circle cx="36" cy="36" r="36" />
          </clipPath>
        </defs>
        <g clipPath="url(#confirmation-clip)">
          <rect width="72" height="72" className="fill-success-light" />
          <circle cx="36" cy="26" r="9" className="fill-accent" />
          <path
            d="M0 50c10-12 20-16 36-9 14 6 26 3 36-7v38H0z"
            className="fill-brand"
          />
        </g>
      </svg>
      <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full border-2 border-surface bg-success text-white">
        <CheckIcon className="size-4" />
      </span>
    </div>
  );
}

export default function BookingSuccessContent({ code }: { code: string }) {
  const router = useRouter();
  const hydrated = useAuthHydrated();
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const clearDraft = useBookingDraftStore((state) => state.clearDraft);
  const [poll, setPoll] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  const {
    data: booking,
    error,
    isPending,
    refetch,
  } = useBookingByCodeQuery({
    code,
    enabled: hydrated && !!token,
    userId: user?._id,
    poll,
  });

  const status = booking?.status;
  const isConfirmed = status === BOOKING_STATUS.CONFIRMED;
  const isFailed = !!status && BOOKING_FAILED_STATUSES.includes(status);

  useEffect(() => {
    const id = setTimeout(
      () => setPoll(false),
      BOOKING_POLL_INTERVAL_MS * BOOKING_POLL_MAX_ATTEMPTS,
    );
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (hydrated && !token) router.replace(ROUTES.LOGIN);
  }, [hydrated, token, router]);

  useEffect(() => {
    if (isFailed)
      router.replace(`${ROUTES.BOOKING_FAILED}/${encodeURIComponent(code)}`);
  }, [isFailed, code, router]);

  useEffect(() => {
    if (!isConfirmed) return;
    clearDraft();
    useBookingSearchStore.getState().resetSearch();
  }, [isConfirmed, clearDraft]);

  if (!hydrated || !token) return null;

  const notFound =
    !code ||
    (error instanceof ApiError &&
      (error.status === 404 || error.status === 403));

  if (notFound) {
    return (
      <StatusScreen
        title="We couldn’t find this booking"
        text="The booking link may be incorrect, or it belongs to a different account."
      >
        <Link
          href={ROUTES.MY_ACCOUNT}
          className={`${BOOKING_PRIMARY_BUTTON} inline-flex items-center justify-center`}
        >
          View in my account
        </Link>
      </StatusScreen>
    );
  }

  if (error) {
    return (
      <StatusScreen
        title="Something went wrong"
        text="We couldn’t load your booking right now. Please try again."
      >
        <button
          type="button"
          onClick={() => refetch()}
          className={BOOKING_PRIMARY_BUTTON}
        >
          Try again
        </button>
      </StatusScreen>
    );
  }

  if (isPending || !booking || isFailed) {
    return (
      <StatusScreen
        title="Confirming your payment…"
        text="Please don’t close this page. This usually takes a few seconds."
      />
    );
  }

  if (!isConfirmed) {
    return (
      <StatusScreen
        title="Your payment is still being confirmed"
        text="This is taking longer than usual. Your booking will appear in My Account as soon as the payment is confirmed."
      >
        <Link
          href={ROUTES.MY_ACCOUNT}
          className={`${BOOKING_PRIMARY_BUTTON} inline-flex items-center justify-center`}
        >
          View in my account
        </Link>
      </StatusScreen>
    );
  }

  const roomName = booking.isEntireBungalowBook
    ? `${booking.bungalowName} (Entire bungalow)`
    : `${booking.bungalowName} · ${booking.roomName}`;

  const details = [
    {
      label: "Dates",
      value: formatStayRange(
        booking.checkIn.slice(0, 10),
        booking.checkOut.slice(0, 10),
      ),
    },
    {
      label: "Guests",
      value: describeGuests(booking.adults, booking.children),
    },
  ];

  const priceRows = [
    {
      label: `Room · ${formatTaka(booking.price.roomRate)} × ${booking.nights} ${
        booking.nights === 1 ? "night" : "nights"
      }`,
      value: formatTaka(booking.price.roomTotal),
    },
    ...(booking.price.vatAmount > 0
      ? [
          {
            label: `VAT (${booking.price.vatRate}%)`,
            value: formatTaka(booking.price.vatAmount),
          },
        ]
      : []),
  ];

  const nextSteps = [
    {
      title: "Check-in",
      body: (
        <>
          {formatBookingDay(booking.checkIn)}, from {CHECK_IN_TIME} at the main
          house.
        </>
      ),
    },
    {
      title: "Getting here",
      body: (
        <>
          [Directions summary] — see the map on&nbsp;
          <Link
            href={ROUTES.CONTACT}
            className="underline underline-offset-4 hover:text-accent-dark"
          >
            Contact &amp; Support
          </Link>
          .
        </>
      ),
    },
    {
      title: "Need anything?",
      body: <>Message us on WhatsApp or call +880 [00 0000 0000].</>,
    },
  ];

  const handleDownloadInvoice = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const blob = await downloadInvoice(booking.code);
      saveBlob(blob, `${booking.invoice?.number || booking.code}.pdf`);
    } catch (downloadError) {
      toast.error(
        downloadError instanceof Error
          ? downloadError.message
          : "Couldn’t download the invoice. Please try again.",
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className="w-full bg-surface px-6 py-12 md:px-16 md:py-16">
      <Toaster />

      <div className="mx-auto max-w-275">
        <ConfirmationIcon />

        <h1 className="mt-6 font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
          {booking.isReserve ? "Your room is reserved" : "Your stay is booked"}
        </h1>

        <p className="mt-3 max-w-2xl text-md leading-6 text-muted">
          Booking ID {booking.code}
          {user?.email && ` · A confirmation has been sent to ${user.email}`}
        </p>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <div className={BOOKING_CARD_CLASS}>
              <h2 className="font-cormorant text-2xl text-brand">
                What happens next
              </h2>

              <dl className="mt-5 space-y-5">
                {nextSteps.map((step) => (
                  <div key={step.title}>
                    <dt className="text-sm font-semibold text-brand-dark">
                      {step.title}
                    </dt>
                    <dd className="mt-1 text-sm leading-6 text-muted">
                      {step.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              {booking.invoice?.number ? (
                <button
                  type="button"
                  disabled={isDownloading}
                  onClick={handleDownloadInvoice}
                  className={`${BOOKING_PRIMARY_BUTTON} text-sm`}
                >
                  {isDownloading
                    ? "Downloading…"
                    : "Download VAT invoice (PDF)"}
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className={`${BOOKING_PRIMARY_BUTTON} text-sm`}
                >
                  Invoice will be ready soon
                </button>
              )}

              <Link
                href={ROUTES.MY_ACCOUNT}
                className={`${BOOKING_OUTLINE_BUTTON} inline-flex items-center justify-center text-sm`}
              >
                View in my account
              </Link>
            </div>

            <p className="text-xs text-muted">
              This booking is saved in My Account. You’ll earn loyalty points
              after your stay.
            </p>
          </div>

          <aside className="w-full lg:w-80 lg:shrink-0">
            <div className="rounded-md bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
              <h2 className="font-cormorant text-2xl text-brand">
                Booking summary
              </h2>

              <div className="mt-5 flex items-center gap-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-line">
                  <Image
                    src={booking.image || FALLBACK_IMAGE}
                    alt={roomName}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-brand-dark">
                    {roomName}
                  </p>
                  <p className="text-xs text-muted">
                    {booking.isReserve ? "Reservation" : "Booking"}
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-3 border-t border-line-light pt-4">
                {details.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-start justify-between gap-4"
                  >
                    <dt className="text-xs text-muted">{detail.label}</dt>
                    <dd className="text-right text-xs text-brand-dark">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <dl className="mt-4 space-y-3 border-t border-line-light pt-4">
                {priceRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-4"
                  >
                    <dt className="text-xs text-muted">{row.label}</dt>
                    <dd className="text-right text-xs text-brand-dark">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex items-center justify-between border-t border-line-light pt-4">
                <p className="text-sm font-semibold text-brand-dark">
                  Total paid
                </p>
                <p className="font-cormorant text-2xl text-brand-dark">
                  {formatTaka(booking.price.total)}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
