import { cn } from "cn";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

export interface NavItemProps
  extends Omit<ComponentPropsWithoutRef<typeof Link>, "children"> {
  label: string;
  active?: boolean;
  /**
   * "template" matches the dashboard template sidebar (plain text, no pill, no icon).
   * "pill" matches Navigation/Item/Active.svg and is intended for /design-system only.
   */
  variant?: "template" | "pill";
  /** Renders an empty placeholder slot where a custom icon will be mounted later. */
  showIconPlaceholder?: boolean;
}

export function NavItem({
  label,
  active = false,
  variant = "template",
  showIconPlaceholder = false,
  className,
  ...props
}: NavItemProps) {
  return (
    <Link
      data-slot="nav-item"
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center rounded-control text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        variant === "template" && [
          "py-2 text-left leading-5",
          active
            ? "font-semibold text-brand-primary"
            : "font-medium text-text-primary hover:text-brand-primary",
        ],
        variant === "pill" && [
          "h-10 gap-2.5 px-3 font-medium leading-5",
          active
            ? "bg-blue-100 font-semibold text-brand-primary"
            : "text-text-primary hover:bg-subtle",
        ],
        className,
      )}
      {...props}
    >
      {showIconPlaceholder && (
        <span
          aria-hidden="true"
          className="inline-block size-3.5 shrink-0 rounded-[4px] border border-dashed border-current opacity-50"
        />
      )}
      <span className="truncate">{label}</span>
    </Link>
  );
}
