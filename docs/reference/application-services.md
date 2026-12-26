# Application services

## Context and loading

<div v-pre>
<div class="paragraph">
<p>Each call to <code>MFront.boot()</code> owns its context. Use the returned handle in
services. Read a fresh snapshot after updating it.</p>
</div>
</div>

```ts
const app = MFront.boot({ registry, viewHolder })
const unsubscribe = app.context.subscribe((current, previous) => {
    if (current.loadingCount !== previous.loadingCount) {
        console.log(current.loadingCount)
    }
})
app.context.get().setConfig({ defaultTitle: "Dashboard" })
unsubscribe()
```

<div v-pre>
<div class="paragraph">
<p>Views can read a single value with <code>useAppContext(state &#8658; state.loadingCount)</code>.
Supply the application&#8217;s types when reading custom fields.</p>
</div>
</div>

```ts
import { useAppContext } from "mfront"

type Settings = { currency: string }
type StaticSettings = { menus: readonly string[] }

function useDashboard() {
    const app = useAppContext<Settings, StaticSettings>()
    async function refresh(load: () => Promise<void>) {
        app.startLoading()
        try {
            await load()
            app.setConfig({ currency: "BDT" })
            app.setStaticConfig({ menus: ["Home"] })
        } finally {
            app.stopLoading()
        }
    }
    return { refresh, currency: app.config.currency, menus: app.staticConfig?.menus }
}
```

<div v-pre>
<div class="paragraph">
<p>Configuration patches merge top-level fields. The standard HTTP client reads
the latest API base URL unless overridden by HTTP or request settings.
Manual loading and visible HTTP requests share the displayed count.
Pair each manual start with one stop. HTTP requests already manage their count.</p>
</div>
</div>

## Local and session storage

```ts
import { browserStorage, useBrowserStorage } from "mfront"

const local = browserStorage()
local.set("language", "bn")
const language = local.get<string>("language")

function usePreferences() {
    const session = useBrowserStorage("session")
    return session.get<{ tab: string }>("preferences")
}
```

<div v-pre>
<div class="paragraph">
<p>Both APIs support <code>set</code>, <code>get</code>, <code>remove</code> and <code>clear</code>. Reads return null for
missing or inaccessible values. Writes and removals return a success flag.
The type argument does not validate existing browser data. The hook provides
stable methods and does not subscribe to storage changes. Use <code>remove(key)</code>
for a single entry. <code>clear()</code> clears the entire selected storage for this origin.
Optional <code>encodeBase64</code> and <code>decodeBase64</code> handle UTF-8 text. Base64 offers no
confidentiality.</p>
</div>
</div>

## Navigation

```ts
import { useNavigation } from "mfront"

function usePendingRoute() {
    const navigation = useNavigation()
    return { pending: navigation.state !== "idle", path: navigation.location?.pathname }
}
```

<div v-pre>
<div class="paragraph">
<p>The hook follows router transitions. Ordinary HTTP requests and lazy component
loading have separate indicators. Use <code>useRouteNav().navigate</code> to change routes.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront/blob/2f1b9eb1f2a8d42d9e3d5f3b3d83b13737715526/docs/application-services.adoc)
