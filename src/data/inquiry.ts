import { z } from "zod";
import { site as s, services } from "./siteConfig";
const short = z
  .string()
  .trim()
  .min(1)
  .max(150)
  .regex(/^[^\r\n]+$/);
export const schema = z.object({
  name: short,
  email: z.email().max(254),
  phone: z
    .string()
    .regex(/^\+?[0-9 ().-]{7,30}$/)
    .refine((x) => /^\d{7,15}$/.test(x.replace(/\D/g, ""))),
  country: short,
  brand: short,
  industry: z.enum(s.options.industry),
  link: z.union([z.url({ protocol: /^https?$/ }).max(500), z.literal("")]),
  stage: z.enum(s.options.stage),
  services: z
    .array(z.enum(services.map((x) => x.id)))
    .min(1)
    .max(services.length),
  goals: z.string().trim().min(1).max(3000),
  budget: z.enum(s.options.budget),
  readiness: z.enum(s.options.readiness),
  timeline: z.enum(s.options.timeline),
  companyFax: z.literal("").optional(),
});
export type Brief = z.infer<typeof schema>;
export const names = (b: Brief) =>
  services
    .filter((x) => b.services.includes(x.id))
    .map((x) => x.title + " (" + x.pack + ")")
    .join(", ");
export const summary = (b: Brief) =>
  "Hi " +
  s.name +
  "! I’m " +
  b.name +
  " from " +
  b.brand +
  ". I’m interested in " +
  names(b) +
  ". " +
  b.goals.slice(0, 320) +
  " • " +
  b.budget +
  " • " +
  b.timeline;
