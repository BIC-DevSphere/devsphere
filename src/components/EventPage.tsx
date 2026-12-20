import { motion } from "motion/react";
import { EVENTS, type DevSphereEvent } from "../data/site";
import { DevSphereLogo } from "./BrandLogo";
import { Arrow } from "./Hero";
import { OrbitArc, Reveal } from "./Sections";

const ease = [0.22, 1, 0.36, 1] as const;

const ACCENT: Record<DevSphereEvent["theme"], string> = {
  navy: "rgba(1,204,255,0.18)",
  aqua: "rgba(1,204,255,0.32)",
  crimson: "rgba(124,15,52,0.75)",
  red: "rgba(200,16,46,0.55)",
};

export function EventPage({
  event,
  onOpen,
  onBack,
}: {
  event: DevSphereEvent;
  onOpen: (slug: string) => void;
  onBack: () => void;
}) {
  const index = EVENTS.findIndex((e) => e.slug === event.slug);
  const prev = EVENTS[(index - 1 + EVENTS.length) % EVENTS.length];
  const next = EVENTS[(index + 1) % EVENTS.length];
  const upcoming = event.status === "upcoming";

  return (
    <motion.main
      id="main-content"
      key={event.slug}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <header className="grain relative overflow-hidden bg-ink px-5 pb-16 pt-5 text-white sm:px-10 lg:px-16 lg:pb-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 80% 20%, ${ACCENT[event.theme]}, transparent 55%)`,
          }}
        />
        <OrbitArc className="absolute -right-10 top-24 h-[420px] w-[560px] text-red opacity-60" />

        <div className="relative mx-auto max-w-[1320px]">
          <div className="flex items-start justify-between gap-4">
            <button type="button" onClick={onBack} aria-label="Back to home">
              <DevSphereLogo variant="white" />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="mt-10 lg:mt-16"
          >
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 font-sub text-sm font-medium text-white/65 transition-colors hover:text-white"
            >
              <Arrow className="size-4 rotate-180" /> All events
            </button>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-heading text-2xl font-extrabold text-white/35">
                {event.number}
              </span>
              <span className="rounded-full border border-white/25 px-3 py-1 font-sub text-xs font-medium">
                {event.kind}
              </span>
              <span
                className={`rounded-full px-3 py-1 font-sub text-xs font-semibold ${upcoming ? "bg-red text-white" : "bg-white/10 text-white/80"}`}
              >
                {upcoming ? "Upcoming" : "Conducted"}
              </span>
            </div>
            <h1 className="mt-5 font-heading text-[clamp(3rem,10vw,9rem)] font-extrabold leading-[0.92] tracking-[-0.05em]">
              {event.title}
            </h1>
            <p className="mt-6 max-w-2xl font-accent text-2xl italic text-white/85 sm:text-3xl">
              {event.tagline}
            </p>

            <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/15 pt-6 font-sub text-sm sm:grid-cols-4">
              <div>
                <dt className="text-white/50">Date</dt>
                <dd className="mt-1 font-semibold">
                  {event.date ?? (upcoming ? "To be announced" : "Past event")}
                </dd>
              </div>
              {event.time && (
                <div>
                  <dt className="text-white/50">Time</dt>
                  <dd className="mt-1 font-semibold">{event.time}</dd>
                </div>
              )}
              <div>
                <dt className="text-white/50">Format</dt>
                <dd className="mt-1 font-semibold">{event.format}</dd>
              </div>
              <div>
                <dt className="text-white/50">Venue</dt>
                <dd className="mt-1 font-semibold">{event.venue ?? "BIC, Biratnagar"}</dd>
              </div>
              {event.speaker && (
                <div className="col-span-2 sm:col-span-4">
                  <dt className="text-white/50">Speaker</dt>
                  <dd className="mt-1 font-semibold">{event.speaker}</dd>
                </div>
              )}
            </dl>
          </motion.div>
        </div>
      </header>

      <section className="px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow text-red">Overview</p>
              <div className="mt-6 space-y-5">
                {event.overview.map((p) => (
                  <p key={p} className="text-lg leading-8 text-navy/85">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-16">
              <p className="eyebrow text-red">What it covered</p>
              <ol className="mt-6 border-t border-navy/15">
                {event.covered.map((c, i) => (
                  <li key={c} className="flex items-baseline gap-6 border-b border-navy/15 py-5">
                    <span className="font-sub text-sm font-semibold text-slate">0{i + 1}</span>
                    <span className="font-heading text-xl font-bold text-navy sm:text-2xl">
                      {c}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
            <div
              className={`grain relative overflow-hidden rounded-3xl p-8 text-white ${upcoming ? "bg-crimson-depth" : "bg-navy"}`}
            >
              <p className="eyebrow text-white/70">{upcoming ? "Take part" : "Missed it?"}</p>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight">
                {upcoming
                  ? "Be the first to know when registration opens."
                  : "Resources and recaps live on our Discord."}
              </h2>
              <a
                href="https://dsc.gg/devsphere"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sub text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5"
              >
                {upcoming ? "Get notified" : "Open Discord"} <Arrow />
              </a>
            </div>
          </Reveal>
        </div>

        {event.photos.length > 0 && (
          <>
            <div className="mx-auto mt-20 grid max-w-[1320px] gap-4 sm:grid-cols-2">
              {event.photos.map((src, i) => (
                <Reveal key={`${src}-${i}`} delay={i * 0.1}>
                  <img
                    src={src}
                    alt="DevSphere session at Biratnagar International College"
                    className="aspect-[4/3] w-full rounded-3xl object-cover"
                  />
                </Reveal>
              ))}
            </div>
            <p className="mx-auto mt-3 max-w-[1320px] font-sub text-xs text-slate">
              From DevSphere sessions at BIC
            </p>
          </>
        )}
      </section>

      <nav aria-label="More events" className="grid border-t border-navy/10 sm:grid-cols-2">
        {[
          { e: prev, label: "Previous event" },
          { e: next, label: "Next event" },
        ].map(({ e, label }, i) => (
          <button
            key={label}
            type="button"
            onClick={() => onOpen(e.slug)}
            className={`group px-5 py-12 text-left transition-colors hover:bg-navy hover:text-white sm:px-10 lg:px-16 ${i === 1 ? "sm:border-l sm:border-navy/10 sm:text-right" : ""}`}
          >
            <span className="eyebrow text-slate group-hover:text-white/60">{label}</span>
            <span className="mt-3 block font-heading text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              {e.title}
            </span>
          </button>
        ))}
      </nav>
    </motion.main>
  );
}
