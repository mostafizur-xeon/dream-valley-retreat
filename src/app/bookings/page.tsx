"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import cx from "classnames";
import LoginForm from "@/components/forms/LoginForm";
import { Toaster, toast } from "@/components/shared/toaster/Toaster";
import Animation from "@/components/shared/ui/Animation";
import LoadingSpinner from "@/components/shared/ui/LoadingSpinner";
import { ArrowLeftIcon, CheckIcon } from "@/components/shared/ui/Icons";
import {
  BOOKING_STEP_COPY,
  BOOKING_STEPS,
  CHECK_IN_TIME,
  CHECK_OUT_TIME,
  PAYMENT_METHODS,
  RESERVE_PERCENT,
  SERVICE_CHARGE_PERCENT,
  VAT_PERCENT,
} from "@/constant/constant";
import {
  BOOKING_BACK_LINK_CLASS,
  BOOKING_CARD_CLASS,
  BOOKING_PRIMARY_BUTTON,
} from "@/constant/styles";
import { ROUTES } from "@/constant/routes";
import {
  useCreateBookingMutation,
  useInitPaymentMutation,
} from "@/queries/booking";
import { useAuthStore } from "@/store/authStore";
import {
  useBookingDraftHydrated,
  useBookingDraftStore,
  type BookingDraft,
} from "@/store/bookingDraftStore";
import type {
  BookingDetailsStepProps,
  BookingPaymentStepProps,
  BookingReviewStepProps,
} from "@/types/types";
import {
  calculatePricing,
  describeGuests,
  formatStayRange,
  formatTaka,
  getNights,
  type BookingPricing,
} from "@/utils/booking";

type PagePricing = BookingPricing & {
  isReserve: boolean;
  roomTotal: number;
  balanceDue: number;
};

function buildPricing(
  pricePerNight: number,
  nights: number,
  isReserve: boolean,
): PagePricing {
  const full = calculatePricing(pricePerNight, nights);

  if (!isReserve) {
    return {
      ...full,
      isReserve: false,
      roomTotal: full.subtotal,
      balanceDue: 0,
    };
  }

  const subtotal = Math.round((full.subtotal * RESERVE_PERCENT) / 100);
  const vat = Math.round((subtotal * VAT_PERCENT) / 100);
  const serviceCharge = Math.round((subtotal * SERVICE_CHARGE_PERCENT) / 100);
  const total = subtotal + vat + serviceCharge;

  return {
    nights: full.nights,
    subtotal,
    vat,
    serviceCharge,
    total,
    isReserve: true,
    roomTotal: full.subtotal,
    balanceDue: full.total - total,
  };
}

type BookingSummaryProps = {
  draft: BookingDraft;
  pricing: PagePricing;
  step: number;
};

type ReviewStepProps = BookingReviewStepProps & { pricing: PagePricing };
type PaymentStepProps = BookingPaymentStepProps & { balanceDue: number };

