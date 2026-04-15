# Contributing to TimeKit

First off, thank you for considering contributing to TimeKit! It's people like you that make OSS such a fantastic experience.

## Architecture Structure

TimeKit is a monorepo constructed using `pnpm workspaces`.
It is divided into multiple packages:
- `packages/core` - Headless UI constraints, Calendar generation logic, Validation parsing.
- `packages/react` - Bound React components utilizing `@abhineet-labs/timekit-core`.
- `apps/demo` - Next.js testbed and docs generator.

## Getting Started

To develop locally:

1. Install `pnpm` globally if not already installed.
2. Run `pnpm install` at the root directory.
3. Run `pnpm dev` to spin up local watcher compilation (`tsup`) and the web application.

```bash
npm i -g pnpm
pnpm install
pnpm dev
```

Any changes made in `packages/core` or `packages/react` will be hot-reloaded automatically in the `apps/demo` Next.js frontend!
