"use client";
import { useState, useRef, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site as s, services } from "@/data/siteConfig";
import { schema, summary, type Brief } from "@/data/inquiry";
import { Chats, Reveal } from "./Shell";
const groups = [
  ["name", "email", "phone", "country"],
  ["brand", "industry", "link", "stage"],
  ["services", "goals"],
  ["budget", "readiness", "timeline"],
] as const;
export default function Intake({
  initial,
  budget,
}: {
  initial?: string;
  budget?: string;
}) {
  const [step, setStep] = useState(0),
    [b, set] = useState<Brief>({
      name: "",
      email: "",
      phone: "",
      country: "",
      brand: "",
      industry: "",
      link: "",
      stage: "",
      services: services.filter((x) => x.id === initial).map((x) => x.id),
      goals: "",
      budget: s.options.budget.find((x) => x === budget) ?? "",
      readiness: "",
      timeline: "",
    }),
    [status, update] = useState(""),
    [error, warn] = useState(""),
    box = useRef<HTMLDivElement>(null);
  function move(n: number) {
    setStep(n);
    warn("");
    update("");
    box.current?.scrollIntoView({ block: "start" });
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "busy") return;
    const payload = {
      ...b,
      companyFax: new FormData(e.currentTarget).get("companyFax"),
    };
    const result = schema.safeParse(payload);
    if (!result.success) {
      const key = groups[step].find((k) =>
        result.error.issues.some((issue) => issue.path[0] === k),
      );
      if (key) {
        warn(
          key === "phone"
            ? s.ui.phoneError
            : key === "link"
              ? s.ui.linkError
              : key === "services"
                ? s.ui.serviceError
                : s.ui.fieldError + s.labels[key],
        );
        return;
      }
      if (step === 3) {
        warn(s.ui.retry);
        return;
      }
    }
    if (step < 3) {
      move(step + 1);
      return;
    }
    warn("");
    update("busy");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok || !(await response.json()).ok) throw Error();
      update("sent");
      box.current?.scrollIntoView({ block: "start" });
    } catch {
      update("failed");
    }
  }
  return (
    <Reveal className="intake">
      <div>
        <small>{s.start}</small>
        <h1>{s.formTitle}</h1>
        <p>{s.formIntro}</p>
        {initial && b.services.includes(initial) && (
          <p>
            <strong>{services.find((x) => x.id === initial)?.pack}</strong>
            <br />
            {s.selected}
          </p>
        )}
        <a className="line" target="_blank" rel="noreferrer" href={s.jotform}>
          {s.ui.fallback} <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="panel scroll-mt-28" ref={box}>
        {status === "sent" ? (
          <div role="status">
            <h3>{s.sent}</h3>
            <p>{s.ui.chatSummary}</p>
            <Chats message={summary(b)} />
          </div>
        ) : (
          <form onSubmit={submit}>
            <input
              className="hidden"
              name="companyFax"
              tabIndex={-1}
              autoComplete="off"
            />
            <small aria-live="polite">
              {s.ui.step} {step + 1} / 4
            </small>
            <progress value={step + 1} max={4} />
            <motion.div
              key={step}
              initial={{ opacity: 0.5, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h3>{s.steps[step]}</h3>
              {groups[step].map((k) =>
                k === "services" ? (
                  <fieldset key={k}>
                    <legend>{s.labels[k]}</legend>
                    {services.map((x) => (
                      <label className="check" key={x.id}>
                        <input
                          type="checkbox"
                          checked={b.services.includes(x.id)}
                          onChange={(e) =>
                            set({
                              ...b,
                              services: e.target.checked
                                ? [...b.services, x.id]
                                : b.services.filter((a) => a !== x.id),
                            })
                          }
                        />
                        {x.title}
                      </label>
                    ))}
                  </fieldset>
                ) : (
                  <label key={k}>
                    {s.labels[k]}
                    {k === "goals" ? (
                      <textarea
                        rows={4}
                        maxLength={3000}
                        required
                        value={b[k]}
                        onChange={(e) => set({ ...b, goals: e.target.value })}
                      />
                    ) : k in s.options ? (
                      <select
                        required
                        value={b[k]}
                        onChange={(e) => set({ ...b, [k]: e.target.value })}
                      >
                        <option value="">{s.ui.select}</option>
                        {s.options[k as keyof typeof s.options].map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        name={k}
                        required={k !== "link"}
                        maxLength={k === "link" ? 500 : 150}
                        type={
                          k === "email"
                            ? "email"
                            : k === "link"
                              ? "url"
                              : k === "phone"
                                ? "tel"
                                : "text"
                        }
                        value={b[k]}
                        onChange={(e) => set({ ...b, [k]: e.target.value })}
                      />
                    )}
                  </label>
                ),
              )}
            </motion.div>
            {error && <p role="alert">{error}</p>}
            {step === 3 && <p className="text-sm">{s.ui.consent}</p>}
            <div className="actions">
              {step > 0 && (
                <button
                  type="button"
                  disabled={status === "busy"}
                  onClick={() => move(step - 1)}
                >
                  {s.ui.back}
                </button>
              )}
              <button
                type="submit"
                className="btn ml-auto"
                disabled={status === "busy"}
              >
                {step < 3
                  ? s.ui.next
                  : status === "busy"
                    ? s.ui.sending
                    : s.ui.send}
                <ArrowRight size={18} />
              </button>
            </div>
            {status === "failed" && (
              <>
                <p role="alert">{s.failure}</p>
                <Chats message={summary(b)} />
                <a
                  className="line"
                  href={s.jotform}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.ui.openForm} ↗
                </a>
              </>
            )}
          </form>
        )}
      </div>
    </Reveal>
  );
}
