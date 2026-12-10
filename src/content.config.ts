import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const programs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/programs' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    shortTitle: z.string(),
    summary: z.string(),
    audiences: z.array(z.enum(['arts-science', 'engineering', 'working-pro'])),
    audienceLabels: z.array(z.string()),
    domain: z.enum([
      'Data & AI',
      'Software Engineering',
      'Cloud & DevOps',
      'Design',
      'Business & Finance',
      'Career Readiness',
    ]),
    prerequisite: z.string(),
    scheduleFormat: z.string(),
    durationWeeks: z.number(),
    nextCohort: z.string(),
    toolsCovered: z.array(z.string()),
    targetRoles: z.array(z.string()),
    highlights: z.array(z.string()),
    modules: z.array(
      z.object({
        title: z.string(),
        topics: z.array(z.string()),
      })
    ),
    capstones: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      })
    ),
    featured: z.boolean().default(true),
  }),
});

const outcomes = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/outcomes' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    segment: z.enum(['arts-science', 'engineering', 'working-pro']),
    segmentLabel: z.string(),
    before: z.string(),
    after: z.string(),
    programTitle: z.string(),
    quote: z.string(),
    projectHighlight: z.string(),
  }),
});

const mentors = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/mentors' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    role: z.string(),
    expertise: z.array(z.string()),
    experience: z.string(),
    bio: z.string(),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.string(),
    audienceTag: z.string(),
    readTime: z.string(),
  }),
});

export const collections = { programs, outcomes, mentors, resources };
