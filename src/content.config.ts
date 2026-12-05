import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const log = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/log' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z.enum(['note', 'writeup']),
    project: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    status: z.enum(['running', 'shipped', 'in progress', 'planned']),
    blurb: z.string(),
  }),
});

const aiProjects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ai-projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    status: z.enum(['running', 'shipped', 'in progress', 'planned', 'dropped']),
    blurb: z.string(),
  }),
});

export const collections = { log, projects, aiProjects };