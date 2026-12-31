import { defineConfig } from "vitepress"

function section(text, links) {
    const items = Object.entries(links).map(([path, title]) => ({ text: title, link: "/" + path }))
    return { text, items }
}

export default defineConfig({
    title: "MFront",
    description: "Build applications with MFront",
    base: process.env.DOC_BASE || "/",
    themeConfig: {
        footer: { message: "Engineered by <a href='https://banglafighter.org/' target='_blank' rel='noopener noreferrer'>Bangla Fighter</a>" },
        search: { provider: "local" },
        outline: { level: [2, 3] },
        nav: [
            { text: "Consumer guide", link: "/start" },
            { text: "Hooks", link: "/hooks" },
            { text: "HTTP", link: "/http" },
            {
                text: "Storybook",
                link: process.env.NODE_ENV === "production" ? "/storybook/index.html" : "http://localhost:6006/",
                target: "_blank",
                rel: "noopener noreferrer",
            },
        ],
        sidebar: [
            section("Start here", { "": "Home", start: "First application", walkthrough: "Explore the starter" }),
            section("Application", { configuration: "Application configuration", environment: "Environment values", registry: "Registry and boot", adapter: "Application adapter", "static-config": "Static configuration", context: "Application context" }),
            section("Pages", { routes: "Routes and layouts", modules: "Feature modules", navigation: "Navigation and titles" }),
            section("Hooks and data", { hooks: "Hook reference", http: "HTTP requests", files: "Uploads and downloads", store: "Application stores", storage: "Browser storage", localization: "Languages", ui: "UI adapters" }),
            section("Libraries", { libraries: "Public imports", build: "mfront-config" }),
            section("Components", {
                "storybook-guide": "Add Storybook examples",
                button: "Button",
                "ui-basics": "Buttons and indicators",
                "ui-layout": "Cards, items and layout",
                "ui-fields": "Inputs and field groups",
                "ui-choices": "Selection fields",
                "ui-files": "File selection and camera",
                "ui-dates": "Calendar and date entry",
                "ui-overlays": "Menus, dialogs and toasts",
                "ui-tables": "Tables and pagination",
                "ui-navigation": "Sidebar, tabs and accordion",
            }),
            section("Reference", { recipes: "Common tasks", troubleshooting: "Troubleshooting" }),
        ],
    },
})
