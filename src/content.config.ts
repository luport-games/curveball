import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { devlogSchema } from '@luport/site-kit/devlog';

// Real posts: src/content/devlog/{en,de}/<YYYY-MM-DD>-<slug>.md.
// CB_CONTENT_DIR points the loader at tests/fixtures/ for the test build only.
const base = process.env.CB_CONTENT_DIR ?? './src/content/devlog';

export const collections = {
  devlog: defineCollection({ loader: glob({ pattern: '**/*.md', base }), schema: devlogSchema }),
};
