export interface NavItemConfig {
  label: string;
  href: string;
  pageTitle: string;
  description: string;
}

export const PRODUCT_NAME = "IPTrack";
export const WORKSPACE_LABEL = "Applicant workspace";

/**
 * Non-clickable placeholder matching the dashboard template header.
 * Replace with the authenticated user and notifications control in Phase 3.
 */
export const HEADER_PLACEHOLDER_TEXT = "Notifications • Aaryan C.";

export const NAV_ITEMS: readonly NavItemConfig[] = [
  {
    label: "Overview",
    href: "/",
    pageTitle: "Overview",
    description:
      "Your application summary, action alerts, and recent status timeline will appear here in a later phase.",
  },
  {
    label: "My Applications",
    href: "/applications",
    pageTitle: "My Applications",
    description:
      "Your submitted and draft intellectual property applications will be listed and filterable here in a later phase.",
  },
  {
    label: "Submit New Application",
    href: "/applications/new",
    pageTitle: "Submit New Application",
    description:
      "The guided intellectual property application submission workflow will be available here in a later phase.",
  },
  {
    label: "My Documents",
    href: "/documents",
    pageTitle: "My Documents",
    description:
      "Application documents, required uploads, and version history will be managed here in a later phase.",
  },
  {
    label: "Announcements",
    href: "/announcements",
    pageTitle: "Announcements",
    description:
      "Institutional IP office notices and deadline announcements will appear here in a later phase.",
  },
  {
    label: "Messages",
    href: "/messages",
    pageTitle: "Messages",
    description:
      "Communication threads with the IP department regarding your applications will appear here in a later phase.",
  },
  {
    label: "Help & Support",
    href: "/help",
    pageTitle: "Help & Support",
    description:
      "Guidance, filing checklists, and support resources for applicants will be available here in a later phase.",
  },
] as const;

function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

/**
 * Returns at most one matching navigation href using exact path matching so
 * nested routes (e.g. /applications/new) never highlight their parent item.
 */
export function getActiveNavHref(pathname: string): string | null {
  const normalized = normalizePath(pathname);
  const match = NAV_ITEMS.find((item) => item.href === normalized);
  return match ? match.href : null;
}

export function getActiveNavItem(pathname: string): NavItemConfig | null {
  const activeHref = getActiveNavHref(pathname);
  if (!activeHref) {
    return null;
  }
  return NAV_ITEMS.find((item) => item.href === activeHref) ?? null;
}
