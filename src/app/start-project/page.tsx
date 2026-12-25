import Intake from "@/components/Intake";
import { site } from "@/data/siteConfig";
export const metadata = { title: site.start };
export default async function Project({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return <Intake key={service} initial={service} />;
}
