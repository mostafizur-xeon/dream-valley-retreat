"use client";

import cx from "classnames";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { MouseEvent } from "react";

import {
  BED_TYPES,
  CURRENCY_SYMBOL,
  DATE_FIELD,
  DEFAULT_FILTERS,
  DEFAULT_GUESTS,
  GUEST_AGE_HINTS,
  MAX_ADULTS,
  MAX_CHILDREN,
  MIN_ADULTS,
  POPUP,
  ROOM_TYPES,
  STAY_TYPES,
  VIEWS,
} from "@/constant/constant";
import {
  APPLIED_CHIP_BUTTON,
  CLEAR_ALL_LINK,
  FIELD_LABEL_CLASS,
  FILTERS_PANEL_CLASS,
  GUESTS_PICKER_CLASS,
  LEGEND_CLASS,
  MOBILE_BACKDROP_CLASS,
  PANEL_APPLY_BUTTON,
  PANEL_CLEAR_BUTTON,
  PANEL_CLOSE_BUTTON,
  PANEL_DONE_BUTTON,
  POPUP_LEFT,
  POPUP_RIGHT,
  PRICE_INPUT,
  PRICE_SYMBOL_CLASS,
  RESET_BUTTON,
  SEARCH_BAR_CLASS,
  STEP_BUTTON,
  chipClass,
  fieldClass,
  filtersTriggerClass,
} from "@/constant/styles";
import {
  addDays,
  buildBungalowGroups,
  filterRooms,
  fitsGuests,
  formatField,
  formatGuests,
  getBangladeshToday,
  normalizeFilters,
} from "@/utils/booking";
import {
  digitsOnly,
  getAppliedChips,
  getShowLabel,
  toggle,
} from "@/utils/filters";
import type {
  ActivePopup,
  AppliedFiltersProps,
  BookingSearchBarProps,
  ChipProps,
  DateField,
  DismissAction,
  Filters,
  FiltersPanelProps,
  GroupProps,
  GuestsPickerProps,
  PopupDialogProps,
  PriceFieldProps,
  StepperProps,
} from "@/types/types";

import { useRoomsQuery } from "@/queries/room";
import { useDismiss } from "@/hooks/useDismiss";
import { useBookingSearch } from "@/store/bookingSearchStore";
import DateRangePicker, {
  loadDayPicker,
} from "@/components/shared/form/DateRangePicker";

function PopupDialog({
  id,
  label,
  className,
  dialogRef,
  children,
}: PopupDialogProps) {
  return (
    <div
      ref={dialogRef}
      id={id}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      className={className}
    >
      {children}
    </div>
  );
}

function PriceField({
  id,
  label,
  placeholder,
  value,
  onChange,
}: PriceFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium">
        {label}
      </label>
      <div className="relative">
        <span className={PRICE_SYMBOL_CLASS}>{CURRENCY_SYMBOL}</span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(digitsOnly(e.target.value))}
          className={PRICE_INPUT}
        />
      </div>
    </div>
  );
}

function Stepper({ label, hint, value, min, max, onChange }: StepperProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-[15px] font-medium">{label}</p>
        <p className="text-xs text-muted">{hint}</p>
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label={`Decrease ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className={STEP_BUTTON}
        >
          −
        </button>
        <span className="w-5 text-center text-[15px]" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          aria-label={`Increase ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className={STEP_BUTTON}
        >
          +
        </button>
      </div>
    </div>
  );
}

function GuestsPicker({ value, onChange, onDone }: GuestsPickerProps) {
  return (
    <div className={GUESTS_PICKER_CLASS}>
      <div className="divide-y divide-line">
        <Stepper
          label="Adults"
          hint={GUEST_AGE_HINTS.adults}
          value={value.adults}
          min={MIN_ADULTS}
          max={MAX_ADULTS}
          onChange={(adults) => onChange({ ...value, adults })}
        />
        <Stepper
          label="Children"
          hint={GUEST_AGE_HINTS.children}
          value={value.children}
          min={0}
          max={MAX_CHILDREN}
          onChange={(children) => onChange({ ...value, children })}
        />
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
        <p className="text-xs text-muted">At least 1 adult per booking</p>
        <button type="button" onClick={onDone} className={PANEL_DONE_BUTTON}>
          Done
        </button>
      </div>
    </div>
  );
}

function Chip({ selected, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={chipClass(selected)}
    >
      {children}
    </button>
  );
}

function Group({ legend, children }: GroupProps) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className={LEGEND_CLASS}>{legend}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function AppliedFilters({ chips, onClearAll }: AppliedFiltersProps) {
  if (chips.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="text-xs text-muted">Applied:</span>
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          aria-label={`Remove filter ${chip.label}`}
          onClick={chip.onRemove}
          className={APPLIED_CHIP_BUTTON}
        >
          {chip.label}
          <span aria-hidden className="text-base leading-none">
            ×
          </span>
        </button>
      ))}
      <button type="button" onClick={onClearAll} className={CLEAR_ALL_LINK}>
        Clear all
      </button>
    </div>
  );
}

