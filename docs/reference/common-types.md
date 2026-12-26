# ScalarValue

<div v-pre>
<div class="paragraph">
<p>Use <code>ScalarValue</code> when a field accepts a string, number or boolean.
If a field only accepts one of those types, declare that narrower type directly.</p>
</div>
</div>

```typescript
import type { ScalarValue } from "mfront-core"

const fields = new Map<string, ScalarValue>([
    ["studentName", "Samira"],
    ["absenceCount", 0],
    ["hasScholarship", false],
    ["note", ""]
])

function displayField(key: string): string {
    const value = fields.get(key)
    return value === undefined ? "Missing" : String(value)
}
```

<div v-pre>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field</th>
<th class="tableblock halign-left valign-top">Result</th>
<th class="tableblock halign-left valign-top">Reason</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>absenceCount</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>"0"</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zero is a recorded count.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>hasScholarship</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>"false"</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The answer is explicitly negative.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>note</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>""</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">An empty string is allowed.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>grade</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>"Missing"</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The map has no entry for the key.</p></td>
</tr>
</tbody>
</table>
</div>

## Handling missing values

<div v-pre>
<div class="paragraph">
<p>A truthiness check such as <code>if (!value)</code> treats all four cases above as missing.
Check for <code>undefined</code> explicitly. If a data source uses <code>null</code> to represent
an empty field, declare <code>ScalarValue | null</code> at that boundary.
Arrays, objects and dates require their own types.</p>
</div>
</div>

## Migrating from mmcore

<div v-pre>
<div class="paragraph">
<p>Replace <code>MixType</code> with <code>ScalarValue</code> and import it from <code>mfront-core</code>.
The three accepted primitives are unchanged. MFront has no <code>MixType</code> alias.
TypeScript checks this contract at compile time. Validate untrusted input
before assigning it to a field.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront-core/blob/057db6456c706559be61017a417f38dec10c1766/docs/common-types.adoc)
