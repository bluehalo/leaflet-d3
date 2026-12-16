import js from '@eslint/js';
import globals from 'globals';

export default [
	js.configs.recommended,
	{
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: {
				...globals.browser,
				...globals.es2022,
				console: true,
				require: true,
				window: true,
				globalThis: true,
				d3: true,
				d3_hexbin: true,
				L: true,
				after: true,
				afterEach: true,
				before: true,
				beforeEach: true,
				context: true,
				describe: true,
				it: true,
				should: true
			}
		},
		rules: {
			'no-unused-vars': [ 'error', { 'args': 'none', 'caughtErrorsIgnorePattern': '^_' } ],
			'no-mixed-spaces-and-tabs': [ 'error', 'smart-tabs' ],
			'array-bracket-spacing': [ 'error', 'always' ],
			'block-spacing': [ 'error', 'always' ],
			'brace-style': [ 'error', 'stroustrup', { 'allowSingleLine': true } ],
			'comma-spacing': [ 'error' ],
			'space-before-blocks': [ 'error', 'always' ]
		}
	}
];
