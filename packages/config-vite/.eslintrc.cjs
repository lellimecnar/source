/**
 * ESLint config for @lellimecnar/vite-config.
 *
 * The package ships hand-written `.js` entry points (see `exports` in
 * package.json) next to typed `.ts` twins with the same base names. TypeScript
 * drops a `.js` file from a program when a same-named `.ts` file is included,
 * so `tsconfig.json` alone never contains the `.js` files and the type-aware
 * parser rejects them. `tsconfig.lint.json` is a JS-only program that brings
 * them into lint's project list.
 */
/** @type {import('eslint').ESLint.ConfigData} */
module.exports = {
	extends: ['@lellimecnar/eslint-config/node'],
	parserOptions: {
		project: ['./tsconfig.json', './tsconfig.lint.json'],
	},
};
