"use client";

import Image from "next/image";
import Link from "next/link";
import {
  GalleryImageSkeleton,
  GalleryTileSkeleton,
  LightboxSkeleton,
} from "@/components/shared/ui/Skeleton";
import {
  ArrowIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
} from "@/components/shared/ui/Icons";
import Animation from "@/components/shared/ui/Animation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  GALLERY_ALL,
  GALLERY_BATCH_SIZE,
  GALLERY_CATEGORY_META,
  GALLERY_GRID_SIZES,
  GALLERY_QUERIES,
  GALLERY_SKELETON_RATIOS,
} from "@/constant/constant";
import { ACCENT_BORDER, CIRCLE_BUTTON } from "@/constant/styles";
import { ROUTES } from "@/constant/routes";
import { galleryCategories, galleryCategoryCounts, galleryItems } from "@/data";
import type {
  GalleryEntry,
  GalleryImageProps,
  GalleryItem,
} from "@/types/types";
import { pickPerCategory } from "@/utils/gallery";

if (!process.env.NEXT_PUBLIC_GALLERY_BASE_URL) {
  throw new Error("NEXT_PUBLIC_GALLERY_BASE_URL is not set");
}

const LIGHTBOX_SIZES = "(min-width: 1024px) 1024px, 100vw";
const PREVIEW_PER_CATEGORY = 2;

type GalleryMasonryProps = {
  variant?: "full" | "preview";
  perCategory?: number;
};

function subscribe(cb: () => void) {
  const mqls = GALLERY_QUERIES.map((q) => window.matchMedia(q));
  mqls.forEach((m) => m.addEventListener("change", cb));
  return () => mqls.forEach((m) => m.removeEventListener("change", cb));
}

function getColumnCount() {
  if (window.matchMedia(GALLERY_QUERIES[0]).matches) return 3;
  if (window.matchMedia(GALLERY_QUERIES[1]).matches) return 2;
  return 1;
}

const useColumnCount = () =>
  useSyncExternalStore(subscribe, getColumnCount, () => 3);

function distribute(items: GalleryItem[], colCount: number): GalleryEntry[][] {
  const cols = Array.from({ length: colCount }, () => ({
    height: 0,
    entries: [] as GalleryEntry[],
  }));
  items.forEach((item, index) => {
    const target = cols.reduce((a, b) => (b.height < a.height ? b : a));
    target.entries.push({ item, index });
    target.height += item.height / item.width;
  });
  return cols.map((c) => c.entries);
}

function GalleryImage({ item, index }: GalleryImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <GalleryImageSkeleton />}
      <Image
        ref={(img) => {
          if (img?.complete && img.naturalWidth > 0) setLoaded(true);
        }}
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        sizes={GALLERY_GRID_SIZES}
        quality={75}
        loading={index < 2 ? "eager" : "lazy"}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-auto w-full object-cover transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
          loaded ? "opacity-100" : "opacity-0"
        } motion-safe:[@media(hover:hover)]:group-hover:scale-105`}
      />
    </>
  );
}

function LightboxImage({ item }: { item: GalleryItem }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full max-w-5xl overflow-hidden rounded-md bg-surface/5">
      {!loaded && <LightboxSkeleton />}
      <Image
        src={item.src}
        alt=""
        aria-hidden="true"
        fill
        sizes={LIGHTBOX_SIZES}
        quality={85}
        draggable={false}
        className="scale-110 object-cover opacity-40 blur-2xl"
      />
      <Image
        ref={(img) => {
          if (img?.complete && img.naturalWidth > 0) setLoaded(true);
        }}
        src={item.src}
        alt={item.alt}
        fill
        sizes={LIGHTBOX_SIZES}
        quality={85}
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`object-contain transition-opacity duration-300 motion-reduce:transition-none ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

