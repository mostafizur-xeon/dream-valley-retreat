import { ROUTES } from "@/constant/routes";
import SignupForm from "@/components/forms/SignupForm";
import AuthForm from "@/components/forms/AuthForm";

export default function SignupPage() {
  return (
    <AuthForm
      staticText={{
        title: "Create an account",
        subTitle: "Save your bookings and earn loyalty points.",
        footerText: "Already have an account?",
        footerLinkText: "Log in",
        footerLinkHref: ROUTES.LOGIN,
      }}
    >
      <SignupForm />
    </AuthForm>
  );
}
