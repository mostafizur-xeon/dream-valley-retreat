"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import cx from "classnames";
import { Toaster, toast } from "@/components/shared/toaster/Toaster";
import { ArrowIcon, CloseIcon, MenuIcon } from "@/components/shared/ui/Icons";
import { useRoomsQuery } from "@/queries/room";
import { useUpdateRoomsMutation } from "@/queries/admin";
import { uploadRoomPhoto } from "@/services/admin";
import { getR2Key, stripQuery } from "@/utils/image";
import { buildBungalowGroups, formatTaka } from "@/utils/booking";
import { capitalize } from "@/utils/formatters";
import {
  ADMIN_BED_TYPE_OPTIONS,
  ADMIN_CATEGORY_OPTIONS,
  ADMIN_NAV_ITEMS,
  ADMIN_VIEW_OPTIONS,
  IMAGES,
} from "@/constant/constant";
import { ROUTES } from "@/constant/routes";
import { useAuthStore } from "@/store/authStore";
import { clearAuthCookie } from "@/utils/auth-cookie";
import type {
  AdminBungalowPanelProps,
  AdminBungalowRoom,
  AdminBungalowValues,
  AdminChipGroupProps,
  AdminEditPanelProps,
  AdminEditValues,
  AdminPanelActionsProps,
  AdminPhotoFieldProps,
  AdminSelection,
  AdminTextFieldProps,
  UpdateRoomFields,
} from "@/types/types";
import { INPUT_CLASS } from "@/constant/styles";

const roomValues = (room: AdminBungalowRoom): AdminEditValues => ({
  name: room.roomName,
  guests: room.maxGuests,
  price: room.pricePerNight,
  photo: room.roomImages?.[0] ?? null,
  category: room.category ?? "",
  view: room.view ?? "",
  bedType: room.bedType ?? "",
});

const getFullName = (token: string | null | undefined) => {
  try {
    const payload = token!.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(payload), (char) => char.charCodeAt(0));
    const { fullName } = JSON.parse(new TextDecoder().decode(bytes));
    return typeof fullName === "string" ? fullName : "";
  } catch {
    return "";
  }
};

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

function LogoutIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
    </svg>
  );
}

