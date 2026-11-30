import { createFileRoute } from "@tanstack/react-router";
import { PortfolioBreadcrumbs } from "@/components/portfolio/PortfolioChrome";
import { VideoGallery } from "@/components/portfolio/VideoGallery";
import { LONG_FORM_CATEGORIES } from "@/lib/portfolio-videos";

export const Route = createFileRoute("/our-work/long-form")({
  head: () => ({
    meta: [
      { title: "Long Form Video Editing | Halfa Media" },
      {
        name: "description",
        content: "Browse long-form video editing samples across four formats from Halfa Media.",
      },
      { property: "og:title", content: "Long Form Video Editing | Halfa Media" },
      {
        property: "og:description",
        content: "Browse long-form video editing samples across four formats from Halfa Media.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LongFormPage,
});

function LongFormPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <PortfolioBreadcrumbs current="Long Form" />
      <header className="mb-14 max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Video portfolio
        </span>
        <h1 className="mt-3 font-display text-5xl uppercase sm:text-6xl md:text-7xl">
          Long Form
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Longer edits across four distinct formats.
        </p>
      </header>

      <div className="space-y-16">
        {LONG_FORM_CATEGORIES.map((category) => (
          <section key={category.title} className="border-t border-border pt-10">
            <h2 className="mb-7 font-display text-4xl uppercase sm:text-5xl">
              {category.title}
            </h2>
            <VideoGallery videos={category.videos} format="landscape" />
          </section>
        ))}
      </div>
    </main>
  );
}