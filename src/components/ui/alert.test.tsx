import { render, screen } from "@testing-library/react"
import { Terminal } from "lucide-react"
import { describe, expect, it } from "vitest"

import { Alert, AlertAction, AlertDescription, AlertTitle, alertVariants } from "./alert"

describe("Alert", () => {
  it("renders with alert semantics by default", () => {
    render(
      <Alert>
        <Terminal aria-hidden="true" />
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Install the package before importing styles.</AlertDescription>
      </Alert>,
    )

    expect(screen.getByRole("alert")).toBeInTheDocument()
    expect(screen.getByText("Heads up")).toBeInTheDocument()
    expect(screen.getByText("Install the package before importing styles.")).toBeInTheDocument()
  })

  it("allows the caller to override the live-region role", () => {
    render(<Alert role="status">Theme saved</Alert>)

    expect(screen.getByRole("status")).toHaveTextContent("Theme saved")
  })

  it("supports the destructive variant", () => {
    render(<Alert variant="destructive">Payment failed</Alert>)

    expect(screen.getByRole("alert")).toHaveClass("text-destructive")
  })

  it("supports slotted actions", () => {
    render(
      <Alert>
        <AlertTitle>Dark mode is available</AlertTitle>
        <AlertAction asChild>
          <button type="button">Enable</button>
        </AlertAction>
      </Alert>,
    )

    expect(screen.getByRole("button", { name: "Enable" })).toHaveAttribute("data-slot", "alert-action")
  })

  it("exports its CVA helper", () => {
    expect(alertVariants({ variant: "default" })).toContain("bg-card")
  })
})
