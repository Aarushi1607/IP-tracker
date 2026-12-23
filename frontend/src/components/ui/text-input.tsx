"use client";

import { cn } from "cn";
import { useId, type InputHTMLAttributes } from "react";

export interface TextInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  helperText?: string;
  error?: string;
  containerClassName?: string;
}

export function TextInput({
  id,
  label,
  helperText,
  error,
  disabled,
  required,
  className,
  containerClassName,
  ...props
}: TextInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const describedBy = error ? errorId : helperText ? helperId : undefined;

  return (
    <div className={cn("w-full min-w-0", containerClassName)}>
      <div
        data-slot="text-input"
        className={cn(
          "flex min-h-[66px] w-full flex-col justify-center rounded-control border bg-surface px-3.5 py-2.5 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring",
          error ? "border-danger-text" : "border-border",
          disabled && "cursor-not-allowed bg-subtle opacity-70",
        )}
      >
        <label
          htmlFor={inputId}
          className={cn(
            "text-xs font-medium leading-tight text-text-secondary",
            disabled ? "cursor-not-allowed" : "cursor-text",
          )}
        >
          {label}
          {required && (
            <span className="ml-0.5 text-danger-text" aria-hidden="true">
              *
            </span>
          )}
        </label>
        <input
          id={inputId}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "mt-1 w-full bg-transparent text-sm leading-snug text-text-primary placeholder:text-text-secondary focus-visible:outline-none disabled:cursor-not-allowed",
            className,
          )}
          {...props}
        />
      </div>

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-danger-text">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="mt-1.5 text-xs text-text-secondary">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
