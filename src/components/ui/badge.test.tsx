import { render, screen } from "@testing-library/react"
import { BadgeCheck } from "lucide-react"
import { describe, expect, it } from "vitest"

import { Badge, badgeVariants } from "./badge"

describe("Badge", () => {
  it("renders a status badge", () => {
    render(<Badge>Published</Badge>)

    expect(screen.getByText("Published")).toHaveClass("bg-primary")
  })

  it("supports variants", () => {
    render(<Badge variant="outline">Outline</Badge>)

    expect(screen.getByText("Outline")).toHaveClass("border-border")
  })

  it("supports icons", () => {
    render(
      <Badge>
        <BadgeCheck aria-hidden="true" />
        Verified
      </Badge>,
    )

    expect(screen.getByText("Verified")).toBeInTheDocument()
  })

  it("renders as a link through Radix Slot", () => {
    render(
      <Badge asChild variant="link">
        <a href="/release">Open release</a>
      </Badge>,
    )

    const link = screen.getByRole("link", { name: "Open release" })

    expect(link).toHaveAttribute("href", "/release")
    expect(link).toHaveAttribute("data-slot", "badge")
  })

  it("exports its CVA helper", () => {
    expect(badgeVariants({ variant: "destructive" })).toContain("bg-destructive")
  })
})
