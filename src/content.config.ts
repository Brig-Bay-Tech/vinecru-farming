import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Underscore-prefixed files such as `_TEMPLATE.md` stay out of the published collection.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string().min(1),
      description: z
        .string()
        .min(120, 'SEO meta description must be at least 120 characters')
        .max(160, 'SEO meta description must be at most 160 characters'),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().min(1).default('VineCru Farming Team'),
      region: z.string().min(1),
      towns: z.array(z.string().min(1)).min(1),
      crops: z.array(z.string().min(1)).min(1),
      season: z.enum(['Winter', 'Spring', 'Summer', 'Fall']),
      keywords: z.array(z.string().min(1)).min(1),
      tags: z.array(z.string().min(1)).default([]),
      heroImage: z.string().min(1).optional(),
      heroAlt: z.string().min(1).optional(),
      draft: z.boolean().default(false),
    })
    .strict(),
});

export const collections = { blog };
