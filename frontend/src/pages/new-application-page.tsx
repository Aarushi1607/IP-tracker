import { PhaseEmptyState } from "@/components/common/phase-empty-state";
import { NAV_ITEMS } from "@/lib/navigation";

const page = NAV_ITEMS[2];

export function NewApplicationPage() {
  return (
    <PhaseEmptyState title={page.pageTitle} description={page.description} />
  );
}
