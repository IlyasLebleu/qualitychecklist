// Builds src/ into the single install file dist/qualitychecklist.js.
// Run: npm run build (or npm run watch while developing).
import { readFileSync } from 'node:fs';

const pkg = JSON.parse( readFileSync( new URL( './package.json', import.meta.url ), 'utf8' ) );

const banner = `/**
 * Quality Checklist ${ pkg.version }: pre-nomination checklist for Good and
 * Featured Articles on Wikipedia.
 *
 * GENERATED FILE, do not edit: built from https://github.com/IlyasLebleu/qualitychecklist
 * with \`npm run build\`. Edit the files in src/ instead.
 *
 * Released into the public domain (the Unlicense). When published on-wiki, also under
 * CC BY-SA 4.0 and GFDL as required by the Wikimedia Terms of Use.
 */`;

// Imports .css and .html files as strings (HTML comments removed).
function text() {
	return {
		name: 'text',
		transform( code, id ) {
			if ( !/\.(css|html)$/.test( id ) ) {
				return null;
			}
			const content = id.endsWith( '.html' ) ? code.replace( /<!--[\s\S]*?-->/g, '' ) : code;
			return { code: 'export default ' + JSON.stringify( content.trim() ) + ';', map: null };
		}
	};
}

export default {
	input: 'src/index.js',
	output: {
		file: 'dist/qualitychecklist.js',
		format: 'iife',
		banner
	},
	plugins: [ text() ]
};
