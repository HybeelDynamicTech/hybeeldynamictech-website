import { Grid, Trust } from "@/components/Sections";
import { site } from "@/data/siteConfig";
export const metadata = { title: site.nav[2][0] };
export default function Portfolio() {
  return (
    <>
      <Grid work page />
      <Trust />
    </>
  );
}
