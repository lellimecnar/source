# AGENTS.md - Developer Guide & AI Instructions

> Shared agent skills live in [lellimecnar/dotagents](https://github.com/lellimecnar/dotagents) (`skills/`).
> Every agent follows `use-existing-solutions-first`; coding, review and fixing follow `engineering-principles`.
> The rules in this file apply those skills to this project; where they conflict, raise it with the owner.

This file serves as the primary entry point for AI agents and developers working on the `@lellimecnar/source` monorepo. It consolidates critical information about the project structure, workflows, and commands.

## 1. Project Overview

This is a **pnpm + Turborepo** monorepo containing web applications, mobile applications, shared UI libraries, and a card game engine.

## 📚 Documentation

- **[Developer Guide (this file)](./AGENTS.md):** Primary entry point for developers and AI agents.
- **[Contributing](./CONTRIBUTING.md):** Guidelines for contributing to the project.
- **[Security](./SECURITY.md):** Security policy and secret management.
- **[Changelog](./CHANGELOG.md):** Version history.
- **[Code of Conduct](./CODE_OF_CONDUCT.md):** Community standards.

### Blueprints

- **[Architecture](./Project_Architecture_Blueprint.md):** High-level system design.
- **[Folder Structure](./Project_Folders_Structure_Blueprint.md):** Detailed directory hierarchy.
- **[Tech Stack](./Technology_Stack_Blueprint.md):** List of technologies used.
- **[Workflows](./Project_Workflow_Documentation.md):** Common development scenarios.

### API Reference

- **[UI Components](./docs/api/ui-components.md):** Props and usage for `@lellimecnar/ui`.
- **[Card Stack](./docs/api/card-stack.md):** Core classes and mixins for the game engine.
- **[JSONPath Suite](./docs/api/jsonpath.md):** RFC-compliant JSONPath, Pointer, and Patch API.
- **[Utilities](./docs/api/utils.md):** Shared utility functions.

### Architecture Decision Records (ADRs)

- **[ADR-0001: Use Turborepo](./docs/adr/0001-use-turborepo.md)**
- **[ADR-0002: Mixin Pattern for Cards](./docs/adr/0002-mixin-pattern-for-cards.md)**

## 2. Monorepo Structure

The repository is organized into the following workspaces:

- **`web/*`**: Next.js 14+ App Router applications.
  - `miller.pub`: Personal portfolio/website.
  - `readon.app`: Reading application web interface.
- **`mobile/*`**: Expo/React Native applications.
  - `readon`: Mobile reading app using Expo Router.
- **`packages/*`**: Shared libraries and configurations.
  - `ui`: Web UI component library (React, Radix UI, Tailwind, shadcn/ui).
  - `ui-nativewind`: Mobile UI component library (NativeWind).
  - `utils`: Shared utilities (date-fns, lodash).
  - `config-*`: Shared configs (eslint, prettier, tailwind, typescript, vite, vitest).
- **`packages/card-stack/*`**: Domain logic packages.
  - `core`: Core card game engine using TypeScript mixins.
  - `deck-standard`: Standard 52-card deck implementation.
- **`packages/jsonpath/*`**: RFC-compliant JSONPath, Pointer, and Patch suite.
  - `jsonpath`: Unified facade for the entire suite.
  - `evaluator`: RFC 9535 JSONPath interpreter.
  - `parser`: Pratt parser for JSONPath expressions.
  - `lexer`: Tokenizer for JSONPath.
  - `pointer`: RFC 6901 JSON Pointer implementation.
  - `patch`: RFC 6902 JSON Patch implementation.
  - `merge-patch`: RFC 7386 JSON Merge Patch implementation.
  - `compiler`: Functional wrapper for reusable queries.
  - `functions`: Built-in functions for JSONPath filters.
  - `core`: Shared types and AST definitions.
  - `plugin-types`: Type checking and conversion plugins.
  - `plugin-arithmetic`: Arithmetic operation plugins.
  - `plugin-extras`: Utility and collection plugins.
  - `path-builder`: Fluent API for building JSONPath strings.
  - `benchmarks`: Performance benchmarking suite.
  - `compliance-suite`: RFC 9535 compliance test runner.

### Documentation Map

- **[README.md](./README.md)**: Project overview and quick start.
- **[CONTRIBUTING.md](./CONTRIBUTING.md)**: Contribution guidelines.
- **[SECURITY.md](./SECURITY.md)**: Security policy.
- **[CHANGELOG.md](./CHANGELOG.md)**: Version history.
- **[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)**: Community standards.
- **[docs/adr](./docs/adr)**: Architecture Decision Records.
- **[docs/api](./docs/api)**: API Documentation.

## 3. Tech Stack Summary

- **Package Manager**: pnpm (v9.12.2)
- **Build System**: Turborepo
- **Web Framework**: Next.js 14 (App Router)
- **Mobile Framework**: Expo 52 (Expo Router)
- **Styling**: Tailwind CSS (Web) / NativeWind (Mobile)
- **Language**: TypeScript 5.5
- **Type Checking**: tsgo (`@typescript/native-preview`)
- **Library Builds**: Vite (publishable packages only; Next.js stays `next build`)
- **Testing**: Vitest (Jest via `jest-expo` for Expo/RN)

## 4. Setup & Installation

**Prerequisites:**

- Node.js ^24
- pnpm ^9 (Enforced via `packageManager` in `package.json`)

**Installation:**

```bash
pnpm install
```

## 5. Development Commands

### Root Level

Run these commands from the repository root:

```bash
# Start all development servers
pnpm dev

# Build all packages and apps
pnpm build

# Lint all workspaces
pnpm lint

# Type-check all workspaces (tsgo)
pnpm type-check

# Deep clean (removes node_modules, .turbo, .next, .expo)
pnpm clean
```

### Workspace Specific

Use `pnpm --filter <workspace>` or the specific scripts defined in root `package.json`:

**Web Apps:**

```bash
# miller.pub
pnpm miller.pub dev
pnpm miller.pub build

# readon.app
pnpm readon.app dev
pnpm readon.app build
```

**Mobile App (readon):**

```bash
pnpm readon dev              # Start Metro bundler (Android)
pnpm readon dev:ios          # Start for iOS
pnpm readon dev:web          # Start for Web
```

**Packages:**

```bash
# UI Package (Watch mode for Tailwind)
pnpm ui dev

# Add shadcn/ui component
pnpm ui ui
```

`pnpm <workspace> <task>` goes through Turborepo and only works for tasks defined in `turbo.json`. If turbo reports `Could not find task`, run the package script directly: `pnpm --filter <workspace> <script>` (for example `pnpm --filter miller.pub start`). See `web/miller.pub/AGENTS.md` for miller.pub specifics (tests, standalone output, deploy).

**Card Stack (Testing):**

- Use `#tool:execute/runTests` (preferred) and target test files under `packages/card-stack/*/src/**/*.spec.ts`.

## 6. Architecture & Patterns

### Package Exports

- **`@lellimecnar/ui`**: Uses granular exports for tree-shaking.

  ```typescript
  // ?Correct
  import { Button } from '@lellimecnar/ui/button';

  // ❌ Incorre
  import { Button } from '@lellimecnar/ui';
  ```

### TypeScript Mixins (Card Stack)

- The `@card-stack/core` package uses `ts-mixer` for composition over inheritance.
- Classes like `StandardCard` mix behaviors (`Flippable`, `Rankable`, `Suitable`).

### Next.js Configuration

- Web apps must transpile the UI package in `next.config.js`:
  ```javascript
  transpilePackages: ['@lellimecnar/ui'];
  ```

### Mobile Routing

- Uses **Expo Router** with file-based routing in `app/`.
- `_layout.tsx` defines the layout structure.
- `(tabs)` group defines tab navigation.

## 7. Testing Strategy

- **Unit Tests**: Vitest is configured per-package (Jest via `jest-expo` for Expo/RN only).
- **Running Tests**:
  - Use `#tool:execute/runTests` (preferred).
  - To run a subset, pass absolute paths to the relevant `*.spec.*` files under the workspace.
- **Test Location**: Co-located with source files (e.g., `src/utils.spec.ts`).

## 8. Pull Request Guidelines

1.  **Scope**: Keep changes focused on a single task or feature.
2.  **Tests**: Ensure all tests pass (run via `#tool:execute/runTests`) before submitting.
3.  **Linting**: Run `pnpm lint` to verify code style.
4.  **Type Check**: Run `pnpm type-check` to ensure no TypeScript errors.
5.  **Documentation**: Update relevant blueprints or `AGENTS.md` if architectural changes are made.

### Commits, hooks and CI

- **Commit messages:** Conventional Commits with a scope, e.g. `feat(miller.pub): add resume section`, `fix(ui): correct button focus ring`.
- **Commit hooks:** `.husky/pre-commit` runs a gitleaks secret scan on staged files, then `lint-staged` (prettier). Run `pnpm install` first in a fresh clone or worktree, otherwise `lint-staged` is missing. Never bypass hooks with `--no-verify`.
- **Changesets:** `.changeset/` entries are for published packages only; the sites (`web/*`) do not need one.
- **Shared UI:** put a component in `packages/ui` only when another app reuses it; site-specific components stay in the app (for miller.pub, `web/miller.pub/src/components`).
- **CI:** the gates are defined in `.github/workflows/` (triggers, jobs, branch filters) and `lighthouserc.js` (Lighthouse thresholds). Keep every job green; if a job already fails on `master`, say so in the PR.
- **Generated files:** builds rewrite `web/miller.pub/tsconfig.tsbuildinfo`; do not commit it unless the TypeScript config changed.

## 9. Troubleshooting

**Issue: Build failures or weird caching issues.**

- **Fix**: Run `pnpm clean` to remove all artifacts and `node_modules`, then reinstall with `pnpm install`.

**Issue: Tailwind styles not applying in UI package.**

- **Fix**: Ensure `pnpm ui build` has been run or `pnpm ui dev` is running to generate the CSS.

**Issue: "Module not found" for workspace packages.**

- **Fix**: Verify `pnpm-workspace.yaml` includes the package path and that `package.json` name matches the import.
