# Routes and layouts

Register layouts in a subclass of `MRoute`. The router renders the matched page at the layout's `PageSlot`. Start with the [working application](./start).

## Register a parameterized route

```tsx
import { MRoute, useRouteHandle, useRouteNav } from "mfront"
import { PageSlot, usePageTitle } from "mfront-ui"

function Layout() {
    return <main><PageSlot fallback={<p>Loading…</p>} /></main>
}

function Details() {
    const { urlParams, queryParams, navigate } = useRouteNav()
    const meta = useRouteHandle<{ section: string }>()
    usePageTitle("Student " + urlParams.id)
    return <>
        <p>{meta?.section} / {urlParams.id} / {queryParams.tab}</p>
        <button onClick={() => navigate(-1)}>Back</button>
    </>
}

class Routes extends MRoute {
    override registerRoute(route: MRoute) {
        route.setLayout("records", Layout)
        route.addRoute("records", {
            url: "/students/:id",
            component: Details,
            title: "Details",
            handle: { section: "Students" },
        })
    }
}
```

At `/students/7?tab=results` the page displays **Students / 7 / results**. Use `useRouteRequest()` for just parameters and route metadata. Use `useNavigation().state` to track a pending router transition.

## Load a view on demand

```ts
import { loadPage } from "mfront-ui"

const Details = loadPage(() => import("./details"))
```

The module must export the view as its default. Use a unique URL for every route. Register a named layout before calling `addRoute`. Use `addPublicRoute` and `addDefaultRoute` for the built-in layout names.

## Recovery and titles

Override `setNotFoundPage()` for unmatched URLs. Override `setErrorPage()` for render failures and failed lazy imports. Both methods return components. Use `basename` in boot options when mounting under a subpath.

The [dynamic page title](./reference/ui) overrides the route title, then the configured default and original HTML title. HTTP loading is tracked separately from router navigation.
