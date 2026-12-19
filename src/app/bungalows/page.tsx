import BungalowsSection from "@/components/features/bungalows/BungalowsSection";
import CheckAvailability from "@/components/shared/sections/CheckAvailability";

import Hero from "@/components/shared/sections/Hero";
import { IMAGES } from "@/constant/constant";

export default function RoomsPage() {
  return (
    <>
      <Hero
        showTopLabelLine
        topLabel="Accommodation"
        title={
          <>
            <span className="block">Bungalows</span>
            <span className="block italic">& Suites</span>
          </>
        }
        description="Four bungalows among the tea gardens – book a single room or the whole bungalow."
        image={IMAGES.HERO_POOL}
        imageAlt="Bungalows and suites at Dream Valley Retreat"
      />
      <CheckAvailability className="-mt-10" />
      <BungalowsSection />
    </>
  );
}
