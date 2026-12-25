"use client";
import { useEffect, useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Workflow,
  BrainCircuit,
  Database,
  RefreshCw,
  MousePointerClick,
  Pause,
  Play,
} from "lucide-react";
import {
  SiNextdotjs,
  SiShopify,
  SiMake,
  SiFigma,
  SiZapier,
  SiStripe,
  SiHubspot,
  SiVercel,
  SiWordpress,
} from "react-icons/si";
import Link from "next/link";
import { site as s } from "@/data/siteConfig";
import { Start } from "./Shell";
function Orb({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null),
    reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current!,
      c = el.getContext("2d")!;
    let frame = 0,
      active = true,
      last = -100;
    const tau = Math.PI * 2;
    function paint(ms: number) {
      if (!active) return;
      if (!reduce && !paused) frame = requestAnimationFrame(paint);
      if (ms - last < 48) return;
      last = ms;
      const t = reduce ? 0 : ms * 0.00034;
      c.setTransform(1.5, 0, 0, 1.5, 600, 450);
      c.clearRect(-400, -300, 800, 600);
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 620; i++) {
        c.fillStyle =
          "rgba(105,230,255," + (0.25 + 0.2 * Math.sin(i + t * 4)) + ")";
        c.fillRect(
          Math.sin(i * 536) * 393,
          Math.cos(i * 741) * 299,
          i % 4 === 0 ? 1.7 : 1,
          1,
        );
      }
      for (let j = 0; j < 105; j++) {
        const a = (j / 104 - 0.5) * Math.PI,
          r = 190 * Math.cos(a),
          y = 190 * Math.sin(a);
        for (let k = 0; k < 208; k++) {
          const u = t + (k * tau) / 208,
            z = r * Math.sin(u),
            x = r * Math.cos(u);
          const ripple =
            1 +
            0.055 * Math.sin(u * 3 + a * 6 + t * 2) +
            0.045 * Math.cos(a * 11 - t + u * 2);
          const v = (x * 0.9 + y * 0.436) * ripple,
            w = (y * 0.9 - x * 0.436) * ripple - 22;
          const size = z > 0 ? 1.5 : 1;
          c.fillStyle =
            z < 0
              ? "#0086ad58"
              : Math.sin(a * 12 + u * 2 + t) > 0.36
                ? "#64faffeb"
                : "#00bce4a3";
          c.fillRect(v, w, size, size);
        }
      }
      for (let j = 0; j < 64; j++) {
        c.beginPath();
        for (let x = -400; x <= 400; x += 5) {
          let y =
            40 +
            Math.sin(x * 0.009 + t + j * 0.026) * 54 +
            Math.sin(x * 0.006 - t * 0.6) * 34 -
            x * 0.26 +
            (j - 32) * (1.3 + 0.9 * Math.sin(x * 0.013 + t));
          c.lineTo(x, y);
        }
        c.strokeStyle = j % 11 === 0 ? "#89ffff95" : "#00ceff4a";
        c.lineWidth = j % 11 === 0 ? 1.2 : 0.6;
        c.stroke();
      }
    }
    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (active) {
        last = -100;
        paint(performance.now());
      }
    });
    io.observe(el);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [reduce, paused]);
  return <canvas aria-hidden ref={ref} width={1200} height={900} />;
}
function Dashboard() {
  const [flow, set] = useState(0),
    [step, advance] = useState(0),
    [pause, hold] = useState(false),
    reduce = useReducedMotion();
  useEffect(() => {
    if (pause || reduce) return;
    const id = setInterval(() => advance((x) => (x + 1) % 3), 1500);
    return () => clearInterval(id);
  }, [pause, reduce, flow]);
  return (
    <div className="visual">
      <Orb paused={pause} />
      <motion.div
        className="dash"
        animate={reduce || pause ? {} : { y: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <div className="flex gap-2 items-center">
          <Workflow size={18} />
          {s.ui.workflow} <span className="ml-auto dot">{s.ui.demo}</span>
          <button
            title={s.ui.nextFlow}
            aria-label={s.ui.nextFlow}
            onClick={() => {
              set((flow + 1) % s.flows.length);
              advance(0);
            }}
          >
            <RefreshCw size={15} />
          </button>
          {!reduce && (
            <button
              aria-label={pause ? s.ui.play : s.ui.pause}
              onClick={() => hold(!pause)}
            >
              {pause ? <Play size={15} /> : <Pause size={15} />}
            </button>
          )}
        </div>
        <div className="nodes">
          {s.flows[flow].map((label, i) => {
            const Icon = [MousePointerClick, BrainCircuit, Database][i];
            return (
              <button
                key={label}
                aria-pressed={step === i}
                onClick={() => {
                  hold(true);
                  advance(i);
                }}
              >
                <Icon size={20} />
                {label}
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
const tech = [
  BrainCircuit,
  SiNextdotjs,
  SiShopify,
  SiMake,
  SiFigma,
  SiZapier,
  SiStripe,
  SiHubspot,
  SiVercel,
  SiWordpress,
];
export default function Hero() {
  return (
    <>
      <div className="stage">
        <div className="wrap hero">
          <div className="copy">
            <small>{s.pillars.join("  •  ")}</small>
            <h1>
              {s.tagline.split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0.3, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <p>{s.intro}</p>
            <div className="actions">
              <Start />
              <Link className="btn secondary" href="/portfolio">
                {s.work}
                <ArrowRight size={18} />
              </Link>
            </div>
            <Link href="/start-project" className="note">
              {s.note}
            </Link>
          </div>
          <Dashboard />
        </div>
      </div>
      <div className="ticker">
        <div>
          {[0, 1].map((n) => (
            <div key={n} aria-hidden={!!n}>
              {s.tools.map((name, i) => {
                const Icon = tech[i] || Workflow;
                return (
                  <span key={name}>
                    <Icon />
                    {name}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
