import { Suspense } from "react";
import { redirect } from "next/navigation";
import AuthForm from "@/components/forms/AuthForm";
import { getVerificationContext } from "@/utils/auth-cookie";
import VerifyEmailOtp from "@/components/forms/VerifyEmailOtp";
import { ROUTES } from "@/constant/routes";
import { OtpType } from "@/constant/constant";

export default function VerifyEmail() {
  return (
    <Suspense fallback={<p>Loading verification page...</p>}>
      <VerifyEmailContent />
    </Suspense>
  );
}

async function VerifyEmailContent() {
  const { email, otpType } = await getVerificationContext();

  const isValidOtpType = Object.values(OtpType).some(
    (value) => value === otpType,
  );

  if (!email || !isValidOtpType) {
    redirect(ROUTES.SIGNUP);
  }

  return (
    <AuthForm
      staticText={{
        title: "Check your email",
        subTitle: `We've sent a 6-digit code to ${email}. Code expires in 5 minutes.`,
        footerLinkHref: ROUTES.LOGIN,
      }}
    >
      <VerifyEmailOtp email={email} otpType={otpType as OtpType} />
    </AuthForm>
  );
}
