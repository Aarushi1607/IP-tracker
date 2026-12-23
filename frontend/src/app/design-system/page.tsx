import { NavItem } from "@/components/layout/nav-item";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StandardCard } from "@/components/ui/card";
import { IpTypeBadge } from "@/components/ui/ip-type-badge";
import { KpiCard } from "@/components/ui/kpi-card";
import { TextInput } from "@/components/ui/text-input";
import { PRODUCT_NAME } from "@/lib/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Design System (Dev Only)",
};

interface SwatchItem {
  name: string;
  hex: string;
  className: string;
}

const NEUTRAL_SWATCHES: readonly SwatchItem[] = [
  { name: "Canvas", hex: "#F4F6FA", className: "bg-canvas text-text-primary border border-border" },
  { name: "Surface", hex: "#FFFFFF", className: "bg-surface text-text-primary border border-border" },
  { name: "Subtle", hex: "#E9EEF5", className: "bg-subtle text-text-primary" },
  { name: "Border", hex: "#D9E1EA", className: "bg-line text-text-primary" },
  { name: "Secondary text", hex: "#526174", className: "bg-text-secondary text-surface" },
  { name: "Primary text", hex: "#172B4D", className: "bg-text-primary text-surface" },
];

const BRAND_SWATCHES: readonly SwatchItem[] = [
  { name: "Blue 100", hex: "#DBEAFE", className: "bg-blue-100 text-text-primary" },
  { name: "Blue 300", hex: "#93C5FD", className: "bg-blue-300 text-text-primary" },
  { name: "Primary", hex: "#1D4ED8", className: "bg-brand-primary text-surface" },
  { name: "Blue 800", hex: "#1E40AF", className: "bg-blue-800 text-surface" },
];

const SEMANTIC_SWATCHES: readonly SwatchItem[] = [
  { name: "Success", hex: "#DCFCE7 / #166534", className: "bg-success-bg text-success-text" },
  { name: "Warning", hex: "#FEF3C7 / #92400E", className: "bg-warning-bg text-warning-text" },
  { name: "Danger", hex: "#FEE4E2 / #B42318", className: "bg-danger-bg text-danger-text" },
  { name: "Information", hex: "#E0F2FE / #075985", className: "bg-information-bg text-information-text" },
  { name: "Review", hex: "#F3E8FF / #6B21A8", className: "bg-review-bg text-review-text" },
  { name: "Neutral", hex: "#F3F4F6 / #374151", className: "bg-neutral-bg text-neutral-text" },
];

const IP_SWATCHES: readonly SwatchItem[] = [
  { name: "Patent", hex: "#1D4ED8", className: "bg-ip-patent text-surface" },
  { name: "Trademark", hex: "#7E22CE", className: "bg-ip-trademark text-surface" },
  { name: "Copyright", hex: "#0F766E", className: "bg-ip-copyright text-surface" },
  { name: "Industrial Design", hex: "#C2410C", className: "bg-ip-industrial-design text-surface" },
];

const SPACING_TOKENS = [
  { label: "4px", widthClass: "w-1" },
  { label: "8px", widthClass: "w-2" },
  { label: "12px", widthClass: "w-3" },
  { label: "16px", widthClass: "w-4" },
  { label: "24px", widthClass: "w-6" },
  { label: "32px", widthClass: "w-8" },
  { label: "48px", widthClass: "w-12" },
] as const;

const RADIUS_TOKENS = [
  { label: "6px (xs)", className: "rounded-xs" },
  { label: "8px (sm / control)", className: "rounded-sm" },
  { label: "12px (md / card)", className: "rounded-md" },
  { label: "16px (lg)", className: "rounded-lg" },
] as const;

