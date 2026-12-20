import { useLayoutEffect, useRef, useState } from "react";
import { useMediaQuery } from "../hooks";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { JOURNEY, type Milestone } from "../data/site";
import { Arrow } from "./Hero";
import { OrbitArc, Reveal } from "./Sections";

export function Journey({ onOpen }: { onOpen: (slug: string) => void }) {
  const wide = useMediaQuery("(min-width: 768px)");
  const reduce = useReducedMotion();
  return wide && !reduce ? <PinnedJourney onOpen={onOpen} /> : <StackedJourney onOpen={onOpen} />;
}

function Heading() {
  return (
    <div>
      <p className="eyebrow flex items-center gap-3 text-aqua">
        <span className="h-px w-8 bg-current" aria-hidden="true" />
        Journey
      </p>
      <h2 className="mt-4 font-heading text-[clamp(2.2rem,4.4vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">
        How we got <span className="font-accent font-normal italic text-aqua">here.</span>
      </h2>
    </div>
  );
}

function PinnedJourney({ onOpen }: { onOpen: (slug: string) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(0);
  const [height, setHeight] = useState<number>();
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const d = Math.max(0, track.scrollWidth - window.innerWidth);
      distance.set(d);
      setHeight(d + window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distance]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * distance.get());

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(JOURNEY.length - 1, Math.round(v * (JOURNEY.length - 1))));
  });

  return (
    <section
      id="journey"
      ref={sectionRef}
      style={{ height }}
      className="relative scroll-mt-0 bg-ink"
      aria-label="Journey"
    >
      <div className="grain sticky top-0 flex h-svh flex-col overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_100%,rgba(200,16,46,0.28),transparent_45%),radial-gradient(circle_at_95%_5%,rgba(1,204,255,0.14),transparent_40%)]" />

        <div
          className="pointer-events-none absolute bottom-8 right-10 z-10 flex gap-1.5 lg:right-16"
          aria-hidden="true"
        >
          {JOURNEY.map((m, i) => (
            <span
              key={m.title}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === active ? "w-8 bg-red" : i < active ? "w-3 bg-white/60" : "w-3 bg-white/20"
              }`}
            />
          ))}
        </div>

        <div className="relative flex flex-1 items-center pt-16">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="relative flex w-max items-start pl-10 pr-[30vw] lg:pl-16"
          >
            <div className="mr-[6vw] w-[min(30vw,420px)] shrink-0 self-center">
              <Heading />
              <p className="mt-6 max-w-xs text-base leading-7 text-white/60">
                From our founding at BIC to every workshop, sprint and stage since.
              </p>
              <p className="mt-8 inline-flex items-center gap-3 font-sub text-sm font-medium text-white/70">
                Keep scrolling <Arrow />
              </p>
            </div>
            <div
              className="absolute left-0 right-0 top-[7px] h-px bg-white/15"
              aria-hidden="true"
            />
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="absolute left-0 right-0 top-[6px] h-[3px] origin-left bg-red"
              aria-hidden="true"
            />
            {JOURNEY.map((m, i) => (
              <Panel
                key={m.title}
                milestone={m}
                isActive={i === active}
                isPast={i < active}
                onOpen={onOpen}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Panel({
  milestone: m,
  isActive,
  isPast,
  onOpen,
}: {
  milestone: Milestone;
  isActive: boolean;
  isPast: boolean;
  onOpen: (slug: string) => void;
}) {
  const isYear = !m.slug;
  return (
    <article
      className={`relative mr-[5vw] w-[min(38vw,540px,62svh)] min-w-[300px] shrink-0 transition-opacity duration-500 ${
        isActive ? "opacity-100" : "opacity-40"
      }`}
    >
      <span
        className={`relative block size-[15px] rounded-full border-[3px] transition-colors duration-500 ${
          isActive || isPast ? "border-red bg-red" : "border-white/40 bg-ink"
        }`}
        aria-hidden="true"
      />

      <div className="mt-[3svh] flex items-end justify-between gap-4">
        <span
          className={`font-heading text-[clamp(3.5rem,min(9vw,14svh),8.5rem)] font-extrabold leading-[0.85] tracking-[-0.06em] transition-colors duration-500 ${
            isActive
              ? isYear
                ? "text-red"
                : "text-white"
              : "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.35)]"
          }`}
        >
          {m.marker}
        </span>
        <span className="eyebrow pb-2 text-[0.68rem] text-white/55">{m.label}</span>
      </div>

      <div className="relative mt-[2.5svh] aspect-[16/9] overflow-hidden rounded-3xl bg-navy">
        {m.photo ? (
          <>
            <img
              src={m.photo}
              alt=""
              className={`h-full w-full object-cover transition-all duration-700 ${
                isActive ? "scale-100 grayscale-0" : "scale-105 grayscale"
              }`}
            />
            <div
              className={`absolute inset-0 bg-navy mix-blend-multiply transition-opacity duration-700 ${
                isActive ? "opacity-30" : "opacity-80"
              }`}
            />
          </>
        ) : (
          <div className="bg-crimson-depth grain absolute inset-0">
            <OrbitArc className="absolute inset-6 text-white/50" />
          </div>
        )}
      </div>

      <h3 className="mt-[2.5svh] font-heading text-[clamp(1.5rem,3.6svh,1.875rem)] font-bold tracking-[-0.02em] text-white">
        {m.title}
      </h3>
      <p className="mt-2 line-clamp-2 max-w-md text-base leading-7 text-white/65">{m.text}</p>
      {m.slug && (
        <button
          type="button"
          onClick={() => onOpen(m.slug as string)}
          className="group mt-5 inline-flex items-center gap-2 font-sub text-sm font-semibold text-white"
        >
          View event
          <span className="transition-transform group-hover:translate-x-1">
            <Arrow />
          </span>
        </button>
      )}
    </article>
  );
}

function StackedJourney({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <section
      id="journey"
      className="grain relative scroll-mt-8 overflow-hidden bg-ink px-5 py-24 sm:px-10"
    >
      <Heading />
      <ol className="relative mt-14 border-l border-white/15 pl-8">
        {JOURNEY.map((m) => (
          <Reveal key={m.title} as="li" className="relative pb-14 last:pb-0">
            <span
              className={`absolute -left-[41px] top-3 size-4 rounded-full border-[3px] ${m.slug ? "border-white/60 bg-ink" : "border-red bg-red"}`}
              aria-hidden="true"
            />
            <span
              className={`font-heading text-6xl font-extrabold tracking-[-0.05em] ${m.slug ? "text-white" : "text-red"}`}
            >
              {m.marker}
            </span>
            {m.photo && (
              <img
                src={m.photo}
                alt=""
                className="mt-5 aspect-[16/9] w-full rounded-2xl object-cover"
              />
            )}
            <p className="eyebrow mt-5 text-[0.68rem] text-white/55">{m.label}</p>
            <h3 className="mt-2 font-heading text-2xl font-bold text-white">{m.title}</h3>
            <p className="mt-2 text-base leading-7 text-white/65">{m.text}</p>
            {m.slug && (
              <button
                type="button"
                onClick={() => onOpen(m.slug as string)}
                className="mt-4 inline-flex items-center gap-2 font-sub text-sm font-semibold text-white"
              >
                View event <Arrow />
              </button>
            )}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
