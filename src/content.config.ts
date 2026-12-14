import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    published: z.boolean().default(true),
    unlisted: z.boolean().default(false),
    pinned: z.boolean().default(false),
    isPage: z.boolean().default(false),
    cover: z.string().optional(),
    summary: z.string().optional(),
  }),
});

export const collections = { posts };
