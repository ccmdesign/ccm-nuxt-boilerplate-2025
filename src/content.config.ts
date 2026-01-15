import { defineContentConfig, defineCollection } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    docs: defineCollection({
      type: 'page',
      source: 'docs/**/*.md',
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
        tags: z.array(z.string()).optional()
      })
    }),
    projects: defineCollection({
      type: 'page',
      source: 'projects/**/*.md',
      schema: z.object({
        published: z.boolean().default(true),
        title: z.string().optional(),
        excerpt: z.string().optional(),
        category: z.string().optional(),
        status: z.string().optional(),
        date: z.string().optional()
      })
    })
  }
})
