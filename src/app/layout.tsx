import "./globals.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import Shell from "@/components/Shell";
import { site as s } from "@/data/siteConfig";
export const metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ||
      "https://" +
        (process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000"),
  ),
  title: { default: s.name + " | " + s.tagline, template: "%s | " + s.name },
  description: s.intro,
  icons: { icon: s.logo },
  openGraph: { images: [s.banner] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
