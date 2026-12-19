import FeaturedBungalows from "@/components/features/home/FeaturedBungalows";
import GuestTestimonial from "@/components/features/home/GuestTestimonial";
import Hero from "@/components/shared/sections/Hero";
import Animation from "@/components/shared/ui/Animation";
import { ROUTES } from "@/constant/routes";
import { HERO_SLIDER_IMAGES, IMAGES } from "@/constant/constant";
import Link from "next/link";
import { ArrowIcon } from "@/components/shared/ui/Icons";
import Image from "next/image";
import { amenityHighlights } from "@/data";

export default function Home() {
  return (
    <>
      <Hero
        fullHeight
        showScrollHint
        topLabel="A nature sanctuary · Est. 2012"
        title={
          <>
            <span className="block">Dream Valley</span>
            <span className="block italic">Retreat</span>
          </>
        }
        description="Where the valley breathes and time slows down."
        image={IMAGES.HERO_POOL}
        images={HERO_SLIDER_IMAGES}
        imageAlt="Aerial view of Dream Valley Retreat"
        actions={[
          {
            label: "Explore Bungalows",
            href: "#featured-bungalows",
            variant: "primary",
          },
        ]}
      />
      <section className="w-full px-6 py-24 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 md:flex-row md:items-center">
          <Animation className="w-full max-w-lg md:flex-1">
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-block h-px w-5.5 bg-accent-dark" />
              <p className="text-xs font-bold uppercase tracking-[2px] text-accent-dark">
                About the Retreat
              </p>
            </div>
            <h2 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
              Nestled between ancient
              <span className="block italic">peaks and still water</span>
            </h2>
            <p className="mt-8 text-md leading-7 text-brand-dark">
              Dream Valley Retreat is a four-star nature sanctuary set deep in
              the valley, where mornings begin with birdsong and evenings end
              under an open sky. Every villa, trail and table is designed to
              help you slow down and breathe, without ever giving up comfort.
            </p>
            <Link
              href={ROUTES.ABOUT_US}
              className="group mt-10 inline-flex items-center gap-2 border-b border-brand-dark pb-1 text-md font-semibold uppercase tracking-[1px] text-brand transition-colors duration-200 hover:border-accent-dark hover:text-accent-dark"
            >
              Discover our story
              <ArrowIcon className="h-6 w-8 text-brand-dark transition-colors duration-200 group-hover:text-accent-dark" />
            </Link>
          </Animation>
          <Animation
            delay={150}
            className="relative mx-auto w-full max-w-md md:mr-0 md:ml-auto md:flex-1"
          >
            <div className="relative rounded-md aspect-4/5 w-full overflow-hidden bg-line">
              <Image
                src={IMAGES.MOUNTAIN_VIEW}
                alt="Aerial view of a mountain retreat surrounded by lush green hills"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 448px, 100vw"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute -bottom-7 -right-7 h-17 w-17 border border-line"
            />
          </Animation>
        </div>
      </section>
      <FeaturedBungalows />
      <section className="relative w-full overflow-hidden bg-brand-dark px-6 py-24 md:px-16">
        <Image
          src={IMAGES.VALLEY_LAWNS}
          alt="Lush green lawns overlooking a scenic mountain valley"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-16 md:flex-row md:items-center">
          <Animation className="w-full max-w-lg md:flex-1">
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-block h-px w-5.5 bg-accent-dark" />
              <p className="text-xs font-bold uppercase tracking-[2px] text-accent-dark">
                Amenities
              </p>
            </div>
            <h2 className="font-cormorant text-4xl font-light leading-tight text-white md:text-5xl">
              Restore. Reconnect.
              <span className="block italic">Breathe.</span>
            </h2>
            <p className="mt-8 text-md leading-7 text-white/70">
              From morning laps to evenings on the lawn — every corner of Dream
              Valley is designed to return you to stillness.
            </p>
            <Link
              href={ROUTES.AMENITIES}
              className="group mt-10 inline-flex items-center gap-2 border-b border-white pb-1 text-md font-semibold uppercase tracking-[1px] text-white transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Explore amenities
              <ArrowIcon className="h-6 w-8 text-white transition-colors duration-200 group-hover:text-accent" />
            </Link>
          </Animation>
          <ul className="w-full border-t border-white/20 md:flex-1">
            {amenityHighlights.map((amenity, index) => (
              <li key={amenity.number} className="border-b border-white/20">
                <Animation delay={index * 100}>
                  <Link
                    href={amenity.href}
                    className="group flex items-baseline gap-5 py-5 transition-colors duration-200 hover:text-accent"
                  >
                    <span className="text-xs tracking-[2px] text-accent">
                      {amenity.number}
                    </span>
                    <span className="flex-1 text-xl font-light text-white transition-colors duration-200 group-hover:text-accent">
                      {amenity.name}
                    </span>
                    <span className="text-xs uppercase tracking-[2px] text-white/50">
                      {amenity.category}
                    </span>
                  </Link>
                </Animation>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="w-full px-6 py-24 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 md:flex-row md:items-center">
          <Animation className="w-full max-w-lg md:flex-1">
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-block h-px w-5.5 bg-accent-dark" />
              <p className="text-xs font-bold uppercase tracking-[2px] text-accent-dark">
                Restaurant
              </p>
            </div>
            <h2 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
              Flavours drawn
              <span className="block italic">from the valley</span>
            </h2>
            <p className="mt-8 text-md leading-7 text-brand-dark">
              Our kitchen celebrates the seasons — local harvests, foraged herbs
              and slow-fire cooking, served with forest views that make every
              meal a memory.
            </p>
            <Link
              href={ROUTES.RESTAURANT}
              className="group mt-10 inline-flex items-center gap-2 border-b border-brand-dark pb-1 text-md font-semibold uppercase tracking-[1px] text-brand transition-colors duration-200 hover:border-accent-dark hover:text-accent-dark"
            >
              Visit the restaurant
              <ArrowIcon className="h-6 w-8 text-brand-dark transition-colors duration-200 group-hover:text-accent-dark" />
            </Link>
          </Animation>
          <Animation
            delay={150}
            className="relative rounded-md aspect-16/10 w-full overflow-hidden bg-line md:flex-1"
          >
            <Image
              src={IMAGES.DINING}
              alt="Dining area with scenic views of the surrounding forest"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </Animation>
        </div>
      </section>
      <GuestTestimonial />
    </>
  );
}
