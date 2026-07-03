import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-[var(--space-space-100)] whitespace-nowrap rounded-[var(--radius-m)] text-[length:var(--font-size-body-m)] leading-[var(--line-height-m)] font-[var(--font-weight-body-medium)]",
    "outline-none transition-[color,box-shadow,background-color,border-color] disabled:pointer-events-none disabled:bg-[var(--color-background-disabled)] disabled:border-[var(--color-background-disabled)] disabled:text-[var(--color-text-disabled)] disabled:hover:bg-[var(--color-background-disabled)] disabled:active:bg-[var(--color-background-disabled)] disabled:active:text-[var(--color-text-disabled)]",
    "aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "focus-visible:border-ring focus-visible:ring-[2px] focus-visible:ring-[var(--color-border-focused)]",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[var(--space-space-200)]",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-none hover:bg-[var(--color-background-brand-bold-hovered)] active:bg-[var(--color-background-brand-bold-pressed)]",
        outline:
          "text-primary border border-primary bg-background shadow-none hover:bg-accent hover:text-primary active:bg-[var(--color-background-accent-gray-subtler-default)] active:border-[var(--color-background-accent-gray-subtler-default)]",
        secondary:
          "bg-secondary text-secondary-foreground shadow-none hover:bg-[var(--color-background-neutral-hovered)] active:bg-[var(--color-background-neutral-pressed)]",
        destructive:
          "border border-destructive text-destructive shadow-none hover:bg-[var(--color-background-accent-red-subtlest-default)] active:bg-destructive active:text-destructive-foreground",
        success:
          "border border-success-foreground text-success-foreground shadow-none hover:bg-[var(--color-background-accent-lime-subtlest-default)] active:bg-success active:text-white",
        disabled: "border bg-[var(--color-background-disabled)] border-[var(--color-background-disabled)] text-[var(--color-text-disabled)] shadow-none hover:bg-[var(--color-background-disabled)] active:bg-[var(--color-background-disabled)] active:text-[var(--color-text-disabled)] pointer-events-none",
        ghost: "text-primary hover:bg-[var(--color-background-accent-gray-subtlest-hovered)] hover:text-primary active:bg-[var(--color-background-accent-gray-subtlest-default)]",
        link: "text-info h-auto rounded-none p-0 underline underline-offset-3 shadow-none hover:text-[var(--color-link-pressed)]",
      },
      size: {
        default:
          "h-[calc(var(--space-space-400)+var(--space-space-050))] px-[var(--space-space-200)] py-[var(--space-space-075)]",
        // xs: "h-[calc(var(--space-space-300)+var(--space-space-050))] px-[var(--space-space-100)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-s)] has-[>svg]:px-[var(--space-space-100)]",
        sm: "h-[var(--space-space-400)] px-[var(--space-space-150)] py-[var(--space-space-050)]",
        lg: "h-[var(--space-space-500)] px-[var(--space-space-250)] py-[var(--space-space-100)]",
        icon: "size-[calc(var(--space-space-400)+var(--space-space-050))] p-[var(--space-space-100)]",
        // "icon-xs": "size-[calc(var(--space-space-300)+var(--space-space-050))] p-[var(--space-space-100)]",
        "icon-sm": "size-[var(--space-space-400)] p-[var(--space-space-150)]",
        "icon-lg": "size-[var(--space-space-500)] p-[var(--space-space-150)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

type ButtonElement = HTMLButtonElement

interface ButtonProps
  extends React.ButtonHTMLAttributes<ButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<ButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, disabled, type, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"

    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        aria-disabled={asChild && disabled ? true : undefined}
        disabled={asChild ? undefined : disabled}
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
export type { ButtonProps }
