import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/shared/sections/Hero";
import Animation from "@/components/shared/ui/Animation";
import { IMAGES } from "@/constant/constant";
import { amenities, nearbyPlaces } from "@/data";

export const metadata: Metadata = {
  title: "Amenities | Dream Valley Retreat",
};

type Amenity = (typeof amenities)[number];
type NearbyPlace = (typeof nearbyPlaces)[number];

const MAP_LABELS = {
  town: "Nearest town",
  garden: "Tea gardens",
  road: "Valley Road",
};

const TOWN_BLOCKS = [
  [38, 150],
  [54, 158],
  [70, 149],
  [51, 172],
  [86, 160],
];

const PAGE_LINKS = [
  ...amenities.map((amenity) => ({
    label: amenity.navLabel,
    href: `#${amenity.id}`,
  })),
  { label: "Things to do nearby", href: "#nearby" },
];

function PageNav() {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-19 z-30 border-b border-line bg-surface px-6 md:px-16"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto whitespace-nowrap sm:gap-8">
        <p className="shrink-0 py-4 text-[11px] font-medium uppercase tracking-[2px] text-muted">
          On this page
        </p>
        {PAGE_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="shrink-0 py-4 text-xs text-brand-dark transition-colors duration-200 hover:text-accent-dark"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function AmenityIntro({
  amenity,
  number,
}: {
  amenity: Amenity;
  number: string;
}) {
  return (
    <>
      <p className="font-cormorant text-3xl font-light text-accent-dark">
        {number}
      </p>
      <div className="mt-3 flex items-center gap-3">
        <span className="inline-block h-px w-5.5 bg-accent-dark" />
        <p className="text-[10px] font-bold uppercase tracking-[2px] text-accent-dark">
          {amenity.label}
        </p>
      </div>
      <h2 className="mt-4 font-cormorant text-3xl font-light leading-tight text-brand md:text-4xl">
        {amenity.title}
        <span className="block italic">{amenity.titleItalic}</span>
      </h2>
    </>
  );
}

function AmenityDetails({ details }: { details: Amenity["details"] }) {
  return (
    <dl className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:gap-6">
      {details.map((detail) => (
        <div key={detail.label} className="min-w-0 sm:flex-1">
          <dt className="text-[10px] font-semibold uppercase tracking-[1.5px] text-accent-dark">
            {detail.label}
          </dt>
          <dd className="mt-1.5 text-xs leading-5 text-brand-dark">
            {detail.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function AmenitySection({
  amenity,
  index,
}: {
  amenity: Amenity;
  index: number;
}) {
  const number = String(index + 1).padStart(2, "0");
  const isOverlap = index % 2 === 0;

  return (
    <section
      id={amenity.id}
      className="scroll-mt-32 px-6 py-12 md:px-16 md:py-16"
    >
      <div className="mx-auto max-w-7xl">
        {isOverlap ? (
          <div className="flex flex-col lg:flex-row lg:items-center">
            <Animation className="relative aspect-10/7 w-full overflow-hidden rounded-md bg-line lg:w-[67%] lg:shrink-0">
              <Image
                src={amenity.image}
                alt={amenity.imageAlt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </Animation>
            <Animation
              delay={150}
              className="relative z-10 -mt-10 mx-4 rounded-md bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] sm:mx-8 sm:p-8 lg:mt-0 lg:mr-0 lg:-ml-[11%] lg:min-w-0 lg:flex-1 lg:p-10"
            >
              <AmenityIntro amenity={amenity} number={number} />
              <p className="mt-5 text-sm leading-6 text-muted">
                {amenity.description}
              </p>
              <AmenityDetails details={amenity.details} />
            </Animation>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            <Animation className="relative aspect-4/3 w-full overflow-hidden rounded-md bg-line sm:aspect-16/9 lg:aspect-5/2">
              <Image
                src={amenity.image}
                alt={amenity.imageAlt}
                fill
                sizes="(min-width: 1280px) 1152px, 100vw"
                className="object-cover"
              />
            </Animation>
            <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
              <Animation className="lg:w-5/12 lg:shrink-0">
                <AmenityIntro amenity={amenity} number={number} />
              </Animation>
              <Animation delay={150} className="min-w-0 flex-1 lg:pt-2">
                <p className="text-sm leading-6 text-muted">
                  {amenity.description}
                </p>
                <AmenityDetails details={amenity.details} />
              </Animation>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function NearbyMap({ places }: { places: NearbyPlace[] }) {
  return (
    <svg
      viewBox="0 0 330 375"
      role="img"
      aria-label="Illustrated map showing the resort and the nearby places"
      className="block h-auto w-full"
    >
      <rect width="330" height="375" className="fill-surface" />
      <ellipse cx="277" cy="58" rx="62" ry="40" className="fill-[#d9e4cf]" />
      <ellipse cx="-6" cy="311" rx="36" ry="38" className="fill-[#d9e4cf]" />
      <path
        d="M-10 222 C 50 230, 100 262, 160 268 S 280 252, 340 238"
        fill="none"
        strokeWidth="20"
        strokeLinecap="round"
        className="stroke-[#b9d1dd]"
      />
      <path
        d="M0 160 C 40 165, 60 185, 110 186 S 250 178, 340 172"
        fill="none"
        strokeWidth="14"
        className="stroke-[#f4e7bf]"
      />
      <path
        d="M54 0 C 62 60, 68 120, 73 183"
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        className="stroke-white"
      />
      <path
        d="M268 0 C 254 70, 242 130, 224 205 S 170 320, 148 375"
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
        className="stroke-white"
      />
      <path
        d="M203 211 C 240 215, 275 238, 302 258"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-white"
      />
      {TOWN_BLOCKS.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="9"
          height="9"
          rx="1.5"
          className="fill-[#dccfb6]"
        />
      ))}
      <text x="12" y="129" className="fill-brand-dark text-[12px] font-medium">
        {MAP_LABELS.town}
      </text>
      <text x="324" y="84" textAnchor="end" className="fill-muted text-[10px]">
        {MAP_LABELS.garden}
      </text>
      <text
        transform="translate(222 104) rotate(78)"
        textAnchor="middle"
        className="fill-muted text-[9px]"
      >
        {MAP_LABELS.road}
      </text>
      <g transform="translate(164 187)">
        <circle r="11" className="fill-brand-dark" />
        <text
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-white text-[9px] font-medium"
        >
          R
        </text>
      </g>
      {places.map((place, index) => (
        <g
          key={place.name}
          transform={`translate(${place.pin.x} ${place.pin.y})`}
        >
          <circle
            r="12"
            className="fill-white stroke-brand-dark"
            strokeWidth="1"
          />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-brand-dark text-[10px] font-medium"
          >
            {index + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

function NearbySection() {
  return (
    <section
      id="nearby"
      className="scroll-mt-32 bg-surface-light px-6 py-16 md:px-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Animation>
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-block h-px w-5.5 bg-accent-dark" />
            <p className="text-xs font-bold uppercase tracking-[2px] text-accent-dark">
              Beyond the retreat
            </p>
          </div>
          <h2 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
            Things to do near the resort
          </h2>
          <p className="mt-4 max-w-xl text-md leading-6 text-muted">
            Walks, waterfalls and village markets — all within an easy drive.
            Ask us and we’ll arrange the day.
          </p>
        </Animation>
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:gap-12">
          <Animation className="mx-auto w-full max-w-md overflow-hidden rounded-md lg:mx-0 lg:w-[46%] lg:max-w-none lg:shrink-0">
            <NearbyMap places={nearbyPlaces} />
          </Animation>
          <ol className="flex min-w-0 flex-1 flex-col border-t border-line-light">
            {nearbyPlaces.map((place, index) => (
              <li key={place.name} className="border-b border-line-light">
                <Animation
                  delay={index * 80}
                  className="flex items-center gap-4 py-4 sm:gap-5"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full border border-brand-dark text-xs text-brand-dark"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="font-cormorant text-xl text-brand-dark">
                        {place.name}
                      </h3>
                      <p className="shrink-0 text-[11px] text-muted">
                        {place.distance}
                      </p>
                    </div>
                    <p className="mt-1 text-xs leading-5 text-muted">
                      {place.description}
                    </p>
                  </div>
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-sm bg-line sm:h-16 sm:w-24">
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </Animation>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function AmenitiesPage() {
  return (
    <>
      <Hero
        showTopLabelLine
        topLabel="Amenities"
        title={
          <>
            <span className="block">Everything you need,</span>
            <span className="block italic">nothing you don’t</span>
          </>
        }
        description="Pools, lawns and quiet corners, all within the valley."
        image={IMAGES.HERO_POOL}
        imageAlt="Green lawns running down towards the valley"
      />
      <PageNav />
      <div className="bg-surface">
        {amenities.map((amenity, index) => (
          <AmenitySection key={amenity.id} amenity={amenity} index={index} />
        ))}
      </div>
      <NearbySection />
    </>
  );
}
