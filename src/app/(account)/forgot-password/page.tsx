import ForgotPassword from "@/components/forms/ForgotPassword";
import AuthForm from "@/components/forms/AuthForm";
import { ROUTES } from "@/constant/routes";

export default function ForgotPasswordPage() {
  return (
    <AuthForm
      staticText={{
        title: "Reset your password",
        subTitle:
          "Enter the email address of your account and we’ll send you a reset link.",
        footerText: "Remember your password?",
        footerLinkText: "Back to login",
        footerLinkHref: ROUTES.LOGIN,
      }}
    >
      <ForgotPassword />
    </AuthForm>
  );
}
