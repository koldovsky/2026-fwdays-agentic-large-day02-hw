---
description: Files and areas that must not be modified without explicit approval
globs: ["**/*"]
alwaysApply: true
---

# Do Not Touch

The following files and directories must **not be modified** without explicit discussion and team approval.

## Lock Files & Package Manager Config

- `yarn.lock` — only modified by `yarn install` / `yarn add`. Never edit manually.
- `.yarnrc.yml` — Yarn configuration; changes require team consensus.
- `package.json` `engines` field — Node/Yarn version constraints affect all contributors.

## Build & CI Infrastructure

- `.github/workflows/` — CI pipeline definitions. Changes must be reviewed by a maintainer.
- `scripts/buildPackage.ts` — Package build script used for npm releases.
- `vite.config.mts` (root) — affects both dev server and production build.

## Firebase / Backend Config

- `firebase-project/firebase.json` — production Firebase project settings.
- `firebase-project/firestore.indexes.json` — Firestore index changes require database migrations.
- `excalidraw-app/.env.production` — production secrets and endpoints.

## Core Cryptography & Collaboration Protocol

- `excalidraw-app/src/excalidraw-app/data/index.ts` — serialisation/encryption logic; changes can break existing shared drawings.
- `packages/excalidraw/src/data/encryption.ts` — E2E encryption primitives.

## Changelog & Release Files

- `packages/excalidraw/CHANGELOG.md` — managed by the release process; do not edit manually.
- `packages/*/package.json` `version` field — bumped only during official releases.

## How to verify

1. Before committing, run `git diff --name-only` and cross-check against this list.
2. If a file on this list appears in the diff, stop and discuss with the team before proceeding.
