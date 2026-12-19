import type {
  Filters,
  GalleryCategoryMeta,
  Guests,
  StayStatus,
} from "@/types/types";
import type { AdminOption } from "@/types/types";

export const EXPIRE_OTP_MIN = {
  DEFAULT: 3,
  SIGNUP_OTP: 2,
};

export const ERROR_MESSAGES = {
  INVLD_EMAIL: "Invalid email",
  INVLD_MOB: "Invalid mobile number",
  PWD_UPPERCASE: "Password must contain at least one uppercase letter !",
  PWD_LOWERCASE: "Password must contain at least one lowercase letter !",
  PWD_DIGIT: "Password must contain at least one digit !",
  PWD_SPECIAL: "Password must contain at least one special character !",
  USER_NOT_EXISTS: "User is not exists !",
  INCOR_CREDS: "Incorrect credentials !",
  USER_ALR_EXISTS: "User is already exists !",
  INVLD_OTP: "Invalid OTP !",
  EXPIRED_OTP: "OTP has been expired !",
  OTP_ALR_VERIFIED: "OTP already verified, so please resend it !",
  INVLD_AUTH_HEADER: "Invalid auth header !",
  TOKEN_EXP: "Token has been expired !",
  SOMETHING_WENT_WRONG: "Something went wrong !",
  INVLD_REQ: "Invalid request !",
};

export const OTP_LENGTH = 6;

export enum ToastType {
  SUCCESS = "success",
  ERROR = "error",
  WARNING = "warning",
}

export enum Gender {
  MALE = "male",
  FEMALE = "female",
  OTHER = "other",
}

export enum OtpType {
  SIGNUP = "signup",
  RESET_PASSWORD = "resetPassword",
}

export const IMAGES = {
  LIGHT_LOGO: "/icons/logo-light.png",
  DARK_LOGO: "/icons/logo-dark.png",
  HERO_POOL: "/images/01-hero-pool-aerial.webp",
  MOUNTAIN_VIEW: "/images/04-retreat-in-the-mountains.webp",
  VALLEY_LAWNS: "/images/03-valley-lawns.webp",
  DINING: "/images/05-dining-forest-view.webp",
};

export const REGEX_EXP = Object.freeze({
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  MOBILE: /^\+?\d{7,14}$/,
  FULL_NAME: /^[A-Za-z][A-Za-z .'-]{1,99}$/,
  PASSWORD_STRONG: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,64}$/,
  OTP_CHARS: /^[A-Z0-9]+$/,
});

export const LOCALE = "en-BD";

export const RESET_PASSWORD_TOKEN_KEY = "resetPasswordToken";

export const STAY_TYPES = [
  { value: "any", label: "Any" },
  { value: "entire", label: "Entire bungalow" },
  { value: "rooms", label: "Single rooms" },
] as const;

export const ROOM_TYPES = [
  { value: "all", label: "All" },
  { value: "double", label: "Double" },
  { value: "single", label: "Single" },
] as const;

export const VIEWS = [
  { value: "valley", label: "Valley view" },
  { value: "garden", label: "Garden view" },
  { value: "mountain", label: "Mountain view" },
] as const;

export const BED_TYPES = [
  { value: "king", label: "King" },
  { value: "queen", label: "Queen" },
  { value: "twin", label: "Twin" },
] as const;

export const MIN_ADULTS = 1;
export const MAX_ADULTS = 8;
export const MAX_CHILDREN = 6;

export const DEFAULT_GUESTS: Guests = { adults: 1, children: 0 };

export const DEFAULT_FILTERS: Filters = {
  stayType: "any",
  roomType: "all",
  views: [],
  priceMin: "",
  priceMax: "",
  bedTypes: [],
};

export const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const DESKTOP_QUERY = "(min-width: 768px)";

export const DATE_FIELD = {
  CHECK_IN: "checkIn",
  CHECK_OUT: "checkOut",
} as const;

export const POPUP = {
  DATES: "dates",
  GUESTS: "guests",
  FILTERS: "filters",
} as const;

export const GALLERY_ALL = "All";

export const GALLERY_BATCH_SIZE = 6;

export const GALLERY_CATEGORY_META: Record<string, GalleryCategoryMeta> = {
  [GALLERY_ALL]: {
    title: "Gallery",
    description: "A look around the resort: pools, rooms, events and grounds.",
  },
  Pool: {
    title: "Pool",
    description: "Sunlit pools and shaded decks to unwind by.",
  },
  Rooms: {
    title: "Rooms",
    description: "Comfortable rooms and suites for a restful stay.",
  },
  Events: {
    title: "Events",
    description:
      "Weddings, retreats and celebrations hosted on our lawns and terraces.",
  },
  Grounds: {
    title: "Grounds",
    description:
      "Landscaped gardens, courtyards and walkways around the property.",
  },
};

