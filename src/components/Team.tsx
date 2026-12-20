import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ROLE_INFO, TERMS, type Person, type Term } from "../data/site";
import { OrbitArc, Reveal } from "./Sections";

const ease = [0.22, 1, 0.36, 1] as const;

type Tone = "crimson" | "navy" | "aqua" | "light";

const TONE: Record<Tone, string> = {
  crimson: "bg-crimson-depth text-white",
  navy: "bg-navy text-white",
  aqua: "bg-aqua-glow text-ink",
  light: "bg-light text-navy",
};

export function Team() {
  const [termId, setTermId] = useState<(typeof TERMS)[number]["id"]>("2026/27");
  const [deptIndex, setDeptIndex] = useState(0);
  const term = TERMS.find((t) => t.id === termId) ?? TERMS[0];
  const dept = term.departments[deptIndex];

  return (
    <section id="team" className="scroll-mt-8 bg-white px-5 py-24 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-red">
              <span className="h-px w-8 bg-current" aria-hidden="true" />
              Team
            </p>
            <h2 className="mt-6 font-heading text-[clamp(2.4rem,5.4vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
              The people in <span className="font-accent font-normal italic text-red">orbit.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div role="tablist" aria-label="Leadership term" className="flex gap-8">
              {TERMS.map((t) => {
                const on = t.id === termId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setTermId(t.id)}
                    className="relative pb-3 text-left"
                  >
                    <span
                      className={`block font-heading text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.04em] transition-colors ${
                        on ? "text-navy" : "text-navy/20 hover:text-navy/45"
                      }`}
                    >
                      {t.id}
                    </span>
                    <span
                      className={`mt-2 block font-sub text-xs font-medium ${on ? "text-red" : "text-slate/60"}`}
                    >
                      {t.label}
                    </span>
                    {on && (
                      <motion.span
                        layoutId="term-underline"
                        className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-red"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={term.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.55, ease }}
          >
            <p className="mt-10 max-w-2xl font-accent text-2xl italic leading-snug text-navy/75">
              {term.note}
            </p>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {term.leaders.map((p, i) => (
                <Portrait
                  key={p.id}
                  person={p}
                  title="Community Leader"
                  tone={i === 0 ? "crimson" : "navy"}
                />
              ))}
              {term.advisors[0] ? (
                <Portrait
                  person={term.advisors[0]}
                  title="Community Advisor"
                  caption="Alumni"
                  tone="aqua"
                />
              ) : (
                <div className="flex flex-col justify-between rounded-3xl border border-dashed border-navy/25 p-8 sm:col-span-2 lg:col-span-1">
                  <p className="eyebrow text-slate">Community Advisors</p>
                  <div>
                    <p className="font-heading text-3xl font-extrabold leading-tight tracking-[-0.03em] text-navy">
                      The founding term.
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate">
                      Alumni advisors join as the first DevSphere members graduate — bringing
                      mentorship and institutional memory.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <p className="eyebrow text-red">Four departments</p>
                <ul className="mt-6 border-t border-navy/12">
                  {term.departments.map((d, i) => {
                    const on = i === deptIndex;
                    return (
                      <li key={d.name} className="border-b border-navy/12">
                        <button
                          type="button"
                          onClick={() => setDeptIndex(i)}
                          onMouseEnter={() => setDeptIndex(i)}
                          aria-pressed={on}
                          className="group flex w-full items-baseline gap-5 py-5 text-left"
                        >
                          <span
                            className={`font-sub text-sm font-semibold ${on ? "text-red" : "text-slate/60"}`}
                          >
                            0{i + 1}
                          </span>
                          <span
                            className={`flex-1 font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] font-extrabold leading-tight tracking-[-0.035em] transition-colors ${
                              on ? "text-navy" : "text-navy/25 group-hover:text-navy/60"
                            }`}
                          >
                            {d.name}
                          </span>
                          <span
                            className={`size-2.5 shrink-0 rounded-full bg-red transition-opacity ${on ? "opacity-100" : "opacity-0"}`}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={dept.name}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.4, ease }}
                  className="grain relative overflow-hidden rounded-[2rem] bg-navy p-7 text-white sm:p-10"
                >
                  <OrbitArc className="absolute -right-16 -top-10 h-72 w-96 text-aqua opacity-25" />
                  <div className="relative">
                    <p className="eyebrow text-aqua">Department 0{deptIndex + 1}</p>
                    <h3 className="mt-3 font-heading text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                      {dept.name}
                    </h3>
                    <p className="mt-2 font-accent text-xl italic text-white/75">{dept.focus}</p>

                    <div className="mt-10 grid gap-6 sm:grid-cols-[180px_1fr] sm:items-start">
                      <Portrait person={dept.head} title="Head" tone="crimson" compact />
                      <div>
                        <p className="font-heading text-2xl font-bold">Department Head</p>
                        <p className="mt-1 font-sub text-sm text-white/55">
                          {dept.head.name ?? "Name to be added"}
                        </p>
                        <ul className="mt-5 space-y-2.5">
                          {ROLE_INFO.head.duties.map((d) => (
                            <li key={d} className="flex gap-3 text-sm leading-6 text-white/80">
                              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-red" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-10 border-t border-white/12 pt-6">
                      <p className="eyebrow text-[0.68rem] text-white/55">
                        {dept.coLeads.length === 1 ? "Co-lead" : "Co-leads"}
                      </p>
                      {dept.coLeads.length > 0 ? (
                        <ul className="mt-4 flex flex-wrap gap-3">
                          {dept.coLeads.map((p) => (
                            <li
                              key={p.id}
                              className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-1.5 pl-1.5 pr-5"
                            >
                              <Silhouette className="size-9 rounded-full bg-white/10 text-white/40" />
                              <span className="font-sub text-sm text-white/80">
                                {p.name ?? "Name to be added"}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-3 font-sub text-sm text-white/55">No co-lead this term</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>

        <MemberDirectory term={term} />
      </div>
    </section>
  );
}

function Portrait({
  person,
  title,
  caption,
  tone,
  compact = false,
}: {
  person: Person;
  title: string;
  caption?: string;
  tone: Tone;
  compact?: boolean;
}) {
  return (
    <figure
      className={`group grain relative aspect-[4/5] overflow-hidden rounded-3xl ${TONE[tone]}`}
    >
      <OrbitArc
        className={`absolute -right-10 top-6 h-2/3 w-[120%] opacity-30 transition-transform duration-700 group-hover:-translate-x-4 ${
          tone === "aqua" ? "text-ink" : "text-white"
        }`}
      />
      <Silhouette className="absolute inset-x-0 bottom-0 mx-auto h-[72%] w-[72%] opacity-25" />
      {!compact && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-6 pt-16 text-white">
          <p className="eyebrow text-[0.68rem] text-white/75">
            {title}
            {caption ? ` · ${caption}` : ""}
          </p>
          <p className="mt-2 font-heading text-2xl font-bold">
            {person.name ?? "Name to be added"}
          </p>
        </figcaption>
      )}
    </figure>
  );
}

function Silhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`fill-current ${className}`} aria-hidden="true">
      <circle cx="50" cy="36" r="18" />
      <path d="M14 100c2-22 17-36 36-36s34 14 36 36z" />
    </svg>
  );
}

function MemberDirectory({ term }: { term: Term }) {
  const groups = [
    {
      key: "steering",
      title: "Steering Members",
      text: ROLE_INFO.steering.summary,
      people: term.steering,
      steering: true,
    },
    {
      key: "general",
      title: "General Members",
      text: ROLE_INFO.general.summary,
      people: term.general,
      steering: false,
    },
  ];

  return (
    <div id="members" className="mt-28 scroll-mt-24">
      <div className="border-b border-navy/12 pb-8">
        <p className="eyebrow text-red">Members · {term.id}</p>
        <h3 className="mt-4 font-heading text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-navy">
          The whole <span className="font-accent font-normal italic text-red">community.</span>
        </h3>
        <p className="mt-3 font-sub text-sm text-slate">
          {term.steering.length + term.general.length} members · steering and general members work
          across every department
        </p>
      </div>

      <div className="mt-12 grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        {groups.map((g, gi) => (
          <Reveal key={g.key} delay={gi * 0.1}>
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="font-heading text-2xl font-bold text-navy">{g.title}</h4>
              <span className="font-heading text-2xl font-extrabold text-navy/20 tabular-nums">
                {String(g.people.length).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate">{g.text}</p>
            <ul
              className={`mt-6 grid gap-x-6 border-t border-navy/12 ${g.steering ? "" : "sm:grid-cols-2"}`}
            >
              {g.people.map((p) => (
                <li key={p.id} className="flex items-center gap-3 border-b border-navy/12 py-3.5">
                  <MemberAvatar name={p.name} steering={g.steering} />
                  <span
                    className={`min-w-0 flex-1 truncate font-sub text-sm font-medium ${p.name ? "text-navy" : "text-navy/45"}`}
                  >
                    {p.name ?? "Name to be added"}
                  </span>
                  {g.steering && (
                    <span className="shrink-0 rounded-full bg-red/10 px-2.5 py-0.5 font-sub text-[0.7rem] font-semibold text-red">
                      Steering
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function MemberAvatar({ name, steering }: { name?: string; steering: boolean }) {
  const initials = name
    ?.trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  return (
    <span
      className={`grid size-9 shrink-0 place-items-center overflow-hidden rounded-full font-heading text-xs font-bold ${
        steering ? "bg-navy text-white" : "bg-light text-navy/40"
      }`}
    >
      {initials ?? <Silhouette className="mt-2 size-7 opacity-60" />}
    </span>
  );
}
