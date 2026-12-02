import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['id', 'en']).default('id'),
    translationOf: z.string().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    author: z.string().default('Zain Afton Jalaluddin'),
    updatedDate: z.coerce.date().optional(),
    keyTakeaway: z.string().optional(),
    faqs: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).optional(),
    image: z.string().optional(),
    series: z.object({
      id: z.string(),
      name: z.string(),
      part: z.number(),
      totalParts: z.number().optional(),
    }).optional().nullable(),
  }),
});

export const collections = { blog };
