import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import bicLogo from "../assets/brand/bic-logo.png";
import devcorpsLogo from "../assets/brand/devcorps-logo.png";
import { DevSphereLogo } from "./BrandLogo";
import { Arrow } from "./Hero";
import {
  EVENTS,
  FACTS,
  JOIN_STEPS,
  SOCIALS,
  VALUES,
  type DevSphereEvent,
  type EventTheme,
} from "../data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const Comp = as === "li" ? motion.li : motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Comp>
  );
}

function Eyebrow({
  children,
  tone = "red",
}: {
  children: ReactNode;
  tone?: "red" | "aqua" | "light";
}) {
  const color = tone === "red" ? "text-red" : tone === "aqua" ? "text-aqua" : "text-white/70";
  return (
    <p className={`eyebrow flex items-center gap-3 ${color}`}>
      <span className="h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

const NAV = [
  { href: "#about", label: "About" },
  { href: "#events", label: "Events" },
  { href: "#journey", label: "Journey" },
  { href: "#team", label: "Team" },
  { href: "#join", label: "Join" },
];

export function FloatingNav({ onNavigateHome }: { onNavigateHome?: (sectionId: string) => void }) {
  const [open, setOpen] = useState(false);
  const handleClick = (e: React.MouseEvent, href: string) => {
    setOpen(false);
    if (!onNavigateHome) return;
    e.preventDefault();
    onNavigateHome(href.slice(1));
  };
  return (
    <div className="fixed right-4 top-4 z-40 sm:right-8 sm:top-6">
      <nav
        aria-label="Main"
        className="flex items-center gap-1 rounded-full border border-white/15 bg-ink/80 p-1.5 shadow-lg backdrop-blur-md"
      >
        <ul className="hidden items-center md:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className="rounded-full px-4 py-2 font-sub text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="https://dsc.gg/devsphere"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-red px-4 py-2 font-sub text-sm font-semibold text-white"
        >
          Join Discord
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menu"
          className="grid size-9 place-items-center rounded-full text-white md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5 fill-none stroke-current stroke-2"
            aria-hidden="true"
          >
            {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-2 rounded-3xl border border-white/15 bg-ink/95 p-2 backdrop-blur-md md:hidden"
          >
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className="block rounded-2xl px-5 py-3 font-sub text-base font-medium text-white hover:bg-white/10"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-8 px-5 pb-24 pt-10 sm:px-10 lg:px-16 lg:pb-36">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <Reveal>
            <Eyebrow>About DevSphere</Eyebrow>
            <h2 className="mt-6 font-heading text-[clamp(2.4rem,5.4vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
              Every student enters as a{" "}
              <span className="font-accent font-normal italic text-red">learner.</span>
            </h2>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-navy/80">
              DevSphere is a student-led, non-commercial technical community at Biratnagar
              International College. We help students move from theoretical programming to practical
              software engineering — building production-grade web software and contributing to open
              source together.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate">
              Membership is open to everyone. Responsibility and leadership are earned through
              contribution, consistency and growth.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="self-end">
            <dl className="divide-y divide-navy/10 border-y border-navy/10">
              {FACTS.map((f) => (
                <div key={f.label} className="grid grid-cols-[110px_1fr] gap-4 py-5">
                  <dt className="eyebrow pt-0.5 text-[0.68rem] text-slate">{f.label}</dt>
                  <dd className="font-sub text-base font-medium text-navy">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-24 lg:mt-32">
          <Reveal>
            <Eyebrow>Our values</Eyebrow>
          </Reveal>
          <ol className="mt-8 border-t border-navy/15">
            {VALUES.map((v, i) => (
              <Reveal
                key={v.word}
                as="li"
                delay={i * 0.08}
                className="group grid items-baseline gap-3 border-b border-navy/15 py-8 transition-colors sm:grid-cols-[80px_1fr] lg:grid-cols-[80px_minmax(0,1fr)_minmax(0,0.9fr)] lg:py-10"
              >
                <span className="font-sub text-sm font-semibold text-slate">0{i + 1}</span>
                <h3 className="font-heading text-[clamp(2.2rem,6vw,5.5rem)] font-extrabold leading-none tracking-[-0.04em] text-navy transition-colors group-hover:text-red">
                  {v.word}
                </h3>
                <p className="max-w-md text-base leading-7 text-slate sm:col-start-2 lg:col-start-3">
                  {v.line}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Upcoming({
  events,
  onOpen,
}: {
  events: DevSphereEvent[];
  onOpen: (slug: string) => void;
}) {
  if (events.length === 0) return null;
  return (
    <section aria-label="Upcoming events" className="px-3 sm:px-6">
      {events.map((e) => (
        <Reveal key={e.slug}>
          <div className="bg-crimson-depth grain relative overflow-hidden rounded-[2rem] px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
            <OrbitArc className="absolute -right-24 -top-16 h-[130%] w-[70%] opacity-40" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="eyebrow flex items-center gap-3 text-white/80">
                  <span className="relative flex size-2.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-white opacity-70 motion-reduce:hidden" />
                    <span className="relative size-2.5 rounded-full bg-white" />
                  </span>
                  Upcoming event
                </p>
                <h2 className="mt-6 font-heading text-[clamp(2.8rem,8vw,7.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
                  {e.title}
                </h2>
                <p className="mt-5 max-w-xl font-accent text-2xl italic text-white/85">
                  {e.tagline}
                </p>
              </div>
              <div className="flex flex-col gap-5 lg:items-end">
                <dl className="flex gap-8 font-sub text-sm">
                  <div>
                    <dt className="text-white/55">Date</dt>
                    <dd className="mt-1 font-semibold">{e.date ?? "To be announced"}</dd>
                  </div>
                  <div>
                    <dt className="text-white/55">Format</dt>
                    <dd className="mt-1 font-semibold">{e.format}</dd>
                  </div>
                </dl>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpen(e.slug)}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sub text-sm font-semibold text-crimson-deep transition-transform hover:-translate-y-0.5"
                  >
                    View event <Arrow />
                  </button>
                  <a
                    href="https://dsc.gg/devsphere"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/40 px-6 py-3 font-sub text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Get notified
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

const THEME: Record<EventTheme, { card: string; muted: string }> = {
  navy: { card: "bg-navy text-white", muted: "text-white/65" },
  crimson: { card: "bg-crimson-depth text-white", muted: "text-white/70" },
  aqua: { card: "bg-aqua-glow text-ink", muted: "text-ink/70" },
  red: { card: "bg-red text-white", muted: "text-white/75" },
};

const SPANS = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

export function Events({ onOpen }: { onOpen: (slug: string) => void }) {
  const [filter, setFilter] = useState<"all" | "conducted" | "upcoming">("all");
  const list = EVENTS.filter((e) => filter === "all" || e.status === filter);

  return (
    <section id="events" className="scroll-mt-8 px-5 py-24 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <Eyebrow>Events</Eyebrow>
            <h2 className="mt-6 font-heading text-[clamp(2.4rem,5.4vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
              Learning by <span className="font-accent font-normal italic text-red">doing.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Filter events"
              className="inline-flex rounded-full border border-navy/15 bg-white p-1"
            >
              {(["all", "conducted", "upcoming"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className="relative rounded-full px-5 py-2 font-sub text-sm font-medium capitalize"
                >
                  {filter === f && (
                    <motion.span
                      layoutId="event-filter"
                      className="absolute inset-0 rounded-full bg-navy"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className={`relative ${filter === f ? "text-white" : "text-navy"}`}>
                    {f}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {list.length > 0 ? (
          <motion.ul layout className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <AnimatePresence mode="popLayout">
              {list.map((e, i) => (
                <motion.li
                  key={e.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease, delay: i * 0.03 }}
                  className={filter === "all" ? (SPANS[i] ?? "lg:col-span-2") : "lg:col-span-2"}
                >
                  <EventCard event={e} onOpen={onOpen} wide={filter === "all" && i === 0} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <div className="mt-14 rounded-3xl border border-dashed border-navy/20 bg-white p-10 text-center">
            <p className="font-heading text-2xl font-bold text-navy">
              No upcoming events announced yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate">
              Follow DevSphere on Discord or Instagram for announcements about the next workshop,
              sprint or showcase.
            </p>
            <a
              href="https://dsc.gg/devsphere"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-red px-6 py-2.5 font-sub text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Join Discord <Arrow />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function EventCard({
  event,
  onOpen,
  wide,
}: {
  event: DevSphereEvent;
  onOpen: (slug: string) => void;
  wide: boolean;
}) {
  const t = THEME[event.theme];
  return (
    <button
      type="button"
      onClick={() => onOpen(event.slug)}
      className={`group grain relative flex h-full min-h-[320px] w-full flex-col justify-between overflow-hidden rounded-3xl p-7 text-left transition-transform duration-500 hover:-translate-y-1.5 lg:min-h-[360px] ${t.card}`}
    >
      <OrbitArc className="absolute -bottom-20 -right-16 h-64 w-80 opacity-30 transition-transform duration-700 group-hover:-translate-x-6 group-hover:-translate-y-4" />
      <div className="relative flex items-start justify-between">
        <span className="font-heading text-6xl font-extrabold leading-none tracking-[-0.05em] opacity-90">
          {event.number}
        </span>
        <span className="flex flex-col items-end gap-2">
          {event.status === "upcoming" && (
            <span className="rounded-full bg-white px-3 py-1 font-sub text-xs font-semibold text-red">
              Upcoming
            </span>
          )}
          <span className={`font-sub text-xs font-medium ${t.muted}`}>{event.kind}</span>
        </span>
      </div>
      <div className="relative">
        <h3
          className={`font-heading font-extrabold leading-[1] tracking-[-0.035em] ${wide ? "text-5xl sm:text-6xl" : "text-4xl"}`}
        >
          {event.title}
        </h3>
        <p className={`mt-3 max-w-sm text-sm leading-6 ${t.muted}`}>{event.tagline}</p>
        <span className="mt-6 inline-flex items-center gap-2 font-sub text-sm font-semibold">
          View event
          <span className="transition-transform group-hover:translate-x-1">
            <Arrow />
          </span>
        </span>
      </div>
    </button>
  );
}

export function OrbitArc({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={`pointer-events-none ${className}`}>
      <path
        d="M 40 270 C 0 170 120 40 260 30 C 370 22 410 100 370 180"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="40" cy="270" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="370" cy="180" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function Join() {
  return (
    <section id="join" className="scroll-mt-8 px-5 py-24 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <Eyebrow>Join</Eyebrow>
          <h2 className="mt-6 font-heading text-[clamp(2.4rem,5.4vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
            Bring your curiosity.{" "}
            <span className="font-accent font-normal italic text-red">We’ll build the rest.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-slate">
            Open to every BIC student with a genuine interest in building software. We select for
            attitude, commitment and alignment with our values — not prior experience.
          </p>
          <a
            href="https://dsc.gg/devsphere"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 font-sub text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Start on Discord <Arrow />
          </a>
        </Reveal>

        <div className="relative overflow-hidden rounded-3xl border border-navy/10">
          <ol className="grid gap-px bg-navy/10 sm:grid-cols-2">
            {JOIN_STEPS.map((s, i) => (
              <Reveal key={s.title} as="li" delay={i * 0.08} className="bg-white p-7">
                <span className="font-sub text-sm font-semibold text-red">Step 0{i + 1}</span>
                <h3 className="mt-2 font-heading text-2xl font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="border-t border-navy/10 bg-white px-5 py-14 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-center font-sub text-xs font-medium uppercase tracking-[0.18em] text-slate">
            Operating under BIC DevCorps at Biratnagar International College
          </p>
          <div className="mt-10 grid grid-cols-1 items-center gap-10 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-0">
            <div className="flex justify-center">
              <DevSphereLogo variant="color" width={140} />
            </div>
            <span className="hidden h-20 w-px bg-navy/15 sm:block" aria-hidden="true" />
            <div className="flex justify-center">
              <img src={devcorpsLogo} alt="BIC DevCorps" className="h-[92px] w-auto" />
            </div>
            <span className="hidden h-20 w-px bg-navy/15 sm:block" aria-hidden="true" />
            <div className="flex justify-center">
              <img
                src={bicLogo}
                alt="Biratnagar International College"
                className="h-[128px] w-auto"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-ink px-5 pb-10 pt-20 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <DevSphereLogo variant="white" />
              <p className="mt-8 max-w-xl font-accent text-2xl italic leading-snug text-white/85">
                “This community exists to empower students, protect their contributions, and
                preserve learning beyond academics.”
              </p>
            </div>
            <ul className="flex flex-col gap-3 sm:flex-row sm:gap-8">
              {SOCIALS.map((s) => (
                <li key={s.platform}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <span className="eyebrow block text-[0.68rem] text-white/50">{s.platform}</span>
                    <span className="mt-1 block font-sub text-base font-medium text-white transition-colors group-hover:text-aqua">
                      {s.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 font-sub text-xs text-white/50 sm:flex-row">
            <p>
              © 2025–2026 DevSphere · Biratnagar International College · Operating under BIC
              DevCorps
            </p>
            <p>Innovation · Collaboration · Growth</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
