import { BOOKING_STATUS } from "@/constant/constant";
import type { StayStatus } from "@/types/types";
import cx from "classnames";

const POPUP_BASE =
  "fixed inset-x-0 bottom-0 z-30 outline-none md:absolute md:inset-x-auto md:bottom-auto md:top-full md:mt-3";

export const POPUP_LEFT = cx(POPUP_BASE, "md:left-0");
export const POPUP_RIGHT = cx(POPUP_BASE, "md:right-0");

export const STEP_BUTTON =
  "flex size-10 cursor-pointer items-center justify-center rounded-full border border-brand-dark text-lg transition-colors enabled:hover:bg-surface disabled:cursor-not-allowed disabled:opacity-35";

export const PRICE_INPUT =
  "h-11 w-full rounded-md border border-[#C9C3B8] bg-white pl-8 pr-3 text-[14px] text-brand-dark outline-none transition-colors placeholder:text-[#7B817C] focus:border-brand-dark focus:ring-1 focus:ring-brand-dark";

export const PICKER_BUTTON =
  "rounded-[4px] px-7 py-[18px] text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer transition-colors";

export const MODIFIERS_CLASS_NAMES = {
  edge: "[&>button]:bg-brand-dark [&>button]:text-white [&>button]:hover:bg-brand-dark",
  rangeStart: "bg-[linear-gradient(to_right,transparent_50%,#ece7db_50%)]",
  rangeEnd: "bg-[linear-gradient(to_left,transparent_50%,#ece7db_50%)]",
  rangeMiddle: "bg-surface",
};

export const BUNGALOW_ACTION_BASE =
  "whitespace-nowrap rounded-[9px] px-5 py-2.5 text-sm font-semibold uppercase tracking-[1px] text-brand-dark transition-transform duration-200 enabled:hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40";

export const ROOM_ACTION_BASE =
  "flex-1 whitespace-nowrap rounded-[9px] px-3 py-2.5 text-md font-semibold uppercase tracking-[1px] text-brand-dark transition-transform duration-200 enabled:hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40";

export const ACCENT_BORDER = "border-[#a8812f]";

export const CIRCLE_BUTTON =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-surface/50 text-surface transition-colors hover:bg-surface/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface";

export const BOOKING_CARD_CLASS =
  "rounded-md bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.06)] md:p-8";

export const BOOKING_PRIMARY_BUTTON =
  "rounded-[9px] bg-accent px-8 py-3.5 text-md font-semibold uppercase tracking-[1px] text-brand-dark transition-transform duration-200 hover:scale-105 disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted-placeholder disabled:hover:scale-100";

export const BOOKING_BACK_LINK_CLASS =
  "inline-flex border-b border-brand-dark pb-0.5 text-xs font-semibold uppercase tracking-[1.5px] text-brand-dark transition-colors duration-200 hover:border-accent-dark hover:text-accent-dark";

export const BOOKING_OUTLINE_BUTTON =
  "cursor-pointer rounded-md border border-brand-dark bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-[1.5px] text-brand-dark transition-colors hover:bg-brand-dark hover:text-white disabled:cursor-not-allowed disabled:opacity-50";

export const STATUS_CLASS: Record<StayStatus, string> = {
  [BOOKING_STATUS.CONFIRMED]: "bg-success-light text-success-dark",
  [BOOKING_STATUS.COMPLETED]: "bg-success-light text-success-dark",
  [BOOKING_STATUS.CANCELLED]: "bg-surface text-brand-dark",
};

export const ACCOUNT_LINK_CLASS =
  "text-xs text-brand-dark underline underline-offset-4 transition-colors duration-200 hover:text-accent-dark";

export const ACCOUNT_SECONDARY_BUTTON =
  "cursor-pointer rounded-sm border border-brand-dark bg-white px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-dark transition-colors hover:bg-surface";

export const ACCOUNT_PRIMARY_BUTTON =
  "cursor-pointer rounded-sm bg-accent px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-dark transition-colors disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted-placeholder";

