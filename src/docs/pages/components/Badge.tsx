import { BadgeCheck, Bookmark } from "lucide-react"

import { Badge } from "@/components/ui"
import { CodeBlock } from "../../components/code-block"
import { DocSection } from "../../components/doc-section"

export function BadgePage() {
  return (
    <div className="space-y-10">
      <DocSection
        id="badge-overview"
        className="scroll-m-20"
        eyebrow="Core Component"
        title="Badge"
        description="A compact metadata primitive with CVA variants, icon alignment, focus styles, and Radix Slot composition for links."
      >
        <div className="space-y-4 rounded-lg border p-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="ghost">Ghost</Badge>
            <Badge variant="link">Link</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>
              <BadgeCheck />
              Verified
            </Badge>
            <Badge variant="secondary">
              Bookmarked
              <Bookmark />
            </Badge>
          </div>
        </div>
      </DocSection>

      <DocSection id="badge-usage" className="scroll-m-20" title="Usage">
        <CodeBlock
          code={`
import { Badge } from "@eyworks/ui"

export function Example() {
  return <Badge variant="secondary">React 19</Badge>
}
          `}
        />
      </DocSection>
    </div>
  )
}
