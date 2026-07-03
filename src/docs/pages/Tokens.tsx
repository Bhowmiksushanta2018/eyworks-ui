import * as React from "react"

import { tokenMap } from "@/tokens"
import { CodeBlock } from "../components/code-block"
import { DocSection } from "../components/doc-section"

type TokenEntry = {
  name: string
}

type TokenGroup = {
  id: string
  label: string
  description: string
  entries: TokenEntry[]
}

const tokenEntries = Object.keys(tokenMap).map((name) => ({
  name,
}))

const tokenGroupDefinitions = [
  {
    id: "spacing",
    label: "Spacing",
    description: "Layout spacing scale, including negative spacing offsets.",
    matches: (name: string) => name.startsWith("space-"),
  },
  {
    id: "border",
    label: "Border",
    description: "Border widths used for default, selected, and focused states.",
    matches: (name: string) => name.startsWith("border-"),
  },
  {
    id: "radius",
    label: "Radius",
    description: "Corner radius scale for controls, surfaces, and rounded shapes.",
    matches: (name: string) => name.startsWith("radius-"),
  },
  {
    id: "typography",
    label: "Typography",
    description: "Font family, size, weight, and line-height tokens.",
    matches: (name: string) => name.startsWith("font-") || name.startsWith("line-height-"),
  },
  {
    id: "color",
    label: "Color",
    description: "Text, icon, link, border, chart, background, blanket, interaction, and skeleton colors.",
    matches: (name: string) => name === "pressed" || name.startsWith("color-"),
  },
  {
    id: "elevation",
    label: "Elevation",
    description: "Surface and shadow tokens for layered UI states.",
    matches: (name: string) => name.startsWith("elevation-"),
  },
]

const tokenGroups = tokenGroupDefinitions
  .map<TokenGroup>((group) => ({
    id: group.id,
    label: group.label,
    description: group.description,
    entries: tokenEntries.filter((entry) => group.matches(entry.name)),
  }))
  .filter((group) => group.entries.length > 0)

const totalTokenCount = tokenEntries.length
const defaultRootFontSize = 16

function getTokenValues() {
  if (typeof window === "undefined") {
    return {}
  }

  const styles = window.getComputedStyle(document.documentElement)

  return Object.fromEntries(
    tokenEntries.map(({ name }) => [name, styles.getPropertyValue(`--${name}`).trim()]),
  )
}

function getRootFontSize() {
  if (typeof window === "undefined") {
    return defaultRootFontSize
  }

  const rootFontSize = Number.parseFloat(window.getComputedStyle(document.documentElement).fontSize)

  return Number.isFinite(rootFontSize) ? rootFontSize : defaultRootFontSize
}

function useTokenValues() {
  const [tokenValues, setTokenValues] = React.useState<Record<string, string>>({})
  const [rootFontSize, setRootFontSize] = React.useState(defaultRootFontSize)

  React.useEffect(() => {
    function refreshTokenValues() {
      setTokenValues(getTokenValues())
      setRootFontSize(getRootFontSize())
    }

    refreshTokenValues()

    const observer = new MutationObserver(refreshTokenValues)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    window.addEventListener("resize", refreshTokenValues)

    return () => {
      observer.disconnect()
      window.removeEventListener("resize", refreshTokenValues)
    }
  }, [])

  return { tokenValues, rootFontSize }
}

function formatPxValue(value: number) {
  const roundedValue = Math.round(value * 10000) / 10000

  return `${Number.isInteger(roundedValue) ? roundedValue : roundedValue.toFixed(4).replace(/0+$/, "").replace(/\.$/, "")}px`
}

function formatTokenValue(value: string, rootFontSize: number) {
  const remMatch = value.match(/^(-?\d*\.?\d+)rem$/i)

  if (!remMatch) {
    return value
  }

  const remValue = Number.parseFloat(remMatch[1])

  if (!Number.isFinite(remValue)) {
    return value
  }

  return `${value} / ${formatPxValue(remValue * rootFontSize)}`
}

function isColorValue(value: string) {
  return /^(#|rgb\(|rgba\(|hsl\(|hsla\(|oklch\(|color-mix\()/i.test(value)
}

function TokenPreview({ value }: { value: string }) {
  if (!value) {
    return <span className="text-muted-foreground">Resolving</span>
  }

  if (isColorValue(value)) {
    return (
      <span className="flex items-center gap-2">
        <span
          className="size-6 shrink-0 rounded-[var(--radius-s)] border"
          style={{ background: value }}
          aria-hidden="true"
        />
        <span className="text-muted-foreground">Color</span>
      </span>
    )
  }

  return <span className="text-muted-foreground">Value</span>
}

function TokenTable({
  groupId,
  entries,
  tokenValues,
  rootFontSize,
}: {
  groupId: string
  entries: TokenEntry[]
  tokenValues: Record<string, string>
  rootFontSize: number
}) {
  const showPreview = groupId === "color"

  return (
    <div className="overflow-hidden rounded-lg border bg-background">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead className="bg-muted/60 text-left text-xs font-medium uppercase tracking-normal text-muted-foreground">
            <tr>
              <th scope="col" className="w-[50%] px-4 py-3 font-medium">
                Variable
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Value
              </th>
              {showPreview ? (
                <th scope="col" className="w-[18%] px-4 py-3 font-medium">
                  Preview
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody className="divide-y">
            {entries.map((entry) => {
              const value = tokenValues[entry.name] ?? ""

              return (
                <tr key={entry.name} className="transition-colors hover:bg-muted/40">
                  <td className="px-4 py-3 align-top">
                    <code className="break-all font-mono text-xs text-foreground">--{entry.name}</code>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <code className="break-all font-mono text-xs text-muted-foreground">
                      {value ? formatTokenValue(value, rootFontSize) : "Resolving..."}
                    </code>
                  </td>
                  {showPreview ? (
                    <td className="px-4 py-3 align-top text-xs">
                      <TokenPreview value={value} />
                    </td>
                  ) : null}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function TokensPage() {
  const { tokenValues, rootFontSize } = useTokenValues()

  return (
    <div className="space-y-10">
      <DocSection
        id="token-inventory"
        className="scroll-m-20"
        eyebrow="Design Tokens"
        title="Token Inventory"
        description="Generated CSS variables from `master.json`, grouped by token family with their current computed values."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Variables</p>
            <p className="mt-2 text-2xl font-semibold">{totalTokenCount}</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Groups</p>
            <p className="mt-2 text-2xl font-semibold">{tokenGroups.length}</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Source</p>
            <p className="mt-2 font-mono text-sm">master.json</p>
          </div>
        </div>
      </DocSection>

      {tokenGroups.map((group) => (
        <DocSection
          key={group.id}
          id={group.id}
          className="scroll-m-20"
          title={group.label}
          description={`${group.description} ${group.entries.length} tokens.`}
        >
          <TokenTable
            groupId={group.id}
            entries={group.entries}
            tokenValues={tokenValues}
            rootFontSize={rootFontSize}
          />
        </DocSection>
      ))}

      <DocSection id="regenerate" className="scroll-m-20" title="Regenerate">
        <CodeBlock code="yarn run tokens" />
      </DocSection>
    </div>
  )
}
