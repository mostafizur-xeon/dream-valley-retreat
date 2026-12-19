export const ROUTES = {
  HOME: "/",
  ABOUT_US: "/about-us",
  BUNGALOWS: "/bungalows",
  AMENITIES: "/amenities",
  GALLERY: "/gallery",
  RESTAURANT: "/restaurant",
  BOOKINGS: "/bookings",
  MY_ACCOUNT: "/my-account",
  CONTACT: "/contact",
  FAQS: "/faqs",
  LOGIN: "/login",
  SIGNUP: "/signup",
  VERIFY_EMAIL: "/verify-email",
  FORGOT_PASSWORD: "/forgot-password",
  SET_PASSWORD: "/set-password",
  BOOKING_SUCCESS: "/booking-success",
  BOOKING_FAILED: "/booking-failed",
  ADMIN_BUNGALOWS: "/admin/bungalows",
};

export const getRedirectPathByRole = (role?: string) =>
  role === "admin" ? ROUTES.ADMIN_BUNGALOWS : ROUTES.HOME;
