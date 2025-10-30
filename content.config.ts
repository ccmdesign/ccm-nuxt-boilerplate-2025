import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineContentConfig, defineCollection } from '@nuxt/content'
import { z } from 'zod'

const rootDir = dirname(fileURLToPath(import.meta.url))
const contentDir = resolve(rootDir, 'src/content')

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: {
        include: 'blog/*.md',
        cwd: contentDir
      },
      schema: z.object({
        published: z.boolean().default(true)
      })
    }),
    casestudies: defineCollection({
      type: 'page',
      source: {
        include: 'case-studies/*.md',
        cwd: contentDir
      },
      schema: z.object({
        published: z.boolean().default(true)
      })
    }),
    services: defineCollection({
      type: 'page',
      source: {
        include: 'services/*.md',
        cwd: contentDir
      },
      schema: z.object({
        // Adding a basic schema for services as well
        status: z.string().optional()
      })
    }),
    docs: defineCollection({
      type: 'page',
      source: {
        include: 'docs/**/*.md',
        // Component API docs are generated from src/components/ds/*.vue
        exclude: ['docs/components/**/*.md'],
        cwd: contentDir
      },
      schema: z.object({
        published: z.boolean().default(true),
        title: z.string().optional(),
        description: z.string().optional(),
        hero: z
          .object({
            brow: z.string().optional(),
            title: z.string().optional(),
            tagline: z.string().optional(),
            backgroundColor: z.string().optional(),
            size: z.string().optional(),
            hideTopbar: z.boolean().optional()
          })
          .optional(),
        order: z.number().optional(),
        tags: z.array(z.string()).optional(),
        status: z.enum(['To Do', 'Draft', 'MVP', 'Ready']).optional(),
        priority: z.enum(['High', 'Normal', 'Low']).optional(),
        category: z.string().optional(),
        hasComponent: z.boolean().default(false),
        hasDocs: z.boolean().default(false),
        hasDemo: z.boolean().default(false)
      })
    })
  }
})
