import { PhaseEmptyState } from "@/components/common/phase-empty-state";
import { NAV_ITEMS } from "@/lib/navigation";

const page = NAV_ITEMS[6];

export function HelpPage() {
  return (
    <PhaseEmptyState title={page.pageTitle} description={page.description} />
  );
}
