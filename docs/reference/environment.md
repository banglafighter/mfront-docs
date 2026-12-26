# Read application settings

<div v-pre>
<div class="paragraph">
<p>Declare public keys in the application build config. Each app can choose
its own directory and keys. API_BASE_URL and ASSETS_BASE_URL are shared.
The following option belongs alongside <code>platforms</code> in the application config.</p>
</div>
</div>

```typescript
const settings = { publicEnvKeys: ["APPLICATION_NAME", "ENABLE_REVIEWS", "CART_LIMIT", "CATEGORIES"], }
```

<div v-pre>
<div class="paragraph">
<p>Read the injected values through the public package.</p>
</div>
</div>

```typescript
import { env, EnvKey } from "mfront"

const apiBaseUrl = env.string(EnvKey.API_BASE_URL, "/api")
const name = env.string("APPLICATION_NAME", "Bookstore")
const reviews = env.boolean("ENABLE_REVIEWS", true)
const limit = env.number("CART_LIMIT", 20)
const platform = env.app?.platform ?? "web"

function isList(value: unknown): value is string[] {
    return Array.isArray(value) && value.every(item => typeof item === "string")
}

const categories = env.json("CATEGORIES", isList, [])
```

## Choose a reader

<div v-pre>
<div class="ulist">
<ul>
<li>
<p><code>env.get(key)</code> returns a string or undefined. <code>env.has(key)</code> counts empty strings.</p>
</li>
<li>
<p><code>env.required(key)</code> rejects missing, empty or whitespace-only values.</p>
</li>
<li>
<p><code>env.string(key, fallback)</code> preserves empty strings.</p>
</li>
<li>
<p><code>env.number(key, fallback)</code> rejects blank and non-finite input.</p>
</li>
<li>
<p><code>env.boolean(key, fallback)</code> accepts true, false, 1 and 0 ignoring case and surrounding whitespace.</p>
</li>
<li>
<p><code>env.json(key, validate, fallback)</code> parses JSON and checks the result with a type guard.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Fallbacks apply only to missing values. Invalid input throws an error naming the key.
Replace <code>envValue</code> with the appropriate typed reader. Replace
<code>envAppConfig("platform", "web")</code> with <code>env.app?.platform ?? "web"</code>.
Build metadata is absent outside the Vite integration.</p>
</div>
<div class="paragraph">
<p>Use <code>createEnv({ CART_LIMIT: "0" })</code> for an independent reader in tests.
The default reader uses build-time values and does not look up arbitrary globals.
Keep secrets out of client configuration.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront-core/blob/057db6456c706559be61017a417f38dec10c1766/docs/environment.adoc)
