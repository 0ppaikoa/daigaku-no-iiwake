import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const records = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/records' }),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    occasion: z.string(),
    question: z.string(),
    sources: z.array(z.string()).default([]),
    note: z.string().optional(),
  }),
});

const sources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sources' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    publisher: z.string(),
    url: z.string().url().optional(),
    accessed: z.coerce.date().optional(),
  }),
});

const dorms = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dorms' }),
  schema: z.object({
    name: z.string(),
    area: z.string(),
    capacity: z.number().int().positive().optional(),
    fee: z.number().int().nonnegative().optional(),
    feeUnit: z.string().default('円/月'),
    updated: z.coerce.date(),
    note: z.string().optional(),
  }),
});

export const collections = { records, sources, dorms };
