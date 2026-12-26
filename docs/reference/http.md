# HTTP contracts

<div v-pre>
<div class="paragraph">
<p>The public package exports types for application code and integration adapters.
These examples take an injected client. Applications can create one with
<code>createHTTPClient</code> from <code>mfront</code>.</p>
</div>
</div>

```typescript
import type { HTTPClient } from "mfront"

type Student = { id: number; name: string }

function loadPage(http: HTTPClient, page: number, render: (rows: Student[], total: number) => void) {
    return http.call<Student[]>("/students", {
        params: { page, "per-page": 25, "sort-field": "name", "sort-order": "asc" },
        onSuccess: (rows, result) => {
            render(rows, result.pagination?.total ?? rows.length)
        },
    })
}

async function loadDetails(http: HTTPClient, id: number) {
    const result = await http.request<Student>("/students/" + id)
    if (result.kind === "data") {
        return result.data
    }
}
```

## Choose a request

<div v-pre>
<div class="paragraph">
<p>Use <code>call</code> in synchronous handlers. It returns a task with a detachable
<code>cancel</code> function. Use <code>request</code> to await a result. Inspect <code>kind</code> to distinguish
data, a download and a failure. Keep the full result for pagination, headers,
server messages and field errors.</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>params</code> carries query fields and defaults to GET when there is no body.</p>
</li>
<li>
<p><code>json</code> supplies a JSON body. <code>data</code> supplies form fields or a prepared FormData.
Each defaults to POST. An explicit method overrides the default.</p>
</li>
<li>
<p>Only one body format is allowed. Preserve repeated files and existing FormData.</p>
</li>
<li>
<p><code>download: true</code> accepts an attachment or a JSON response. A string supplies
a preferred filename. A download result indicates handoff to the browser.</p>
</li>
<li>
<p><code>download(files, options)</code> describes a batch with per-request results.</p>
</li>
<li>
<p><code>showLoader</code> defaults to true. Background requests can opt out with false.
Visible requests must balance their loading count once, including cancellation.</p>
</li>
<li>
<p>Treat cancellation as a distinct callback and run final cleanup once.
Progress percentages may be unavailable when the total size is unknown.</p>
</li>
</ul>
</div>
</div>

## Connect a backend

<div v-pre>
<div class="paragraph">
<p>The client applies the processor before encoding a request. Its optional
<code>prepare</code> method can wrap JSON for a particular backend. Pass query values
and prepared body separately to <code>HTTPTransport.execute</code>. Return status,
headers and body for HTTP failures too. For a network failure without an
HTTP response, use status zero and a classified error.</p>
</div>
<div class="paragraph">
<p>The client handles file attachments separately. For other responses,
<code>HTTPProcessor.process</code> maps the result to data or a failure, including
business failures returned with HTTP 200. Keep validation errors and
pagination available to the caller. A result type parameter does not validate
remote data. Validate untrusted responses before using them.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront-core/blob/057db6456c706559be61017a417f38dec10c1766/docs/http.adoc)
