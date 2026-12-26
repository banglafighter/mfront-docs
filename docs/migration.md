# Updating existing projects

| Existing use | MFront equivalent |
| --- | --- |
| MMUtil.camelToKebab | StringUtil.camelToKebab |
| MMUtil.setPropsDefault | ObjectUtil.withDefaults |
| MixType | ScalarValue |
| mmCreateStore | createStore |
| UIFragment and uiCloneElement | Fragment and cloneElement |
| envValue and envAppConfig | env.get, typed readers and env.app |
| PageSlot and loadPage | Import from mfront-ui |
| useAppContext.get() | Keep the boot handle and read app.context.get() |
| AxiosHTTPClient | createHTTPClient with axiosTransport |

## Behavior to check

- Undefined inputs preserve defaults in `ObjectUtil.withDefaults`.
- Declare public environment names explicitly. Global variables are no longer a general fallback.
- Use `params` for a query and one of `json`, `data`, `text` or `form` for the body. Read the [request guide](./reference/http-client).
- Unknown layout names and duplicate route URLs raise errors. Move the router base path into boot options.
- Storage now uses UTF-8 for Base64. Legacy Latin-1 values can fail decoding. Recreate disposable preferences or convert important data before switching.
- Keep `_t()` for translated strings. Call `useI18n()` inside views that should update automatically.

Test navigation, reload, error recovery and language switching before moving production traffic.
