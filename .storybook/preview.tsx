import type { Preview } from "@storybook/react"

import "../src/styles/globals.css"

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      canvas: {
        sourceState: "shown",
      },
    },
  },
  decorators: [
    (Story, context) => {
      const isDark = context.globals.theme === "dark"

      return (
        <div className={isDark ? "dark" : undefined}>
          <div className="min-h-[220px] bg-background p-6 text-foreground">
            <Story />
          </div>
        </div>
      )
    },
  ],
  globalTypes: {
    theme: {
      description: "Theme",
      defaultValue: "light",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
}

export default preview
