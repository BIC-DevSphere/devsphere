import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import { EVENTS } from "./data/site";
import { EventPage } from "./components/EventPage";
import { Hero } from "./components/Hero";
import { About, Events, FloatingNav, Footer, Join, Upcoming } from "./components/Sections";
import { Journey } from "./components/Journey";
import { Team } from "./components/Team";

const EVENT_PREFIX = "#/events/";

function slugFromHash() {
  const { hash } = window.location;
  if (!hash.startsWith(EVENT_PREFIX)) return null;
  const slug = hash.slice(EVENT_PREFIX.length);
  return EVENTS.some((e) => e.slug === slug) ? slug : null;
}

export default function App() {
  const [slug, setSlug] = useState<string | null>(slugFromHash);
  const homeScroll = useRef(0);
  const previousSlug = useRef<string | null>(slug);

  useEffect(() => {
    document.title = "DevSphere — Biratnagar International College";
    const sync = () => setSlug(slugFromHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useLayoutEffect(() => {
    const wasEvent = previousSlug.current;
    previousSlug.current = slug;
    if (slug) window.scrollTo({ top: 0, behavior: "instant" });
    else if (wasEvent) window.scrollTo({ top: homeScroll.current, behavior: "instant" });
  }, [slug]);

  const openEvent = useCallback((next: string) => {
    if (!slugFromHash()) homeScroll.current = window.scrollY;
    window.location.hash = `${EVENT_PREFIX}${next}`;
  }, []);

  const goHome = useCallback((sectionId?: string) => {
    history.pushState(null, "", window.location.pathname + window.location.search);
    setSlug(null);
    if (sectionId) {
      requestAnimationFrame(() =>
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "instant" }),
      );
    }
  }, []);

  const event = EVENTS.find((e) => e.slug === slug);
  const upcoming = EVENTS.filter((e) => e.status === "upcoming");

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <FloatingNav onNavigateHome={event ? goHome : undefined} />
      {event ? (
        <EventPage key={event.slug} event={event} onOpen={openEvent} onBack={() => goHome()} />
      ) : (
        <main id="main-content">
          <Hero nextEvent={upcoming[0]} onOpenEvent={openEvent} />
          <About />
          <Upcoming events={upcoming} onOpen={openEvent} />
          <Events onOpen={openEvent} />
          <Journey onOpen={openEvent} />
          <Team />
          <Join />
        </main>
      )}
      <Footer />
    </MotionConfig>
  );
}
