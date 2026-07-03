import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  [
    "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
    "transition-[color,box-shadow,background-color,border-color] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "[&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-[var(--color-background-brand-bold-hovered)]",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-[var(--color-background-neutral-hovered)]",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-[var(--color-background-danger-bold-hovered)] focus-visible:ring-destructive/25",
        outline: "border-border text-foreground",
        ghost: "border-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
        link: "border-transparent px-0 text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  asChild?: boolean
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "span"

    return <Comp ref={ref} data-slot="badge" className={cn(badgeVariants({ variant, className }))} {...props} />
  },
)
Badge.displayName = "Badge"

export { Badge, badgeVariants }
export type { BadgeProps }
