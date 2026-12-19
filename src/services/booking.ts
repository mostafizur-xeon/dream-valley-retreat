import { apiGet, apiPost, apiGetBlob } from "./apiClient";
import {
  createBooking as createBookingUrl,
  initPayment as initPaymentUrl,
  downloadInvoice as downloadInvoiceUrl,
  loyaltyPoints as loyaltyPointsUrl,
  myBookings as myBookingsUrl,
  review as reviewUrl,
} from "@/constant/apiEndpoints";
import type {
  CreateBookingPayload,
  LoyaltyPointsData,
  MyBookingsData,
  MyBookingsTab,
} from "@/types/types";

export type CreateBookingResult = {
  _id: string;
};

export function createBooking(payload: CreateBookingPayload) {
  return apiPost<CreateBookingResult>(createBookingUrl, payload);
}

export function getMyBookings(tab: MyBookingsTab) {
  return apiGet<MyBookingsData>(myBookingsUrl, { tab });
}

export type InitPaymentPayload = {
  bookingId: string;
};

export type InitPaymentResult = {
  attempt: number;
  gatewayUrl: string;
  holdExpiresAt: string;
  paymentId: string;
  tranId: string;
};

export function initPayment(payload: InitPaymentPayload) {
  return apiPost<InitPaymentResult>(initPaymentUrl, payload);
}

export function downloadInvoice(code: string) {
  return apiGetBlob(downloadInvoiceUrl, { code });
}

export function getLoyaltyPoints() {
  return apiGet<LoyaltyPointsData>(loyaltyPointsUrl);
}

export type SubmitReviewPayload = {
  bookingId: string;
  roomTypeId: string[];
  rating: number;
  comment?: string;
};

export function submitReview(payload: SubmitReviewPayload) {
  return apiPost(reviewUrl, payload);
}
