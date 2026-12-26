# ObjectUtil

<div v-pre>
<div class="paragraph">
<p>Use these methods for plain data records such as form values and component
props. Each transformation creates a shallow copy of own enumerable fields,
including symbols. Nested objects stay shared. Avoid passing class instances
or arrays because the copy loses their prototype.</p>
</div>
</div>

```typescript
import { ObjectUtil } from "mfront-core"

const defaults = { theme: "light", autoHide: true, timeout: 5000 }
const settings = ObjectUtil.withDefaults({ theme: undefined, autoHide: false }, defaults)
// { theme: "light", autoHide: false, timeout: 5000 }

const student = { id: 12, name: "Asha", email: null, phone: undefined }
const summary = ObjectUtil.pick(student, ["id", "name"]) // { id: 12, name: "Asha" }
const contact = ObjectUtil.omit(student, ["id", "name"]) // { email: null, phone: undefined }
const defined = ObjectUtil.removeUndefined(contact) // { email: null }
const filled = ObjectUtil.removeNullish(contact) // {}

ObjectUtil.isEmpty(filled) // true
ObjectUtil.isPlainObject(student) // true
ObjectUtil.hasOwn(student, "phone") // true
```

## Apply defaults to toast settings

<div v-pre>
<div class="paragraph">
<p>Replace <code>MMUtil.setPropsDefault(props, defaults)</code> with
<code>ObjectUtil.withDefaults(props, defaults)</code>. The argument order stays the same.
An incoming <code>undefined</code> used to overwrite a default. It now leaves the default
in place. An undefined incoming field with no default is omitted.
Explicit <code>null</code>, <code>false</code>, zero and empty strings still override defaults.</p>
</div>
<div class="paragraph">
<p>Supply a default for every optional field you need to read as required.
Keep the defaults object inferred so TypeScript knows which fields it provides.
A nested value replaces the entire matching default object.</p>
</div>
</div>

## Select, clean and inspect fields

<div v-pre>
<div class="ulist">
<ul>
<li>
<p>Use <code>pick</code> for an allowlist and <code>omit</code> to exclude named keys.</p>
</li>
<li>
<p>Use <code>removeUndefined</code> to keep explicit nulls, or <code>removeNullish</code> to drop both.</p>
</li>
<li>
<p><code>isEmpty</code> checks own enumerable fields. A field set to undefined still counts.</p>
</li>
<li>
<p><code>hasOwn</code> also finds non-enumerable properties and ignores inherited keys.</p>
</li>
<li>
<p><code>isPlainObject</code> accepts objects with the local Object prototype or a null prototype.</p>
</li>
</ul>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront-core/blob/057db6456c706559be61017a417f38dec10c1766/docs/object-util.adoc)
