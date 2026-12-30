import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topics } from './topics';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date().optional(), // pages without a date stay out of Latest posts
    monthOnly: z.boolean().default(false), // shows "June 2024" when the exact day is not known
    draft: z.boolean().default(false), // drafts show in `npm run dev` but not on the live site
    topic: z.enum(topics.map((t) => t.slug)),
  }),
});

export const collections = { posts };
