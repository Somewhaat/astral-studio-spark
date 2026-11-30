import { ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { PortfolioBreadcrumbs } from "@/components/portfolio/PortfolioChrome";

export const Route = createFileRoute("/our-work/")({
  head: () => ({
    meta: [
      { title: "Our Work | Halfa Media" },
      {
        name: "description",
        content: "Explore Halfa Media's short-form and long-form video editing portfolio.",
      },
      { property: "og:title", content: "Our Work | Halfa Media" },
      {
        property: "og:description",
        content: "Explore Halfa Media's short-form and long-form video editing portfolio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OurWorkPage,
});

const WORK_CATEGORIES = [
  {
    title: "Short Form",
    description: "Vertical edits built for Reels, Shorts, and TikTok.",
    to: "/our-work/short-form" as const,
  },
  {
    title: "Long Form",
    description: "Faceless videos, podcasts, talking-head edits, and vlogs.",
    to: "/our-work/long-form" as const,
  },
];

function OurWorkPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <PortfolioBreadcrumbs current="Our Work" />
      <header className="mb-12 max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Selected work
        </span>
        <h1 className="mt-3 font-display text-5xl uppercase sm:text-6xl md:text-7xl">
          Our Work
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Explore the edits by format.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {WORK_CATEGORIES.map((category) => (
          <Link
            key={category.title}
            to={category.to}
            className="group flex min-h-64 flex-col justify-between rounded-md border border-border bg-card p-7 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-9"
          >
            <div>
              <span className="text-xs uppercase tracking-wider text-primary">Portfolio</span>
              <h2 className="mt-5 font-display text-4xl uppercase sm:text-5xl">
                {category.title}
              </h2>
              <p className="mt-3 max-w-md text-muted-foreground">{category.description}</p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold">
              Explore {category.title}
              <ArrowUpRight
                aria-hidden="true"
                className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}