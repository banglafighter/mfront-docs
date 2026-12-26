# mfront-docs

Versioned documentation for the public MFront libraries. The editable guides live in `docs/`, the checked-in reference snapshot in `docs/reference/` and the generated website on `gh-pages`.

## Local development

Use Node 24+ and pnpm 12.4.2. This repository owns its lockfile and can also live under `mfront-dev/mfront-dependency`.

```sh
pnpm install --frozen-lockfile
pnpm start
pnpm build
pnpm check
```

The generator reads adjacent mfront, mfront-core, mfront-runtime, mfront-config, mfront-ui and mfront-cli repositories when present. Set MFRONT_SOURCES to another parent directory to override this. A standalone clone renders its committed snapshot. Run `node scripts/sync.mjs` in a fresh clone to refresh from the six public v2-engine branches. Review generated changes before committing.

Keep usage examples in the library AsciiDoc pages and their tagged TypeScript sections. Add new topics to the VitePress sidebar. The TypeScript compiler reads public exports for the API index. The checker verifies rendered internal paths and parses TypeScript examples. Partial examples still need application context.

## Cloudflare Workers

GitHub Actions publishes the checked site to gh-pages. Keep the workflow on the default branch for scheduled runs. The daily refresh, repository_dispatch event mfront-docs and pushes to v2-engine refresh development documentation.

- `/` redirects to `/latest/`.
- `/next/` follows the current development branches.
- Until the first stable tag, latest serves the current preview. A stable release updates latest only when its numeric version is higher.
- To release, refresh, review and commit the snapshot. Tag that docs commit with vX.Y.Z and push the tag. The build uses the tagged snapshot, records library revisions and refuses to replace a numbered directory.
- Reserve `/<edition>/storybook/` for a later public Storybook build. No private components belong here.

Connect mfront.banglafighter.org to the mfront-docs Worker. Set production branch to gh-pages, root to / and disable preview builds for source branches.

Build command

```sh
test -f versions.json && test -f latest/index.html && mkdir -p public && git archive HEAD -- . ':(exclude)wrangler.json' | tar -x -C public
```

Deploy with `npx wrangler deploy`. The generated branch includes wrangler.json. Only deploy from gh-pages.

For a local layout check run `node scripts/publish.mjs next`. Output goes to the ignored site/ directory. Use a clean working directory when testing release tags.
