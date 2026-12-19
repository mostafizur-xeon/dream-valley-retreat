"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import FormField from "@/components/shared/form/Input";
import Button from "@/components/shared/ui/Button";
import { InlineAlert } from "@/components/shared/toaster/Toaster";

import { ROUTES } from "@/constant/routes";
import {
  setPasswordSchema,
  type SetPasswordFormData,
} from "@/validations/form";
import { useSetPasswordMutation } from "@/queries/form";
import { getApiErrorMessage } from "@/utils/api-error";
import LoadingSpinner from "@/components/shared/ui/LoadingSpinner";
import { RESET_PASSWORD_TOKEN_KEY, ToastType } from "@/constant/constant";

export default function SetPassword() {
  const [apiError, setApiError] = useState<string | null>(null);
  const router = useRouter();
  const setPasswordMutation = useSetPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<SetPasswordFormData>({
    resolver: zodResolver(setPasswordSchema),
    mode: "onChange",
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  async function handleSetPassword(data: SetPasswordFormData) {
    setApiError(null);
    try {
      if (!sessionStorage.getItem(RESET_PASSWORD_TOKEN_KEY)) {
        throw new Error(
          "Your password reset session has expired. Please verify your OTP again.",
        );
      }
      await setPasswordMutation.mutateAsync({ newPassword: data.newPassword });
      sessionStorage.removeItem(RESET_PASSWORD_TOKEN_KEY);
      router.push(ROUTES.LOGIN);
    } catch (error: unknown) {
      setApiError(getApiErrorMessage(error));
    }
  }

  const isLoading = isSubmitting || setPasswordMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(handleSetPassword)}
      noValidate
      className="space-y-6"
    >
      {apiError && <InlineAlert type={ToastType.ERROR} msg={apiError} />}

      <FormField
        label="New password"
        type="password"
        autoComplete="new-password"
        placeholder="Your Password"
        maxLength={64}
        required
        error={errors.newPassword?.message}
        invalid={!!errors.newPassword}
        {...register("newPassword")}
      />

      <FormField
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        placeholder="Repeat password"
        maxLength={64}
        required
        error={errors.confirmPassword?.message}
        invalid={!!errors.confirmPassword}
        {...register("confirmPassword")}
      />

      <Button disabled={!isValid || !isDirty || isLoading} pending={isLoading}>
        {isLoading ? (
          <>
            <LoadingSpinner size={18} />
            <span>SAVING...</span>
          </>
        ) : (
          "SAVE"
        )}
      </Button>
    </form>
  );
}
