import { defineCollection, z } from "astro:content";
import { file } from "astro/loaders";

const cookies = defineCollection({
  loader: file("src/content/cookies/cookies.json" ),
  schema: 
    z.object({
      name: z.string(),
      price: z.string(),
      flavour: z.array(z.string()),
      description: z.string(),
      imageUrl: z.string().optional(),
    })
  
});

export const collections = { cookies };
