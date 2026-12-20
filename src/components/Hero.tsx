import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { EVENTS, TERMS, type DevSphereEvent } from "../data/site";
import { useMediaQuery } from "../hooks";
import { DevSphereLogo } from "./BrandLogo";
import { OrbitArc } from "./Sections";

const ease = [0.22, 1, 0.36, 1] as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const STATS = [
  { value: EVENTS.length, label: "Events" },
  { value: TERMS[0].departments.length, label: "Departments" },
  { value: TERMS.length, label: "Terms" },
];

interface HeroProps {
  nextEvent?: DevSphereEvent;
  onOpenEvent: (slug: string) => void;
}

export function Hero(props: HeroProps) {
  const wide = useMediaQuery("(min-width: 1024px)");
  const reduce = useReducedMotion();
  return wide && !reduce ? <BentoHero {...props} /> : <StackedHero {...props} />;
}

function BentoHero({ nextEvent, onOpenEvent }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);

  const bx = useMotionValue(0);
  const by = useMotionValue(0);
  const bw = useMotionValue(0);
  const bh = useMotionValue(0);
  const sw = useMotionValue(0);
  const sh = useMotionValue(0);

  useLayoutEffect(() => {
    const measure = () => {
      const stage = stageRef.current?.getBoundingClientRect();
      const slot = slotRef.current?.getBoundingClientRect();
      if (!stage || !slot) return;
      bx.set(slot.left - stage.left);
      by.set(slot.top - stage.top);
      bw.set(slot.width);
      bh.set(slot.height);
      sw.set(stage.width);
      sh.set(stage.height);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, [bx, by, bw, bh, sw, sh]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const grow = useTransform(scrollYProgress, [0.04, 0.85], [0, 1], {
    ease: (v) => 1 - Math.pow(1 - v, 3),
  });

  const left = useTransform(() => lerp(bx.get(), sw.get() * 0.06, grow.get()));
  const top = useTransform(() => lerp(by.get(), sh.get() * 0.1, grow.get()));
  const width = useTransform(() => lerp(bw.get(), sw.get() * 0.88, grow.get()));
  const height = useTransform(() => lerp(bh.get(), sh.get() * 0.8, grow.get()));
  const radius = useTransform(grow, [0, 1], [24, 36]);
  const tileBadge = useTransform(grow, [0, 0.25], [1, 0]);
  const caption = useTransform(scrollYProgress, [0.6, 0.9], [0, 1]);

  const fade = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const up = useTransform(scrollYProgress, [0, 0.4], [0, -80]);
  const down = useTransform(scrollYProgress, [0, 0.4], [0, 80]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[200svh] bg-light"
      aria-label="Welcome to DevSphere"
    >
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
        <div className="grid h-full grid-cols-12 grid-rows-6 gap-3 p-4 [perspective:1200px]">
          <Tile
            index={0}
            y={up}
            opacity={fade}
            span="col-span-6 row-span-4"
            className="relative flex flex-col bg-white p-[clamp(1.25rem,2vw,2.25rem)]"
          >
            <HeadlineContent />
          </Tile>

          <div ref={slotRef} className="col-span-6 row-span-4" aria-hidden="true" />

          <Tile index={1} y={down} opacity={fade} span="col-span-3 row-span-2">
            <FeatureTile
              labels={["Hands-on workshops", "Talks & orientations"]}
              tone="aqua"
              delay={0}
            />
          </Tile>

          <Tile index={2} y={down} opacity={fade} span="col-span-3 row-span-2">
            <StatsTile />
          </Tile>

          <Tile index={3} y={down} opacity={fade} span="col-span-3 row-span-2">
            <UpNext nextEvent={nextEvent} onOpenEvent={onOpenEvent} />
          </Tile>

          <Tile index={4} y={down} opacity={fade} span="col-span-3 row-span-2">
            <FeatureTile
              labels={["Open-source sprints", "Building together"]}
              tone="red"
              delay={2000}
            />
          </Tile>
        </div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          style={{ left, top, width, height, borderRadius: radius }}
          className="grain group absolute overflow-hidden bg-ink"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(1,204,255,0.22),transparent_48%),radial-gradient(circle_at_85%_80%,rgba(200,16,46,0.34),transparent_52%)]" />
          <OrbitArc className="absolute -right-10 -top-6 h-[90%] w-[90%] text-white/25 transition-transform duration-1000 group-hover:-translate-x-4" />
          <div className="relative flex h-full items-center justify-center p-10">
            <DevSphereLogo variant="white" width={220} />
          </div>
          <motion.figcaption
            style={{ opacity: tileBadge }}
            className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 font-sub text-xs font-semibold text-navy backdrop-blur-sm"
          >
            Biratnagar International College
          </motion.figcaption>
          <motion.div
            style={{ opacity: caption }}
            className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-12"
          >
            <p className="eyebrow text-white/75">Since 2025</p>
            <p className="mt-2 max-w-xl font-heading text-2xl font-bold sm:text-4xl">
              Created for students, governed by students.
            </p>
          </motion.div>
        </motion.figure>
      </div>
    </section>
  );
}

