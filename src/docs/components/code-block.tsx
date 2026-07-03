import * as React from "react"

import { cn } from "@/lib/utils"

interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  code: string
}

export function CodeBlock({ code, className, ...props }: CodeBlockProps) {
  return (
    <pre
      className={cn(
        "overflow-x-auto rounded-lg border bg-muted p-4 text-xs leading-5 text-muted-foreground",
        className,
      )}
      {...props}
    >
      <code>{code.trim()}</code>
    </pre>
  )
}
