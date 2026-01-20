import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [svelte()],
  build: {
    // Configure library mode
    lib: {
      entry: 'src/lib/index.js', // Your main entry file
      name: 'MySvelteComponentLibrary', // The global variable name for UMD
      formats: ['umd'], // Specify UMD format
      fileName: (format) => `my-svelte-library.${format}.js`, // Output file name
    },
    outDir: 'dist', // Output directory
    // Optional: add rollup options if needed
    rollupOptions: {
        // external: ['svelte'], // If Svelte should be an external dependency
    }
  }
});
