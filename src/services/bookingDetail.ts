import { getMyBookings } from "./booking";
import { ApiError } from "@/utils/api-error";
import { getNights } from "@/utils/booking";
import type { MyBookingsTab } from "@/types/types";

export type BookingDetail = {
  _id: string;
  code: string;
  status: string;
  isEntireBungalowBook: boolean;
  isReserve: boolean;
  bungalowName: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  image?: string | null;
  price: {
    roomRate: number;
    roomTotal: number;
    vatRate: number;
    vatAmount: number;
    total: number;
    currency: string;
  };
  invoice?: { number?: string } | null;
};

type RawBooking = Partial<Omit<BookingDetail, "price">> & {
  code: string;
  price?: Partial<BookingDetail["price"]>;
};

const TABS: MyBookingsTab[] = ["upcoming", "past"];

function normalize(raw: RawBooking): BookingDetail {
  const checkIn = raw.checkIn || "";
  const checkOut = raw.checkOut || "";
  const nights =
    raw.nights ||
    (checkIn && checkOut
      ? getNights(checkIn.slice(0, 10), checkOut.slice(0, 10))
      : 0);

  const total = raw.price?.total || 0;
  const vatAmount = raw.price?.vatAmount || 0;
  const roomTotal = raw.price?.roomTotal || total - vatAmount;

  return {
    _id: raw._id || "",
    code: raw.code,
    status: raw.status || "",
    isEntireBungalowBook: raw.isEntireBungalowBook || false,
    isReserve: raw.isReserve || false,
    bungalowName: raw.bungalowName || "",
    roomName: raw.roomName || "",
    checkIn,
    checkOut,
    nights,
    adults: raw.adults || 1,
    children: raw.children || 0,
    image: raw.image || null,
    invoice: raw.invoice || null,
    price: {
      roomRate: raw.price?.roomRate || (nights > 0 ? roomTotal / nights : 0),
      roomTotal,
      vatRate: raw.price?.vatRate || 0,
      vatAmount,
      total,
      currency: raw.price?.currency || "BDT",
    },
  };
}

export async function getBookingByCode(code: string) {
  const wanted = code.toUpperCase();

  for (const tab of TABS) {
    const response = await getMyBookings(tab);
    const bookings = (response.data?.bookings || []) as unknown as RawBooking[];
    const found = bookings.find((b) => b.code?.toUpperCase() === wanted);

    if (found) return { ...response, data: normalize(found) };
  }

  throw new ApiError("Booking not found !", 404);
}
