export default function RoomCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex min-w-0 animate-pulse flex-col">
      <div className="aspect-5/4 w-full rounded-md bg-line" />
      <div className="mt-3 flex items-center justify-between">
        <div className="h-4 w-6 rounded bg-line" />
        <div className="h-6 w-16 rounded bg-line" />
      </div>
      <div className="mt-2 flex items-center justify-between gap-3">
        <div className="h-8 w-2/5 rounded bg-line" />
        <div className="h-9 w-9 rounded-full bg-line" />
      </div>
      <div className="mt-2 h-4 w-4/5 rounded bg-line" />
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
        <div className="h-4 w-1/4 rounded bg-line" />
        <div className="h-4 w-1/3 rounded bg-line" />
      </div>
    </div>
  );
}

export function GalleryTileSkeleton({ ratio }: { ratio: string }) {
  return (
    <div
      aria-hidden="true"
      className="w-full animate-pulse rounded-md bg-line motion-reduce:animate-none"
      style={{ aspectRatio: ratio }}
    />
  );
}

export function GalleryImageSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 animate-pulse bg-line motion-reduce:animate-none"
    />
  );
}

export function LightboxSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 animate-pulse bg-surface/10 motion-reduce:animate-none"
    />
  );
}