export const SEARCH_BAR_CLASS =
  "relative z-10 mx-auto w-[calc(100%-2rem)] max-w-275 rounded-md bg-white px-5 py-5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] md:px-6";

export const fieldClass = (active: boolean, filled: boolean) =>
  cx(
    "flex h-10 w-full cursor-pointer items-center rounded-md border px-3 text-left text-md transition-colors",
    {
      "border-[#27332D] ring-1 ring-[#27332D]": active,
      "border-[#A9A294]": !active && filled,
      "border-[#C9C3B8]": !active && !filled,
      "text-[#27332D]": filled,
      "text-[#7B817C]": !filled,
    },
  );

export const FIELD_LABEL_CLASS = "text-md font-medium text-[#27332D]";

export const FILTERS_TRIGGER_BASE =
  "w-full cursor-pointer rounded-md border bg-transparent px-6 py-2.5 text-md font-semibold uppercase tracking-[1px] text-brand-dark transition-transform duration-200 hover:scale-105";

export const filtersTriggerClass = (isOpen: boolean, hasActive: boolean) =>
  cx(FILTERS_TRIGGER_BASE, {
    "border-[#27332D]": isOpen || hasActive,
    "border-[#C9C3B8]": !isOpen && !hasActive,
    "ring-1 ring-[#27332D]": isOpen,
  });

export const RESET_BUTTON =
  "shrink-0 cursor-pointer rounded-md border border-[#C9C3B8] bg-transparent px-6 py-2.5 text-md font-semibold uppercase tracking-[1px] text-brand-dark transition-colors hover:bg-surface";

export const MOBILE_BACKDROP_CLASS = "fixed inset-0 z-20 bg-black/40 md:hidden";

const PANEL_BASE =
  "flex w-full flex-col rounded-t-xl border border-line bg-white text-brand-dark shadow-[0_8px_30px_rgba(0,0,0,0.12)] md:rounded-md";

export const GUESTS_PICKER_CLASS = cx(PANEL_BASE, "px-5 pb-5 pt-1 md:w-72.5");

export const FILTERS_PANEL_CLASS = cx(
  PANEL_BASE,
  "max-h-[85dvh] overflow-hidden md:max-h-[calc(100dvh-10rem)] md:w-140",
);

export const LEGEND_CLASS =
  "mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A5C24]";

export const chipClass = (selected: boolean) =>
  cx(
    "cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors md:px-4 md:py-2 md:text-[13px]",
    selected
      ? "border-brand-dark bg-brand-dark text-white"
      : "border-brand-dark/60 bg-white text-brand-dark hover:bg-surface",
  );

export const APPLIED_CHIP_BUTTON =
  "flex cursor-pointer items-center gap-2 rounded-full bg-[#EDE6D6] px-4 py-2 text-[13px] text-brand-dark transition-colors hover:bg-[#E3DAC6]";

export const CLEAR_ALL_LINK =
  "cursor-pointer text-xs text-brand-dark underline underline-offset-2";

export const PANEL_CLOSE_BUTTON =
  "flex size-9 cursor-pointer items-center justify-center rounded-full border border-brand-dark text-base transition-colors hover:bg-surface";

export const PANEL_DONE_BUTTON =
  "cursor-pointer rounded-sm bg-accent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-dark transition-colors";

export const PANEL_APPLY_BUTTON =
  "cursor-pointer rounded-sm bg-accent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-dark transition-colors";

export const PANEL_CLEAR_BUTTON =
  "cursor-pointer rounded-sm border border-brand-dark bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-dark transition-colors hover:bg-surface";

export const PRICE_SYMBOL_CLASS =
  "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[14px] text-[#7B817C]";

export const INPUT_CLASS =
  "w-full rounded-md border border-line bg-white px-3 text-md text-brand-dark outline-none transition-colors placeholder:text-muted-placeholder focus:border-brand-dark focus:ring-1 focus:ring-brand-dark";
