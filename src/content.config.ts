import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const recipes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/recipes" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    yield: z.string(),
    totalTime: z.string(),
    difficulty: z.string(),
  }),
});

export const collections = { recipes };
