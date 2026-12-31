import tailwindcss from "@tailwindcss/vite"
import { stories } from "mfront-ui-stories"

export default {
    framework: "@storybook/react-vite",
    stories: stories,
    addons: ["@storybook/addon-docs"],
    core: { disableTelemetry: true },
    viteFinal(config) {
        config.plugins = [...(config.plugins ?? []), tailwindcss()]
        config.resolve ??= {}
        config.resolve.dedupe = ["react", "react-dom", "react-router", "mfront-ui"]
        return config
    },
}