function FiltersPanel({
  value,
  getResultCount,
  onApply,
  onClear,
  onClose,
}: FiltersPanelProps) {
  const [draft, setDraft] = useState<Filters>(value);

  const update = (patch: Partial<Filters>) =>
    setDraft((current) => ({ ...current, ...patch }));

  const handleClearAll = () => {
    setDraft(DEFAULT_FILTERS);
    onClear();
  };

  const showLabel = getShowLabel(
    draft.stayType,
    getResultCount?.(normalizeFilters(draft)),
  );

  return (
    <div className={FILTERS_PANEL_CLASS}>
      <header className="flex shrink-0 items-center justify-between px-5 pb-5 pt-5 md:px-8 md:pb-6 md:pt-7">
        <h2 className="font-cormorant text-[26px] font-normal tracking-[0.01em]">
          Filters
        </h2>
        <button
          type="button"
          aria-label="Close filters"
          onClick={onClose}
          className={PANEL_CLOSE_BUTTON}
        >
          ×
        </button>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-5 pb-6 [scrollbar-color:#C9C3B8_transparent] scrollbar-thin md:px-8">
        <Group legend="Stay type">
          {STAY_TYPES.map((item) => (
            <Chip
              key={item.value}
              selected={draft.stayType === item.value}
              onClick={() => update({ stayType: item.value })}
            >
              {item.label}
            </Chip>
          ))}
        </Group>

        <Group legend="Room type">
          {ROOM_TYPES.map((item) => (
            <Chip
              key={item.value}
              selected={draft.roomType === item.value}
              onClick={() => update({ roomType: item.value })}
            >
              {item.label}
            </Chip>
          ))}
        </Group>

        <Group legend="View">
          {VIEWS.map((item) => (
            <Chip
              key={item.value}
              selected={draft.views.includes(item.value)}
              onClick={() => update({ views: toggle(draft.views, item.value) })}
            >
              {item.label}
            </Chip>
          ))}
        </Group>

        <fieldset className="flex flex-col">
          <legend className={LEGEND_CLASS}>Price per night</legend>
          <div className="grid grid-cols-2 gap-4">
            <PriceField
              id="filters-price-min"
              label="Min"
              placeholder="0"
              value={draft.priceMin}
              onChange={(priceMin) => update({ priceMin })}
            />
            <PriceField
              id="filters-price-max"
              label="Max"
              placeholder="Any"
              value={draft.priceMax}
              onChange={(priceMax) => update({ priceMax })}
            />
          </div>
        </fieldset>

        <Group legend="Bed type">
          {BED_TYPES.map((item) => (
            <Chip
              key={item.value}
              selected={draft.bedTypes.includes(item.value)}
              onClick={() =>
                update({ bedTypes: toggle(draft.bedTypes, item.value) })
              }
            >
              {item.label}
            </Chip>
          ))}
        </Group>
      </div>

      <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-line px-5 pb-5 pt-5 md:mx-8 md:px-0 md:pb-7">
        <button
          type="button"
          onClick={handleClearAll}
          className={PANEL_CLEAR_BUTTON}
        >
          Clear all
        </button>
        <button
          type="button"
          onClick={() => onApply(normalizeFilters(draft))}
          className={PANEL_APPLY_BUTTON}
        >
          {showLabel}
        </button>
      </footer>
    </div>
  );
}

export default function CheckAvailability({
  className,
}: BookingSearchBarProps) {
  const { range, setRange, guests, setGuests, filters, setFilters } =
    useBookingSearch();
  const { data: rooms } = useRoomsQuery();

  const [active, setActive] = useState<ActivePopup>(null);
  const [dateField, setDateField] = useState<DateField>(DATE_FIELD.CHECK_IN);
  const [today, setToday] = useState<Date | null>(null);

  const isDatesOpen = active === POPUP.DATES;
  const isGuestsOpen = active === POPUP.GUESTS;
  const isFiltersOpen = active === POPUP.FILTERS;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const datesDialogId = useId();
  const guestsDialogId = useId();
  const filtersDialogId = useId();
  const checkInId = useId();
  const checkOutId = useId();
  const guestsId = useId();

  const dismiss = useCallback((reason: DismissAction) => {
    setActive(null);
    if (reason !== "outside") triggerRef.current?.focus();
  }, []);

  useDismiss(wrapperRef, active !== null, dismiss);

  useEffect(() => {
    if (active) dialogRef.current?.focus({ preventScroll: true });
  }, [active]);

  // Pehli baar (ya persisted null state ke baad) 1 adult default set karo
  useEffect(() => {
    setGuests((current) => current || DEFAULT_GUESTS);
  }, [setGuests]);

  const getResultCount = useCallback(
    (next: Filters) => {
      if (!rooms) return undefined;

      if (next.stayType === "entire")
        return buildBungalowGroups(rooms).filter((bungalow) =>
          fitsGuests(bungalow.maxGuests, guests),
        ).length;

      return filterRooms(rooms, next).filter((room) =>
        fitsGuests(room.maxGuests, guests),
      ).length;
    },
    [rooms, guests],
  );

  const rememberTrigger = (event: MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget;
  };

  const openDates =
    (field: DateField) => (event: MouseEvent<HTMLButtonElement>) => {
      rememberTrigger(event);
      // "Aaj" ki date Bangladesh (Asia/Dhaka) ke hisab se
      setToday(getBangladeshToday());
      setDateField(field);
      setActive(POPUP.DATES);
    };

  const toggleGuests = (event: MouseEvent<HTMLButtonElement>) => {
    rememberTrigger(event);
    if (isGuestsOpen) {
      setActive(null);
      return;
    }
    setGuests((current) => current || DEFAULT_GUESTS);
    setActive(POPUP.GUESTS);
  };

  const toggleFilters = (event: MouseEvent<HTMLButtonElement>) => {
    rememberTrigger(event);
    setActive((current) => (current === POPUP.FILTERS ? null : POPUP.FILTERS));
  };

  const applyFilters = (next: Filters) => {
    setFilters(next);
    dismiss("done");
  };

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  const resetAll = () => {
    const from = getBangladeshToday();
    setRange({ from, to: addDays(from, 1) });
    setGuests(DEFAULT_GUESTS);
    setFilters(DEFAULT_FILTERS);
    setActive(null);
  };

  const dateTriggerProps = (field: DateField) => ({
    "aria-haspopup": "dialog" as const,
    "aria-expanded": isDatesOpen,
    "aria-controls": isDatesOpen ? datesDialogId : undefined,
    onClick: openDates(field),
    onPointerEnter: loadDayPicker,
    onFocus: loadDayPicker,
  });

  const checkInActive = isDatesOpen && dateField === DATE_FIELD.CHECK_IN;
  const checkOutActive = isDatesOpen && dateField === DATE_FIELD.CHECK_OUT;

  const appliedChips = getAppliedChips(filters, setFilters);
  const activeFilterCount = appliedChips.length;

  return (
    <div ref={wrapperRef} className={cx(SEARCH_BAR_CLASS, className)}>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <label htmlFor={checkInId} className={FIELD_LABEL_CLASS}>
            Check-in
          </label>
          <button
            id={checkInId}
            type="button"
            className={fieldClass(checkInActive, !!range?.from)}
            {...dateTriggerProps(DATE_FIELD.CHECK_IN)}
          >
            {formatField(range?.from)}
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-1.5">
          <label htmlFor={checkOutId} className={FIELD_LABEL_CLASS}>
            Check-out
          </label>
          <button
            id={checkOutId}
            type="button"
            className={fieldClass(checkOutActive, !!range?.to)}
            {...dateTriggerProps(DATE_FIELD.CHECK_OUT)}
          >
            {formatField(range?.to)}
          </button>
        </div>

        <div className="relative flex flex-[1.15] flex-col gap-1.5">
          <label htmlFor={guestsId} className={FIELD_LABEL_CLASS}>
            Guests
          </label>
          <button
            id={guestsId}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={isGuestsOpen}
            aria-controls={isGuestsOpen ? guestsDialogId : undefined}
            onClick={toggleGuests}
            className={fieldClass(isGuestsOpen, true)}
          >
            {formatGuests(guests || DEFAULT_GUESTS)}
          </button>

          {isGuestsOpen && (
            <PopupDialog
              id={guestsDialogId}
              label="Select number of guests"
              className={POPUP_LEFT}
              dialogRef={dialogRef}
            >
              <GuestsPicker
                value={guests || DEFAULT_GUESTS}
                onChange={setGuests}
                onDone={() => dismiss("done")}
              />
            </PopupDialog>
          )}
        </div>

        <div className="relative shrink-0">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={isFiltersOpen}
            aria-controls={isFiltersOpen ? filtersDialogId : undefined}
            onClick={toggleFilters}
            className={filtersTriggerClass(
              isFiltersOpen,
              activeFilterCount > 0,
            )}
          >
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
          </button>

          {isFiltersOpen && (
            <PopupDialog
              id={filtersDialogId}
              label="Filter bungalows"
              className={POPUP_RIGHT}
              dialogRef={dialogRef}
            >
              <FiltersPanel
                value={filters}
                getResultCount={getResultCount}
                onApply={applyFilters}
                onClear={clearFilters}
                onClose={() => dismiss("done")}
              />
            </PopupDialog>
          )}
        </div>

        <button type="button" onClick={resetAll} className={RESET_BUTTON}>
          Reset
        </button>
      </div>

      <AppliedFilters chips={appliedChips} onClearAll={clearFilters} />

      {active && (
        <div
          className={MOBILE_BACKDROP_CLASS}
          onClick={() => dismiss("done")}
          aria-hidden
        />
      )}

      {isDatesOpen && today && (
        <PopupDialog
          id={datesDialogId}
          label="Select your stay dates"
          className={POPUP_LEFT}
          dialogRef={dialogRef}
        >
          <DateRangePicker
            minimumDate={today}
            range={range}
            field={dateField}
            onFieldChange={setDateField}
            onApply={setRange}
            onDone={() => dismiss("done")}
          />
        </PopupDialog>
      )}
    </div>
  );
}
