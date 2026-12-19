import { belief, OWNER_NAME, responsibilities } from "@/data";
import GalleryMasonry from "@/components/features/gallery/GalleryMasonry";
import Hero from "@/components/shared/sections/Hero";
import Animation from "@/components/shared/ui/Animation";
import { IMAGES } from "@/constant/constant";
import Image from "next/image";

export default function AboutUS() {
  return (
    <>
      <Hero
        showTopLabelLine
        topLabel="About us"
        title={
          <>
            <span className="block">A valley, a family,</span>
            <span className="block italic">a slower way of living</span>
          </>
        }
        description="The people and the place behind Dream Valley Retreat."
        image={IMAGES.HERO_POOL}
        imageAlt="Dream Valley Retreat nestled in the mountains"
      />
      <section className="w-full px-6 py-24 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 md:flex-row md:items-center">
          <Animation className="w-full max-w-lg md:flex-1">
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-block h-px w-5.5 bg-accent-dark" />
              <p className="text-xs font-bold uppercase tracking-[2px] text-accent-dark">
                Our Story
              </p>
            </div>
            <h2 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
              It began with a walk
              <span className="block italic">into the valley</span>
            </h2>
            <div className="mt-8 flex flex-col gap-5 text-md leading-7 text-brand-dark">
              <p>
                Every place has a story, and ours began with a love for this
                quiet corner of Sreemangal, the tea capital of Bangladesh. Those
                who have spent time here know it is about more than the tea: the
                scent of leaves after the rain, mist drifting over the hills at
                dawn, birdsong from the nearby forests, and a gentle pace of
                life that reminds you how good it feels to slow down.
              </p>
              <p>
                Nestled among rolling tea gardens, our bungalows and rooms were
                designed to sit softly within the landscape, so the green
                outside your window becomes part of your stay. We built with
                care for the land and put our hearts into every detail, from the
                way the morning light falls across the verandas to the warmth
                our team brings to every meal.
              </p>
              <p>
                A retreat is never truly finished by those who build it. It is
                completed by those who come to stay: every family that laughs
                together, every couple that celebrates a milestone, every weary
                traveller who finally finds rest. Come as our guest, and we hope
                you leave rested, renewed, and already dreaming of your return
                to the valley.
              </p>
            </div>
            <div className="mt-10">
              <p className="text-md font-medium text-brand">{OWNER_NAME}</p>
              <p className="text-xs text-brand-dark">
                Founder, Dream Valley Retreat
              </p>
            </div>
          </Animation>
          <Animation
            delay={150}
            className="relative mx-auto w-full max-w-md md:mr-0 md:ml-auto md:flex-1"
          >
            <div className="relative rounded-md aspect-4/5 w-full overflow-hidden bg-line">
              <Image
                src={IMAGES.MOUNTAIN_VIEW}
                alt="Mountain view at Dream Valley Retreat"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 h-17 w-17 border border-line md:-bottom-7 md:-right-7"
            />
          </Animation>
        </div>
      </section>
      <section className="relative w-full overflow-hidden bg-brand-dark px-6 py-24 md:px-16">
        <div className="absolute inset-0 bg-brand/80" />
        <Animation className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          <span
            aria-hidden="true"
            className="text-5xl font-light leading-none text-accent"
          >
            “
          </span>
          <blockquote className="mt-4 font-cormorant text-3xl font-light italic leading-snug text-white md:text-4xl">
            {belief.quote}
          </blockquote>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[2px] text-white">
            {belief.founderName}, {belief.details}
          </p>
        </Animation>
      </section>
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
                Our Vision
              </p>
            </div>
            <h2 className="font-cormorant text-4xl font-light leading-tight text-white md:text-5xl">
              Hospitality that
              <span className="block italic">leaves the valley better</span>
            </h2>
            <p className="mt-8 text-md leading-7 text-white/70">
              We grow what we can, waste as little as possible and hire from the
              villages around us — so every stay gives something back.
            </p>
          </Animation>
          <ul className="w-full border-t border-white/20 md:flex-1">
            {responsibilities.map((item, index) => (
              <li key={item.number} className="border-b border-white/20">
                <Animation
                  delay={index * 100}
                  className="grid grid-cols-[2rem_1fr] items-baseline gap-x-5 py-5"
                >
                  <span className="text-xs tracking-[2px] text-accent">
                    {item.number}
                  </span>
                  <h3 className="font-cormorant text-xl font-light text-white">
                    {item.name}
                  </h3>
                  <p className="col-start-2 mt-2 text-md text-white/70">
                    {item.description}
                  </p>
                </Animation>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <GalleryMasonry variant="preview" />
    </>
  );
}
