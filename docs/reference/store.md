# Create and share a store

<div v-pre>
<div class="paragraph">
<p>Use <code>createStore</code> for state shared by components and services. Create a store
once per application or server request. Calling it on every render loses state.
Give the returned hook a name starting with <code>use</code>.</p>
</div>
</div>

```typescript
import { createStore } from "mfront"

type Counter = { count: number; increment: () => void }

const useCounter = createStore<Counter>(set => ({
    count: 0,
    increment: () => set(state => ({ count: state.count + 1 })),
}))

function CounterLabel() {
    const count = useCounter(state => state.count)
    return String(count)
}

const unsubscribe = useCounter.subscribe(state => state.count, (current, previous) => {
    console.log(previous, current)
})
useCounter.get().increment() // 0 1
useCounter.set({ count: 5 }) // 1 5
unsubscribe()
useCounter.reset() // count is 0
```

## Read and update state

<div v-pre>
<div class="ulist">
<ul>
<li>
<p>In React, call the hook with a selector. Select a primitive or a stable reference.</p>
</li>
<li>
<p>In services, <code>get()</code> reads a snapshot. Use the initializer&#8217;s <code>get</code> inside actions
after initialization. The first state does not exist while it is being created.</p>
</li>
<li>
<p><code>set(partial)</code> and <code>set(state &#8658; partial)</code> shallowly merge updates.
Replace nested objects immutably.</p>
</li>
<li>
<p><code>subscribe(listener)</code> receives current and previous state. With a selector,
listeners receive changes to the selected value using <code>Object.is</code>.
Call the returned function to unsubscribe.</p>
</li>
<li>
<p><code>reset()</code> replaces state with the initializer&#8217;s original values, including actions.
Persistence writes the restored defaults.</p>
</li>
</ul>
</div>
</div>

## Save selected fields

```typescript
import { createStore } from "mfront"

type Preferences = { theme: string; busy: boolean }

const usePreferences = createStore<Preferences>(() => ({ theme: "light", busy: false }), {
    persist: { name: "preferences", fields: ["theme"] },
})
```

<div v-pre>
<div class="paragraph">
<p>Only the theme survives a reload. Use a unique storage name per store.
Without <code>fields</code>, all JSON-serializable data is eligible. Functions stay in memory.
Use <code>persist.storage</code> for a synchronous adapter with <code>getItem</code>, <code>setItem</code> and
<code>removeItem</code>. The default uses browser local storage when available.
Stored values are not schema-validated. Avoid sensitive data and change the
storage key when the data format changes incompatibly.</p>
</div>
<div class="paragraph">
<p>Set <code>devtools: true</code> for development inspection. Both options are off by default.
Replace <code>mmCreateStore</code> with <code>createStore</code> and <code>MStore&lt;T&gt;</code> with <code>Store&lt;T&gt;</code>.
Import these and <code>StoreInitializer</code>, <code>StoreOptions</code> and <code>StoreStorage</code> from <code>mfront</code>.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront-core/blob/057db6456c706559be61017a417f38dec10c1766/docs/store.adoc)
