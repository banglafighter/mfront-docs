# Localization

<div v-pre>
<div class="paragraph">
<p>Register application text once during startup. Each call merges entries into the
language bundle and replaces existing values for matching keys.</p>
</div>
</div>

```ts
import { loadTranslation } from "mfront"

loadTranslation("en", { Cancel: "Cancel", "Welcome {{name}}": "Welcome {{name}}" })
loadTranslation("bn", { Cancel: "বাতিল", "Welcome {{name}}": "স্বাগতম {{name}}" })
```

## Change language in a view

<div v-pre>
<div class="paragraph">
<p>Call <code>useI18n()</code> in each view that should refresh on language changes or new
translations. Translate during rendering so the view reads the current language.</p>
</div>
</div>

```tsx
import { _t, activeLanguage, changeLanguage, useI18n } from "mfront"

function LanguageSwitch() {
    useI18n()
    const bangla = activeLanguage().split("-")[0] === "bn"
    return (
        <>
            <button onClick={() => changeLanguage(bangla ? "en" : "bn")}>
                {bangla ? "English" : "বাংলা"}
            </button>
            <p>{_t("Welcome {{name}}", { name: "Rahim" })}</p>
            <button>{_t("Cancel")}</button>
        </>
    )
}
```

## Outside a view

<div v-pre>
<div class="paragraph">
<p>Use <code>_t("Cancel")</code> in a service or callback. Invoke it when you need the text.
Strings computed earlier do not automatically change. Render translated values
as text. Interpolated strings are not sanitized HTML.</p>
</div>
</div>

## Language selection

<div v-pre>
<div class="paragraph">
<p>On first use, the browser checks the <code>lng</code> query parameter, local storage
(<code>i18nextLng</code>), browser preferences, then the HTML language. An explicit
<code>?lng=bn</code> takes precedence again on reload. Language changes update the HTML
<code>lang</code> and <code>dir</code> attributes and the saved preference when storage is available.
Missing translations fall back to English and finally the supplied key.</p>
</div>
<div class="paragraph">
<p>The translation instance is shared by users of the same runtime module.
Outside a browser it starts in English. Avoid switching this shared language
per request in a concurrent server renderer.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront/blob/2f1b9eb1f2a8d42d9e3d5f3b3d83b13737715526/docs/localization.adoc)
