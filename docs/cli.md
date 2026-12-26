# CLI and project manifests

The package is `mfront-cli`. Its command is `mfcli`. Setup prepares an existing workspace. It does not generate a new application.

## Install or run from source

For a published version, use `npm install -g mfront-cli@<version>` with a verified version that provides `mfcli`. For development in an installed MFront workspace, run `pnpm install:cli` at the root. Alternatively run `node mfront-dependency/mfront-cli/src/index.ts --help`.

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
