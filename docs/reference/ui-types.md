# Choosing a UI type

<div v-pre>
<div class="paragraph">
<p>First decide who creates the element. If a caller passes <code>&lt;SaveButton /&gt;</code>,
it has already created an element. If it passes <code>SaveButton</code>, your component
can supply props and render it later.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 28.5714%;">
<col style="width: 42.8571%;">
<col style="width: 28.5715%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Type</th>
<th class="tableblock halign-left valign-top">When to use it</th>
<th class="tableblock halign-left valign-top">Example</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>UINode</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A slot accepts anything React can render, including empty content.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A text label or JSX</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>UIElement</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The caller supplies one element.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">An icon such as <code>&lt;span /&gt;</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>UIElementType</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Choose a tag or component to render.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>"button"</code> or <code>SaveButton</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>UIComponent&lt;P&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require a component that accepts a known props contract.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A button renderer</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>UIComponentProps&lt;T&gt;</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Derive props from a tag or existing component.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>UIComponentProps&lt;"button"&gt;</code></p></td>
</tr>
</tbody>
</table>
</div>

## Build a button and reuse its props

<div v-pre>
<div class="paragraph">
<p>Put this example in a TSX file with the React JSX transform enabled.</p>
</div>
</div>

```tsx
import type {
    UINode, UIElement, UIElementType, UIComponent, UIComponentProps
} from "mfront-core"

type SaveProps = { label: UINode; icon?: UIElement }

const SaveButton: UIComponent<SaveProps> = ({ label, icon }) => (
    <button type="submit">{icon}{label}</button>
)

const props: UIComponentProps<typeof SaveButton> = {
    label: <strong>Save student</strong>,
    icon: <span aria-hidden="true">✓</span>
}

const button: UIElement = <SaveButton {...props} />
const target: UIElementType = SaveButton
const nativeProps: UIComponentProps<"button"> = { disabled: true }
```

<div v-pre>
<div class="paragraph">
<p>The label can also be <code>"Save student"</code> or <code>null</code>. A plain string cannot
replace the icon because the icon requires an element. Use <code>typeof SaveButton</code>
when deriving props from the component value. For a built-in tag, pass
the literal type <code>"button"</code> directly.</p>
</div>
</div>

## Common mistakes

<div v-pre>
<div class="ulist">
<ul>
<li>
<p>Pass <code>SaveButton</code> to a component slot and <code>&lt;SaveButton label="Save" /&gt;</code>
to an element slot.</p>
</li>
<li>
<p>A boolean is a valid node, but React renders it as empty content.
Convert it to display text when the user needs to see the value.</p>
</li>
<li>
<p>An optional icon can be omitted. Allow <code>null</code> explicitly if callers need
to pass it as a separate state.</p>
</li>
</ul>
</div>
</div>

## Migrating from mmcore

<div v-pre>
<div class="paragraph">
<p>The five public type names are unchanged. Import them with <code>import type</code>
from <code>mfront-core</code>. Their React definitions are supplied by <code>mfront-runtime</code>.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront-core/blob/057db6456c706559be61017a417f38dec10c1766/docs/ui-types.adoc)
