import { Link } from "@tanstack/react-router";
import logoUrl from "@/assets/halfa-logo.png";

export function PortfolioHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          aria-label="Return to Halfa Media homepage"
          className="flex min-w-0 items-center gap-3"
        >
          <img src={logoUrl} alt="" className="h-9 w-9 shrink-0 object-contain" />
          <span className="font-display text-lg sm:text-xl">HALFA MEDIA</span>
        </Link>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Portfolio
        </span>
      </div>
    </header>
  );
}

type PortfolioBreadcrumbsProps = {
  current: "Our Work" | "Short Form" | "Long Form";
};

export function PortfolioBreadcrumbs({ current }: PortfolioBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link to="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        {current === "Our Work" ? (
          <li aria-current="page" className="text-foreground">
            Our Work
          </li>
        ) : (
          <>
            <li>
              <Link to="/our-work" className="transition-colors hover:text-foreground">
                Our Work
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {current}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}