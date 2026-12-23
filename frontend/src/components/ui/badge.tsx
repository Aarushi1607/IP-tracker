import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { HTMLAttributes } from "react";

const statusBadgeVariants = cva(
  "inline-flex h-7 items-center rounded-control px-2.5 text-xs font-semibold leading-none whitespace-nowrap",
  {
    variants: {
      tone: {
        success: "bg-success-bg text-success-text",
        warning: "bg-warning-bg text-warning-text",
        danger: "bg-danger-bg text-danger-text",
        information: "bg-information-bg text-information-text",
        review: "bg-review-bg text-review-text",
        neutral: "bg-neutral-bg text-neutral-text",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

export type StatusBadgeTone = NonNullable<
  VariantProps<typeof statusBadgeVariants>["tone"]
>;

export interface StatusBadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusBadgeVariants> {}

export function StatusBadge({
  className,
  tone = "neutral",
  ...props
}: StatusBadgeProps) {
  return (
    <span
      data-slot="status-badge"
      className={cn(statusBadgeVariants({ tone, className }))}
      {...props}
    />
  );
}

export { statusBadgeVariants };