function Tile({
  index,
  y,
  opacity,
  span,
  className = "",
  children,
}: {
  index: number;
  y: MotionValue<number>;
  opacity: MotionValue<number>;
  span: string;
  className?: string;
  children: ReactNode;
}) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 150, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 4);
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -4);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div style={{ y, opacity }} className={`min-h-0 ${span}`}>
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.1 + index * 0.09, ease }}
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`h-full overflow-hidden rounded-3xl ${className}`}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const HEADLINE = ["Learn,", "build", "and", "ship"];

function HeadlineContent({ stacked = false }: { stacked?: boolean }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease }}
        className="flex items-start justify-between gap-4"
      >
        <DevSphereLogo variant="color" />
        <span className="hidden items-center gap-2 rounded-full bg-light px-3.5 py-1.5 font-sub text-xs font-medium text-navy sm:inline-flex">
          <span className="size-1.5 rounded-full bg-red" />
          Web · Open Source
        </span>
      </motion.div>

      <div className={stacked ? "mt-8" : "mt-auto"}>
        <h1
          aria-label="Learn, build and ship — together."
          className={`font-heading font-extrabold leading-[1.02] tracking-[-0.045em] text-navy ${
            stacked
              ? "text-[clamp(2.4rem,8vw,4rem)]"
              : "text-[clamp(2rem,min(3.8vw,6.4svh),4.6rem)]"
          }`}
        >
          {HEADLINE.map((word, i) => (
            <span
              key={word}
              aria-hidden="true"
              className="mr-[0.24em] inline-block overflow-hidden pb-[0.06em] align-bottom"
            >
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.35 + i * 0.08, ease }}
              >
                {word}
              </motion.span>
            </span>
          ))}
          <span
            aria-hidden="true"
            className="relative inline-block overflow-hidden pb-[0.18em] align-bottom"
          >
            <motion.span
              className="inline-block font-accent font-normal italic tracking-[-0.02em] text-red"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.75, ease }}
            >
              together.
            </motion.span>
            <svg
              viewBox="0 0 300 24"
              preserveAspectRatio="none"
              className="absolute -bottom-[0.02em] left-0 h-[0.22em] w-[92%] overflow-visible"
              aria-hidden="true"
            >
              <motion.path
                d="M 4 16 C 80 4 200 2 296 12"
                fill="none"
                stroke="#c8102e"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 1.35, ease }}
              />
            </svg>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }}
          className="mt-[2svh] max-w-lg text-base leading-relaxed text-slate"
        >
          The student-led web development and open-source community at BIC, under BIC DevCorps.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease }}
          className="mt-[2.6svh] flex flex-wrap gap-3"
        >
          <a
            href="#events"
            className="group inline-flex items-center gap-2 rounded-full bg-red px-6 py-3 font-sub text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Explore events
            <span className="transition-transform group-hover:translate-x-1">
              <Arrow />
            </span>
          </a>
          <a
            href="https://dsc.gg/devsphere"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-navy/20 px-6 py-3 font-sub text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
          >
            Join Discord
          </a>
        </motion.div>
      </div>
    </>
  );
}