function AdminSidebar() {
  const pathname = usePathname();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const isMenuOpen = menuPath === pathname;

  const openMenu = () => setMenuPath(pathname);
  const closeMenu = () => setMenuPath(null);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await clearAuthCookie();
      useAuthStore.getState().logout();
      window.location.href = ROUTES.LOGIN;
    } catch {
      toast.error("Could not log out. Please try again.");
      setIsLoggingOut(false);
    }
  };

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null);
    };
    document.addEventListener("keydown", onKeyDown);

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuPath(null);
    };
    mediaQuery.addEventListener("change", onChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mediaQuery.removeEventListener("change", onChange);
    };
  }, [isMenuOpen]);

  return (
    <aside className="sticky top-0 z-20 shrink-0 bg-brand-dark text-white lg:flex lg:h-screen lg:w-60 lg:flex-col lg:self-start lg:overflow-y-auto lg:p-5">
      <div className="flex h-19 items-center justify-between px-4 sm:px-8 lg:mb-6 lg:h-auto lg:justify-center lg:border-b lg:border-white/15 lg:px-0 lg:pb-5">
        <Link
          href={ROUTES.HOME}
          aria-label="Dream Valley Retreat Home"
          onClick={closeMenu}
          className="shrink-0"
        >
          <Image
            src={IMAGES.LIGHT_LOGO}
            alt="Dream Valley Retreat"
            width={105}
            height={45}
            className="h-auto w-20 object-contain lg:w-28"
          />
        </Link>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="admin-mobile-menu"
          onClick={isMenuOpen ? closeMenu : openMenu}
          className="flex size-10 cursor-pointer items-center justify-center text-white lg:hidden"
        >
          {isMenuOpen ? (
            <CloseIcon className="size-6" strokeWidth={1.5} />
          ) : (
            <MenuIcon className="size-6" />
          )}
        </button>
      </div>

      <nav aria-label="Admin" className="hidden lg:block lg:flex-none">
        <ul className="flex flex-col gap-1">
          {ADMIN_NAV_ITEMS.map((item) => {
            const active = pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "flex items-center gap-3 whitespace-nowrap rounded-md px-3 py-2.5 text-xs transition-colors duration-200",
                    active
                      ? "bg-surface-light font-semibold text-brand-dark"
                      : "text-white/70 hover:bg-white/10 hover:text-white",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      "size-3.5 rounded-sm",
                      active ? "bg-brand-dark" : "bg-white/30",
                    )}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        disabled={isLoggingOut}
        onClick={handleLogout}
        className="mt-auto hidden cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-brand-dark disabled:cursor-not-allowed disabled:opacity-50 lg:flex"
      >
        <LogoutIcon />
        {isLoggingOut ? "Logging out…" : "Log out"}
      </button>

      {isMenuOpen && (
        <div
          id="admin-mobile-menu"
          className="fixed inset-x-0 bottom-0 top-19 z-40 flex flex-col overflow-y-auto overscroll-contain bg-brand-dark px-4 pb-8 pt-2 sm:px-8 lg:hidden"
        >
          <nav aria-label="Admin">
            <ul className="flex flex-col">
              {ADMIN_NAV_ITEMS.map((item) => {
                const active = pathname.startsWith(item.href);

                return (
                  <li key={item.href} className="border-b border-white/15">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        "flex items-center justify-between py-4 text-base transition-colors duration-200",
                        active
                          ? "font-semibold text-white underline underline-offset-4"
                          : "text-white/70 hover:text-white",
                      )}
                    >
                      {item.label}
                      <ArrowIcon
                        aria-hidden="true"
                        className="h-4 w-4 text-current"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto pt-10">
            <button
              type="button"
              disabled={isLoggingOut}
              onClick={handleLogout}
              aria-busy={isLoggingOut}
              className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogoutIcon />
              {isLoggingOut ? "Logging out…" : "Log out"}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}

function ChipGroup({ label, options, value, onChange }: AdminChipGroupProps) {
  return (
    <>
      <p className="mt-5 text-xs font-semibold text-brand-dark">{label}</p>
      <div
        role="radiogroup"
        aria-label={label}
        className="mt-2 flex flex-wrap gap-2"
      >
        {options.map((option) => {
          const selected = value === option.value;

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.value)}
              className={cx(
                "min-h-9 cursor-pointer rounded-full border px-4 py-1.5 text-xs transition-colors duration-200",
                selected
                  ? "border-brand-dark bg-brand-dark text-white"
                  : "border-brand-dark bg-white text-brand-dark hover:bg-surface",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </>
  );
}

function TextField({
  label,
  value,
  error,
  inputMode = "text",
  onChange,
}: AdminTextFieldProps) {
  const id = useId();

  return (
    <>
      <label
        htmlFor={id}
        className="mt-5 block text-xs font-semibold text-brand-dark"
      >
        {label} <span className="text-danger">*</span>
      </label>
      <input
        id={id}
        type="text"
        inputMode={inputMode}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
        className={cx(INPUT_CLASS, "mt-2 h-11 w-full")}
      />
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </>
  );
}

function PhotoField({ alt, photo, disabled, onSelect }: AdminPhotoFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) onSelect(file);
    event.target.value = "";
  };

  return (
    <>
      <p className="mt-5 text-xs font-semibold text-brand-dark">Photo</p>

      <div className="mt-2 flex items-center gap-4">
        <div className="relative size-24 shrink-0 overflow-hidden rounded-md bg-line">
          {photo ? (
            <Image
              src={photo}
              alt={alt}
              fill
              unoptimized
              sizes="96px"
              className="object-cover"
            />
          ) : (
            <span className="flex h-full items-center justify-center text-[11px] text-muted">
              No photo
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={disabled}
          onClick={() => fileRef.current?.click()}
          className="min-h-11 flex-1 cursor-pointer rounded-md border border-dashed border-muted px-4 py-2.5 text-xs text-brand-dark transition-colors duration-200 hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
        >
          Change photo
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleFile}
        />
      </div>
    </>
  );
}

function PanelActions({
  isDirty,
  canSave,
  isSaving,
  onCancel,
  onSave,
}: AdminPanelActionsProps) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:items-center sm:justify-end">
      <button
        type="button"
        disabled={!isDirty || isSaving}
        onClick={onCancel}
        className="min-h-11 cursor-pointer rounded-md border border-brand-dark bg-white px-5 py-2.5 text-xs font-semibold text-brand-dark transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
      >
        Cancel
      </button>
      <button
        type="button"
        disabled={!canSave || isSaving}
        onClick={onSave}
        className="min-h-11 cursor-pointer rounded-md bg-brand-dark px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-dark/90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isSaving ? "Saving…" : "Save changes"}
      </button>
    </div>
  );
}

function BungalowPanel({
  title,
  initial,
  isSaving,
  onSave,
}: AdminBungalowPanelProps) {
  const [name, setName] = useState(initial.name);
  const [photo, setPhoto] = useState(initial.photo);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const isNameValid = name.trim() !== "";
  const isDirty = name !== initial.name || photoFile !== null;
  const hasChanges = name.trim() !== initial.name || photoFile !== null;

  return (
    <div className="rounded-md border border-line bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.05)] sm:p-5">
      <h2 className="wrap-break-word text-sm font-bold text-brand-dark">
        {title}
      </h2>

      <TextField
        label="Bungalow name"
        value={name}
        error={isNameValid ? undefined : "Enter a bungalow name."}
        onChange={setName}
      />

      <PhotoField
        alt="Bungalow photo"
        photo={photo}
        disabled={!initial.photo || isSaving}
        onSelect={(file) => {
          setPhoto(URL.createObjectURL(file));
          setPhotoFile(file);
        }}
      />

      <PanelActions
        isDirty={isDirty}
        canSave={hasChanges && isNameValid}
        isSaving={isSaving}
        onCancel={() => {
          setName(initial.name);
          setPhoto(initial.photo);
          setPhotoFile(null);
        }}
        onSave={() => onSave({ name: name.trim(), photo }, photoFile)}
      />
    </div>
  );
}

function EditPanel({ title, initial, isSaving, onSave }: AdminEditPanelProps) {
  const priceId = useId();
  const [name, setName] = useState(initial.name);
  const [guests, setGuests] = useState(String(initial.guests));
  const [price, setPrice] = useState(String(initial.price));
  const [photo, setPhoto] = useState(initial.photo);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [category, setCategory] = useState(initial.category);
  const [view, setView] = useState(initial.view);
  const [bedType, setBedType] = useState(initial.bedType);

  const isPriceValid = Number(price) > 0;
  const isNameValid = name.trim() !== "";
  const isGuestsValid = Number(guests) > 0;
  const isDirty =
    name !== initial.name ||
    guests !== String(initial.guests) ||
    price !== String(initial.price) ||
    photoFile !== null ||
    category !== initial.category ||
    view !== initial.view ||
    bedType !== initial.bedType;
  const canSave = isDirty && isNameValid && isGuestsValid && isPriceValid;

  const handleCancel = () => {
    setName(initial.name);
    setGuests(String(initial.guests));
    setPrice(String(initial.price));
    setPhoto(initial.photo);
    setPhotoFile(null);
    setCategory(initial.category);
    setView(initial.view);
    setBedType(initial.bedType);
  };

  return (
    <div className="rounded-md border border-line bg-white p-4 shadow-[0_4px_16px_rgba(0,0,0,0.05)] sm:p-5">
      <h2 className="wrap-break-word text-sm font-bold text-brand-dark">
        {title}
      </h2>

      <TextField
        label="Room name"
        value={name}
        error={isNameValid ? undefined : "Enter a room name."}
        onChange={setName}
      />
      <TextField
        label="Max guests"
        inputMode="numeric"
        value={guests}
        error={isGuestsValid ? undefined : "Enter at least 1 guest."}
        onChange={(value) => setGuests(value.replace(/\D/g, ""))}
      />

      <label
        htmlFor={priceId}
        className="mt-5 block text-xs font-semibold text-brand-dark"
      >
        Price per night (৳) <span className="text-danger">*</span>
      </label>
      <div className="relative mt-2">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted"
        >
          ৳
        </span>
        <input
          id={priceId}
          type="text"
          inputMode="numeric"
          value={price}
          placeholder="0"
          aria-invalid={!isPriceValid}
          onChange={(event) => setPrice(event.target.value.replace(/\D/g, ""))}
          className={cx(INPUT_CLASS, "h-11 w-full pl-8")}
        />
      </div>
      {!isPriceValid && (
        <p role="alert" className="mt-1.5 text-xs text-danger">
          Enter a price greater than 0.
        </p>
      )}

      <ChipGroup
        label="Category"
        options={ADMIN_CATEGORY_OPTIONS}
        value={category}
        onChange={setCategory}
      />
      <ChipGroup
        label="View"
        options={ADMIN_VIEW_OPTIONS}
        value={view}
        onChange={setView}
      />
      <ChipGroup
        label="Bed type"
        options={ADMIN_BED_TYPE_OPTIONS}
        value={bedType}
        onChange={setBedType}
      />

      <PhotoField
        alt="Room photo"
        photo={photo}
        disabled={!initial.photo || isSaving}
        onSelect={(file) => {
          setPhoto(URL.createObjectURL(file));
          setPhotoFile(file);
        }}
      />

      <PanelActions
        isDirty={isDirty}
        canSave={canSave}
        isSaving={isSaving}
        onCancel={handleCancel}
        onSave={() =>
          onSave(
            {
              name: name.trim(),
              guests: Number(guests),
              price: Number(price),
              photo,
              category,
              view,
              bedType,
            },
            photoFile,
          )
        }
      />
    </div>
  );
}

export default function AdminBungalowsPage() {
  const panelRef = useRef<HTMLDivElement>(null);
  const token = useAuthStore((state) => state.token);
  const adminName = getFullName(token) || "Admin";
  const {
    data: rooms,
    isPending,
    isError,
    refetch,
    isRefetching,
  } = useRoomsQuery();

  const bungalows = useMemo(() => buildBungalowGroups(rooms ?? []), [rooms]);

  const [selected, setSelected] = useState<AdminSelection | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [panelVersion, setPanelVersion] = useState(0);
  const updateRoomsMutation = useUpdateRoomsMutation();

  const bungalow =
    bungalows.find((item) => item.id === selected?.bungalowId) ?? bungalows[0];
  const isEditingBungalow = selected !== null && !selected.roomId;
  const room =
    bungalow?.rooms.find((item) => item.id === selected?.roomId) ??
    bungalow?.rooms[0];
  const bungalowInitial: AdminBungalowValues = {
    name: bungalow?.name ?? "",
    photo: bungalow?.rooms[0]?.bungalowImages?.[0] ?? bungalow?.image ?? null,
  };

  const select = (next: AdminSelection) => {
    setSelected(next);
    if (window.innerWidth < 1280) {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSave = async (
    values: AdminEditValues,
    photoFile: File | null,
  ) => {
    if (!room || isSaving) return;

    const initial = roomValues(room);
    const updates: UpdateRoomFields = {};
    if (values.name !== initial.name) updates.roomName = values.name;
    if (values.guests !== initial.guests) updates.maxGuests = values.guests;
    if (values.price !== initial.price) updates.pricePerNight = values.price;
    if (values.category !== initial.category)
      updates.category = values.category;
    if (values.view !== initial.view) updates.view = values.view;
    if (values.bedType !== initial.bedType) updates.bedType = values.bedType;

    setIsSaving(true);

    try {
      if (photoFile) {
        const [currentUrl, ...otherImages] = room.roomImages;
        await uploadRoomPhoto(getR2Key(currentUrl), photoFile);
        updates.roomImages = [
          `${stripQuery(currentUrl)}?v=${Date.now()}`,
          ...otherImages,
        ];
      }

      if (Object.keys(updates).length > 0) {
        await updateRoomsMutation.mutateAsync({
          roomIds: [room.id],
          updates,
        });
      }

      setPanelVersion((current) => current + 1);
      toast.success("Room updated successfully");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not update the room. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleBungalowSave = async (
    values: AdminBungalowValues,
    photoFile: File | null,
  ) => {
    if (!bungalow || isSaving) return;

    const updates: UpdateRoomFields = {};
    if (values.name !== bungalowInitial.name)
      updates.bungalowName = values.name;

    setIsSaving(true);

    try {
      if (photoFile) {
        const images = bungalow.rooms[0]?.bungalowImages ?? [];
        const currentUrl = images[0];
        if (!currentUrl)
          throw new Error("This bungalow has no photo to replace.");

        await uploadRoomPhoto(getR2Key(currentUrl), photoFile);
        const nextUrl = `${stripQuery(currentUrl)}?v=${Date.now()}`;
        updates.bungalowImages = images.map((url) =>
          stripQuery(url) === stripQuery(currentUrl) ? nextUrl : url,
        );
      }

      await updateRoomsMutation.mutateAsync({
        roomIds: bungalow.rooms.map((entry) => entry.id),
        updates,
      });

      setPanelVersion((current) => current + 1);
      toast.success("Bungalow updated successfully");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not update the bungalow. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-surface-light lg:flex-row">
      <Toaster />
      <AdminSidebar />

      <main className="min-w-0 flex-1 px-4 pb-12 pt-4 sm:px-8 sm:pt-6">
        <div className="flex items-center justify-end gap-3 border-b border-line pb-4">
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-line text-[11px] font-semibold text-brand-dark"
          >
            {getInitials(adminName)}
          </span>
          <p className="min-w-0 truncate text-xs text-brand-dark">
            {adminName}
          </p>
        </div>

        <h1 className="mt-6 text-xl font-bold text-brand-dark sm:mt-8 sm:text-2xl">
          Bungalows &amp; rooms
        </h1>
        <p className="mt-1 max-w-xl text-xs leading-relaxed text-muted">
          Select a room to edit it, or use Edit entire bungalow to change the
          bungalow name and photo.
        </p>

        {isPending ? (
          <p className="mt-10 text-md text-muted">Loading bungalows…</p>
        ) : isError ? (
          <div className="mt-10">
            <p className="text-md text-danger">
              Could not load bungalows. Please try again.
            </p>
            <button
              type="button"
              disabled={isRefetching}
              onClick={() => refetch()}
              className="mt-3 min-h-11 cursor-pointer rounded-md border border-brand-dark bg-white px-5 py-2.5 text-xs font-semibold text-brand-dark transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isRefetching ? "Retrying…" : "Try again"}
            </button>
          </div>
        ) : bungalows.length === 0 ? (
          <p className="mt-10 text-md text-muted">No bungalows found.</p>
        ) : (
          <div className="mt-6 flex flex-col gap-6 xl:flex-row xl:items-start">
            <div className="flex min-w-0 flex-1 flex-col gap-4 sm:gap-5">
              {bungalows.map((item) => {
                const bungalowImage =
                  item.rooms[0]?.bungalowImages?.[0] ?? item.image;
                const isBungalowActive =
                  isEditingBungalow && bungalow?.id === item.id;

                return (
                  <section
                    key={item.id}
                    className="rounded-md border border-line bg-white p-3 sm:p-5"
                  >
                    <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-3 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:gap-x-4">
                      <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-line">
                        {bungalowImage && (
                          <Image
                            src={bungalowImage}
                            alt={item.name}
                            fill
                            unoptimized
                            sizes="56px"
                            className="object-cover"
                          />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h2 className="wrap-break-word text-sm font-bold text-brand-dark">
                          {item.name}
                        </h2>
                        <p className="mt-0.5 text-xs text-muted">
                          Entire bungalow ·{" "}
                          <span className="whitespace-nowrap">
                            {formatTaka(item.totalPrice)} / night
                          </span>
                        </p>
                        <p className="text-xs text-muted">
                          Up to {item.maxGuests} guests
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-pressed={isBungalowActive}
                        onClick={() => select({ bungalowId: item.id })}
                        className={cx(
                          "col-span-2 min-h-11 w-full cursor-pointer rounded-md border border-brand-dark px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:col-span-1 sm:w-auto",
                          isBungalowActive
                            ? "bg-brand-dark text-white"
                            : "bg-white text-brand-dark hover:bg-surface",
                        )}
                      >
                        Edit entire bungalow
                      </button>
                    </div>

                    <ul className="mt-4 grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">
                      {item.rooms.map((entry) => {
                        const entryValues = roomValues(entry);
                        const isSelected =
                          !isEditingBungalow &&
                          bungalow?.id === item.id &&
                          room?.id === entry.id;
                        const bedView = [
                          entryValues.bedType &&
                            `${capitalize(entryValues.bedType)} bed`,
                          entryValues.view &&
                            `${capitalize(entryValues.view)} view`,
                        ]
                          .filter(Boolean)
                          .join(" · ");

                        return (
                          <li key={entry.id} className="min-w-0">
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() =>
                                select({
                                  bungalowId: item.id,
                                  roomId: entry.id,
                                })
                              }
                              className={cx(
                                "h-full w-full cursor-pointer rounded-md border px-3 py-2.5 text-left transition-colors duration-200",
                                isSelected
                                  ? "border-2 border-brand-dark bg-surface"
                                  : "border-line bg-white hover:border-brand-dark/60",
                              )}
                            >
                              <span className="block wrap-break-word text-xs font-semibold text-brand-dark">
                                {entry.roomName}
                              </span>
                              <span className="mt-0.5 block text-xs text-muted">
                                {capitalize(entryValues.category)} ·{" "}
                                <span className="whitespace-nowrap">
                                  {formatTaka(entryValues.price)}
                                </span>
                              </span>
                              {bedView && (
                                <span className="mt-0.5 block text-xs leading-snug text-muted">
                                  {bedView}
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </div>

            <div
              ref={panelRef}
              className="scroll-mt-24 lg:scroll-mt-4 xl:w-96 xl:shrink-0"
            >
              {bungalow && isEditingBungalow ? (
                <BungalowPanel
                  key={`${bungalow.id}-${panelVersion}`}
                  title={`Edit bungalow · ${bungalow.name}`}
                  initial={bungalowInitial}
                  isSaving={isSaving}
                  onSave={handleBungalowSave}
                />
              ) : bungalow && room ? (
                <EditPanel
                  key={`${bungalow.id}-${room.id}-${panelVersion}`}
                  title={`Edit room · ${bungalow.name} · ${room.roomName}`}
                  initial={roomValues(room)}
                  isSaving={isSaving}
                  onSave={handleSave}
                />
              ) : null}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
