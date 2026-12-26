# How mfront-config works

<div v-pre>
<div class="paragraph">
<p>When you run <code>pnpm start</code>, the starter opens on port 1204. To change the port, edit the application&#8217;s <code>mfront.config.ts</code>. To change where the browser sends API requests, edit the environment file. To change what happens when that URL is missing, edit the application&#8217;s <code>src/config/app-config.ts</code>.</p>
</div>
<div class="paragraph">
<p>This guide follows the web starter in the MFront development workspace. All application paths are relative to <code>application/starter/ui/</code> unless marked as workspace paths.</p>
</div>
</div>

## Where to make a change

<div v-pre>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Task</th>
<th class="tableblock halign-left valign-top">File or setting</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Choose a port, output folder or asset base path</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application <code>mfront.config.ts</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open the browser automatically</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set <code>open</code> in <code>mfront.config.ts</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Share a public value with browser code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Declare its name in <code>publicEnvKeys</code> and supply the value in the environment</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Change the API endpoint for staging</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workspace <code>uienv/.env.staging</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set application defaults</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application <code>src/config/app-config.ts</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Change which files TypeScript checks</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application <code>tsconfig.json</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Change shared compiler rules</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Library <code>typescript/tsconfig.*.json</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Change platform or mode parsing</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Library <code>src/index.ts</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Change the Vite plugins or build defaults</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Library <code>src/vite.ts</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Change workspace dependency versions</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Library <code>catalog.mjs</code> or the workspace catalog</p></td>
</tr>
</tbody>
</table>
</div>

## Run the starter and build the site

```text
Workspace package.json
  -> starter package.json
     -> vite (start) or TypeScript check followed by vite build
        -> vite.config.ts imports mfront.config.ts
        -> createViteConfig() selects the platform and environment
        -> Vite starts the server or writes the output directory
        -> browser code reads public values through env from mfront
```

<div v-pre>
<div class="paragraph">
<p>Run these commands from the root of an existing development workspace with Node.js 24 or later and pnpm 12.4.2.</p>
</div>
</div>

```sh
pnpm install
pnpm start
```

<div v-pre>
<div class="paragraph">
<p>Open the URL printed by Vite. Stop the server with Ctrl+C. Run <code>pnpm build</code> from the same folder to type-check the starter and build the web application. The starter writes to <code>application/starter/ui/dist/</code> by default.</p>
</div>
</div>

## Configure the application

### Describe the platform

<div v-pre>
<div class="paragraph">
<p>In <code>mfront.config.ts</code>, use <code>defineConfig</code> for editor completion and TypeScript checking. It returns the supplied object unchanged. The following example adds an optional public title to the starter.</p>
</div>
</div>

```typescript
import { defineConfig } from "mfront-config"

export default defineConfig({
    name: "starter",
    open: true,
    platforms: {
        web: { port: 1204, buildDir: "dist" }
    },
    publicEnvKeys: ["APP_TITLE"]
})
```

<div v-pre>
<div class="paragraph">
<p>The configuration contract requires <code>name</code> and a web platform. Each platform has a numeric <code>port</code> and a <code>buildDir</code>. The mobile platform is optional. The Vite factory does not use the application name or the optional Capacitor metadata to create a native project.</p>
</div>
</div>

### Connect the configuration to Vite

<div v-pre>
<div class="paragraph">
<p>Vite loads <code>vite.config.ts</code>. This file imports the application settings explicitly and supplies the UI package directory as the root.</p>
</div>
</div>

```typescript
import { createViteConfig } from "mfront-config/vite"
import config from "./mfront.config.ts"

export default createViteConfig({ ...config, root: import.meta.dirname })
```

<div v-pre>
<div class="paragraph">
<p>The factory resolves <code>envDir</code> relative to this root. Its default of <code>../../../uienv</code> reaches the workspace root from <code>application/starter/ui</code>. If your UI directory moves, adjust <code>envDir</code> accordingly.</p>
</div>
<div class="paragraph">
<p>The factory enables React and Tailwind CSS, deduplicates React and React DOM, and defaults <code>base</code> to <code>/</code>. For a site served under a subdirectory, set the asset base path, for example <code>base: "/portal/"</code>. Configure the router&#8217;s basename separately when needed.</p>
</div>
<div class="paragraph">
<p>Builds split CSS, disable source maps and use a chunk warning threshold of 1000 kB. The selected platform controls the output folder.</p>
</div>
</div>

## Select an environment

<div v-pre>
<div class="paragraph">
<p>The <code>parseAppConfig</code> function in <code>src/index.ts</code> receives the Vite mode, command and configured platforms. A bare environment selects web. A platform alone uses development for serving and production for building.</p>
</div>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 16.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Command from the UI package</th>
<th class="tableblock halign-left valign-top">Platform</th>
<th class="tableblock halign-left valign-top">Environment</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>pnpm exec vite</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">web</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">development</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>pnpm exec vite build</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">web</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">production</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>pnpm exec vite --mode staging</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">web</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">staging</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>pnpm exec vite build --mode web:staging</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">web</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">staging</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>pnpm exec vite --mode mobile</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mobile</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">development</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>pnpm exec vite build --mode mobile:production</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mobile</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">production</p></td>
</tr>
</tbody>
</table>
<div class="paragraph">
<p>The last two commands require <code>platforms.mobile</code>. The web starter omits it. An unknown platform in a two-part mode, a missing platform configuration, an empty environment or the reserved environment name <code>local</code> stops configuration. Environment names accept letters, digits, underscores and hyphens.</p>
</div>
<div class="paragraph">
<p>Direct Vite commands skip the starter&#8217;s separate TypeScript check. Use <code>pnpm typecheck</code> before a custom build.</p>
</div>
</div>

## Trace an API URL into the browser

