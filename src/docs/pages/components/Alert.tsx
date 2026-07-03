import { AlertCircle, Terminal } from "lucide-react"

import { Alert, AlertAction, AlertDescription, AlertTitle, Button } from "@/components/ui"
import { CodeBlock } from "../../components/code-block"
import { DocSection } from "../../components/doc-section"

export function AlertPage() {
  return (
    <div className="space-y-10">
      <DocSection
        id="alert-overview"
        className="scroll-m-20"
        eyebrow="Core Component"
        title="Alert"
        description="A semantic message region with a default `role=alert`, optional icon placement, descriptive subcomponents, and an action slot."
      >
        <div className="space-y-4 rounded-lg border p-5">
          <Alert>
            <Terminal aria-hidden="true" />
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>You can import the components and generated styles from the package entrypoint.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircle aria-hidden="true" />
            <AlertTitle>Unable to publish</AlertTitle>
            <AlertDescription>Resolve validation errors before publishing this release.</AlertDescription>
            <AlertAction>
              <Button variant="outline" size="sm">Review</Button>
            </AlertAction>
          </Alert>
        </div>
      </DocSection>

      <DocSection id="alert-usage" className="scroll-m-20" title="Usage">
        <CodeBlock
          code={`
import { Alert, AlertDescription, AlertTitle } from "@eyworks/ui"

export function Example() {
  return (
    <Alert>
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>Token generation completed successfully.</AlertDescription>
    </Alert>
  )
}
          `}
        />
      </DocSection>
    </div>
  )
}
