import { useSyncExternalStore } from "react";
import type { DateRange } from "@daypicker/react";
import { addDays, startOfDay } from "@/utils/booking";

let cached: DateRange | null = null;

const subscribe = () => () => {};

const getSnapshot = () => {
  if (!cached) {
    const from = startOfDay(new Date());
    cached = { from, to: addDays(from, 1) };
  }
  return cached;
};

const getServerSnapshot = () => null;

export const useDefaultStayRange = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
