import { StatusBadge } from "@/components/ui/badge";
import { StandardCard } from "@/components/ui/card";
import { PRODUCT_NAME } from "@/lib/navigation";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <main className="min-h-screen bg-canvas px-4 py-12 text-text-primary sm:px-6">
      <StandardCard className="mx-auto w-full max-w-md p-6 sm:p-8">
        <StatusBadge tone="neutral">404</StatusBadge>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-text-primary">
          Page not found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          The requested page does not exist in {PRODUCT_NAME}.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-control bg-brand-primary px-[18px] text-sm font-semibold text-surface transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Back to dashboard
        </Link>
      </StandardCard>
    </main>
  );
}
