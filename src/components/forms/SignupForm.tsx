"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import FormField from "@/components/shared/form/Input";
import Button from "@/components/shared/ui/Button";
import { InlineAlert } from "@/components/shared/toaster/Toaster";
import { ROUTES } from "@/constant/routes";
import { useSignupMutation } from "@/queries/form";
import { signupSchema } from "@/validations/form";
import { getApiErrorMessage } from "@/utils/api-error";
import LoadingSpinner from "@/components/shared/ui/LoadingSpinner";
import { setVerificationContext } from "@/utils/auth-cookie";
import { OtpType, ToastType } from "@/constant/constant";

type SignupFormValues = z.input<typeof signupSchema>;
type SignupFormData = z.output<typeof signupSchema>;

export default function SignupForm() {
  const [apiError, setApiError] = useState<string | null>(null);

  const router = useRouter();
  const signup = useSignupMutation();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<SignupFormValues, unknown, SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      mobileNumber: "",
      address: "",
      gender: "",
      password: "",
    },
  });

  async function handleSignUp(data: SignupFormData) {
    setApiError(null);

    try {
      await signup.mutateAsync(data);
      await setVerificationContext(data.email, OtpType.SIGNUP);
      router.push(ROUTES.VERIFY_EMAIL);
    } catch (error: unknown) {
      setApiError(getApiErrorMessage(error));
    }
  }

  const isLoading = isSubmitting || signup.isPending;

  return (
    <form
      onSubmit={handleSubmit(handleSignUp)}
      noValidate
      className="space-y-6"
    >
      {apiError && <InlineAlert type={ToastType.ERROR} msg={apiError} />}

      <FormField
        label="Full name"
        {...register("fullName")}
        error={errors.fullName?.message}
        invalid={!!errors.fullName}
        type="text"
        autoComplete="name"
        placeholder="Your name"
        maxLength={50}
        required
      />

      <FormField
        label="Email"
        {...register("email")}
        error={errors.email?.message}
        invalid={!!errors.email}
        type="email"
        autoComplete="email"
        placeholder="name@email.com"
        maxLength={254}
        required
      />

      <FormField
        label="Mobile number"
        {...register("mobileNumber")}
        error={errors.mobileNumber?.message}
        invalid={!!errors.mobileNumber}
        type="tel"
        autoComplete="tel"
        placeholder="Mobile number"
        maxLength={15}
        required
      />

      <FormField
        label="Address"
        {...register("address")}
        error={errors.address?.message}
        invalid={!!errors.address}
        type="text"
        autoComplete="street-address"
        placeholder="Your address"
        maxLength={300}
        required
      />

      <Controller
        name="gender"
        control={control}
        render={({ field }) => (
          <FormField
            label="Gender"
            name={field.name}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={errors.gender?.message}
            invalid={!!errors.gender}
            type="select"
            placeholder="Select gender"
            options={[
              { label: "Male", value: "male" },
              { label: "Female", value: "female" },
              { label: "Other", value: "other" },
            ]}
            required
          />
        )}
      />

      <FormField
        label="Password"
        {...register("password")}
        error={errors.password?.message}
        invalid={!!errors.password}
        type="password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        hint="Use 8–64 characters."
        maxLength={64}
        required
      />

      <Button disabled={!isValid || !isDirty || isLoading} pending={isLoading}>
        {isLoading ? (
          <>
            <LoadingSpinner size={18} />
            <span>Signing up...</span>
          </>
        ) : (
          "Sign Up"
        )}
      </Button>
    </form>
  );
}
