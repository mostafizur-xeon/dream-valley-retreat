"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import cx from "classnames";
import { Toaster, toast } from "@/components/shared/toaster/Toaster";
import { StarIcon } from "@/components/shared/ui/Icons";
import { ROUTES } from "@/constant/routes";
import {
  BOOKING_STATUS,
  LOCALE,
  RATING_LABELS,
  REVIEW_MAX_LENGTH,
  STATUS_LABEL,
} from "@/constant/constant";
import {
  ACCOUNT_LINK_CLASS,
  ACCOUNT_PRIMARY_BUTTON,
  ACCOUNT_SECONDARY_BUTTON,
  STATUS_CLASS,
} from "@/constant/styles";
import { useAuthHydrated, useAuthStore } from "@/store/authStore";
import {
  useBookingDraftHydrated,
  useBookingDraftStore,
} from "@/store/bookingDraftStore";
import { useBookingSearchStore } from "@/store/bookingSearchStore";
import {
  useLoyaltyPointsQuery,
  useMyBookingsQuery,
  useSubmitReviewMutation,
} from "@/queries/booking";
import { downloadInvoice } from "@/services/booking";
import { logoutUser } from "@/services/auth";
import type {
  AccountModalProps,
  LocalRating,
  LogoutModalProps,
  MyBookingsTab,
  RateStayModalProps,
  Stay,
  StayRowProps,
} from "@/types/types";
import { clearAuthCookie } from "@/utils/auth-cookie";
import { formatTaka } from "@/utils/booking";
import { buildStays, saveBlob } from "@/utils/account";

type RateModalProps = RateStayModalProps & { isSubmitting?: boolean };

function Modal({ title, onClose, children, className }: AccountModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-100 flex items-end justify-center bg-black/50 p-0 md:items-center md:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className={cx(
          "max-h-[92dvh] w-full overflow-y-auto rounded-t-xl bg-white px-5 pb-6 pt-6 text-brand-dark shadow-[0_8px_30px_rgba(0,0,0,0.18)] outline-none md:rounded-md md:px-8 md:pb-8 md:pt-7",
          className,
        )}
      >
        <h2
          id={titleId}
          className="font-cormorant text-[28px] font-normal leading-tight tracking-[0.01em]"
        >
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}

