/*
 * Component: Button
 * Figma node: 2029:1093 (file: Pg8f2kSGQrdUNXHcXQnGRx)
 * Generated: 2026-05-19
 *
 * Variants: type (primary | secondary | tertiary | green | red)
 *           size (L | M | S | XS)
 * States:   default / hover / pressed (active:) / focus-visible / disabled / loading
 *           + persistent `active` (Figma "State=Active") for tertiary | green | red
 */

import React, { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "../lib/utils";

const buttonVariants = cva(
  // Base — shared across all variants
  "relative inline-flex items-center justify-center whitespace-nowrap capitalize select-none border border-transparent transition-colors outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-primary text-primary-inverse hover:bg-brand-secondary active:bg-brand-tertiary focus-visible:bg-brand-secondary",
        secondary:
          "bg-quarternary text-brand-primary hover:bg-components-button-secondary-bg-hover hover:text-primary active:bg-tertiary active:text-secondary",
        tertiary:
          "bg-transparent border-secondary text-secondary hover:border-tertiary hover:text-primary active:border-secondary active:text-tertiary",
        green:
          "bg-system-success-tertiary text-system-success-primary hover:bg-system-success-secondary hover:text-primary active:bg-system-success-secondary active:text-system-success-secondary",
        red:
          "bg-system-error-tertiary text-system-error-primary hover:bg-system-error-secondary hover:text-primary active:bg-system-error-secondary active:text-system-error-secondary",
      },
      size: {
        // h-[56px]/h-[44px]: Figma sizes have no spacing token — see TODO.md
        L: "h-[56px] px-lg gap-md rounded-md text-button-1 [&_svg]:w-icon-s [&_svg]:h-icon-s [&_svg]:stroke-icon-s",
        M: "h-[44px] px-lg gap-md rounded-md text-button-2 [&_svg]:w-icon-s [&_svg]:h-icon-s [&_svg]:stroke-icon-s",
        S: "h-4xl px-md gap-xs rounded-sm text-button-2 [&_svg]:w-icon-xs [&_svg]:h-icon-xs [&_svg]:stroke-icon-xs",
        XS: "h-3xl px-xs gap-xs rounded-xs-2 text-button-3 [&_svg]:w-icon-xs [&_svg]:h-icon-xs [&_svg]:stroke-icon-xs",
      },
      // Persistent selected state (Figma "State=Active")
      active: { true: "", false: "" },
    },
    compoundVariants: [
      {
        variant: "tertiary",
        active: true,
        className: "border-brand-primary text-brand-primary",
      },
      {
        variant: "green",
        active: true,
        className: "bg-system-success-primary text-system-success-secondary",
      },
      {
        variant: "red",
        active: true,
        className: "bg-system-error-primary text-system-error-secondary",
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "L",
      active: false,
    },
  }
);

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    VariantProps<typeof buttonVariants> {
  /** Icon before the label. Decorative — pass an icon element (e.g. a Lucide icon). */
  leftIcon?: React.ReactNode;
  /** Icon after the label. */
  rightIcon?: React.ReactNode;
  /** Shows a spinner, blocks interaction, keeps layout width. */
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant,
      size,
      active = false,
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      className,
      children,
      type = "button",
      ...rest
    },
    ref
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size, active }), className)}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        aria-pressed={active ? true : undefined}
        {...rest}
      >
        {/* Content hidden (not unmounted) while loading to preserve width */}
        <span
          className={cn(
            "inline-flex items-center justify-center gap-[inherit]",
            loading && "opacity-0"
          )}
        >
          {leftIcon && (
            <span className="shrink-0" aria-hidden="true">
              {leftIcon}
            </span>
          )}
          {children && <span>{children}</span>}
          {rightIcon && (
            <span className="shrink-0" aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </span>

        {loading && (
          <span
            className="absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <Loader2 className="animate-spin" />
          </span>
        )}
      </button>
    );
  }
);

export default Button;
