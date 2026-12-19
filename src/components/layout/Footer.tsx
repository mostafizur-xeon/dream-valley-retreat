import { contactLinks, linkColumns, socialLinks, visitInfo } from "@/data";
import { IMAGES } from "@/constant/constant";
import { ROUTES } from "@/constant/routes";
import Image from "next/image";
import Link from "next/link";

const COLUMN_BASE = "min-w-0 basis-full sm:basis-[calc(50%-1.5rem)] lg:flex-1";

export default function Footer() {
  return (
    <footer className="w-full bg-brand-dark px-6 pt-12 text-white sm:px-10 md:pt-16 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap gap-x-12 gap-y-10 pb-12 lg:flex-nowrap">
          <div className="flex min-w-0 basis-full flex-col items-start lg:flex-1 lg:basis-0">
            <Link href={ROUTES.HOME} aria-label="Dream Valley Retreat Home">
              <Image
                src={IMAGES.LIGHT_LOGO}
                alt="Dream Valley Retreat"
                width={105}
                height={45}
                className="h-auto w-25.5 object-contain"
              />
            </Link>
            <p className="mt-6 max-w-85 text-[16px] leading-7.25 text-gray-400 md:mt-8">
              A four-star nature sanctuary in the valley, designed for those who
              seek calm over crowds.
            </p>
            <div className="mt-6 flex flex-col gap-1 text-[15px] leading-5 text-gray-400 md:mt-9">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="break-all transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          {linkColumns.map((column) => (
            <div key={column.title} className={COLUMN_BASE}>
              <h3 className="mb-5 text-sm font-medium uppercase tracking-[2px] text-accent">
                {column.title}
              </h3>
              <ul className="space-y-4 text-sm text-gray-400">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className={COLUMN_BASE}>
            <h3 className="mb-5 text-sm font-medium uppercase tracking-[2px] text-accent">
              {visitInfo.title}
            </h3>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <p>{visitInfo.address}</p>
              <p>{visitInfo.checkIn}</p>
              <p>{visitInfo.checkOut}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-4 border-t border-white/15 py-5 sm:flex-row sm:justify-between">
          <p className="text-center text-[10px] text-gray-400 sm:text-left">
            © Dream Valley Retreat. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-400 text-gray-400 transition-colors duration-200 hover:border-white hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
