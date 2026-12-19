"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import cx from "classnames";
import { HeroAction, PageHeroProps } from "@/types/types";

const variantClasses: Record<NonNullable<HeroAction["variant"]>, string> = {
  primary: "bg-accent text-brand-dark",
  outline: "border border-white text-white",
};

const ACTION_BASE =
  "px-6 py-3.5 text-md rounded-[9px] font-semibold uppercase tracking-[1px] transition-transform duration-200 hover:scale-105";

export default function Hero({
  topLabel,
  title,
  description,
  image,
  images,
  imageAlt,
  actions,
  fullHeight = false,
  showScrollHint = false,
  showTopLabelLine = false,
  priority = true,
  slideInterval = 5000,
}: PageHeroProps) {
  const slides = images && images.length > 0 ? images : [image];
  const hasSlider = slides.length > 1;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!hasSlider) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, slideInterval);

    return () => clearInterval(timer);
  }, [hasSlider, slides.length, slideInterval, active]);

  return (
    <section
      className={cx(
        "relative -mt-19 flex w-full items-center justify-center overflow-hidden bg-brand",
        fullHeight ? "h-screen min-h-140" : "min-h-95 pt-43 pb-24 md:min-h-115",
      )}
    >
      {slides.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={imageAlt}
          fill
          priority={priority && index === 0}
          aria-hidden={index !== active}
          className={cx(
            "object-cover transition-opacity duration-1000 ease-in-out",
            index === active ? "opacity-100" : "opacity-0",
          )}
          sizes="100vw"
        />
      ))}
      <div className="absolute inset-0 bg-brand-dark/45" />
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center text-white">
        <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[3px] text-accent">
          {showTopLabelLine && <span className="h-px w-8 bg-accent" />}
          {topLabel}
        </p>
        <h1 className="font-cormorant text-5xl font-light leading-tight md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 text-md text-white/80">{description}</p>
        {actions && actions.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {actions.map((action) => {
              const classes = cx(
                ACTION_BASE,
                variantClasses[action.variant || "primary"],
              );

              if (action.href.startsWith("#")) {
                return (
                  <a
                    key={action.label}
                    href={action.href}
                    onClick={(event) => {
                      event.preventDefault();
                      document.querySelector(action.href)?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }}
                    className={classes}
                  >
                    {action.label}
                  </a>
                );
              }

              return (
                <Link key={action.label} href={action.href} className={classes}>
                  {action.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
      {hasSlider && (
        <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === active}
              onClick={() => setActive(index)}
              className={cx(
                "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                index === active ? "w-8 bg-accent" : "w-4 bg-white/60",
              )}
            />
          ))}
        </div>
      )}
      {showScrollHint && (
        <div className="absolute bottom-10 right-10 z-10 hidden flex-col items-center gap-3 text-white md:flex">
          <span className="text-xs uppercase tracking-[2px]">Scroll</span>
          <span className="h-10 w-px bg-white/70" />
        </div>
      )}
    </section>
  );
}
