import type { Metadata } from "next";
import cx from "classnames";
import { IMAGES } from "@/constant/constant";
import {
  HOURS,
  MENUS,
  OPEN_HOURS,
  RESERVE_DETAILS,
  RESTAURANT_PHONE_HREF,
} from "@/data";
import type { Menu } from "@/types/types";
import { formatTaka } from "@/utils/booking";
import Hero from "@/components/shared/sections/Hero";
import Animation from "@/components/shared/ui/Animation";
import { CloseIcon } from "@/components/shared/ui/Icons";
import ResortMap from "@/components/features/contact/ResortMap";

export const metadata: Metadata = {
  title: "Restaurant | Dream Valley Retreat",
};

function SectionLabel({
  children,
  tone = "dark",
}: {
  children: string;
  tone?: "dark" | "light";
}) {
  const color = tone === "dark" ? "text-accent-dark" : "text-accent";
  const line = tone === "dark" ? "bg-accent-dark" : "bg-accent";

  return (
    <div className="mb-4 flex items-center gap-3">
      <span className={cx("inline-block h-px w-5.5", line)} />
      <p className={cx("text-xs font-bold uppercase tracking-[2px]", color)}>
        {children}
      </p>
    </div>
  );
}

function MenuSheet({ menu, large = false }: { menu: Menu; large?: boolean }) {
  return (
    <div
      className={cx(
        "rounded-md bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)]",
        large ? "p-4 sm:p-5" : "p-3 sm:p-4",
      )}
    >
      <div
        className={cx(
          "rounded-sm border border-accent/70",
          large ? "px-6 py-8 sm:px-8" : "px-5 py-6",
        )}
      >
        <p className="text-center text-[10px] font-semibold uppercase tracking-[2px] text-accent-dark">
          Dream Valley Retreat
        </p>

        <h3
          className={cx(
            "mt-3 text-center font-cormorant text-brand-dark",
            large ? "text-3xl" : "text-2xl",
          )}
        >
          {menu.title}
        </h3>

        <span className="mx-auto mt-3 block h-px w-8 bg-line" />

        <ul className={cx("mt-5", large ? "space-y-4" : "space-y-3")}>
          {menu.items.map((item) => (
            <li
              key={item.name}
              className={cx(
                "flex items-baseline justify-between gap-4 text-brand-dark",
                large ? "text-sm" : "text-xs",
              )}
            >
              <span className="min-w-0">{item.name}</span>
              <span className="shrink-0 text-muted">
                {formatTaka(item.price)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function RestaurantPage() {
  return (
    <>
      <Hero
        showTopLabelLine
        topLabel="Restaurant"
        title={
          <>
            <span className="block">Flavours drawn</span>
            <span className="block italic">from the valley</span>
          </>
        }
        description="Fresh local dishes, cooked daily and served with views of the Sreemangal tea gardens."
        image={IMAGES.DINING}
        imageAlt="Dining area with large windows looking onto the forest"
      />

      <section className="w-full bg-surface px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
          <Animation className="min-w-0 flex-1">
            <SectionLabel>Opening hours</SectionLabel>

            <h2 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
              Open every day
            </h2>

            <p className="mt-4 max-w-lg text-md leading-6 text-muted">
              Breakfast, lunch and dinner, cooked fresh and served with views of
              the tea gardens. Open to resort guests and visitors.
            </p>

            <div className="mt-8 rounded-md bg-white shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line-light px-5 py-4 sm:px-6">
                <p className="text-sm font-semibold text-brand-dark">
                  Restaurant open
                </p>
                <p className="text-sm font-semibold text-brand-dark">
                  {OPEN_HOURS}
                </p>
              </div>

              <ul>
                {HOURS.map((slot) => (
                  <li
                    key={slot.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line-light px-5 py-4 last:border-b-0 sm:px-6"
                  >
                    <span className="text-sm text-brand-dark">
                      {slot.label}
                    </span>
                    <span className="text-xs text-muted">{slot.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-[11px] text-muted">
              Timings may change on public holidays. Please call ahead for
              groups of 8 or more.
            </p>
          </Animation>

          <Animation delay={150} className="w-full lg:w-96 lg:shrink-0">
            <aside className="w-full rounded-md bg-brand p-6 sm:p-8">
              <SectionLabel tone="light">Talk to us</SectionLabel>

              <h2 className="font-cormorant text-3xl font-light leading-tight text-white">
                Reserve a table
              </h2>

              <p className="mt-4 text-md leading-6 text-white/70">
                Planning a meal, a birthday or a group dinner? Call or WhatsApp
                the restaurant and we’ll keep a table ready for you.
              </p>

              <a
                href={RESTAURANT_PHONE_HREF}
                className="mt-6 flex w-full items-center justify-center rounded-[9px] bg-accent px-6 py-3.5 text-md font-semibold uppercase tracking-[1px] text-brand-dark transition-transform duration-200 hover:scale-105"
              >
                Call to reserve
              </a>

              <dl className="mt-8 space-y-5">
                {RESERVE_DETAILS.map((detail) => (
                  <div key={detail.label}>
                    <dt className="text-xs uppercase tracking-[2px] text-accent">
                      {detail.label}
                    </dt>
                    <dd className="mt-1 break-words text-md text-white">
                      <a
                        href={detail.href}
                        className="transition-colors duration-200 hover:text-accent"
                      >
                        {detail.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Animation>
        </div>
      </section>

      <section className="w-full bg-surface-light px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <Animation>
            <SectionLabel>Menu</SectionLabel>

            <h2 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
              Our menu
            </h2>

            <p className="mt-4 max-w-md text-md leading-6 text-muted">
              A taste of what’s cooking. Dishes change with the seasons, so ask
              our team about today’s specials.
            </p>
          </Animation>

          <div className="mt-10 flex flex-wrap gap-6">
            {MENUS.map((menu, index) => (
              <Animation
                key={menu.id}
                delay={(index % 3) * 150}
                className="min-w-0 basis-full sm:basis-[calc(50%-0.75rem)] lg:basis-[calc(33.333%-1rem)]"
              >
                <button
                  type="button"
                  popoverTarget={`menu-${menu.id}`}
                  aria-label={`View the ${menu.title} menu full size`}
                  className="block w-full cursor-zoom-in text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark"
                >
                  <MenuSheet menu={menu} />
                </button>

                <h4 className="mt-4 text-sm font-medium text-brand-dark">
                  {menu.title} menu
                </h4>
                <p className="mt-1 text-xs text-muted">Tap to view full size</p>

                <div
                  id={`menu-${menu.id}`}
                  popover="auto"
                  className="m-auto max-h-[92dvh] w-[min(92vw,30rem)] overflow-y-auto border-0 bg-transparent p-0 backdrop:bg-black/60"
                >
                  <div className="relative">
                    <MenuSheet menu={menu} large />

                    <button
                      type="button"
                      popoverTarget={`menu-${menu.id}`}
                      popoverTargetAction="hide"
                      aria-label="Close menu"
                      className="absolute right-3 top-3 flex size-9 cursor-pointer items-center justify-center rounded-full border border-brand-dark bg-white text-brand-dark transition-colors hover:bg-surface"
                    >
                      <CloseIcon className="size-4" />
                    </button>
                  </div>
                </div>
              </Animation>
            ))}
          </div>
        </div>
      </section>

      <ResortMap />
    </>
  );
}
