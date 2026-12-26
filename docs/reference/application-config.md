# Define application settings

<div v-pre>
<div class="paragraph">
<p>Each application owns its settings and defaults. Import these contracts from
<code>mfront</code>. They add no runtime validation or default values.</p>
</div>
</div>

## Share framework fields

<div v-pre>
<div class="paragraph">
<p>Use <code>MConfig</code> when a class provides one or more framework fields. The optional
strings are <code>apiBaseUrl</code>, <code>assetsBaseUrl</code> and <code>defaultTitle</code>. The two optional
numbers are <code>mobileBreakpoint</code> and <code>desktopBreakpoint</code>.</p>
</div>
</div>

```typescript
import { env, EnvKey, type MConfig } from "mfront"

class AppConfig implements MConfig {
    apiBaseUrl = env.string(EnvKey.API_BASE_URL, "/api")
    currency = "BDT"
}

const settings = new AppConfig()
const currency = settings.currency // "BDT"
```

<div v-pre>
<div class="paragraph">
<p>Keep the concrete class type when passing settings between modules. Annotating
<code>settings</code> as just <code>MConfig</code> would hide the application&#8217;s <code>currency</code> property.</p>
</div>
</div>

## Keep custom settings and static data typed

<div v-pre>
<div class="paragraph">
<p>Use <code>MAppConfig&lt;T&gt;</code> for an application with its own settings. It preserves
required fields from <code>T</code> and accepts optional framework fields. You can also
pass a shared business contract as <code>T</code>. No premium dependency is required.</p>
</div>
</div>

```typescript
import type { MAppConfig, MStaticConfig } from "mfront"

type CalculatorSettings = { decimalPlaces: number; enableHistory: boolean }

const config: MAppConfig<CalculatorSettings> = {
    decimalPlaces: 2,
    enableHistory: false,
}

const title = config.defaultTitle ?? "Calculator" // "Calculator"

type CalculatorData = { operators: readonly string[] }
const data: MStaticConfig<CalculatorData> = { operators: ["+", "-"] }
```

<div v-pre>
<div class="paragraph">
<p>Use <code>MStaticConfig&lt;T&gt;</code> for the application&#8217;s static data shape. It makes
top-level properties readonly at compile time. Declare nested arrays or
objects readonly separately when needed. Values are not frozen at runtime.</p>
</div>
<div class="paragraph">
<p>When migrating from earlier MFront, supply the actual static data type instead of
relying on predefined <code>staticNav</code> or <code>otherData</code> fields. Replace the empty
<code>MConfigDefault</code> class with application defaults or an empty settings object.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront-core/blob/057db6456c706559be61017a417f38dec10c1766/docs/application-config.adoc)
