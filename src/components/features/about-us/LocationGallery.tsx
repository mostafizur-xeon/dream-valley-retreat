import Image from "next/image";
import Link from "next/link";
import cx from "classnames";
import Animation from "@/components/shared/ui/Animation";
import { ArrowIcon } from "@/components/shared/ui/Icons";
import { ROUTES } from "@/constant/routes";
import { bottomImages, mainImage, sideImages } from "@/data";

function Tile({
  src,
  alt,
  className,
  sizes,
  delay = 0,
}: {
  src: string;
  alt: string;
  className: string;
  sizes: string;
  delay?: number;
}) {
  return (
    <Animation
      delay={delay}
      className={cx("relative overflow-hidden rounded-md bg-line", className)}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </Animation>
  );
}

export default function LocationGallery() {
  return (
    <section className="w-full bg-surface px-6 py-24 md:px-16">
      <div className="mx-auto max-w-7xl">
        <Animation className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block h-px w-5.5 bg-accent-dark" />
              <p className="text-xs font-bold uppercase tracking-[2px] text-accent-dark">
                The Location
              </p>
            </div>
            <h2 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
              Mountains, mist
              <span className="block italic">and still water</span>
            </h2>
            <p className="mt-4 max-w-md text-md leading-6 text-muted">
              Tucked into the hillside, an hour from the nearest town and a
              world away from it.
            </p>
          </div>
          <Link
            href={ROUTES.GALLERY}
            className="group inline-flex shrink-0 items-center gap-2 self-start border-b border-brand-dark pb-1 text-md font-semibold uppercase tracking-[1px] text-brand-dark transition-colors duration-200 hover:border-accent-dark hover:text-accent-dark md:self-auto"
          >
            View full gallery
            <ArrowIcon className="h-6 w-8 text-brand-dark transition-colors duration-200 group-hover:text-accent-dark" />
          </Link>
        </Animation>
        <div className="mt-12 flex flex-col gap-4">
          <div className="flex flex-col gap-4 md:flex-row">
            <Tile
              {...mainImage}
              className="aspect-4/3 md:aspect-auto md:flex-3"
              sizes="(min-width: 768px) 60vw, 100vw"
            />
            <div className="flex gap-4 md:flex-2 md:flex-col">
              {sideImages.map((image, index) => (
                <Tile
                  key={image.src}
                  {...image}
                  delay={(index + 1) * 150}
                  className="aspect-video min-w-0 flex-1 md:flex-none"
                  sizes="(min-width: 768px) 40vw, 50vw"
                />
              ))}
            </div>
          </div>
          
          <div className="flex flex-col gap-4 sm:flex-row">
            {bottomImages.map((image, index) => (
              <Tile
                key={image.src}
                {...image}
                delay={index * 150}
                className="aspect-4/3 sm:min-w-0 sm:flex-1"
                sizes="(min-width: 640px) 33vw, 100vw"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
