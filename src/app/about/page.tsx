import { site as s } from "@/data/siteConfig";
import { Process, Team, Trust } from "@/components/Sections";
import { Reveal, Start } from "@/components/Shell";
export const metadata = { title: s.nav[3][0] };
export default function About() {
  return (
    <>
      <Reveal>
        <small>{s.nav[3][0]}</small>
        <h1>{s.about}</h1>
        <p>{s.story}</p>
        <Start />
      </Reveal>
      <Team />
      <Process />
      <Trust />
    </>
  );
}
