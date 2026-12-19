import { useMutation } from "@tanstack/react-query";

import type {
  ContactFormData,
  LoginFormData,
  SignupFormData,
  VerifyOtpFormData,
} from "@/validations/form";

import {
  login,
  resendOtp,
  signup,
  verifyOtp,
  setPassword,
  saveContactQuery,
} from "@/services/auth";

import type { ResendOtpParams, SetPasswordPayload } from "@/types/auth";
import { useAuthStore } from "@/store/authStore";

export function useLoginMutation() {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: (data: LoginFormData) => login(data),
    onSuccess: (res) => {
      const { token, ...user } = res.data;
      setAuth(token, user);
    },
  });
}

export function useSignupMutation() {
  return useMutation({
    mutationFn: (data: SignupFormData) => signup(data),
  });
}

export function useVerifyOtpMutation() {
  return useMutation({
    mutationFn: (data: VerifyOtpFormData) => verifyOtp(data),
  });
}

export function useResendOtpMutation() {
  return useMutation({
    mutationFn: (data: ResendOtpParams) => resendOtp(data),
  });
}

export function useSetPasswordMutation() {
  return useMutation({
    mutationFn: (data: SetPasswordPayload) => setPassword(data),
  });
}

export function useContactMutation() {
  return useMutation({
    mutationFn: (data: ContactFormData) => saveContactQuery(data),
  });
}
