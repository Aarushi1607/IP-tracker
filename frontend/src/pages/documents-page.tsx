import { PhaseEmptyState } from "@/components/common/phase-empty-state";
import { NAV_ITEMS } from "@/lib/navigation";

const page = NAV_ITEMS[3];

export function DocumentsPage() {
  return (
    <PhaseEmptyState title={page.pageTitle} description={page.description} />
  );
}
