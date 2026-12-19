"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { verifyOtpSchema, type VerifyOtpFormData } from "@/validations/form";
import { useVerifyOtpMutation, useResendOtpMutation } from "@/queries/form";
import { getApiErrorMessage } from "@/utils/api-error";
import { clearVerificationContext, setAuthCookie } from "@/utils/auth-cookie";
import { useAuthStore } from "@/store/authStore";
import { ROUTES } from "@/constant/routes";
import type { VerifyOtp } from "@/types/auth";

import Button from "@/components/shared/ui/Button";
import OtpInput from "@/components/shared/form/OtpInput";
import { InlineAlert } from "@/components/shared/toaster/Toaster";
import LoadingSpinner from "@/components/shared/ui/LoadingSpinner";
import useCountdown from "@/hooks/useCountdown";
import {
  OTP_LENGTH,
  OtpType,
  RESET_PASSWORD_TOKEN_KEY,
  ToastType,
} from "@/constant/constant";

export default function VerifyEmailOtp({ email, otpType }: VerifyOtp) {
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const verifyOtpMutation = useVerifyOtpMutation();
  const resendOtpMutation = useResendOtpMutation();

  const { seconds, isActive, resetCountdown } = useCountdown(30);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<VerifyOtpFormData>({
    resolver: zodResolver(verifyOtpSchema),
    mode: "onChange",
    defaultValues: {
      email,
      otp: "",
      otpType,
    },
  });

  async function handleVerifyOtp(data: VerifyOtpFormData) {
    setApiError(null);
    setSuccessMessage(null);

    try {
      const result = await verifyOtpMutation.mutateAsync({
        email,
        otp: data.otp,
        otpType,
      });

      if (otpType === OtpType.RESET_PASSWORD) {
        sessionStorage.setItem(RESET_PASSWORD_TOKEN_KEY, result.data.token);

        await clearVerificationContext();
        router.push(ROUTES.SET_PASSWORD);
        return;
      }

      await setAuthCookie(result.data.token);
      setAuth(result.data.token, null);
      await clearVerificationContext();
      router.push(ROUTES.HOME);
    } catch (error: unknown) {
      setApiError(getApiErrorMessage(error));
    }
  }

  async function handleResendOtp() {
    if (isActive || isResendingRequest()) return;

    setApiError(null);
    setSuccessMessage(null);

    try {
      await resendOtpMutation.mutateAsync({
        email,
        otpType,
      });

      resetCountdown();
      setSuccessMessage("A new verification code has been sent.");
    } catch (error: unknown) {
      setApiError(getApiErrorMessage(error));
    }
  }

  const isLoading = isSubmitting || verifyOtpMutation.isPending;
  const isResending = resendOtpMutation.isPending;

  function isResendingRequest() {
    return resendOtpMutation.isPending || isLoading;
  }

  return (
    <form
      onSubmit={handleSubmit(handleVerifyOtp)}
      noValidate
      className="space-y-6"
    >
      {apiError && <InlineAlert type={ToastType.ERROR} msg={apiError} />}

      {successMessage && (
        <p role="status" className="text-center text-sm text-green-700">
          {successMessage}
        </p>
      )}

      <Controller
        name="otp"
        control={control}
        render={({ field }) => (
          <OtpInput
            label="Verification code"
            name="otp"
            length={OTP_LENGTH}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={errors.otp?.message}
          />
        )}
      />

      <Button
        disabled={!isValid || !isDirty || isLoading || isResending}
        pending={isLoading}
      >
        {isLoading ? (
          <>
            <LoadingSpinner size={18} />
            <span>Verifying...</span>
          </>
        ) : otpType === OtpType.RESET_PASSWORD ? (
          "VERIFY CODE"
        ) : (
          "VERIFY AND CREATE ACCOUNT"
        )}
      </Button>

      <p className="text-center text-md text-muted">
        Didn’t get the code?&nbsp;
        <button
          type="button"
          disabled={isResending || isLoading || isActive}
          onClick={handleResendOtp}
          className="cursor-pointer inline-flex items-center gap-2 font-semibold text-brand underline underline-offset-4 transition hover:text-accent-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isResending ? (
            <>
              <LoadingSpinner size={14} />
              Sending...
            </>
          ) : isActive ? (
            `Resend in 00:${String(seconds).padStart(2, "0")}`
          ) : (
            "Resend OTP"
          )}
        </button>
      </p>
    </form>
  );
}
