# Fundamental-styles - Continuous Integration

There are three workflows:

- **Create Release** — publishes RC, stable and hotfix releases to npm and creates the GitHub release.
- **PR Checks** — validates every pull request.
- **Chromatic** — visual tests.

## Create Release

Runs on every push to `main` or `tmp_hotfix_branch`, and manually via **Run workflow**. Runs are queued per branch, so
two releases from the same branch never overlap. The version is derived from [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/);
see [Versioning](README.md#versioning) and [Create Release](README.md#creation-of-the-release).

| Trigger                              | npm tag      |
| ------------------------------------ | ------------ |
| Push to `main`                       | `prerelease` |
| Push to `tmp_hotfix_branch` (hotfix) | `archive`    |
| Manual run                           | `latest`     |

### Release job

Runs in the `release` environment, which only `main` and `tmp_hotfix_branch` can use. Steps:

1. **Checkout**.
2. **Version** — calculate the next version and release tags, then update packages and changelogs with
   [Lerna](https://lerna.js.org/). The update is skipped when the commit is `chore(release): publish …`, because the
   version was already set (manual release or hotfix).
3. **Lint and build**.
4. **Push** the release commit and tag to `main` as the `sap-fundamental-release` GitHub App. This happens before
   publishing, so a failed push publishes nothing.
5. **Publish** the packages to npm with trusted publishing (OIDC).
6. **GitHub release** with notes generated from the commits since the previous release of the same type (RC or stable).
7. **Hotfix only** — sync the version to `main` if needed, then delete `tmp_hotfix_branch`.

### GitHub Pages

Runs only for `latest` releases. It builds Storybook from `main` and deploys it through the `github-pages`
environment, using only read and Pages permissions.

## PR Checks

Runs on every pull request: commit message lint, unit and snapshot tests, lint, build, bundle size, documentation
checks and the release workflow contract tests (`.github/workflows/__tests__`).

## Chromatic

Runs on pushes to `main`, and on other branches when the commit message contains `[ci visual]` or `chore(deps-dev)`.
