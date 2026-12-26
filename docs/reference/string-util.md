# StringUtil

<div v-pre>
<div class="paragraph">
<p>Use these static methods to convert field names, validate optional text and
shorten labels. Import the class once and call the methods directly.</p>
</div>
</div>

```typescript
import { StringUtil } from "mfront-core"

const position = StringUtil.camelToKebab("topRight") // "top-right"
const positionKey = StringUtil.kebabToCamel("top-right") // "topRight"
const column = StringUtil.camelToSnake("studentId") // "student_id"
const field = StringUtil.snakeToCamel("student_id") // "studentId"
const heading = StringUtil.toHumanReadable("studentFirstName") // "Student First Name"
const title = StringUtil.toHumanReadable("exam_result.status") // "Exam Result Status"
const label = StringUtil.capitalize("student ID") // "Student ID"
const missing = StringUtil.isBlank("   ") // true
const preview = StringUtil.truncate("Hello World", 6) // "Hello…"
```

## Convert identifiers

<div v-pre>
<div class="paragraph">
<p>Replace <code>MMUtil.camelToKebab(positionType)</code> with
<code>StringUtil.camelToKebab(positionType)</code>. Existing toast positions keep their
CSS names. Both camel-case splitters preserve the earlier MFront rules for ASCII
letters and digits. For example, <code>field12Name</code> becomes <code>field-12-name</code>.</p>
</div>
<div class="paragraph">
<p>Case conversion can lose information. <code>userID</code> becomes <code>user-id</code> and converts
back to <code>userId</code>. The reverse helpers remove the specified separator before
an ASCII letter or digit and uppercase that character. Use lowercase input
such as <code>student_id</code> for predictable camel case.</p>
</div>
</div>

## Turn a field name into a label

<div v-pre>
<div class="paragraph">
<p>Use <code>toHumanReadable</code> for headings and form labels. It splits camelCase,
PascalCase and digit boundaries, then treats spaces, underscores, hyphens
and dots as word separators. Repeated separators collapse into one space.</p>
</div>
<div class="paragraph">
<p>Mixed-case identifiers preserve uppercase runs, so HTTPServerURL becomes
HTTP Server URL. Fully uppercase multiword input becomes title case,
so STUDENT_ID becomes Student Id. Use a custom label when a field needs
specific acronym spelling. Keep the original identifier for data access.</p>
</div>
</div>

## Check and display text

<div v-pre>
<div class="ulist">
<ul>
<li>
<p><code>isBlank</code> accepts null, undefined, empty strings and whitespace as blank.
The string <code>"0"</code> is a value.</p>
</li>
<li>
<p><code>capitalize</code> uppercases the first Unicode code point and preserves the rest.</p>
</li>
<li>
<p><code>truncate</code> counts grapheme clusters using <code>Intl.Segmenter</code>. The limit includes
the ellipsis. A limit of zero returns an empty string. Text that fits stays
unchanged. Negative or non-safe-integer limits throw <code>RangeError</code>.</p>
</li>
</ul>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront-core/blob/057db6456c706559be61017a417f38dec10c1766/docs/string-util.adoc)
