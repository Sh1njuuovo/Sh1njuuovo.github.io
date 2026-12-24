import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const common = {
  title: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
};

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    ...common,
    description: z.string(),
    section: z.enum(['note', 'paper']),
    series: z.enum(['llm', 'recsys', 'algorithms', 'coding', 'recommendation-papers']),
    draft: z.boolean().default(false),
  }),
});

const life = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/life' }),
  schema: z.object({
    ...common,
    kind: z.enum(['essay', 'moment']),
    image: z.string().optional(),
    listening: z.string().optional(),
  }),
});

export const collections = { posts, life };
