import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/src/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-[5px] px-2 py-1 text-[12px] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-border-strong)] focus:ring-offset-2 border-0",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]",
        secondary:
          "bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]",
        destructive:
          "bg-[var(--color-status-danger-bg)] text-[var(--color-status-danger-text)]",
        outline: "border border-[var(--color-border-subtle)] text-[var(--color-text-primary)]",
        success: "bg-[var(--color-status-positive-bg)] text-[var(--color-status-positive-text)]",
        warning: "bg-[var(--color-status-warning-bg)] text-[var(--color-status-warning-text)]",
        matched: "bg-[var(--color-status-positive-bg)] text-[var(--color-status-positive-text)]",
        partial: "bg-[var(--color-status-warning-bg)] text-[var(--color-status-warning-text)]",
        unmatched: "bg-[var(--color-status-danger-bg)] text-[var(--color-status-danger-text)]",
        category: "bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]",
        info: "bg-[var(--color-status-info-bg)] text-[var(--color-status-info-text)]",
        "manually-matched": "bg-blue-50 text-blue-700",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export type BadgeProps = React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