function FeatureTile({
  labels,
  tone,
  delay,
}: {
  labels: string[];
  tone: "aqua" | "red";
  delay: number;
}) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || labels.length < 2) return;
    let id = 0;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => setI((v) => (v + 1) % labels.length), 4200);
    }, delay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [labels.length, delay, reduce]);

  const isAqua = tone === "aqua";
  return (
    <div
      className={`grain relative flex h-full min-h-48 flex-col justify-between overflow-hidden rounded-3xl p-6 ${
        isAqua ? "bg-aqua-glow text-ink" : "bg-red text-white"
      }`}
    >
      <OrbitArc
        className={`absolute -bottom-14 -right-14 h-52 w-64 ${
          isAqua ? "text-ink/20" : "text-white/25"
        }`}
      />
      <div className="relative flex items-center justify-between">
        <span className={`eyebrow text-[0.68rem] ${isAqua ? "text-ink/70" : "text-white/75"}`}>
          What we do
        </span>
        <div className="flex gap-1" aria-hidden="true">
          {labels.map((label, n) => (
            <span
              key={label}
              className={`h-1 rounded-full transition-all duration-500 ${
                n === i
                  ? isAqua
                    ? "w-5 bg-ink"
                    : "w-5 bg-white"
                  : isAqua
                    ? "w-1.5 bg-ink/30"
                    : "w-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={labels[i]}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease }}
          className="relative font-heading text-2xl font-extrabold leading-tight tracking-[-0.03em]"
        >
          {labels[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function StatsTile() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % STATS.length), 3200);
    return () => window.clearInterval(id);
  }, [reduce]);

  const stat = STATS[i];
  return (
    <div className="grain relative flex h-full min-h-48 flex-col justify-between overflow-hidden rounded-3xl bg-navy p-6 text-white">
      <div className="pointer-events-none absolute -bottom-16 -right-16 size-56 rounded-full bg-aqua/25 blur-3xl" />

      <div className="relative flex items-center justify-between">
        <span className="eyebrow text-[0.68rem] text-white/60">DevSphere in numbers</span>
        <div className="flex gap-1" aria-hidden="true">
          {STATS.map((s, n) => (
            <span
              key={s.label}
              className={`h-1 rounded-full transition-all duration-500 ${n === i ? "w-5 bg-aqua" : "w-1.5 bg-white/30"}`}
            />
          ))}
        </div>
      </div>

      <div className="relative" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.5, ease }}
            className="flex items-end gap-3"
          >
            <span className="font-heading text-[clamp(3.5rem,6vw,6rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-aqua tabular-nums">
              {String(stat.value).padStart(2, "0")}
            </span>
            <span className="pb-1 font-heading text-xl font-bold leading-tight">{stat.label}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function UpNext({ nextEvent, onOpenEvent }: HeroProps) {
  const featured = nextEvent ?? EVENTS[EVENTS.length - 1];
  const isUpcoming = featured?.status === "upcoming";
  if (!featured) return <div className="bg-crimson-depth h-full rounded-3xl" />;
  return (
    <button
      type="button"
      onClick={() => onOpenEvent(featured.slug)}
      className="bg-crimson-depth grain group relative flex h-full min-h-48 w-full flex-col justify-between overflow-hidden rounded-3xl p-6 text-left text-white"
    >
      <svg
        viewBox="0 0 200 120"
        className="pointer-events-none absolute -right-6 -top-4 h-32 w-56 text-white/25 transition-transform duration-700 group-hover:-translate-x-3 group-hover:translate-y-2"
        aria-hidden="true"
      >
        <path
          d="M 10 110 C 20 40 120 0 190 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="190" cy="30" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span className="eyebrow relative flex items-center gap-2.5 text-[0.68rem] text-white/80">
        <span className="relative flex size-2.5">
          {isUpcoming && (
            <span className="absolute inset-0 animate-ping rounded-full bg-white opacity-70 motion-reduce:hidden" />
          )}
          <span className="relative size-2.5 rounded-full bg-white" />
        </span>
        {isUpcoming ? "Up next" : "Latest event"}
      </span>
      <span className="relative">
        <span className="block font-heading text-[clamp(1.3rem,2vw,1.9rem)] font-extrabold leading-tight tracking-[-0.02em]">
          {featured.title}
        </span>
        <span className="mt-2 flex items-center justify-between gap-3 font-sub text-xs text-white/70">
          {featured.date ?? (isUpcoming ? "Date to be announced" : "Past event")}
          <span className="grid size-9 place-items-center rounded-full bg-white text-crimson-deep transition-transform group-hover:translate-x-1">
            <Arrow />
          </span>
        </span>
      </span>
    </button>
  );
}

function StackedHero({ nextEvent, onOpenEvent }: HeroProps) {
  return (
    <section className="bg-light px-3 pb-6 pt-3 sm:px-4" aria-label="Welcome to DevSphere">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col rounded-3xl bg-white p-6 sm:col-span-2 sm:p-10">
          <HeadlineContent stacked />
        </div>
        <figure className="grain relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-3xl bg-ink p-8 sm:col-span-2">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(1,204,255,0.22),transparent_48%),radial-gradient(circle_at_85%_80%,rgba(200,16,46,0.34),transparent_52%)]" />
          <OrbitArc className="absolute -right-8 -top-6 h-full w-full text-white/25" />
          <DevSphereLogo variant="white" width={180} className="relative" />
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 font-sub text-xs font-semibold text-navy">
            Biratnagar International College
          </figcaption>
        </figure>
        <StatsTile />
        <UpNext nextEvent={nextEvent} onOpenEvent={onOpenEvent} />
        <div className="sm:col-span-2">
          <FeatureTile
            labels={["Open-source sprints", "Hands-on workshops"]}
            tone="aqua"
            delay={0}
          />
        </div>
      </div>
    </section>
  );
}

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`${className} fill-none stroke-current stroke-2`}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
