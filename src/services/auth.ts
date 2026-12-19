import { apiGet, apiPost } from "./apiClient";

import {
  login as loginUrl,
  signup as signupUrl,
  verifyOtp as verifyOtpUrl,
  resendOtp as resendOtpUrl,
  setPassword as setPasswordUrl,
  contactUs as contactUsUrl,
  logout as logoutUrl,
} from "@/constant/apiEndpoints";

import type {
  LoginPayload,
  SignupPayload,
  VerifyOtpPayload,
  ResendOtpParams,
  SetPasswordPayload,
  LoginData,
} from "@/types/auth";
import { ContactFormData } from "@/validations/form";

export function login(payload: LoginPayload) {
  return apiPost<LoginData>(loginUrl, payload);
}

export function signup(payload: SignupPayload) {
  return apiPost(signupUrl, payload);
}

export function verifyOtp(payload: VerifyOtpPayload) {
  return apiPost<{ token: string }>(verifyOtpUrl, payload);
}

export function resendOtp(params: ResendOtpParams) {
  return apiGet(resendOtpUrl, {
    email: params.email,
    otpType: params.otpType,
  });
}

export function setPassword(payload: SetPasswordPayload) {
  return apiPost(setPasswordUrl, payload);
}

export function saveContactQuery(payload: ContactFormData) {
  return apiPost(contactUsUrl, payload);
}
export function logoutUser() {
  return apiGet(logoutUrl);
}
