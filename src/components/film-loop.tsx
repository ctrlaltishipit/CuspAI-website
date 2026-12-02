import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/*
 * Short loops cut from the CuspAI launch film, each at a scene change so the
 * end runs into the start. The source GIFs are 1920 wide and 20 to 55 MB, so
 * they ship as WebM with an MP4 fallback (0.4 to 1.5 MB) and a still each.
 * Files live in public/films/<name>.{webm,mp4,jpg}.
 */
export const FILMS = {
  "cuspai-hero":
    "Build what's next. Say what you want to build, see the whole plan on one map, a free and a paid tool for every step, and about $36 a month with Best mix.",
  "cuspai-01-a-short-list-that-ends":
    "A short list that ends. A pile of unread items becomes a short list. Every item says why it was picked, then the list ends with You're up to date.",
  "cuspai-02-say-it-see-the-plan-on-one-map":
    "Say it, see the plan on one map. The goal Build a website is typed in and the whole plan appears on one map, with free tools on one side and paid tools on the other.",
  "cuspai-03-free-or-paid-tool-and-the-monthly-bill":
    "A free or paid tool, and the monthly bill. Every step shows a free tool at $0 and a paid one with its price. Tapping Best mix brings the plan to about $36 a month.",
  "cuspai-04-first-steps-for-a-first-timer":
    "First steps, written for a first-timer. Six steps to build a website in plain words, each with the exact link or command to copy.",
  "cuspai-05-skills-between-your-role-and-the-next":
    "The skills between your role and the next. From product manager to AI product manager, the skills in between light up as in progress or not started, and what you read counts as progress.",
  "cuspai-06-free-to-try-no-tech-background":
    "Free to try, no tech background. A person at a laptop ticks off Design, Build, Host and Measure. Free to try, no tech background needed, three plans and no card.",
} as const;

export type FilmName = keyof typeof FILMS;

/**
 * One loop, muted. Nothing downloads until it is near the screen; it plays
 * only while mostly in view, has a pause button, and under reduced motion
 * shows its still until someone presses play. The 16:9 box is reserved up
 * front, so the page doesn't move when it loads.
 */
export function FilmLoop({
  name,
  className = "",
  framed = true,
}: {
  name: FilmName;
  className?: string;
  /** A rounded, bordered frame of its own. Off when a card already frames it. */
  framed?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  /** Close enough to start downloading. */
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
      { rootMargin: "200px 0px", threshold: [0, 0.35, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The sources are added once the clip is near; the element has to be told to read them.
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
    <div
      className={`relative overflow-hidden bg-deep ${framed ? "rounded-2xl border border-border" : ""} ${className}`}
    >
      <video
        ref={video}
        className="block aspect-video h-auto w-full"
        poster={`/films/${name}.jpg`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={FILMS[name]}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {near ? (
          <>
            <source src={`/films/${name}.webm`} type="video/webm" />
            <source src={`/films/${name}.mp4`} type="video/mp4" />
          </>
        ) : null}
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the clip" : "Play the clip"}
        className="absolute bottom-2 right-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur transition-colors duration-150 hover:bg-black/70 md:bottom-3 md:right-3 md:h-10 md:w-10"
      >
        {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      </button>
    </div>
  );
}
