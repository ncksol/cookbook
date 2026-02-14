# Copilot Instructions

## What This Is

A cookbook website built with Astro. Recipes are Markdown files in `src/content/recipes/` rendered as a static site and deployed to GitHub Pages.

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview production build locally

## Adding a Recipe

1. Create a new `.md` file in `src/content/recipes/` (lowercase, hyphenated name)
2. Include this frontmatter at the top:

```yaml
---
title: Recipe Name
description: One or two sentences about the dish.
yield: "~X servings"
totalTime: "~X minutes"
difficulty: Easy | Medium | Hard
---
```

3. Write the recipe body following the format below.

## Recipe Format

- **Intro line**: A sentence after frontmatter adding color beyond the description
- **🛒 Shopping List**: Ingredients as a checkbox list (`- [ ]`) with precise metric measurements (grams, ml)
- **👨‍🍳 Step-by-Step Guide**: Numbered subsections (`### 1. Step name *(time)*`), each with clear instructions
- **Parallel steps**: Called out in `> 💡 **Parallel step:**` blockquotes when steps can overlap

## Architecture

- **Content**: `src/content/recipes/*.md` — Astro Content Collections with schema in `src/content.config.ts`
- **Pages**: `src/pages/index.astro` (homepage listing) and `src/pages/recipes/[slug].astro` (recipe detail)
- **Layout**: `src/layouts/Base.astro` — shared HTML shell with all CSS (no external CSS files)
- **Deploy**: `.github/workflows/deploy.yml` — builds and deploys to GitHub Pages on push to `main`

## Conventions

- Use metric units (grams, ml) as primary measurements
- Include prep times for each step heading
- Keep ingredient quantities precise — no "a pinch of" unless truly unmeasurable
- File names: lowercase, hyphenated (e.g., `quick-no-yeast-blini.md`)
- All styling lives in `Base.astro` — no separate CSS files or frameworks
