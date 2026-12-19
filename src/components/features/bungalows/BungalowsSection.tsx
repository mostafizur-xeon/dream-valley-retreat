"use client";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import cx from "classnames";
import type { DateRange } from "@daypicker/react";
import { useBookingSearch } from "@/store/bookingSearchStore";
import { useBookingDraftStore } from "@/store/bookingDraftStore";
import { useRoomAvailabilityQuery, useRoomsQuery } from "@/queries/room";
import {
  buildBungalowGroups,
  filterRooms,
  fitsGuests,
  formatField,
  startOfDay,
  toISODate,
} from "@/utils/booking";
import {
  CURRENCY_SYMBOL,
  DATE_FIELD,
  DEFAULT_GUESTS,
  LOCALE,
  MAX_ADULTS,
  MAX_CHILDREN,
  MIN_ADULTS,
} from "@/constant/constant";
import {
  BUNGALOW_ACTION_BASE,
  ROOM_ACTION_BASE,
  STEP_BUTTON,
} from "@/constant/styles";
import type {
  AvailabilityStatus,
  BaseStatus,
  BungalowCardProps,
  DateField,
  RoomCardProps,
} from "@/types/types";
import DateRangePicker, {
  loadDayPicker,
} from "@/components/shared/form/DateRangePicker";
import Animation from "@/components/shared/ui/Animation";
import LoadingSpinner from "@/components/shared/ui/LoadingSpinner";
import {
  CloseIcon,
  MinusIcon,
  PlusIcon,
  StarIcon,
} from "@/components/shared/ui/Icons";

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

function Rating({ value, className }: { value: number; className?: string }) {
  const hasRating = value > 0;

  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 whitespace-nowrap align-middle",
        className,
      )}
      aria-label={
        hasRating ? `Rated ${value.toFixed(1)} out of 5` : "No reviews yet"
      }
    >
      <StarIcon
        className={cx(
          "size-3.5",
          hasRating ? "text-accent-dark" : "text-muted-placeholder",
        )}
      />
      {hasRating ? value.toFixed(1) : 0}
    </span>
  );
}

const statusMessage = (
  status: AvailabilityStatus,
  bookedRooms: number,
  totalRooms: number,
) => {
  switch (status) {
    case "loading":
      return "Checking availability…";
    case "error":
      return "Could not check availability. Please try again.";
    case "available":
      return "Available for your dates.";
    case "unavailable":
      return bookedRooms >= totalRooms
        ? "Fully booked for your dates."
        : `Not available for your dates: ${bookedRooms} of ${totalRooms} rooms already booked. You can still book the available rooms below.`;
    default:
      return "Select dates to see availability.";
  }
};

type Bungalow = ReturnType<typeof buildBungalowGroups>[number];
type BungalowRoom = Bungalow["rooms"][number];

type Selection =
  | { kind: "room"; room: BungalowRoom; isReserve: boolean }
  | { kind: "bungalow"; bungalow: Bungalow; isReserve: boolean };

type BookRoomModalRoom = {
  id: string;
  name: string;
  meta: string;
  pricePerNight: number;
  image?: string;
  maxGuests: number;
  isEntireBungalow?: boolean;
};

type BookingDetails = {
  checkIn: Date;
  checkOut: Date;
  adults: number;
  children: number;
};

type BookRoomModalProps = {
  room: BookRoomModalRoom;
  confirmLabel: string;
  isSubmitting?: boolean;
  onClose: () => void;
  onContinue: (details: BookingDetails) => void;
};

const dateButtonClass = (active: boolean, filled: boolean) =>
  cx(
    "flex h-10 w-full cursor-pointer items-center rounded-md border bg-white px-3 text-left text-md transition-colors",
    {
      "border-[#27332D] ring-1 ring-[#27332D]": active,
      "border-[#A9A294]": !active && filled,
      "border-[#C9C3B8]": !active && !filled,
      "text-[#27332D]": filled,
      "text-[#7B817C]": !filled,
    },
  );

