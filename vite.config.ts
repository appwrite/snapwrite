import { preprocessMeltUI, sequence } from '@melt-ui/pp';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import UnoCSS from '@unocss/svelte-scoped/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		UnoCSS({
			injectReset: `@unocss/reset/sanitize/sanitize.css` // see type definition for all included reset options or how to pass in your own
			// ...other Svelte Scoped options
		}),
		sveltekit({
			adapter: adapter(),
			// See https://svelte.dev/docs/kit/integrations#preprocessors for more information about preprocessors
			preprocess: sequence([vitePreprocess(), preprocessMeltUI()])
		})
	],
	css: {
		preprocessorOptions: {
			scss: {
				additionalData: `@use 'mixins' as *;`,
				loadPaths: ['src/styles']
			}
		}
	}
});
