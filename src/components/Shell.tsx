"use client";
import { useEffect, useState, useRef, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  Phone,
  Mail,
  MessagesSquare,
} from "lucide-react";
import {
  SiWhatsapp,
  SiYoutube,
  SiInstagram,
  SiTiktok,
  SiX,
  SiThreads,
  SiFacebook,
  SiTelegram,
} from "react-icons/si";
import { site as s } from "@/data/siteConfig";
import { WhopLogo20 as Whop } from "@frosted-ui/icons/WhopLogo20";
const icons = {
  YouTube: SiYoutube,
  Instagram: SiInstagram,
  TikTok: SiTiktok,
  X: SiX,
  Threads: SiThreads,
  Facebook: SiFacebook,
  Telegram: SiTelegram,
  Whop,
};
export function Start({ id = "", budget = "", label = s.start }) {
  const query = new URLSearchParams({
    ...(id && { service: id }),
    ...(budget && { budget }),
  }).toString();
  return (
    <Link className="btn" href={"/start-project" + (query ? "?" + query : "")}>
      {label}
      <ArrowUpRight size={19} />
    </Link>
  );
}
function Logo() {
  return (
    <Link href="/" className="logo">
      <img src={s.logo} width="42" height="40" alt="" />
      {s.name}
    </Link>
  );
}
export function Chats({ message = "" }) {
  const query = message ? "?text=" + encodeURIComponent(message) : "";
  return (
    <div className="chats">
      {s.phones.map(([line, number]) => (
        <a
          key={line}
          target="_blank"
          rel="noopener noreferrer"
          href={"https://wa.me/" + number.replace(/\D/g, "") + query}
        >
          <SiWhatsapp />
          WhatsApp · {line}
        </a>
      ))}
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={"https://t.me/" + s.telegram + query}
      >
        <SiTelegram />@{s.telegram}
      </a>
    </div>
  );
}
function Contact({ audit = false }) {
  return (
    <div className="contact">
      <Chats message={audit ? s.auditMessage : ""} />
      {s.phones.map(([label, t]) => (
        <a key={t} href={"tel:" + t.replace(/[^+0-9]/g, "")}>
          <Phone size={15} />
          {t} · {label}
        </a>
      ))}
      {s.emails.map((t) => (
        <a key={t} href={"mailto:" + t}>
          <Mail size={15} />
          {t}
        </a>
      ))}
      <div className="social">
        {Object.entries(s.social).map(([name, url]) => {
          const Icon = icons[name as keyof typeof icons];
          return (
            <a
              key={name}
              href={url}
              aria-label={name}
              title={name}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon />
            </a>
          );
        })}
      </div>
    </div>
  );
}
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      initial={{ y: 18, opacity: 0.55 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "80px" }}
      transition={{ duration: 0.55 }}
      className={"wrap blockSpace " + className}
    >
      {children}
    </motion.section>
  );
}
export default function Shell({ children }: { children: ReactNode }) {
  const path = usePathname(),
    [open, toggle] = useState(false),
    [audit, set] = useState(false),
    dialog = useRef<HTMLDialogElement>(null);
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const banner = document.querySelector(".stage");
    setPastHero(!banner);
    if (!banner) return;
    const observer = new IntersectionObserver(([entry]) =>
      setPastHero(!entry.isIntersecting),
    );
    observer.observe(banner);
    return () => observer.disconnect();
  }, [path]);
  function show(value: boolean) {
    set(value);
    dialog.current?.showModal();
  }
  const links = s.nav.map(([name, url]) => (
    <Link
      key={url}
      aria-current={path === url ? "page" : undefined}
      href={url}
      onClick={() => toggle(false)}
    >
      {name}
    </Link>
  ));
  return (
    <MotionConfig reducedMotion="user">
      <header>
        <div className="wrap bar">
          <Logo />
          <nav className={open ? "open" : ""}>
            {links}
            <button
              onClick={() => {
                toggle(false);
                show(false);
              }}
            >
              {s.ui.contact}
            </button>
          </nav>
          <div onClick={() => toggle(false)}>
            <Start />
          </div>
          <button
            aria-label={s.ui.toggle}
            aria-expanded={open}
            className="menu"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        {children}
        {path !== "/start-project" && (
          <Reveal>
            <div className="panel audit">
              <div>
                <small>{s.ui.free}</small>
                <h2>{s.audit}</h2>
                <p>{s.auditCopy}</p>
              </div>
              <button className="btn" onClick={() => show(true)}>
                {s.auditCTA}
                <ArrowUpRight />
              </button>
            </div>
          </Reveal>
        )}
      </main>
      <footer>
        <div className="wrap foot">
          <div>
            <Logo />
            <p>{s.tagline}</p>
            <p>
              © {new Date().getFullYear()} {s.name}
            </p>
          </div>
          <div className="grid content-start gap-4">
            {links}
            <Link href="/start-project">{s.start}</Link>
          </div>
          <Contact />
        </div>
      </footer>
      <button
        aria-label={s.contact}
        className={pastHero ? "bubble" : "bubble above"}
        onClick={() => show(false)}
      >
        <MessagesSquare />
      </button>
      <dialog
        ref={dialog}
        aria-label={s.contact}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="p-7">
          <button
            className="float-right"
            aria-label={s.ui.close}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <small>{s.contact}</small>
          <h3 className="my-6">{audit ? s.audit : s.name}</h3>
          <Contact audit={audit} />
        </div>
      </dialog>
    </MotionConfig>
  );
}
