# MFront consumer documentation

## Run locally

Use Node.js 24+ and pnpm 12.4.2. Use the MFront workspace with `mfront-docs`, `mfront-ui-stories`, `mfront-ui-tailwind`, `mfront-ui`, `mfront`, `mfront-core`, `mfront-config` and `mfront-runtime` as sibling checkouts. Run `pnpm install` in the workspace root first. Run these commands from `mfront-docs`.

```sh
pnpm install --frozen-lockfile
pnpm start
```

In a second terminal, also in `mfront-docs`, start the open-source Storybook.

```sh
pnpm storybook
```

Open the **Storybook** link in the docs navigation or visit [localhost:6006](http://localhost:6006/). Use **Open Source → Components** to browse the examples. Choose **Button → Playground** and change the variant in Controls. The preview updates as you edit. The development server reserves port 6006 so the link stays predictable.

## Edit guides

Use the local URL printed by VitePress. Edit `guides/home.yaml` for the landing page hero, actions and cards. The example finder comes from `guides/index.adoc`. Edit the AsciiDoc files in `guides/`. Run `pnpm generate` in another terminal to refresh the preview after editing a guide. The generator writes Markdown to `docs/` and checks TypeScript syntax. Syntax checks alone cannot establish that imports resolve or an endpoint exists.

## Build and preview both sites

```sh
pnpm build
pnpm preview
```

Add new pages to the sidebar in `docs/.vitepress/config.mjs`. Keep examples on the public application API. Include the import, the file where the code belongs, what to expect and any required backend response. Use fictional data.

The build creates one output directory, `docs/.vitepress/dist`. VitePress builds first and clears that directory. Storybook then writes to its `storybook/` subdirectory. Run `pnpm build:storybook` to refresh only the stories. Set `DOC_BASE` to a path such as `/latest/` for both build and preview when testing a versioned site.

The local `link:../mfront-ui-stories` dependency reads the sibling checkout directly. A build server needs the same workspace layout and dependencies. Pin matching revisions for releases. No deployment runs from this package.

## Static knowledge index

`pnpm generate` writes `docs/public/knowledge.json` from the same AsciiDoc guides as the website. Both `pnpm start` and `pnpm build` run generation. VitePress copies the JSON to the site root alongside its independent local search assets. Never edit generated JSON by hand.

In the browser console on the documentation homepage, try this example to find an HTTP GET example with query parameters.

```js
const indexUrl = new URL("./knowledge.json", location.href)
const response = await fetch(indexUrl)
if (!response.ok) throw new Error("Cannot load the knowledge index")
const { sections } = await response.json()
const match = sections.find(section =>
    section.symbols.includes("HTTPClient.get") &&
    section.keywords.includes("query")
)
if (match) {
    console.log(match.title, new URL(match.url, indexUrl).href)
    console.log(match.examples[0]?.code)
}
```

The top-level `schemaVersion` describes the data format. Each section contains its ID, guide title, heading, description, relative URL, detected symbols, keywords and examples with language and code. Resolve section links relative to the index URL to keep requests within a deployed version such as `/latest/`. Fetch that version's index when switching versions.

Symbols and keywords help locate examples. They are derived from the text and sample code, not a complete API inventory. Treat code as display text. The file is public and contains no chat service or model credentials.
