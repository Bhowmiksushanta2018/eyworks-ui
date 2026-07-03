import type { Meta, StoryObj } from "@storybook/react"
import { AlertCircle, Terminal } from "lucide-react"

import { Button } from "./button"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "./alert"

const meta = {
  title: "Core/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive"],
    },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Alert>
      <Terminal aria-hidden="true" />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>You can add components to your app using the package exports.</AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive">
      <AlertCircle aria-hidden="true" />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>Please check your payment method and try again.</AlertDescription>
    </Alert>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Alert role="status">
      <Terminal aria-hidden="true" />
      <AlertTitle>Dark mode is available</AlertTitle>
      <AlertDescription>Enable it under profile settings to preview the dark token set.</AlertDescription>
      <AlertAction>
        <Button size="sm">Enable</Button>
      </AlertAction>
    </Alert>
  ),
}
