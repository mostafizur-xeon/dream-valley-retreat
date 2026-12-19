"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@/components/shared/form/Input";
import Button from "@/components/shared/ui/Button";
import { InlineAlert } from "@/components/shared/toaster/Toaster";
import LoadingSpinner from "@/components/shared/ui/LoadingSpinner";
import { useContactMutation } from "@/queries/form";
import { ContactFormData, contactSchema } from "@/validations/form";
import { getApiErrorMessage } from "@/utils/api-error";
import { ToastType } from "@/constant/constant";

export default function ContactForm() {
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSent, setIsSent] = useState(false);
  const contact = useContactMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      mobileNumber: "",
      subject: "",
      message: "",
    },
  });

  async function handleContact(data: ContactFormData) {
    setApiError(null);
    setIsSent(false);
    try {
      await contact.mutateAsync({
        ...data,
        mobileNumber: data.mobileNumber || undefined,
      });
      setIsSent(true);
      reset();
    } catch (error: unknown) {
      setApiError(getApiErrorMessage(error));
    }
  }

  const isLoading = isSubmitting || contact.isPending;

  return (
    <form
      onSubmit={handleSubmit(handleContact)}
      noValidate
      className="space-y-6"
    >
      {apiError && <InlineAlert type={ToastType.ERROR} msg={apiError} />}
      {isSent && (
        <InlineAlert
          type={ToastType.SUCCESS}
          msg="Thank you! Your inquiry has been sent. We usually reply within a day."
        />
      )}
      <div className="flex flex-col gap-6 sm:flex-row">
        <div className="min-w-0 flex-1">
          <Input
            label="Full name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            maxLength={50}
            required
            error={errors.fullName?.message}
            invalid={!!errors.fullName}
            {...register("fullName")}
          />
        </div>
        <div className="min-w-0 flex-1">
          <Input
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
        </div>
      </div>
      <div className="flex flex-col gap-6 sm:flex-row">
        <div className="min-w-0 flex-1">
          <Input
            label="Mobile number"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            maxLength={20}
            error={errors.mobileNumber?.message}
            invalid={!!errors.mobileNumber}
            {...register("mobileNumber")}
          />
        </div>
        <div className="min-w-0 flex-1">
          <Input
            label="Subject"
            type="text"
            placeholder="What is it about?"
            maxLength={70}
            required
            error={errors.subject?.message}
            invalid={!!errors.subject}
            {...register("subject")}
          />
        </div>
      </div>
      <Input
        label="Message"
        type="textarea"
        placeholder="Write your message"
        maxLength={150}
        required
        error={errors.message?.message}
        invalid={!!errors.message}
        {...register("message")}
      />
      <Button disabled={!isValid || !isDirty || isLoading} pending={isLoading}>
        {isLoading ? (
          <>
            <LoadingSpinner size={18} />
            <span>Sending…</span>
          </>
        ) : (
          "Send inquiry"
        )}
      </Button>
    </form>
  );
}
