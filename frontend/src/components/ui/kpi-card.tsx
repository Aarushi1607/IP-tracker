import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { HTMLAttributes } from "react";

const kpiHelperVariants = cva("mt-3 text-xs font-medium", {
  variants: {
    tone: {
      default: "text-text-secondary",
      neutral: "text-neutral-text",
      success: "text-success-text",
      warning: "text-warning-text",
      danger: "text-danger-text",
      information: "text-information-text",
      review: "text-review-text",
    },
  },
  defaultVariants: {
    tone: "default",
  },
});

export type KpiCardTone = NonNullable<
  VariantProps<typeof kpiHelperVariants>["tone"]
>;

export interface KpiCardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof kpiHelperVariants> {
  label: string;
  value: string | number;
  helperText?: string;
}

export function KpiCard({
  className,
  label,
  value,
  helperText,
  tone = "default",
  ...props
}: KpiCardProps) {
  return (
    <div
      data-slot="kpi-card"
      className={cn(
        "flex min-h-[120px] min-w-0 flex-col justify-between rounded-card border border-border bg-surface p-[18px]",
        className,
      )}
      {...props}
    >
      <p className="text-[13px] font-medium text-text-secondary">{label}</p>
      <p className="mt-2 text-[32px] font-bold leading-none tracking-tight text-text-primary tabular-nums">
        {value}
      </p>
      {helperText ? (
        <p className={cn(kpiHelperVariants({ tone }))}>{helperText}</p>
      ) : (
        <span className="mt-3 block h-4" aria-hidden="true" />
      )}
    </div>
  );
}

export { kpiHelperVariants };
