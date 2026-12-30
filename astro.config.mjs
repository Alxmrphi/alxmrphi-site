import { defineConfig } from 'astro/config';

export default defineConfig({
  // VS Code's own default dark colours for code blocks.
  markdown: { shikiConfig: { theme: 'dark-plus' } },
});
