import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { HTMLAttributes } from "react";

const ipTypeBadgeVariants = cva(
  "inline-flex h-7 items-center rounded-control border border-border bg-surface px-2.5 text-xs font-semibold leading-none whitespace-nowrap",
  {
    variants: {
      type: {
        patent: "text-ip-patent",
        trademark: "text-ip-trademark",
        copyright: "text-ip-copyright",
        "industrial-design": "text-ip-industrial-design",
      },
    },
    defaultVariants: {
      type: "patent",
    },
  },
);

export type IpType = NonNullable<
  VariantProps<typeof ipTypeBadgeVariants>["type"]
>;

const IP_TYPE_LABELS: Record<IpType, string> = {
  patent: "Patent",
  trademark: "Trademark",
  copyright: "Copyright",
  "industrial-design": "Industrial Design",
};

export interface IpTypeBadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof ipTypeBadgeVariants> {
  type: IpType;
}

export function IpTypeBadge({
  className,
  type,
  children,
  ...props
}: IpTypeBadgeProps) {
  return (
    <span
      data-slot="ip-type-badge"
      className={cn(ipTypeBadgeVariants({ type, className }))}
      {...props}
    >
      {children ?? IP_TYPE_LABELS[type]}
    </span>
  );
}

export { ipTypeBadgeVariants, IP_TYPE_LABELS };
