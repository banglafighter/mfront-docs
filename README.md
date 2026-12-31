# MFront consumer documentation

Open a terminal in the mfront-docs package. Use Node.js 24+ and pnpm 12.4.2.

```sh
pnpm install --frozen-lockfile
pnpm start
```

Use the local URL printed by VitePress. Edit `guides/home.yaml` for the landing page hero, actions and cards. The example finder comes from `guides/index.adoc`. Edit the AsciiDoc files in `guides/`. Run `pnpm generate` in another terminal to refresh the preview after editing a guide. The generator writes Markdown to `docs/` and checks TypeScript syntax. Syntax checks alone cannot establish that imports resolve or an endpoint exists.

```sh
pnpm build
pnpm preview
```

Add new pages to the sidebar in `docs/.vitepress/config.mjs`. Keep examples on the public application API. Include the import, the file where the code belongs, what to expect and any required backend response. Use fictional data.

The site works independently of the library checkouts. No deployment runs from this package. Set `DOC_BASE` to a path such as `/latest/` before building for a subdirectory.
