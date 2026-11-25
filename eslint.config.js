'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

module.exports = defineConfig( [
	globalIgnores( [
		'vendor/'
	] ),

	{
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		rules: {
			'no-jquery/no-global-selector': 'off',
			'no-jquery/no-class-state': 'warn',
			'no-jquery/no-sizzle': 'warn',
			'no-shadow': 'warn',
			'no-jquery/no-extend': 'warn',
			'es-x/no-object-assign': 'warn',
			'prefer-const': 'warn',
			'no-jquery/no-done-fail': 'warn',
			'no-jquery/no-jquery-ui': 'warn'
		}
	}
] );
