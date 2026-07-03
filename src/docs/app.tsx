import * as React from "react"
import { ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { OverviewPage } from "./pages/Introduction"
import { TokensPage } from "./pages/Tokens"
import { AlertPage } from "./pages/components/Alert"
import { BadgePage } from "./pages/components/Badge"
import { ButtonPage } from "./pages/components/Button"

const topNavItems = ["Docs", "Components", "Blocks", "Charts", "Directory"]
const pageIds = ["introduction", "tokens", "alert", "badge", "button"] as const

type PageId = (typeof pageIds)[number]

interface TocItem {
  label: string
  href: string
}

interface PageConfig {
  id: PageId
  label: string
  topNavItem: (typeof topNavItems)[number]
  component: React.ComponentType
  toc: TocItem[]
}

const sidebarSections = [
  {
    title: "Sections",
    items: ["Introduction", "Tokens"],
  },
  {
    title: "Components",
    items: [
      "Accordion",
      "Alert",
      "Alert Dialog",
      "Aspect Ratio",
      "Avatar",
      "Badge",
      "Breadcrumb",
      "Button",
      "Button Group",
      "Calendar",
      "Card",
      "Carousel",
      "Chart",
      "Checkbox",
      "Collapsible",
      "Combobox",
      "Command",
      "Context Menu",
      "Data Table",
      "Date Picker",
      "Dialog",
      "Drawer",
      "Dropdown Menu",
      "Empty",
      "Field",
      "Hover Card",
      "Input",
      "Input Group",
      "Input OTP",
      "Item",
      "Kbd",
      "Label",
      "Menubar",
      "Navigation Menu",
      "Pagination",
      "Popover",
      "Progress",
      "Radio Group",
      "Resizable",
      "Scroll Area",
      "Select",
      "Separator",
      "Sheet",
      "Sidebar",
      "Skeleton",
      "Slider",
      "Sonner",
      "Spinner",
      "Switch",
      "Table",
      "Tabs",
      "Textarea",
      "Toast",
      "Toggle",
      "Toggle Group",
      "Tooltip",
      "Typography",
    ],
  },
  // {
  //   title: "Get Started",
  //   items: ["Installation", "components.json", "Package Imports", "Theming", "Dark Mode", "CLI", "Monorepo", "JavaScript", "Figma", "llms.txt"],
  // },
]

function toAnchor(value: string) {
  return `#${value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`
}

const buttonTocItems = [
  "Usage",
  "Examples",
  "Size",
  "Default",
  "Outline",
  "Secondary",
  "Ghost",
  "Destructive",
  "Success",
  "Disabled",
  "Link",
  "Icon",
  "With Icon",
  "API Reference",
]

const docsPages: PageConfig[] = [
  {
    id: "introduction",
    label: "Introduction",
    topNavItem: "Docs",
    component: OverviewPage,
    toc: [
      { label: "Architecture", href: "#architecture" },
      { label: "Component Preview", href: "#component-preview" },
    ],
  },
  {
    id: "tokens",
    label: "Tokens",
    topNavItem: "Docs",
    component: TokensPage,
    toc: [
      { label: "Token Inventory", href: "#token-inventory" },
      { label: "Spacing", href: "#spacing" },
      { label: "Border", href: "#border" },
      { label: "Radius", href: "#radius" },
      { label: "Typography", href: "#typography" },
      { label: "Color", href: "#color" },
      { label: "Elevation", href: "#elevation" },
      { label: "Regenerate", href: "#regenerate" },
    ],
  },
  {
    id: "alert",
    label: "Alert",
    topNavItem: "Components",
    component: AlertPage,
    toc: [
      { label: "Overview", href: "#alert-overview" },
      { label: "Usage", href: "#alert-usage" },
    ],
  },
  {
    id: "badge",
    label: "Badge",
    topNavItem: "Components",
    component: BadgePage,
    toc: [
      { label: "Overview", href: "#badge-overview" },
      { label: "Usage", href: "#badge-usage" },
    ],
  },
  {
    id: "button",
    label: "Button",
    topNavItem: "Components",
    component: ButtonPage,
    toc: buttonTocItems.map((item) => ({ label: item, href: toAnchor(item) })),
  },
]

const docsPagesById = docsPages.reduce(
  (pages, page) => ({
    ...pages,
    [page.id]: page,
  }),
  {} as Record<PageId, PageConfig>,
)

const docsPagesByLabel = docsPages.reduce<Record<string, PageConfig>>((pages, page) => {
  pages[page.label] = page
  return pages
}, {})

const pageIdByHash = docsPages.reduce<Record<string, PageId>>((hashes, page) => {
  hashes[page.id] = page.id

  page.toc.forEach((item) => {
    hashes[item.href.replace(/^#/, "")] = page.id
  })

  return hashes
}, {})

const topNavTargets: Partial<Record<(typeof topNavItems)[number], PageId>> = {
  Docs: "introduction",
  Components: "button",
}

function getHashValue() {
  if (typeof window === "undefined") {
    return ""
  }

  return window.location.hash.replace(/^#/, "")
}

function getPageIdFromHash(): PageId {
  return pageIdByHash[getHashValue()] ?? "introduction"
}

function DocsSidebar({ activePageId, onNavigate }: { activePageId: PageId; onNavigate?: () => void }) {
  return (
    <nav className="space-y-8 text-sm" aria-label="Documentation">
      {sidebarSections.map((section) => (
        <div key={section.title} className="space-y-2">
          <p className="px-2 text-sm font-medium leading-6 text-foreground">{section.title}</p>
          <div className="grid gap-0.5">
            {section.items.map((item) => {
              const page = docsPagesByLabel[item]
              const isActive = page?.id === activePageId

              return (
                <a
                  key={`${section.title}-${item}`}
                  href={page ? `#${page.id}` : "#"}
                  aria-current={isActive ? "page" : undefined}
                  aria-disabled={page ? undefined : true}
                  onClick={(event) => {
                    if (!page) {
                      event.preventDefault()
                      return
                    }

                    onNavigate?.()
                  }}
                  className={cn(
                    "rounded-md px-2 py-1.5 text-sm leading-5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground active:bg-[var(--color-background-selected-hovered)]",
                    isActive && "bg-accent font-medium text-accent-foreground",
                    !page && "cursor-not-allowed opacity-55 hover:bg-transparent hover:text-muted-foreground",
                  )}
                >
                  {item}
                </a>
              )
            })}
          </div>
        </div>
      ))}
    </nav>
  )
}

function DocsTopNav({ activeItem }: { activeItem: (typeof topNavItems)[number] }) {
  return (
    <nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex" aria-label="Primary">
      {topNavItems.map((item) => {
        const target = topNavTargets[item]

        return (
          <a
            key={item}
            href={target ? `#${target}` : "#"}
            aria-current={item === activeItem ? "page" : undefined}
            className={cn(
              "transition-colors hover:text-foreground active:text-foreground",
              item === activeItem && "font-medium text-foreground",
              !target && "cursor-not-allowed opacity-55 hover:text-muted-foreground",
            )}
            onClick={(event) => {
              if (!target) {
                event.preventDefault()
              }
            }}
          >
            {item}
          </a>
        )
      })}
      <a
        href="#"
        className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent active:bg-[var(--color-background-selected-hovered)]"
        onClick={(event) => event.preventDefault()}
      >
        New
      </a>
    </nav>
  )
}

function ThemeToggle({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={isDark ? "Use light theme" : "Use dark theme"}
      className="size-8"
      onClick={onToggle}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  )
}

export function DocsApp() {
  const [activePageId, setActivePageId] = React.useState<PageId>(() => getPageIdFromHash())
  const [activeHash, setActiveHash] = React.useState(() => getHashValue())
  const [isDark, setIsDark] = React.useState(() => {
    if (typeof window === "undefined") {
      return true
    }

    return window.localStorage.getItem("eyworks-docs-theme") !== "light"
  })
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const activePage = docsPagesById[activePageId]
  const ActivePage = activePage.component
  const activeTocHref = activePage.toc.some((item) => item.href === `#${activeHash}`)
    ? `#${activeHash}`
    : activePage.toc[0]?.href

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
    window.localStorage.setItem("eyworks-docs-theme", isDark ? "dark" : "light")
  }, [isDark])

  React.useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(getHashValue())
      setActivePageId(getPageIdFromHash())
    }

    handleHashChange()
    window.addEventListener("hashchange", handleHashChange)

    return () => {
      window.removeEventListener("hashchange", handleHashChange)
    }
  }, [])

  return (
    <div className="shadcn-docs min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="flex h-14 items-center gap-4 px-4 lg:px-6">
          <Button
            variant="ghost"
            size="icon"
            className="size-8 lg:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((value) => !value)}
          >
            {isMobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>

          <a
            href="#introduction"
            className="flex min-w-max items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80 active:opacity-70"
          >
            <span className="grid size-6 place-items-center rounded-md border bg-foreground text-[10px] font-bold text-background">
              ew
            </span>
            eyworks/ui
          </a>

          <DocsTopNav activeItem={activePage.topNavItem} />

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              className="hidden h-8 w-[210px] items-center justify-between rounded-md border bg-muted/40 px-3 text-sm text-muted-foreground shadow-none transition-colors hover:bg-accent hover:text-accent-foreground active:bg-[var(--color-background-selected-hovered)] md:flex xl:w-[270px]"
              aria-label="Search documentation"
            >
              <span className="flex items-center gap-2">
                <Search className="size-4" aria-hidden="true" />
                Search documentation...
              </span>
              <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground xl:inline-flex">
                Ctrl K
              </kbd>
            </button>

            {/* <Button
              variant="ghost"
              size="sm"
              className="hidden h-8 gap-1.5 px-2 text-muted-foreground hover:text-foreground md:inline-flex"
            >
              <Github className="size-4" aria-hidden="true" />
              <span>117k</span>
            </Button> */}

            <ThemeToggle isDark={isDark} onToggle={() => setIsDark((value) => !value)} />

            <Button variant="ghost" size="icon" className="size-8 md:hidden" aria-label="Open theme menu">
              <ChevronDown className="size-4" />
            </Button>
          </div>
        </div>

        {isMobileMenuOpen ? (
          <div className="border-t bg-background px-4 py-5 lg:hidden">
            <div className="mb-4 flex items-center gap-2 rounded-md border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
              <Search className="size-4" aria-hidden="true" />
              Search documentation...
            </div>
            <DocsSidebar activePageId={activePageId} onNavigate={() => setIsMobileMenuOpen(false)} />
          </div>
        ) : null}
      </header>

      <div className="flex">
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-[270px] shrink-0 border-r lg:block">
          <div className="h-full overflow-y-auto px-5 py-6">
            <DocsSidebar activePageId={activePageId} />
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-8 md:px-8 lg:px-10">
          <div className="mx-auto grid w-full max-w-[1120px] gap-10 xl:grid-cols-[minmax(0,760px)_220px]">
            <ActivePage />

            <aside className="hidden xl:block">
              <div className="sticky top-20 space-y-8">
                <div className="border-l pl-6">
                  <p className="mb-3 text-sm font-medium">On This Page</p>
                  <nav className="grid gap-1 text-sm" aria-label="On this page">
                    {activePage.toc.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "py-1 text-muted-foreground transition-colors hover:text-foreground active:text-foreground",
                          item.href === activeTocHref && "text-foreground",
                        )}
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                </div>

                {/* <div className="rounded-lg border bg-muted/20 p-4 text-sm">
                  <p className="font-medium leading-6">Deploy your eyworks/ui app on Vercel</p>
                  <p className="mt-2 leading-6 text-muted-foreground">
                    Trusted by teams shipping component systems at scale.
                  </p>
                  <Button size="sm" className="mt-4 h-8 w-full">
                    Deploy Now
                  </Button>
                </div> */}
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  )
}