function BookingStepper({ currentStep }: { currentStep: number }) {
  return (
    <ol className="mt-8 flex items-center gap-4">
      {BOOKING_STEPS.map((step, index) => {
        const isActive = index === currentStep;
        const isDone = index < currentStep;
        const isLast = index === BOOKING_STEPS.length - 1;

        return (
          <li
            key={step}
            aria-current={isActive ? "step" : undefined}
            className={cx("flex items-center gap-3", !isLast && "flex-1")}
          >
            <span
              className={cx(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                isDone && "bg-brand text-white",
                isActive && "bg-brand-dark text-white",
                !isDone &&
                  !isActive &&
                  "border border-line bg-white text-muted",
              )}
            >
              {isDone ? <CheckIcon className="size-3.5" /> : index + 1}
            </span>

            <span
              className={cx(
                "whitespace-nowrap text-xs",
                isActive ? "font-semibold text-brand-dark" : "text-muted",
              )}
            >
              {step}
            </span>

            {!isLast && (
              <span
                className={cx("h-px flex-1", isDone ? "bg-brand" : "bg-line")}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function BookingSummary({ draft, pricing, step }: BookingSummaryProps) {
  const { room, payload } = draft;
  const { isReserve } = pricing;
  const isDetailsStep = step === 1;
  const showTaxes = !isDetailsStep;
  const total = showTaxes ? pricing.total : pricing.subtotal;

  const totalLabel = isDetailsStep
    ? isReserve
      ? "Reservation amount"
      : "Total so far"
    : step === 2
      ? "Total to pay"
      : isReserve
        ? "Pay now"
        : "Total";

  const details = [
    {
      label: "Dates",
      value: formatStayRange(payload.checkIn, payload.checkOut),
    },
    {
      label: "Guests",
      value: describeGuests(payload.adults, payload.children),
    },
  ];

  const priceRows = [
    {
      label: `Room · ${formatTaka(room.pricePerNight)} × ${pricing.nights} ${
        pricing.nights === 1 ? "night" : "nights"
      }`,
      value: formatTaka(pricing.roomTotal),
    },
    ...(isReserve
      ? [
          {
            label: `Reservation (${RESERVE_PERCENT}%)`,
            value: formatTaka(pricing.subtotal),
          },
        ]
      : []),
    ...(showTaxes && VAT_PERCENT > 0
      ? [
          {
            label: isReserve
              ? `VAT (${VAT_PERCENT}%) on reservation`
              : `VAT (${VAT_PERCENT}%)`,
            value: formatTaka(pricing.vat),
          },
        ]
      : []),
    ...(showTaxes && SERVICE_CHARGE_PERCENT > 0
      ? [
          {
            label: `Service charge (${SERVICE_CHARGE_PERCENT}%)`,
            value: formatTaka(pricing.serviceCharge),
          },
        ]
      : []),
  ];

  return (
    <aside className="w-full lg:w-80 lg:shrink-0">
      <div className="rounded-md bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
        <h2 className="font-cormorant text-2xl text-brand">Your stay</h2>

        <div className="mt-5 flex items-center gap-3">
          <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-line">
            {room.image && (
              <Image
                src={room.image}
                alt={room.name}
                fill
                sizes="56px"
                className="object-cover"
              />
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-brand-dark">
              {room.name}
            </p>
            <p className="text-xs text-muted">
              {isReserve ? "Reservation · " : ""}
              {room.meta}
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
          <p className="text-sm font-semibold text-brand-dark">{totalLabel}</p>
          <p className="font-cormorant text-2xl text-brand-dark">
            {formatTaka(total)}
          </p>
        </div>

        {isReserve && showTaxes && (
          <p className="mt-3 text-[11px] leading-4 text-muted">
            Balance of {formatTaka(pricing.balanceDue)} (incl. VAT) is due at
            check-in.
          </p>
        )}

        {isDetailsStep && (
          <p className="mt-3 text-[11px] text-muted">
            VAT and service charge are added at review.
          </p>
        )}
      </div>
    </aside>
  );
}

function BookingReviewStep({
  draft,
  pricing,
  isSubmitting,
  onContinue,
}: ReviewStepProps) {
  const [agreed, setAgreed] = useState(false);
  const { room, payload } = draft;
  const { isReserve } = pricing;

  const stayDetails = [
    {
      label: "Booking type",
      value: isReserve
        ? `Reservation · pay ${RESERVE_PERCENT}% now`
        : "Full booking",
    },
    {
      label: "Dates",
      value: formatStayRange(payload.checkIn, payload.checkOut),
    },
    {
      label: "Check-in / out",
      value: `From ${CHECK_IN_TIME}, until ${CHECK_OUT_TIME}`,
    },
    {
      label: "Guests",
      value: describeGuests(payload.adults, payload.children),
    },
    { label: "Room", value: `${room.name} · ${room.meta}` },
  ];

  const reserveRows = [
    {
      label: `Pay now (${RESERVE_PERCENT}% + VAT)`,
      value: formatTaka(pricing.total),
    },
    {
      label: "Balance due at check-in",
      value: formatTaka(pricing.balanceDue),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <Animation className={BOOKING_CARD_CLASS}>
        <div className="flex items-center justify-between">
          <h2 className="font-cormorant text-2xl text-brand">Your stay</h2>

          <Link
            href={ROUTES.BUNGALOWS}
            className="text-xs font-semibold uppercase tracking-[1.5px] text-accent-dark underline underline-offset-4"
          >
            Change
          </Link>
        </div>

        <dl className="mt-5 divide-y divide-line-light">
          {stayDetails.map((detail) => (
            <div
              key={detail.label}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6"
            >
              <dt className="text-sm text-muted sm:w-40 sm:shrink-0">
                {detail.label}
              </dt>
              <dd className="text-sm text-brand-dark">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </Animation>

      {isReserve && (
        <Animation delay={100} className={BOOKING_CARD_CLASS}>
          <h2 className="font-cormorant text-2xl text-brand">
            How your reservation works
          </h2>

          <p className="mt-3 text-sm leading-6 text-muted">
            Pay {RESERVE_PERCENT}% of the room price now to hold your room. VAT
            is added on top of this amount. You pay the remaining balance at
            check-in.
          </p>

          <dl className="mt-4 divide-y divide-line-light">
            {reserveRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-6 py-3"
              >
                <dt className="text-sm text-muted">{row.label}</dt>
                <dd className="text-sm font-semibold text-brand-dark">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </Animation>
      )}

      <Animation delay={150} className={BOOKING_CARD_CLASS}>
        <h2 className="font-cormorant text-2xl text-brand">
          Cancellation policy
        </h2>

        <p className="mt-3 text-sm leading-6 text-muted">
          [Cancellation and refund policy from the client]
        </p>

        <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-brand-dark">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-brand"
          />
          <span>I agree to the booking terms and cancellation policy.</span>
        </label>
      </Animation>

      <Animation delay={200} className="flex justify-center sm:justify-end">
        <button
          type="button"
          disabled={!agreed || isSubmitting}
          onClick={onContinue}
          className={cx(
            BOOKING_PRIMARY_BUTTON,
            "flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50",
            isSubmitting
              ? "disabled:cursor-wait"
              : "disabled:cursor-not-allowed",
          )}
        >
          {isSubmitting && <LoadingSpinner size={16} className="border-2" />}
          {isSubmitting ? "Please wait…" : "Continue to your details"}
        </button>
      </Animation>
    </div>
  );
}

function BookingDetailsStep({
  isSubmitting,
  onLoggedIn,
}: BookingDetailsStepProps) {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);

  if (token) {
    return (
      <Animation className={BOOKING_CARD_CLASS}>
        <h2 className="font-cormorant text-2xl text-brand">You’re logged in</h2>

        <p className="mt-3 text-sm leading-6 text-muted">
          Continuing as {user?.fullName || user?.email}.
        </p>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={onLoggedIn}
          className={`${BOOKING_PRIMARY_BUTTON} mt-6 w-full`}
        >
          {isSubmitting ? "Please wait…" : "Continue to payment"}
        </button>
      </Animation>
    );
  }

  return (
    <Animation className={BOOKING_CARD_CLASS}>
      <h2 className="font-cormorant text-2xl text-brand">Log in</h2>

      <p className="mt-3 text-sm leading-6 text-muted">
        Log in to complete your booking. Your booking is saved to My Account and
        earns loyalty points.
      </p>

      <p className="mt-3 text-xs text-muted">Fields marked * are required.</p>

      <div className="mt-5">
        <LoginForm onSuccess={onLoggedIn} submitLabel="Log in and continue" />
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        New here? You’ll need an account to book.&nbsp;
        <Link
          href={ROUTES.SIGNUP}
          className="font-semibold text-brand-dark underline underline-offset-4 transition-colors hover:text-accent-dark"
        >
          Create an account
        </Link>
      </p>
    </Animation>
  );
}

function BookingPaymentStep({
  total,
  bookingId,
  balanceDue,
}: PaymentStepProps) {
  const [method, setMethod] = useState<string>(PAYMENT_METHODS[0].id);
  const initPayment = useInitPaymentMutation();

  const isPaying = initPayment.isPending || initPayment.isSuccess;

  const handlePay = () => {
    if (!bookingId) {
      toast.error("Booking not found. Please go back and try again.");
      return;
    }

    initPayment.mutate(
      { bookingId },
      {
        onSuccess: (response) => {
          window.location.href = response.data.gatewayUrl;
        },
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <Animation>
        <fieldset className={BOOKING_CARD_CLASS}>
          <legend className="sr-only">Payment method</legend>

          <h2 className="font-cormorant text-2xl text-brand">
            How would you like to pay?
          </h2>

          {balanceDue > 0 && (
            <p className="mt-3 text-sm leading-6 text-muted">
              You’re paying {RESERVE_PERCENT}% now ({formatTaka(total)} incl.
              VAT) to reserve your room. The remaining {formatTaka(balanceDue)}{" "}
              is due at check-in.
            </p>
          )}

          <div className="mt-5 flex flex-col gap-3">
            {PAYMENT_METHODS.map((item) => {
              const selected = item.id === method;

              return (
                <label
                  key={item.id}
                  className={cx(
                    "flex cursor-pointer flex-col gap-2 rounded-md border p-4 transition-colors",
                    selected
                      ? "border-brand-dark bg-[#F8F5EE]"
                      : "border-line bg-white hover:border-brand-dark/60",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={item.id}
                      checked={selected}
                      onChange={() => setMethod(item.id)}
                      className="size-4 shrink-0 cursor-pointer accent-brand-dark"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="text-md font-semibold text-brand-dark">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted">{item.description}</p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="h-8 w-14 shrink-0 rounded bg-surface"
                    />
                  </div>

                  {selected && item.isWallet && (
                    <p className="pl-7 text-xs text-muted">
                      You’ll be taken to {item.name} to approve&nbsp;
                      {formatTaka(total)}, then brought back here.
                    </p>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>
      </Animation>

      <Animation
        delay={100}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="max-w-sm text-xs text-muted">
          Payments are processed securely by [payment gateway]. We never store
          your card details.
        </p>

        <button
          type="button"
          disabled={isPaying}
          onClick={handlePay}
          className={cx(
            BOOKING_PRIMARY_BUTTON,
            "flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-wait",
          )}
        >
          {isPaying && <LoadingSpinner size={16} className="border-2" />}
          {isPaying ? "Please wait…" : `Pay ${formatTaka(total)}`}
        </button>
      </Animation>
    </div>
  );
}

export default function BookingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const token = useAuthStore((state) => state.token);
  const draft = useBookingDraftStore((state) => state.draft);
  const isCreated = useBookingDraftStore((state) => state.isCreated);
  const markCreated = useBookingDraftStore((state) => state.markCreated);
  const bookingId = useBookingDraftStore((state) => state.bookingId);
  const hydrated = useBookingDraftHydrated();
  const createBooking = useCreateBookingMutation();

  useEffect(() => {
    if (hydrated && !draft) router.replace(ROUTES.BUNGALOWS);
  }, [hydrated, draft, router]);

  if (!hydrated || !draft) return null;

  const pricing = buildPricing(
    draft.room.pricePerNight,
    getNights(draft.payload.checkIn, draft.payload.checkOut),
    !!draft.payload.isReserve,
  );

  const createAndOpenPayment = () => {
    if (isCreated && bookingId) {
      setStep(2);
      return;
    }

    createBooking.mutate(draft.payload, {
      onSuccess: (response) => {
        markCreated(response.data._id);
        setStep(2);
      },
      onError: (error) => toast.error(error.message),
    });
  };

  const handleReviewContinue = () => {
    if (token) {
      createAndOpenPayment();
      return;
    }
    setStep(1);
  };

  const copy = BOOKING_STEP_COPY[step];

  return (
    <section className="w-full bg-surface px-6 py-12 md:px-16 md:py-16">
      <Toaster />

      <div className="mx-auto max-w-275">
        {step === 0 ? (
          <Link href={ROUTES.BUNGALOWS} className={BOOKING_BACK_LINK_CLASS}>
            <ArrowLeftIcon className="size-3.5" />
            Back to rooms
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setStep(0)}
            className={BOOKING_BACK_LINK_CLASS}
          >
            <ArrowLeftIcon className="size-3.5" />
            Back to review
          </button>
        )}

        <Animation>
          <h1 className="mt-6 font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
            {copy.title}
          </h1>

          <p className="mt-3 max-w-xl text-md leading-6 text-muted">
            {copy.subtitle}
          </p>
        </Animation>

        <BookingStepper currentStep={step} />

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="min-w-0 flex-1">
            {step === 0 && (
              <BookingReviewStep
                draft={draft}
                pricing={pricing}
                isSubmitting={createBooking.isPending}
                onContinue={handleReviewContinue}
              />
            )}

            {step === 1 && (
              <BookingDetailsStep
                isSubmitting={createBooking.isPending}
                onLoggedIn={createAndOpenPayment}
              />
            )}

            {step === 2 && (
              <BookingPaymentStep
                total={pricing.total}
                bookingId={bookingId}
                balanceDue={pricing.balanceDue}
              />
            )}
          </div>

          <BookingSummary draft={draft} pricing={pricing} step={step} />
        </div>
      </div>
    </section>
  );
}
