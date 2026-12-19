"use client";

import { useState } from "react";
import ArrowButton from "@/components/shared/ui/ArrowButton";
import Animation from "@/components/shared/ui/Animation";
import { testimonials } from "@/data";

export default function GuestTestimonial() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const current = testimonials[index];

  const goPrev = () => setIndex((i) => (i - 1 + total) % total);
  const goNext = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="relative w-full overflow-hidden bg-brand px-6 py-24 md:px-16">
      <Animation className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <span
          aria-hidden="true"
          className="text-5xl font-light leading-none text-accent"
        >
          “
        </span>
        <div
          aria-live="polite"
          className="flex min-h-72 flex-col items-center md:min-h-64"
        >
          <blockquote className="font-cormorant mt-4 text-3xl font-light italic leading-snug text-white md:text-4xl">
            “{current.quote}”
          </blockquote>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[2px] text-white">
            {current.guestName}
          </p>
          <p className="mt-2 text-xs text-white/60">{current.details}</p>
        </div>
        <div className="mt-8 flex items-center gap-4 [&_button]:cursor-pointer">
          <ArrowButton
            direction="left"
            tone="light"
            size="lg"
            ariaLabel="Previous testimonial"
            onClick={goPrev}
          />
          <ArrowButton
            tone="light"
            size="lg"
            ariaLabel="Next testimonial"
            onClick={goNext}
          />
        </div>
      </Animation>
    </section>
  );
}
