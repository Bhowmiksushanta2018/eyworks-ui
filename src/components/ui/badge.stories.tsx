import type { Meta, StoryObj } from "@storybook/react"
import { BadgeCheck, Bookmark } from "lucide-react"

import { Badge } from "./badge"

const meta = {
  title: "Core/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: {
    children: "Badge",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "destructive", "outline", "ghost", "link"],
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>
        <BadgeCheck data-icon="inline-start" />
        Verified
      </Badge>
      <Badge variant="secondary">
        Bookmarked
        <Bookmark data-icon="inline-end" />
      </Badge>
    </div>
  ),
}

export const AsChild: Story = {
  render: () => (
    <Badge asChild variant="link">
      <a href="#badge-link">Open Link</a>
    </Badge>
  ),
}
