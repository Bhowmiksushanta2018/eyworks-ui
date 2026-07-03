import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  CircleFadingArrowUp,
  Copy,
  GitBranch,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const snippets = {
  hero: `
import { ArrowUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ButtonDemo() {
  return (
    <Button>
      <ArrowUpIcon data-icon="inline-start" />
      Button
    </Button>
  )
}
  `,
  install: "pnpm dlx shadcn@latest add button",
  usageImport: 'import { Button } from "@/components/ui/button"',
  usage: '<Button variant="outline">Button</Button>',
  cursor: `
@layer base {
  button:not(:disabled),
  [role="button"]:not(:disabled) {
    cursor: pointer;
  }
}
  `,
  size: `
import { ArrowUpRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ButtonSize() {
  return (
    <div className="flex items-center gap-2">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">
        Large
        <ArrowUpRightIcon />
      </Button>
    </div>
  )
}
  `,
  default: `
import { Button } from "@/components/ui/button"

export function ButtonDefault() {
  return <Button>Button</Button>
}
  `,
  outline: `
import { Button } from "@/components/ui/button"

export function ButtonOutline() {
  return <Button variant="outline">Outline</Button>
}
  `,
  secondary: `
import { Button } from "@/components/ui/button"

export function ButtonSecondary() {
  return <Button variant="secondary">Secondary</Button>
}
  `,
  ghost: `
import { Button } from "@/components/ui/button"

export function ButtonGhost() {
  return <Button variant="ghost">Ghost</Button>
}
  `,
  destructive: `
import { Button } from "@/components/ui/button"

export function ButtonDestructive() {
  return <Button variant="destructive">Destructive</Button>
}
  `,
  success: `
import { Button } from "@/components/ui/button"

export function ButtonSuccess() {
  return <Button variant="success">Success</Button>
}
  `,
  disabled: `
import { Button } from "@/components/ui/button"

export function ButtonDisabled() {
  return <Button variant="disabled">Disabled</Button>
}
  `,
  link: `
import { Button } from "@/components/ui/button"

export function ButtonLink() {
  return <Button variant="link">Link</Button>
}
  `,
  icon: `
import { CircleFadingArrowUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ButtonIcon() {
  return (
    <Button size="icon" aria-label="Submit">
      <CircleFadingArrowUpIcon />
    </Button>
  )
}
  `,
  withIcon: `
import { GitBranchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ButtonWithIcon() {
  return (
    <Button variant="default">
      <GitBranchIcon data-icon="inline-start" />
      New Branch
    </Button>
  )
}
  `,
  rounded: `
import { ArrowUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ButtonRounded() {
  return (
    <Button className="rounded-full" size="icon" aria-label="Upload">
      <ArrowUpIcon />
    </Button>
  )
}
  `,
  spinner: `
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export function ButtonLoading() {
  return (
    <Button disabled>
      <Spinner data-icon="inline-start" />
      Generating
    </Button>
  )
}
  `,
  buttonGroup: `
"use client"

import * as React from "react"
import { ArchiveIcon, DownloadIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ButtonGroupDemo() {
  return (
    <div className="inline-flex rounded-md shadow-xs">
      <Button className="rounded-r-none">
        <ArchiveIcon />
        Archive
      </Button>
      <Button variant="outline" className="-ml-px rounded-none">
        Report
      </Button>
      <Button variant="outline" className="-ml-px rounded-l-none">
        <DownloadIcon />
      </Button>
    </div>
  )
}
  `,
  asChild: `
import { Button } from "@/components/ui/button"

export function ButtonAsChild() {
  return (
    <Button asChild>
      <a href="/login">Login</a>
    </Button>
  )
}
  `,
  rtl: `
"use client"

import { LoaderCircleIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ButtonRtl() {
  return (
    <div dir="rtl" className="flex items-center gap-2">
      <Button variant="destructive">
        <Trash2Icon />
        زر حذف
      </Button>
      <Button>
        <PlusIcon />
        إرسال
      </Button>
      <Button variant="outline" disabled>
        <LoaderCircleIcon className="animate-spin" />
        جاري التحميل
      </Button>
    </div>
  )
}
  `,
};

function CopyButton({
  value,
  label = "Copy",
}: {
  value: string;
  label?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  async function copy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(value.trim());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground active:bg-[var(--color-background-selected-hovered)]"
    >
      <Copy className="size-3.5" aria-hidden="true" />
      {copied ? "Copied" : label}
    </button>
  );
}

