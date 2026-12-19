import { ROUTES } from "@/constant/routes";
import LoginForm from "@/components/forms/LoginForm";
import AuthForm from "@/components/forms/AuthForm";

export default function LoginPage() {
  return (
    <AuthForm
      staticText={{
        title: "Welcome back",
        subTitle: "Log in to see your bookings and loyalty points.",
        footerText: "New here?",
        footerLinkText: "Create an account",
        footerLinkHref: ROUTES.SIGNUP,
      }}
    >
      <LoginForm />
    </AuthForm>
  );
}
