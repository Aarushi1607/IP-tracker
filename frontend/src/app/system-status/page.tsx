import { SystemStatus } from "@/components/common/system-status";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "System status",
};

export default function SystemStatusPage() {
  return <SystemStatus />;
}