function LightboxThumb({
  item,
  index,
  active,
  onSelect,
}: {
  item: GalleryItem;
  index: number;
  active: boolean;
  onSelect: (index: number) => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      type="button"
      data-thumb-index={index}
      aria-label={`Show photo ${index + 1}`}
      aria-current={active ? "true" : undefined}
      onClick={() => onSelect(index)}
      className={`cursor-pointer relative block h-12 w-16 shrink-0 overflow-hidden rounded border-2 transition-opacity ${
        active
          ? `${ACCENT_BORDER} opacity-100`
          : "border-transparent opacity-60 hover:opacity-100"
      }`}
    >
      {!loaded && <LightboxSkeleton />}
      <Image
        ref={(img) => {
          if (img?.complete && img.naturalWidth > 0) setLoaded(true);
        }}
        src={item.src}
        alt=""
        fill
        sizes="64px"
        quality={40}
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </button>
  );
}

const tileCaption = (item: GalleryItem) =>
  [item.title || item.label, item.date].filter(Boolean).join(" · ");

export default function GalleryMasonry({
  variant = "full",
  perCategory = PREVIEW_PER_CATEGORY,
}: GalleryMasonryProps) {
  const isFull = variant === "full";

  const [category, setCategory] = useState(GALLERY_ALL);
  const [visibleCount, setVisibleCount] = useState(GALLERY_BATCH_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const colCount = useColumnCount();

  const sourceItems = useMemo(
    () => (isFull ? galleryItems : pickPerCategory(galleryItems, perCategory)),
    [isFull, perCategory],
  );
  const filtered = useMemo(
    () =>
      category === GALLERY_ALL
        ? sourceItems
        : sourceItems.filter((i) => i.label === category),
    [category, sourceItems],
  );
  const visible = useMemo(
    () => (isFull ? filtered.slice(0, visibleCount) : filtered),
    [isFull, filtered, visibleCount],
  );
  const columns = useMemo(
    () => distribute(visible, colCount),
    [visible, colCount],
  );
  const hasMore = isFull && visibleCount < filtered.length;

  const handleCategory = (c: string) => {
    setCategory(c);
    setVisibleCount(GALLERY_BATCH_SIZE);
  };

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        const next = Math.min(
          visibleCount + GALLERY_BATCH_SIZE,
          filtered.length,
        );
        setAnnouncement(`${next - visibleCount} more photos loaded`);
        setVisibleCount(next);
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, visibleCount, filtered.length]);

  const isOpen = lightboxIndex !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && dialog && !dialog.open) dialog.showModal();
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document
      .querySelector<HTMLElement>(`[data-thumb-index="${lightboxIndex}"]`)
      ?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [lightboxIndex]);

  const closeLightbox = () => dialogRef.current?.close();

  const step = (dir: 1 | -1) =>
    setLightboxIndex((i) =>
      i === null ? i : (i + dir + filtered.length) % filtered.length,
    );

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null;
  const preload =
    current && lightboxIndex !== null && filtered.length > 1
      ? Array.from(
          new Set([
            filtered[(lightboxIndex + 1) % filtered.length],
            filtered[(lightboxIndex - 1 + filtered.length) % filtered.length],
          ]),
        )
      : [];

  const meta = GALLERY_CATEGORY_META[category] || {
    title: category,
    description: "",
  };

  if (filtered.length === 0) return null;

  return (
    <section className="w-full bg-surface">
      {isFull && (
        <div className="border-b border-line px-6 md:px-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 md:flex-row md:items-center md:justify-between">
            <div
              role="group"
              aria-label="Filter photos by category"
              className="flex gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {galleryCategories.map((c) => {
                const active = c === category;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleCategory(c)}
                    className={`cursor-pointer shrink-0 border-b-2 py-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark ${
                      active
                        ? `${ACCENT_BORDER} font-medium text-brand-dark`
                        : "border-transparent text-brand-dark/60 hover:text-brand-dark"
                    }`}
                  >
                    {c}
                    <sup className="ml-1 text-[10px]">
                      {galleryCategoryCounts[c]}
                    </sup>
                  </button>
                );
              })}
            </div>
            <p className="pb-3 text-xs text-brand-dark/70 md:pb-0 md:text-sm">
              Showing {visible.length} of {filtered.length} photos
              {category !== GALLERY_ALL && ` in ${category}`}
            </p>
          </div>
        </div>
      )}

      <div
        className={
          isFull
            ? "px-6 pb-16 pt-12 md:px-16 md:pb-24 md:pt-16"
            : "px-6 py-24 md:px-16"
        }
      >
        <div className="mx-auto max-w-7xl">
          {isFull ? (
            <div className="mb-10">
              <h2 className="font-cormorant text-4xl font-normal leading-tight text-brand md:text-5xl md:leading-14">
                {meta.title}
              </h2>
              {meta.description && (
                <p className="mt-4 text-base text-brand-dark/70 md:text-lg">
                  {meta.description}
                </p>
              )}
            </div>
          ) : (
            <Animation className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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
          )}

          <div className="flex gap-4">
            {columns.map((col, c) => (
              <div key={c} className="flex min-w-0 flex-1 flex-col gap-4">
                {col.map(({ item, index }) => (
                  <Animation key={item.src} delay={c * 100}>
                    <figure className="group relative overflow-hidden rounded-md bg-line">
                      <button
                        type="button"
                        data-gallery-index={index}
                        aria-haspopup="dialog"
                        onClick={() => setLightboxIndex(index)}
                        className="block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
                      >
                        <GalleryImage item={item} index={index} />
                      </button>

                      <figcaption className="pointer-events-none absolute bottom-3 left-3 rounded bg-surface/90 px-2.5 py-1 text-xs text-brand-dark">
                        {tileCaption(item)}
                      </figcaption>
                    </figure>
                  </Animation>
                ))}
              </div>
            ))}
          </div>

          {hasMore && (
            <>
              <div aria-hidden="true" className="mt-4 flex gap-4">
                {Array.from({ length: colCount }, (_, c) => (
                  <div key={c} className="flex min-w-0 flex-1 flex-col">
                    <GalleryTileSkeleton
                      ratio={
                        GALLERY_SKELETON_RATIOS[
                          (visibleCount + c) % GALLERY_SKELETON_RATIOS.length
                        ]
                      }
                    />
                  </div>
                ))}
              </div>
              <div
                ref={sentinelRef}
                aria-hidden="true"
                className="h-px w-full"
              />
            </>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClose={() => setLightboxIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none select-none bg-brand-dark p-0 text-surface backdrop:bg-black/90 open:flex"
      >
        {current && lightboxIndex !== null && (
          <div
            className="flex h-full w-full flex-col px-4 pb-5 pt-5 sm:px-6"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            }}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em]">
                {category === GALLERY_ALL ? "Gallery" : category} ·&nbsp;
                {lightboxIndex + 1} of {filtered.length}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className={CIRCLE_BUTTON}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center py-4 sm:px-20">
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className={`${CIRCLE_BUTTON} absolute left-0 top-1/2 hidden -translate-y-1/2 sm:flex`}
                  >
                    <ArrowLeftIcon />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                    className={`${CIRCLE_BUTTON} absolute right-0 top-1/2 hidden -translate-y-1/2 sm:flex`}
                  >
                    <ArrowRightIcon />
                  </button>
                </>
              )}

              <LightboxImage key={current.src} item={current} />
            </div>

            <div className="text-center" aria-live="polite">
              <p className="mx-auto max-w-2xl truncate font-cormorant text-2xl">
                {current.title || current.alt}
              </p>
              <p className="mt-1 text-xs text-surface/60">
                {[current.label, current.date].filter(Boolean).join(" · ")}
              </p>
            </div>

            <div className="mt-5 overflow-x-auto pb-1">
              <div className="mx-auto flex w-max gap-2">
                {filtered.map((item, i) => (
                  <LightboxThumb
                    key={item.src}
                    item={item}
                    index={i}
                    active={i === lightboxIndex}
                    onSelect={setLightboxIndex}
                  />
                ))}
              </div>
            </div>

            {preload.map((p) => (
              <Image
                key={`preload-${p.src}`}
                src={p.src}
                alt=""
                aria-hidden="true"
                width={p.width}
                height={p.height}
                sizes={LIGHTBOX_SIZES}
                quality={85}
                loading="eager"
                className="hidden"
              />
            ))}
          </div>
        )}
      </dialog>
    </section>
  );
}
