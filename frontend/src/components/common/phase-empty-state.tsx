import { StatusBadge } from "@/components/ui/badge";
import { StandardCard } from "@/components/ui/card";

export interface PhaseEmptyStateProps {
  title: string;
  description: string;
}

export function PhaseEmptyState({ title, description }: PhaseEmptyStateProps) {
  return (
    <>
      <div className="col-span-full min-w-0">
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-text-primary sm:text-[32px]">
          {title}
        </h1>
        <p className="mt-1.5 text-sm text-text-secondary">{description}</p>
      </div>

      <StandardCard className="col-span-full p-6 sm:p-8">
        <StatusBadge tone="neutral">Coming in a later phase</StatusBadge>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary">
          This page shell is ready for Phase 2. Interactive features, forms,
          and live applicant data will be added in upcoming phases.
        </p>
      </StandardCard>
    </>
  );
}
