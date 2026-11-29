import { defineConfig } from 'vitest/config';
import type { ViteUserConfigExport } from 'vitest/config';

import { vitestBrowserConfigHappyDomNextAppRouter } from '@lellimecnar/vitest-config/browser';

const base = vitestBrowserConfigHappyDomNextAppRouter();

export default defineConfig({
	...base,
	// tsconfig keeps `jsx: preserve` for Next; tests need the automatic runtime.
	esbuild: { jsx: 'automatic' },
	test: {
		...base.test,
		// Node 25+ ships its own `localStorage` global (undefined without
		// --localstorage-file), which hides happy-dom's. vitest-dev/vitest#8757
		execArgv: ['--no-experimental-webstorage'],
		setupFiles: [
			...(base.test?.setupFiles ?? []),
			new URL('./vitest.setup.ts', import.meta.url).pathname,
		],
	},
	resolve: {
		alias: {
			'@/': new URL('./src/', import.meta.url).pathname,
		},
	},
} as unknown as ViteUserConfigExport);
