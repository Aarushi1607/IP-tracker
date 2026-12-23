import { PhaseEmptyState } from "@/components/common/phase-empty-state";
import { NAV_ITEMS } from "@/lib/navigation";
import type { Metadata } from "next";

const page = NAV_ITEMS[6];

export const metadata: Metadata = {
  title: page.pageTitle,
};

export default function HelpPage() {
  return (
    <PhaseEmptyState title={page.pageTitle} description={page.description} />
  );
}
