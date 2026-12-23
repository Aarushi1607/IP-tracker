import { PhaseEmptyState } from "@/components/common/phase-empty-state";
import { NAV_ITEMS } from "@/lib/navigation";

const page = NAV_ITEMS[5];

export function MessagesPage() {
  return (
    <PhaseEmptyState title={page.pageTitle} description={page.description} />
  );
}
