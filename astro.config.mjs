import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { remarkGithubAlerts, remarkMermaidBlocks } from './src/plugins/remark-enhancements.mjs';

export default defineConfig({
  site: 'https://whitsats.github.io',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/post/wo-de-cong-ming-zheng-zai-hui-diao-wo-de-sheng-huo') &&
        !page.includes('/post/wu-nai') &&
        !page.includes('/post/yan-duo-bi-shi-jin-yan-shen-xing'),
    }),
  ],
  markdown: {
    remarkPlugins: [remarkMermaidBlocks, remarkGithubAlerts],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      wrap: false,
    },
  },
});
