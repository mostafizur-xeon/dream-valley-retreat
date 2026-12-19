import {
  BD_TIME_ZONE,
  CURRENCY_SYMBOL,
  LOCALE,
  MONTHS,
  SERVICE_CHARGE_PERCENT,
  VAT_PERCENT,
  WEEKDAYS,
} from "@/constant/constant";
import type { Room } from "@/types/room";
import type { BungalowGroup, Filters, Guests } from "@/types/types";

export const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const startOfMonth = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), 1);

export const shiftMonth = (d: Date, amount: number) =>
  new Date(d.getFullYear(), d.getMonth() + amount, 1);

export const addDays = (d: Date, amount: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + amount);

export const toISODate = (d: Date) => {
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
};

export const parseISODate = (iso: string) => new Date(`${iso}T00:00:00`);

const diffInDays = (from: Date, to: Date) =>
  Math.round(
    (Date.UTC(to.getFullYear(), to.getMonth(), to.getDate()) -
      Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())) /
      86_400_000,
  );

export const getNights = (checkIn: string, checkOut: string) =>
  Math.max(0, diffInDays(parseISODate(checkIn), parseISODate(checkOut)));

const day = (d: Date) => `${WEEKDAYS[d.getDay()]} ${d.getDate()}`;
const dayMonth = (d: Date) => `${day(d)} ${MONTHS[d.getMonth()]}`;

const formatDay = (iso: string) =>
  parseISODate(iso).toLocaleDateString(LOCALE, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

export const formatField = (d?: Date) => (d ? dayMonth(d) : "Add date");

export const checkInLabel = (d: Date) =>
  `Check-in: ${WEEKDAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;

export const stayLabel = (from: Date, to: Date) => {
  const nights = diffInDays(from, to);
  const sameMonth =
    from.getMonth() === to.getMonth() &&
    from.getFullYear() === to.getFullYear();
  const start = sameMonth ? day(from) : dayMonth(from);
  return `${plural(nights, "night", "nights")} · ${start} – ${dayMonth(to)}`;
};

export const formatStayRange = (checkIn: string, checkOut: string) =>
  `${formatDay(checkIn)} – ${formatDay(checkOut)} · ${plural(
    getNights(checkIn, checkOut),
    "night",
    "nights",
  )}`;

export const formatGuests = (guests: Guests | null) => {
  if (!guests) return "Add guests";
  const { adults, children } = guests;
  const adultsText = plural(adults, "adult", "adults");
  if (children === 0) return adultsText;
  return `${adultsText} · ${plural(children, "child", "children")}`;
};

export const describeGuests = (adults: number, children: number) => {
  const adultsText = plural(adults, "adult", "adults");
  return children > 0
    ? `${adultsText} · ${plural(children, "child", "children")}`
    : adultsText;
};

export const fitsGuests = (maxGuests: number, guests: Guests | null) =>
  !guests || guests.adults + guests.children <= maxGuests;

export const formatTaka = (amount: number) =>
  `${CURRENCY_SYMBOL} ${amount.toLocaleString(LOCALE)}`;

export const calculatePricing = (pricePerNight: number, nights: number) => {
  const subtotal = pricePerNight * nights;
  const vat = Math.round((subtotal * VAT_PERCENT) / 100);
  const serviceCharge = Math.round((subtotal * SERVICE_CHARGE_PERCENT) / 100);

  return {
    nights,
    subtotal,
    vat,
    serviceCharge,
    total: subtotal + vat + serviceCharge,
  };
};

export type BookingPricing = ReturnType<typeof calculatePricing>;

export const countActiveFilters = (filters: Filters) =>
  (filters.stayType !== "any" ? 1 : 0) +
  (filters.roomType !== "all" ? 1 : 0) +
  (filters.views.length > 0 ? 1 : 0) +
  (filters.priceMin !== "" || filters.priceMax !== "" ? 1 : 0) +
  (filters.bedTypes.length > 0 ? 1 : 0);

export const normalizeFilters = (filters: Filters): Filters => {
  const { priceMin, priceMax } = filters;
  if (
    priceMin !== "" &&
    priceMax !== "" &&
    Number(priceMin) > Number(priceMax)
  ) {
    return { ...filters, priceMin: priceMax, priceMax: priceMin };
  }
  return filters;
};

export const toUnavailableRoomIds = (response: { data: string[] }) =>
  new Set(Array.isArray(response.data) ? response.data : []);

type Accumulator = Omit<BungalowGroup, "ratingAvg"> & {
  ratingTotal: number;
  ratedRooms: number;
};

export const buildBungalowGroups = (rooms: Room[]): BungalowGroup[] => {
  const groups = new Map<string, Accumulator>();

  for (const room of rooms) {
    if (!room.isActive) continue;

    const rating = room.ratingAvg || 0;
    const hasRating = rating > 0;
    const existing = groups.get(room.bungalowId);

    if (existing) {
      existing.rooms.push(room);
      existing.maxGuests += room.maxGuests;
      existing.totalPrice += room.pricePerNight;
      existing.minPrice = Math.min(existing.minPrice, room.pricePerNight);
      if (hasRating) {
        existing.ratingTotal += rating;
        existing.ratedRooms += 1;
      }
      continue;
    }

    groups.set(room.bungalowId, {
      id: room.bungalowId,
      name: room.bungalowName,
      description: room.bungalowDescription,
      image: room.bungalowImages[0] || null,
      rooms: [room],
      maxGuests: room.maxGuests,
      totalPrice: room.pricePerNight,
      minPrice: room.pricePerNight,
      ratingTotal: hasRating ? rating : 0,
      ratedRooms: hasRating ? 1 : 0,
    });
  }

  return Array.from(
    groups.values(),
    ({ ratingTotal, ratedRooms, ...group }) => ({
      ...group,
      ratingAvg: ratedRooms > 0 ? ratingTotal / ratedRooms : 0,
    }),
  );
};

export const filterRooms = (rooms: Room[], filters: Filters) => {
  const min = filters.priceMin === "" ? 0 : Number(filters.priceMin);
  const max = filters.priceMax === "" ? Infinity : Number(filters.priceMax);
  const bedTypes: string[] = filters.bedTypes;

  return rooms.filter(
    (room) =>
      room.isActive &&
      (filters.roomType === "all" ||
        room.category.toLowerCase() === filters.roomType) &&
      (filters.views.length === 0 ||
        filters.views.some((view) => room.view.toLowerCase().includes(view))) &&
      (bedTypes.length === 0 ||
        bedTypes.includes(room.bedType.toLowerCase())) &&
      room.pricePerNight >= min &&
      room.pricePerNight <= max,
  );
};

export const getBangladeshToday = (): Date => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BD_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);

  return new Date(get("year"), get("month") - 1, get("day"));
};
