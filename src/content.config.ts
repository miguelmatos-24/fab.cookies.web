import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cookiesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{json}", base: "./src/content/cookies" }),
  schema: z.object({
    name: z.string(),
    price: z.string(),
    flavour: z.array(z.string()),
    description: z.string(),
    imageUrl: z.string().optional(),
  }),
});

export const collections = { cookies: cookiesCollection };