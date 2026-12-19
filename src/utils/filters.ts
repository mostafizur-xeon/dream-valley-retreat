import {
  BED_TYPES,
  CURRENCY_SYMBOL,
  DEFAULT_FILTERS,
  ROOM_TYPES,
  STAY_TYPES,
  VIEWS,
} from "@/constant/constant";
import { normalizeFilters } from "@/utils/booking";
import type { AppliedChip, Filters } from "@/types/types";

export const toggle = <T>(list: T[], item: T) =>
  list.includes(item)
    ? list.filter((entry) => entry !== item)
    : [...list, item];

export const digitsOnly = (value: string) => value.replace(/\D/g, "");

export const labelOf = (
  list: readonly { value: string; label: string }[],
  value: string,
) => list.find((item) => item.value === value)?.label || value;

const formatPriceChip = (min: string, max: string) => {
  if (min && max) return `${CURRENCY_SYMBOL}${min}–${CURRENCY_SYMBOL}${max}`;
  if (min) return `From ${CURRENCY_SYMBOL}${min}`;
  return `Up to ${CURRENCY_SYMBOL}${max}`;
};

export const getAppliedChips = (
  filters: Filters,
  onChange: (next: Filters) => void,
): AppliedChip[] => {
  const remove = (patch: Partial<Filters>) =>
    onChange(normalizeFilters({ ...filters, ...patch }));

  const chips: AppliedChip[] = [];

  if (filters.stayType !== DEFAULT_FILTERS.stayType)
    chips.push({
      id: "stay",
      label: labelOf(STAY_TYPES, filters.stayType),
      onRemove: () => remove({ stayType: DEFAULT_FILTERS.stayType }),
    });

  if (filters.roomType !== DEFAULT_FILTERS.roomType)
    chips.push({
      id: "room",
      label: labelOf(ROOM_TYPES, filters.roomType),
      onRemove: () => remove({ roomType: DEFAULT_FILTERS.roomType }),
    });

  filters.views.forEach((view) =>
    chips.push({
      id: `view-${view}`,
      label: labelOf(VIEWS, view),
      onRemove: () =>
        remove({ views: filters.views.filter((v) => v !== view) }),
    }),
  );

  if (filters.priceMin || filters.priceMax)
    chips.push({
      id: "price",
      label: formatPriceChip(filters.priceMin, filters.priceMax),
      onRemove: () =>
        remove({
          priceMin: DEFAULT_FILTERS.priceMin,
          priceMax: DEFAULT_FILTERS.priceMax,
        }),
    });

  filters.bedTypes.forEach((bed) =>
    chips.push({
      id: `bed-${bed}`,
      label: labelOf(BED_TYPES, bed),
      onRemove: () =>
        remove({ bedTypes: filters.bedTypes.filter((b) => b !== bed) }),
    }),
  );

  return chips;
};

export const getShowLabel = (stayType: Filters["stayType"], count?: number) => {
  const noun = stayType === "entire" ? "bungalow" : "room";
  if (count === undefined) return `Show ${noun}s`;
  return `Show ${count} ${noun}${count === 1 ? "" : "s"}`;
};
