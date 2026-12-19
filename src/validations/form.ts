import { z } from "zod";
import {
  ERROR_MESSAGES,
  Gender,
  OtpType,
  REGEX_EXP,
} from "@/constant/constant";

export const loginSchema = z.strictObject({
  email: z.email({ error: ERROR_MESSAGES.INVLD_EMAIL }).toLowerCase(),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(64, "Password must be at most 64 characters")
    .regex(
      REGEX_EXP.PASSWORD_STRONG,
      "Password must contain uppercase, lowercase, digit and special character",
    ),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const signupSchema = z.strictObject({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(50, "Full name must not exceed 50 characters"),

  email: z.email({ error: ERROR_MESSAGES.INVLD_EMAIL }).toLowerCase(),

  mobileNumber: z
    .string()
    .trim()
    .regex(REGEX_EXP.MOBILE, ERROR_MESSAGES.INVLD_MOB),

  gender: z.union([z.literal(""), z.enum(Object.values(Gender))]).pipe(
    z.enum(Object.values(Gender), {
      error: "Please select your gender",
    }),
  ),

  address: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .max(300, "Address must not exceed 300 characters"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(64, "Password must be at most 64 characters")
    .regex(/[A-Z]/, ERROR_MESSAGES.PWD_UPPERCASE)
    .regex(/[a-z]/, ERROR_MESSAGES.PWD_LOWERCASE)
    .regex(/[0-9]/, ERROR_MESSAGES.PWD_DIGIT)
    .regex(/[^A-Za-z0-9]/, ERROR_MESSAGES.PWD_SPECIAL),
});

export type SignupFormData = z.infer<typeof signupSchema>;

export const verifyOtpSchema = z.strictObject({
  email: z.email({ error: ERROR_MESSAGES.INVLD_EMAIL }).toLowerCase(),

  otp: z
    .string()
    .length(6, ERROR_MESSAGES.INVLD_OTP)
    .regex(/^[A-Z0-9]{6}$/, ERROR_MESSAGES.INVLD_OTP),

  otpType: z.enum([OtpType.SIGNUP, OtpType.RESET_PASSWORD]),
});

export type VerifyOtpFormData = z.infer<typeof verifyOtpSchema>;

export const forgotPasswordSchema = z.strictObject({
  email: z.email({ error: ERROR_MESSAGES.INVLD_EMAIL }).toLowerCase(),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export const setPasswordSchema = z
  .strictObject({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(64, "Password must be at most 64 characters")
      .regex(/[A-Z]/, ERROR_MESSAGES.PWD_UPPERCASE)
      .regex(/[a-z]/, ERROR_MESSAGES.PWD_LOWERCASE)
      .regex(/[0-9]/, ERROR_MESSAGES.PWD_DIGIT)
      .regex(/[^A-Za-z0-9]/, ERROR_MESSAGES.PWD_SPECIAL),

    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SetPasswordFormData = z.infer<typeof setPasswordSchema>;

export const contactSchema = z.strictObject({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(50, "Full name must not exceed 50 characters"),
  email: z.email({ error: ERROR_MESSAGES.INVLD_EMAIL }).toLowerCase(),
  mobileNumber: z
    .string()
    .trim()
    .transform((val) => val.replace(/\s+/g, ""))
    .refine((val) => val === "" || REGEX_EXP.MOBILE.test(val), {
      message: ERROR_MESSAGES.INVLD_MOB,
    })
    .optional(),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters")
    .max(70, "Subject must not exceed 70 characters"),
  message: z
    .string()
    .trim()
    .min(3, "Message must be at least 3 characters")
    .max(150, "Message must not exceed 150 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
