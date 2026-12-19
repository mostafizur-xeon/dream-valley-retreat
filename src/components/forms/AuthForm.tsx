import Link from "next/link";
import { ReactNode } from "react";
import Image from "next/image";

type FormStaticText = {
  title: string;
  subTitle: string;
  footerText?: string;
  footerLinkText?: string;
  footerLinkHref: string;
};

type AuthFormProps = {
  children: ReactNode;
  staticText: FormStaticText;
};

export default function AuthForm({ children, staticText }: AuthFormProps) {
  return (
    <main className="flex min-h-screen w-full flex-col md:flex-row">
      <section className="relative h-48 w-full shrink-0 overflow-hidden bg-brand sm:h-64 md:min-h-screen md:h-auto md:w-1/2">
        <Image
          src="/images/04-retreat-in-the-mountains.webp"
          alt="Aerial view of a mountain retreat surrounded by lush green hills"
          fill
          priority
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </section>

      <section className="flex w-full flex-1 items-start justify-center px-6 py-10 sm:px-10 sm:py-12 md:min-h-screen md:w-1/2 md:items-center md:px-12 lg:px-20">
        <div className="w-full max-w-97.5 sm:max-w-md md:max-w-97.5">
          <div className="mb-6 md:mb-8">
            <h1 className="font-cormorant text-4xl font-medium tracking-tight text-brand sm:text-5xl">
              {staticText.title}
            </h1>

            <p className="mt-2 text-md leading-6 text-muted">
              {staticText.subTitle}
            </p>
          </div>

          {children}

          <p className="mt-6 text-center text-sm text-muted">
            {staticText.footerText}&nbsp;
            <Link
              href={staticText.footerLinkHref}
              className="font-medium text-brand-dark underline underline-offset-4"
            >
              {staticText.footerLinkText}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
