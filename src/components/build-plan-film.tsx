import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** What the film shows, for anyone who can't watch it. */
const DESCRIPTION =
  "A 13-second film of the CuspAI app. It opens on the question Nobody said how?, then the goal Build a website for my business is typed in. The whole plan appears on one map: Design, Build, Host and Measure, each with a free tool at $0 and a paid tool priced by the month. Tapping Best mix picks one tool per step and the plan comes to about $36 a month, so you know the bill before you spend anything.";

/**
 * The short build-plan film, as a muted loop.
 *
 * It was a GIF; a GIF that size is around 9 MB, so it ships as WebM with an
 * MP4 fallback at well under 1 MB. It loads nothing until it is near the
 * screen, plays only while in view, and has a pause button. With reduced
 * motion it shows the still frame and waits to be played.
 */
export function BuildPlanFilm({ className = "" }: { className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  /** Close enough to the screen to start downloading. */
  const [near, setNear] = useState(false);
  /** Mostly on screen, so it may play. */
  const [inView, setInView] = useState(false);
  /** Set by the pause button (or reduced motion), so scrolling back doesn't restart it. */
  const [held, setHeld] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setHeld(true);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) setNear(true);
        setInView(entry.intersectionRatio >= 0.35);
      },
      { rootMargin: "300px 0px", threshold: [0, 0.35, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The sources are added once the film is near; the element has to be told to read them.
  useEffect(() => {
    if (near) video.current?.load();
  }, [near]);

  useEffect(() => {
    const el = video.current;
    if (!el || !near) return;
    if (inView && !held) el.play().catch(() => {});
    else el.pause();
  }, [near, inView, held]);

  const toggle = () => {
    setNear(true);
    setHeld(playing);
    if (!playing) video.current?.play().catch(() => {});
  };

  return (
    <figure className={className}>
      <div className="relative overflow-hidden rounded-2xl border border-border bg-deep shadow-[0_30px_80px_-40px_rgb(0_0_0/0.8)]">
        <video
          ref={video}
          className="block aspect-[720/406] w-full"
          poster="/films/build-plan-film-poster.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-label={DESCRIPTION}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {near ? (
            <>
              <source src="/films/build-plan-film.webm" type="video/webm" />
              <source src="/films/build-plan-film.mp4" type="video/mp4" />
            </>
          ) : null}
        </video>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause the film" : "Play the film"}
          className="absolute bottom-2 right-2 inline-flex h-10 w-10 md:bottom-3 md:right-3 md:h-11 md:w-11 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur transition-colors duration-150 hover:bg-black/70"
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      </div>
      <figcaption className="mt-3 text-sm text-subtle">
        A goal becomes a plan: every step with a free and a paid tool, then Best mix brings it to
        about $36 a month.
      </figcaption>
    </figure>
  );
}
