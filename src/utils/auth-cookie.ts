"use server";

import { cookies } from "next/headers";
import { OtpType } from "@/constant/constant";

export async function setAuthCookie(token: string) {
  const cookieStore = await cookies();

  cookieStore.set("accessToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
  });
}

export async function clearAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete("accessToken");
}

export async function setVerificationContext(email: string, otpType: OtpType) {
  const cookieStore = await cookies();

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 2,
  };

  cookieStore.set("verificationEmail", email.trim().toLowerCase(), options);

  cookieStore.set("verificationType", otpType, options);
}

export async function getVerificationContext() {
  const cookieStore = await cookies();

  return {
    email: cookieStore.get("verificationEmail")?.value || null,
    otpType: cookieStore.get("verificationType")?.value || null,
  };
}

export async function clearVerificationContext() {
  const cookieStore = await cookies();

  cookieStore.delete("verificationEmail");
  cookieStore.delete("verificationType");
}
