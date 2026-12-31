import { createMemoryRouter, RouterProvider } from "react-router"
import { createElement } from "react"
import { MAdapter, MFrontAdapterProvider, useAppContext } from "mfront"
import { TailwindUIImplementation } from "mfront-ui-tailwind"
import "./preview.css"

class StorybookAdapter extends MAdapter {
    setUIAdapter() {
        return TailwindUIImplementation
    }

    setCentralUI() {
        return null
    }

    setSuspense() {
        return null
    }
}

const adapter = new StorybookAdapter()
const value = {
    uiAdapterData: adapter.setUIAdapter(),
    httpClient: adapter.setHTTPClient(),
}

useAppContext.get().setUiAction(value.uiAdapterData.action)

export default {
    tags: ["autodocs"],
    parameters: { docs: { codePanel: true, source: { type: "code" } } },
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
            const page = createElement(Story)
            const content = context.title.endsWith("/Sidebar")
                ? createElement(RouterProvider, { router: createMemoryRouter([{ path: "*", element: page }]) })
                : page
            return createElement(MFrontAdapterProvider, { adapter: value }, content)
        },
    ],
}
