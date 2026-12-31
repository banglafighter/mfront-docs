import "./preview.css"

export default {
    globalTypes: {
        theme: {
            description: "Theme",
            toolbar: {
                icon: "paintbrush",
                items: [
                    { value: "light", title: "Light" },
                    { value: "dark", title: "Dark" },
                ],
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: { theme: "light" },
    decorators: [
        (Story, context) => {
            document.documentElement.classList.toggle("dark", context.globals.theme === "dark")
            return Story()
        },
    ],
}
