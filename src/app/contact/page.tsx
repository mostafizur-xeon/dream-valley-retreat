import { contactDetails, ContactsocialLinks, faqs } from "@/data";
import ResortMap from "@/components/features/contact/ResortMap";
import ContactForm from "@/components/forms/ContactForm";
import Hero from "@/components/shared/sections/Hero";
import Animation from "@/components/shared/ui/Animation";
import { MinusIcon, PlusIcon } from "@/components/shared/ui/Icons";
import { IMAGES } from "@/constant/constant";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Support | Dream Valley Retreat",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        showTopLabelLine
        topLabel="Contact & support"
        title={
          <>
            <span className="block">We’re here,</span>
            <span className="block italic">whenever you need us</span>
          </>
        }
        description="The people and the place behind Dream Valley Retreat."
        image={IMAGES.HERO_POOL}
        imageAlt="Dream Valley Retreat nestled in the mountains"
      />
      <section className="w-full bg-surface px-6 py-24 md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-start">
          <Animation className="min-w-0 flex-1">
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-block h-px w-5.5 bg-accent-dark" />
              <p className="text-xs font-bold uppercase tracking-[2px] text-accent-dark">
                Send an inquiry
              </p>
            </div>
            <h1 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
              Ask us anything
            </h1>
            <p className="mt-4 mb-10 max-w-lg text-md leading-6 text-muted">
              Questions about rooms, events or getting here — we usually reply
              within a day.
            </p>
            <ContactForm />
          </Animation>
          <Animation delay={150} className="w-full lg:w-96 lg:shrink-0">
            <aside className="w-full rounded-md bg-brand p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="inline-block h-px w-5.5 bg-accent" />
                <p className="text-xs font-bold uppercase tracking-[2px] text-accent">
                  Talk to us
                </p>
              </div>
              <h2 className="font-cormorant text-3xl font-light leading-tight text-white">
                Prefer to chat?
              </h2>
              <p className="mt-4 text-md leading-6 text-white/70">
                Message our front desk on WhatsApp — usually answered within
                minutes.
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center rounded-[9px] bg-accent px-6 py-3.5 text-md font-semibold uppercase tracking-[1px] text-brand-dark transition-transform duration-200 hover:scale-105"
              >
                Chat on WhatsApp
              </a>
              <dl className="mt-8 space-y-5">
                {contactDetails.map((detail) => (
                  <div key={detail.label}>
                    <dt className="text-xs uppercase tracking-[2px] text-accent">
                      {detail.label}
                    </dt>
                    <dd className="mt-1 text-md text-white">
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="transition-colors duration-200 hover:text-accent"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        detail.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-8 flex flex-wrap gap-3 border-t border-white/15 pt-6">
                {ContactsocialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      className="inline-block rounded-full border border-white/30 px-4 py-2 text-xs text-white transition-colors duration-200 hover:border-accent hover:text-accent"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </Animation>
        </div>
      </section>
      <ResortMap />
      <section
        id="faqs"
        className="scroll-mt-24 w-full bg-surface-light px-6 py-24 md:px-16"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:gap-16">
          <Animation className="lg:w-80 lg:shrink-0">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block h-px w-5.5 bg-accent-dark" />
              <p className="text-xs font-bold uppercase tracking-[2px] text-accent-dark">
                FAQs
              </p>
            </div>
            <h2 className="font-cormorant text-4xl font-light leading-tight text-brand md:text-5xl">
              Common questions
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              Can’t find your answer? Send us an&nbsp;
              <a
                href="#inquiry"
                className="underline underline-offset-4 transition-colors hover:text-accent-dark"
              >
                inquiry
              </a>
              &nbsp;or a&nbsp;
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-accent-dark"
              >
                WhatsApp
              </a>
              &nbsp;message.
            </p>
          </Animation>
          <div className="min-w-0 flex-1 border-t border-line-light">
            {faqs.map((faq, index) => (
              <Animation key={faq.question} delay={index * 80}>
                <details
                  name="faq"
                  className="group border-b border-line-light"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-cormorant text-xl text-brand-dark transition-colors duration-200 hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span aria-hidden="true" className="shrink-0">
                      <PlusIcon className="size-5 group-open:hidden" />
                      <MinusIcon className="hidden size-5 group-open:block" />
                    </span>
                  </summary>
                  <p className="pb-5 pr-10 text-sm leading-6 text-muted">
                    {faq.answer}
                  </p>
                </details>
              </Animation>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