export const GALLERY_BLUR =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 5"><rect width="8" height="5" fill="#e7e5e4"/></svg>`,
  );

export const GALLERY_QUERIES = [
  "(min-width: 1024px)",
  "(min-width: 640px)",
] as const;

export const GALLERY_GRID_SIZES =
  "(min-width: 1280px) 373px, (min-width: 1024px) calc((100vw - 160px) / 3), (min-width: 768px) calc((100vw - 144px) / 2), (min-width: 640px) calc((100vw - 64px) / 2), calc(100vw - 48px)";

export const GALLERY_SKELETON_RATIOS = [
  "4 / 5",
  "4 / 3",
  "1 / 1",
  "3 / 4",
  "5 / 4",
];

export const VAT_PERCENT = 15;
export const SERVICE_CHARGE_PERCENT = 0;
export const CHECK_IN_TIME = "[2:00 PM]";
export const CHECK_OUT_TIME = "[11:00 AM]";
export const RESERVE_PERCENT = 30;

export const BOOKING_STEPS = ["Review", "Your details", "Payment"] as const;

export const PAYMENT_METHODS = [
  {
    id: "bkash",
    name: "bKash",
    description: "Mobile wallet — approve in the bKash app",
    isWallet: true,
  },
  {
    id: "nagad",
    name: "Nagad",
    description: "Mobile wallet — approve in the Nagad app",
    isWallet: true,
  },
  {
    id: "rocket",
    name: "Rocket",
    description: "Mobile wallet — approve in the Rocket app",
    isWallet: true,
  },
  {
    id: "card",
    name: "Card",
    description: "Visa, Mastercard, American Express",
    isWallet: false,
  },
  {
    id: "bank",
    name: "Internet banking",
    description: "Pay from your bank account",
    isWallet: false,
  },
] as const;

export const BOOKING_STEP_COPY = [
  {
    title: "Review your booking",
    subtitle: "Check your stay, then continue.",
  },
  {
    title: "Your details",
    subtitle: "Log in or create an account to complete your booking.",
  },
  { title: "Payment", subtitle: "Choose a payment method." },
];

export const RATING_LABELS = [
  "",
  "Poor",
  "Fair",
  "Good",
  "Very good",
  "Excellent",
];
export const REVIEW_MAX_LENGTH = 500;
export const FALLBACK_IMAGE = "/images/07-room-valley-villa.webp";
export const STATUS_LABEL: Record<StayStatus, string> = {
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const HERO_SLIDER_IMAGES = [
  "/sliderImages/1.webp",
  "/sliderImages/2.webp",
  "/sliderImages/3.webp",
];

export const BOOKING_POLL_INTERVAL_MS = 2000;
export const BOOKING_POLL_MAX_ATTEMPTS = 10;

export const BOOKING_FAILED_STATUSES: string[] = [
  "payment_failed",
  "failed",
  "expired",
  "cancelled",
];

export const CURRENCY_SYMBOL = "৳";

export const GUEST_AGE_HINTS = {
  adults: "Age 13+",
  children: "Age 2-12",
} as const;

export const BOOKING_STATUS = Object.freeze({
  PENDING_PAYMENT: "pending_payment",
  CONFIRMED: "confirmed",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  EXPIRED: "expired",
} as const);

export type BookingStatus =
  (typeof BOOKING_STATUS)[keyof typeof BOOKING_STATUS];

export const BD_TIME_ZONE = "Asia/Dhaka";

export const ADMIN_NAV_ITEMS = [
  { label: "Bungalows & rooms", href: "/admin/bungalows" },
  { label: "Gallery", href: "/admin/gallery" },
];

export const ADMIN_CATEGORY_OPTIONS: AdminOption[] = [
  { value: "double", label: "Double" },
  { value: "single", label: "Single" },
];

export const ADMIN_VIEW_OPTIONS: AdminOption[] = [
  { value: "valley", label: "Valley view" },
  { value: "garden", label: "Garden view" },
  { value: "mountain", label: "Mountain view" },
];

export const ADMIN_BED_TYPE_OPTIONS: AdminOption[] = [
  { value: "king", label: "King bed" },
  { value: "queen", label: "Queen bed" },
  { value: "twin", label: "Twin bed" },
];
