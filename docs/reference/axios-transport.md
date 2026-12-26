# Execute a prepared request

<div v-pre>
<div class="paragraph">
<p>The public <code>axiosTransport</code> export implements <code>HTTPTransport</code>. A custom
implementation can replace it. This example uses the low-level API directly.</p>
</div>
</div>

```typescript
import { axiosTransport } from "mfront"

async function loadStudents(baseURL: string) {
    const result = await axiosTransport.execute({
        baseURL,
        url: "/students",
        method: "GET",
        params: { page: 1, "per-page": 25 },
        responseType: "json",
        timeout: 15000,
    })
    if (result.error) {
        throw new Error(result.error.message)
    }
    return result.body
}
```

<div v-pre>
<div class="paragraph">
<p>Use <code>responseType: "blob"</code> to receive a report and read
<code>result.headers["content-disposition"]</code> for attachment information.
The transport returns bytes. The application decides how to save them.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront/blob/2f1b9eb1f2a8d42d9e3d5f3b3d83b13737715526/docs/axios-transport.adoc)