function GuestRow({
  label,
  hint,
  required,
  value,
  min,
  max,
  canIncrease,
  onChange,
}: {
  label: string;
  hint: string;
  required?: boolean;
  value: number;
  min: number;
  max: number;
  canIncrease: boolean;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-4">
      <div>
        <p className="text-[13px] font-medium">
          {label}
          {required && <span className="ml-1 text-[#B4532A]">*</span>}
        </p>
        <p className="text-[11px] text-muted">{hint}</p>
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label={`Decrease ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className={STEP_BUTTON}
        >
          <MinusIcon className="size-4" />
        </button>
        <span className="w-5 text-center text-[15px]" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          aria-label={`Increase ${label.toLowerCase()}`}
          disabled={value >= max || !canIncrease}
          onClick={() => onChange(value + 1)}
          className={STEP_BUTTON}
        >
          <PlusIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}

function BookRoomModal({
  room,
  confirmLabel,
  isSubmitting = false,
  onClose,
  onContinue,
}: BookRoomModalProps) {
  const { range, setRange, guests, setGuests } = useBookingSearch();
  const titleId = useId();
  const checkInId = useId();
  const checkOutId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const pickerFieldRef = useRef<DateField | null>(null);
  const submittingRef = useRef(isSubmitting);

  const [stay, setStay] = useState<DateRange | undefined>(range);
  const [pickerField, setPickerField] = useState<DateField | null>(null);
  const [today] = useState(() => startOfDay(new Date()));
  const [adults, setAdults] = useState(() => (guests || DEFAULT_GUESTS).adults);
  const [children, setChildren] = useState(
    () => (guests || DEFAULT_GUESTS).children,
  );

  const checkInDate = stay?.from;
  const checkOutDate = stay?.to;
  const totalGuests = adults + children;
  const canAddGuest = totalGuests < room.maxGuests;

  const datesValid =
    !!checkInDate &&
    !!checkOutDate &&
    checkInDate.getTime() >= today.getTime() &&
    checkOutDate.getTime() > checkInDate.getTime();
  const guestsValid = adults >= MIN_ADULTS && totalGuests <= room.maxGuests;
  const canContinue = datesValid && guestsValid;

  useEffect(() => {
    onCloseRef.current = onClose;
    pickerFieldRef.current = pickerField;
    submittingRef.current = isSubmitting;
  });

  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || submittingRef.current) return;
      if (pickerFieldRef.current) {
        setPickerField(null);
        return;
      }
      onCloseRef.current();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const openPicker = (field: DateField) => () => setPickerField(field);

  const handleContinue = () => {
    if (!canContinue || isSubmitting || !checkInDate || !checkOutDate) return;
    setRange({ from: checkInDate, to: checkOutDate });
    setGuests({ adults, children });
    onContinue({
      checkIn: checkInDate,
      checkOut: checkOutDate,
      adults,
      children,
    });
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-end justify-center bg-black/50 p-0 md:items-center md:p-6"
      onClick={isSubmitting ? undefined : onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-busy={isSubmitting}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[92dvh] w-full flex-col overflow-y-auto rounded-t-xl bg-white px-5 pb-6 pt-6 text-brand-dark shadow-[0_8px_30px_rgba(0,0,0,0.18)] outline-none md:w-125 md:rounded-md md:px-8 md:pb-8 md:pt-7"
      >
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A5C24]">
              {room.isEntireBungalow
                ? "Book entire bungalow"
                : "Book this room"}
            </p>
            <h2
              id={titleId}
              className="font-cormorant text-[28px] font-normal leading-tight tracking-[0.01em]"
            >
              Add your dates and guests
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close"
            disabled={isSubmitting}
            onClick={onClose}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-brand-dark transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CloseIcon className="size-4" />
          </button>
        </header>

        <div className="mt-5 flex items-center gap-4 rounded-md bg-[#F8F5EE] p-2.5 pr-4">
          {room.image && (
            <Image
              src={room.image}
              alt={room.name}
              width={120}
              height={90}
              className="h-18 w-24 shrink-0 rounded-sm object-cover"
            />
          )}
          <div className="min-w-0">
            <p className="truncate font-cormorant text-[18px] leading-snug">
              {room.name}
            </p>
            <p className="text-[12px] text-muted">{room.meta}</p>
            <p className="mt-0.5 text-[13px] font-semibold">
              From {CURRENCY_SYMBOL}
              {room.pricePerNight.toLocaleString("en-US")} / night
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={checkInId} className="text-[13px] font-medium">
              Check-in <span className="text-[#B4532A]">*</span>
            </label>
            <button
              id={checkInId}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={pickerField === DATE_FIELD.CHECK_IN}
              onClick={openPicker(DATE_FIELD.CHECK_IN)}
              onPointerEnter={loadDayPicker}
              onFocus={loadDayPicker}
              className={dateButtonClass(
                pickerField === DATE_FIELD.CHECK_IN,
                !!checkInDate,
              )}
            >
              {formatField(checkInDate)}
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={checkOutId} className="text-[13px] font-medium">
              Check-out <span className="text-[#B4532A]">*</span>
            </label>
            <button
              id={checkOutId}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={pickerField === DATE_FIELD.CHECK_OUT}
              onClick={openPicker(DATE_FIELD.CHECK_OUT)}
              onPointerEnter={loadDayPicker}
              onFocus={loadDayPicker}
              className={dateButtonClass(
                pickerField === DATE_FIELD.CHECK_OUT,
                !!checkOutDate,
              )}
            >
              {formatField(checkOutDate)}
            </button>
          </div>
        </div>

        <div className="mt-5 divide-y divide-line rounded-md border border-line">
          <GuestRow
            label="Adults"
            hint="Age 13+"
            required
            value={adults}
            min={MIN_ADULTS}
            max={MAX_ADULTS}
            canIncrease={canAddGuest}
            onChange={setAdults}
          />
          <GuestRow
            label="Children"
            hint="Age 0–12"
            value={children}
            min={0}
            max={MAX_CHILDREN}
            canIncrease={canAddGuest}
            onChange={setChildren}
          />
        </div>

        <p className="mt-3 text-[11px] text-muted">
          Max {room.maxGuests} guests in this&nbsp;
          {room.isEntireBungalow ? "bungalow" : "room"}
        </p>

        <footer className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="cursor-pointer rounded-sm border border-brand-dark bg-white px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-dark transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!canContinue || isSubmitting}
            onClick={handleContinue}
            className={cx(
              "flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors",
              canContinue
                ? "cursor-pointer bg-accent text-brand-dark disabled:cursor-wait"
                : "cursor-not-allowed bg-surface text-muted-placeholder",
            )}
          >
            {isSubmitting && <LoadingSpinner size={14} className="border-2" />}
            {isSubmitting ? "Please wait…" : confirmLabel}
          </button>
        </footer>
      </div>

      {pickerField && (
        <div
          className="fixed inset-0 z-110 flex items-end justify-center bg-black/50 md:items-center md:p-6"
          onClick={(event) => {
            event.stopPropagation();
            setPickerField(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Select your stay dates"
            onClick={(event) => event.stopPropagation()}
            className="w-full md:w-auto"
          >
            <DateRangePicker
              minimumDate={today}
              range={stay}
              field={pickerField}
              onFieldChange={setPickerField}
              onApply={setStay}
              onDone={() => setPickerField(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function BungalowCard({
  name,
  description,
  image,
  totalRooms,
  maxGuests,
  rating,
  price,
  status,
  bookedRooms,
  showActions,
  tooManyGuests,
  isFirst,
  onBook,
}: BungalowCardProps & {
  tooManyGuests: boolean;
  isFirst: boolean;
  onBook: (isReserve: boolean) => void;
}) {
  const canBook = status === "available" && !tooManyGuests;

  return (
    <div className="grid overflow-hidden rounded-md bg-white shadow-[0_4px_16px_rgba(0,0,0,0.06)] lg:grid-cols-[43%_minmax(0,1fr)]">
      <div className="relative min-h-60 w-full bg-line lg:min-h-64">
        {image && (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            loading={isFirst ? "eager" : "lazy"}
            className="object-cover"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-3 p-6 lg:p-8">
        <p className="text-xs font-medium uppercase tracking-[2px] text-accent-dark">
          Bungalow
        </p>
        <h3 className="font-cormorant text-[40px] leading-none text-brand">
          {name}
        </h3>
        <p className="text-md text-muted">{description}</p>

        <p className="text-sm text-brand-dark">
          {totalRooms} {totalRooms === 1 ? "room" : "rooms"} · Up to {maxGuests}
          &nbsp;guests&nbsp;·&nbsp;
          <Rating value={rating} />
        </p>

        <div className="border-t border-line-light pt-3">
          <p className="text-xs text-muted">
            Entire bungalow · all {totalRooms} rooms
          </p>
          <p className="mt-1 font-cormorant text-2xl text-brand-dark">
            From {CURRENCY_SYMBOL} {price.toLocaleString(LOCALE)} / night
          </p>
          <p
            aria-live="polite"
            className={cx(
              "mt-1 text-xs",
              tooManyGuests ||
                status === "unavailable" ||
                status === "error" ||
                status === "idle"
                ? "text-danger"
                : status === "available"
                  ? "text-brand-dark"
                  : "text-muted",
            )}
          >
            {tooManyGuests
              ? `This bungalow sleeps up to ${maxGuests} guests.`
              : statusMessage(status, bookedRooms, totalRooms)}
          </p>
        </div>
        {showActions && (
          <div className="mt-2 flex flex-col gap-3 xl:flex-row">
            <button
              type="button"
              disabled={!canBook}
              onClick={() => onBook(true)}
              className={cx(
                BUNGALOW_ACTION_BASE,
                "w-full whitespace-nowrap border border-brand-dark xl:w-auto",
                canBook ? "cursor-pointer" : "cursor-not-allowed",
              )}
            >
              Reserve Bungalow
            </button>
            <button
              type="button"
              disabled={!canBook}
              onClick={() => onBook(false)}
              className={cx(
                BUNGALOW_ACTION_BASE,
                "w-full whitespace-nowrap bg-accent xl:w-auto",
                canBook ? "cursor-pointer" : "cursor-not-allowed",
              )}
            >
              Book Entire Bungalow
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function RoomCard({ room, status, onBook }: RoomCardProps) {
  const image = room.roomImages[0];
  const canBook = status === "available";
  const noDates = status === "idle";
  const isUnavailable = status === "unavailable" || noDates;

  return (
    <div
      className={cx(
        "flex h-full flex-col overflow-hidden rounded-md bg-white shadow-[0_4px_16px_rgba(0,0,0,0.06)]",
        isUnavailable && "opacity-70",
      )}
    >
      <div className="relative aspect-3/2 w-full shrink-0 bg-line">
        {image && (
          <Image
            src={image}
            alt={room.roomName}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className={cx("object-cover", isUnavailable && "grayscale")}
          />
        )}
        {isUnavailable && (
          <span className="absolute left-3 top-3 rounded bg-brand-dark/90 px-2.5 py-1 text-xs text-white">
            {noDates ? "Select dates" : "Booked"}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <h4
            className={cx(
              "font-cormorant text-xl",
              isUnavailable ? "text-muted" : "text-brand",
            )}
          >
            {room.roomName}
          </h4>
          <span className="rounded-md border border-line px-2.5 py-1 text-md text-brand-dark">
            {capitalize(room.category)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="text-md text-muted">
            {capitalize(room.bedType)} bed · {capitalize(room.view)}
          </p>
          <Rating
            value={room.ratingAvg || 0}
            className="shrink-0 text-sm text-brand-dark"
          />
        </div>

        <p className="mt-auto text-md text-brand-dark">
          <span className="text-sm text-muted">From </span>
          {CURRENCY_SYMBOL}&nbsp;
          {room.pricePerNight.toLocaleString(LOCALE)} / night
        </p>

        {isUnavailable && (
          <p className="text-xs text-danger">
            {noDates ? "Select dates to book" : "Booked for your dates"}
          </p>
        )}

        <div className="mt-1 flex gap-2">
          <button
            type="button"
            disabled={!canBook}
            onClick={() => onBook(room.id, true)}
            className={cx(
              ROOM_ACTION_BASE,
              "border border-brand-dark",
              canBook ? "cursor-pointer" : "cursor-not-allowed",
            )}
          >
            Reserve
          </button>
          <button
            type="button"
            disabled={!canBook}
            onClick={() => onBook(room.id, false)}
            className={cx(
              ROOM_ACTION_BASE,
              "bg-accent",
              canBook ? "cursor-pointer" : "cursor-not-allowed",
            )}
          >
            Book
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BungalowsSection() {
  const router = useRouter();
  const [isNavigating, startNavigation] = useTransition();
  const setDraft = useBookingDraftStore((state) => state.setDraft);
  const { range, guests, filters } = useBookingSearch();
  const { data: rooms, isPending, isError } = useRoomsQuery();

  const checkIn = range?.from ? toISODate(range.from) : null;
  const checkOut = range?.to ? toISODate(range.to) : null;

  const availability = useRoomAvailabilityQuery(checkIn, checkOut);
  const unavailableIds = availability.data;

  const bungalows = useMemo(() => buildBungalowGroups(rooms || []), [rooms]);
  const [selected, setSelected] = useState<Selection | null>(null);

  const base: BaseStatus =
    !checkIn || !checkOut
      ? "idle"
      : availability.isError
        ? "error"
        : unavailableIds
          ? "ready"
          : "loading";
  const isReady = base === "ready";

  const entries = bungalows.map((bungalow) => {
    const bookedRooms = isReady
      ? bungalow.rooms.filter((room) => unavailableIds?.has(room.id)).length
      : 0;
    return { bungalow, bookedRooms };
  });

  const totalRooms = bungalows.reduce(
    (sum, bungalow) => sum + bungalow.rooms.length,
    0,
  );

  const getRoomStatus = (roomId: BungalowRoom["id"]): AvailabilityStatus =>
    isReady
      ? unavailableIds?.has(roomId)
        ? "unavailable"
        : "available"
      : base;

  const handleBookRoom = (roomId: string, isReserve: boolean) => {
    const room = bungalows
      .flatMap((bungalow) => bungalow.rooms)
      .find((r) => r.id === roomId);
    if (!room) return;
    setSelected({ kind: "room", room, isReserve });
  };

  const handleBookBungalow = (bungalow: Bungalow, isReserve: boolean) => {
    setSelected({ kind: "bungalow", bungalow, isReserve });
  };

  const handleContinue = (details: BookingDetails) => {
    if (!selected) return;

    const common = {
      adults: details.adults,
      children: details.children,
      checkIn: toISODate(details.checkIn),
      checkOut: toISODate(details.checkOut),
      isReserve: selected.isReserve,
    };

    if (selected.kind === "room") {
      const { room } = selected;
      setDraft({
        room: {
          id: room.id,
          name: room.roomName,
          meta: `${capitalize(room.bedType)} bed · ${capitalize(room.view)}`,
          pricePerNight: room.pricePerNight,
          image: room.roomImages[0],
          isEntireBungalow: false,
        },
        payload: {
          roomTypeId: room.id,
          isEntireBungalowBook: false,
          ...common,
        },
      });
    } else {
      const { bungalow } = selected;
      setDraft({
        room: {
          id: bungalow.id,
          name: bungalow.name,
          meta: `Entire bungalow · ${bungalow.rooms.length} rooms`,
          pricePerNight: bungalow.totalPrice,
          image: bungalow.image || undefined,
          isEntireBungalow: true,
        },
        payload: {
          roomTypeId: bungalow.rooms[0]?.id || "",
          bungalowId: bungalow.id,
          isEntireBungalowBook: true,
          ...common,
        },
      });
    }

    startNavigation(() => router.push("/bookings"));
  };

  const totalGuests = guests ? guests.adults + guests.children : 0;
  const showEntire = filters.stayType !== "rooms";
  const showRooms = filters.stayType !== "entire";

  return (
    <section
      id="results"
      className="mx-auto w-[calc(100%-2rem)] max-w-275 py-14"
    >
      {selected && (
        <BookRoomModal
          room={
            selected.kind === "room"
              ? {
                  id: selected.room.id,
                  name: selected.room.roomName,
                  meta: `${capitalize(selected.room.bedType)} bed · ${capitalize(selected.room.view)}`,
                  pricePerNight: selected.room.pricePerNight,
                  image: selected.room.roomImages[0],
                  maxGuests: selected.room.maxGuests,
                }
              : {
                  id: selected.bungalow.id,
                  name: selected.bungalow.name,
                  meta: `Entire bungalow · ${selected.bungalow.rooms.length} rooms`,
                  pricePerNight: selected.bungalow.totalPrice,
                  image: selected.bungalow.image || undefined,
                  maxGuests: selected.bungalow.maxGuests,
                  isEntireBungalow: true,
                }
          }
          confirmLabel={
            selected.isReserve ? "Confirm reservation" : "Confirm booking"
          }
          isSubmitting={isNavigating}
          onClose={() => setSelected(null)}
          onContinue={handleContinue}
        />
      )}

      <Animation className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-accent-dark" />
            <p className="text-xs font-medium uppercase tracking-[2px] text-accent-dark">
              Our Bungalows
            </p>
          </div>
          <h2 className="mt-3 font-cormorant text-5xl text-brand">
            All bungalows
          </h2>
        </div>
        <p className="text-sm text-muted">
          {entries.length} bungalows · {totalRooms} rooms · Select dates to
          check availability
        </p>
      </Animation>

      {isPending && (
        <p className="mt-8 text-md text-muted">Loading bungalows…</p>
      )}

      {isError && (
        <p className="mt-8 text-md text-danger">
          Could not load bungalows. Please try again later.
        </p>
      )}

      {entries.length > 0 && (
        <Animation
          delay={100}
          className="mt-6 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center"
        >
          <span className="text-sm text-brand-dark">Jump to:</span>
          <div className="grid grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-3">
            {entries.map(({ bungalow }) => (
              <a
                key={bungalow.id}
                href={`#${bungalow.id}`}
                className="rounded-full border border-brand-dark bg-white px-4 py-1.5 text-center text-sm text-brand-dark transition-colors hover:bg-surface"
              >
                {bungalow.name}
              </a>
            ))}
          </div>
        </Animation>
      )}

      <div className="mt-8 flex flex-col gap-14">
        {entries.map(({ bungalow, bookedRooms }, index) => {
          const bungalowStatus: AvailabilityStatus = !isReady
            ? base
            : bookedRooms === 0
              ? "available"
              : "unavailable";
          const bungalowFits = fitsGuests(bungalow.maxGuests, guests);
          const matchingRooms = filterRooms(bungalow.rooms, filters);
          const visibleRooms = matchingRooms.filter((room) =>
            fitsGuests(room.maxGuests, guests),
          );

          return (
            <div key={bungalow.id} id={bungalow.id} className="scroll-mt-24">
              <Animation>
                <BungalowCard
                  name={bungalow.name}
                  description={bungalow.description}
                  image={bungalow.image}
                  totalRooms={bungalow.rooms.length}
                  maxGuests={bungalow.maxGuests}
                  rating={bungalow.ratingAvg}
                  price={bungalow.totalPrice}
                  status={bungalowStatus}
                  bookedRooms={bookedRooms}
                  showActions={showEntire}
                  tooManyGuests={!bungalowFits}
                  isFirst={index === 0}
                  onBook={(isReserve) =>
                    handleBookBungalow(bungalow, isReserve)
                  }
                />
              </Animation>

              {showRooms && (
                <>
                  <Animation>
                    <h3 className="mt-8 font-cormorant text-2xl text-brand">
                      Rooms in {bungalow.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {showEntire
                        ? "Book a single room, or book the whole bungalow above."
                        : "Book a single room."}
                    </p>
                  </Animation>

                  {visibleRooms.length > 0 ? (
                    <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                      {visibleRooms.map((room, roomIndex) => (
                        <Animation
                          key={room.id}
                          delay={(roomIndex % 4) * 100}
                          className="h-full"
                        >
                          <RoomCard
                            room={room}
                            status={getRoomStatus(room.id)}
                            onBook={handleBookRoom}
                          />
                        </Animation>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-5 text-md text-muted">
                      {matchingRooms.length > 0
                        ? `No single room here fits ${totalGuests} guests.${
                            showEntire && bungalowFits
                              ? " Try booking the entire bungalow above."
                              : ""
                          }`
                        : "No rooms match your filters."}
                    </p>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
