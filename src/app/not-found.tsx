import Hero from "@/components/shared/sections/Hero";
import { ROUTES } from "@/constant/routes";
import { IMAGES } from "@/constant/constant";

export default function NotFound() {
  return (
    <Hero
      fullHeight
      topLabel="Error 404"
      title="This page has wandered off the trail"
      description="The page you’re looking for doesn’t exist or may have moved. Check the web address, or use one of the links below to find your way back."
      image={IMAGES.VALLEY_LAWNS}
      imageAlt="Dream Valley Retreat"
      actions={[
        { label: "Back to home", href: ROUTES.HOME, variant: "primary" },
        {
          label: "Explore bungalows",
          href: ROUTES.BUNGALOWS,
          variant: "outline",
        },
      ]}
    />
  );
}
