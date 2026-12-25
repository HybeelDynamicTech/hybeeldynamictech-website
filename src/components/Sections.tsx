"use client";
import { Blueprint } from "./Blueprint";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  CodeXml,
  ChartNoAxesCombined,
  Clapperboard,
  PenTool,
  Languages,
  Check,
  ArrowRight,
  ArrowUpRight,
  Plus,
  Globe,
  Layers,
  Timer,
  ListChecks,
} from "lucide-react";
import { site as s, services, projects } from "@/data/siteConfig";
import { Reveal, Start } from "./Shell";
const icons: Record<string, typeof Bot> = {
  ai: Bot,
  web: CodeXml,
  growth: ChartNoAxesCombined,
  video: Clapperboard,
  design: PenTool,
  strategy: Languages,
};
export function Grid({ work = false, page = false }) {
  const [filter, choose] = useState(s.ui.all),
    Heading = page ? "h1" : "h2";
  const data = work ? projects : services;
  return (
    <Reveal>
      <small>{work ? s.ui.blueprints : s.ui.servicesTitle}</small>
      <Heading>{work ? s.portfolioHeading : s.serviceHeading}</Heading>
      {work && <p>{s.portfolioNote}</p>}
      <div className="filters">
        {[s.ui.all, ...new Set(data.map((x) => x.category))].map((x) => (
          <button key={x} aria-pressed={filter === x} onClick={() => choose(x)}>
            {x}
          </button>
        ))}
      </div>
      <div className="cards">
        {data
          .filter((x) => filter === s.ui.all || filter === x.category)
          .map((x, i) => {
            const service = "id" in x ? x.id : x.service,
              Icon = icons[service] || CodeXml;
            return (
              <motion.article
                key={filter + x.title}
                className="panel card"
                initial={{ opacity: 0.35, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.07 }}
                onPointerMove={(e) => {
                  const b = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty(
                    "--pullX",
                    ((e.clientX - b.left) / b.width - 0.5) * 8 + "px",
                  );
                  e.currentTarget.style.setProperty(
                    "--pullY",
                    ((e.clientY - b.top) / b.height - 0.5) * 8 + "px",
                  );
                  e.currentTarget.style.setProperty(
                    "--x",
                    e.clientX - b.left + "px",
                  );
                  e.currentTarget.style.setProperty(
                    "--y",
                    e.clientY - b.top + "px",
                  );
                }}
              >
                {"image" in x ? (
                  <>
                    {x.image ? (
                      <img className="project" alt={x.title} src={x.image} />
                    ) : x.diagram ? (
                      <Blueprint kind={x.diagram} />
                    ) : (
                      <div className={"project " + service}>
                        <Icon size={62} strokeWidth={1.3} />
                      </div>
                    )}
                    <small>{x.category}</small>
                    <h3>{x.title}</h3>
                    <p>
                      <b className="text-white">{s.ui.challenge}</b>
                      <br />
                      {x.challenge}
                    </p>
                    <details>
                      <summary>
                        {s.ui.caseCTA} <Plus size={17} />
                      </summary>
                      <b>{s.solutionTitle}</b>
                      <p>{x.solution}</p>
                      <b>{s.ui.tech}</b>
                      <p>{x.stack}</p>
                      <b>{s.ui.impact}</b>
                      <p>{x.impact}</p>
                      {x.url && (
                        <a href={x.url} target="_blank" rel="noreferrer">
                          {s.ui.external} ↗
                        </a>
                      )}
                    </details>
                  </>
                ) : (
                  <>
                    <Icon size={32} />
                    <h3>{x.title}</h3>
                    <p>{x.outcome}</p>
                    <ul>
                      {x.items.map((item) => (
                        <li key={item}>
                          <Check size={16} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <Start
                  id={service}
                  label={work ? s.ui.projectCTA : s.ui.serviceCTA}
                />
              </motion.article>
            );
          })}
      </div>
    </Reveal>
  );
}
export function Trust() {
  return (
    <Reveal>
      <small>{s.ui.commit}</small>
      <h2>{s.trustHeading}</h2>
      <div className="grid gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-4">
        {s.trust.map((t, i) => {
          const Icon = [Globe, Layers, Timer, ListChecks][i];
          return (
            <div key={t} className="border-t border-cyan-900 pt-6">
              <Icon className="mb-4" />
              {t}
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
export function Team() {
  const { team } = s;
  return (
    <Reveal>
      <small>{team.label}</small>
      <h2>{team.heading}</h2>
      <p>{team.intro}</p>
      <div className="team">
        {team.members.map((m) => {
          const initials = m.name
            .split(/\s+/)
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
          const links = m.links.filter(([, url]) => url);
          return (
            <article key={m.name} className="panel member">
              {m.photo ? (
                <img
                  className="portrait"
                  src={m.photo}
                  alt={"Portrait of " + m.name}
                  width={320}
                  height={400}
                  loading="lazy"
                />
              ) : (
                <div className="portrait monogram" aria-hidden="true">
                  {initials}
                </div>
              )}
              <div>
                <small>{m.role}</small>
                <h3>{m.name}</h3>
                <span className="note">{m.location}</span>
                <p>{m.bio}</p>
                {links.length > 0 && (
                  <ul className="social">
                    {links.map(([label, url]) => (
                      <li key={label}>
                        <a
                          className="line"
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {label}
                          <ArrowUpRight size={16} />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Reveal>
  );
}
export function Process() {
  const [step, set] = useState(0);
  return (
    <Reveal>
      <small>{s.ui.processLabel}</small>
      <h2>{s.ui.processTitle}</h2>
      <div className="steps">
        {s.process.map(([name], i) => (
          <button key={name} aria-pressed={step === i} onClick={() => set(i)}>
            0{i + 1} / {name}
          </button>
        ))}
      </div>
      <motion.div key={step} initial={{ y: 8 }} animate={{ y: 0 }}>
        <p>{s.process[step][1]}</p>
        {step < s.process.length - 1 ? (
          <button className="line" onClick={() => set(step + 1)}>
            {s.process[step + 1][0]}
            <ArrowRight />
          </button>
        ) : (
          <Start />
        )}
      </motion.div>
    </Reveal>
  );
}
export function Finder() {
  const [answers, set] = useState<number[]>([]),
    i = answers.length,
    service = services[answers[0]];
  const options = [
    services.map((x) => x.problem),
    s.hours.map((x) => x + " hours"),
    s.rates.map((x) => "$" + x),
  ];
  return (
    <Reveal>
      <div className="panel finder">
        <div>
          <small>{s.ui.finderLabel}</small>
          <h2>{s.finder}</h2>
          <p>{s.ui.finderCopy}</p>
        </div>
        <motion.div
          key={i}
          initial={{ x: 12, opacity: 0.5 }}
          animate={{ x: 0, opacity: 1 }}
          aria-live="polite"
        >
          {i < 3 ? (
            <>
              <small>0{i + 1} / 03</small>
              <h3>{s.questions[i]}</h3>
              {options[i].map((a, n) => (
                <button
                  className="choice"
                  key={a}
                  onClick={() =>
                    set([
                      ...answers,
                      i === 1 ? s.hours[n] : i === 2 ? s.rates[n] : n,
                    ])
                  }
                >
                  {a}
                  <ArrowUpRight size={17} />
                </button>
              ))}
            </>
          ) : (
            <>
              <small>{s.ui.recommend}</small>
              <h3>{service.pack}</h3>
              <p>
                {service.outcome} {service.items.join(" • ")}
              </p>
              <p>{s.estimate(answers[1], answers[2], s.recovery)}</p>
              <Start id={service.id} />
            </>
          )}
          {i > 0 && (
            <button
              className="line"
              onClick={() => set(i === 3 ? [] : answers.slice(0, -1))}
            >
              {i === 3 ? s.ui.reset : s.ui.back}
            </button>
          )}
        </motion.div>
      </div>
    </Reveal>
  );
}