function RateStayModal({
  stay,
  isSubmitting = false,
  onClose,
  onSubmit,
}: RateModalProps) {
  const reviewId = useId();
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  return (
    <Modal
      title="Rate your stay"
      onClose={isSubmitting ? () => {} : onClose}
      className="md:w-125"
    >
      <p className="mt-2 text-xs text-muted">
        {stay.roomName} · {stay.dates}
      </p>

      <p className="mt-6 text-xs font-semibold">Your rating</p>

      <div role="group" aria-label="Your rating" className="mt-3 flex gap-2">
        {[1, 2, 3, 4, 5].map((value) => {
          const filled = value <= rating;

          return (
            <button
              key={value}
              type="button"
              disabled={isSubmitting}
              aria-label={`${value} ${value === 1 ? "star" : "stars"}`}
              aria-pressed={rating === value}
              onClick={() => setRating(value)}
              className={cx(
                "flex size-10 cursor-pointer items-center justify-center rounded-md border transition-colors disabled:cursor-not-allowed",
                filled
                  ? "border-brand-dark bg-brand-dark text-accent"
                  : "border-line bg-white text-brand-dark hover:bg-surface",
              )}
            >
              <StarIcon
                className="size-5"
                fill={filled ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinejoin="round"
              />
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 text-xs text-muted">
        {rating > 0
          ? `${rating} out of 5 — ${RATING_LABELS[rating]}`
          : "Select a rating"}
      </p>

      <label htmlFor={reviewId} className="mt-5 block text-xs font-semibold">
        Your review (optional)
      </label>

      <textarea
        id={reviewId}
        value={review}
        disabled={isSubmitting}
        maxLength={REVIEW_MAX_LENGTH}
        onChange={(event) => setReview(event.target.value)}
        placeholder="What did you enjoy? What could be better?"
        className="mt-2 h-32 w-full resize-none rounded-md border border-line bg-white p-3 text-md text-brand-dark outline-none transition placeholder:text-muted-placeholder focus:border-brand focus:ring-1 focus:ring-brand/20 disabled:opacity-60"
      />

      <p className="mt-2 text-[11px] text-muted">
        Shown on our website with your first name.
      </p>

      <footer className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onClose}
          className={ACCOUNT_SECONDARY_BUTTON}
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={rating === 0 || isSubmitting}
          onClick={() => onSubmit(rating, review.trim())}
          className={ACCOUNT_PRIMARY_BUTTON}
        >
          {isSubmitting ? "Submitting…" : "Submit rating"}
        </button>
      </footer>
    </Modal>
  );
}

function LogoutModal({ isLoggingOut, onStay, onConfirm }: LogoutModalProps) {
  return (
    <Modal
      title="Log out now?"
      onClose={isLoggingOut ? () => {} : onStay}
      className="md:w-110"
    >
      <p className="mt-3 text-md leading-6 text-muted">
        You have a booking in progress. If you log out, the dates and room you
        chose will be lost.
      </p>

      <footer className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          disabled={isLoggingOut}
          onClick={onStay}
          className={ACCOUNT_SECONDARY_BUTTON}
        >
          Stay
        </button>
        <button
          type="button"
          disabled={isLoggingOut}
          onClick={onConfirm}
          className={ACCOUNT_PRIMARY_BUTTON}
        >
          {isLoggingOut ? "Logging out…" : "Log out"}
        </button>
      </footer>
    </Modal>
  );
}

function StayRow({
  stay,
  isDownloading,
  onRate,
  onDownloadInvoice,
}: StayRowProps) {
  const isConfirmed = stay.status === BOOKING_STATUS.CONFIRMED;
  const isCompleted = stay.status === BOOKING_STATUS.COMPLETED;
  const isCancelled = stay.status === BOOKING_STATUS.CANCELLED;
  const rating = stay.rating || 0;

  return (
    <li className="flex flex-col gap-4 border-b border-line-light px-5 py-4 last:border-b-0 md:flex-row md:items-center">
      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-sm bg-line">
        <Image
          src={stay.image}
          alt={stay.roomName}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-cormorant text-xl leading-tight text-brand-dark">
          {stay.roomName}
        </p>
        <p className="mt-0.5 text-xs text-brand-dark">
          {stay.dates} · {stay.guests}
        </p>
        <p className="mt-0.5 text-[11px] text-muted">
          Booking {stay.bookingRef}
          {stay.invoiceNumber && ` · Invoice ${stay.invoiceNumber}`}
          {" · "}
          {formatTaka(stay.amount)}
          {stay.isReserve && " · Reservation"}
        </p>
        {stay.review && (
          <p className="mt-1 truncate text-[11px] italic text-muted">
            “{stay.review}”
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 md:justify-end">
        <span
          className={cx(
            "rounded-full px-3 py-1 text-[11px] font-medium",
            STATUS_CLASS[stay.status],
          )}
        >
          {STATUS_LABEL[stay.status]}
        </span>

        {(isConfirmed || isCancelled) && (
          <a href="#" className={ACCOUNT_LINK_CLASS}>
            View
          </a>
        )}

        {stay.invoiceNumber && (
          <button
            type="button"
            title={stay.invoiceNumber}
            disabled={isDownloading}
            onClick={() => onDownloadInvoice(stay)}
            className={cx(
              ACCOUNT_LINK_CLASS,
              "cursor-pointer disabled:cursor-wait disabled:opacity-60",
            )}
          >
            {isDownloading ? "Downloading…" : "VAT invoice"}
          </button>
        )}

        {isCompleted &&
          (rating > 0 ? (
            <span
              className="text-xs text-muted"
              aria-label={`You rated this stay ${rating} out of 5`}
            >
              Rated {rating} / 5
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onRate(stay)}
              className="cursor-pointer rounded-sm bg-accent px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-dark transition-transform duration-200 hover:scale-105"
            >
              Rate your stay
            </button>
          ))}
      </div>
    </li>
  );
}

export default function MyAccountPage() {
  const router = useRouter();
  const hydrated = useAuthHydrated();
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const draftHydrated = useBookingDraftHydrated();
  const draft = useBookingDraftStore((state) => state.draft);
  const isCreated = useBookingDraftStore((state) => state.isCreated);
  const clearDraft = useBookingDraftStore((state) => state.clearDraft);
  const hasPendingDraft = draftHydrated && !!draft && !isCreated;

  const [tab, setTab] = useState<MyBookingsTab>("upcoming");
  const [ratings, setRatings] = useState<Record<string, LocalRating>>({});
  const [ratingStay, setRatingStay] = useState<Stay | null>(null);
  const [showLogout, setShowLogout] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [downloadingCode, setDownloadingCode] = useState<string | null>(null);

  const submitReview = useSubmitReviewMutation();

  const queryEnabled = hydrated && !!token && !isLoggingOut;

  const upcomingQuery = useMyBookingsQuery({
    tab: "upcoming",
    enabled: queryEnabled,
    userId: user?._id,
  });
  const pastQuery = useMyBookingsQuery({
    tab: "past",
    enabled: queryEnabled,
    userId: user?._id,
  });
  const loyaltyQuery = useLoyaltyPointsQuery({
    enabled: queryEnabled,
    userId: user?._id,
  });

  const loyaltyPoints = loyaltyQuery.data?.loyaltyPoints || 0;
  const activeQuery = tab === "upcoming" ? upcomingQuery : pastQuery;
  const { isPending, isError, refetch, isRefetching } = activeQuery;

  useEffect(() => {
    if (hydrated && !token && !isLoggingOut) router.replace(ROUTES.LOGIN);
  }, [hydrated, token, isLoggingOut, router]);

  const upcoming = useMemo(
    () => buildStays(upcomingQuery.data, "upcoming", ratings),
    [upcomingQuery.data, ratings],
  );
  const past = useMemo(
    () => buildStays(pastQuery.data, "past", ratings),
    [pastQuery.data, ratings],
  );

  if (!hydrated || !token) return null;

  const visibleStays = tab === "upcoming" ? upcoming : past;
  const customerName =
    upcomingQuery.data?.customerName || pastQuery.data?.customerName;

  const tabs: {
    id: MyBookingsTab;
    label: string;
    count: number;
    loaded: boolean;
  }[] = [
    {
      id: "upcoming",
      label: "Upcoming",
      count: upcoming.length,
      loaded: !!upcomingQuery.data,
    },
    {
      id: "past",
      label: "Past stays",
      count: past.length,
      loaded: !!pastQuery.data,
    },
  ];

  const performLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      try {
        await logoutUser();
      } catch {}

      await clearAuthCookie();
      logout();
      clearDraft();
      useBookingSearchStore.getState().resetSearch();
      router.replace(ROUTES.HOME);
      router.refresh();
    } catch {
      setIsLoggingOut(false);
      setShowLogout(false);
      toast.error("Couldn't log out. Please try again.");
    }
  };

  const handleLogoutClick = () => {
    if (hasPendingDraft) {
      setShowLogout(true);
      return;
    }
    performLogout();
  };

  const handleDownloadInvoice = async (stay: Stay) => {
    if (downloadingCode) return;
    setDownloadingCode(stay.bookingRef);

    try {
      const blob = await downloadInvoice(stay.bookingRef);
      saveBlob(blob, `${stay.invoiceNumber || stay.bookingRef}.pdf`);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Couldn't download the invoice. Please try again.",
      );
    } finally {
      setDownloadingCode(null);
    }
  };

  const handleRatingSubmit = (rating: number, review: string) => {
    if (!ratingStay || submitReview.isPending) return;

    const stay = ratingStay;

    submitReview.mutate(
      {
        bookingId: stay.id,
        roomTypeId: stay.roomTypeIds,
        rating,
        ...(review ? { comment: review } : {}),
      },
      {
        onSuccess: () => {
          setRatings((current) => ({
            ...current,
            [stay.id]: { rating, review: review || undefined },
          }));
          setRatingStay(null);
          toast.success("Thanks for your rating");
        },
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <section className="w-full bg-surface px-6 py-12 md:px-16 md:py-16">
      <Toaster />

      <div className="mx-auto max-w-275">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
              My Account
            </h1>
            <p className="mt-2 text-md text-muted">
              Hello, {user?.fullName || customerName || user?.email}
            </p>
          </div>

          <button
            type="button"
            disabled={isLoggingOut}
            onClick={handleLogoutClick}
            className="cursor-pointer rounded-md border border-brand-dark bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-[1px] text-brand-dark transition-colors duration-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            Log out
          </button>
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-start">
          <aside className="w-full rounded-md bg-brand p-6 text-white lg:w-72 lg:shrink-0">
            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-accent">
              Loyalty points
            </p>
            <p className="mt-3 font-cormorant text-5xl font-light leading-none">
              {loyaltyPoints.toLocaleString(LOCALE)} points
            </p>
            <p className="mt-4 text-xs leading-5 text-white/70">
              Earned on your bookings.
            </p>
          </aside>

          <div className="min-w-0 flex-1 overflow-hidden rounded-md bg-white shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
            <div
              role="tablist"
              aria-label="Your bookings"
              className="flex gap-6 border-b border-line-light px-5"
            >
              {tabs.map((item) => {
                const active = item.id === tab;

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={active}
                    aria-controls={`panel-${item.id}`}
                    onClick={() => setTab(item.id)}
                    className={cx(
                      "cursor-pointer border-b-2 py-4 text-sm transition-colors",
                      active
                        ? "border-accent-dark font-medium text-brand-dark"
                        : "border-transparent text-brand-dark/60 hover:text-brand-dark",
                    )}
                  >
                    {item.label}
                    {item.loaded && (
                      <sup className="ml-1 text-[10px]">{item.count}</sup>
                    )}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${tab}`}
              aria-labelledby={`tab-${tab}`}
              aria-busy={isPending}
            >
              {isPending ? (
                <p className="px-5 py-10 text-center text-md text-muted">
                  Loading your bookings…
                </p>
              ) : isError ? (
                <div className="px-5 py-10 text-center">
                  <p className="text-md text-muted">
                    We couldn’t load your bookings.
                  </p>
                  <button
                    type="button"
                    disabled={isRefetching}
                    onClick={() => refetch()}
                    className={cx(ACCOUNT_SECONDARY_BUTTON, "mt-4")}
                  >
                    {isRefetching ? "Retrying…" : "Try again"}
                  </button>
                </div>
              ) : visibleStays.length > 0 ? (
                <ul>
                  {visibleStays.map((stay) => (
                    <StayRow
                      key={stay.id}
                      stay={stay}
                      isDownloading={downloadingCode === stay.bookingRef}
                      onRate={setRatingStay}
                      onDownloadInvoice={handleDownloadInvoice}
                    />
                  ))}
                </ul>
              ) : (
                <div className="px-5 py-10 text-center">
                  <p className="text-md text-muted">
                    {tab === "upcoming"
                      ? "You have no upcoming stays."
                      : "You have no past stays yet."}
                  </p>
                  <Link
                    href={ROUTES.BUNGALOWS}
                    className="mt-3 inline-block text-xs font-semibold uppercase tracking-[1.5px] text-accent-dark underline underline-offset-4"
                  >
                    Browse bungalows
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {ratingStay && (
        <RateStayModal
          stay={ratingStay}
          isSubmitting={submitReview.isPending}
          onClose={() => setRatingStay(null)}
          onSubmit={handleRatingSubmit}
        />
      )}

      {showLogout && (
        <LogoutModal
          isLoggingOut={isLoggingOut}
          onStay={() => setShowLogout(false)}
          onConfirm={performLogout}
        />
      )}
    </section>
  );
}
