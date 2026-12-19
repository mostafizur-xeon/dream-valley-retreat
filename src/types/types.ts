import type { ReactNode, RefObject } from "react";
import type { DateRange } from "@daypicker/react";
import type { Room } from "@/types/room";
import type {
  BED_TYPES,
  DATE_FIELD,
  POPUP,
  ROOM_TYPES,
  STAY_TYPES,
  VIEWS,
} from "@/constant/constant";
import type { BookingDraft } from "@/store/bookingDraftStore";
import type { BookingPricing } from "@/utils/booking";
import type { DismissReason } from "@/hooks/useDismiss";

export type LoaderProps = {
  size?: number;
  className?: string;
};

export type HeroAction = {
  label: string;
  href: string;
  variant?: "primary" | "outline";
};

export type PageHeroProps = {
  topLabel: string;
  title: React.ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  actions?: HeroAction[];
  fullHeight?: boolean;
  showScrollHint?: boolean;
  showTopLabelLine?: boolean;
  priority?: boolean;
  images?: string[];
  slideInterval?: number;
};

export type CookieOptions = {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "strict" | "lax" | "none";
  path?: string;
  maxAge?: number;
};

export interface ApiErrorResponse {
  message?: string;
  status?: number;
  error?: string;
  errors?: {
    message: string;
  }[];
}

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type RequestBody = Record<string, unknown>;

export type DateField = (typeof DATE_FIELD)[keyof typeof DATE_FIELD];

export type AvailabilityStatus =
  | "idle"
  | "loading"
  | "error"
  | "available"
  | "unavailable";

export type Guests = { adults: number; children: number };

export type StayType = (typeof STAY_TYPES)[number]["value"];
export type RoomType = (typeof ROOM_TYPES)[number]["value"];
export type ViewType = (typeof VIEWS)[number]["value"];
export type BedType = (typeof BED_TYPES)[number]["value"];

export type Filters = {
  stayType: StayType;
  roomType: RoomType;
  views: ViewType[];
  priceMin: string;
  priceMax: string;
  bedTypes: BedType[];
};

export type BungalowGroup = {
  id: string;
  name: string;
  description: string;
  image: string | null;
  rooms: Room[];
  maxGuests: number;
  totalPrice: number;
  minPrice: number;
  ratingAvg: number;
};

export type BookingSearchBarProps = {
  className?: string;
};

export type ActivePopup = (typeof POPUP)[keyof typeof POPUP] | null;

export type StepperProps = {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

export type GuestsPickerProps = {
  value: Guests;
  onChange: (value: Guests) => void;
  onDone: () => void;
};

export type ChipProps = {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
};

export type GroupProps = {
  legend: string;
  children: ReactNode;
};

export type FiltersPanelProps = {
  value: Filters;
  getResultCount?: (filters: Filters) => number | undefined;
  onApply: (filters: Filters) => void;
  onClose: () => void;
  onClear: () => void;
};

export type DateRangePickerProps = {
  minimumDate: Date;
  range: DateRange | undefined;
  field: DateField;
  onFieldChange: (field: DateField) => void;
  onApply: (range: DateRange | undefined) => void;
  onDone: () => void;
};

export type BaseStatus = "idle" | "loading" | "error" | "ready";

export type BungalowCardProps = {
  name: string;
  description: string;
  image: string | null;
  totalRooms: number;
  maxGuests: number;
  rating: number;
  price: number;
  status: AvailabilityStatus;
  bookedRooms: number;
  showActions: boolean;
};

export type RoomCardProps = {
  room: Room;
  status: AvailabilityStatus;
  onBook: (roomId: string, isReserve: boolean) => void;
};

export type GuestsUpdate =
  | Guests
  | null
  | ((current: Guests | null) => Guests | null);

export type BookingSearchState = {
  picked: { range: DateRange | undefined } | null;
  guests: Guests | null;
  filters: Filters;
  setRange: (range: DateRange | undefined) => void;
  setGuests: (next: GuestsUpdate) => void;
  setFilters: (filters: Filters) => void;
  resetSearch: () => void;
};

export type GalleryItem = {
  src: string;
  alt: string;
  label: string;
  title?: string;
  date?: string;
  width: number;
  height: number;
};

export type GalleryEntry = { item: GalleryItem; index: number };

export type GalleryCategoryMeta = {
  title: string;
  description: string;
};

export type GalleryImageProps = {
  item: GalleryItem;
  index: number;
};

export type CreateBookingPayload = {
  roomTypeId: string;
  adults: number;
  children: number;
  checkIn: string;
  checkOut: string;
  isReserve: boolean;
  bungalowId?: string;
  isEntireBungalowBook?: boolean;
};

export type MyBookingPrice = {
  roomRate: number;
  roomTotal: number;
  vatRate: number;
  vatAmount: number;
  total: number;
  currency: string;
};

export type MyBooking = {
  _id: string;
  code: string;
  isEntireBungalowBook: boolean;
  roomName: string;
  bungalowName: string;
  isReserve: boolean;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  price: MyBookingPrice;
  status: string;
  loyaltyPointsEarned?: number;
  paidAt?: string;
  invoice?: { number: string; issuedAt: string };
  review?: { rating: number; comment?: string; ratedAt: string };
  image: string | null;
  roomTypeId?: string[];
};

export type MyBookingsData = {
  customerName: string;
  tab?: MyBookingsTab;
  bookings: MyBooking[];
};

export type MyBookingsTab = "upcoming" | "past";

export type LoyaltyPointsData = {
  loyaltyPoints: number;
  totalConfirmedBookings: number;
};

export type BookingSummaryProps = {
  draft: BookingDraft;
  pricing: BookingPricing;
  step: number;
};

export type BookingReviewStepProps = {
  draft: BookingDraft;
  isSubmitting: boolean;
  onContinue: () => void;
};

export type BookingDetailsStepProps = {
  isSubmitting: boolean;
  onLoggedIn: () => void;
};

export type BookingPaymentStepProps = {
  total: number;
  bookingId: string | null;
};

export type StayStatus = "confirmed" | "completed" | "cancelled";
export type Stay = {
  id: string;
  roomName: string;
  dates: string;
  guests: string;
  bookingRef: string;
  amount: number;
  image: string;
  status: StayStatus;
  checkIn: string;
  checkOut: string;
  isReserve: boolean;
  invoiceNumber?: string;
  roomTypeIds: string[];
  rating?: number;
  review?: string;
};
export type LocalRating = { rating: number; review?: string };
export type AccountModalProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
};
export type RateStayModalProps = {
  stay: Stay;
  onClose: () => void;
  onSubmit: (rating: number, review: string) => void;
};
export type LogoutModalProps = {
  isLoggingOut: boolean;
  onStay: () => void;
  onConfirm: () => void;
};
export type StayRowProps = {
  stay: Stay;
  isDownloading: boolean;
  onRate: (stay: Stay) => void;
  onDownloadInvoice: (stay: Stay) => void;
};

