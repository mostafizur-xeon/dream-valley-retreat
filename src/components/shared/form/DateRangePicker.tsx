"use client";

import dynamic from "next/dynamic";
import cx from "classnames";
import { useState, useSyncExternalStore } from "react";

import { DATE_FIELD, DESKTOP_QUERY } from "@/constant/constant";
import { MODIFIERS_CLASS_NAMES, PICKER_BUTTON } from "@/constant/styles";
import {
  checkInLabel,
  shiftMonth,
  startOfMonth,
  stayLabel,
} from "@/utils/booking";
import type { DateRangePickerProps } from "@/types/types";

export const loadDayPicker = () => import("@daypicker/react");

const DayPicker = dynamic(() => loadDayPicker().then((mod) => mod.DayPicker), {
  ssr: false,
  loading: () => <div className="h-80" />,
});

const subscribeToDesktop = (callback: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

const useIsDesktop = () =>
  useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true,
  );

export default function DateRangePicker({
  minimumDate,
  range,
  field,
  onFieldChange,
  onApply,
  onDone,
}: DateRangePickerProps) {
  const months = useIsDesktop() ? 2 : 1;
  const [draft, setDraft] = useState(range);
  const [month, setMonth] = useState(startOfMonth(range?.from || minimumDate));

  const from = draft?.from;
  const to = draft?.to;

  const canGoBack = month > startOfMonth(minimumDate);
  const complete = !!from && !!to;

  const title =
    field === DATE_FIELD.CHECK_IN
      ? "Select check-in date"
      : "Select check-out date";

  const footerText =
    from && to
      ? stayLabel(from, to)
      : from
        ? checkInLabel(from)
        : "Past dates are unavailable";

  const modifiers = {
    edge: [from, to].filter((date): date is Date => date instanceof Date),
    rangeStart: from && to ? from : [],
    rangeEnd: from && to ? to : [],
    rangeMiddle: from && to ? { after: from, before: to } : [],
  };

  const handleDayClick = (date: Date) => {
    if (field === DATE_FIELD.CHECK_IN) {
      const keepCheckOut = to && date.getTime() < to.getTime();
      setDraft({ from: date, to: keepCheckOut ? to : undefined });
      onFieldChange(DATE_FIELD.CHECK_OUT);
      return;
    }

    if (from && date.getTime() > from.getTime()) {
      setDraft({ from, to: date });
      return;
    }

    setDraft({ from: date, to: undefined });
  };

  const handleDone = () => {
    onApply(draft);
    onDone();
  };

  return (
    <div className="flex max-h-[85dvh] w-full flex-col gap-5 overflow-y-auto rounded-t-xl border border-line bg-white p-5 text-brand-dark md:w-178.5 md:rounded-md md:p-7">
      <header className="flex items-center justify-between">
        <h2 className="font-cormorant text-[26px] font-normal tracking-[0.01em]">
          {title}
        </h2>
        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Previous months"
            disabled={!canGoBack}
            onClick={() => setMonth(shiftMonth(month, -months))}
            className="size-12 cursor-pointer rounded-full border border-brand-dark text-lg transition-colors enabled:hover:bg-surface disabled:cursor-not-allowed disabled:opacity-35"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next months"
            onClick={() => setMonth(shiftMonth(month, months))}
            className="size-12 cursor-pointer rounded-full border border-brand-dark text-lg transition-colors hover:bg-surface"
          >
            →
          </button>
        </div>
      </header>

      <DayPicker
        onDayClick={handleDayClick}
        modifiers={modifiers}
        modifiersClassNames={MODIFIERS_CLASS_NAMES}
        month={month}
        onMonthChange={setMonth}
        today={minimumDate}
        hideNavigation
        numberOfMonths={months}
        weekStartsOn={1}
        disabled={{ before: minimumDate }}
        classNames={{
          root: "w-full",
          months: "flex gap-10",
          month: "min-w-0 flex-1",
          month_caption: "mb-2 flex h-10 items-center justify-center",
          caption_label: "text-[15px] font-semibold tracking-[0.02em]",
          month_grid: "w-full table-fixed border-collapse",
          weekday: "h-8 text-center text-[12.5px] font-medium text-muted",
          day: "h-11 p-0 text-center",
          day_button:
            "relative mx-auto block size-11 cursor-pointer rounded-full text-[15px] transition-colors enabled:hover:bg-surface disabled:cursor-not-allowed",
          today:
            "[&>button]:font-semibold [&>button]:after:absolute [&>button]:after:bottom-[5px] [&>button]:after:left-1/2 [&>button]:after:size-1 [&>button]:after:-translate-x-1/2 [&>button]:after:rounded-full [&>button]:after:bg-accent [&>button]:after:content-['']",
          disabled: "[&>button]:text-muted-placeholder [&>button]:line-through",
        }}
      />

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <p className="text-[13px] text-muted" aria-live="polite">
          {footerText}
        </p>
        <button
          type="button"
          disabled={!complete}
          onClick={handleDone}
          className={cx(
            PICKER_BUTTON,
            "bg-accent text-brand-dark disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted-placeholder",
          )}
        >
          Done
        </button>
      </footer>
    </div>
  );
}
