import { createFileRoute } from "@tanstack/react-router";
import { PortfolioBreadcrumbs } from "@/components/portfolio/PortfolioChrome";
import { VideoGallery } from "@/components/portfolio/VideoGallery";
import { SHORT_FORM_VIDEOS } from "@/lib/portfolio-videos";

export const Route = createFileRoute("/our-work/short-form")({
  head: () => ({
    meta: [
      { title: "Short Form Video Editing | Halfa Media" },
      {
        name: "description",
        content: "Browse short-form video editing samples from Halfa Media.",
      },
      { property: "og:title", content: "Short Form Video Editing | Halfa Media" },
      {
        property: "og:description",
        content: "Browse short-form video editing samples from Halfa Media.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ShortFormPage,
});

function ShortFormPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <PortfolioBreadcrumbs current="Short Form" />
      <header className="mb-12 max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Video portfolio
        </span>
        <h1 className="mt-3 font-display text-5xl uppercase sm:text-6xl md:text-7xl">
          Short Form
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Reels, Shorts, and TikToks edited for the scroll.
        </p>
      </header>
      <VideoGallery videos={SHORT_FORM_VIDEOS} format="portrait" />
    </main>
  );
}