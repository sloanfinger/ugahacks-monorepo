# Architecture

This repo holds the UGAHacks websites. Each site builds and deploys on its own.

## Layout

| Path | Contents |
| --- | --- |
| `web/<site>/` | One deployable site per folder. Each event site has its own design. |
| `web/app/` | The new organization site and MyByte, as one Vite and React app. It holds their shared design system, shown in Storybook (`yarn storybook`), where a person approves each component. `@devdogsuga/design-kit` sets up Storybook and the lint rules. Sample MyByte pages are at `/design/mybyte/dashboard`. |
| `web/ugahacks-org/` | The current organization site, until `web/app` replaces it. |
| `firebase/dataconnect/` | SQL Connect schema, connectors and seed data. |
| `firebase/functions/` | Cloud Functions, only where SQL Connect can't express a rule. |
| `firebase/rules/` | Firestore and Storage rules, until Firestore is retired. |
| `tools/` | One-off tools, such as the Firestore to Postgres import. |
| `firebase.json`, `.firebaserc` | Hosting targets, emulators and project aliases. |
| `docs/` | Team notes. Plans and status live in Linear, not here. |

Folders under `firebase/` and `tools/` appear when their first code lands.

## Packages

- Yarn 4 workspaces over `web/*`, installed into `node_modules`. Run `yarn install` at the root.
- Dependency build scripts are off in the root workspaces, which is Yarn 4.18's default.

## CI

- `.github/workflows/ci.yml` installs, lints, builds and tests sites on Node 24. A pull request into `main` checks the sites it changes. A change to the root install, Hosting config or the workflow checks every site. Pushes to `main` and manual runs check every site. `ugahacks_12.yaml` also runs smoke checks on the UGAHacks 12 build. A separate job always runs the root install. The `stories` job runs the `web/app` stories in Chromium when its components, theme or Storybook files change. Storybook isn't deployed.
- Sites listed in its `KNOWN_BROKEN` already failed before CI existed. Their jobs run, but don't fail the workflow.

## Firebase

- Every site is a static build for Firebase Hosting. A site deploys once `firebase.json` has a Hosting target named after its folder. The Astro sites build to `web/<site>/dist`. `web/app` has no target yet, so CI checks it but doesn't deploy it.
- Sign-in uses Firebase Auth. MyByte data moves from Firestore to PostgreSQL through SQL Connect.
- `yarn emulators` starts the Auth and Hosting emulators under the `demo-ugahacks` project ID, which needs no real Firebase project. It needs Node 22 or later. Build a site first, so Hosting has files to serve.
- CI deploys each checked site that has a Hosting target, with `--only hosting:<target>`, so a site deploy never touches rules or data. A pull request gets a 7-day preview channel `pr-<number>`. A run on `main` deploys the live channel, but only while its commit is still the tip of `main`.
- A separate `deploy` job deploys the build that the site job saved. Only the deploy job can sign in to Google Cloud, and it never installs or runs site code.
- Deploys go to the project in the repo variable `FIREBASE_PROJECT`, now the test project `ugahacks-test`. GitHub signs in through Workload Identity Federation, limited to this repo's ID, so no key is stored.

## History

- The repo shares its history with `ugahacks/ugahacks`. Changes from there arrive as merge PRs, never rebases.
- `web/ugahacks-org` was imported from `ugahacks/ugahacks-org` with `git filter-repo --to-subdirectory-filter web/ugahacks-org`. Re-running that import gives the same commit IDs, so newer commits merge in until that repo is frozen.
