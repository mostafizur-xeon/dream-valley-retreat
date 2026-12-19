import { FALLBACK_IMAGE, LOCALE } from "@/constant/constant";
import type {
  LocalRating,
  MyBooking,
  MyBookingsData,
  MyBookingsTab,
  Stay,
  StayStatus,
} from "@/types/types";
import { describeGuests, formatStayRange, parseISODate } from "@/utils/booking";

export function toStayStatus(
  booking: MyBooking,
  tab: MyBookingsTab,
): StayStatus | null {
  switch (booking.status) {
    case "cancelled":
      return "cancelled";
    case "completed":
      return "completed";
    case "confirmed":
      return tab === "past" ? "completed" : "confirmed";
    default:
      return null;
  }
}

export function toStay(booking: MyBooking, status: StayStatus): Stay {
  const checkIn = booking.checkIn.slice(0, 10);
  const checkOut = booking.checkOut.slice(0, 10);
  return {
    id: booking._id,
    roomName: booking.isEntireBungalowBook
      ? `${booking.bungalowName} (Entire bungalow)`
      : `${booking.bungalowName} · ${booking.roomName}`,
    dates: formatStayRange(checkIn, checkOut),
    guests: describeGuests(booking.adults, booking.children),
    bookingRef: booking.code,
    amount: booking.price.total,
    image: booking.image || FALLBACK_IMAGE,
    status,
    checkIn,
    checkOut,
    isReserve: booking.isReserve,
    invoiceNumber: booking.invoice?.number,
    roomTypeIds: booking.roomTypeId || [],
    rating: booking.review?.rating,
    review: booking.review?.comment,
  };
}

export function buildStays(
  data: MyBookingsData | undefined,
  tab: MyBookingsTab,
  ratings: Record<string, LocalRating>,
): Stay[] {
  if (!data) return [];
  const result: Stay[] = [];
  for (const booking of data.bookings) {
    const status = toStayStatus(booking, tab);
    if (!status) continue;
    const stay = toStay(booking, status);
    result.push({ ...stay, ...ratings[stay.id] });
  }
  return tab === "upcoming"
    ? result.sort((a, b) => a.checkIn.localeCompare(b.checkIn))
    : result.sort((a, b) => b.checkOut.localeCompare(a.checkOut));
}

export function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function formatBookingDay(iso: string) {
  return parseISODate(iso.slice(0, 10)).toLocaleDateString(LOCALE, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
