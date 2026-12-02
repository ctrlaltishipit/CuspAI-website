import type { ReactNode } from "react";

/** Every capture in `public/screens` is this shape: 390 by 844 points. */
export const SCREEN_RATIO = "390 / 844";

export type ShotName =
  | "landing"
  | "signin"
  | "interests"
  | "build"
  | "build-filled"
  | "plan"
  | "plan-mix"
  | "plan-stack"
  | "read"
  | "reader"
  | "discover"
  | "skills"
  | "saved"
  | "plans";

/**
 * What each capture shows, written for someone who can't see it. Used
 * wherever a screen appears without a description of its own.
 */
export const SHOT_ALT: Record<ShotName, string> = {
  landing:
    "The CuspAI welcome screen: the logo, the line Know what's moving. Build what's next., a diagram of many sources narrowing into one plan of tools, costs and steps, 2 minutes to read it all, and a Get started button.",
  signin:
    "The CuspAI sign-in screen, with Continue with Google and a guest option that asks only for a first name.",
  interests:
    "The CuspAI interests screen: topic chips grouped under Work, Life and Ideas, with eight picked.",
  build:
    "The CuspAI Build screen: a box to describe what you want to build, and a list of common goals.",
  "build-filled":
    "The Build screen with the goal Build a website for my business typed in, and the Build plan button ready to press.",
  plan: "A step-by-step build plan for a website on one map: Design, Build, Host and Measure down the middle, free tools such as Figma and Vercel Hobby on the left, paid tools such as Framer and Vercel Pro on the right, each with its price.",
  "plan-mix":
    "The same website build plan after Best mix is pressed: one tool picked for each step, free where free is enough, and the monthly total for the picks.",
  "plan-stack":
    "The lower half of a build plan: the free and paid tracks as checklists, and Your stack listing the picked tools with a monthly total.",
  read: "The CuspAI 2-minute daily brief: a short numbered list of what changed today, each item with its source, reading time and the reason it was chosen.",
  reader:
    "One item from the daily brief opened: a Lenny's Newsletter piece on AI and design, the line saying it was chosen because you follow Design and Product, a short summary, and a link to the original.",
  discover:
    "The CuspAI Discover screen: a search box, interest chips, a filter for newsletters and podcasts, and the first newsletter in the list.",
  skills:
    "The CuspAI skill map for moving from product manager to AI product manager: a skill with a progress bar, why it matters, and what has been read on it.",
  saved:
    "The CuspAI Saved screen with three saved items, each showing its source and the reason it was chosen.",
  plans:
    "The CuspAI Compare plans screen: Free at $0, Starter at $2 a month and Pro at $5 a month, with a table of what each includes.",
};

/**
 * One app screen, in the visitor's theme.
 *
 * Both captures are in the markup and the `dark` class picks. The hidden one
 * is `display: none`, so a lazy image never downloads the theme nobody is
 * looking at. Captures are taken from the real app by driving its own UI.
 */
export function Shot({
  name,
  alt,
  eager = false,
  className = "",
}: {
  name: ShotName;
  alt: string;
  eager?: boolean;
  className?: string;
}) {
  const common = {
    width: 1170,
    height: 2532,
    decoding: "async" as const,
    loading: eager ? ("eager" as const) : ("lazy" as const),
    draggable: false,
  };
  return (
    <>
      <img
        {...common}
        src={`/screens/${name}-dark.webp`}
        alt={alt}
        fetchPriority={eager ? "high" : "auto"}
        className={`hidden h-full w-full object-cover object-top dark:block ${className}`}
      />
      <img
        {...common}
        src={`/screens/${name}-light.webp`}
        alt={alt}
        className={`block h-full w-full object-cover object-top dark:hidden ${className}`}
      />
    </>
  );
}

/**
 * A phone. A thin, near-black bezel so the screen reads as a device on
 * either ground, and nothing else: no notch, no buttons, no reflection.
 *
 * Pass `shot` for a still screen, or `children` to draw the screen yourself
 * (the guided demo does).
 */
export function Phone({
  shot,
  alt = "",
  eager = false,
  children,
  className = "",
  glow = true,
}: {
  shot?: ShotName;
  alt?: string;
  eager?: boolean;
  children?: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div className={`relative mx-auto w-full max-w-[300px] ${className}`}>
      {glow ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-[4rem] opacity-70 blur-3xl"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 45%, var(--glow-a), transparent 70%), radial-gradient(50% 40% at 60% 70%, var(--glow-b), transparent 70%)",
          }}
        />
      ) : null}
      <div
        className="relative rounded-[2.5rem] p-[7px]"
        style={{
          backgroundColor: "var(--bezel)",
          boxShadow:
            "0 0 0 1px var(--border-strong), 0 30px 60px -30px rgb(var(--shadow) / 0.55), inset 0 0 0 1px rgb(255 255 255 / 0.06)",
        }}
      >
        <div
          className="relative overflow-hidden rounded-[2.05rem] bg-background"
          style={{ aspectRatio: SCREEN_RATIO }}
        >
          {children ?? (shot ? <Shot name={shot} alt={alt} eager={eager} /> : null)}
        </div>
      </div>
    </div>
  );
}
