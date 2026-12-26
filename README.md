# mfront-docs

Versioned documentation for the public MFront libraries. The editable guides live in `docs/`, the checked-in reference snapshot in `docs/reference/` and the generated website on `gh-pages`.

## Quick start

Open PowerShell in any folder. Use the path below for the Windows MFront workspace, or adjust it to your own checkout. Run all documentation commands from **mfront-docs**.

```powershell
Set-Location 'D:\v2-dev\mfront-dev\mfront-dependency\mfront-docs'
pnpm install --frozen-lockfile
pnpm generate
pnpm start
```

Open the local URL printed in the terminal. Press **Ctrl+C** to stop the preview, then run these in the same PowerShell window:

```powershell
pnpm build
pnpm check
```

For everyday previews, run just `pnpm start` from this folder. It runs `pnpm generate` automatically. Use `pnpm generate` on its own to collect the library reference without starting a server.

## Collect and publish library documentation

For example, to update the StringUtil guide, edit `mfront-core/docs/string-util.adoc` and its tagged example in `mfront-core/src/utils/string-util.ts`. Commit and push those changes to the library's `v2-engine` branch first. Then follow the steps below in `mfront-docs`.

### 1. Choose the source

| Edit here | Generated under `docs/reference/` |
| --- | --- |
| `mfront/docs/*.adoc` and `mfront-core/docs/*.adoc` | One Markdown page per guide |
| `mfront-ui/README.md` | `ui.md` |
| Public exports in `mfront`, `mfront-ui`, `mfront-core` and `mfront-config` (including `src/vite.ts` in config) | `api.md` |
| Git revisions of all six repositories, including `mfront-cli` and `mfront-runtime` | `sources.md` |

Keep hand-written site guides in `mfront-docs/docs/` outside `reference/`. Regeneration overwrites generated pages. For a new library guide, use a unique lowercase filename with letters and hyphens, directly under the library's `docs/` folder. The generator skips `index.adoc` and `contributing.adoc`. Add the new page to the sidebar in `docs/.vitepress/config.mjs`. Review stale pages when renaming or removing guides.

To reuse an example from TypeScript, wrap it in matching `// tag::string-util[]` and `// end::string-util[]` markers. The StringUtil guide includes it like this:

```asciidoc
[source,typescript]
----
include::../src/utils/string-util.ts[tag=string-util]
----
```

### 2. Collect from local libraries

Use Node 24+ and pnpm 12.4.2. Open PowerShell in `mfront-dev/mfront-dependency` with all six library repositories beside `mfront-docs`. Check that each library is on the intended revision. The generator reads local files and records each repository's HEAD, so uncommitted edits can make the source links inaccurate.

```powershell
Set-Location mfront-docs
git switch v2-engine
git pull --ff-only origin v2-engine
pnpm install --frozen-lockfile
pnpm generate
git status --short
git diff -- docs/reference
```

If the libraries live elsewhere, set `$env:MFRONT_SOURCES` to their common parent directory before generating. If you see `Using committed documentation snapshot`, the generator used the existing pages without collecting new ones.

**Alternative for a fresh standalone clone** — After installing dependencies, run these commands instead of collecting from sibling repositories. The sync script clones the six public `v2-engine` branches into `.sources/` and generates the pages. It stops if a destination already exists.

```powershell
node scripts/sync.mjs
$env:MFRONT_SOURCES = (Resolve-Path .sources).Path
```

For later refreshes, update the six checkouts in `.sources/` and set the same variable in each new PowerShell session. Run `pnpm generate` again.

### 3. Preview and check

```powershell
pnpm start
```

Open the printed URL and check your page and sidebar. Press Ctrl+C to stop the server, then run:

```powershell
pnpm build
pnpm check
```

Both start and build regenerate the reference. The checker verifies internal paths and parses TypeScript examples for syntax. It does not run the examples.

### 4. Push the reviewed snapshot to mfront-docs

Run these commands from the docs repository after the checks pass. Stage any hand-written guides you changed individually as well.

```powershell
git add -- docs/reference docs/.vitepress/config.mjs
git diff --cached --stat
git diff --cached
git commit -m "Refresh MFront library documentation"
git push origin v2-engine
```

If there are no changes, skip the commit and push. To refresh the live preview immediately, open [MFront documentation in GitHub Actions](https://github.com/banglafighter/mfront-docs/actions/workflows/pages.yml) and select **Run workflow** on `v2-engine`.

### 5. Verify publication

A push to the docs repository's `v2-engine` branch starts GitHub Actions. It fetches the six libraries again from GitHub, builds the site and pushes changed output to `gh-pages`. Cloudflare watches that branch. Check the **build** and **archive** jobs, then open [the development documentation](https://mfront.banglafighter.org/next/) and verify the updated page.

A library push alone waits for the daily refresh unless you trigger the workflow. Automatic refreshes update the published site only. Commit the reviewed snapshot before tagging a release because tag builds use the files in the tagged docs commit.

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
