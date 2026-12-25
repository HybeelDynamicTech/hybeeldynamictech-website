import { Grid, Finder, Pricing } from "@/components/Sections";
import { site } from "@/data/siteConfig";
export const metadata = {
  title: site.nav[1][0],
  description: site.ui.pricingCopy,
};
export default function Services() {
  return (
    <>
      <Grid page />
      <Pricing />
      <Finder />
    </>
  );
}
