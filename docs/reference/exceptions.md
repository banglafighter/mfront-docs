# MFrontException

<div v-pre>
<div class="paragraph">
<p>Use <code>MFrontException</code> when an operation cannot continue and the caller needs a
message, structured details or the original failure. For example, a form can
identify the field to highlight without parsing a human-readable message.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">API</th>
<th class="tableblock halign-left valign-top">Behavior</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>new MFrontException&lt;T&gt;(message?, options?)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Creates a native error with the name <code>MFrontException</code>. The default detail type is <code>unknown</code>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>errorDetails</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optional application-specific information of type <code>T</code>. It starts as <code>undefined</code>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>setErrorDetails(details)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Updates the same error and returns it, preserving its subclass.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>cause</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The original failure passed through the native error options.</p></td>
</tr>
</tbody>
</table>
</div>

## Create, wrap and specialize errors

```typescript
import { MFrontException } from "mfront-core"

// Throw a simple error when a required service is missing.
function requireClient<T>(client: T | undefined): T {
    if (client === undefined) {
        throw new MFrontException("HTTP client is missing")
    }
    return client
}

// Attach structured details that a form can use to highlight a field.
type ValidationDetails = { field: string; reason: string }

const invalidEmail = new MFrontException<ValidationDetails>("Validation failed")
    .setErrorDetails({ field: "email", reason: "Invalid email address" })

const field = invalidEmail.errorDetails?.field

// Preserve the original error when adding context.
function parseSettings(json: string): unknown {
    try {
        return JSON.parse(json)
    } catch (cause) {
        throw new MFrontException("Cannot parse settings", { cause })
    }
}

// Use a subclass when callers need to distinguish validation failures.
class ValidationException extends MFrontException<ValidationDetails> {
    override name = "ValidationException"
}

const missingName = new ValidationException("Validation failed")
    .setErrorDetails({ field: "name", reason: "Required" })
```

## Handle an unknown failure

<div v-pre>
<div class="paragraph">
<p>The generic type is erased at runtime. Checking <code>instanceof MFrontException</code>
identifies the error class but does not validate its details. Check the field
before using it, and propagate errors the handler cannot process.</p>
</div>
</div>

```typescript
import { MFrontException } from "mfront-core"

function fieldToHighlight(error: unknown): string {
    if (error instanceof MFrontException) {
        const details: unknown = error.errorDetails
        if (details && typeof details === "object" && "field" in details && typeof details.field === "string") {
            return details.field
        }
    }
    throw error
}

const failure = new MFrontException<{ field: string }>("Required")
    .setErrorDetails({ field: "studentName" })

const field = fieldToHighlight(failure) // "studentName"
```

<div v-pre>
<div class="paragraph">
<p>Keep field metadata in <code>errorDetails</code> and the underlying failure in <code>cause</code>.
Do not put passwords, tokens or raw student records into exception details.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront-core/blob/057db6456c706559be61017a417f38dec10c1766/docs/exceptions.adoc)
