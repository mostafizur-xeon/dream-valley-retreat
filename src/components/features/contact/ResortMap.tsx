import { visitInfo } from "@/data";

const MAP_QUERY = "Dream Valley Retreat";
const MAP_ZOOM = 14;

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;
const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=${MAP_ZOOM}&output=embed`;

export default function ResortMap() {
  return (
    <section className="w-full bg-surface px-6 pb-24 md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex items-center gap-3">
          <span className="inline-block h-px w-5.5 bg-accent-dark" />
          <p className="text-xs font-bold uppercase tracking-[2px] text-accent-dark">
            Find us
          </p>
        </div>
        <h2 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
          How to reach the resort
        </h2>
        <div className="relative mt-10 overflow-hidden rounded-md bg-white md:bg-transparent">
          <iframe
            title={`Map showing the location of ${visitInfo.resortName}`}
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-105 w-full border-0 md:h-120"
          />
          <div className="p-6 md:absolute md:left-6 md:top-6 md:w-72 md:rounded-md md:bg-white md:shadow-lg">
            <h3 className="font-cormorant text-2xl font-normal text-brand-dark">
              {visitInfo.resortName}
            </h3>
            <p className="mt-2 text-sm leading-5 text-muted">
              {visitInfo.address}
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex rounded-[9px] border border-brand-dark px-6 py-3 text-xs font-semibold uppercase tracking-[1px] text-brand-dark transition-transform duration-200 hover:scale-105"
            >
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
