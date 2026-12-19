"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { ArrowIcon, StarIcon } from "@/components/shared/ui/Icons";
import { ROUTES } from "@/constant/routes";
import ArrowButton from "@/components/shared/ui/ArrowButton";
import Animation from "@/components/shared/ui/Animation";
import { useRoomsQuery } from "@/queries/room";
import RoomCardSkeleton from "@/components/shared/ui/Skeleton";
import { CURRENCY_SYMBOL, LOCALE } from "@/constant/constant";
import { buildBungalowGroups } from "@/utils/booking";

export default function FeaturedBungalows() {
  const { data: rooms, isPending, isError } = useRoomsQuery();
  const bungalows = useMemo(() => buildBungalowGroups(rooms || []), [rooms]);

  return (
    <section
      id="featured-bungalows"
      className="w-full bg-surface px-6 py-24 md:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <Animation className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block h-px w-5.5 bg-accent-dark" />
              <p className="text-xs font-bold uppercase tracking-[2px] text-accent-dark">
                Accommodation
              </p>
            </div>
            <h2 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
              Our bungalows
            </h2>
          </div>
          <Link
            href={ROUTES.BUNGALOWS}
            className="group inline-flex shrink-0 items-center gap-2 self-start border-b border-brand-dark pb-1 text-md font-semibold uppercase tracking-[1px] text-brand-dark transition-colors duration-200 hover:border-accent-dark hover:text-accent-dark md:self-auto"
          >
            View all bungalows
            <ArrowIcon className="h-6 w-8 text-brand-dark transition-colors duration-200 group-hover:text-accent-dark" />
          </Link>
        </Animation>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
          {isPending &&
            Array.from({ length: 4 }).map((_, i) => (
              <RoomCardSkeleton key={i} />
            ))}

          {isError && (
            <p className="col-span-full text-md text-danger">
              Could not load bungalows. Please try again later.
            </p>
          )}

          {bungalows.map((bungalow, index) => (
            <Animation
              key={bungalow.id}
              delay={(index % 2) * 150}
              className="min-w-0"
            >
              <Link
                href={`${ROUTES.BUNGALOWS}#${bungalow.id}`}
                className="group flex min-w-0 flex-col"
              >
                <div className="relative aspect-5/4 w-full overflow-hidden rounded-md bg-line">
                  {bungalow.image && (
                    <Image
                      src={bungalow.image}
                      alt={bungalow.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <p className="text-md font-medium tracking-[1px] text-accent-dark">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <span className="rounded border border-line px-3 py-1 text-[10px] text-brand-dark">
                    {bungalow.rooms.length} +&nbsp;
                    {bungalow.rooms.length === 1 ? "room" : "rooms"}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <h3 className="font-cormorant text-3xl font-normal text-brand-dark">
                    {bungalow.name}
                  </h3>
                  <ArrowButton />
                </div>

                <p className="mt-2 line-clamp-1 text-sm leading-5 text-muted">
                  {bungalow.description}
                </p>

                <div className="mt-4 border-t border-line pt-3">
                  <div className="mb-4 flex items-center gap-1 text-xs text-muted">
                    {bungalow.ratingAvg > 0 ? (
                      <>
                        <StarIcon className="h-3.5 w-3.5 shrink-0 fill-current text-brand" />
                        <span className="text-brand">
                          {bungalow.ratingAvg.toFixed(1)}
                        </span>
                      </>
                    ) : (
                      <span>Not rated yet</span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                        Individual room
                      </p>
                      <p className="mt-1 text-sm font-semibold text-brand-dark">
                        {CURRENCY_SYMBOL}
                        {bungalow.minPrice.toLocaleString(LOCALE)}
                      </p>
                      <p className="text-[10px] text-muted">Starting / night</p>
                    </div>

                    <div className="border-l border-line pl-3">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                        Entire bungalow
                      </p>
                      <p className="mt-1 text-sm font-semibold text-brand-dark">
                        {CURRENCY_SYMBOL}
                        {bungalow.totalPrice.toLocaleString(LOCALE)}
                      </p>
                      <p className="text-[10px] text-muted">
                        All {bungalow.rooms.length} rooms / night
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </Animation>
          ))}
        </div>
      </div>
    </section>
  );
}
