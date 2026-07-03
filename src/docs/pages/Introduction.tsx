import { AlertCircle, BadgeCheck, Component, MousePointer2 } from "lucide-react"

import { Alert, AlertDescription, AlertTitle, Badge, Button } from "@/components/ui"
import { DocSection } from "../components/doc-section"

export function OverviewPage() {
  return (
    <div className="space-y-10">
      <DocSection
        id="architecture"
        className="scroll-m-20"
        eyebrow="Architecture"
        title="ShadCN-style component source"
        description="The library keeps primitives close to application code: typed React components, CVA variant contracts, Radix Slot composition, Tailwind v4 semantic variables, and barrel exports."
      >
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border p-4">
            <Component className="mb-3 size-4 text-primary" aria-hidden="true" />
            <h3 className="font-medium">Composable primitives</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Button and Badge support `asChild` for anchors and router links.</p>
          </div>
          <div className="rounded-lg border p-4">
            <MousePointer2 className="mb-3 size-4 text-primary" aria-hidden="true" />
            <h3 className="font-medium">Accessible states</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Focus rings, disabled semantics, and alert live-region defaults are built in.</p>
          </div>
          <div className="rounded-lg border p-4">
            <BadgeCheck className="mb-3 size-4 text-primary" aria-hidden="true" />
            <h3 className="font-medium">Token-first styling</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">`master.json` generates raw CSS variables for light and dark themes.</p>
          </div>
        </div>
      </DocSection>

      <DocSection id="component-preview" className="scroll-m-20" title="Component Preview">
        <div className="space-y-4 rounded-lg border p-5">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary action</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Badge>Stable</Badge>
            <Badge variant="secondary">React 19</Badge>
          </div>
          <Alert>
            <AlertCircle aria-hidden="true" />
            <AlertTitle>Token bridge active</AlertTitle>
            <AlertDescription>Switch the theme in the header to verify semantic colors against the generated token set.</AlertDescription>
          </Alert>
        </div>
      </DocSection>
    </div>
  )
}
