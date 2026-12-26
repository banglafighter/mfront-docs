# Use the HTTP client

<div v-pre>
<div class="paragraph">
<p>Create one client per application so concurrent requests share a loading count.
Call the returned task&#8217;s <code>cancel</code> function when a view closes or a search is replaced.</p>
</div>
</div>

```typescript
import { createHTTPClient } from "mfront"

type Student = { id: number; name: string }

function studentService(baseURL: string, setLoading: (active: boolean) => void) {
    const http = createHTTPClient({ baseURL, timeout: 15000, onLoadingChange: setLoading })

    function search(search: string, render: (rows: Student[]) => void) {
        return http.call<Student[]>("/students", {
            params: { search, page: 1, "per-page": 25 },
            showLoader: false,
            onSuccess: render,
        })
    }

    function save(student: Student) {
        return http.request<Student>("/students/save", { json: student })
    }

    function upload(id: number, documents: File[]) {
        return http.request("/documents", { data: { id, documents } })
    }

    function reports() {
        return http.download(["/attendance", "/fees"], { concurrency: 2 })
    }

    return { search, save, upload, reports }
}
```

## Requests and callbacks

<div v-pre>
<div class="paragraph">
<p><code>call</code> starts a request and returns a task immediately. Use <code>onSuccess(data, result)</code>
for data, <code>onDownload(file, result)</code> for a file, <code>onError(error, result)</code> for
failures and <code>onCancel</code> for cancellation. <code>onFinally</code> runs after the callback.
Use <code>onCallbackError</code> to report thrown callback errors and unhandled request
failures. The default reporter uses the console.</p>
</div>
<div class="paragraph">
<p><code>request</code> returns a promise. Check <code>result.kind</code> for <code>data</code>, <code>error</code> or
<code>download</code>. Specify <code>params</code> for query fields. A body selects POST unless
you specify another method. Choose one body format per request. GET and HEAD
accept query parameters only.</p>
</div>
</div>

```typescript
http.call("/search", { params: { q: "MFront" } })
http.call("/save", { json: { active: true } })
http.call("/upload", { data: { photo: file } })
http.call("/message", { text: "Hello" })
http.call("/filter", { form: { tag: ["one", "two"], active: false } })
```

<div v-pre>
<div class="paragraph">
<p><code>data</code> builds multipart data or accepts an existing FormData. <code>text</code> sends
the string directly. <code>form</code> sends URL-encoded fields or URLSearchParams.
Arrays use repeated names. Null and undefined URL-encoded values are omitted.
Use <code>isAbsoluteUrl: true</code> to bypass the configured base URL. Headers and
interceptors still apply. Only send requests to trusted destinations.</p>
</div>
</div>

## Integration

<div v-pre>
<div class="paragraph">
<p>The default transport is Axios. Supply <code>transport</code> to replace it. Supply
<code>processor</code> to wrap JSON and interpret backend-specific fields such as
pagination or validation errors. Without a processor the client returns the
response body unchanged. Generic response types do not validate remote values.</p>
</div>
<div class="paragraph">
<p>Connect <code>onLoadingChange(visible, count)</code> to your loader. Use <code>showLoader: false</code>
for background work. A visible batch counts as one operation.</p>
</div>
<div class="paragraph">
<p>Set <code>download: true</code> or supply a preferred filename. A JSON response without
an attachment is processed as data. The browser decides whether to save each
file. Batch results keep input order. The completed count includes failed
requests. Supply <code>saveDownload(blob, file)</code> outside a browser or for a custom
save flow. Files are buffered in memory.</p>
</div>
</div>

## Register interceptors

<div v-pre>
<div class="paragraph">
<p>Use interceptors for shared behavior such as a language header or handling an
expired session. Keep application decisions in the consumer.</p>
</div>
</div>

```typescript
import { createHTTPClient, type HTTPInterceptor } from "mfront"

function makeClient(language: string, onUnauthorized: () => void) {
    const locale: HTTPInterceptor = {
        onRequest(request) {
            return { ...request, headers: { ...request.headers, "accept-language": language } }
        },
    }
    const session: HTTPInterceptor = {
        onError(result) {
            if (result.statusCode === 401) {
                onUnauthorized()
            }
        },
    }
    return createHTTPClient({ interceptors: [locale, session] })
}
```

<div v-pre>
<div class="paragraph">
<p>The client snapshots the list at creation. Each request, including every batch
item, runs through the same list.</p>
</div>
<div class="olist arabic">
<ol class="arabic">
<li>
<p>After body preparation, <code>onRequest</code> runs in registration order. Return a copy
to change the prepared request or return nothing to leave it unchanged.
The client retains its cancellation signal. Throwing stops dispatch and
produces an interceptor failure.</p>
</li>
<li>
<p>After processing, <code>onResponse</code> observes data or a completed download handoff.
<code>onError</code> observes failures, including preparation errors. Both run in reverse
registration order with the original URL. Cancellation skips these notifications.</p>
</li>
<li>
<p>The client waits for asynchronous hooks. Observer exceptions go to
<code>onCallbackError</code> and leave the result intact. Loading cleanup and per-call
callbacks follow. A long-running hook should honor the request signal.</p>
</li>
</ol>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront/blob/2f1b9eb1f2a8d42d9e3d5f3b3d83b13737715526/docs/http-client.adoc)
