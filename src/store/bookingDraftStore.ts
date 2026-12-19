import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CreateBookingPayload } from "@/types/types";

export type BookingDraftRoom = {
  id: string;
  name: string;
  meta: string;
  pricePerNight: number;
  image?: string;
  isEntireBungalow?: boolean;
};

export type BookingDraft = {
  room: BookingDraftRoom;
  payload: CreateBookingPayload;
};

type BookingDraftState = {
  draft: BookingDraft | null;
  isCreated: boolean;
  bookingId: string | null;
  setDraft: (draft: BookingDraft) => void;
  markCreated: (bookingId: string) => void;
  clearDraft: () => void;
};

export const useBookingDraftStore = create<BookingDraftState>()(
  persist(
    (set) => ({
      draft: null,
      isCreated: false,
      bookingId: null,
      setDraft: (draft) => set({ draft, isCreated: false, bookingId: null }),
      markCreated: (bookingId) => set({ isCreated: true, bookingId }),
      clearDraft: () => set({ draft: null, isCreated: false, bookingId: null }),
    }),
    {
      name: "booking-draft",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);

export const useBookingDraftHydrated = () =>
  useSyncExternalStore(
    (callback) => useBookingDraftStore.persist.onFinishHydration(callback),
    () => useBookingDraftStore.persist.hasHydrated(),
    () => false,
  );
