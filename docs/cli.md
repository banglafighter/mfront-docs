# CLI and project manifests

Use `mfcli create` for a new application and `mfcli setup` to prepare an existing workspace from a trusted `mfsm.yml`.

## mfcli create

Use `mfcli create <name> [--skip-install]` in the parent directory where you want the new project. The CLI copies the starter into a new folder named `<name>`. It leaves existing folders untouched.

**Local preview:** [Prepare the local CLI](#prepare-the-local-cli) if your installed version only has `setup`. To inspect the generated files while the compatible MFront packages are pending, run:

```sh
mfcli create my-app --skip-install
```

| Argument or option | What it does |
| --- | --- |
| `<name>` | Sets the folder and root package name. Use lowercase letters, digits, hyphens or underscores, starting with a letter or digit. |
| `--skip-install` | Writes the project without installing dependencies. |
| `--help` | Shows the command usage and options. |

### Create and start a new app

Once compatible `next` releases of `mfront` and `mfront-ui` are available, use the following commands in a folder where `my-app` does not exist.

```sh
mfcli create my-app
cd my-app
pnpm start
```

If you already created the project with `--skip-install`, or installation failed, keep the folder and follow the [installation steps](#generated-project) below. You do not need an `mfsm.yml` manifest.

## Generated project

```text
my-app/
├── application/starter/ui/
│   ├── public/welcome.json
│   ├── src/
│   ├── mfront.config.ts
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
├── .pnpmfile.mjs
├── uienv/.env.example
├── package.json
└── pnpm-workspace.yaml
```

The root package takes the project name. The UI package keeps the name `starter`. From the project root, use `pnpm typecheck` to check types or `pnpm build` to produce `application/starter/ui/dist/`.

| To change | Edit under `application/starter/ui/` |
| --- | --- |
| Welcome page | `src/features/landing/welcome-page.tsx` |
| Message loaded over HTTP | `public/welcome.json` |
| Landing routes | `src/features/landing/landing-ur.ts` |
| Public layout | `src/layouts/public-layout.tsx` |
| Title and API defaults | `src/config/app-config.ts` |
| Port and browser opening | `mfront.config.ts` |

The root `.pnpmfile.mjs` imports the shared catalog directly from `mfront-config/catalog.mjs`. Put project overrides in the `catalog` section of `pnpm-workspace.yaml`.

On a fresh clone or after `--skip-install`, run these commands from the project root. The first installs the root dependency before pnpm loads the hook. The CLI runs both automatically during creation.

```sh
pnpm --ignore-workspace --ignore-pnpmfile install --ignore-scripts --lockfile=false
pnpm install
```

See [How mfront-config works](./reference/mfront-config) for environment and build settings.

## Prepare the local CLI

The published `mfront-cli@0.0.2-alpha.2` only includes `setup`. For `create`, use a development checkout that contains the generator and its starter template. With Node.js 24+, pnpm 12.4.2 and workspace dependencies installed, run the following from the MFront workspace root.

```sh
cd mfront-dependency/mfront-cli
pnpm run install:cli
mfcli create --help
```

The install script builds the CLI and links the global `mfcli` command to this checkout.

## Edit the starter template

To change **future projects**, edit the files in `mfront-cli/templates/starter/`. The folder mirrors the generated project. For example, edit `application/starter/ui/src/features/landing/welcome-page.tsx` inside the template to change the first page for every new app.

The CLI copies this directory, sets the root package name and renames `gitignore` to `.gitignore`. Keep credentials, installed dependencies and build output outside the template. Existing projects keep their own files.

To review the result, run `mfcli create preview-app --skip-install` in a separate parent directory.

## Set up an existing workspace

From the directory containing your manifest, check the available options and preview the setup.

```sh
mfcli --version
mfcli setup --help
mfcli setup --dry-run
```

## mfsm.yml

```yaml
name: Example
dependencies:
  - name: Application
    dir: application
    module:
      sourceDir:
        - name: starter
      script:
        - node --version
  - name: Framework
    dir: mfront-dependency
    clone:
      branch: v2-engine
      repo:
        - url: https://github.com/banglafighter/mfront.git
endScript:
  - pnpm install
```

This example assumes an existing starter directory. Use the complete workspace manifest for the full dependency list. All paths resolve from the manifest directory.

## Apply a trusted manifest

1. Preview with `mfcli setup --dry-run`. Check the commands, origins and branches. A preview does not test remote access.
2. Run `mfcli setup` only after reviewing the scripts. They run with your user permissions.
3. Setup validates targets, runs `startScript`, then processes each active group in order. It runs module scripts in existing directories and clone scripts after Git synchronization. Set `status: inactive` to skip a group.
4. The final `endScript` runs after all groups succeed. A failure keeps earlier changes.

## Server environments

`mfcli setup -e srv --dry-run` selects `mfsm-srv.yml`. Use a complete manifest with SSH URLs if needed. A missing environment file stops setup. Use `-c path/to/file.yml` for an explicit manifest instead of `-e`.

Existing checkouts need the matching branch and origin. Clean checkouts use fast-forward pulls. A dirty checkout uses rebase and autostash. Inspect `git status` and `git stash list` after a conflict before retrying.
