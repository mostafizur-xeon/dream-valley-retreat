import { Gender, OtpType } from "@/constant/constant";

export type LoginPayload = {
  email: string;
  password: string;
};

export type SignupPayload = {
  fullName: string;
  email: string;
  mobileNumber: string;
  gender: Gender;
  address: string;
  password: string;
};

export type TokenData = {
  token: string;
};

export type UserRole = "admin" | "user";

export type AuthUser = {
  _id: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  gender: Gender;
  address: string;
  role: UserRole;
};

export type LoginData = TokenData & AuthUser;
export type VerifyOtp = {
  email: string;
  otpType: OtpType;
};

export type VerifyOtpPayload = {
  email: string;
  otp: string;
  otpType: OtpType;
};
export type ResendOtp = { email: string; otpType: OtpType };

export type ResendOtpParams = {
  email: string;
  otpType: OtpType;
};

export type SetPasswordPayload = {
  newPassword: string;
};
