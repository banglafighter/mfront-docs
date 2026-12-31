# Your first application

<div v-pre>
<div class="paragraph">
<p>Start from a React and TypeScript UI project with MFront installed. In a workspace that already contains the starter and its libraries, run these commands from the workspace root.</p>
</div>
</div>

```sh
pnpm install
pnpm start
```

<div v-pre>
<div class="paragraph">
<p>Follow the URL printed by Vite. In the supplied starter, <code>/</code> opens the welcome page. Visit <code>/explore</code> if the example module is registered. To keep the starter intact, try the example below in a separate configured UI project.</p>
</div>
</div>

## Mount one page

<div v-pre>
<div class="paragraph">
<p>In <code>index.html</code>, the element ID must match the value read in <code>main.tsx</code>. Keep your existing ID if you already have one.</p>
</div>
</div>

```html
<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>Directory</title></head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

<div v-pre>
<div class="paragraph">
<p>Put this complete example in <code>src/main.tsx</code>. It needs no backend or component kit.</p>
</div>
</div>

```tsx
import { MAdapter, MFront, MRoute, PageSlot, useRoute, type UIPlatform } from "mfront"

function Layout() {
    const route = useRoute()
    return (
        <>
            <button onClick={() => route.navigate("/")}>Home</button>
            <main><PageSlot /></main>
        </>
    )
}

function Home() {
    const route = useRoute()
    return <button onClick={() => route.navigate("/students/42")}>Open student 42</button>
}

function Student() {
    const { urlParams } = useRoute()
    return <h1>Student {urlParams.id}</h1>
}

class AppRoute extends MRoute {
    override setPublicLayout() {
        return Layout
    }

    override registerRoute(route: MRoute, platform: UIPlatform): void {
        route.addPublicRoute({ url: "/", component: Home, title: "Home" })
        route.addPublicRoute({ url: "/students/:id", component: Student, title: "Student" })
    }
}

class AppAdapter extends MAdapter {
    override setUIAdapter() { return {} }
    override setCentralUI() { return null }
    override setSuspense() { return <p>Loading…</p> }
}

MFront.boot({
    viewHolder: document.getElementById("root"),
    registry: {
        config: { defaultTitle: "Directory" },
        adapter: new AppAdapter(),
        route: new AppRoute(),
    },
})
```

<div v-pre>
<div class="paragraph">
<p>Select <strong>Open student 42</strong>. The URL changes to <code>/students/42</code>, the browser title becomes Student and the Home button stays visible. The layout owns the button. The matched page occupies <code>PageSlot</code>.</p>
</div>
</div>

## Split the file when the project grows

<div v-pre>
<div class="paragraph">
<p>Move the configuration, adapter and route classes to <code>src/config/</code>. Create <a href="./registry.html">AppRegistry</a> to construct them. Keep the single call to <code>MFront.boot</code> in <code>main.tsx</code>. Files containing JSX need the <code>.tsx</code> extension.</p>
</div>
</div>

<div v-pre>
<div class="paragraph">
<p>For a deployed application, configure the host to serve the entry HTML for application deep links. Verify that refreshing <code>/students/42</code> works and that API requests still reach the server.</p>
</div>
</div>
