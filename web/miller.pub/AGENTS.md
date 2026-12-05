This file provides guidance when working with code in the `miller.pub` package.

## Package Overview

`miller.pub` is a personal portfolio/website built with Next.js 14+ using the App Router. It showcases projects, resume, and personal information.

## Tech Stack

- **Framework**: Next.js 14.2.3+ with App Router
- **React**: 18.2.0+
- **Styling**: Tailwind CSS
- **UI Components**: `@lellimecnar/ui` (web component library)
- **TypeScript**: ~5.5
- **Utilities**: `@lellimecnar/utils` (date-fns, lodash)

## Package Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── projects/          # Project showcase pages
│   │   ├── diagonal-wrapping-paper/
│   │   ├── lellimizer/
│   │   ├── math-bot/
│   │   ├── ohuhu-swatches/
│   │   └── pokemasher/
│   └── resume/            # Resume page (content in _data.tsx)
├── components/            # Shared React components
│   ├── link/             # Custom link component
│   └── site-header/      # Site header/navigation
└── config/               # Configuration files
    ├── fonts.ts          # Font configuration
    └── site.ts           # Site metadata/config
```

## Development Commands

```bash
# Run development server
pnpm miller.pub dev

# Build for production
pnpm miller.pub build

# Lint code
pnpm miller.pub lint

# Type-check
pnpm miller.pub type-check

# Run tests (vitest)
pnpm miller.pub test

# Start the production server (after a build)
pnpm --filter miller.pub start
```

`pnpm miller.pub <task>` runs through Turborepo, so it only works for tasks defined in the root `turbo.json` (`dev`, `build`, `lint`, `type-check`, `test`, ...). For any other package script (for example `start`), turbo reports `Could not find task`; run the script directly with `pnpm --filter miller.pub <script>`.

`next.config.js` sets `output: 'standalone'`, so `next start` (and therefore `pnpm --filter miller.pub start`) prints a warning. The standalone server is `node .next/standalone/server.js`.

Builds rewrite `tsconfig.tsbuildinfo` in this package. Do not commit changes to it unless the TypeScript config changed.

## Dependencies

### Runtime Dependencies

- `@lellimecnar/ui` - Web UI component library (workspace package)
- `next` - Next.js framework
- `react` & `react-dom` - React libraries
- `react-use` - React hooks utilities

### Development Dependencies

- `@lellimecnar/eslint-config` - Shared ESLint configuration
- `@lellimecnar/tailwind-config` - Shared Tailwind configuration
- `@lellimecnar/typescript-config` - Shared TypeScript configuration
- `@lellimecnar/utils` - Shared utilities (dev dependency for type-checking)
- `@next/eslint-plugin-next` - Next.js ESLint plugin
- `tailwindcss`, `postcss`, `autoprefixer` - CSS tooling

## Key Configuration Files

- `next.config.js` - Next.js configuration (transpiles `@lellimecnar/ui`)
- `tailwind.config.ts` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration (extends `@lellimecnar/typescript-config/next.json`)
- `postcss.config.js` - PostCSS configuration

## Architecture Notes

### App Router Structure

- Uses Next.js App Router with file-based routing
- `app/layout.tsx` is the root layout
- `app/page.tsx` is the home page
- Project pages are in `app/projects/[project-name]/`
- Resume page is at `app/resume/`; its content lives in the data file `app/resume/_data.tsx`, so edit résumé content there rather than in `page.tsx`
- Site navigation and links are defined in `src/config/site.ts`; fonts in `src/config/fonts.ts`; the header is `src/components/site-header`
- Routes are folders under `src/app/` (`ls -R src/app` is the source of truth if the tree above is out of date)
- Site-specific components stay in `src/components`; move a visual piece into `packages/ui` only when another app reuses it

### Component Organization

- Shared components in `src/components/`
- Each component has its own directory with `index.ts` and component file
- Uses `@lellimecnar/ui` for base UI components

### Styling

- Tailwind CSS for styling
- Uses shared Tailwind config from `@lellimecnar/tailwind-config`
- Global styles in `app/globals.css`

### UI Component Usage

The package uses granular imports from `@lellimecnar/ui`:

```typescript
import { Button } from '@lellimecnar/ui/button';
import { Page } from '@lellimecnar/ui/page';
import '@lellimecnar/ui/global.css';
```

## Adding New Features

### Adding a New Project Page

1. Create a new directory in `src/app/projects/[project-name]/`
2. Add a `page.tsx` file for the route
3. Optionally add supporting components in the same directory (prefixed with `_`)

### Adding a New Component

1. Create a directory in `src/components/[component-name]/`
2. Add `index.ts` for exports
3. Add the component file (e.g., `[component-name].tsx`)

## Build & Deployment

- Build output goes to `.next/` directory
- Production deploys through Vercel's Git integration: `master` is production at https://www.miller.pub (the apex domain redirects to www), and every pushed branch gets a preview deployment. Merging to `master` therefore deploys.
- The `Dockerfile` in this package is for optional containerized builds (it relies on `output: 'standalone'`); it is not the production deploy path.
- Public assets are in `public/` directory

## Notes

- This is a private package (not published)
- Uses workspace dependencies for shared packages
- Next.js config transpiles `@lellimecnar/ui` for compatibility
