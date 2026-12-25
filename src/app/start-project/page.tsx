import Intake from "@/components/Intake";
import { site } from "@/data/siteConfig";
export const metadata = { title: site.start };
export default async function Project({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; budget?: string }>;
}) {
  const { service, budget } = await searchParams;
  return (
    <Intake
      key={(service ?? "") + (budget ?? "")}
      initial={service}
      budget={budget}
    />
  );
}
