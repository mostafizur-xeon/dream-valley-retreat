"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import FormField from "@/components/shared/form/Input";
import Button from "@/components/shared/ui/Button";
import { InlineAlert } from "@/components/shared/toaster/Toaster";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from "@/validations/form";
import { setVerificationContext } from "@/utils/auth-cookie";
import { getApiErrorMessage } from "@/utils/api-error";
import { ROUTES } from "@/constant/routes";
import { useResendOtpMutation } from "@/queries/form";
import LoadingSpinner from "@/components/shared/ui/LoadingSpinner";
import { OtpType, ToastType } from "@/constant/constant";

export default function ForgotPassword() {
  const [apiError, setApiError] = useState<string | null>(null);
  const router = useRouter();
  const resendOtpMutation = useResendOtpMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onChange",
    defaultValues: { email: "" },
  });

  const handleForgotPassword = async (data: ForgotPasswordFormData) => {
    setApiError(null);
    const email = data.email.trim().toLowerCase();

    try {
      await resendOtpMutation.mutateAsync({
        email,
        otpType: OtpType.RESET_PASSWORD,
      });
      await setVerificationContext(email, OtpType.RESET_PASSWORD);
      router.push(ROUTES.VERIFY_EMAIL);
    } catch (error: unknown) {
      setApiError(getApiErrorMessage(error));
    }
  };

  const isLoading = isSubmitting || resendOtpMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(handleForgotPassword)}
      noValidate
      className="space-y-6"
    >
      {apiError && <InlineAlert type={ToastType.ERROR} msg={apiError} />}
      <FormField
        label="Email"
        type="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="name@email.com"
        maxLength={254}
        required
        error={errors.email?.message}
        invalid={!!errors.email}
        {...register("email")}
      />
      <Button disabled={!isValid || !isDirty || isLoading} pending={isLoading}>
        {isLoading ? (
          <>
            <LoadingSpinner size={18} />
            <span>PLEASE WAIT...</span>
          </>
        ) : (
          "SEND OTP"
        )}
      </Button>
    </form>
  );
}
