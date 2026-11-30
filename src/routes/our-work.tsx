import { Outlet, createFileRoute } from "@tanstack/react-router";
import { PortfolioHeader } from "@/components/portfolio/PortfolioChrome";

export const Route = createFileRoute("/our-work")({
  component: OurWorkLayout,
});

function OurWorkLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PortfolioHeader />
      <Outlet />
    </div>
  );
}