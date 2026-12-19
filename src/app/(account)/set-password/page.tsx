import SetPassword from "@/components/forms/SetPassword";
import AuthForm from "@/components/forms/AuthForm";
import { ROUTES } from "@/constant/routes";

export default function SetPasswordPage() {
  return (
    <AuthForm
      staticText={{
        title: "Set a new password",
        subTitle: "Choose a new password for your account.",
        footerText: "Remember your password?",
        footerLinkText: "Back to login",
        footerLinkHref: ROUTES.LOGIN,
      }}
    >
      <SetPassword />
    </AuthForm>
  );
}