<div v-pre>
<div class="paragraph">
<p>Create the optional workspace file <code>uienv/.env.staging</code> to try the following example. Use the application configuration above so that <code>APP_TITLE</code> is allowed.</p>
</div>
</div>

```ini
API_BASE_URL=https://api.example.com
APP_TITLE=Starter Preview
PORT=1300
```

<div v-pre>
<div class="paragraph">
<p>From the UI package run <code>pnpm exec vite --mode staging</code>.</p>
</div>
<div class="olist arabic">
<ol class="arabic">
<li>
<p>The mode selects web and the staging environment.</p>
</li>
<li>
<p>The Vite factory calls <code>loadEnv</code> for that environment. It selects exact public keys from the result. The shared keys are <code>API_BASE_URL</code> and <code>ASSETS_BASE_URL</code>. This application also allows <code>APP_TITLE</code>.</p>
</li>
<li>
<p>The server requests port 1300. The port must be an integer from 1 through 65535. Use the terminal URL to see the actual listening port.</p>
</li>
<li>
<p>Vite injects the selected strings and platform metadata into <code>__APP_ENV__</code>. The factory disables automatic environment exposure through Vite&#8217;s usual prefix mechanism.</p>
</li>
<li>
<p>The environment reader in <code>mfront-core/src/config/environment.ts</code> wraps those values. Application code imports <code>env</code> and <code>EnvKey</code> from <code>mfront</code>.</p>
</li>
</ol>
</div>
<div class="paragraph">
<p>In <code>src/config/app-config.ts</code>, read the values and choose defaults for missing settings.</p>
</div>
</div>

```typescript
import { env, EnvKey, type MConfig } from "mfront"

export default class AppConfig implements MConfig {
    defaultTitle = env.string("APP_TITLE", "Starter")
    apiBaseUrl = env.string(EnvKey.API_BASE_URL, "/")
}
```

<div v-pre>
<div class="paragraph">
<p>With the staging file, the title reads “Starter Preview” and the API base URL reads <code><a href="https://api.example.com" class="bare">https://api.example.com</a></code>. Without those values the defaults are “Starter” and <code>/</code>.</p>
</div>
<div class="paragraph">
<p><strong>Public values are visible in the browser.</strong> Keep credentials, private tokens and signing keys out of these settings. Restart the development server after changing environment files. Rebuild and redeploy to change values in a compiled site.</p>
</div>
</div>

### Diagnose unexpected values

<div v-pre>
<div class="ulist">
<ul>
<li>
<p>A missing application key usually means it was absent from <code>publicEnvKeys</code>, the selected environment file, or both. Check the resolved directory as well.</p>
</li>
<li>
<p><code>PORT</code> is a server override. The port inside <code>__APP_CONFIG__</code> records the platform&#8217;s configured port, so this example still reports 1204 in that metadata.</p>
</li>
<li>
<p>The factory reserves <code>PORT</code>, <code>__APP_CONFIG__</code> and <code>__proto__</code>. Use a letter or underscore first in a custom key, followed by letters, digits or underscores.</p>
</li>
</ul>
</div>
</div>

## Share TypeScript settings

<div v-pre>
<div class="paragraph">
<p>The starter uses a single <code>tsconfig.json</code> for application files and build configuration.</p>
</div>
</div>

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

<div v-pre>
<div class="ulist">
<ul>
<li>
<p><code>tsconfig.base.json</code> provides strict checking, ES2022, ES modules, bundler resolution and type checking without output.</p>
</li>
<li>
<p><code>tsconfig.browser.json</code> extends the base with JSX, browser APIs and React types.</p>
</li>
<li>
<p><code>tsconfig.node.json</code> extends the base with Node types and TypeScript extension imports for tooling.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>The starter adds Node types for configuration files. A package can override its own compiler options without changing the shared presets.</p>
</div>
</div>

## How the development workspace resolves versions

<div v-pre>
<div class="paragraph">
<p>During installation, the workspace&#8217;s <code>.pnpmfile.mjs</code> imports <code>mfront-dependency/mfront-config/catalog.mjs</code>. Its <code>updateConfig</code> hook merges shared versions into the default catalog. Workspace entries take precedence. For example, a package declaring <code>"react": "catalog:"</code> receives the workspace&#8217;s React version range.</p>
</div>
<div class="paragraph">
<p>This hook needs the library checkout before installation. The package&#8217;s distribution file list omits <code>catalog.mjs</code>. A standalone application using compiled packages should supply its own dependency versions or workspace catalog and avoid the checkout-specific hook.</p>
</div>
</div>

## Build the configuration library itself

<div v-pre>
<div class="paragraph">
<p>Run the following commands inside <code>mfront-config</code> when maintaining the library.</p>
</div>
</div>

```sh
pnpm typecheck
pnpm test
pnpm pack
```

<div v-pre>
<div class="paragraph">
<p>The checkout exposes <code>src/index.ts</code> and <code>src/vite.ts</code> directly. The library&#8217;s own <code>tsconfig.json</code> configures editor support. Its <code>tsconfig.build.json</code> enables NodeNext resolution, emits JavaScript and declarations into <code>dist/</code>, and rewrites relative TypeScript import extensions.</p>
</div>
<div class="paragraph">
<p>The test script runs configuration tests and builds the library. Packing runs the build again through <code>prepack</code>. The package&#8217;s <code>publishConfig</code> maps the main entry and the Vite entry to compiled files for pnpm packaging. The shared TypeScript presets remain JSON files. Inspect the archive before releasing to confirm the exported paths exist.</p>
</div>
</div>

[Guide source](https://github.com/banglafighter/mfront-config/blob/a81faccedcc791a1a1a08e37ff3d1e04f2473bc9/docs/mfront-config.adoc)
