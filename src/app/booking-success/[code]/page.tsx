import type { Metadata } from "next";
import { Suspense } from "react";
import BookingSuccessContent from "./BookingSuccessContent";

export const metadata: Metadata = {
  title: "Booking confirmed | Dream Valley Retreat",
  robots: { index: false, follow: false },
};

async function SuccessContent({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  return <BookingSuccessContent code={decodeURIComponent(code)} />;
}

export default function BookingSuccessPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <SuccessContent params={params} />
    </Suspense>
  );
}
