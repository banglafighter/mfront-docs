# Register an application adapter

<div v-pre>
<div class="paragraph">
<p>Create a registration once at application startup, outside React rendering.
For server rendering, create a fresh registration for each request. A basic
application can call <code>registerAdapter()</code> to get a default client.</p>
</div>
</div>

```typescript
import { createElement, MAdapter, MFrontAdapterProvider, registerAdapter, useHTTPClient, useLoadingCount } from "mfront"

function Loader() {
    return useLoadingCount() > 0 ? createElement("span", { role: "status" }, "Loading") : null
}

class AppAdapter extends MAdapter {
    override setCentralUI() {
        return createElement(Loader)
    }
}

function StudentPage() {
    const http = useHTTPClient()
    function load() {
        http.call("/students", { onSuccess: rows => { console.log(rows) } })
    }
    return createElement("button", { onClick: load }, "Load students")
}

function createApplication() {
    const adapter = registerAdapter({
        config: { apiBaseUrl: "/api" },
        adapter: new AppAdapter(),
        http: { timeout: 15000 },
    })
    const root = createElement(MFrontAdapterProvider, { adapter }, createElement(StudentPage))
    return { root, http: adapter.httpClient }
}
```

<div v-pre>
<div class="paragraph">
<p>Mount the returned root using the application&#8217;s renderer. Services receive
the same client through <code>adapter.httpClient</code>. React components call
<code>useHTTPClient()</code> under the nearest <code>MFrontAdapterProvider</code>. A missing provider
throws <code>MFrontException</code>.</p>
</div>
</div>

## Customize an application

<div v-pre>
<div class="ulist">
<ul>
<li>
<p><code>http.baseURL</code> takes precedence over <code>config.apiBaseUrl</code>. Individual requests
can override the base URL. Supply a transport, processor or interceptors
under <code>http</code> to customize the standard client.</p>
</li>
<li>
<p>Override <code>setHTTPClient(options)</code> to replace the whole client. Forward
<code>options.onLoadingChange</code> from the replacement if you want the shared loader.</p>
</li>
<li>
<p><code>useLoadingCount()</code> tracks concurrent visible requests for this registration.
Use <code>showLoader: false</code> for background work. Outside React, call
<code>getLoadingCount()</code> and <code>subscribeLoading(listener)</code> on the registration.
The subscription returns a cleanup function.</p>
</li>
<li>
<p><code>setCentralUI()</code> returns an element rendered beside the application under
the same provider. <code>setSuspense()</code> optionally supplies a Suspense fallback.
Return elements from these methods and call hooks inside their components.</p>
</li>
<li>
<p><code>setUIAdapter()</code> supplies optional application UI data. The registration
preserves the adapter&#8217;s generic data type. The shared <code>useMFrontAdapter()</code>
exposes it as unknown until a consumer narrows it.</p>
</li>
</ul>
</div>
</div>

## Initialize a view and cancel pending requests

<div v-pre>
<div class="paragraph">
<p>Use <code>useViewHTTPClient()</code> for work owned by a mounted view. Pass a record ID
when navigation reuses the same component. A changed ID creates a new client
for the view and cancels pending work from the previous ID.</p>
</div>
</div>

```tsx
import { useEffect, useState, useViewHTTPClient } from "mfront"

function StudentDetails({ id }: { id: string }) {
    const http = useViewHTTPClient(id)
    const [name, setName] = useState("")

    useEffect(() => {
        setName("")
        http.call<{ name: string }>("/students/" + id, {
            onSuccess: student => setName(student.name),
            onError: () => setName("Could not load student"),
        })
    }, [http, id])

    return <h1>{name}</h1>
}
```

<div v-pre>
<div class="paragraph">
<p>The hook cancels pending <code>call</code>, <code>request</code> and <code>download</code> work on cleanup.
Callbacks can use <code>onCancel</code> and <code>onFinally</code>. Awaited requests return a
<code>cancelled</code> error result. Custom clients must honor the supplied AbortSignal.
Return a cleanup function from <code>useEffect</code> for timers and subscriptions.
Use <code>useHTTPClient()</code> for work that should continue after navigation.
Cancelling a request cannot undo changes already made on the server.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront/blob/2f1b9eb1f2a8d42d9e3d5f3b3d83b13737715526/docs/application-adapter.adoc)