function CodePanel({
  code,
  filename,
  className,
}: {
  code: string;
  filename?: string;
  className?: string;
}) {
  return (
    <div
      className={cn("overflow-hidden rounded-lg border bg-muted/20", className)}
    >
      <div className="flex min-h-10 items-center justify-between gap-3 border-b bg-background/50 px-4">
        <span className="truncate text-xs text-muted-foreground">
          {filename ?? "tsx"}
        </span>
        <CopyButton value={code} />
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-6 text-foreground">
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}

function TerminalPanel({ command }: { command: string }) {
  return (
    <div className="overflow-hidden rounded-lg border bg-muted/20">
      <div className="flex min-h-10 items-center justify-between gap-3 border-b bg-background/50 px-4">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="rounded-md bg-background px-2 py-1 font-medium text-foreground">
            pnpm
          </span>
          <span>npm</span>
          <span>yarn</span>
          <span>bun</span>
        </div>
        <CopyButton value={command} />
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-6 text-foreground">
        <code>{command}</code>
      </pre>
    </div>
  );
}

function ComponentPreview({
  children,
  code,
  previewClassName,
}: {
  children: React.ReactNode;
  code: string;
  previewClassName?: string;
}) {
  return (
    <div className="overflow-hidden rounded-lg border bg-background">
      <div
        className={cn(
          "flex min-h-87.5 items-center justify-center p-8",
          previewClassName,
        )}
      >
        {children}
      </div>
      <div className="border-t bg-muted/20">
        <div className="flex min-h-11 items-center justify-between gap-3 px-4">
          <CopyButton value={code} />
        </div>
        <pre className="max-h-65 overflow-x-auto border-t p-4 text-[13px] leading-6 text-muted-foreground">
          <code>{code.trim()}</code>
        </pre>
      </div>
    </div>
  );
}

function ExampleSection({
  id,
  title,
  description,
  children,
  code,
  previewClassName,
}: {
  id: string;
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
  code: string;
  previewClassName?: string;
}) {
  return (
    <section id={id} className="scroll-m-20 space-y-4">
      <div className="space-y-2">
        <h3 className="text-2xl font-semibold tracking-normal">{title}</h3>
        {description ? (
          <p className="text-sm leading-7 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      <ComponentPreview
        code={code}
        previewClassName={cn("min-h-[190px]", previewClassName)}
      >
        {children}
      </ComponentPreview>
    </section>
  );
}

function SpinnerIcon() {
  return <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />;
}

export function ButtonPage() {
  return (
    <article id="button" className="min-w-0 space-y-10 pb-16">
      <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
        <a
          href="#"
          className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Previous
        </a>
        <a
          href="#"
          className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
        >
          Next
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>

      <header className="mt-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <h1 className="scroll-m-20 text-4xl font-bold tracking-normal">
              Button
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground">
              Displays a button or a component that looks like a button.
            </p>
          </div>
          {/* <CopyButton
            value="https://ui.shadcn.com/docs/components/radix/button.md"
            label="Copy Page"
          /> */}
        </div>

        {/* <div className="flex border-b">
          <button
            type="button"
            className="border-b-2 border-foreground px-4 py-2 text-sm font-medium text-foreground"
          >
            Radix UI
          </button>
          <button
            type="button"
            className="-mb-px px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Base UI
          </button>
        </div> */}
      </header>

      <section id="usage" className="scroll-m-20 space-y-4">
        <h2 className="text-3xl font-semibold tracking-normal">Usage</h2>
        <CodePanel code={snippets.usageImport} />
        <CodePanel code={snippets.usage} />
      </section>

      <section id="examples" className="scroll-m-20 space-y-6">
        <h2 className="text-3xl font-semibold tracking-normal">Examples</h2>

        <ExampleSection
          id="size"
          title="Size"
          description="Use the size prop to change the size of the button."
          code={snippets.size}
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button size="sm">Small</Button>
            <Button variant="default" size="icon-sm" aria-label="Submit">
              <CircleFadingArrowUp className="size-5" />
            </Button>
            <Button>Default</Button>
            <Button variant="default" size="icon" aria-label="Submit">
              <CircleFadingArrowUp className="size-5" />
            </Button>
            <Button size="lg">
              Large
            </Button>
            <Button variant="default" size="icon-lg" aria-label="Submit">
              <CircleFadingArrowUp className="size-5" />
            </Button>
          </div>
        </ExampleSection>

        <ExampleSection id="default" title="Default" code={snippets.default}>
          <Button>Button</Button>
        </ExampleSection>

        <ExampleSection id="outline" title="Outline" code={snippets.outline}>
          <Button variant="outline">Outline</Button>
        </ExampleSection>

        <ExampleSection
          id="secondary"
          title="Secondary"
          code={snippets.secondary}
        >
          <Button variant="secondary">Secondary</Button>
        </ExampleSection>

        <ExampleSection id="ghost" title="Ghost" code={snippets.ghost}>
          <Button variant="ghost">Ghost</Button>
        </ExampleSection>

        <ExampleSection
          id="destructive"
          title="Destructive"
          code={snippets.destructive}
        >
          <Button variant="destructive">Destructive</Button>
        </ExampleSection>

        <ExampleSection
          id="success"
          title="Success"
          code={snippets.success}
        >
          <Button variant="success">Success</Button>
        </ExampleSection>

        <ExampleSection
          id="disabled"
          title="Disabled"
          code={snippets.disabled}
        >
          <Button variant="disabled" disabled>Disabled</Button>
        </ExampleSection>

        <ExampleSection id="link" title="Link" code={snippets.link}>
          <Button variant="link">Link</Button>
        </ExampleSection>

        <ExampleSection id="icon" title="Icon" code={snippets.icon}>
          <div className="flex gap-3">
            <div>
              <Button variant="default" size="icon-lg" aria-label="Submit">
                <CircleFadingArrowUp className="size-5" />
              </Button>
            </div>
            <div>
              <Button variant="outline" size="icon-lg" aria-label="Submit">
                <CircleFadingArrowUp className="size-5" />
              </Button>
            </div>
            <div>
              <Button variant="secondary" size="icon-lg" aria-label="Submit">
                <CircleFadingArrowUp className="size-5" />
              </Button>
            </div>
            <div>
              <Button variant="ghost" size="icon-lg" aria-label="Submit">
                <CircleFadingArrowUp className="size-5" />
              </Button>
            </div>
            <div>
              <Button variant="destructive" size="icon-lg" aria-label="Submit">
                <CircleFadingArrowUp className="size-5" />
              </Button>
            </div>
            <div>
              <Button variant="success" size="icon-lg" aria-label="Submit">
                <CircleFadingArrowUp className="size-5" />
              </Button>
            </div>
            <div>
              <Button variant="link" size="icon-lg" aria-label="Submit">
                <CircleFadingArrowUp className="size-5" />
              </Button>
            </div>
            <div>
              <Button variant="link" size="icon-lg" aria-label="Submit">
                <CircleFadingArrowUp className="size-5" />
              </Button>
            </div>
          </div>
        </ExampleSection>

        <ExampleSection
          id="with-icon"
          title="With Icon"
          description='Remember to add the data-icon="inline-start" or data-icon="inline-end" attribute to the icon for the correct spacing.'
          code={snippets.withIcon}
        >
          <div className="flex gap-2">
            <Button variant="default">
              <GitBranch data-icon="inline-start" />
              New Branch
            </Button>
            <Button variant="default">
              New Branch
              <GitBranch data-icon="inline-end" />
            </Button>
          </div>
        </ExampleSection>
      </section>

      <section id="api-reference" className="scroll-m-20 space-y-4">
        <h2 className="text-3xl font-semibold tracking-normal">
          API Reference
        </h2>
        <div id="button-api" className="scroll-m-20 space-y-3">
          <p className="text-sm leading-7 text-muted-foreground">
            The Button component is a wrapper around the button element that
            adds a variety of styles and functionality.
          </p>
          <div className="overflow-hidden rounded-lg border">
            <table className="w-full text-sm">
              <thead className="border-b bg-muted/20 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium">Prop</th>
                  <th className="px-4 py-3 font-medium w-1/2">Type</th>
                  <th className="px-4 py-3 font-medium">Default</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="px-4 py-3 font-mono text-xs">variant</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    "default" | "outline" | "ghost" | "destructive" |
                    "secondary" | "link" | "success"
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">"default"</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs">size</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    "default" | "xs" | "sm" | "lg" | "icon" |
                    "icon-xs" | "icon-sm" | "icon-lg"
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">"default"</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs">asChild</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    boolean
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">false</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <footer className="flex items-center justify-between border-t pt-6 text-sm text-muted-foreground">
        <a
          href="#"
          className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Breadcrumb
        </a>
        <a
          href="#"
          className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
        >
          Button Group
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}