function SwatchGrid({ items }: { items: readonly SwatchItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {items.map((swatch) => (
        <div
          key={swatch.name}
          className={`flex min-h-[88px] flex-col justify-between rounded-card p-4 ${swatch.className}`}
        >
          <span className="text-lg font-bold leading-none">Aa</span>
          <div className="mt-3">
            <p className="text-xs font-semibold">{swatch.name}</p>
            <p className="text-[11px] opacity-90">{swatch.hex}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main className="min-h-screen bg-canvas px-4 py-8 text-text-primary sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[32px] font-bold leading-tight tracking-tight text-text-primary">
                {PRODUCT_NAME} / Design System
              </h1>
              <StatusBadge tone="information">Dev only</StatusBadge>
              <StatusBadge tone="warning">Sample values</StatusBadge>
            </div>
            <p className="mt-1.5 text-sm text-text-secondary">
              Light-only foundations, tokens, and components. All example text,
              numbers, and labels on this page are sample content.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-control border border-border bg-surface px-[18px] text-sm font-semibold text-text-primary transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Back to dashboard
          </Link>
        </div>

        <StandardCard
          title="Contrast notes (reported as-is)"
          description="Original token colours are preserved. Focus rings use Primary (#1D4ED8) for visible keyboard focus."
        >
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>
              <strong className="font-semibold text-text-primary">
                All text pairings pass WCAG 2.1 AA
              </strong>{" "}
              (5.18:1 to 14.1:1 across neutral, brand, badge, and IP category
              pairs).
            </li>
            <li>
              <strong className="font-semibold text-warning-text">
                Recorded issue — Border (#D9E1EA) on Surface (#FFFFFF): 1.32:1
              </strong>{" "}
              — below WCAG 1.4.11 non-text UI boundary contrast (3:1) when
              relied on alone.
            </li>
            <li>
              <strong className="font-semibold text-warning-text">
                Caution — Primary (#1D4ED8) on Blue 300 (#93C5FD): 3.72:1
              </strong>{" "}
              — AA large text / UI components only; avoid small primary text on
              Blue 300.
            </li>
          </ul>
        </StandardCard>

        <StandardCard title="01 / Neutral foundation">
          <SwatchGrid items={NEUTRAL_SWATCHES} />
        </StandardCard>

        <StandardCard title="02 / Brand blue">
          <SwatchGrid items={BRAND_SWATCHES} />
        </StandardCard>

        <StandardCard title="03 / Semantic backgrounds & foregrounds">
          <SwatchGrid items={SEMANTIC_SWATCHES} />
        </StandardCard>

        <StandardCard title="04 / IP categories">
          <SwatchGrid items={IP_SWATCHES} />
        </StandardCard>

        <StandardCard title="05 / Typography, spacing & radii">
          <div className="space-y-6">
            <div className="space-y-2 border-b border-border pb-6">
              <p className="text-[32px] font-bold leading-tight tracking-tight text-text-primary">
                Sample Heading — Inter Bold 32px
              </p>
              <p className="text-base font-bold text-text-primary">
                Sample Card Title — Inter Bold 16px
              </p>
              <p className="text-sm text-text-secondary">
                Sample body text: Manage applications, documents, and
                institutional IP activity.
              </p>
              <p className="text-xs text-text-secondary">
                Sample metadata • IP-2026-0000 • Inter 12px
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 text-sm font-semibold text-text-primary">
                  Spacing scale (4 / 8 / 12 / 16 / 24 / 32 / 48 px)
                </h3>
                <div className="space-y-2">
                  {SPACING_TOKENS.map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <span className="w-12 text-xs text-text-secondary">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`block h-3 rounded-xs bg-brand-primary ${item.widthClass}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-semibold text-text-primary">
                  Radius scale & layout rules
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {RADIUS_TOKENS.map((item) => (
                    <div
                      key={item.label}
                      className={`flex h-12 items-center justify-center border border-border bg-canvas px-3 text-xs font-medium text-text-primary ${item.className}`}
                    >
                      {item.label}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-text-secondary">
                  Desktop: 240px sidebar • 64px header • 24px card gap •
                  12-column content grid
                </p>
              </div>
            </div>
          </div>
        </StandardCard>

        <StandardCard title="06 / Buttons (Sample states)">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary Action</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" size="sm">
              Primary Small
            </Button>
            <Button variant="primary" disabled>
              Primary Disabled
            </Button>
            <Button variant="secondary" disabled>
              Secondary Disabled
            </Button>
          </div>
        </StandardCard>

        <StandardCard title="07 / Status badges & IP type labels (Sample)">
          <div className="space-y-5">
            <div>
              <h3 className="mb-2.5 text-xs font-semibold text-text-secondary">
                Status badges
              </h3>
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge tone="success">Granted</StatusBadge>
                <StatusBadge tone="warning">Pending</StatusBadge>
                <StatusBadge tone="danger">Rejected</StatusBadge>
                <StatusBadge tone="information">Submitted</StatusBadge>
                <StatusBadge tone="review">Under review</StatusBadge>
                <StatusBadge tone="neutral">Draft</StatusBadge>
              </div>
            </div>

            <div>
              <h3 className="mb-2.5 text-xs font-semibold text-text-secondary">
                IP type labels
              </h3>
              <div className="flex flex-wrap items-center gap-2.5">
                <IpTypeBadge type="patent" />
                <IpTypeBadge type="trademark" />
                <IpTypeBadge type="copyright" />
                <IpTypeBadge type="industrial-design" />
              </div>
            </div>
          </div>
        </StandardCard>

        <StandardCard title="08 / KPI cards — all tones (Sample data)">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard
              label="Sample total (default)"
              value="06"
              helperText="All submissions"
              tone="default"
            />
            <KpiCard
              label="Sample review (review)"
              value="02"
              helperText="Department assessment"
              tone="review"
            />
            <KpiCard
              label="Sample action (warning)"
              value="01"
              helperText="Applicant response needed"
              tone="warning"
            />
            <KpiCard
              label="Sample granted (success)"
              value="03"
              helperText="Registered IP"
              tone="success"
            />
            <KpiCard
              label="Sample rejected (danger)"
              value="00"
              helperText="Requires revision"
              tone="danger"
            />
            <KpiCard
              label="Sample filed (information)"
              value="01"
              helperText="Submitted for review"
              tone="information"
            />
            <KpiCard
              label="Sample drafts (neutral)"
              value="01"
              helperText="Not yet submitted"
              tone="neutral"
            />
          </div>
        </StandardCard>

        <StandardCard title="09 / Standard cards (Sample wrapping test)">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <StandardCard
              title="Sample Card Title"
              description="Short sample description matching Card/Standard.svg layout and padding."
            />
            <StandardCard
              title="Sample Long Description Card"
              description="This sample description verifies that long text wraps cleanly inside the card boundary without overflowing, fixing the overflow seen in Card/Standard.svg."
            />
          </div>
        </StandardCard>

        <StandardCard title="10 / Text input (Sample states, stacked label per Text Input.svg)">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <TextInput
              label="Application title (sample)"
              placeholder="Enter application title"
            />
            <TextInput
              label="Application reference (sample)"
              defaultValue="IP-2026-0000"
              helperText="Sample helper text associated via aria-describedby."
            />
            <TextInput
              label="Required field (sample)"
              placeholder="Enter value"
              required
              error="Sample validation error message."
            />
            <TextInput
              label="Disabled field (sample)"
              defaultValue="Read-only sample value"
              disabled
            />
          </div>
        </StandardCard>

        <StandardCard title="11 / Navigation item variants (Sample)">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-xs font-semibold text-text-secondary">
                Template variant (used in sidebar)
              </h3>
              <div className="flex max-w-[240px] flex-col gap-0.5 rounded-card border border-border bg-surface p-4">
                <NavItem
                  href="/design-system"
                  label="Overview (active)"
                  active
                  variant="template"
                />
                <NavItem
                  href="/design-system"
                  label="My Applications (default)"
                  variant="template"
                />
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-semibold text-text-secondary">
                Pill variant (Active.svg — shown on /design-system only)
              </h3>
              <div className="flex max-w-[240px] flex-col gap-1 rounded-card border border-border bg-surface p-4">
                <NavItem
                  href="/design-system"
                  label="Overview (active)"
                  active
                  variant="pill"
                  showIconPlaceholder
                />
                <NavItem
                  href="/design-system"
                  label="My Applications (default)"
                  variant="pill"
                  showIconPlaceholder
                />
              </div>
            </div>
          </div>
        </StandardCard>

        <StandardCard
          title="12 / Missing icon assets"
          description="design-reference/icons/ is currently empty. No substitute icon library (including lucide-react) is rendered in the UI."
        >
          <p className="text-sm text-text-secondary">
            Placeholder dashed squares appear only in the pill navigation demo
            above. Drawer controls on tablet and mobile use accessible text
            labels (&ldquo;Menu&rdquo; and &ldquo;Close&rdquo;).
          </p>
        </StandardCard>
      </div>
    </main>
  );
}
