# Run the starter

Use Node.js 24 or later and pnpm 12.4.2. The new application generator is available in the **local CLI preview**. The published `mfront-cli@0.0.2-alpha.2` only supports `setup`. If `mfcli create --help` is unavailable, [prepare the local CLI](./cli#prepare-the-local-cli) first.

## Create an application

For local review, run `mfcli create my-app --skip-install`. The full workflow below requires compatible `next` releases of `mfront` and `mfront-ui`, which are pending.

Open a terminal in the parent folder where you want a new project. Choose a folder name that does not already exist.

```sh
mfcli create my-app
cd my-app
pnpm start
```

The CLI copies the starter and runs `pnpm install`. Vite opens the app in your browser. Look for **Welcome to MFront** and **Your application is running.** The second line comes from a request to `/welcome.json`.

Edit `application/starter/ui/src/features/landing/welcome-page.tsx` to change the page. See [the generated project](./cli#generated-project) for the layout, routes and configuration files.

## Run the framework workspace

Contributors who want to work on MFront itself can run the starter from the open-source `v2-engine` workspace. This separate workflow requires Git.

```sh
git clone --branch v2-engine https://github.com/banglafighter/mfront-dev.git
cd mfront-dev
```

Inspect `mfsm.yml` before running setup. With [mfcli](./cli) installed, run `mfcli setup --dry-run`, then `mfcli setup`. Without a global CLI, clone the repositories listed in the manifest into the specified directories on the specified branch. Install from the workspace root once all sibling packages are present. The shared catalog requires `mfront-dependency/mfront-config`.

```sh
pnpm install
pnpm start
```

Vite opens the starter in your browser. The default port is 1204. Use the URL in your terminal if the port changes. Stop the server with Ctrl+C before starting the same project again.

## Mount a page

In a configured UI package with a `root` element, this complete `src/main.tsx` example registers a page and a layout. The layout uses native HTML.

```tsx
import { DefaultAdapter, MFront, MRoute } from "mfront"
import { PageSlot } from "mfront-ui"

function Layout() {
    return <main><PageSlot /></main>
}

function Home() {
    return <h1>Welcome to MFront</h1>
}

class AppRoute extends MRoute {
    override setPublicLayout() {
        return Layout
    }

    override registerRoute(route: MRoute) {
        route.addPublicRoute({ url: "/", title: "Welcome", component: Home })
    }
}

const app = MFront.boot({
    viewHolder: document.getElementById("root"),
    registry: {
        config: { defaultTitle: "Starter" },
        route: new AppRoute(),
        adapter: new DefaultAdapter(),
    },
})
```

Expect **Welcome to MFront** in the page and **Welcome** in the browser tab. Keep the returned handle to access `app.context`, `app.httpClient` and `app.unmount()`.

## Verify a build

Run `pnpm typecheck` and `pnpm build` at the root. Serve the starter's `dist` directory with an HTML fallback for client routes. If a refreshed route returns a server 404, check the host's fallback before changing the router.
