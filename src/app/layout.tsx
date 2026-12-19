import type { Metadata } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import cx from "classnames";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import QueryProvider from "@/providers/QueryProvider";
import "./globals.css";

const cormorant = localFont({
  src: "../../public/fonts/CormorantGaramond/CormorantGaramond-Regular.woff2",
  variable: "--font-cormorant",
});

const jakartaSans = localFont({
  src: "../../public/fonts/PlusJakartaSans/PlusJakartaSans-Regular.woff2",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Dream Valley Retreat",
  description:
    "A four-star nature sanctuary in the valley, designed for those who seek calm over crowds.",
  icons: {
    icon: [
      {
        url: "/icons/favicon-dark.ico",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icons/favicon-light.ico",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cx(
        cormorant.variable,
        jakartaSans.variable,
        "h-full antialiased",
      )}
    >
      <body className="min-h-full flex flex-col font-jakarta">
        <QueryProvider>
          <Suspense fallback={null}>
            <Header />
          </Suspense>
          <main className="pt-19 flex-1">{children}</main>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
