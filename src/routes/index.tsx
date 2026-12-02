import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/hero";
import {
  Audience,
  Features,
  PricingTeaser,
  Promises,
  Tour,
  Why,
} from "@/components/sections/home-sections";
import { Faq, faqJsonLd, HOME_FAQ } from "@/components/sections/faq";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CuspAI: a 2-minute daily brief and step-by-step build plans" },
      {
        name: "description",
        content:
          "Know what's moving, build what's next. CuspAI gives you a two-minute daily brief on the fields you follow, step-by-step build plans with free vs. paid AI tools and real prices, and a skill roadmap for your next role. Coming to iPhone and Android.",
      },
      { property: "og:title", content: "CuspAI: know what's moving, build what's next" },
      {
        property: "og:description",
        content:
          "A 2-minute daily brief that ends. A step-by-step build plan with free and paid tools for whatever you want to make. A skill map for your next role. On iPhone and Android.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [faqJsonLd(HOME_FAQ)],
  }),
  component: Index,
});

/**
 * The home page, in the order a visitor asks the questions: what is it, why
 * does it exist, what does it look like, what is in it, is it for me, can I
 * trust it, what does it cost, and what else should I know. The signup band
 * that closes every page comes from the root layout.
 */
function Index() {
  return (
    <main>
      <Hero />
      <Why />
      <Tour />
      <Features />
      <Audience />
      <Promises />
      <PricingTeaser />
      <Faq />
    </main>
  );
}