export type AppliedChip = {
  id: string;
  label: string;
  onRemove: () => void;
};

export type AppliedFiltersProps = {
  chips: AppliedChip[];
  onClearAll: () => void;
};

export type PriceFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
};

export type PopupDialogProps = {
  id: string;
  label: string;
  className: string;
  dialogRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
};

export type DismissAction = DismissReason | "done";

export type MenuItem = {
  name: string;
  price: number;
};

export type Menu = {
  id: string;
  title: string;
  items: MenuItem[];
};

export type HoursSlot = {
  label: string;
  time: string;
};

export type ContactDetail = {
  label: string;
  value: string;
  href: string;
};

export type AdminBungalowRoom = Room;

export type AdminSelection = { bungalowId: string; roomId?: string };

export type AdminOption = { value: string; label: string };

export type AdminEditValues = {
  name: string;
  guests: number;
  price: number;
  photo: string | null;
  category: string;
  view: string;
  bedType: string;
};

export type AdminEditPanelProps = {
  title: string;
  initial: AdminEditValues;
  onSave: (values: AdminEditValues, photoFile: File | null) => void;
  isSaving: boolean;
};

export type AdminBungalowValues = {
  name: string;
  photo: string | null;
};

export type AdminBungalowPanelProps = {
  title: string;
  initial: AdminBungalowValues;
  onSave: (values: AdminBungalowValues, photoFile: File | null) => void;
  isSaving: boolean;
};

export type AdminTextFieldProps = {
  label: string;
  value: string;
  error?: string;
  inputMode?: "text" | "numeric";
  onChange: (value: string) => void;
};

export type AdminPhotoFieldProps = {
  alt: string;
  photo: string | null;
  disabled: boolean;
  onSelect: (file: File) => void;
};

export type AdminPanelActionsProps = {
  isDirty: boolean;
  canSave: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onSave: () => void;
};

export type AdminChipGroupProps = {
  label: string;
  options: AdminOption[];
  value: string;
  onChange: (value: string) => void;
};

export type RoomUpdates = {
  roomName?: string;
  maxGuests?: number;
  bungalowName?: string;
  pricePerNight?: number;
  category?: string;
  view?: string;
  bedType?: string;
  roomImages?: string[];
  bungalowImages?: string[];
};

export type UpdateRoomFields = RoomUpdates;

export type UpdateRoomsPayload = {
  roomIds: string[];
  updates: RoomUpdates;
};

export type PresignedUrlResponse = {
  status: number;
  url: string;
  message: string;
};
