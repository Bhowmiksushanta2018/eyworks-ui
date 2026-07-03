import * as React from "react"

import { cn } from "@/lib/utils"

interface DocSectionProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string
  title: string
  description?: string
}

export function DocSection({ eyebrow, title, description, className, children, ...props }: DocSectionProps) {
  return (
    <section className={cn("space-y-5", className)} {...props}>
      <div className="space-y-2">
        {eyebrow ? <p className="text-sm font-medium text-primary">{eyebrow}</p> : null}
        <h2 className="text-2xl font-semibold tracking-normal">{title}</h2>
        {description ? <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p> : null}
      </div>
      {children}
    </section>
  )
}
