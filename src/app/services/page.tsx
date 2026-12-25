import { Grid, Finder } from "@/components/Sections";
import { site } from "@/data/siteConfig";
export const metadata = { title: site.nav[1][0] };
export default function Services() {
  return (
    <>
      <Grid page />
      <Finder />
    </>
  );
}
