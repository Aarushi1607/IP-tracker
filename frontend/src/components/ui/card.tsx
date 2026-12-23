import { cn } from "cn";
import type { HTMLAttributes, ReactNode } from "react";

export interface StandardCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
}

export function StandardCard({
  className,
  title,
  description,
  children,
  ...props
}: StandardCardProps) {
  return (
    <div
      data-slot="standard-card"
      className={cn(
        "min-w-0 rounded-card border border-border bg-surface p-5",
        className,
      )}
      {...props}
    >
      {(title || description) && (
        <div className={cn("min-w-0", children ? "mb-4" : "")}>
          {title && (
            <h2 className="text-base font-bold leading-snug text-text-primary break-words">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary break-words">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
