"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import FormField from "@/components/shared/form/Input";
import Button from "@/components/shared/ui/Button";
import { InlineAlert } from "@/components/shared/toaster/Toaster";

import { ROUTES, getRedirectPathByRole } from "@/constant/routes";
import { type LoginFormData, loginSchema } from "@/validations/form";
import { useLoginMutation } from "@/queries/form";
import { useAuthStore } from "@/store/authStore";
import { setAuthCookie } from "@/utils/auth-cookie";
import { getApiErrorMessage } from "@/utils/api-error";
import LoadingSpinner from "@/components/shared/ui/LoadingSpinner";
import { ToastType } from "@/constant/constant";

type LoginFormProps = {
  onSuccess?: () => void;
  submitLabel?: string;
};

export default function LoginForm({
  onSuccess,
  submitLabel = "Log In",
}: LoginFormProps) {
  const [apiError, setApiError] = useState<string | null>(null);
  const router = useRouter();
  const login = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function handleLogin(data: LoginFormData) {
    setApiError(null);

    try {
      const result = await login.mutateAsync(data);
      const { token, _id, fullName, email, role } = result.data;

      await setAuthCookie(token);
      useAuthStore.getState().setAuth(token, { _id, fullName, email, role });

      if (role === "admin") {
        router.replace(ROUTES.ADMIN_BUNGALOWS);
        return;
      }

      if (onSuccess) {
        onSuccess();
        return;
      }

      router.push(getRedirectPathByRole(role));
    } catch (error: unknown) {
      setApiError(getApiErrorMessage(error));
    }
  }

  const isLoading = isSubmitting || login.isPending;

  return (
    <form onSubmit={handleSubmit(handleLogin)} noValidate className="space-y-6">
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

      <FormField
        label="Password"
        type="password"
        autoComplete="current-password"
        placeholder="Your Password"
        maxLength={64}
        required
        error={errors.password?.message}
        invalid={!!errors.password}
        {...register("password")}
      />

      <div className="-mt-2 flex justify-end">
        <Link
          href={ROUTES.FORGOT_PASSWORD}
          className="text-md font-medium text-brand underline underline-offset-4 transition hover:text-accent-dark"
        >
          Forgot password?
        </Link>
      </div>

      <Button disabled={!isValid || !isDirty || isLoading} pending={isLoading}>
        {isLoading ? (
          <>
            <LoadingSpinner size={18} />
            <span>Logging in…</span>
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </form>
  );
}
