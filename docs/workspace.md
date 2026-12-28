# Workspace and Vite

See [How mfront-config works](./reference/mfront-config) to trace a setting from the build configuration to the browser.

Keep the UI package inside `application/starter/ui`. Place shared libraries under `mfront-dependency/*`. The workspace also discovers `dependency/*/ui` and `mweb-dependency/*/ui`. The root pnpm hook loads the dependency catalog from `mfront-config/catalog.mjs`.

## Package dependencies

Use `workspace:*` for MFront libraries and `catalog:` for shared third-party versions. The starter needs `mfront`, `mfront-ui`, React and React DOM. Development dependencies include `mfront-config`, Vite, TypeScript, Tailwind CSS and the Node and React types.

## mfront.config.ts

```ts
import { defineConfig } from "mfront-config"

export default defineConfig({
    name: "starter",
    open: true,
    platforms: { web: { port: 1204, buildDir: "dist" } },
    publicEnvKeys: ["APPLICATION_NAME"],
})
```

## vite.config.ts

```ts
import { createViteConfig } from "mfront-config/vite"
import config from "./mfront.config.ts"

export default createViteConfig({ ...config, root: import.meta.dirname })
```

## tsconfig.json

```json
{
  "extends": "mfront-config/tsconfig.browser.json",
  "compilerOptions": {
    "allowImportingTsExtensions": true,
    "types": ["react", "react-dom", "vite/client", "node"]
  },
  "include": ["src", "*.config.ts"]
}
```

Use `vite` for start and `tsc -p tsconfig.json && vite build` for build. The default environment folder resolves to `../../../uienv` from the application root. Use `vite --mode web:staging` to select staging. A configured PORT overrides the default. Only expose public values. See [environment settings](./reference/environment).
