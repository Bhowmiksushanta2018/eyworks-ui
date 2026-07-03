import { render, screen } from "@testing-library/react"
import { ArrowRight } from "lucide-react"
import { describe, expect, it } from "vitest"

import { Button, buttonVariants } from "./button"

describe("Button", () => {
  it("renders a native button with a safe default type", () => {
    render(<Button>Save</Button>)

    const button = screen.getByRole("button", { name: "Save" })

    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute("type", "button")
    expect(button).toHaveClass("bg-primary")
  })

  it("supports variants and token-backed sizes", () => {
    render(
      <Button variant="outline" size="lg">
        Continue
      </Button>,
    )

    const button = screen.getByRole("button", { name: "Continue" })

    expect(button).toHaveClass("border-primary")
    expect(button).toHaveClass("h-[var(--space-space-500)]")
  })

  it("renders as a child element through Radix Slot", () => {
    render(
      <Button asChild>
        <a href="/docs">Docs</a>
      </Button>,
    )

    const link = screen.getByRole("link", { name: "Docs" })

    expect(link).toHaveAttribute("href", "/docs")
    expect(link).toHaveAttribute("data-slot", "button")
  })

  it("uses aria-disabled for disabled slotted children", () => {
    render(
      <Button asChild disabled>
        <a href="/disabled">Disabled link</a>
      </Button>,
    )

    expect(screen.getByRole("link", { name: "Disabled link" })).toHaveAttribute("aria-disabled", "true")
  })

  it("keeps icon-only buttons accessible when named by the caller", () => {
    render(
      <Button size="icon" aria-label="Next item">
        <ArrowRight />
      </Button>,
    )

    expect(screen.getByRole("button", { name: "Next item" })).toBeInTheDocument()
  })

  it("exports its CVA helper", () => {
    const className = buttonVariants({ variant: "ghost", size: "sm" })

    expect(className).toContain("hover:bg-[var(--color-background-accent-gray-subtlest-hovered)]")
    expect(className).toContain("h-[var(--space-space-400)]")
  })
})
