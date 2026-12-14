import { defineCollection, defineConfig } from '@content-collections/core'
import { z } from 'zod'

const link = z.object({ label: z.string(), url: z.string() })
const metric = z.object({
  value: z.string(),
  label: z.string(),
  note: z.string().optional(),
})

// Technical work: things built, implemented, simulated or researched.
// `order` controls display order — the first three are fixed by design.
const projects = defineCollection({
  name: 'projects',
  directory: 'content/projects',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    order: z.number(),
    category: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    cover: z.string().optional(),
    coverCaption: z.string().optional(),
    status: z.string(),
    role: z.string(),
    period: z.string().optional(),
    badge: z.string().optional(),
    diagram: z.string().optional(),
    metrics: z.array(metric).default([]),
    metricsNote: z.string().optional(),
    links: z.array(link).default([]),
    needsMaterials: z.boolean().default(false),
    content: z.string(),
  }),
  transform: (doc) => ({ ...doc, slug: doc._meta.path }),
})

// Product, market-research and business-analysis work.
const caseStudies = defineCollection({
  name: 'caseStudies',
  directory: 'content/case-studies',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    order: z.number(),
    discipline: z.string(),
    question: z.string(),
    summary: z.string(),
    keyInsight: z.string(),
    nature: z.string(),
    role: z.string(),
    methods: z.array(z.string()),
    accent: z.string().default('#4B83FF'),
    stats: z.array(metric).default([]),
    slides: z.string(),
    slideCount: z.number(),
    slideCaptions: z.array(z.string()).default([]),
    deck: z.string().optional(),
    links: z.array(link).default([]),
    content: z.string(),
  }),
  transform: (doc) => ({ ...doc, slug: doc._meta.path }),
})

// Fun Corner posts. Add a Markdown file to publish a new post.
const posts = defineCollection({
  name: 'posts',
  directory: 'content/fun-corner',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    category: z.string(),
    summary: z.string(),
    emoji: z.string().default('✦'),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
    placeholder: z.boolean().default(false),
    content: z.string(),
  }),
  transform: (doc) => ({ ...doc, slug: doc._meta.path }),
})

export default defineConfig({
  collections: [projects, caseStudies, posts],
})
