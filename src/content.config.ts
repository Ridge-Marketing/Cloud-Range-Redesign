// Content collections. `posts` mirrors the future CMS blog model: one Markdown file per post,
// with images kept in src/assets/posts so astro:assets optimizes them.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) => z.object({
    title:       z.string(),
    description: z.string(),
    date:        z.coerce.date(),
    author:      z.string(),
    categories:  z.array(z.string()).default([]),
    image:       image(),
    imageAlt:    z.string(),
  }),
});

export const collections = { posts };
