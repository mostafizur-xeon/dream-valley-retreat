import { create } from "zustand";
import type { DateRange } from "@daypicker/react";
import { useDefaultStayRange } from "@/hooks/useDefaultStayRange";
import { DEFAULT_FILTERS, DEFAULT_GUESTS } from "@/constant/constant";
import { toISODate } from "@/utils/booking";
import type { BookingSearchState, CreateBookingPayload } from "@/types/types";

export const useBookingSearchStore = create<BookingSearchState>()((set) => ({
  picked: null,
  guests: null,
  filters: DEFAULT_FILTERS,
  setRange: (range: DateRange | undefined) => set({ picked: { range } }),
  setGuests: (next) =>
    set((state) => ({
      guests: typeof next === "function" ? next(state.guests) : next,
    })),
  setFilters: (filters) => set({ filters }),
  resetSearch: () =>
    set({ picked: null, guests: null, filters: DEFAULT_FILTERS }),
}));

export function useBookingSearch() {
  const defaultRange = useDefaultStayRange();
  const picked = useBookingSearchStore((state) => state.picked);
  const guests = useBookingSearchStore((state) => state.guests);
  const filters = useBookingSearchStore((state) => state.filters);
  const setRange = useBookingSearchStore((state) => state.setRange);
  const setGuests = useBookingSearchStore((state) => state.setGuests);
  const setFilters = useBookingSearchStore((state) => state.setFilters);
  const resetSearch = useBookingSearchStore((state) => state.resetSearch);

  const range = picked ? picked.range : defaultRange || undefined;

  const buildBookingPayload = (
    roomTypeId: string,
    isReserve: boolean,
  ): CreateBookingPayload | null => {
    if (!range?.from || !range?.to) return null;
    const { adults, children } = guests || DEFAULT_GUESTS;
    return {
      roomTypeId,
      adults,
      children,
      checkIn: toISODate(range.from),
      checkOut: toISODate(range.to),
      isReserve,
    };
  };

  return {
    range,
    setRange,
    guests,
    setGuests,
    filters,
    setFilters,
    resetSearch,
    buildBookingPayload,
  };
}
