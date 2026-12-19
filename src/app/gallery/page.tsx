import GalleryMasonry from "@/components/features/gallery/GalleryMasonry";
import Hero from "@/components/shared/sections/Hero";
import { IMAGES } from "@/constant/constant";

export default function Gallery() {
  return (
    <>
      <Hero
        showTopLabelLine
        topLabel="Gallery"
        title={
          <>
            <span className="block">Moments from</span>
            <span className="block italic">the valley</span>
          </>
        }
        description="The people and the place behind Dream Valley Retreat."
        image={IMAGES.HERO_POOL}
        imageAlt="Aerial view of the Dream Valley Retreat pool surrounded by palms"
      />
      <GalleryMasonry />
    </>
  );
}
